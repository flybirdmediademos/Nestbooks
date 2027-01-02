(function(){const A=document.createElement("link").relList;if(A&&A.supports&&A.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const d of r.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(a){if(a.ep)return;a.ep=!0;const r=n(a);fetch(a.href,r)}})();const Wt="modulepreload",Xt=function(e,A){return new URL(e,A).href},lt={},IA=function(A,n,s){let a=Promise.resolve();if(n&&n.length>0){const d=document.getElementsByTagName("link"),B=document.querySelector("meta[property=csp-nonce]"),c=(B==null?void 0:B.nonce)||(B==null?void 0:B.getAttribute("nonce"));a=Promise.allSettled(n.map(o=>{if(o=Xt(o,s),o in lt)return;lt[o]=!0;const g=o.endsWith(".css"),p=g?'[rel="stylesheet"]':"";if(!!s)for(let u=d.length-1;u>=0;u--){const i=d[u];if(i.href===o&&(!g||i.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${p}`))return;const w=document.createElement("link");if(w.rel=g?"stylesheet":Wt,g||(w.as="script"),w.crossOrigin="",w.href=o,c&&w.setAttribute("nonce",c),document.head.appendChild(w),g)return new Promise((u,i)=>{w.addEventListener("load",u),w.addEventListener("error",()=>i(new Error(`Unable to preload CSS for ${o}`)))})}))}function r(d){const B=new Event("vite:preloadError",{cancelable:!0});if(B.payload=d,window.dispatchEvent(B),!B.defaultPrevented)throw d}return a.then(d=>{for(const B of d||[])B.status==="rejected"&&r(B.reason);return A().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Zt=e=>{const A=new Map;A.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:A},s=(r,d)=>{n.platforms.set(r,d)},a=r=>{n.platforms.has(r)&&(n.currentPlatform=n.platforms.get(r))};return n.addPlatform=s,n.setPlatform=a,n},qt=e=>e.CapacitorPlatforms=Zt(e),St=qt(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});St.addPlatform;St.setPlatform;var WA;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(WA||(WA={}));class VA extends Error{constructor(A,n,s){super(A),this.message=A,this.code=n,this.data=s}}const An=e=>{var A,n;return e!=null&&e.androidBridge?"android":!((n=(A=e==null?void 0:e.webkit)===null||A===void 0?void 0:A.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},en=e=>{var A,n,s,a,r;const d=e.CapacitorCustomPlatform||null,B=e.Capacitor||{},c=B.Plugins=B.Plugins||{},o=e.CapacitorPlatforms,g=()=>d!==null?d.name:An(e),p=((A=o==null?void 0:o.currentPlatform)===null||A===void 0?void 0:A.getPlatform)||g,m=()=>p()!=="web",w=((n=o==null?void 0:o.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||m,u=I=>{const b=f.get(I);return!!(b!=null&&b.platforms.has(p())||y(I))},i=((s=o==null?void 0:o.currentPlatform)===null||s===void 0?void 0:s.isPluginAvailable)||u,E=I=>{var b;return(b=B.PluginHeaders)===null||b===void 0?void 0:b.find(Q=>Q.name===I)},y=((a=o==null?void 0:o.currentPlatform)===null||a===void 0?void 0:a.getPluginHeader)||E,C=I=>e.console.error(I),v=(I,b,Q)=>Promise.reject(`${Q} does not have an implementation of "${b}".`),f=new Map,S=(I,b={})=>{const Q=f.get(I);if(Q)return console.warn(`Capacitor plugin "${I}" already registered. Cannot register plugins twice.`),Q.proxy;const h=p(),U=y(I);let F;const O=async()=>(!F&&h in b?F=typeof b[h]=="function"?F=await b[h]():F=b[h]:d!==null&&!F&&"web"in b&&(F=typeof b.web=="function"?F=await b.web():F=b.web),F),M=(K,$)=>{var j,q;if(U){const L=U==null?void 0:U.methods.find(eA=>$===eA.name);if(L)return L.rtype==="promise"?eA=>B.nativePromise(I,$.toString(),eA):(eA,uA)=>B.nativeCallback(I,$.toString(),eA,uA);if(K)return(j=K[$])===null||j===void 0?void 0:j.bind(K)}else{if(K)return(q=K[$])===null||q===void 0?void 0:q.bind(K);throw new VA(`"${I}" plugin is not implemented on ${h}`,WA.Unimplemented)}},z=K=>{let $;const j=(...q)=>{const L=O().then(eA=>{const uA=M(eA,K);if(uA){const rA=uA(...q);return $=rA==null?void 0:rA.remove,rA}else throw new VA(`"${I}.${K}()" is not implemented on ${h}`,WA.Unimplemented)});return K==="addListener"&&(L.remove=async()=>$()),L};return j.toString=()=>`${K.toString()}() { [capacitor code] }`,Object.defineProperty(j,"name",{value:K,writable:!1,configurable:!1}),j},J=z("addListener"),D=z("removeListener"),x=(K,$)=>{const j=J({eventName:K},$),q=async()=>{const eA=await j;D({eventName:K,callbackId:eA},$)},L=new Promise(eA=>j.then(()=>eA({remove:q})));return L.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await q()},L},G=new Proxy({},{get(K,$){switch($){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return U?x:J;case"removeListener":return D;default:return z($)}}});return c[I]=G,f.set(I,{name:I,proxy:G,platforms:new Set([...Object.keys(b),...U?[h]:[]])}),G},T=((r=o==null?void 0:o.currentPlatform)===null||r===void 0?void 0:r.registerPlugin)||S;return B.convertFileSrc||(B.convertFileSrc=I=>I),B.getPlatform=p,B.handleError=C,B.isNativePlatform=w,B.isPluginAvailable=i,B.pluginMethodNoop=v,B.registerPlugin=T,B.Exception=VA,B.DEBUG=!!B.DEBUG,B.isLoggingEnabled=!!B.isLoggingEnabled,B.platform=B.getPlatform(),B.isNative=B.isNativePlatform(),B},tn=e=>e.Capacitor=en(e),ge=tn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),fA=ge.registerPlugin;ge.Plugins;class _e{constructor(A){this.listeners={},this.retainedEventArguments={},this.windowListeners={},A&&(console.warn(`Capacitor WebPlugin "${A.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=A)}addListener(A,n){let s=!1;this.listeners[A]||(this.listeners[A]=[],s=!0),this.listeners[A].push(n);const r=this.windowListeners[A];r&&!r.registered&&this.addWindowListener(r),s&&this.sendRetainedArgumentsForEvent(A);const d=async()=>this.removeListener(A,n);return Promise.resolve({remove:d})}async removeAllListeners(){this.listeners={};for(const A in this.windowListeners)this.removeWindowListener(this.windowListeners[A]);this.windowListeners={}}notifyListeners(A,n,s){const a=this.listeners[A];if(!a){if(s){let r=this.retainedEventArguments[A];r||(r=[]),r.push(n),this.retainedEventArguments[A]=r}return}a.forEach(r=>r(n))}hasListeners(A){return!!this.listeners[A].length}registerWindowListener(A,n){this.windowListeners[n]={registered:!1,windowEventName:A,pluginEventName:n,handler:s=>{this.notifyListeners(n,s)}}}unimplemented(A="not implemented"){return new ge.Exception(A,WA.Unimplemented)}unavailable(A="not available"){return new ge.Exception(A,WA.Unavailable)}async removeListener(A,n){const s=this.listeners[A];if(!s)return;const a=s.indexOf(n);this.listeners[A].splice(a,1),this.listeners[A].length||this.removeWindowListener(this.windowListeners[A])}addWindowListener(A){window.addEventListener(A.windowEventName,A.handler),A.registered=!0}removeWindowListener(A){A&&(window.removeEventListener(A.windowEventName,A.handler),A.registered=!1)}sendRetainedArgumentsForEvent(A){const n=this.retainedEventArguments[A];n&&(delete this.retainedEventArguments[A],n.forEach(s=>{this.notifyListeners(A,s)}))}}const rt=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),dt=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class nn extends _e{async getCookies(){const A=document.cookie,n={};return A.split(";").forEach(s=>{if(s.length<=0)return;let[a,r]=s.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=dt(a).trim(),r=dt(r).trim(),n[a]=r}),n}async setCookie(A){try{const n=rt(A.key),s=rt(A.value),a=`; expires=${(A.expires||"").replace("expires=","")}`,r=(A.path||"/").replace("path=",""),d=A.url!=null&&A.url.length>0?`domain=${A.url}`:"";document.cookie=`${n}=${s||""}${a}; path=${r}; ${d};`}catch(n){return Promise.reject(n)}}async deleteCookie(A){try{document.cookie=`${A.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const A=document.cookie.split(";")||[];for(const n of A)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(A){return Promise.reject(A)}}async clearAllCookies(){try{await this.clearCookies()}catch(A){return Promise.reject(A)}}}fA("CapacitorCookies",{web:()=>new nn});const sn=async e=>new Promise((A,n)=>{const s=new FileReader;s.onload=()=>{const a=s.result;A(a.indexOf(",")>=0?a.split(",")[1]:a)},s.onerror=a=>n(a),s.readAsDataURL(e)}),an=(e={})=>{const A=Object.keys(e);return Object.keys(e).map(a=>a.toLocaleLowerCase()).reduce((a,r,d)=>(a[r]=e[A[d]],a),{})},on=(e,A=!0)=>e?Object.entries(e).reduce((s,a)=>{const[r,d]=a;let B,c;return Array.isArray(d)?(c="",d.forEach(o=>{B=A?encodeURIComponent(o):o,c+=`${r}=${B}&`}),c.slice(0,-1)):(B=A?encodeURIComponent(d):d,c=`${r}=${B}`),`${s}&${c}`},"").substr(1):null,ln=(e,A={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},A),a=an(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(a.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[d,B]of Object.entries(e.data||{}))r.set(d,B);n.body=r.toString()}else if(a.includes("multipart/form-data")||e.data instanceof FormData){const r=new FormData;if(e.data instanceof FormData)e.data.forEach((B,c)=>{r.append(c,B)});else for(const B of Object.keys(e.data))r.append(B,e.data[B]);n.body=r;const d=new Headers(n.headers);d.delete("content-type"),n.headers=d}else(a.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class rn extends _e{async request(A){const n=ln(A,A.webFetchExtra),s=on(A.params,A.shouldEncodeUrlParams),a=s?`${A.url}?${s}`:A.url,r=await fetch(a,n),d=r.headers.get("content-type")||"";let{responseType:B="text"}=r.ok?A:{};d.includes("application/json")&&(B="json");let c,o;switch(B){case"arraybuffer":case"blob":o=await r.blob(),c=await sn(o);break;case"json":c=await r.json();break;case"document":case"text":default:c=await r.text()}const g={};return r.headers.forEach((p,m)=>{g[m]=p}),{data:c,headers:g,status:r.status,url:r.url}}async get(A){return this.request(Object.assign(Object.assign({},A),{method:"GET"}))}async post(A){return this.request(Object.assign(Object.assign({},A),{method:"POST"}))}async put(A){return this.request(Object.assign(Object.assign({},A),{method:"PUT"}))}async patch(A){return this.request(Object.assign(Object.assign({},A),{method:"PATCH"}))}async delete(A){return this.request(Object.assign(Object.assign({},A),{method:"DELETE"}))}}fA("CapacitorHttp",{web:()=>new rn});const Ue=fA("App",{web:()=>IA(()=>import("./web-BPXYl8rI.js"),[],import.meta.url).then(e=>new e.AppWeb)}),ct=fA("SplashScreen",{web:()=>IA(()=>import("./web-C87ukHpA.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var Pe;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Pe||(Pe={}));var pt;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(pt||(pt={}));const Bt=fA("StatusBar"),gt=fA("Network",{web:()=>IA(()=>import("./web-6V7Idi7P.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),Je=fA("Preferences",{web:()=>IA(()=>import("./web-oS3Gk_R8.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function oe(e,A){const n=A==null?"":String(A);try{await Je.set({key:e,value:n})}catch{localStorage.setItem(e,n)}}async function le(e,A=""){try{const{value:n}=await Je.get({key:e});return n??A}catch{return localStorage.getItem(e)??A}}async function dn(e){try{await Je.remove({key:e})}catch{localStorage.removeItem(e)}}function je(){var e,A;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((A=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&A.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const cA={getServerUrl:()=>le("nb_server_url",je()),setServerUrl:e=>oe("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>le("nb_auth_token",""),setToken:e=>oe("nb_auth_token",e),clearToken:()=>dn("nb_auth_token"),getBusinessId:()=>le("nb_business_id",""),setBusinessId:e=>oe("nb_business_id",e?String(e):""),getLastIdentifier:()=>le("nb_last_identifier",""),setLastIdentifier:e=>oe("nb_last_identifier",e||"")},AA={serverUrl:je(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function cn(){AA.serverUrl=await cA.getServerUrl(),AA.token=await cA.getToken(),AA.businessId=await cA.getBusinessId();try{const e=await gt.getStatus();AA.online=!!e.connected,gt.addListener("networkStatusChange",A=>{AA.online=!!A.connected,AA.onNetworkChange&&AA.onNetworkChange(AA.online)})}catch{AA.online=typeof navigator<"u"?navigator.onLine:!0}}function OA(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${AA.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function R(e,A={}){const n=AA.serverUrl||je(),s={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...A.headers||{}};AA.token&&(s.Authorization=`Bearer ${AA.token}`),AA.businessId&&(s["X-Business-Id"]=String(AA.businessId));const a=Number(A.timeoutMs||15e3),r=new AbortController,d=setTimeout(()=>r.abort(),a);let B;try{B=await fetch(`${n}${e}`,{cache:"no-store",...A,headers:s,signal:r.signal})}catch(o){throw(o==null?void 0:o.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(d)}const c=await B.json().catch(()=>({}));if(B.status===401&&!A.skipAuthRedirect)throw AA.token="",await cA.clearToken(),AA.onUnauthorized&&AA.onUnauthorized(),new Error(c.error||"Session expired. Please sign in again.");if(!B.ok)throw new Error(c.error||`Request failed (${B.status})`);return c}async function pn(e){const A=String(e||"").trim().replace(/\/+$/,""),n=new AbortController,s=setTimeout(()=>n.abort(),1e4);try{const a=await fetch(`${A}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}catch(a){throw(a==null?void 0:a.name)==="AbortError"?new Error("Connection timed out (10s)"):a}finally{clearTimeout(s)}}const ue="1.0.15",bA={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Bn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],CA=["Andhra Pradesh","Andhra Pradesh (New)","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Lakshadweep","Puducherry"],he=["PCS","NOS","BLOCKS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],ne=[0,5,12,18,28],gn=fA("Browser",{web:()=>IA(()=>import("./web-KP5VdzoD.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),un=fA("Share",{web:()=>IA(()=>import("./web-X44JqyVT.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var Ne;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(Ne||(Ne={}));var ut;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(ut||(ut={}));const En=fA("Filesystem",{web:()=>IA(()=>import("./web-BlxEI_Ds.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var NA;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(NA||(NA={}));var qA;(function(e){e.Rear="REAR",e.Front="FRONT"})(qA||(qA={}));var Oe;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(Oe||(Oe={}));class Tt extends _e{async getPhoto(A){return new Promise(async(n,s)=>{if(A.webUseInput||A.source===NA.Photos)this.fileInputExperience(A,n,s);else if(A.source===NA.Prompt){let a=document.querySelector("pwa-action-sheet");a||(a=document.createElement("pwa-action-sheet"),document.body.appendChild(a)),a.header=A.promptLabelHeader||"Photo",a.cancelable=!1,a.options=[{title:A.promptLabelPhoto||"From Photos"},{title:A.promptLabelPicture||"Take Picture"}],a.addEventListener("onSelection",async r=>{r.detail===0?this.fileInputExperience(A,n,s):this.cameraExperience(A,n,s)})}else this.cameraExperience(A,n,s)})}async pickImages(A){return new Promise(async(n,s)=>{this.multipleFileInputExperience(n,s)})}async cameraExperience(A,n,s){if(customElements.get("pwa-camera-modal")){const a=document.createElement("pwa-camera-modal");a.facingMode=A.direction===qA.Front?"user":"environment",document.body.appendChild(a);try{await a.componentOnReady(),a.addEventListener("onPhoto",async r=>{const d=r.detail;d===null?s(new VA("User cancelled photos app")):d instanceof Error?s(d):n(await this._getCameraPhoto(d,A)),a.dismiss(),document.body.removeChild(a)}),a.present()}catch{this.fileInputExperience(A,n,s)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(A,n,s)}fileInputExperience(A,n,s){let a=document.querySelector("#_capacitor-camera-input");const r=()=>{var d;(d=a.parentNode)===null||d===void 0||d.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input",a.type="file",a.hidden=!0,document.body.appendChild(a),a.addEventListener("change",d=>{const B=a.files[0];let c="jpeg";if(B.type==="image/png"?c="png":B.type==="image/gif"&&(c="gif"),A.resultType==="dataUrl"||A.resultType==="base64"){const o=new FileReader;o.addEventListener("load",()=>{if(A.resultType==="dataUrl")n({dataUrl:o.result,format:c});else if(A.resultType==="base64"){const g=o.result.split(",")[1];n({base64String:g,format:c})}r()}),o.readAsDataURL(B)}else n({webPath:URL.createObjectURL(B),format:c}),r()}),a.addEventListener("cancel",d=>{s(new VA("User cancelled photos app")),r()})),a.accept="image/*",a.capture=!0,A.source===NA.Photos||A.source===NA.Prompt?a.removeAttribute("capture"):A.direction===qA.Front?a.capture="user":A.direction===qA.Rear&&(a.capture="environment"),a.click()}multipleFileInputExperience(A,n){let s=document.querySelector("#_capacitor-camera-input-multiple");const a=()=>{var r;(r=s.parentNode)===null||r===void 0||r.removeChild(s)};s||(s=document.createElement("input"),s.id="_capacitor-camera-input-multiple",s.type="file",s.hidden=!0,s.multiple=!0,document.body.appendChild(s),s.addEventListener("change",r=>{const d=[];for(let B=0;B<s.files.length;B++){const c=s.files[B];let o="jpeg";c.type==="image/png"?o="png":c.type==="image/gif"&&(o="gif"),d.push({webPath:URL.createObjectURL(c),format:o})}A({photos:d}),a()}),s.addEventListener("cancel",r=>{n(new VA("User cancelled photos app")),a()})),s.accept="image/*",s.click()}_getCameraPhoto(A,n){return new Promise((s,a)=>{const r=new FileReader,d=A.type.split("/")[1];n.resultType==="uri"?s({webPath:URL.createObjectURL(A),format:d,saved:!1}):(r.readAsDataURL(A),r.onloadend=()=>{const B=r.result;n.resultType==="dataUrl"?s({dataUrl:B,format:d,saved:!1}):s({base64String:B.split(",")[1],format:d,saved:!1})},r.onerror=B=>{a(B)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new Tt;const mn=fA("Camera",{web:()=>new Tt}),wn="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jiUFj10Dj0AEjiUDjf4DjIsuBYz+A4suA4qGJQWKQQOJiAsFiRQDiAsDh4YlBYdkA4aFEQWGJQOFEQOE/gODghEFg/4DghEDgf4DgP4Df/4DQP9+fX0Ffv4DfX0DfGQDe1QVBXslA3r+A3n+A3gOA3cMA3YKA3X+A3T6A3P6A3L6A3H6A3D+A2/+A27+A2whA2v+A2oRQgVqUwNp/gNofQNnEUIFZv4DZf4DZP4DY/4DYv4DYToDYPoDXgwDXf4DW/4DWv4DWVgKBVn6A1gKA1cWGQVXMgNW/gNVVBUFVUIDVBUDUwEQBVMYA1IUA1FKEwVR/gNQCwNP/gNOTRAFTv4DTRADTP4DS0oTBUv+A0pJEAVKEwNJHQ0FSRADSA0DR/4DRpYDRZYDRP4DQwItBUP6A0K7A0FLA0D+Az/+Az49EgU+FAM9PA8FPRIDPDsNBTxA/w8DOw0DOv4DOf4DODcUBTj6Azc2EAU3FAM2NQsFNhADNQsDNB4DMw0DMjELBTL+AzELAzAvCwUwDQMvCwMuLQkFLhADLQkDLDIDKyolBStkAyopEgUqJQMpEgMoJyUFKEEDJyUDJiULBSYPAyULAyT+AyP+AyIPAyEBEAUhEgMgZAMf+gMeHQ0FHmQDHQ0DHBFCBRz+Axv6AxpCAxkRQgUZ/gMYZAMXFhkFF/4DFgEQBRYZAxX+AxT+AxP+AxIRQgUS/gMRAi0FEUIDEH0DD2QDDv4DDQwWBQ3+AwwBEAUMFgML/gMKEAMJ/gMIAi0FCP4DBxQDBmQDBAEQBQT+A0AVAwItBQP+AwIBEAUCLQMBEAMA/gMBuAFkhY0BKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrACsrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysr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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACb/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8EAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/33/RP/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9P/3P/TAAD/3AAAAAD/3P/T/9wAAAAAAAAAAAAA/8kAAP+3AAAAAAAAAAD/0wAA/9MAAAAA/8n/Yf+QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/c/9wAAAAAAAAAAAAAAAAAAAAAAAD/RP+QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/c/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9wAAP/BAAAAAAAAAAAAAP/BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wQAA/8EAAAAA/9z+3P9rAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/c/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/c/9wAAP/c/9wAAAAAAAD/kAAA/5D/3AAA/2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/cAAD/3AAAAAAAl//cAAAAAAAAAAAAAAAAAAAAAAAA/7f/t//c/9wAAAAA/9z/3AAAAAD/RAAA/07/kP+Q/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/cAAD/3AAAAAAAAP/cAAAAAAAAAAAAAAAA/9P/3P/cADkAAP/cAAAAAP/cAAD/3P/cAAD/YQAA/33/kAAA/2EAAAAA/9z/3P/c/7cAAAAAAAAAAP/cAAAAAP/cAAD/iP+tAAD/df+3AAAAAP/cAAD/3AAA/9wAAAAA/9P/3P/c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",yn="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AFQAYQB2AG0AagBvAG4AZwAgAEIAYQBoAC4AIABBAGwAbAAgAFIAaQBnAGgAdABzACAAUgBlAHMAZQByAHYAZQBkAC4ACgBEAGUAagBhAFYAdQAgAGMAaABhAG4AZwBlAHMAIABhAHIAZQAgAGkAbgAgAHAAdQBiAGwAaQBjACAAZABvAG0AYQBpAG4ACgAAAWYBMwFmALwA6QAAAT0AogD6Ax8AAgACAGYBZgACAAIArAFUAOwAvABiAWYBgQSFAVQBZgFtBKQAAgFmAH8EzQAAAAIBMwBiAHEAAAAlBKQBvAC6AOUAZgGBAY0FSAVaAWYBbQAAAAAAAgACAPYFwwHwBTkCOQBYBG0EPQSyBIEEsgFmAXUEZgSBALAEZgQ5AtEEnAR7BM8EewBYATMBZgFMAWYBTAACAKwAmgFKASMAmgKaAUQBGQFEAs0AwQAAAWYBPwGaATsFywXLANUA1QFQAKwArAB3AgoBxwHyAS8BWAGyASMA9gD2AR8BLwE1AjUB7gHnATMAmADRA1gFCgCaAI8BEgCYALwAzQDlAOUA8gBzBAABZgCPBdUCKwXVAMMA4QDXAOUAAABqAQIAAAAdAy0F1QXVBfAAqABqAOwA4QECBdUGFAchBGYC+ADsAYMCpgL4ASMBAgECARIBHwMfAF4DzQRgBMcEiQDsAbwAugECAzMDHwNCAzMDXAESAR8F1QGaAJoA4QZmAXkEYARgBGAEewAAAOwCwwK4As0AvgDdANUAAABqAlwCewKaAN0BrgG6ARIAAACFAa4EYAdiBBsAmgaaBFgA7gCaApoA0QLNAZoBUAXLBcsAiwCLBjEA9gQGAPADTAFgBKgAwQAAACUFwQEAASEHSgYSAJYBSgeDAKgAAAM3AHsAFAAAAMkBAAXBBcEFwQXBAQABCAYdAJYEJwOeAOwBAgJ9ATMAmADRA1gBeQDNAjkDYgCcAJwAnACTAbgAkwC4AHMAABQAAyYAAQAAAAoBAgFMABRERkxUAOphcmFiAOZhcm1uAOZicmFpAOZjYW5zAOZjaGVyAOZjeXJsAOZnZW9yAOZncmVrAOZoYW5pAOZoZWJyAOZrYW5hAOZsYW8gAOZsYXRuAHptYXRoAOZua28gAOZvZ2FtAOZydW5yAOZ0Zm5nAOZ0aGFpAOYAXAALQ0FUIABURVNQIABUR0FMIABUSVNNIABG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BUQPA0MOA0JBJQVC+gNBAREFQSUDQD8PBUD+Az8+DgU/DwM+DgM9PA0FPRYDPA0DO2QDOv4DORQDOP4DNxMDNjUaBTYlAzU0FAU1GgM1wAQ0Cg0FNBQDNIAEMzIMBTMUAzNABDIMAzEwpgUx/gMwAREFMKYDLwwDLhMDLSw6BS36AywVJQUsOgMrZAMqZAMp/gMoFQMnFxEFJx4DJiADJR4DJCMRBUArJB4DIxEDIgANBSL6AyEPAyFABCAUAx8KAx4eAx0cGQUdJQMcDxMFHBkDHLgBAECRBBsNAxoZSwUafQMZAREFGUsDGP4DFxEDFhUlBRb6AxUBEQUVJQMUZAMTEQMS/gMRAREFEf4DEGQDDw4QBQ8TAw/ABA4QAw6ABA0BEQUN+gMMMgMLCg0FCxYDC4AECg0DCkAECf4DCP4DB/4DBgUKBQb+AwUKAwVABAT6AwNkAwIBEQUC/gMBAA0FAREDAA0DAbgBZIWNASsrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysAKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrHQAAAQAAAAoALgA8AAJERkxUABpsYXRuAA4ABAAAAAD//wABAAAABAAAAAD//wAAAAFrZXJuAAgAAAABAAAAAQAEAAIAAAABAAgAAgg4AAQAAAngCKoAHQAkAAAAAAAAAAAAAAAAAAAAAAAAAAD+0wAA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",Et=`
@font-face {
  font-family: "NBDejaVuSans";
  font-weight: 400;
  font-style: normal;
  src: url("data:font/ttf;charset=utf-8;base64,AAEAAAASAQAABAAgR0RFRgojCv4AAAIsAAAAXkdQT1MGhzMTAAAYzAAAE6BHU1VCEPcoywAADHgAAALYTUFUSNvkq88AAAmkAAAC0k9TLzIMZVYeAAAB1AAAAFZjbWFwtFerCQAAAowAAACMY3Z0IABpHTkAAAWYAAAB/mZwZ21xNHZqAAADGAAAAKtnYXNwAAcABwAAASwAAAAMZ2x5ZlqTdkQAACxsAACCfmhlYWQM5gHVAAABnAAAADZoaGVhDZ8IcgAAAXgAAAAkaG10eBDNhvwAAA9QAAAEFGxvY2GPG7IGAAAHmAAAAgxtYXhwBXIGcQAAATgAAAAgbmFtZSFdPeoAAAPEAAAB1HBvc3T/gQBaAAABWAAAACBwcmVwOwfxAAAAE2QAAAVoAAAAAgAIAAL//wADAAEAAAEFA1QAKwBoAAwAAgAQAJkACAAABBUCFgAIAAQAAwAAAAAAAP9+AFoAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAHbf4dAAAO/vfW+lEOWQABAAAAAAAAAAAAAAAAAAABBQABAAAAAl64lCc/fF8PPPUAHwgAAAAAANPCK/wAAAAA08Ir/PfW/EwOWQncAAAACAAAAAAAAAAAAAEEDgGQAAUAAAUzBZkAAAEeBTMFmQAAA9cAZgISAAACCwYDAwgEAgIEgAAAAwAAoGoAAAAAAAAAAFBmRWQAQAAgJxQGFP4UAZoHbQHjYAAB/9//AAAAAAABAAAADAAAAAAAAAACAA0AAQC/AAEAwQDBAAEAxQDIAAEAyQDJAAIAywDNAAIAzwDPAAIA0ADQAAEA0QDVAAIA1gDWAAEA1wDXAAIA2ADzAAEA9AD5AAIA/wEEAAEAAAAAAAIAAAADAAAAFAADAAEAAAAUAAQAeAAAABoAEAADAAoAfgD/IBQgIiAmILkhIiGQIZMiEiWyJxT//wAAACAAoCATICIgJiC5ISIhkCGSIhIlsicT////4f/A4LLgpeCi4BfftN9I30feyds92d0AAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtwcGBQQDAgEALCAQsAIlSWSwQFFYIMhZIS0ssAIlSWSwQFFYIMhZIS0sIBAHILAAULANeSC4//9QWAQbBVmwBRywAyUIsAQlI+EgsABQsA15ILj//1BYBBsFWbAFHLADJQjhLSxLUFggsP1FRFkhLSywAiVFYEQtLEtTWLACJbACJUVEWSEhLSxFRC0ssAIlsAIlSbAFJbAFJUlgsCBjaCCKEIojOooQZTotAAAAAAcAWgADAAEECQAAATAASgADAAEECQABABYANAADAAEECQACAAgALAADAAEECQADABYANAADAAEECQAEABYANAADAAEECQAFABgAFAADAAEECQAGABQAAABEAGUAagBhAFYAdQBTAGEAbgBzAFYAZQByAHMAaQBvAG4AIAAyAC4AMwA3AEIAbwBvAGsARABlAGoAYQBWAHUAIABTAGEAbgBzAEMAbwBwAHkAcgBpAGcAaAB0ACAAKABjACkAIAAyADAAMAAzACAAYgB5ACAAQgBpAHQAcwB0AHIAZQBhAG0ALAAgAEkAbgBjAC4AIABBAGwAbAAgAFIAaQBnAGgAdABzACAAUgBlAHMAZQByAHYAZQBkAC4ACgBDAG8AcAB5AHIAaQBnAGgAdAAgACgAYwApACAAMgAwADAANgAgAGIAeQAgAFQAYQB2AG0AagBvAG4AZwAgAEIAYQBoAC4AIABBAGwAbAAgAFIAaQBnAGgAdABzACAAUgBlAHMAZQByAHYAZQBkAC4ACgBEAGUAagBhAFYAdQAgAGMAaABhAG4AZwBlAHMAIABhAHIAZQAgAGkAbgAgAHAAdQBiAGwAaQBjACAAZABvAG0AYQBpAG4ACgE1ALgAywDLAMEAqgCcAaYAuABmAAAAcQDLAKACsgCFAHUAuADDAcsBiQItAMsApgDwANMAqgCHAMsDqgQAAUoAMwDLAAAA2QUCAPQBVAC0AJwBOQEUATkHBgQABE4EtARSBLgE5wTNADcEcwTNBGAEcwEzA6IFVgWmBVYFOQPFAhIAyQAfALgB3wBzALoD6QMzA7wERAQOAN8DzQOqAOUDqgQEAAAAywCPAKQAewC4ABQBbwB/AnsCUgCPAMcFzQCaAJoAbwDLAM0BngHTAPAAugGDANUAmAMEAkgAngHVAMEAywD2AIMDVAJ/AAADMwJmANMAxwCkAM0AjwCaAHMEAAXVAQoA/gIrAKQAtACcAAAAYgCcAAAAHQMtBdUF1QXVBfAAfwB7AFQApAa4BhQHIwHTALgAywCmAcMB7AaTAKAA0wNcA3ED2wGFBCMEqARIAI8BOQEUATkDYACPBdUBmgYUByMGZgF5BGAEYARgBHsAnAAAAncEYAGqAOkEYAdiAHsAxQB/AnsAAAC0AlIFzQBmALwAZgB3BhAAzQE7AYUDiQCPAHsAAAAdAM0HSgQvAJwAnAAAB30AbwAAAG8DNQBqAG8AewCuALIALQOWAI8CewD2AIMDVAY3BfYAjwCcBOECZgCPAY0C9gDNA0QAKQBmBO4AcwAAFAAAlgAAAAAAAAAAADEAZgDSAX0CEANEA20DpQPQBB0ERwRjBHkEjQSyBPQFKwWqBh4GewbaB0UHigfzCF0IfAikCOAJAQk8CacKZwrkCzwLhwvGC/UMHwxyDKAMxAz7DY4NsA4tDoEOxg8GD2wP9hByEKoQ7BFcEjkSixLsE0sTehOgE8oT7BQBFCkUvxULFVYVohYMFlgWvBb4FyAXXRfVF/MYVBiQGOEZMBl/GbYaZRqiGuQbdRyHHUkeLh6UHwIfGR+PH9Ef0SAaIH8g2iFmIfciGiK+IxojqyQZJH4kmiSwJVYleyW2Je0mPCaaJsEnGidIJ10njSe5J/0oZCh0KIQolCkQKRwpKCk+KVYpbioOKnkqhSqRKp0qryrBKs0q2SrrKv0rYit6K4YrkiuoK8Ir2iw+LNos5izyLQotJi0yLXUuCC4aLiwuPC5SLm4uji9rL3cvgy+PL6Evsy+/L8sv3S/vMMcw0zDfMOsw+zERMScxVTIPMhsyJzI3Mk8yWzKqMsIy6DM0M2EzlzP2NAs0IDRANGo0eDScNKg0tDTCNUg1rzXuNk42nDbnNzY3ZTeqN+w4QzibOPI5CDkkOTE5TTlpOXc5kzmjObA5wTnSOd857zoJOjU6UDpdOng6pDq+Osw6/jsxO4g74Dw4PIo8yT04PZc+Ez54PsU/LT+AP80/6EAaQEZAe0DDQT8AAQAAAfwB9AAKACgAMAAiAAcABQHCAZoBcgFKAQ4A8AC0AJYAeABaAE4AQgABAAUAHgBAAG8A2ADZAAEABwAJAAoAPAA+AFwAXQBeAAAAAgDZBdwA8wqgAAAAAgDYBdwA8gqgAAQAAAAAAAAAAgBvAAAAKAJWAAAAbwAoAAACVgABAAQAAAAAAAAAAgBAAAAAKAQoAAAAQAAoAAAEKAABAAQAAAAAAAAAAgAeAAAAKAUCAAAAHgAoAAAFAgABAAQAAAAAAAAABQDuAAAAKAlyAAAA6wAoACgJmAABAO0AKAAoCYoAAADrACgAKAmYAAEA7AAoAAAJgwAAAAQAAAAAAAAAAgBdAAAAKAgAAAAAXQAoAAAIAAABAAQAAAAAAAAABQDqAAAAKAlyAAAA6wAoACgJmAABAOkAKAAoCYoAAADrACgAKAmYAAEA6AAoAAAJgwAAAAQAAAAAAAAAAwDnAAAAKAlmAAAA5gAoACgJfgABAOUAKAAACXEAAAAEAAAAAAAAAAMA5AAAACgJdQAAAOMAKAAoCY0AAQDiACgAAAlxAAAABAAAAAAAAAADAOEAAAAoCXUAAADgACgAKAmNAAEA3wAoAAAJlgAAAAQAAAAAAAAAAwDeAAAAKAl1AAAA3QAoACgJjQABANwAKAAACZYAAAAAAAAAAAAAAFAAPAwAB90AAAAAAoIAAARgAAAF1QAAAAAAAARgAAAAAAAAAAAAAAAAAAAEYAAAAAAAAAFoAAAEYAAAAFUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ4AAAJ2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAABDgAAAFoAAABaAAABDgAAAAAAAAAAAAABDgAAAFoAAABaAAABDgAAAFoAAABaAAAAWgAAAXIAAABaAAAAWgAAAjgAAPuPAAAAPAAAAAEAAAAKAQIBTAAUREZMVADqYXJhYgDmYXJtbgDmYnJhaQDmY2FucwDmY2hlcgDmY3lybADmZ2VvcgDmZ3JlawDmaGFuaQDmaGVicgDma2FuYQDmbGFvIADmbGF0bgB6bWF0aADmbmtvIADmb2dhbQDmcnVucgDmdGZuZwDmdGhhaQDmAFwAC0NBVCAAVEVTUCAAVEdBTCAAVElTTSAARktTTSAARkxTTSAARk1PTCAARk5TTSAARlJPTSAARlNLUyAARlNTTSAARgAA//8ABAAAAAMABAAFAAD//wABAAEAAP//AAUAAAABAAMABAAFAAAAAAAEAAAAAP//AAIAAQACAAZhYWx0AERjYXNlAD5kbGlnADhkbGlnADJsaWdhACxzYWx0ACYAAAABAAQAAAABAAEAAAABAAIAAAABAAMAAAABAAAAAAABAAUABgFyAS4BDgBqAEgADgADAAAAAQAIAAEAEAAFAC4AKgAmACIAHgABAAUAKgArAEIATQBaAAEBAgABAQAAAQDBAAEA/wABAQEAAQAAAAEACAACAA4ABAEBAP8AwQEAAAEABAAqACsAQgBNAAQAAAABAAgAAQCIAAgAdgBkAFgATgBEADgALAAWAAIADgAGANIAAwAQAFAA0wADABAAVgABAAQA0QADABAARAABAAQA1QADACYALQABAAQA1AACAC4AAQAEAM8AAgBUAAEABADXAAMAIgA5AAIADAAGAMsAAgAgAMwAAgACAAIADAAGAMkAAgACAM0AAgAgAAEACAACACAAJwAzADQANQBCAEQABAAAAAEACAABABIAAQAIAAEABAD5AAIAVQABAAEAVAAEAAAAAQAIAAEANgABAAgABQAmAB4AGAASAAwA9AACAEcA9QACAEoA9gACAE0A9wADAEcASgD4AAMARwBNAAEAAQBHAAEAAAABAAgAAgAKAAIBAwEEAAEAAgBhAH8EzQBmAosAAAM1ATUDrgDFBrQAngUXAKoHmgBxBj0AgQIzAMUDHwCwAx8ApAQAAD0GtADZAosAngLjAGQCiwDbArIAAAUXAIcFFwDhBRcAlgUXAJwFFwBkBRcAngUXAI8FFwCoBRcAiwUXAIECsgDwArIAnga0ANkGtADZBrQA2QQ/AJMIAACHBXkAEAV9AMkFlgBzBikAyQUOAMkEmgDJBjMAcwYEAMkCXADJAlz/lgU/AMkEdQDJBucAyQX8AMkGTABzBNMAyQZMAHMFjwDJBRQAhwTj//oF2wCyBXkAEAfpAEQFewA9BOP//AV7AFwDHwCwArIAAAMfAMcGtADZBAD/7AQAAKoE5wB7BRQAugRmAHEFFABxBOwAcQLRAC8FFABxBRIAugI5AMECOf/bBKIAugI5AMEHywC6BRIAugTlAHEFFAC6BRQAcQNKALoEKwBvAyMANwUSAK4EvAA9BosAVgS8ADsEvAA9BDMAWAUXAQACsgEEBRcBAAa0ANkCiwAAAzUBNQUXAKwFFwCBBRcAXgUXAFICsgEEBAAAXAQAANcIAAEbA8UAcwTlAJ4GtADZAuMAZAgAARsEAADVBAAAwwa0ANkDNQBeAzUAYgQAAXMFFwCuBRcAngKLANsEAAEjAzUAiQPFAGAE5QDBB8EAiQfBAIkHwQBiBD8AjwV5ABAFeQAQBXkAEAV5ABAFeQAQBXkAEAfLAAgFlgBzBQ4AyQUOAMkFDgDJBQ4AyQJcADsCXACiAlz//gJcAAYGMwAKBfwAyQZMAHMGTABzBkwAcwZMAHMGTABzBrQBGQZMAGYF2wCyBdsAsgXbALIF2wCyBOP//ATXAMkFCgC6BOcAewTnAHsE5wB7BOcAewTnAHsE5wB7B9sAewRmAHEE7ABxBOwAcQTsAHEE7ABxAjn/xwI5AJACOf/eAjn/9ATlAHEFEgC6BOUAcQTlAHEE5QBxBOUAcQTlAHEGtADZBOUASAUSAK4FEgCuBRIArgUSAK4EvAA9BRQAugS8AD0COQDBBRQAcQQAAMEEAADuBAAAtgQAAGQIAABkBLgBMwgAAOwD4gCTAVb+iQdgAEoF3QCTBd0AkwM1AD8IlwDJBRcAaggmAEMIJgA8CIkAPAgoAQMImP/8CAABJwmNAJcGtABkBrQAdQa0AaMGtADZBAAAsAQAALAEAACwBAAAsAQAAo0EAACwBAAAsAQAALAEAACwBAAAsAQAAo0EAACwBgACowYAAKgGAAKjBgACowYAAKgGAAKjBgAAqAYnAAYGtAEzBrQA7Qt4AGQLeAB1BYMALwUKAC8FCgAvB7wALwe8AC8G4wBvAAD81wAA/XMAAPy2AAD9DAAA/M8EGAAAAjkAwQOMAJcFEgCuAzUBNQQ/AI+4AoBA//v+A/oUA/klA/gyA/eWA/YOA/X+A/T+A/MlA/IOA/GWA/AlA++KQQXv/gPulgPtlgPs+gPr+gPq/gPpOgPoQgPn/gPmMgPl5FMF5ZYD5IpBBeRTA+PiLwXj+gPiLwPh/gPg/gPfMgPeFAPdlgPc/gPbEgPafQPZuwPY/gPWikEF1n0D1dRHBdV9A9RHA9PSGwXT/gPSGwPR/gPQ/gPP/gPO/gPNlgPMyx4FzP4Dyx4DyjIDyf4DxoURBcYcA8UWA8T+A8P+A8L+A8H+A8D+A7/+A77+A73+A7z+A7v+A7oRA7mGJQW5/gO4t7sFuP4Dt7ZdBbe7A7eABLa1JQW2XUD/A7ZABLUlA7T+A7OWA7L+A7H+A7D+A6/+A65kA60OA6yrJQWsZAOrqhIFqyUDqhIDqYpBBan6A6j+A6f+A6b+A6USA6T+A6OiDgWjMgOiDgOhZAOgikEFoJYDn/4Dnp0MBZ7+A50MA5ybGQWcZAObmhAFmxkDmhADmQoDmP4Dl5YNBZf+A5YNA5WKQQWVlgOUkw4FlCgDkw4DkvoDkZC7BZH+A5CPXQWQuwOQgASPjiUFj10Dj0AEjiUDjf4DjIsuBYz+A4suA4qGJQWKQQOJiAsFiRQDiAsDh4YlBYdkA4aFEQWGJQOFEQOE/gODghEFg/4DghEDgf4DgP4Df/4DQP9+fX0Ffv4DfX0DfGQDe1QVBXslA3r+A3n+A3gOA3cMA3YKA3X+A3T6A3P6A3L6A3H6A3D+A2/+A27+A2whA2v+A2oRQgVqUwNp/gNofQNnEUIFZv4DZf4DZP4DY/4DYv4DYToDYPoDXgwDXf4DW/4DWv4DWVgKBVn6A1gKA1cWGQVXMgNW/gNVVBUFVUIDVBUDUwEQBVMYA1IUA1FKEwVR/gNQCwNP/gNOTRAFTv4DTRADTP4DS0oTBUv+A0pJEAVKEwNJHQ0FSRADSA0DR/4DRpYDRZYDRP4DQwItBUP6A0K7A0FLA0D+Az/+Az49EgU+FAM9PA8FPRIDPDsNBTxA/w8DOw0DOv4DOf4DODcUBTj6Azc2EAU3FAM2NQsFNhADNQsDNB4DMw0DMjELBTL+AzELAzAvCwUwDQMvCwMuLQkFLhADLQkDLDIDKyolBStkAyopEgUqJQMpEgMoJyUFKEEDJyUDJiULBSYPAyULAyT+AyP+AyIPAyEBEAUhEgMgZAMf+gMeHQ0FHmQDHQ0DHBFCBRz+Axv6AxpCAxkRQgUZ/gMYZAMXFhkFF/4DFgEQBRYZAxX+AxT+AxP+AxIRQgUS/gMRAi0FEUIDEH0DD2QDDv4DDQwWBQ3+AwwBEAUMFgML/gMKEAMJ/gMIAi0FCP4DBxQDBmQDBAEQBQT+A0AVAwItBQP+AwIBEAUCLQMBEAMA/gMBuAFkhY0BKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrACsrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysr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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACb/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8EAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/33/RP/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9P/3P/TAAD/3AAAAAD/3P/T/9wAAAAAAAAAAAAA/8kAAP+3AAAAAAAAAAD/0wAA/9MAAAAA/8n/Yf+QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/c/9wAAAAAAAAAAAAAAAAAAAAAAAD/RP+QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/c/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9wAAP/BAAAAAAAAAAAAAP/BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wQAA/8EAAAAA/9z+3P9rAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/c/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/c/9wAAP/c/9wAAAAAAAD/kAAA/5D/3AAA/2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/cAAD/3AAAAAAAl//cAAAAAAAAAAAAAAAAAAAAAAAA/7f/t//c/9wAAAAA/9z/3AAAAAD/RAAA/07/kP+Q/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/cAAD/3AAAAAAAAP/cAAAAAAAAAAAAAAAA/9P/3P/cADkAAP/cAAAAAP/cAAD/3P/cAAD/YQAA/33/kAAA/2EAAAAA/9z/3P/c/7cAAAAAAAAAAP/cAAAAAP/cAAD/iP+tAAD/df+3AAAAAP/cAAD/3AAA/9wAAAAA/9P/3P/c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") format("truetype");
}
@font-face {
  font-family: "NBDejaVuSans";
  font-weight: 700;
  font-style: normal;
  src: url("data:font/ttf;charset=utf-8;base64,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AFQAYQB2AG0AagBvAG4AZwAgAEIAYQBoAC4AIABBAGwAbAAgAFIAaQBnAGgAdABzACAAUgBlAHMAZQByAHYAZQBkAC4ACgBEAGUAagBhAFYAdQAgAGMAaABhAG4AZwBlAHMAIABhAHIAZQAgAGkAbgAgAHAAdQBiAGwAaQBjACAAZABvAG0AYQBpAG4ACgAAAWYBMwFmALwA6QAAAT0AogD6Ax8AAgACAGYBZgACAAIArAFUAOwAvABiAWYBgQSFAVQBZgFtBKQAAgFmAH8EzQAAAAIBMwBiAHEAAAAlBKQBvAC6AOUAZgGBAY0FSAVaAWYBbQAAAAAAAgACAPYFwwHwBTkCOQBYBG0EPQSyBIEEsgFmAXUEZgSBALAEZgQ5AtEEnAR7BM8EewBYATMBZgFMAWYBTAACAKwAmgFKASMAmgKaAUQBGQFEAs0AwQAAAWYBPwGaATsFywXLANUA1QFQAKwArAB3AgoBxwHyAS8BWAGyASMA9gD2AR8BLwE1AjUB7gHnATMAmADRA1gFCgCaAI8BEgCYALwAzQDlAOUA8gBzBAABZgCPBdUCKwXVAMMA4QDXAOUAAABqAQIAAAAdAy0F1QXVBfAAqABqAOwA4QECBdUGFAchBGYC+ADsAYMCpgL4ASMBAgECARIBHwMfAF4DzQRgBMcEiQDsAbwAugECAzMDHwNCAzMDXAESAR8F1QGaAJoA4QZmAXkEYARgBGAEewAAAOwCwwK4As0AvgDdANUAAABqAlwCewKaAN0BrgG6ARIAAACFAa4EYAdiBBsAmgaaBFgA7gCaApoA0QLNAZoBUAXLBcsAiwCLBjEA9gQGAPADTAFgBKgAwQAAACUFwQEAASEHSgYSAJYBSgeDAKgAAAM3AHsAFAAAAMkBAAXBBcEFwQXBAQABCAYdAJYEJwOeAOwBAgJ9ATMAmADRA1gBeQDNAjkDYgCcAJwAnACTAbgAkwC4AHMAABQAAyYAAQAAAAoBAgFMABRERkxUAOphcmFiAOZhcm1uAOZicmFpAOZjYW5zAOZjaGVyAOZjeXJsAOZnZW9yAOZncmVrAOZoYW5pAOZoZWJyAOZrYW5hAOZsYW8gAOZsYXRuAHptYXRoAOZua28gAOZvZ2FtAOZydW5yAOZ0Zm5nAOZ0aGFpAOYAXAALQ0FUIABURVNQIABUR0FMIABUSVNNIABGS1NNIABGTFNNIABGTU9MIABGTlNNIABGUk9NIABGU0tTIABGU1NNIABGAAD//wAEAAAAAwAEAAUAAP//AAEAAQAA//8ABQAAAAEAAwAEAAUAAAAAAAQAAAAA//8AAgABAAIABmFhbHQARGNhc2UAPmRsaWcAOGRsaWcAMmxpZ2EALHNhbHQAJgAAAAEAAwAAAAEAAAAAAAEAAQAAAAEAAgAAAAEABQAAAAEABAAGAUgBKACEAGIAKAAOAAEAAAABAAgAAgAKAAIA7gDvAAEAAgBhAH8AAwAAAAEACAABABAABQAuACoAJgAiAB4AAQAFACoAKwBCAE0AWgABAO0AAQDrAAEAwQABAOoAAQDsAAEAAAABAAgAAgAOAAQA7ADqAMEA6wABAAQAKgArAEIATQAEAAAAAQAIAAEAiAAIAHYAZABYAE4ARAA4ACwAFgACAA4ABgDSAAMAEABQANMAAwAQAFYAAQAEANEAAwAQAEQAAQAEANUAAwAmAC0AAQAEANQAAgAuAAEABADPAAIAVAABAAQA1wADACIAOQACAAwABgDLAAIAIADMAAIAAgACAAwABgDJAAIAAgDNAAIAIAABAAgAAgAgACcAMwA0ADUAQgBEAAQAAAABAAgAAQASAAEACAABAAQA5AACAFUAAQABAFQABAAAAAEACAABADYAAQAIAAUAJgAeABgAEgAMAN8AAgBHAOAAAgBKAOEAAgBNAOIAAwBHAEoA4wADAEcATQABAAEARwTNAGYCyQAAA6YBHwQrAMMGtACLBZEAoAgEAEIG+gB7AnMAwwOoALADqACkBC8AKQa0ANkDCgBtA1IAbwMKANEC7AAABZEAYgWRAOcFkQCiBZEAiQWRAFwFkQCeBZEAfwWRAIkFkQB9BZEAagMzAOUDMwCBBrQA2Qa0ANkGtADZBKQAjQgAAIcGMQAKBhkAvAXfAGYGpAC8BXcAvAV3ALwGkQBmBrIAvAL6ALwC+v+NBjMAvAUZALwH9gC8BrIAvAbNAGYF3QC8Bs0AZgYpALwFwwCTBXUACgZ/ALwGMQAKCNMAPQYrACcFy//sBc0AXAOoALAC7AAAA6gAiwa0AM8EAAAABAAAXgVmAFgFugCsBL4AWAW6AFwFbQBYA3sAJwW6AFwFsgCsAr4ArAK+/7wFUgCsAr4ArAhWAKoFsgCsBX8AWAW6AKwFugBcA/IArATDAGoD0wAbBbIAoAU3AB8HZABIBSkAHwU3ABkEqABcBbIBAALsAQQFsgEABrQA2QLJAAADpgEfBZEArgWRAH0FFwBKBZEAGQLsAQQEAAAOBAAAxQgAARsEgwCeBSsAnga0ANkDUgBvCAABGwQAAMUEAACyBrQA2QOBAG0DgQBaBAABbQXjAK4FFwCBAwoA0QQAAQYDgQB7BIMAdQUrAMEISABkCEgAZAhIAGgEpACNBjEACgYxAAoGMQAKBjEACgYxAAoGMQAKCK4AAAXfAGYFdwC8BXcAvAV3ALwFdwC8AvoAFgL6ALwC+gADAvoAQQa0ACEGsgC8Bs0AZgbNAGYGzQBmBs0AZgbNAGYGtAEABs0ALQZ/ALwGfwC8Bn8AvAZ/ALwFy//sBecAvAXBAKwFZgBYBWYAWAVmAFgFZgBYBWYAWAVmAFgIYgBYBL4AWAVtAFgFbQBYBW0AWAVtAFgCvv/VAr4ArAK+/+UCvgAjBX8AWAWyAKwFfwBYBX8AWAV/AFgFfwBYBX8AWAa0ANkFfwBOBbIAoAWyAKAFsgCgBbIAoAU3ABkFugCsBTcAGQK+AKwFugBcBAAAhwQAAOMEAACkBAAAbggAAG4FHQEnCAAAogUEAI0BVv5oCD4ARgahAI0GoQCNA4EAOAmjALwFkQBnCPUAKQi7ACkJJwApCCgBBQo/AAcIAAEnCsgAjQa0AGQGtAB1BrQBjAa0ANkGJwAGBrQBMwa0AO0GewAnBe4AKwXuACcI7AAnCO4AJwgoAGoAAPzFAAD9bQAA/KQAAPyyAAD8hwQ9AAACvgCsBBoAhAWyAKADpgEfBKQAjUGEAoABJgD+AAMBJQARAAMBJAEhADoABQEkAPoAAwEjABYAAwEiASEAOgAFASIA/gADASEAOgADASAA+gADAR8AuwADAR4AZAADAR0A/gADARwAGQADARsAHgADARoA/gADARkA/gADARgA/gADARcA/gADARYA/gADARUBFAAOAAUBFQD+AAMBFAAOAAMBEwD+AAMBEgD+AAMBDwEOAH0ABQEPAP4AAwEOAH0AAwENAQwAjAAFAQ0A/gADAQ0AwAAEAQwBCwBZAAUBDACMAAMBDACAAAQBCwEKACYABQELAFkAAwELAEAABAEKACYAAwEJAP4AAwEIAP4AAwEHAAwAAwEHAIAABAEGspcuBUETAQYA+gADAQUA+gADAQQA/gADAQMAGQADAQIA+gADAQEA+gADAQBA/30D/z4D/v4D/PssBfz+A/ssA/r+A/n4RwX5fQP4RwP3+gP2/gP1/gP0/gPzuwPy/gPx/gPw/gPvHgPu/gPt7AoF7f4D7AoD7EAE6+oKBesyA+oKA+n6A+iRFgXo/gPn+gPm+gPlkRYF5f4D5P4D4/4D4v4D4f4D4P4D3/4D3voD3dwYBd1kA9wYA9ugHgXbZAPa2SUF2voD2SUD2NElBdj6A9fWFAXXFgPW1RAF1hQD1RAD1NMLBdQgA9MLA9LRJQXS+gPRkRYF0SUD0JQMBdAjA8/OFAXPJgPOzRIFzhQDzRIDzJEWBcwdA8sUA8rJuwXK/gPJyF0FybsDyYAEyED/xyUFyF0DyEAExyUDxv4DxWQDxJAQBcT+A8McA8L+A8H+A8C/OgXA+gO/rRsFvzoDvr0aBb4yA728EQW9GgO8uw8FvBEDu7oMBbsPA7oMA7mRFgW5/gO4/gO3FQO2EgO1/gO0/gOz/gOyFwOxGQOwFgOvrRsFr/oDrq0bBa76A62RFgWtGwOskRYFrH0Dq/4DqiYDqf4DqP4Dp/4Dpv4DpQoDpP4Do6IOBaP+A6IOA6JABKGgHgWh+gOgkRYFoB4Dn5EWBZ/6A56UDAWeHAOd/gOcm7sFnP4Dm5pdBZu7A5uABJqPJQWaXQOaQASZ/gOYly4FmP4Dly4DlpEWBZYeQP8DlZQMBZUgA5QMA5ORFgWTSwOSkRYFkv4DkZAQBZEWA5AQA48lA47+A43+A4z+A4v+A4r+A4n+A4iHJQWI/gOHJQOG/gOF/gOEMgODlgOC/gOB/gOAGQN/CgN+/gN9/gN8/gN7+gN6+gN5/gN3dqYFd/4DdqYDdXQbBXX6A3QbA3P6A3J9A3H+A3BvLAVvLANu+gNt+gNs+gNr/gNq/gNp/gNoYwwFaDIDZ/4DZjIDZWQKBWX+A2QKA2RABGNiCgVjDANiCgNhYBUFYZYDYAERBWAVA18KA17+A13+A1wBEQVc/gNbWhsFW/4DWgERBVobA1n+A1j6A1f+A1YBEQVA/1b+A1X+A1QeA1MUA1JRGQVS+gNRAREFURkDUE8ZBVD6A09OEQVPGQNOEQNNHgNMSxQFTBUDS0oRBUsUA0pJDgVKEQNJDgNI+gNHRhQFRxUDRhQDRfoDREMOBUQPA0MOA0JBJQVC+gNBAREFQSUDQD8PBUD+Az8+DgU/DwM+DgM9PA0FPRYDPA0DO2QDOv4DORQDOP4DNxMDNjUaBTYlAzU0FAU1GgM1wAQ0Cg0FNBQDNIAEMzIMBTMUAzNABDIMAzEwpgUx/gMwAREFMKYDLwwDLhMDLSw6BS36AywVJQUsOgMrZAMqZAMp/gMoFQMnFxEFJx4DJiADJR4DJCMRBUArJB4DIxEDIgANBSL6AyEPAyFABCAUAx8KAx4eAx0cGQUdJQMcDxMFHBkDHLgBAECRBBsNAxoZSwUafQMZAREFGUsDGP4DFxEDFhUlBRb6AxUBEQUVJQMUZAMTEQMS/gMRAREFEf4DEGQDDw4QBQ8TAw/ABA4QAw6ABA0BEQUN+gMMMgMLCg0FCxYDC4AECg0DCkAECf4DCP4DB/4DBgUKBQb+AwUKAwVABAT6AwNkAwIBEQUC/gMBAA0FAREDAA0DAbgBZIWNASsrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysAKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrHQAAAQAAAAoALgA8AAJERkxUABpsYXRuAA4ABAAAAAD//wABAAAABAAAAAD//wAAAAFrZXJuAAgAAAABAAAAAQAEAAIAAAABAAgAAgg4AAQAAAngCKoAHQAkAAAAAAAAAAAAAAAAAAAAAAAAAAD+0wAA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") format("truetype");
}
`;let Ie=null,De=null;function mt(e){const A=atob(e),n=new Uint8Array(A.length);for(let s=0;s<A.length;s+=1)n[s]=A.charCodeAt(s);return n.buffer}async function Ye(e){var n;const A=((n=e==null?void 0:e.defaultView)==null?void 0:n.FontFace)||(typeof FontFace<"u"?FontFace:null);if(!(!e||!e.fonts||!A))try{Ie||(Ie=mt(wn)),De||(De=mt(yn));const s=[new A("NBDejaVuSans",Ie.slice(0),{weight:"400",style:"normal"}),new A("NBDejaVuSans",De.slice(0),{weight:"700",style:"normal"})];await Promise.all(s.map(async a=>{await a.load(),e.fonts.add(a)})),await e.fonts.ready}catch{}}const l=e=>String(e??"").replace(/[&<>"']/g,A=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[A]),X=()=>new Date().toISOString().slice(0,10);function YA(e,A){const n=new Date(e||X());return n.setDate(n.getDate()+Number(A||0)),n.toISOString().slice(0,10)}function P(e,A="₹"){const n=Number(e||0),s=n<0?"-":"",a=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${s}${A}${a}`}function re(e,A="₹"){const n=Number(e||0);return n===0?`${A}0`:P(n,A)}function V(e){if(!e)return"-";const A=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return A?`${A[3]}-${A[2]}-${A[1]}`:String(e)}function hA(e){const A=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(A)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(A)?"chip chip-cancelled":["draft"].includes(A)?"chip chip-draft":"chip chip-unpaid"}let wt;function k(e){const A=document.getElementById("nbToast");A&&(A.textContent=e,A.classList.add("show"),clearTimeout(wt),wt=setTimeout(()=>A.classList.remove("show"),2600))}function iA(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function Y({title:e="",html:A="",center:n=!1,onOpen:s=null}){N();const a=document.createElement("div");a.id="nbSheetBackdrop",a.className=`sheet-backdrop ${n?"center":""}`,a.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${l(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${A}</div>
    </div>`,a.addEventListener("click",d=>{d.target===a&&N()}),document.body.appendChild(a);const r=document.getElementById("nbSheetCloseBtn");return r&&(r.onclick=N),s&&s(a),a}function N(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function zA({title:e,message:A,confirmLabel:n="Confirm",danger:s=!1}){return new Promise(a=>{Y({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${l(A)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${s?"btn-danger":"btn-dark"}" id="nbConfirmOk">${l(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{N(),a(!1)},document.getElementById("nbConfirmOk").onclick=()=>{N(),a(!0)}}})})}async function QA(e){var A;if(e)try{if(/^(tel:|mailto:|upi:|whatsapp:)/i.test(e)||/^https?:\/\/wa\.me\//i.test(e)){if((A=window.NestBooksNative)!=null&&A.openExternal){window.NestBooksNative.openExternal(e);return}if(!/^https?:/i.test(e)){window.location.href=e;return}}await gn.open({url:e})}catch{window.open(e,"_blank")}}function wA(e,A="Nest Books Document"){var s;if((s=window.NestBooksNative)!=null&&s.printHtml){window.NestBooksNative.printHtml(e,A);return}const n=window.open("","_blank");n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),300)):k("Print preview opened")}function DA(e="invoice",A="",n=""){return`${([e,A,n].map(r=>String(r||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function MA(e="",A=""){const n=String(e||A||"Customer").trim(),s=String(A||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${s} - GST Invoice Manager.`}async function bn(e){var r,d;const[{jsPDF:A},n]=await Promise.all([IA(()=>import("./jspdf.es.min-CpULkGYH.js").then(B=>B.j),[],import.meta.url),IA(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),s=n.default||n,a=document.createElement("iframe");a.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(a);try{await new Promise(f=>{let S=!1;const T=()=>{S||(S=!0,f())};a.onload=T;const I=a.contentDocument;I&&(I.open(),I.write(e),I.close()),setTimeout(T,180)});const B=a.contentDocument;B&&await Promise.race([Ye(B),new Promise(f=>setTimeout(f,1200))]);const c=Array.from((B==null?void 0:B.images)||[]);c.length&&await Promise.race([Promise.all(c.map(f=>f.complete?Promise.resolve():new Promise(S=>{f.onload=S,f.onerror=S}))),new Promise(f=>setTimeout(f,1500))]),(r=B==null?void 0:B.fonts)!=null&&r.ready&&await Promise.race([B.fonts.ready,new Promise(f=>setTimeout(f,800))]),await new Promise(f=>setTimeout(f,60));const o=(B==null?void 0:B.querySelector(".sheet"))||(B==null?void 0:B.body),g=Math.max((o==null?void 0:o.scrollHeight)||1123,((d=B==null?void 0:B.body)==null?void 0:d.scrollHeight)||1123);a.style.height=`${g+40}px`;const p=await s(o,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:g+40}),m=new A({orientation:"portrait",unit:"pt",format:"a4"}),w=m.internal.pageSize.getWidth(),u=m.internal.pageSize.getHeight(),i=16,E=w-i*2,y=u-i*2,C=Math.floor(p.width*y/E);if(p.height<=Math.round(C*1.06)){const f=Math.min(1,C/p.height),S=E*f,T=p.height*E/p.width*f,I=i+(E-S)/2;m.addImage(p.toDataURL("image/jpeg",.94),"JPEG",I,i,S,T,void 0,"FAST")}else{let f=0,S=0;const T=Math.round(p.width*.03);for(;f<p.height;){const I=p.height-f;if(S>0&&I<=T)break;const b=Math.min(C,I),Q=document.createElement("canvas");Q.width=p.width,Q.height=b;const h=Q.getContext("2d");h.fillStyle="#ffffff",h.fillRect(0,0,Q.width,Q.height),h.drawImage(p,0,f,p.width,b,0,0,p.width,b),S>0&&m.addPage();const U=b*E/p.width;m.addImage(Q.toDataURL("image/jpeg",.94),"JPEG",i,i,E,U,void 0,"FAST"),f+=b,S+=1}}const v=m.output("datauristring");return String(v||"").split(",")[1]||""}finally{a.remove()}}function TA(e,A,{showZoomToggle:n=!0,compact:s=!1,onHeightChange:a=null}={}){if(!e)return()=>{};const r=794;let d=!1,B=1100;e.innerHTML=`
    ${n?`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;padding:0 2px">
        <span style="font-size:11.5px;font-weight:600;color:#475569">A4 Print Preview</span>
        <div style="display:inline-flex;background:#cbd5e1;border-radius:999px;padding:2px;gap:2px">
          <button type="button" data-pzoom="fit" style="border:0;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;background:#171022;color:#fff">Fit Page</button>
          <button type="button" data-pzoom="full" style="border:0;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;background:transparent;color:#334155">100% Zoom</button>
        </div>
      </div>
    `:""}
    <div data-pdf-scroll style="width:100%;max-width:100%;min-width:0;box-sizing:border-box;${s?"overflow:hidden;":"flex:1;min-height:0;overflow:auto;"}">
      <div data-pdf-paper style="position:relative;width:100%;margin:${d?"0":"0 auto"};background:#fff;border-radius:${s?"4px":"6px"};box-shadow:${s?"none":"0 4px 16px rgba(15,23,42,0.14)"};overflow:hidden;">
        <iframe data-pdf-frame title="Document PDF Preview" scrolling="no" style="position:absolute;top:0;left:0;width:${r}px;height:${B}px;border:0;background:#fff;transform-origin:top left;pointer-events:none;"></iframe>
      </div>
    </div>`;const c=e.querySelector("[data-pdf-scroll]"),o=e.querySelector("[data-pdf-paper]"),g=e.querySelector("[data-pdf-frame]"),p=e.querySelector('[data-pzoom="fit"]'),m=e.querySelector('[data-pzoom="full"]');function w(){if(!o||!g||!e.isConnected)return;const C=(c==null?void 0:c.clientWidth)||e.clientWidth||(window.innerWidth||360)-24,v=Math.max(240,(window.innerWidth||C)-16),f=Math.max(240,s?C:Math.min(C,v)),S=d?1:Math.min(s?.48:1.05,f/r),T=Math.round(r*S),I=Math.round(B*S);g.style.height=`${B}px`,g.style.transform=`scale(${S})`,o.style.width=`${T}px`,o.style.height=`${I}px`,o.style.margin=T<=f?"0 auto":"0",p&&m&&(p.style.background=d?"transparent":"#171022",p.style.color=d?"#334155":"#fff",m.style.background=d?"#171022":"transparent",m.style.color=d?"#fff":"#334155"),a&&a(I)}const u=()=>{var C,v;try{const f=g.contentDocument,S=f==null?void 0:f.querySelector(".sheet");B=Math.max(980,Number(((C=f==null?void 0:f.documentElement)==null?void 0:C.scrollHeight)||0),Number(((v=f==null?void 0:f.body)==null?void 0:v.scrollHeight)||0),Number((S==null?void 0:S.scrollHeight)||0))+10}catch{}w()};p&&m&&(p.onclick=()=>{d=!1,w()},m.onclick=()=>{d=!0,w()});let i=!1;try{const C=g.contentDocument;C&&(C.open(),C.write(A),C.close(),i=!0,u(),Ye(C).then(()=>{u(),setTimeout(u,80)}))}catch{}i||(g.onload=()=>{u();try{Ye(g.contentDocument).then(()=>u())}catch{}},g.srcdoc=A),w();const E=requestAnimationFrame(()=>w()),y=()=>w();return window.addEventListener("resize",y),()=>{cancelAnimationFrame(E),window.removeEventListener("resize",y)}}async function gA({html:e,filename:A="invoice.pdf",title:n="Invoice PDF",text:s="",phone:a="",preferWhatsApp:r=!1}){var d,B,c,o;try{k("Generating PDF...");const g=A.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),p=await bn(e);if(!p)throw new Error("Empty PDF output");if(Number(((B=(d=window.NestBooksNative)==null?void 0:d.getBridgeVersion)==null?void 0:B.call(d))||0)>=2&&((c=window.NestBooksNative)!=null&&c.sharePdfBase64)){window.NestBooksNative.sharePdfBase64(p,g,s||"",a||"",!!r);return}try{const w=await En.writeFile({path:g,data:p,directory:Ne.Cache});await un.share({title:n,text:s,url:w.uri,dialogTitle:r?"Send PDF via WhatsApp":n});return}catch(w){if(/cancel/i.test(String((w==null?void 0:w.message)||"")))return;if((o=window.NestBooksNative)!=null&&o.sharePdfBase64){window.NestBooksNative.sharePdfBase64(p,g,s||"","",!1);return}const u=atob(p),i=new Uint8Array(u.length);for(let v=0;v<u.length;v+=1)i[v]=u.charCodeAt(v);const E=new Blob([i],{type:"application/pdf"}),y=URL.createObjectURL(E),C=document.createElement("a");C.href=y,C.download=g,document.body.appendChild(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(y),5e3),r?Ee(s||n,a):k(`Saved ${g}`)}}catch(g){k((g==null?void 0:g.message)||"Could not create PDF, sharing text instead"),r&&Ee(s||n,a)}}function Ee(e,A=""){const n=String(A||"").replace(/\D/g,""),s=n.length===10?`91${n}`:n,a=s?`https://wa.me/${s}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;QA(a)}function Ut({to:e="",subject:A="",body:n=""}){const s=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(A)}&body=${encodeURIComponent(n)}`;QA(s)}async function HA(){try{const e=await mn.getPhoto({quality:75,allowEditing:!1,resultType:Oe.DataUrl,source:NA.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const A=document.createElement("input");A.type="file",A.accept="image/*",A.onchange=()=>{var a;const n=(a=A.files)==null?void 0:a[0];if(!n)return e(null);const s=new FileReader;s.onload=()=>e({dataBase64:s.result,filename:n.name}),s.readAsDataURL(n)},A.click()})}}function UA(e,A){if(!A||A==="all")return!0;if(!e)return!1;const n=String(e).slice(0,10),s=X();return A==="today"?n===s:A==="month"?n.slice(0,7)===s.slice(0,7):A==="30d"?n>=YA(s,-30):!0}function me({title:e="Select",items:A=[],labelFn:n=d=>d.name||"",subFn:s=()=>"",placeholder:a="Type to search...",onSelect:r}){const d=document.getElementById("nbPickerBackdrop");d&&d.remove();const B=document.createElement("div");B.id="nbPickerBackdrop",B.className="sheet-backdrop",B.style.zIndex="10002",B.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${l(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${l(a)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(B);const c=()=>B.remove();B.addEventListener("click",m=>{m.target===B&&c()}),document.getElementById("nbPickerCloseBtn").onclick=c;const o=document.getElementById("nbPickerList"),g=document.getElementById("nbPickerQuery");function p(m=""){const w=m.trim().toLowerCase(),u=A.filter(i=>w?`${n(i)} ${s(i)}`.toLowerCase().includes(w):!0).slice(0,60);o.innerHTML=u.length?u.map((i,E)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${E}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${l(n(i))}</div>
          ${s(i)?`<div class="text-xs muted">${l(s(i))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',o.querySelectorAll(".nb-pick-item").forEach(i=>{i.onclick=()=>{const E=u[Number(i.dataset.idx)];c(),E&&r&&r(E)}})}g.oninput=m=>p(m.target.value),p(""),setTimeout(()=>g.focus(),50)}const Qn=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,fn=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,hn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,vn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,xn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,Cn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,In=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,Dn=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Mn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,kn=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,Fn=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,Rn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,Sn=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,Tn=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,Un=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Pn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Nn=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,On=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Yn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,zn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,Gn=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,H={invoices:Qn,retail:fn,quotation:hn,einvoice:vn,eway:xn,autosync:Cn,proforma:In,receipts:Dn,debitnote:Mn,creditnote:kn,challan:Fn,purchases:Rn,paymentsMade:Sn,digitalSign:Tn,inventory:Un,ledgers:Pn,reports:Nn,expenses:On,jobWork:Yn,payShop:zn,payTax:Gn};function we(e,A){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${A}"></div>`}function Me(e,A){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${A}"></div>`}function ke(e,A="#EFF6FF",n="#2563EB",s=""){return`<div class="tile-icon ${s}" style="background:${A};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const dA={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'};function Hn(e,{onLoginSuccess:A}){let n="login";async function s(){const a=await cA.getLastIdentifier();e.innerHTML=`
      <div class="app-shell no-nav" style="background:linear-gradient(180deg,#171022 0%,#241938 42%,#f3f4f6 42%)">
        <div style="padding:calc(32px + var(--safe-top)) 18px 24px;color:#fff;text-align:center">
          <div style="width:64px;height:64px;margin:0 auto 12px;border-radius:18px;background:#f5c518;color:#171022;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:24px;box-shadow:0 8px 20px rgba(0,0,0,0.28)">NB</div>
          <h1 style="margin:0;font-size:21px;font-weight:800">Free Invoice by Nest Books</h1>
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
                  Connected Server: <strong style="color:#111827">${l(AA.serverUrl)}</strong><br>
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
            Free Invoice by Nest Books v${ue} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",s()},document.getElementById("tabRegBtn").onclick=()=>{n="register",s()},document.getElementById("serverCfgBtn").onclick=()=>Pt(s);const r=document.getElementById("loginForm");r&&(r.onsubmit=async B=>{var o;B.preventDefault();const c=document.getElementById("loginSubmitBtn");c.disabled=!0,c.textContent="Signing in...";try{const g=Object.fromEntries(new FormData(r).entries()),p=await R("/api/auth/login",{method:"POST",body:JSON.stringify(g),skipAuthRedirect:!0});AA.token=p.token,AA.businessId=String(((o=p.user)==null?void 0:o.business_id)||""),await cA.setToken(p.token),await cA.setBusinessId(AA.businessId),await cA.setLastIdentifier(g.identifier),k(`Welcome, ${p.user.name}`),await A()}catch(g){k(g.message)}finally{c.disabled=!1,c.textContent="Sign In to Nest Books"}});const d=document.getElementById("registerForm");d&&(d.onsubmit=async B=>{var o;B.preventDefault();const c=document.getElementById("regSubmitBtn");c.disabled=!0,c.textContent="Creating account...";try{const g=Object.fromEntries(new FormData(d).entries()),p=await R("/api/auth/register",{method:"POST",body:JSON.stringify(g),skipAuthRedirect:!0});AA.token=p.token,AA.businessId=String(((o=p.user)==null?void 0:o.business_id)||""),await cA.setToken(p.token),await cA.setBusinessId(AA.businessId),await cA.setLastIdentifier(g.email||g.mobile),k("Account created"),await A()}catch(g){k(g.message)}finally{c.disabled=!1,c.textContent="Create Nest Books Account"}})}s()}function Pt(e=null){Y({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${l(AA.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Bn.map(A=>`<button type="button" class="filter-chip srv-preset" data-url="${l(A.url)}">${l(A.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const A=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(s=>{s.onclick=()=>{A.value=s.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const s=await pn(A.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${l(s.version||"1.0.0")})</span>`}catch(s){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${l(s.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const s=A.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(s))return k("Enter a valid http:// or https:// URL");AA.serverUrl=s,await cA.setServerUrl(s),N(),k("Server URL saved"),e&&e()}}})}function ie(e,A="einvoice"){var s,a;const n=((a=(s=e.boot)==null?void 0:s.business)==null?void 0:a.id)||"1";return A==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function Nt(e){try{return!!localStorage.getItem(ie(e,"einvoice"))}catch{return!1}}function Ot(e){try{return!!localStorage.getItem(ie(e,"eway"))}catch{return!1}}function ee(){Y({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{N(),QA(bA.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{N(),QA(bA.whatsappUrl)}}})}function Yt(e,{title:A,targetScreen:n}){Y({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${A}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${H.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${H.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{N(),e.navigate(n)}}})}function zt(e){Yt(e,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Gt(e){Yt(e,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function ze(e,A,n,s){return`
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

      <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#1f2937">${l(A)}</h2>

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
    </form>`}function Ht(e,A,n,s,a){document.getElementById("portalBackBtn").onclick=()=>A.back(),document.getElementById("portalHelpBtn").onclick=()=>ee(),e.querySelectorAll(".p-call-help").forEach(r=>{r.onclick=()=>ee()}),e.querySelectorAll(".p-toggle-pass").forEach(r=>{r.onclick=()=>{const d=r.parentElement.querySelector(".p-pass");d&&(d.type=d.type==="password"?"text":"password")}}),e.querySelectorAll(".portal-login-form").forEach(r=>{r.onsubmit=d=>{d.preventDefault();const B=r.querySelector(".p-gstin").value.trim().toUpperCase(),c=r.querySelector(".p-user").value.trim(),o=r.querySelector(".p-pass").value;if(B.length<15)return k("Enter a valid 15-character GSTIN");if(!c||!o)return k("Enter Username and Password");localStorage.setItem(ie(A,n),JSON.stringify({gstin:B,username:c,linkedAt:new Date().toISOString()})),k(a),A.navigate(s)}})}function Ln(e,A){var a;const n=((a=A.boot)==null?void 0:a.business)||{};let s={};try{s=JSON.parse(localStorage.getItem(ie(A,"einvoice"))||"{}")}catch{s={}}e.innerHTML=`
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
        ${ze("einv","E-Invoice System Login",s.gstin||n.gstin||"",s.username||"")}
      </div>
    </div>`,Ht(e,A,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function _n(e,A){var r;const n=((r=A.boot)==null?void 0:r.business)||{};let s={};try{s=JSON.parse(localStorage.getItem(ie(A,"eway"))||"{}")}catch{s={}}const a=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];e.innerHTML=`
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
        ${ze("ewb1","E-way Bill System Login",s.gstin||n.gstin||"",s.username||"")}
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
          ${a.map(([d,B,c,o])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${o?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${o}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${c};display:grid;place-items:center;font-size:28px">${d}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${B}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${ze("ewb2","E-way Bill System Login",s.gstin||n.gstin||"",s.username||"")}
      </div>
    </div>`,Ht(e,A,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function Lt(e=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${e?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${l(e)}</div>`:""}
      </div>
    </div>`}function Jn(e,A){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];e.innerHTML=`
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
          ${Lt()}
          <h2 style="margin:6px 0 6px;font-size:18px;font-weight:700;color:#111827">Bharat Connect Sync</h2>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            Send Invoices Instantly and Sync Real-Time Status Updates
          </p>

          <div style="display:flex;flex-direction:column;gap:18px">
            ${n.map(([s,a,r])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${s}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${a}</div>
                  <div class="text-sm muted" style="line-height:1.4">${r}</div>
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>A.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>ee(),document.getElementById("bcSetupNowBtn").onclick=()=>A.navigate("autosync-integration")}function jn(e,A){var B,c;const n=((B=A.boot)==null?void 0:B.business)||{},s=((c=A.boot)==null?void 0:c.current_user)||{},a=n.phone||s.mobile||s.email||"Business Account";e.innerHTML=`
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
          ${Lt("For Business")}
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>A.back(),document.getElementById("bcIntHelpBtn").onclick=()=>ee(),document.getElementById("bcTermsLink").onclick=o=>{o.preventDefault(),o.stopPropagation(),Y({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>N()}})};const r=document.getElementById("bcAgreeChk"),d=document.getElementById("bcProceedBtn");r.onchange=()=>{d.disabled=!r.checked,d.style.opacity=r.checked?"1":"0.55"},d.onclick=async()=>{if(r.checked){d.disabled=!0,d.textContent="Connecting...";try{await R("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await A.reloadBoot(),k("Bharat Connect Autosync enabled"),A.navigate("tax-settings")}catch(o){k(o.message||"Could not enable Autosync"),d.disabled=!1,d.textContent="Proceed"}}}}async function yt(e,A){var B;const n=((B=A.boot)==null?void 0:B.business)||{},s=!!(n.gstin||"").trim(),a=[{label:"e-Invoice",screen:"module-einvoice",img:H.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:H.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:H.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:H.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:H.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:H.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:H.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:H.challan}],r=[{label:"Purchases",screen:"purchases",img:H.purchases},{label:"Payments Made",screen:"payments-made",img:H.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:H.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:H.inventory},{label:"Ledgers",screen:"ledgers",img:H.ledgers},{label:"Reports",screen:"reports",img:H.reports},{label:"Expenses",screen:"expenses",img:H.expenses},{label:"Job Work",screen:"module-job-work",img:H.jobWork,badge:"New"}];e.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${l(!n.name||n.name==="Nest Books"?"Free Invoice by Nest Books":n.name)}</span>
          </div>
          <div class="gst-status-pill ${s?"reg":"unreg"}">
            ${s?`GST · ${l(n.gstin)}`:"Unregistered"}
          </div>
        </button>

        <button type="button" class="header-create-link" id="topCreateInvBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${dA.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${Me(H.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${Me(H.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${Me(H.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${a.map(c=>`
            <button type="button" class="action-tile" data-nav="${c.screen}">
              ${c.badge?`<span class="badge-new">${c.badge}</span>`:""}
              ${we(c.img,l(c.label))}
              <span class="tile-label">${l(c.label)}</span>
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
          ${r.map(c=>`
            <button type="button" class="action-tile" data-nav="${c.screen}">
              ${c.badge?`<span class="badge-new">${c.badge}</span>`:""}
              ${we(c.img,l(c.label))}
              <span class="tile-label">${l(c.label)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section id="homeCapitalBanner" style="background:linear-gradient(135deg,#fffef8 0%,#fef3c7 100%);border:1px solid #fde68a;border-radius:16px;padding:16px 14px;box-shadow:0 4px 14px rgba(15,23,42,0.06);display:grid;grid-template-columns:1.25fr 0.75fr;gap:10px;align-items:center">
        <div>
          <div style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#78350f;margin-bottom:6px">
            <span style="width:16px;height:16px;border-radius:50%;background:#f5c518;display:inline-flex;align-items:center;justify-content:center;font-size:10px">₹</span>
            <span>Nest Books Capital</span>
          </div>
          <div style="font-size:18px;font-weight:800;line-height:1.2;color:#1c1917">Quick Loans<br>by Nest Books Capital</div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin:8px 0">
            <span style="background:#fff;border:1px solid #e5e7eb;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:600;color:#334155">Salary Advance</span>
            <span style="background:#fff;border:1px solid #e5e7eb;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:600;color:#334155">Small Business Loans</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;font-size:11px;color:#44403c;margin-bottom:10px">
            <div><span style="color:#9a3412;font-weight:700">✓</span> Quick Approvals</div>
            <div><span style="color:#9a3412;font-weight:700">✓</span> Interest Rates Starting at <strong>3%*</strong></div>
            <div><span style="color:#9a3412;font-weight:700">✓</span> 100% Digital Process</div>
          </div>
          <button type="button" id="homeApplyLoanBtn" style="background:#f5c518;color:#111827;border-radius:8px;padding:7px 14px;font-size:11px;font-weight:800;letter-spacing:0.3px">APPLY NOW →</button>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px">
          <div style="width:86px;height:108px;border-radius:16px;background:linear-gradient(180deg,#dbeafe 0%,#fef3c7 100%);border:2px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,0.08);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;text-align:center">
            <span style="font-size:34px">💼</span>
            <span style="font-size:10px;font-weight:700;color:#1e3a8a;margin-top:4px">Instant Business Credit</span>
          </div>
          <div style="background:#fff;border:1.5px solid #9a3412;border-radius:999px;padding:3px 8px;font-size:9px;font-weight:700;color:#7c2d12;text-align:center">✓ Verified NBFC Partners</div>
        </div>
      </section>
    </div>

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${dA.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `;const d=(c,o)=>{const g=e.querySelector(`#${c}`)||document.getElementById(c);g&&(g.onclick=o)};d("openDrawerBtn",()=>A.openDrawer()),d("openCompanySwitchBtn",()=>ye(A)),d("topCreateInvBtn",()=>A.navigate("invoice-create")),d("fabCreateInvBtn",()=>A.navigate("invoice-create")),d("homeApplyLoanBtn",()=>Y({title:"Nest Books Capital",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Apply for working capital, salary advance, or small business loans with 100% digital verification.</p>
      <form id="loanReqForm">
        <div class="field"><label>Required Loan Amount (₹)</label><input class="input" type="number" name="amount" placeholder="e.g. 200000" required></div>
        <div class="field"><label>Business Contact Number</label><input class="input" type="tel" name="phone" value="${l(n.phone||"")}" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Request Callback</button>
      </form>`,onOpen:()=>{const c=document.getElementById("loanReqForm");c&&(c.onsubmit=o=>{o.preventDefault(),N(),k("Loan callback request submitted")})}})),e.querySelectorAll("[data-nav]").forEach(c=>{c.onclick=()=>{const o=c.dataset.nav;if(o==="module-einvoice"&&!Nt(A)){zt(A);return}if(o==="module-eway-bill"&&!Ot(A)){Gt(A);return}A.navigate(o)}})}function Kn(e,A){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",H.invoices],["Retail Invoices","retail",H.retail],["Quotations","quotations",H.quotation],["Proforma Invoices","module-proforma",H.proforma],["Delivery Challans","module-delivery-challans",H.challan],["Payment Receipts","payment-receipts",H.receipts],["Credit Notes","module-credit-notes",H.creditnote],["Sales Debit Notes","module-sales-debit-note",H.debitnote],["Sales Orders","sales-orders",H.invoices],["e-Invoice","module-einvoice",H.einvoice],["e-Way Bills","module-eway-bill",H.eway],["Export Invoices","module-export-invoice",H.proforma],["Recurring Invoices","module-recurring-invoices",H.autosync],["Refund Vouchers","module-refund-vouchers",H.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",H.purchases],["Purchase Orders","purchase-orders",H.purchases],["Debit Notes","module-debit-notes",H.debitnote],["Payments Made","payments-made",H.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",H.paymentsMade],["Expenses","expenses",H.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",H.reports],["Inventory & Stock","inventory",H.inventory],["Party Ledgers","ledgers",H.ledgers],["Masters (Party & Item)","masters",H.retail],["Banking & Cash","banking",H.expenses],["Accounting","accounting",H.ledgers],["Financial Reports","reports",H.reports],["Job Work","module-job-work",H.jobWork],["Digital Signature","digital-signature",H.digitalSign],["Manage Staff","staff",H.paymentsMade],["GST Filing","gst-filing",H.einvoice],["Restore Deleted Docs","restore-deleted",H.autosync]]}];e.innerHTML=`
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
            ${s.items.map(([a,r,d])=>`
              <button type="button" class="action-tile" data-nav="${r}">
                ${we(d,l(a))}
                <span class="tile-label">${l(a)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>A.back(),e.querySelectorAll("[data-nav]").forEach(s=>{s.onclick=()=>{const a=s.dataset.nav;if(a==="module-einvoice"&&!Nt(A)){zt(A);return}if(a==="module-eway-bill"&&!Ot(A)){Gt(A);return}A.navigate(a)}})}function ye(e){var s,a,r;const A=((s=e.boot)==null?void 0:s.businesses)||[],n=(r=(a=e.boot)==null?void 0:a.business)==null?void 0:r.id;Y({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${A.map(d=>`
          <button type="button" class="doc-card switch-biz-row" data-id="${d.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${d.id===n?"#171022":"#e5e7eb"}">
            <div>
              <div class="fw-700">${l(d.name)}</div>
              <div class="text-xs muted">${l(d.state||"India")} · ${d.gstin?l(d.gstin):"Unregistered"}</div>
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
            <div class="field"><label>State</label><select class="select" name="state">${CA.map(d=>`<option ${d==="Maharashtra"?"selected":""}>${l(d)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(B=>{B.onclick=async()=>{const c=Number(B.dataset.id);await R("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:c})}).catch(()=>{}),AA.businessId=String(c),await cA.setBusinessId(AA.businessId),N(),k("Switched active business"),await e.reloadBoot(),e.rerender()}});const d=document.getElementById("addCompanyForm");d&&(d.onsubmit=async B=>{B.preventDefault();const c=Object.fromEntries(new FormData(d).entries()),o=await R("/api/businesses",{method:"POST",body:JSON.stringify(c)});AA.businessId=String(o.id),await cA.setBusinessId(AA.businessId),N(),k("New business created"),await e.reloadBoot(),e.rerender()})}})}async function $n(e,A){let n="fy",s="sales",a="2026-04-01",r=X();function d(g){n=g;const p=X();g==="month"?(a=`${p.slice(0,7)}-01`,r=p):g==="30d"?(a=YA(p,-30),r=p):(a="2026-04-01",r=p),B()}async function B(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${iA(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>A.back();try{const g=await R(`/api/dashboard?from=${encodeURIComponent(a)}&to=${encodeURIComponent(r)}`),p=g.kpis||{},m=g.trend||[];o(g,p,m)}catch(g){k(g.message)}}function c(g,p){const m=g.map(C=>Number(C[p]||0)),w=Math.max(1,...m),u=320,i=130,E=Math.max(12,Math.floor((u-24)/Math.max(1,g.length))-6),y=g.map((C,v)=>{const f=14+v*((u-28)/Math.max(1,g.length)),S=Math.max(3,Number(C[p]||0)/w*86),T=98-S,I=p==="sales"?"#f5c518":p==="purchases"?"#2563eb":p==="collections"?"#16a34a":"#ea580c";return`<rect x="${f.toFixed(1)}" y="${T.toFixed(1)}" width="${E}" height="${S.toFixed(1)}" rx="4" fill="${I}" />
              <text x="${(f+E/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${l((C.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${u} ${i}" style="width:100%;height:140px;display:block">${y}</svg>`}function o(g,p,m){const w=g.outstanding_receivables||[],u=g.outstanding_payables||[],i=m.reduce((v,f)=>v+Number(f.sales||0),0),E=m.reduce((v,f)=>v+Number(f.purchases||0),0),y=m.reduce((v,f)=>v+Number(f.collections||0),0),C=m.reduce((v,f)=>v+Number(f.expenses||0),0);e.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${V(a)} → ${V(r)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${P(p.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${P(p.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${P(p.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${P(p.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${re(p.sales??i)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${re(p.purchases??E)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${re(p.collections??y)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${re(p.expenses??C)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(v=>`<button type="button" class="filter-chip ${s===v?"active":""}" data-trend="${v}">${v[0].toUpperCase()+v.slice(1)}</button>`).join("")}
          </div>
          ${m.length?c(m,s):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${w.length})</h2>
          ${w.length?w.slice(0,6).map(v=>`
            <div class="list-row">
              <div><div class="fw-700">${l(v.customer_name||v.number)}</div><div class="text-xs muted">${l(v.number)} · Due ${V(v.due_date)}</div></div>
              <strong style="color:#16a34a">${P(v.balance??v.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${u.length})</h2>
          ${u.length?u.slice(0,6).map(v=>`
            <div class="list-row">
              <div><div class="fw-700">${l(v.supplier_name||v.number)}</div><div class="text-xs muted">${l(v.number)} · ${V(v.purchase_date)}</div></div>
              <strong style="color:#dc2626">${P(v.balance??v.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>A.back(),document.getElementById("dashRefreshBtn").onclick=B,e.querySelectorAll("[data-range]").forEach(v=>{v.onclick=()=>d(v.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(v=>{v.onclick=()=>{s=v.dataset.trend,o(g,p,m)}})}B()}async function Vn(e,A){let n="overview";async function s(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${iA(4)}</div>`;try{const[r,d,B,c]=await Promise.all([R("/api/payments"),R("/api/invoices"),R("/api/purchases"),R("/api/dashboard")]);a(r,d,B,c)}catch(r){k(r.message)}}function a(r,d,B,c){var U,F,O;const o=((U=A.boot)==null?void 0:U.business)||{},g=r.filter(M=>M.party_type==="customer"),p=r.filter(M=>M.party_type==="supplier"),m=d.filter(M=>Number(M.grand_total)>Number(M.paid_amount||0)&&M.status!=="Cancelled"),w=B.filter(M=>Number(M.grand_total)>Number(M.paid_amount||0)),u=g.reduce((M,z)=>M+Number(z.amount||0),0),i=p.reduce((M,z)=>M+Number(z.amount||0),0),E=Number(((F=c==null?void 0:c.kpis)==null?void 0:F.gst_payable)??((O=c==null?void 0:c.cards)==null?void 0:O.gstToPay)??0),y=[["Credit Card Bill...","Business Card Bill",dA.wallet],["Mobile Prepaid","Prepaid Plans",dA.billPhonePre],["Mobile Postpaid","Monthly Postpaid",dA.billPhonePost],["FASTag","Fleet Tolls",dA.truck],["Electricity","Office Power Utility",dA.bulb],["Insurance (Health /...","Business & Health Cover",dA.shield],["DTH","TV Services",dA.dish],["Broadband Postpaid","Internet / Leased Line",dA.router]];e.innerHTML=`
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
                <div class="text-xs muted" style="margin-top:4px">Paid: ${P(i)}</div>
              </div>
              <img src="${H.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${P(E)}</div>
              </div>
              <img src="${H.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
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
              ${y.map(([M,z,J])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${l(M)}" data-desc="${l(z)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${J}</svg>
                  </div>
                  <span class="tile-label">${l(M)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${P(u)} · Due: ${m.length} invoices</div>
              </div>
              <button type="button" class="section-link" id="openPayHistoryTab">History (${r.length}) ›</button>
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
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${H.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${H.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${H.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${H.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${H.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${H.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${H.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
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
            <button type="button" class="filter-chip active" data-tab="history">History (${r.length})</button>
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${m.length+w.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${r.length?r.map(M=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${l(M.party_name||"-")} <span class="chip ${M.party_type==="customer"?"chip-paid":"chip-unpaid"}">${M.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${V(M.payment_date)} · ${l(M.payment_mode||M.mode||"Bank")} ${M.reference?`· Ref: ${l(M.reference)}`:""}</div>
                </div>
                <strong style="color:${M.party_type==="customer"?"#16a34a":"#dc2626"}">${P(M.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${r.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${m.length+w.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${m.length})</h2>
            ${m.length?m.map(M=>{const z=Number(M.grand_total)-Number(M.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(M.customer_name)}</div>
                    <div class="text-xs muted">${l(M.number)} · Total ${P(M.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${P(z)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${M.id}" data-cid="${M.customer_id}" data-due="${z}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${w.length})</h2>
            ${w.length?w.map(M=>{const z=Number(M.grand_total)-Number(M.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(M.supplier_name)}</div>
                    <div class="text-xs muted">${l(M.number)} · ${V(M.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${P(z)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${M.supplier_id}" data-due="${z}" data-id="${M.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>RA("customer",{},s,A);const C=document.getElementById("payProfileBtn");C&&(C.onclick=()=>A.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(M=>{M.onclick=()=>{n=M.dataset.tab,a(r,d,B,c)}});const v=document.getElementById("openPayHistoryTab");v&&(v.onclick=()=>{n="history",a(r,d,B,c)});const f=document.getElementById("actBizPayBtn");f&&(f.onclick=()=>RA("supplier",{},s,A));const S=document.getElementById("actCollectBtn");S&&(S.onclick=()=>RA("customer",{},s,A));const T=document.getElementById("actPayLinkBtn");T&&(T.onclick=()=>Wn(o,m));const I=document.getElementById("actTaxBtn");I&&(I.onclick=()=>A.navigate("gst-filing"));const b=document.getElementById("promoCreateInvBtn");b&&(b.onclick=()=>A.navigate("invoice-create"));const Q=(M,z)=>{Y({title:`${M} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${l(M)} (${l(z)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},h=document.getElementById("bbpsFeeInfoBtn");h&&(h.onclick=()=>Q("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(M=>{M.onclick=()=>Q(M.dataset.service,M.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(M=>{M.onclick=()=>RA("customer",{party_id:M.dataset.cid,document_id:M.dataset.id,amount:M.dataset.due},s,A)}),e.querySelectorAll(".pay-sup-btn").forEach(M=>{M.onclick=()=>RA("supplier",{party_id:M.dataset.sid,document_id:M.dataset.id,amount:M.dataset.due},s,A)})}s()}function RA(e,A={},n,s){var r,d;const a=e==="customer"?((r=s.boot)==null?void 0:r.customers)||[]:((d=s.boot)==null?void 0:d.suppliers)||[];Y({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${e==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${a.map(B=>`<option value="${B.id}" ${String(B.id)===String(A.party_id||"")?"selected":""}>${l(B.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${l(A.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${X()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const B=document.getElementById("nbRecordPayForm");B.onsubmit=async c=>{c.preventDefault();const o=Object.fromEntries(new FormData(B).entries());o.party_type=e,A.document_id&&(o.document_id=Number(A.document_id)),await R("/api/payments",{method:"POST",body:JSON.stringify(o)}),N(),k("Payment saved & synced"),n&&n()}}})}function Wn(e,A){const n=(e.upi_id||"").trim();Y({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${l(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${A.map(s=>`<option value="${Number(s.grand_total)-Number(s.paid_amount||0)}" data-no="${l(s.number)}">${l(s.number)} · ${l(s.customer_name)} (${P(Number(s.grand_total)-Number(s.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const s=document.getElementById("closeUpiMissing");if(s){s.onclick=N;return}const a=document.getElementById("upiInvSel"),r=document.getElementById("upiAmtInput");a.onchange=()=>{a.value&&(r.value=Number(a.value).toFixed(2))};const d=()=>{const B=Number(r.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${B}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!r.value)return k("Enter amount");const B=d();Ee(`Hello, please pay ₹${r.value} to ${e.name} via UPI ID ${n}.
UPI Link: ${B}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!r.value)return k("Enter amount");QA(d())}}})}const de={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24","Dadra and Nagar Haveli and Daman and Diu":"26",Maharashtra:"27",Karnataka:"29",Goa:"30",Lakshadweep:"31",Kerala:"32","Tamil Nadu":"33",Puducherry:"34","Andaman and Nicobar Islands":"35",Telangana:"36","Andhra Pradesh":"37","Andhra Pradesh (New)":"37",Ladakh:"38"};function nA(e="",A=""){const n=String(A||"").trim().toUpperCase();if(/^\d{2}[A-Z0-9]{13}$/i.test(n)||/^\d{2}[A-Z]{5}/.test(n))return n.slice(0,2);const s=String(e||"").trim();if(!s)return"";if(de[s])return de[s];const a=s.replace(/\s*\(New\)$/i,"").trim(),r=Object.keys(de).find(d=>d.toLowerCase()===s.toLowerCase()||d.toLowerCase()===a.toLowerCase());return r?de[r]:""}function Xn(e=""){const A=String(e||"").trim().toUpperCase();return!A||/^(URP|UNREGISTERED)$/i.test(A)?!0:/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(A)}function Zn(e=""){const A=String(e||"").trim();return A?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(A):!0}function qn(e=""){const A=String(e||"").replace(/\D/g,"");return A?A.length>=9&&A.length<=15:!0}function Ai(e=""){const A=String(e||"").trim();return A?/^\d{6}$/.test(A):!0}function Ke(e=""){const A=String(e||"").trim().toUpperCase();return A?/^[A-Z]{4}0[A-Z0-9]{6}$/.test(A):!0}function _t(e={}){const A=[];return String(e.name||"").trim()||A.push("Company Name is required"),Zn(e.email)||A.push("Enter a valid Email address"),qn(e.phone)||A.push("Enter a valid Mobile Number"),Ai(e.pincode)||A.push("Pincode must be 6 digits"),Xn(e.gstin)||A.push("GSTIN format looks invalid (15 characters, e.g. 37EHFPK1342K1Z9)"),Ke(e.bank_ifsc)||A.push("IFSC format looks invalid (11 characters, e.g. UTIB0004121)"),A}function $e({bank_account_holder:e="",bank_account_number:A="",bank_ifsc:n="",bank_name:s="",bank_branch:a=""}={}){const r=[];return e&&r.push(`Holder: ${e.trim()}`),A&&r.push(`Account: ${A.trim()}`),n&&r.push(`IFSC: ${n.trim().toUpperCase()}`),s&&r.push(`Bank: ${s.trim()}`),a&&r.push(`Branch: ${a.trim()}`),r.join(`
`)}function SA(e={}){const A=e.bank_details||e.bank||"",n=typeof A=="object"?"":String(A||""),s=a=>{const r=n.match(a);return r?r[1].trim():""};return{bank_account_holder:e.bank_account_holder||(typeof A=="object"?A.holder||"":s(/(?:Account\s*)?Holder(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||e.name||"",bank_account_number:e.bank_account_number||(typeof A=="object"?A.account_no||A.acc||"":s(/(?:Bank\s*)?(?:A\/C|Account(?:\s*No\.?| Number)?|Acc)[:\s-]+([A-Z0-9]+)/i))||"",bank_ifsc:e.bank_ifsc||(typeof A=="object"?A.ifsc||"":s(/(?:Bank\s*)?IFSC(?:\s*Code)?[:\s-]+([A-Z0-9]{11})/i))||"",bank_name:e.bank_name||(typeof A=="object"?A.bank_name||A.bank||"":s(/Bank(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||"",bank_branch:e.bank_branch||(typeof A=="object"?A.branch||"":s(/(?:Bank\s*)?Branch(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||""}}function bt(e){const A=Math.round(Math.abs(Number(e||0)));if(A===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],s=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],a=p=>p<20?n[p]:`${s[Math.floor(p/10)]}${p%10?" "+n[p%10]:""}`,r=p=>{const m=Math.floor(p/100),w=p%100;return`${m?n[m]+" Hundred":""}${m&&w?" ":""}${w?a(w):""}`.trim()};let d=[];const B=Math.floor(A/1e7),c=Math.floor(A%1e7/1e5),o=Math.floor(A%1e5/1e3),g=A%1e3;return B&&d.push(`${a(B)} Crore`),c&&d.push(`${a(c)} Lakh`),o&&d.push(`${a(o)} Thousand`),g&&d.push(r(g)),`${d.join(" ")} Rupees Only`}function ZA(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function mA(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(e||0))}function ei(e){const A=Number(e||0),n=Math.round(A*100)%10!==0;return new Intl.NumberFormat("en-IN",{minimumFractionDigits:n?2:1,maximumFractionDigits:2}).format(A)}function Fe(e=""){return String(e||"").replace(/\s+/g," ").replace(/^((?:m\/s\.?\s*){2,})/i,"M/S. ").trim()}function Ge(e=""){return String(e||"").replace(/,{2,}/g,", ").replace(/\s*,\s*/g,", ").replace(/\s+/g," ").replace(/^,\s*/g,"").trim()}function ti(e="",A="",n="",s=""){const a=Ge(e),r=a.toLowerCase(),d=[];return A&&!r.includes(String(A).trim().toLowerCase())&&d.push(String(A).trim()),n&&!r.includes(String(n).replace(/\s*\(New\)$/i,"").trim().toLowerCase())&&d.push(String(n).trim()),s&&!r.includes(String(s).trim())&&d.push(String(s).trim()),[a.replace(/,\s*$/,""),...d].filter(Boolean).join(", ")}function ni(e={},A={},n={}){const a=(e.bank_account_holder||e.bank_account_number||e.bank_ifsc||e.bank_name||e.bank_branch?SA({...A,...e}):null)||SA(n.bank?{...A,bank_details:n.bank}:A);return{holder:a.bank_account_holder||A.name||"-",acc:a.bank_account_number||"-",ifsc:a.bank_ifsc||"-",bank:a.bank_name||"-",branch:a.bank_branch||"-"}}const He={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!1,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!1,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function Ve(){try{const e=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...He,...e}}catch{return{...He}}}function Qt(e={}){const A={...Ve(),...e};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(A))}catch{}return A}const ve=[{key:"Classic",label:"Classic (Ref)",hdrBg:"#dbeafe",boxBdr:"1px solid #1e293b",previewLbl:"TAX INVOICE"},{key:"Clean",label:"Clean",hdrBg:"#fff",boxBdr:"none",previewLbl:"CLEAN"},{key:"Tally",label:"Tally",hdrBg:"#fff",boxBdr:"1px solid #111827",previewLbl:"TALLY GRID"},{key:"Detailed",label:"Detailed",hdrBg:"#dbeafe",boxBdr:"1px solid #1e3a8a",previewLbl:"DETAILED"}];function We(e=""){const A=String(e||"").trim().toLowerCase();return A==="clean"||A==="modern"?"Clean":A==="tally"||A==="latest"?"Tally":A==="detailed"?"Detailed":A==="minimal"?"Minimal":"Classic"}function Xe(e="Tax Invoice"){const A=String(e||"").toLowerCase();return A.includes("credit note")||A.includes("sales return")?"nb_cn_template":A.includes("purchase invoice")||A.includes("bill of supply")?"nb_pur_template":A.includes("quotation")?"nb_quotation_template":A.includes("debit note")||A.includes("purchase return")?"nb_dn_template":A.includes("challan")?"nb_dc_template":"nb_invoice_template"}function Jt(){try{localStorage.getItem("nb_v13_tpl_init")||(localStorage.setItem("nb_invoice_template","Classic"),localStorage.setItem("nb_v13_tpl_init","1"))}catch{}}function se(e="Tax Invoice"){Jt();try{const A=Xe(e),n=localStorage.getItem(A)||localStorage.getItem("nb_invoice_template")||"Classic";return We(n)}catch{return"Classic"}}function xe(e="Tax Invoice",A="Classic"){Jt();const n=We(A);try{const s=Xe(e);localStorage.setItem(s,n),s==="nb_invoice_template"&&localStorage.setItem("nb_invoice_template",n)}catch{}return n}function ii(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...He}}function lA(e,A={},n="Tax Invoice",s=""){var it;const a=Ve(),d=(s?We(s):se(n)).toLowerCase(),B=OA(A.logo_url),c=OA(e.signature_url||""),o=e.items||[],g=Number(e.igst_total||0)>0,p=o.reduce((tA,xA)=>tA+Number(xA.quantity||0),0),m=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),w=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:(()=>{try{return typeof e.extra_details=="string"&&e.extra_details?JSON.parse(e.extra_details):{}}catch{return{}}})(),u=ni(e,A,w),i=e.seller_state||A.state||"",E=e.seller_state_code||A.state_code||nA(i,A.gstin)||"-",y=e.billing_state||e.place_of_supply||e.customer_state||i||"",C=e.billing_state_code||e.place_of_supply_code||nA(y,e.customer_gstin)||"-",v=e.same_as_billing!==void 0?Number(e.same_as_billing)!==0:!0,f=Fe(!v&&e.consignee_name?e.consignee_name:e.customer_name||"-"),S=!v&&e.consignee_gstin!==void 0?e.consignee_gstin||"":e.customer_gstin||"",T=!v&&e.consignee_state?e.consignee_state:y,I=!v&&e.consignee_state_code?e.consignee_state_code:nA(T,S)||C,b=e.reverse_charge??w.reverse_charge??"No",Q=e.challan_no??w.challan_no??"",h=e.vehicle_no??w.vehicle_no??"",U=e.supply_date||w.supply_date||e.invoice_date||e.quotation_date||"",F=e.place_of_supply||"",O=Fe(A.name||"Nest Books Business"),M=ti(A.address||"",A.city||"",A.state||"",A.pincode||""),z=Fe(e.customer_name||"-"),J=Ge(e.billing_address||e.customer_address||"")||"-",D=v?J:Ge(e.shipping_address||e.customer_shipping_address||e.billing_address||e.customer_address||"")||"-",x=e.terms_conditions||A.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,G=String(x).split(/\r?\n/).filter(Boolean).map(tA=>`<div>${l(tA)}</div>`).join(""),K=Math.max(0,8-o.length),$=o.map((tA,xA)=>{const kA=Number(tA.quantity||0),ae=Number(tA.rate||0),FA=Number(tA.gst_rate||0),PA=Number(tA.taxable_amount??kA*ae),JA=Number(tA.cgst??(g?0:PA*FA/200)),jA=Number(tA.sgst??(g?0:PA*FA/200)),pA=Number(tA.igst??(g?PA*FA/100:0)),Ce=Number(tA.total??PA+JA+jA+pA);return`
      <tr>
        <td class="c">${xA+1}</td>
        <td class="prod-cell">${l(tA.product_name||tA.description||"Item")}${tA.description&&tA.product_name&&tA.description!==tA.product_name?`<br><span class="muted">${l(tA.description)}</span>`:""}</td>
        <td class="c">${l(tA.hsn_sac||"-")}</td>
        <td class="r num">${ZA(kA)}</td>
        <td class="c">${l(tA.unit||"PCS")}</td>
        <td class="r num">${ei(ae)}</td>
        <td class="r num">${mA(PA)}</td>
        ${g?`
          <td class="c num">${FA.toFixed(2)}%</td>
          <td class="r num">${mA(pA)}</td>
        `:`
          <td class="c num">${(FA/2).toFixed(2)}%</td>
          <td class="r num">${mA(JA)}</td>
          <td class="c num">${(FA/2).toFixed(2)}%</td>
          <td class="r num">${mA(jA)}</td>
        `}
        <td class="r num"><strong>${mA(Ce)}</strong></td>
      </tr>`}).join("")+Array.from({length:K}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${g?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),j=d==="tally",q=d==="clean",L=d==="detailed",eA=d==="minimal";if((n==="Delivery Challan"||n==="Inward Delivery Challan")&&!j&&!q&&!L&&!eA){const tA=o.map((pA,Ce)=>{const st=Number(pA.quantity||0),at=Number(pA.rate||0),ot=Number(pA.taxable_amount??st*at),Vt=Number(pA.total??ot);return`
        <tr>
          <td class="c">${Ce+1}</td>
          <td><strong>${l(pA.product_name||pA.description||"Item")}</strong>${pA.description&&pA.product_name&&pA.description!==pA.product_name?`<br><span class="muted">${l(pA.description)}</span>`:""}</td>
          <td class="c">${ZA(st)}</td>
          <td class="c">${l(pA.unit||"")}</td>
          <td class="r">${mA(at)}</td>
          <td class="r">${mA(ot)}</td>
          <td class="r"><strong>${mA(Vt)}</strong></td>
        </tr>`}).join(""),xA=Math.max(0,12-o.length),kA=Array.from({length:xA}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),ae=n.toUpperCase(),FA=n==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",PA=n==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",JA=Number(e.taxable_total??e.grand_total??0),jA=Number(e.grand_total??JA);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${l(n)} - ${l(e.number||"")}</title>
      <style>
        ${Et}
        @page { size: A4 portrait; margin: 8mm; }
        * { box-sizing: border-box; font-family: "NBDejaVuSans", "DejaVu Sans", Arial, sans-serif !important; }
        html, body { background: #fff; margin: 0; padding: 0; width: 100%; font-family: "NBDejaVuSans", "DejaVu Sans", Arial, sans-serif !important; }
        body { color: #111827; padding: 14px 16px; font-size: 11px; line-height: 1.38; -webkit-font-smoothing: antialiased; }
        .sheet { border: 1.3px solid #111827; width: 100%; max-width: 762px; min-width: 720px; min-height: 980px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; }
        @media print {
          body { padding: 0; }
          .sheet { min-width: 0; max-width: none; min-height: auto; }
        }
        .hdr { text-align: center; padding: 12px 16px 10px; border-bottom: 1px solid #111827; }
        .hdr-name { font-size: 16.5px; font-weight: 800; color: #111827; margin-bottom: 4px; }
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
        table.dc-items { width: 100%; border-collapse: collapse; table-layout: fixed; flex: 1; }
        table.dc-items th { border-bottom: 1px solid #111827; border-right: 1px solid #d1d5db; padding: 6px; font-size: 11px; font-weight: 700; text-align: center; background: #fff; }
        table.dc-items th:last-child { border-right: none; }
        table.dc-items td { border-right: 1px solid #d1d5db; padding: 5px 6px; vertical-align: top; font-size: 11px; font-variant-numeric: tabular-nums; word-break: break-word; }
        table.dc-items td:last-child { border-right: none; }
        table.dc-items tr.blank-row td { height: 24px; }
        table.dc-items tfoot td { border-top: 1px solid #111827; border-bottom: 1px solid #111827; background: #fdf7e7; font-weight: 700; padding: 6px; font-size: 11px; font-variant-numeric: tabular-nums; }
        .c { text-align: center; }
        .r { text-align: right; }
        .muted { color: #4b5563; font-size: 10px; }
        .bottom-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
        .b-left { display: table-cell; width: 60%; vertical-align: top; border-right: 1px solid #111827; }
        .b-right { display: table-cell; width: 40%; vertical-align: top; }
        .words-box { padding: 8px 12px; border-bottom: 1px solid #111827; text-align: center; font-size: 11px; }
        .terms-box { padding: 8px 12px; font-size: 10.5px; }
        .tot-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; border-bottom: 1px solid #111827; font-size: 11px; gap: 8px; }
        .tot-row strong { white-space: nowrap; font-variant-numeric: tabular-nums; }
        .tot-row.grand { font-size: 14px; font-weight: 800; padding: 8px 10px; }
        .sig-box { padding: 8px 12px; text-align: center; min-height: 110px; display: flex; flex-direction: column; justify-content: space-between; font-size: 10.5px; }
        .sig-line { border-top: 1px solid #111827; width: 82%; margin: 0 auto 4px; }
      </style>
    </head><body>
      <div class="sheet">
        <div class="hdr">
          <div class="hdr-name">${l(O)}</div>
          <div class="hdr-sub">${l(M||i||"")}</div>
          <div class="hdr-contact">${A.phone?`Mobile: ${l(A.phone)}`:""}${A.email?` &nbsp;|&nbsp; Email: ${l(A.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${l(ae)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${FA}</span><strong>${l(e.number||"1")}</strong></div>
          <div class="meta-row"><span>${PA}</span><strong style="white-space:nowrap">${V(e.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${l(i||"-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${l(z==="-"?"Cash Sale":z)}</div>
          ${J!=="-"?`<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${l(J)}</div>`:""}
          <span class="state-pill">State Code : ${l(C)}</span>
        </div>
        <div class="items-wrap">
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
            <tbody>${tA}${kA}</tbody>
            <tfoot>
              <tr>
                <td colspan="2" class="r">Total Quantity</td>
                <td class="c">${ZA(p)}</td>
                <td></td><td></td>
                <td class="r">${mA(JA)}</td>
                <td class="r">${mA(jA)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${l(bt(jA))}</div>
            </div>
            ${a.show_terms?`<div class="terms-box"><div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>${G}</div>`:""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${mA(JA)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${mA(jA)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${l(O)}</div>
              </div>
              ${a.show_signature&&e.include_signature!==0&&c?`<img src="${l(c)}" alt="Signature" style="max-height:42px;margin:4px auto">`:'<div style="height:36px"></div>'}
              <div><div class="sig-line"></div><div>Authorised Signatory</div></div>
            </div>
          </div>
        </div>
      </div>
    </body></html>`}const rA=j?"#f8fafc":"#cfe2f3",Z=q||eA?"#cbd5e1":"#111827",yA=g?`<colgroup>
        <col style="width:4%">
        <col style="width:28%">
        <col style="width:9.5%">
        <col style="width:5.5%">
        <col style="width:6%">
        <col style="width:8.5%">
        <col style="width:11.5%">
        <col style="width:6.5%">
        <col style="width:10%">
        <col style="width:10.5%">
      </colgroup>`:`<colgroup>
        <col style="width:4%">
        <col style="width:23%">
        <col style="width:9%">
        <col style="width:5%">
        <col style="width:6%">
        <col style="width:8%">
        <col style="width:10%">
        <col style="width:5.5%">
        <col style="width:7.5%">
        <col style="width:5.5%">
        <col style="width:7.5%">
        <col style="width:9%">
      </colgroup>`,EA=`
    ${Et}
    @page { size: A4 portrait; margin: 8mm; }
    * { box-sizing: border-box; font-family: "NBDejaVuSans", "DejaVu Sans", Arial, sans-serif !important; }
    html, body { background: #fff; margin: 0; padding: 0; width: 100%; font-family: "NBDejaVuSans", "DejaVu Sans", Arial, sans-serif !important; }
    body { color: #0f172a; padding: 14px; font-size: 10.5px; line-height: 1.38; -webkit-print-color-adjust: exact; print-color-adjust: exact; -webkit-font-smoothing: antialiased; }
    .sheet { border: ${q||eA?"1px solid #cbd5e1":`1.2px solid ${Z}`}; width: 100%; min-width: 730px; max-width: 766px; min-height: 1020px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; position: relative; }
    @media print {
      body { padding: 0; }
      .sheet { min-width: 0; max-width: none; min-height: auto; }
      tr { page-break-inside: avoid; break-inside: avoid; }
    }
    .nowrap { white-space: nowrap; }
    .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .top-banner { display: grid; grid-template-columns: ${B&&!q?"104px 1fr":q?B?"84px 1fr auto":"1fr auto":"1fr"}; align-items: center; padding: 10px 14px 9px; border-bottom: ${q?"2px solid #1e3a8a":`1.2px solid ${Z}`}; gap: 10px; }
    .logo-wrap { width: 92px; height: 92px; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 88px; height: 88px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { text-align: ${q||L?"left":"center"}; min-width: 0; }
    .biz-name { font-size: 17px; font-weight: 700; color: #000; margin-bottom: 3px; letter-spacing: 0.2px; }
    .biz-line { font-size: 10.5px; font-weight: 700; color: #111827; line-height: 1.42; word-break: break-word; }
    .title-strip { position: relative; display: flex; align-items: center; justify-content: center; min-height: 46px; border-bottom: 1.2px solid ${Z}; background: ${rA}; }
    .title-main { font-size: 15px; font-weight: 700; letter-spacing: 0.6px; padding: 10px 8px; color: #000; text-align: center; }
    .copy-box { position: absolute; right: 0; top: 0; bottom: 0; width: 156px; border-left: 1.2px solid ${Z}; background: ${j?"#fff":"#f4f8fc"}; font-size: 9px; display: flex; flex-direction: column; }
    .copy-row { flex: 1; display: flex; align-items: stretch; border-bottom: 1px solid ${Z}; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 18px; border-right: 1px solid ${Z}; display: inline-flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: #111827; flex-shrink: 0; }
    .copy-lbl { padding: 1px 6px; display: flex; align-items: center; font-weight: 400; color: #111827; white-space: nowrap; }
    .grid-2 { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-bottom: 1.2px solid ${Z}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 0; position: relative; }
    .col-2 + .col-2 { border-left: 1.2px solid ${Z}; }
    .col-pad { padding: 6px 8px; }
    .kv-row { display: flex; align-items: flex-start; margin-bottom: 3px; line-height: 1.38; font-size: 10.2px; }
    .kv-row:last-child { margin-bottom: 0; }
    .kv-k { width: 104px; flex-shrink: 0; white-space: nowrap; color: #111827; font-weight: 400; }
    .kv-k.narrow { width: 58px; }
    .kv-sep { width: 10px; flex-shrink: 0; text-align: center; font-weight: 400; color: #111827; }
    .kv-v { flex: 1; min-width: 0; font-weight: 400; color: #0f172a; word-break: break-word; overflow-wrap: anywhere; }
    .state-split { display: flex; align-items: stretch; justify-content: space-between; margin: 2px -8px -6px 0; min-height: 28px; }
    .state-main { flex: 1; display: flex; align-items: flex-start; padding-right: 6px; min-width: 0; font-size: 10.2px; }
    .state-code-box { width: 88px; flex-shrink: 0; border-top: 1px solid ${Z}; border-left: 1px solid ${Z}; padding: 2px 6px; font-size: 9.8px; display: flex; align-items: center; justify-content: space-between; gap: 4px; background: #fff; }
    .state-code-lbl { line-height: 1.1; color: #111827; font-weight: 400; }
    .state-code-val { font-weight: 400; white-space: nowrap; color: #000; }
    .subhead { background: ${rA}; font-weight: 700; text-align: ${q?"left":"center"}; padding: 4px 8px; border-bottom: 1.2px solid ${Z}; font-size: 10.5px; color: #000; }
    table.items { width: 100%; table-layout: fixed; border-collapse: collapse; flex: 1; }
    table.items th { background: ${j?"#f8fafc":rA}; border: ${q?"none":`1px solid ${Z}`}; border-bottom: 1.2px solid ${q?"#1e3a8a":Z}; padding: 4px 3px; font-size: 9.5px; font-weight: 700; text-align: center; color: #000; line-height: 1.25; }
    table.items td { border-left: ${q?"none":`1px solid ${Z}`}; border-right: ${q?"none":`1px solid ${Z}`}; ${q?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 4px; vertical-align: top; font-size: 10px; color: #0f172a; }
    table.items td.prod-cell { word-break: break-word; overflow-wrap: anywhere; }
    ${L||!j&&!q?`table.items tbody td:nth-child(7) { background: ${rA}; }`:""}
    table.items tr.blank-row td { height: 24px; }
    table.items tfoot td { border-top: 1.2px solid ${Z}; border-bottom: 1.2px solid ${Z}; background: ${j?"#f8fafc":"#fff"}; font-weight: 700; padding: 5px 4px; font-size: 10px; color: #000; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 9.3px; }
    .bottom-wrap { margin-top: auto; border-top: 1.2px solid ${Z}; }
    .mid-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${q?"none":`1.2px solid ${Z}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .words-blk { padding: 7px 10px; border-bottom: 1.2px solid ${Z}; text-align: center; }
    .bank-blk { padding: 6px 10px; }
    .bank-row { display: flex; justify-content: space-between; align-items: baseline; font-size: 10px; line-height: 1.48; gap: 10px; }
    .bank-k { color: #111827; font-weight: 400; white-space: nowrap; }
    .bank-v { font-weight: 400; color: #000; text-align: right; word-break: break-word; }
    .tot-line { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px; border-bottom: 1px solid ${Z}; font-size: 10.2px; }
    .tot-line:last-child { border-bottom: none; }
    .tot-line.hi { background: ${j?"#f8fafc":rA}; font-weight: 700; font-size: 10.3px; color: #000; }
    .tot-line.hi .tot-v { font-weight: 700; }
    .tot-k { flex: 1; color: #0f172a; font-weight: 400; }
    .tot-sep { width: 12px; text-align: center; font-weight: 400; }
    .tot-v { min-width: 82px; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 400; }
    .footer-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-top: 1.2px solid ${Z}; }
    .terms-cell { display: table-cell; width: 58%; vertical-align: top; border-right: ${q?"none":`1.2px solid ${Z}`}; padding: 7px 10px; min-height: 108px; }
    .sign-cell { display: table-cell; width: 42%; vertical-align: top; padding: 7px 10px; text-align: center; }
    .sign-inner { min-height: 98px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-tbl { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .meta-cell { display: table-cell; width: 50%; border: 1px solid ${Z}; padding: 4px 6px; font-size: 9.8px; vertical-align: top; word-break: break-word; }
  `;let aA=`
    <div class="top-banner">
      ${B?`<div class="logo-wrap"><img src="${l(B)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${l(O)}</div>
        ${M?`<div class="biz-line">${l(M)},</div>`:""}
        ${A.phone?`<div class="biz-line">${l(A.phone)},</div>`:""}
        ${A.email?`<div class="biz-line">${l(A.email)}</div>`:""}
        ${A.gstin?`<div class="biz-line">GSTIN : ${l(A.gstin)}</div>`:""}
      </div>
      ${q?`<div style="text-align:right;white-space:nowrap"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${l(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;j?aA=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.2px solid ${Z};letter-spacing:0.6px">${l(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2 col-pad">
          <div class="biz-name" style="font-size:15px">${l(O)}</div>
          ${M?`<div style="font-size:10px;color:#334155;margin-bottom:2px">${l(M)}</div>`:""}
          <div style="font-size:10px">${A.phone?l(A.phone):""}${A.email?` · ${l(A.email)}`:""}</div>
          ${A.gstin?`<div style="font-size:10px;margin-top:2px"><strong>GSTIN: ${l(A.gstin)}</strong> · State Code: ${l(E)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${l(z)}</div>
            <div style="font-size:10px;color:#334155">${l(J)}</div>
            <div style="font-size:10px;margin-top:2px">GSTIN: ${l(e.customer_gstin||"-")} · State: ${l(y||"-")} (${l(C)})</div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${l(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br><span class="nowrap">${V(e.invoice_date||e.quotation_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br><span class="nowrap">${V(e.valid_until||e.due_date||e.invoice_date)}</span></div><div class="meta-cell"><strong>Place of Supply</strong><br>${l(F||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${l(Q||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${l(h||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${l(b)}</div><div class="meta-cell"><strong>Date of Supply</strong><br><span class="nowrap">${V(U)}</span></div></div>
          </div>
        </div>
      </div>`:L&&(aA=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.2px solid ${Z};background:${rA};letter-spacing:0.6px">${l(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2 col-pad">
          <div style="display:flex;gap:10px;align-items:center">
            ${B?`<div class="logo-wrap" style="flex-shrink:0;width:72px;height:72px"><img src="${l(B)}" alt="Logo" style="width:68px;height:68px"></div>`:""}
            <div style="min-width:0;flex:1">
              <div class="biz-name" style="font-size:15px">${l(O)}</div>
              ${M?`<div style="font-size:10px;color:#334155">${l(M)}</div>`:""}
              <div style="font-size:10px">${A.phone?l(A.phone):""}${A.email?` · ${l(A.email)}`:""}</div>
              ${A.gstin?`<div style="font-size:10px"><strong>GSTIN: ${l(A.gstin)}</strong> (Code: ${l(E)})</div>`:""}
            </div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>${n==="Quotation"?"Quotation No":"Invoice No."}</strong><br>${l(e.number||"-")}</div><div class="meta-cell" style="width:33%"><strong>Date</strong><br><span class="nowrap">${V(e.invoice_date||e.quotation_date)}</span></div><div class="meta-cell" style="width:33%"><strong>Due / Valid</strong><br><span class="nowrap">${V(e.valid_until||e.due_date||e.invoice_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Place of Supply</strong><br>${l(F||"-")}</div><div class="meta-cell" style="width:33%"><strong>Supply Date</strong><br><span class="nowrap">${V(U)}</span></div><div class="meta-cell" style="width:33%"><strong>Rev. Charge</strong><br>${l(b)}</div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Challan No</strong><br>${l(Q||"-")}</div><div class="meta-cell" style="width:33%"><strong>Vehicle No</strong><br>${l(h||"-")}</div><div class="meta-cell" style="width:33%"><strong>State Code</strong><br>${l(E)}</div></div>
          </div>
        </div>
      </div>`);const oA=(tA,xA,kA="")=>`
    <div class="kv-row">
      <span class="kv-k ${kA}">${tA}</span>
      <span class="kv-sep">:</span>
      <span class="kv-v">${xA}</span>
    </div>`,_A=(tA,xA,kA)=>`
    <div class="state-split">
      <div class="state-main">
        <span class="kv-k ${tA}">State</span>
        <span class="kv-sep">:</span>
        <span class="kv-v">${l(xA||"-")}</span>
      </div>
      <div class="state-code-box">
        <span class="state-code-lbl">State<br>Code</span>
        <span class="state-code-val">: ${l(kA||"-")}</span>
      </div>
    </div>`,et=Number(e.cash_discount||0),tt=Number(e.additional_charges||0),nt=Number(e.round_off||0);return`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${l(n)} - ${l(e.number||"")}</title>
<style>${EA}</style>
</head>
<body>
  <div class="sheet">
    ${a.show_watermark&&a.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${l(a.watermark)}</div>`:""}
    ${a.show_business_slogan&&a.business_slogan?`<div style="text-align:center;font-size:9.5px;color:#475569;padding:4px 8px;border-bottom:1px solid #e2e8f0">▲ ${l(a.business_slogan)}</div>`:""}
    ${a.show_header?aA:""}

    ${!j&&!q&&!L?`
    <div class="title-strip">
      <div class="title-main">${l(n.toUpperCase())}</div>
      ${a.show_copy_box?`
      <div class="copy-box">
        <div class="copy-row"><span class="copy-chk">✓</span><span class="copy-lbl">Original for Recipient</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Duplicate for Transporter</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Triplicate for Supplier</span></div>
      </div>`:""}
    </div>

    <div class="grid-2">
      <div class="col-2 col-pad">
        ${oA("Reverse Charge",l(b))}
        ${oA(n==="Quotation"?"Quotation No.":"Invoice No.",l(e.number||"-"))}
        ${oA(n==="Quotation"?"Quotation Date":"Invoice Date",`<span class="nowrap">${V(e.invoice_date||e.quotation_date)}</span>`)}
        ${_A("",i,E)}
      </div>
      <div class="col-2 col-pad">
        ${oA(n==="Quotation"?"Valid Until":"Challan No.",n==="Quotation"?`<span class="nowrap">${V(e.valid_until)}</span>`:l(Q))}
        ${oA("Vehicle No.",l(h))}
        ${oA("Date of Supply",`<span class="nowrap">${V(U)}</span>`)}
        ${oA("Place of Supply",l(F))}
      </div>
    </div>
    `:""}

    ${q?`
    <div style="display:table;width:100%;table-layout:fixed;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div style="word-break:break-word"><strong>${l(z)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${l(J)}</div>
        <div style="font-size:10px;margin-top:2px">GSTIN: ${l(e.customer_gstin||"-")}</div>
        <div style="font-size:10px;margin-top:2px">State: ${l(y||"-")} (${l(C)})</div>
      </div>
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div style="word-break:break-word"><strong>${l(f)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${l(D)}</div>
        <div style="font-size:10px;margin-top:2px">State: ${l(T||"-")} (${l(I)})</div>
      </div>
      <div style="display:table-cell;width:32%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        ${oA("Number",l(e.number||"-"),"narrow")}
        ${oA("Date",`<span class="nowrap">${V(e.invoice_date||e.quotation_date)}</span>`,"narrow")}
        ${oA("Supply",l(F||"-"),"narrow")}
      </div>
    </div>
    `:j?"":`
    <div class="grid-2">
      <div class="col-2">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div class="col-pad">
          ${oA("Name",l(z),"narrow")}
          ${oA("Address",l(J),"narrow")}
          ${oA("GSTIN",l(e.customer_gstin||"-"),"narrow")}
          ${_A("narrow",y,C)}
        </div>
      </div>
      <div class="col-2">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div class="col-pad">
          ${oA("Name",l(f),"narrow")}
          ${oA("Address",l(D),"narrow")}
          ${oA("GSTIN",l(S||"-"),"narrow")}
          ${_A("narrow",T,I)}
        </div>
      </div>
    </div>
    `}

    <table class="items">
      ${yA}
      <thead>
        <tr>
          <th rowspan="2">Sr.<br>No.</th>
          <th rowspan="2">Name of product</th>
          <th rowspan="2">HSN/SAC</th>
          <th rowspan="2">QTY</th>
          <th rowspan="2">Unit</th>
          <th rowspan="2">Rate</th>
          <th rowspan="2">Taxable<br>Value</th>
          ${g?'<th colspan="2">IGST</th>':'<th colspan="2">CGST</th><th colspan="2">SGST</th>'}
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          ${g?"<th>Rate</th><th>Amount</th>":"<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>"}
        </tr>
      </thead>
      <tbody>${$}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r num">${ZA(p)}</td>
          <td colspan="2"></td>
          <td class="r num">${P(e.taxable_total)}</td>
          ${g?`
            <td></td><td class="r num">${P(e.igst_total)}</td>
          `:`
            <td></td><td class="r num">${P(e.cgst_total)}</td>
            <td></td><td class="r num">${P(e.sgst_total)}</td>
          `}
          <td class="r num">${P(e.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    ${j?`
    <table class="items" style="margin-top:4px;border-top:1.2px solid ${Z};flex:0">
      <thead>
        <tr>
          <th>HSN/SAC</th><th>QTY</th><th>Taxable Value</th><th>CGST + SGST / IGST</th><th>Total Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c">${l(((it=o[0])==null?void 0:it.hsn_sac)||"-")}</td>
          <td class="r num">${ZA(p)}</td>
          <td class="r num">${P(e.taxable_total)}</td>
          <td class="r num">${g?`IGST ${P(e.igst_total)}`:`CGST ${P(e.cgst_total)} + SGST ${P(e.sgst_total)}`}</td>
          <td class="r num"><strong>${P(m)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-wrap">
      <div class="mid-split">
        <div class="b-left">
          <div class="words-blk">
            <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
            <div style="font-size:11px;font-weight:500">${l(bt(e.grand_total))}</div>
          </div>
          ${a.show_bank_upi?`
          <div class="bank-blk">
            <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank Details</div>
            <div class="bank-row"><span class="bank-k">Account Holder Name :</span><span class="bank-v">${l(u.holder)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Account Number :</span><span class="bank-v">${l(u.acc)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank IFSC Code :</span><span class="bank-v">${l(u.ifsc)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Name :</span><span class="bank-v">${l(u.bank)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Branch Name :</span><span class="bank-v">${l(u.branch)}</span></div>
            ${A.upi_id?`<div class="bank-row"><span class="bank-k">UPI ID :</span><span class="bank-v">${l(A.upi_id)}</span></div>`:""}
          </div>`:""}
        </div>

        <div class="b-right">
          <div class="tot-line hi"><span class="tot-k">Total Amount Before Tax</span><span class="tot-sep">:</span><span class="tot-v">${P(e.taxable_total)}</span></div>
          ${g?`
            <div class="tot-line"><span class="tot-k">Add : IGST</span><span class="tot-sep">:</span><span class="tot-v">${P(e.igst_total)}</span></div>
          `:`
            <div class="tot-line"><span class="tot-k">Add : CGST</span><span class="tot-sep">:</span><span class="tot-v">${P(e.cgst_total)}</span></div>
            <div class="tot-line"><span class="tot-k">Add : SGST</span><span class="tot-sep">:</span><span class="tot-v">${P(e.sgst_total)}</span></div>
          `}
          ${et?`<div class="tot-line"><span class="tot-k">Less : Cash Discount</span><span class="tot-sep">:</span><span class="tot-v">-${P(et)}</span></div>`:""}
          ${tt?`<div class="tot-line"><span class="tot-k">Add : Other Charges</span><span class="tot-sep">:</span><span class="tot-v">${P(tt)}</span></div>`:""}
          <div class="tot-line hi"><span class="tot-k">Tax Amount : GST</span><span class="tot-sep">:</span><span class="tot-v">${P(m)}</span></div>
          ${nt?`<div class="tot-line"><span class="tot-k">Round Off Value</span><span class="tot-sep">:</span><span class="tot-v">${P(nt)}</span></div>`:""}
          <div class="tot-line hi"><span class="tot-k">Amount With Tax</span><span class="tot-sep">:</span><span class="tot-v">${P(e.grand_total)}</span></div>
        </div>
      </div>

      <div class="footer-split">
        <div class="terms-cell">
          ${a.show_terms?`
            <div style="font-weight:800;margin-bottom:4px">Terms And Conditions</div>
            <div style="font-size:10px;color:#111827;line-height:1.45">${G}</div>
            ${e.notes?`<div style="margin-top:4px;font-size:10px"><strong>Note:</strong> ${l(e.notes)}</div>`:""}
          `:""}
        </div>
        <div class="sign-cell">
          ${a.show_signature?`
          <div class="sign-inner">
            <div style="font-size:10px;font-weight:700">Certified that the particular given above are true and correct<br><span style="font-size:11.5px;font-weight:800">For, ${l(O)}</span></div>
            <div>${c?`<img src="${l(c)}" alt="Sign" style="max-height:46px;object-fit:contain">`:'<div style="height:36px"></div>'}</div>
            <div style="font-size:10px">Authorised Signatory${a.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
          </div>`:""}
        </div>
      </div>
    </div>
    ${a.show_bottom_slogan&&a.bottom_slogan?`<div style="text-align:center;font-size:9.5px;color:#475569;padding:5px 8px;border-top:1px solid #cbd5e1">${l(a.bottom_slogan)} &middot; Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}async function si(e,A){var d,B;const n=((d=A.boot)==null?void 0:d.business)||{},s=((B=A.boot)==null?void 0:B.current_user)||{},a=OA(n.logo_url),r=[["Invoices","invoice",H.invoices,""],["Quotations","quotation",H.quotation,""],["Purchases","purchase",H.purchases,""],["E-Invoices","einvoice",H.einvoice,"Setup"],["eWay Bills","ewaybill",H.eway,"Setup"],["Debit Note","debit-note",H.debitnote,""],["Credit Note","credit-note",H.creditnote,""],["Payment Receipts","payment-receipt",H.receipts,""],["Delivery Challan","delivery-challan",H.challan,""]];e.innerHTML=`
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
          ${r.map(([c,o,g,p])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${o}" data-label="${l(c)}">
              ${p?`<span class="badge-new">${p}</span>`:""}
              ${we(g,l(c))}
              <span class="tile-label">${l(c)}</span>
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
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>ye(A),document.getElementById("setCompanyBtn").onclick=()=>ye(A),document.getElementById("editBizProfileBtn").onclick=()=>Re(A),document.getElementById("addMoreBizBtn").onclick=()=>Re(A,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const c=await HA();if(c)try{const o=await R("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:c.dataBase64,folder:"logos",filename:c.filename})});await R("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:o.url})}),k("Company logo updated & synced"),await A.reloadBoot(),A.rerender()}catch(o){k(o.message)}},document.getElementById("setProfileBtn").onclick=()=>Y({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${l(s.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${l(s.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${l(s.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${l(s.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${l(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>Re(A)}}),document.getElementById("setPasswordBtn").onclick=()=>ai(),document.getElementById("setStaffBtn").onclick=()=>A.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>oi(),document.getElementById("setPrefixBtn").onclick=()=>li(A),document.getElementById("setFyBtn").onclick=()=>ri(),document.getElementById("setPrintBtn").onclick=()=>di(A),document.getElementById("setBankBtn").onclick=()=>ci(A),document.getElementById("setSignBtn").onclick=()=>A.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>A.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>pi(),document.getElementById("setRestoreBtn").onclick=()=>A.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>gi(A),document.getElementById("setServerBtn").onclick=()=>Pt(()=>A.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var c,o;k("Checking for latest updates..."),window.__nbOtaStatus=(g,p)=>{g==="up_to_date"?k(`Already on latest version (${p||ue})`):g==="downloading"?k(`Downloading update v${p||""}...`):g==="native_apk_required"?k("New APK update available on website Settings"):g==="error"&&k(`Update check failed: ${p||"offline"}`)},(c=window.NestBooksNative)!=null&&c.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await A.reloadBoot(),(o=window.NestBooksNative)!=null&&o.checkOtaUpdate||k("Refreshed latest data"),A.rerender()}catch(g){k((g==null?void 0:g.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(c=>{c.onclick=()=>Bi(c.dataset.key,c.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>Y({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>Y({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${l(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await zA({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await A.logout()}}function Re(e,A=!1){var r;const n=((r=e.boot)==null?void 0:r.business)||{},s=n.state||"Andhra Pradesh (New)",a=n.state_code||nA(s,n.gstin||"")||"37";Y({title:A?"Additional Business Details":"Company Settings",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Company Name *</label><input class="input" name="name" value="${l(n.name||"")}" required></div>
        <div class="field"><label>Address</label><textarea class="textarea" name="address" style="min-height:56px">${l(n.address||"")}</textarea></div>
        <div class="row-2">
          <div class="field"><label>City / District</label><input class="input" name="city" value="${l(n.city||"")}" placeholder="Anakapalli"></div>
          <div class="field"><label>Pincode</label><input class="input" name="pincode" value="${l(n.pincode||"")}" placeholder="531033" maxlength="6"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state" id="setBizState">${CA.map(d=>`<option value="${l(d)}" ${d===s?"selected":""}>${l(d)}</option>`).join("")}</select></div>
          <div class="field"><label>State Code</label><input class="input" name="state_code" id="setBizStateCode" value="${l(a)}" placeholder="37" maxlength="4"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mobile Number</label><input class="input" type="tel" name="phone" value="${l(n.phone||"")}"></div>
          <div class="field"><label>Email Address</label><input class="input" type="email" name="email" value="${l(n.email||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" id="setBizGstin" value="${l(n.gstin||"")}" placeholder="37EHFPK1342K1Z9" style="text-transform:uppercase"></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${l(n.pan||"")}" style="text-transform:uppercase"></div>
        </div>
        <div class="field"><label>Website</label><input class="input" name="website" value="${l(n.website||"")}"></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${l(n.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const d=document.getElementById("editBizSheetForm"),B=document.getElementById("setBizState"),c=document.getElementById("setBizStateCode"),o=document.getElementById("setBizGstin");B.onchange=()=>{const g=nA(B.value,o.value);g&&(c.value=g)},o.oninput=()=>{const g=nA("",o.value);g&&(c.value=g)},d.onsubmit=async g=>{g.preventDefault();const p=Object.fromEntries(new FormData(d).entries()),m={...n,...p,gstin:(p.gstin||"").trim().toUpperCase(),pan:(p.pan||"").trim().toUpperCase(),state_code:(p.state_code||"").trim()||nA(p.state,p.gstin)},w=_t(m);if(w.length){k(w[0]);return}await R("/api/business",{method:"PUT",body:JSON.stringify(m)}),N(),k("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function ai(){Y({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async A=>{A.preventDefault();try{await R("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),N(),k("Password updated")}catch(n){k(n.message)}}}})}async function oi(){const e=await R("/api/template-settings");let A="invoice";const n=[["invoice","Invoices (Tax / Retail / Proforma)"],["quotation","Quotation"],["purchase","Purchase Invoice"],["debit-note","Debit Note"],["credit-note","Credit Note"],["delivery-challan","Delivery Challan"]];function s(){const a=A==="quotation"?"quotation":A==="purchase"?"purchase":"invoice",r=e[a]||{},d=A==="quotation"?"Quotation":A==="purchase"?"Purchase Invoice":A==="debit-note"?"Debit Note":A==="credit-note"?"Credit Note":A==="delivery-challan"?"Delivery Challan":"Tax Invoice",B=se(d),c=ve.map(o=>[o.key,o.key==="Classic"?"Classic (Reference PDF Layout)":o.key==="Clean"?"Clean (Minimal Split Header)":o.key==="Tally"?"Tally (Compact Accounting Grid)":"Detailed (Blue Box Header)"]);Y({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${n.map(([o,g])=>`<option value="${o}" ${A===o?"selected":""}>${l(g)}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${c.map(([o,g])=>`<option value="${o}" ${B===o?"selected":""}>${l(g)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${l(r.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${l(r.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${r.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${r.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${r.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${r.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${r.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${l(r.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=g=>{A=g.target.value,s()};const o=document.getElementById("tplForm");o.onsubmit=async g=>{g.preventDefault();const p=o.template_key.value;xe(d,p),A==="invoice"&&localStorage.setItem(Xe("Tax Invoice"),p);const m={doc_type:a,template_key:p.toLowerCase(),accent_color:o.accent_color.value,header_label:o.header_label.value,footer_note:o.footer_note.value,show_logo:o.show_logo.checked,show_hsn:o.show_hsn.checked,show_gst_breakup:o.show_gst_breakup.checked,show_bank_details:o.show_bank_details.checked,show_signature:o.show_signature.checked,show_terms:!0};await R("/api/template-settings",{method:"PUT",body:JSON.stringify(m)}),N(),k(`${p} template saved & synced`)}}})}s()}async function li(e){const A=await R("/api/prefix-settings");Y({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([s,a,r])=>`<div class="field"><label>${l(a)}</label><input class="input" name="${s}" value="${l(A[s]??r)}" placeholder="${r}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const s=document.getElementById("pfxForm");s.onsubmit=async a=>{a.preventDefault(),await R("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(s).entries()))}),N(),k("Prefix settings synced"),await e.reloadBoot()}}})}async function ri(){const e=await R("/api/sequence-reset"),A=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");Y({title:"Financial Year & Sequence Reset",html:`
      <form id="seqResetForm">
        <p class="text-xs muted" style="margin:0 0 12px">Pick the financial year whose sequence number new documents should follow.</p>
        <div class="field"><label>Active Financial Year</label>
          <select class="select" name="financial_year">
            <option value="2025-2026" ${A.startsWith("2025")?"selected":""}>FY 2025-26 (1 Apr 2025 - 31 Mar 2026)</option>
            <option value="2026-2027" ${A.startsWith("2026")?"selected":""}>FY 2026-27 (1 Apr 2026 - 31 Mar 2027)</option>
            <option value="2027-2028" ${A.startsWith("2027")?"selected":""}>FY 2027-28 (1 Apr 2027 - 31 Mar 2028)</option>
          </select>
        </div>
        <div class="list-row" style="margin-bottom:12px"><span>Reset document counters to 1</span><label class="switch"><input type="checkbox" name="reset_counters"><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Financial Year</button>
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async s=>{s.preventDefault(),await R("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),N(),k("Sequence reset setting saved")}}})}async function di(e){const A=await R("/api/format-settings");Y({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${A.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${A.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${A.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${A.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${A.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${A.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async s=>{s.preventDefault(),await R("/api/format-settings",{method:"PUT",body:JSON.stringify({...A,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),N(),k("Print format saved"),await e.reloadBoot()}}})}function ci(e){var s;const A=((s=e.boot)==null?void 0:s.business)||{},n=SA(A);Y({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>Account Holder Name</label><input class="input" name="bank_account_holder" value="${l(n.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
        <div class="row-2">
          <div class="field"><label>Account Number</label><input class="input" name="bank_account_number" value="${l(n.bank_account_number)}" placeholder="922020039990790"></div>
          <div class="field"><label>IFSC Code</label><input class="input" name="bank_ifsc" value="${l(n.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Bank Name</label><input class="input" name="bank_name" value="${l(n.bank_name)}" placeholder="Axis Bank"></div>
          <div class="field"><label>Bank Branch Name</label><input class="input" name="bank_branch" value="${l(n.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
        </div>
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${l(A.upi_id||"")}" placeholder="business@okaxis"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("bankSetForm");a.onsubmit=async r=>{r.preventDefault();const d=Object.fromEntries(new FormData(a).entries()),B=(d.bank_ifsc||"").trim().toUpperCase();if(B&&!Ke(B)){k("Invalid IFSC Code (format: e.g. UTIB0001888)");return}const c={bank_account_holder:(d.bank_account_holder||"").trim(),bank_account_number:(d.bank_account_number||"").trim(),bank_ifsc:B,bank_name:(d.bank_name||"").trim(),bank_branch:(d.bank_branch||"").trim(),upi_id:(d.upi_id||"").trim()};await R("/api/business",{method:"PUT",body:JSON.stringify({...A,...c,bank_details:$e(c)})}),N(),k("Bank details synced"),await e.reloadBoot()}}})}async function pi(){const e=await R("/api/auto-payment-reminder");Y({title:"Auto Payment Reminders & Notifications",html:`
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
      </form>`,onOpen:()=>{const A=document.getElementById("remForm");A.onsubmit=async n=>{n.preventDefault(),await R("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:A.enabled.checked,send_whatsapp:A.send_whatsapp.checked,send_email:A.send_email.checked,on_due_date:A.on_due_date.checked,before_due_days:Number(A.before_due_days.value||3),after_due_days:Number(A.after_due_days.value||7),message_template:A.message_template.value})}),N(),k("Reminder settings saved")}}})}async function Bi(e,A){const s=(await R("/api/document-settings"))[e]||{};Y({title:`${A} Settings`,html:`
      <form id="singleDocSetForm">
        ${e==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${s.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${s.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${s.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${s.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${s.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${s.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${l(A)} Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("singleDocSetForm");a.onsubmit=async r=>{r.preventDefault();const d={...s,cash_discount:a.cash_discount.checked,additional_charges:a.additional_charges.checked,round_off:a.round_off.checked,show_signature:a.show_signature.checked};a.receive_payment&&(d.receive_payment=a.receive_payment.checked),a.party_balance&&(d.party_balance=a.party_balance.checked),await R("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:d})}),N(),k(`${A} settings synced`)}}})}function gi(e){let A="customers";function n(){var r,d,B;const a=(A==="customers"?((r=e.boot)==null?void 0:r.customers)||[]:A==="suppliers"?((d=e.boot)==null?void 0:d.suppliers)||[]:((B=e.boot)==null?void 0:B.products)||[]).map(c=>`<option value="${c.id}">${l(c.name)}</option>`).join("");Y({title:"Merge Duplicate Records",html:`
        <div class="filter-chips" style="margin-bottom:12px">
          <button type="button" class="filter-chip ${A==="customers"?"active":""}" data-mt="customers">Buyers</button>
          <button type="button" class="filter-chip ${A==="suppliers"?"active":""}" data-mt="suppliers">Sellers</button>
          <button type="button" class="filter-chip ${A==="products"?"active":""}" data-mt="products">Products</button>
        </div>
        <form id="mergeForm">
          <div class="field"><label>Duplicate Record (Will be Merged &amp; Removed)</label><select class="select" name="source_id" required>${a}</select></div>
          <div class="field"><label>Primary Record (Keep &amp; Transfer Transactions)</label><select class="select" name="target_id" required>${a}</select></div>
          <p class="text-xs muted">All existing invoices/purchases linked to the duplicate record will be reassigned cleanly to the primary record.</p>
          <button type="submit" class="btn btn-danger" style="width:100%">Confirm &amp; Merge</button>
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(o=>{o.onclick=()=>{A=o.dataset.mt,n()}});const c=document.getElementById("mergeForm");c.onsubmit=async o=>{o.preventDefault();const g=Number(c.source_id.value),p=Number(c.target_id.value);if(!g||!p||g===p)return k("Select two different records to merge");await zA({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await R(`/api/${A}/merge`,{method:"POST",body:JSON.stringify({source_id:g,target_id:p,duplicate_id:g,primary_id:p})}),N(),k("Records merged & synced"),await e.reloadBoot())}}})}n()}const ui=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],Ei=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function Ze(e){Y({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ke(dA.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${bA.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ke(dA.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ke(dA.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${bA.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>QA(bA.phoneHref),document.getElementById("supWaBtn").onclick=()=>QA(bA.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>QA(`${bA.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{N(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{N(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{N(),e.navigate("help-center")}}})}function mi(e,A){e.innerHTML=`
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
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${bA.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${Ei.map(([n,s])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${l(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${l(s)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${ui.map(([n,s])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${l(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${l(s)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>A.back(),document.getElementById("helpCallExpertBtn").onclick=()=>Ze(A),document.getElementById("hcPhone").onclick=()=>QA(bA.phoneHref),document.getElementById("hcEmail").onclick=()=>QA(bA.mailtoHref),document.getElementById("hcWa").onclick=()=>QA(bA.whatsappUrl)}function wi(e){return`
    <div style="flex-shrink:0;background:#fff;border-bottom:1px solid #e2e8f0;padding:7px 12px;display:flex;align-items:center;gap:6px;overflow-x:auto">
      <span style="font-size:11.5px;font-weight:700;color:#475569;white-space:nowrap">Template:</span>
      ${ve.map(A=>{const n=e===A.key;return`<button type="button" class="draft-tpl-pill" data-tpl="${A.key}" style="border:1.5px solid ${n?"#31398c":"#cbd5e1"};background:${n?"#31398c":"#fff"};color:${n?"#fff":"#334155"};border-radius:999px;padding:4px 10px;font-size:11.5px;font-weight:700;white-space:nowrap;cursor:pointer">${A.label}</button>`}).join("")}
    </div>`}function qe(e,A,n,s){if(!e)return;const a=()=>{const r=se(A);e.innerHTML=wi(r),e.querySelectorAll(".draft-tpl-pill").forEach(d=>{d.onclick=()=>{const B=xe(A,d.dataset.tpl);n&&R("/api/template-settings",{method:"PUT",body:JSON.stringify({doc_type:n,template_key:B.toLowerCase()})}).catch(()=>{}),a(),k(`${B==="Classic"?"Classic (Reference)":B} template applied`),s(B)}})};a()}const LA=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function ft(e,A,n="all"){const s=`invoices:${n}`,a=A.getScreenState?A.getScreenState(s,{activeChip:"All",dateRange:"all",searchQ:""}):{};let r=a.activeChip||"All",d=a.dateRange||"all",B=a.searchQ||"",c=25;const o=()=>{var w;return(w=A.setScreenState)==null?void 0:w.call(A,s,{activeChip:r,dateRange:d,searchQ:B})};async function g(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${iA(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>A.back();try{const u=await R(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");m(u)}catch(w){k(w.message)}}function p(w){const u=String(w||"").toLowerCase();return u==="paid"?"ref-badge-status paid":u==="partial"?"ref-badge-status partial":u==="draft"||u==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function m(w){const u=w.filter(y=>{if(r==="E-Invoices"&&!String(y.invoice_type||"").toLowerCase().includes("e-invoice")&&!y.irn||r==="Export Invoices"&&!String(y.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(r)&&String(y.status)!==r||!UA(y.invoice_date,d))return!1;if(B.trim()){const C=B.toLowerCase();return String(y.number||"").toLowerCase().includes(C)||String(y.customer_name||"").toLowerCase().includes(C)}return!0}),i=u.slice(0,c);if(n==="retail"&&!w.length){e.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left">
            <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
            <h1>Retail Invoices</h1>
          </div>
          <button type="button" style="color:#111827;font-size:15px;font-weight:500" id="invListCreateBtn">Create New</button>
        </div>
        <div class="ret-empty-state" id="retEmptyTapArea">
          <div><strong id="retTapHereBtn" style="color:#111827;cursor:pointer">Tap here</strong> to create your<br>first Retail Invoice<br>or<br>Use <strong style="color:#111827">Create New</strong> button in<br>the top</div>
        </div>`,document.getElementById("invListBackBtn").onclick=()=>A.back(),document.getElementById("invListCreateBtn").onclick=()=>A.navigate("invoice-create",{invoiceType:"Retail"}),document.getElementById("retTapHereBtn").onclick=()=>A.navigate("invoice-create",{invoiceType:"Retail"}),document.getElementById("retEmptyTapArea").onclick=()=>A.navigate("invoice-create",{invoiceType:"Retail"});return}e.innerHTML=`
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
            <input id="invSearchInput" value="${l(B)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invFilterSlidersBtn" aria-label="Filters">🎛</button>
        </div>

        <div class="ref-chip-row">
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(y=>`<button type="button" class="ref-chip ${r===y?"active":""}" data-ichip="${y}">${y}</button>`).join("")}
        </div>

        ${i.length?i.map(y=>{const C=Math.max(0,Number(y.grand_total)-Number(y.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${l(y.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(y.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${l(y.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${V(y.invoice_date)}</div>
              </div>
              <span class="${p(y.status)}">${l(y.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${y.id}" data-cid="${y.customer_id}" data-bal="${C}">
                <span>🧾</span>
                <span>${C<=0&&y.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${y.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${u.length>i.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${u.length-i.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>A.back(),document.getElementById("invListCreateBtn").onclick=()=>A.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=y=>{B=y.target.value,o(),m(w)},document.querySelectorAll("[data-ichip]").forEach(y=>{y.onclick=()=>{r=y.dataset.ichip,o(),m(w)}});const E=document.getElementById("loadMoreInvBtn");E&&(E.onclick=()=>{c+=25,m(w)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{Y({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${LA.map(y=>`<button type="button" class="filter-chip ${d===y.id?"active":""}" data-fdr="${y.id}">${y.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(y=>`<button type="button" class="filter-chip ${r===y?"active":""}" data-fst="${y}">${y}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(y=>{y.onclick=()=>{d=y.dataset.fdr,o(),N(),m(w)}}),document.querySelectorAll("[data-fst]").forEach(y=>{y.onclick=()=>{r=y.dataset.fst,o(),N(),m(w)}})}})},document.querySelectorAll(".ref-inv-card").forEach(y=>{y.onclick=C=>{C.target.closest(".inv-card-pay")||C.target.closest(".inv-card-more")||be(Number(y.dataset.id),A,{onDone:g})}}),document.querySelectorAll(".inv-card-pay").forEach(y=>{y.onclick=C=>{C.stopPropagation();const v=Number(y.dataset.bal||0);if(v<=0){be(Number(y.dataset.id),A,{onDone:g});return}RA("customer",{party_id:Number(y.dataset.cid),document_id:Number(y.dataset.id),amount:v},g,A)}}),document.querySelectorAll(".inv-card-more").forEach(y=>{y.onclick=C=>{C.stopPropagation(),jt(Number(y.dataset.id),g,A)}})}g()}async function be(e,A,{onDone:n}={}){var i;const s=document.getElementById("nbDraftOverlay");s&&s.remove();const a=await R(`/api/invoices/${e}`),r=((i=A.boot)==null?void 0:i.business)||{},d=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice";let B=lA(a,r,d);Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0));const c=document.createElement("div");c.id="nbDraftOverlay",c.className="ref-overlay-page",c.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",c.innerHTML=`
    <div class="sub-header yellow-top" style="flex-shrink:0">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${l(a.number)} (${l(a.status||"Draft")})</h1>
      </div>
      <button type="button" class="btn btn-sm btn-dark" id="draftEditTopBtn">Edit</button>
    </div>
    <div id="draftTplBarHost"></div>
    <div id="draftPdfViewport" style="flex:1;min-height:0;background:#e2e8f0;padding:10px;display:flex;flex-direction:column;overflow:hidden"></div>
    <div style="flex-shrink:0;background:#fff;border-top:1px solid #e2e8f0;padding:10px 14px calc(12px + var(--safe-bottom));box-shadow:0 -4px 14px rgba(15,23,42,0.08)">
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="draftPrintBtn">Download / Print PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="draftWaBtn">WhatsApp</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-primary" id="draftSharePdfBtn">Send PDF</button>
        <button type="button" class="btn btn-outline" id="draftDoneBtn">Done</button>
      </div>
    </div>`,document.body.appendChild(c);const o=document.getElementById("draftPdfViewport");let g=TA(o,B);qe(document.getElementById("draftTplBarHost"),d,"invoice",E=>{B=lA(a,r,d,E),g(),g=TA(o,B)});const p=()=>{g(),c.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=p,document.getElementById("draftDoneBtn").onclick=p,document.getElementById("draftEditTopBtn").onclick=()=>{g(),c.remove(),A.navigate("invoice-create",{editId:a.id})},document.getElementById("draftPrintBtn").onclick=()=>wA(B,a.number);const m=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",w=DA(m,a.number,a.customer_name||r.name),u=MA(a.customer_name||r.name,r.name);document.getElementById("draftSharePdfBtn").onclick=()=>gA({html:B,filename:w,title:`${d} ${a.number}`,text:u,phone:a.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>gA({html:B,filename:w,title:`${d} ${a.number}`,text:u,phone:a.customer_phone||"",preferWhatsApp:!0})}async function jt(e,A,n){var c;const s=await R(`/api/invoices/${e}`),a=((c=n.boot)==null?void 0:c.business)||{},r=Math.max(0,Number(s.grand_total)-Number(s.paid_amount||0)),d=s.invoice_type==="Retail"?"Retail Invoice":s.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",B=s.payments||[];Y({title:`${s.number} (${s.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${l(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${V(s.invoice_date)} · Due: ${V(s.due_date)} · ${l(s.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${P(s.grand_total)}</strong> · Paid: <strong>${P(s.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${P(r)}</strong></div>
      </div>

      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.slice(0,5).map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${l(o.product_name||o.description||"Item")} × ${o.quantity} ${l(o.unit||"")}</span>
              <strong>${P(o.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${B.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${B.length})</div>
          ${B.map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${V(o.payment_date)} · ${l(o.payment_mode||o.mode||"UPI")}</span>
              <strong style="color:#15803d">${P(o.amount)}</strong>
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
        <button type="button" class="btn btn-outline btn-sm" id="actInvPay" ${r<=0?"disabled":""}>${r<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvDup">Duplicate</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="actInvShareFile">Share File</button>
        <button type="button" class="btn btn-danger btn-sm" id="actInvDel">Delete</button>
      </div>
      ${s.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const o=()=>lA(s,a,d),g=s.invoice_type==="Retail"?"retail_invoice":s.invoice_type==="Proforma"?"proforma_invoice":"invoice",p=DA(g,s.number,s.customer_name||a.name),m=MA(s.customer_name||a.name,a.name);document.getElementById("actInvPrint").onclick=()=>wA(o(),s.number),document.getElementById("actInvShareFile").onclick=()=>gA({html:o(),filename:p,title:`${d} ${s.number}`,text:m,phone:s.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{N(),n.navigate("invoice-create",{editId:s.id})},document.getElementById("actInvWa").onclick=()=>gA({html:o(),filename:p,title:`${d} ${s.number}`,text:m,phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{Ut({to:s.customer_email||"",subject:`${d} ${s.number} - ${a.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find ${d} ${s.number} (${V(s.invoice_date)}).
Grand Total: ${P(s.grand_total)}
Balance Due: ${P(r)}

Regards,
${a.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{N(),RA("customer",{party_id:s.customer_id,document_id:s.id,amount:r||s.grand_total},A,n)},document.getElementById("actInvDup").onclick=async()=>{const u=await R(`/api/invoices/${s.id}/duplicate`,{method:"POST",body:"{}"});N(),k(`Duplicated as ${u.number}`),A()};const w=document.getElementById("actInvCancel");w&&(w.onclick=async()=>{await zA({title:"Cancel Invoice",message:`Mark ${s.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await R(`/api/invoices/${s.id}/cancel`,{method:"POST",body:"{}"}),N(),k("Invoice cancelled"),A())}),document.getElementById("actInvDel").onclick=async()=>{await zA({title:"Delete Invoice",message:`Move ${s.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await R(`/api/invoices/${s.id}`,{method:"DELETE"}),N(),k("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),A())}}})}async function yi(e,A){const n=A.getScreenState?A.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let s=n.qSearch||"",a=n.qStatus||"All",r=n.dateRange||"all",d=!!n.showFilters;const B=()=>{var p;return(p=A.setScreenState)==null?void 0:p.call(A,"quotations",{qSearch:s,qStatus:a,dateRange:r,showFilters:d})};async function c(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${iA(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>A.back();const p=await R("/api/quotations");g(p)}function o(p,m){const w=String(p||"Pending");return m==="All"?!0:m==="Pending"?w==="Pending"||w==="Draft"||w==="Sent":m==="Accepted"?w==="Accepted"||w==="Converted":m==="Cancelled"?w==="Cancelled"||w==="Rejected":w===m}function g(p){const m=p.filter(E=>!(!o(E.status,a)||!UA(E.quotation_date,r)||s&&!String((E.number||"")+(E.customer_name||"")).toLowerCase().includes(s.toLowerCase()))),w=!p.length&&!s&&a==="All"&&r==="all";e.innerHTML=`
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

        ${d?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${LA.map(E=>`<button type="button" class="filter-chip ${r===E.id?"active":""}" data-qdr="${E.id}">${E.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(E=>`<button type="button" class="ref-chip ${a===E?"active":""}" data-qst="${E}">${E}</button>`).join("")}
        </div>

        ${w?`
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
        `:m.length?m.map(E=>`
          <div class="ref-inv-card q-card" data-id="${E.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(E.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(E.number)} · ${V(E.quotation_date)}${E.valid_until?` · Valid till ${V(E.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${P(E.grand_total)}</div>
                <span class="${hA(E.status)}" style="margin-top:4px;display:inline-block">${l(E.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>A.back();const u=()=>A.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=u;const i=document.getElementById("qEmptyCreateBtn");i&&(i.onclick=u),document.getElementById("qToggleFilterBtn").onclick=()=>{d=!d,B(),g(p)},document.getElementById("qSearchInp").oninput=E=>{s=E.target.value,B(),g(p)},document.querySelectorAll("[data-qdr]").forEach(E=>{E.onclick=()=>{r=E.dataset.qdr,B(),g(p)}}),document.querySelectorAll("[data-qst]").forEach(E=>{E.onclick=()=>{a=E.dataset.qst,B(),g(p)}}),document.querySelectorAll(".q-card").forEach(E=>{E.onclick=()=>Qi(Number(E.dataset.id),c,A)})}c()}async function bi(e,A,n={}){var u;const{onDone:s}=n,a=await R(`/api/quotations/${e}`),r=((u=A.boot)==null?void 0:u.business)||{},d=lA(a,r,"Quotation"),B=document.createElement("div");B.className="ref-overlay-page",B.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",B.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${l(a.number)}</h2>
      </div>
      <button type="button" id="qDraftEditTopBtn" style="font-size:14px;font-weight:600;color:#111827">Edit</button>
    </div>
    <div id="qDraftTplBarHost"></div>
    <div id="qDraftPdfViewport" style="flex:1;min-height:0;background:#e5e7eb;padding:10px;display:flex;flex-direction:column;overflow:hidden"></div>
    <div style="flex-shrink:0;background:#fff;border-top:1px solid #e2e8f0;padding:10px 14px calc(12px + var(--safe-bottom));box-shadow:0 -4px 14px rgba(15,23,42,0.08)">
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="qDraftPrintBtn">Download / Print PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="qDraftWaBtn">WhatsApp</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-primary" id="qDraftSharePdfBtn">Send PDF</button>
        <button type="button" class="btn btn-outline" id="qDraftDoneBtn">Done</button>
      </div>
    </div>`,document.body.appendChild(B);let c=d;const o=document.getElementById("qDraftPdfViewport");let g=TA(o,c);qe(document.getElementById("qDraftTplBarHost"),"Quotation","quotation",i=>{c=lA(a,r,"Quotation",i),g(),g=TA(o,c)});const p=()=>{g(),B.remove(),s&&s()};document.getElementById("qDraftCloseBtn").onclick=p,document.getElementById("qDraftDoneBtn").onclick=p,document.getElementById("qDraftEditTopBtn").onclick=()=>{g(),B.remove(),A.navigate("quotation-create",{editId:a.id})},document.getElementById("qDraftPrintBtn").onclick=()=>wA(c,a.number);const m=DA("quotation",a.number,a.customer_name||r.name),w=MA(a.customer_name||r.name,r.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>gA({html:c,filename:m,title:`Quotation ${a.number}`,text:w,phone:a.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>gA({html:c,filename:m,title:`Quotation ${a.number}`,text:w,phone:a.customer_phone||"",preferWhatsApp:!0})}async function Qi(e,A,n){var r;const s=await R(`/api/quotations/${e}`),a=((r=n.boot)==null?void 0:r.business)||{};Y({title:`Quotation ${s.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${l(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${V(s.quotation_date)} · Valid: ${V(s.valid_until)} · Total: <strong>${P(s.grand_total)}</strong></div>
      </div>
      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.map(d=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${l(d.product_name||"Item")} × ${d.quantity}</span><strong>${P(d.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>wA(lA(s,a,"Quotation"),s.number);const d=document.getElementById("qConvertBtn");s.converted_invoice_id&&(d.disabled=!0),d.onclick=async()=>{const B=await R(`/api/quotations/${s.id}/convert`,{method:"POST",body:"{}"});N(),k(`Converted to Invoice ${B.number}`),await n.reloadBoot(),A()},document.getElementById("qWaBtn").onclick=()=>gA({html:lA(s,a,"Quotation"),filename:DA("quotation",s.number,s.customer_name||a.name),title:`Quotation ${s.number}`,text:MA(s.customer_name||a.name,a.name),phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{Ut({subject:`Quotation ${s.number} - ${a.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find Quotation ${s.number} for ${P(s.grand_total)}.

Regards,
${a.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{N(),n.navigate("quotation-create",{editId:s.id})},document.getElementById("qDelBtn").onclick=async()=>{await zA({title:"Delete Quotation",message:`Archive ${s.number}?`,confirmLabel:"Delete",danger:!0})&&(await R(`/api/quotations/${s.id}`,{method:"DELETE"}),N(),k("Quotation moved to Restore Deleted Docs"),A())}}})}async function fi(e,A){const n=A.getScreenState?A.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let s=n.q||"",a=n.dateRange||"all",r=!!n.showFilters;const d=()=>{var o;return(o=A.setScreenState)==null?void 0:o.call(A,"proforma",{q:s,dateRange:a,showFilters:r})};async function B(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${iA(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>A.back();const o=await R("/api/invoices?type=Proforma");c(o)}function c(o){const g=o.filter(u=>!(!UA(u.invoice_date,a)||s&&!String((u.number||"")+(u.customer_name||"")).toLowerCase().includes(s.toLowerCase()))),p=!o.length&&!s&&a==="all";e.innerHTML=`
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

        ${r?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${LA.map(u=>`<button type="button" class="filter-chip ${a===u.id?"active":""}" data-pfdr="${u.id}">${u.label}</button>`).join("")}
          </div>
        `:""}

        ${p?`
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
        `:g.length?g.map(u=>`
          <div class="ref-inv-card pf-card" data-id="${u.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(u.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(u.number)} · ${V(u.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${P(u.grand_total)}</div>
                <span class="${hA(u.status)}" style="margin-top:4px;display:inline-block">${l(u.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>A.back();const m=()=>A.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=m;const w=document.getElementById("pfEmptyCreateBtn");w&&(w.onclick=m),document.getElementById("pfFilterBtn").onclick=()=>{r=!r,d(),c(o)},document.getElementById("pfSearchInp").oninput=u=>{s=u.target.value,d(),c(o)},document.querySelectorAll("[data-pfdr]").forEach(u=>{u.onclick=()=>{a=u.dataset.pfdr,d(),c(o)}}),document.querySelectorAll(".pf-card").forEach(u=>{u.onclick=()=>jt(Number(u.dataset.id),B,A)})}B()}const Qe={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"},"job-work":{moduleKey:"job-work",title:"Job Work",searchPlaceholder:"Search Job Work",subTabs:["Job Work","Job Work Return"],subMatch:{"Job Work":"Job Work","Job Work Return":"Job Work Return"},emptyHeading:"No Job Work created yet",emptyStyle:"challan",ctaLabel:"Create Job Work",invoiceType:"JobWork",defaultSubType:"Job Work",pdfPrefix:"job_work",defaultDocPrefix:"JW"}};async function hi(e,A,n){const s=A.getScreenState?A.getScreenState(n.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let a=s.q||"",r=s.subType||"All",d=s.dateRange||"all",B=!!s.showFilters;const c=()=>{var p;return(p=A.setScreenState)==null?void 0:p.call(A,n.moduleKey,{q:a,subType:r,dateRange:d,showFilters:B})};async function o(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${l(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${iA(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>A.back();const p=await R(`/api/module-records?module=${encodeURIComponent(n.moduleKey)}`);g(p)}function g(p){const m=p.filter(E=>{const C=(typeof E.data=="string"?(()=>{try{return JSON.parse(E.data)}catch{return{}}})():E.data||{}).sub_type||n.defaultSubType;return!(r!=="All"&&n.subMatch[r]&&C!==n.subMatch[r]||!UA(E.record_date,d)||a&&!String((E.doc_number||"")+(E.party_name||"")+(E.title||"")).toLowerCase().includes(a.toLowerCase()))}),w=!p.length&&!a&&r==="All"&&d==="all";e.innerHTML=`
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
            <input id="dnSearchInp" value="${l(a)}" placeholder="${l(n.searchPlaceholder)}">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="dnFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${B?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${LA.map(E=>`<button type="button" class="filter-chip ${d===E.id?"active":""}" data-dndr="${E.id}">${E.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${n.subTabs.map(E=>`<button type="button" class="ref-chip ${r===E?"active":""}" data-dnst="${E}">${E}</button>`).join("")}
        </div>

        ${w?n.emptyStyle==="challan"?`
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
        `:m.length?m.map(E=>`
          <div class="ref-inv-card dn-card" data-id="${E.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(E.party_name||E.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(E.doc_number||`${n.defaultDocPrefix}-${E.id}`)} · ${V(E.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${P(E.amount)}</div>
                <span class="${hA(E.status)}" style="margin-top:4px;display:inline-block">${l(E.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${l(n.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>A.back();const u=()=>A.navigate("invoice-create",{invoiceType:n.invoiceType});document.getElementById("dnCreateTopBtn").onclick=u;const i=document.getElementById("dnEmptyCreateBtn");i&&(i.onclick=u),document.getElementById("dnFilterBtn").onclick=()=>{B=!B,c(),g(p)},document.getElementById("dnSearchInp").oninput=E=>{a=E.target.value,c(),g(p)},document.querySelectorAll("[data-dndr]").forEach(E=>{E.onclick=()=>{d=E.dataset.dndr,c(),g(p)}}),document.querySelectorAll("[data-dnst]").forEach(E=>{E.onclick=()=>{r=E.dataset.dnst,c(),g(p)}}),document.querySelectorAll(".dn-card").forEach(E=>{E.onclick=()=>{const y=p.find(C=>String(C.id)===E.dataset.id);y&&At(y,A,{moduleKey:n.moduleKey,onDone:o})}})}o()}function At(e,A,n={}){var v;const{onDone:s}=n,a=n.moduleKey||e.module_key||"debit-notes",r=Qe[a]||Qe["debit-notes"],d=((v=A.boot)==null?void 0:v.business)||{},B=typeof e.data=="string"?(()=>{try{return JSON.parse(e.data)}catch{return{}}})():e.data||{},c=B.sub_type||r.defaultSubType,o=Array.isArray(B.items)&&B.items.length?B.items:[{product_name:e.title||c,quantity:1,unit:"NOS",rate:e.amount,total:e.amount}],g={number:e.doc_number||`${r.defaultDocPrefix}-${e.id}`,invoice_date:e.record_date,customer_name:e.party_name||"Party",billing_address:B.billing_address||"",customer_gstin:B.customer_gstin||"",customer_phone:B.customer_phone||"",taxable_total:B.taxable_total??e.amount,cgst_total:B.cgst_total||0,sgst_total:B.sgst_total||0,igst_total:B.igst_total||0,grand_total:e.amount,notes:e.notes||"",terms_conditions:B.terms_conditions||"",items:o},p=lA(g,d,c),m=document.createElement("div");m.className="ref-overlay-page",m.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",m.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="dnDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">${l(c)} ${l(g.number)}</h2>
      </div>
      <button type="button" id="dnDraftEditBtn" style="font-size:14px;font-weight:600;color:#111827">Edit</button>
    </div>
    <div id="dnDraftTplBarHost"></div>
    <div id="dnDraftViewport" style="flex:1;min-height:0;background:#e5e7eb;padding:10px;display:flex;flex-direction:column;overflow:hidden"></div>
    <div style="flex-shrink:0;background:#fff;border-top:1px solid #e2e8f0;padding:10px 14px calc(12px + var(--safe-bottom));box-shadow:0 -4px 14px rgba(15,23,42,0.08)">
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="dnDraftPrintBtn">Download / Print PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="dnDraftWaBtn">WhatsApp</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-primary" id="dnDraftShareBtn">Send PDF</button>
        <button type="button" class="btn btn-outline" id="dnDraftDoneBtn">Done</button>
      </div>
    </div>`,document.body.appendChild(m);let w=p;const u=m.querySelector("#dnDraftViewport");let i=TA(u,w);qe(m.querySelector("#dnDraftTplBarHost"),c,null,f=>{w=lA(g,d,c,f),i(),i=TA(u,w)});const E=()=>{i(),m.remove(),s&&s()};m.querySelector("#dnDraftCloseBtn").onclick=E,m.querySelector("#dnDraftDoneBtn").onclick=E,m.querySelector("#dnDraftEditBtn").onclick=()=>{i(),m.remove(),A.navigate("invoice-create",{invoiceType:r.invoiceType,editModuleId:e.id})},m.querySelector("#dnDraftPrintBtn").onclick=()=>wA(w,g.number);const y=DA(r.pdfPrefix,g.number,g.customer_name||d.name),C=MA(g.customer_name||d.name,d.name);m.querySelector("#dnDraftShareBtn").onclick=()=>gA({html:w,filename:y,title:`${c} ${g.number}`,text:C,phone:g.customer_phone||""}),m.querySelector("#dnDraftWaBtn").onclick=()=>gA({html:w,filename:y,title:`${c} ${g.number}`,text:C,phone:g.customer_phone||"",preferWhatsApp:!0})}function vi(e,A){let n="sort",s={...e};const a=document.createElement("div");a.className="ref-overlay-page";const r=[["sort","Sort by"],["date","Date"],["ret","Job Work Return Status"],["eway","E-Waybill Status"],["amt","Job Work Amount"]];function d(){let B="";const c=(p,m,w)=>`
      <button type="button" class="jwf-opt" data-v="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${w===p?"#f5c518":"transparent"};background:${w===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${w===p?"600":"400"};color:#111827">
        <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${w===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${w===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
        <span>${m}</span>
      </button>`;n==="sort"?B=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([p,m])=>c(p,m,s.sortBy)).join(""):n==="date"?B=LA.map(p=>c(p.id,p.label,s.dateRange)).join(""):n==="ret"?B=["All","Pending","Returned"].map(p=>c(p,p,s.retStatus)).join(""):n==="eway"?B=["All","Generated","Not Generated"].map(p=>c(p,p,s.ewayStatus)).join(""):B=`
        <div class="field"><label>Min Amount (₹)</label><input class="input" type="number" id="jwfMin" value="${l(s.minAmt)}"></div>
        <div class="field"><label>Max Amount (₹)</label><input class="input" type="number" id="jwfMax" value="${l(s.maxAmt)}"></div>`,a.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="jwfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:136px;border-right:1px solid #e5e7eb;background:#fff">
          ${r.map(([p,m])=>`
            <button type="button" class="jwf-cat" data-cat="${p}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;line-height:1.35;font-weight:${n===p?"700":"400"};background:${n===p?"#fefce8":"#fff"};color:${n===p?"#111827":"#4b5563"}">${m}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${B}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="jwfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="jwfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,a.querySelector("#jwfCloseBtn").onclick=()=>a.remove(),a.querySelectorAll(".jwf-cat").forEach(p=>{p.onclick=()=>{n=p.dataset.cat,d()}}),a.querySelectorAll(".jwf-opt").forEach(p=>{p.onclick=()=>{const m=p.dataset.v;n==="sort"?s.sortBy=m:n==="date"?s.dateRange=m:n==="ret"?s.retStatus=m:n==="eway"&&(s.ewayStatus=m),d()}});const o=a.querySelector("#jwfMin");o&&(o.oninput=p=>{s.minAmt=p.target.value});const g=a.querySelector("#jwfMax");g&&(g.oninput=p=>{s.maxAmt=p.target.value}),a.querySelector("#jwfClearBtn").onclick=()=>{s={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""},a.remove(),A(s)},a.querySelector("#jwfApplyBtn").onclick=()=>{a.remove(),A(s)}}document.body.appendChild(a),d()}async function xi(e,A){let n="Job Work",s="",a={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""};async function r(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div></div><div class="page-body">${iA(3)}</div>`,document.getElementById("jwBackBtn").onclick=()=>A.back();const B=await R("/api/module-records?module=job-work").catch(()=>[]);d(Array.isArray(B)?B:[])}function d(B){let c=B.filter(u=>!(((typeof u.data=="string"?(()=>{try{return JSON.parse(u.data)}catch{return{}}})():u.data||{}).sub_type||"Job Work")!==n||!UA(u.record_date,a.dateRange)||a.minAmt!==""&&Number(u.amount||0)<Number(a.minAmt)||a.maxAmt!==""&&Number(u.amount||0)>Number(a.maxAmt)||s&&!String((u.doc_number||"")+(u.party_name||"")+(u.title||"")).toLowerCase().includes(s.toLowerCase())));c=[...c].sort((u,i)=>a.sortBy==="oldest"?Number(u.id)-Number(i.id):a.sortBy==="high"?Number(i.amount||0)-Number(u.amount||0):a.sortBy==="low"?Number(u.amount||0)-Number(i.amount||0):Number(i.id)-Number(u.id));const o=!c.length&&!s&&a.dateRange==="all",g=n==="Job Work Return"?"No Job Work Return created yet":"No Job Work created yet",p=n==="Job Work Return"?"Create Job Work Return":"Create Job Work";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div>
      </div>
      <div class="page-body" style="padding-bottom:92px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="jwSearchInp" value="${l(s)}" placeholder="Search Job Work">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="jwFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0 14px">
          ${["Job Work","Job Work Return"].map(u=>`
            <button type="button" class="jw-tab-btn" data-jtab="${u}" style="padding:11px 8px;border-radius:999px;font-size:14.5px;font-weight:500;background:${n===u?"#31398c":"#e2e8f0"};color:${n===u?"#fff":"#111827"}">${u}</button>
          `).join("")}
        </div>

        ${o?`
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:74px 16px 24px;text-align:center">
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
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${g}</div>
            <button type="button" class="btn btn-primary" id="jwEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${p}</span>
            </button>
          </div>
        `:c.length?c.map(u=>`
          <div class="ref-inv-card jw-card" data-id="${u.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(u.party_name||u.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(u.doc_number||`JW-${u.id}`)} · ${V(u.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${P(u.amount)}</div>
                <span class="${hA(u.status)}" style="margin-top:4px;display:inline-block">${l(u.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${l(n)} match current filter.</div>`}
      </div>

      <button type="button" id="jwBottomFabBtn" style="position:fixed;left:50%;transform:translateX(-50%);bottom:18px;background:#f5d04c;color:#111827;padding:13px 26px;border-radius:999px;font-size:15px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,0.22);display:inline-flex;align-items:center;gap:8px;white-space:nowrap;z-index:20">
        <span style="font-size:18px">+</span><span>${p}</span>
      </button>`,document.getElementById("jwBackBtn").onclick=()=>A.back();const m=()=>A.navigate("invoice-create",{invoiceType:"JobWork",subType:n}),w=document.getElementById("jwEmptyCreateBtn");w&&(w.onclick=m),document.getElementById("jwBottomFabBtn").onclick=m,document.getElementById("jwSearchInp").oninput=u=>{s=u.target.value,d(B)},document.getElementById("jwFilterBtn").onclick=()=>{vi(a,u=>{a=u,d(B)})},e.querySelectorAll(".jw-tab-btn").forEach(u=>{u.onclick=()=>{n=u.dataset.jtab,d(B)}}),e.querySelectorAll(".jw-card").forEach(u=>{u.onclick=()=>{const i=B.find(E=>String(E.id)===u.dataset.id);i&&At(i,A,{moduleKey:"job-work",onDone:r})}})}r()}async function Ci(e,A,{moduleKey:n,title:s}){if(n==="proforma")return fi(e,A);if(n==="job-work")return xi(e,A);if(Qe[n])return hi(e,A,Qe[n]);let a="",r="all";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(s)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${iA(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>A.back();const o=await R(`/api/module-records?module=${encodeURIComponent(n)}`);B(o)}function B(o){const g=o.filter(p=>!(!UA(p.record_date,r)||a&&!String((p.title||"")+(p.party_name||"")+(p.doc_number||"")).toLowerCase().includes(a.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(s)} (${g.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${l(a)}" placeholder="Search ${l(s)}...">
        <div class="filter-chips">
          ${LA.map(p=>`<button type="button" class="filter-chip ${r===p.id?"active":""}" data-mdr="${p.id}">${p.label}</button>`).join("")}
        </div>
        ${g.length?g.map(p=>{var m;return`
          <div class="doc-card mod-rec-card" data-id="${p.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(p.title||p.doc_number||s)}</div><div class="text-xs muted">${l(p.party_name||((m=p.data)==null?void 0:m.party)||"-")} · ${V(p.record_date)}${p.doc_number?` · ${l(p.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${P(p.amount)}</div><span class="${hA(p.status)}">${l(p.status)}</span></div>
            </div>
            ${p.notes?`<div class="text-xs muted">${l(p.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${l(s)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>A.back(),document.getElementById("modSearchInp").oninput=p=>{a=p.target.value,B(o)},document.querySelectorAll("[data-mdr]").forEach(p=>{p.onclick=()=>{r=p.dataset.mdr,B(o)}}),document.getElementById("modAddBtn").onclick=()=>c(null),document.querySelectorAll(".mod-rec-card").forEach(p=>{p.onclick=()=>{const m=o.find(w=>String(w.id)===p.dataset.id);m&&c(m)}})}async function c(o){var i,E;const g=((i=A.boot)==null?void 0:i.business)||{},p=typeof(o==null?void 0:o.data)=="string"?(()=>{try{return JSON.parse(o.data)}catch{return{}}})():(o==null?void 0:o.data)||{};let m=[];try{m=await R("/api/invoices")}catch{}const w=((E=A.boot)==null?void 0:E.customers)||[],u=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${l(p.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${l(p.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${l(p.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${l(p.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${l(p.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${l(p.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${l(p.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${l(p.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${l(p.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${l(p.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${l(p.valid_until||YA(X(),15))}"></div>`:"";Y({title:o?`Edit ${s}`:`New ${s}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${l((o==null?void 0:o.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${l((o==null?void 0:o.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${l((o==null?void 0:o.record_date)||X())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${l((o==null?void 0:o.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((o==null?void 0:o.amount)||0)}"></div>
          </div>
          ${u()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(y=>`<option ${((o==null?void 0:o.status)||"Active")===y?"selected":""}>${y}</option>`).join("")}</select></div>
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
        </form>`,onOpen:()=>{const y=document.getElementById("modCancelBtn");if(y&&(y.onclick=N),document.getElementById("modLinkCustBtn").onclick=()=>me({title:"Pick Customer",items:w,labelFn:f=>f.name,subFn:f=>f.gstin||f.phone||f.state||"",onSelect:f=>{document.getElementById("modPartyInp").value=f.name}}),document.getElementById("modLinkInvBtn").onclick=()=>me({title:"Link Existing Invoice",items:m,labelFn:f=>`${f.number} · ${f.customer_name||"Customer"}`,subFn:f=>`${V(f.invoice_date)} · ${P(f.grand_total)}`,onSelect:f=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${s} - ${f.number}`),document.getElementById("modPartyInp").value=f.customer_name||"",document.getElementById("modAmtInp").value=Number(f.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=f.number);const S=document.querySelector('#modRecForm input[name="linked_invoice"]');S&&(S.value=f.number)}}),o){document.getElementById("modPrintBtn").onclick=()=>{const S={number:o.doc_number||`${n.toUpperCase()}-${o.id}`,invoice_date:o.record_date,customer_name:o.party_name||"Party",taxable_total:o.amount,grand_total:o.amount,notes:o.notes,items:[{product_name:o.title||s,quantity:1,unit:"NOS",rate:o.amount,total:o.amount}]};wA(lA(S,g,s),S.number)},document.getElementById("modWaBtn").onclick=()=>{Ee(`${s}: ${o.title||o.doc_number}
Party: ${o.party_name||"-"}
Date: ${V(o.record_date)}
Amount: ${P(o.amount)}
- ${g.name||"Nest Books"}`)};const f=document.getElementById("modConvertProformaBtn");f&&(f.onclick=async()=>{var b,Q;const S=w.find(h=>(h.name||"").toLowerCase()===(o.party_name||"").toLowerCase())||w[0],T=(Q=(b=A.boot)==null?void 0:b.products)==null?void 0:Q[0];if(!S||!T)return k("Ensure at least 1 customer and 1 product exist");const I=await R("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:S.id,invoice_type:"Tax",invoice_date:X(),notes:`Converted from Proforma ${o.doc_number||o.title}`,items:[{product_id:T.id,quantity:1,rate:Number(o.amount||T.sale_price||0),gst_rate:Number(T.gst_rate??18)}]})});await R(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify({...o,status:"Completed"})}),N(),k(`Converted to Tax Invoice ${I.number}`),d()})}const C=document.getElementById("modRecForm");C.onsubmit=async f=>{f.preventDefault();const S=Object.fromEntries(new FormData(C).entries()),T=["title","doc_number","record_date","party_name","amount","status","notes"],I={};Object.entries(S).forEach(([Q,h])=>{T.includes(Q)||(I[Q]=h)});const b={module_key:n,title:S.title,doc_number:S.doc_number,record_date:S.record_date,party_name:S.party_name,amount:Number(S.amount||0),status:S.status,notes:S.notes,data:I};o?await R(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify(b)}):await R("/api/module-records",{method:"POST",body:JSON.stringify(b)}),N(),k(`${s} saved`),d()};const v=document.getElementById("modDelBtn");v&&(v.onclick=async()=>{await R(`/api/module-records/${o.id}`,{method:"DELETE"}),N(),k("Moved to Restore Deleted Docs"),d()})}})}d()}async function ht(e,A,n="customer",s="Payment Receipts"){const a=n==="customer",r=a?"Payment Receipt":"Payment Made",d=A.getScreenState?A.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let B=d.q||"",c=d.dateRange||"all",o=!!d.showFilters;const g=()=>{var w;return(w=A.setScreenState)==null?void 0:w.call(A,`pay:${n}`,{q:B,dateRange:c,showFilters:o})};async function p(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(r)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${iA(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>A.back();const w=await R(`/api/payments?party_type=${n}`);m(w)}function m(w){const u=w.filter(C=>!(!UA(C.payment_date,c)||B&&!String((C.party_name||"")+(C.reference||"")+(C.payment_mode||C.mode||"")).toLowerCase().includes(B.toLowerCase()))),i=!w.length&&!B&&c==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(r)}</h1></div>
        <button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="paySearchInp" value="${l(B)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="payFilterToggleBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${o?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${LA.map(C=>`<button type="button" class="filter-chip ${c===C.id?"active":""}" data-pdr="${C.id}">${C.label}</button>`).join("")}
          </div>
        `:""}

        ${i?`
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
            <div style="font-size:14px;color:#64748b;margin-top:4px">${a?"Create New Payment Receipt":"Create New Payment Made"}</div>
            <button type="button" class="btn btn-primary" id="payEmptyCreateBtn" style="margin-top:20px;padding:12px 26px;border-radius:999px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>+</span><span>Create New Receipt</span>
            </button>
          </div>
        `:u.length?u.map(C=>`
          <div class="ref-inv-card pay-row-card" data-id="${C.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(C.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${C.reference?`#${l(C.reference)} · `:""}${V(C.payment_date)} · ${l(C.payment_mode||C.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${a?"#16a34a":"#dc2626"}">${P(C.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>A.back();const E=()=>A.navigate(a?"receipt-create":"payment-made-create");document.getElementById("pAddBtn").onclick=E;const y=document.getElementById("payEmptyCreateBtn");y&&(y.onclick=E),document.getElementById("payFilterToggleBtn").onclick=()=>{o=!o,g(),m(w)},document.getElementById("paySearchInp").oninput=C=>{B=C.target.value,g(),m(w)},document.querySelectorAll("[data-pdr]").forEach(C=>{C.onclick=()=>{c=C.dataset.pdr,g(),m(w)}}),document.querySelectorAll(".pay-row-card").forEach(C=>{C.onclick=()=>{var b;const v=u.find(Q=>String(Q.id)===C.dataset.id);if(!v)return;const f=v.payment_mode||v.mode||"Cash",S=((b=A.boot)==null?void 0:b.business)||{},T={number:v.reference||`REC-${v.id}`,invoice_date:v.payment_date,customer_name:v.party_name,taxable_total:v.amount,grand_total:v.amount,items:[{product_name:`${a?"Payment Receipt":"Payment"} (${f})${v.reference?` · ${v.reference}`:""}`,quantity:1,unit:"NOS",rate:v.amount,total:v.amount}]},I=lA(T,S,r);Y({title:`${a?"Payment Receipt":"Payment Voucher"} #${v.reference||v.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${l(v.party_name||"-")}</div>
              <div class="text-xs muted">${V(v.payment_date)} · Mode: ${l(f)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${P(v.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>wA(I,T.number),document.getElementById("pRecWaBtn").onclick=()=>gA({html:I,filename:DA("payment_receipt",T.number,v.party_name||S.name),title:`${r} ${T.number}`,text:MA(v.party_name||S.name,S.name),preferWhatsApp:!0})}})}})}p()}async function Ii(e,A){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${iA(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>A.back();const s=await R("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(a.customer_name)}</div><div class="text-xs muted">${l(a.number)} · ${V(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${P(a.grand_total)}</div><span class="${hA(a.status)}">${l(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${a.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>A.back(),document.getElementById("soAddBtn").onclick=()=>Di(n,A),e.querySelectorAll(".so-conv").forEach(a=>{a.onclick=async()=>{await R(`/api/sales-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),k("Converted to Invoice"),await A.reloadBoot(),n()}}),e.querySelectorAll(".so-del").forEach(a=>{a.onclick=async()=>{await R(`/api/sales-orders/${a.dataset.id}`,{method:"DELETE"}),k("Moved to trash"),n()}})}n()}function Di(e,A){var d,B,c;const n=((d=A.boot)==null?void 0:d.customers)||[],s=((B=A.boot)==null?void 0:B.products)||[],a={customer_id:((c=n[0])==null?void 0:c.id)||"",order_date:X(),due_date:YA(X(),10),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].sale_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function r(){Y({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(a.customer_id)?"selected":""}>${l(o.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${a.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${a.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((o,g)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${l(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${g}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${g}" type="number" step="0.01" min="0.01" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${g}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=o=>{a.customer_id=o.target.value},document.getElementById("soDate").onchange=o=>{a.order_date=o.target.value},document.getElementById("soDue").onchange=o=>{a.due_date=o.target.value},document.getElementById("soAddItemBtn").onclick=()=>me({title:"Add Product",items:s,labelFn:o=>o.name,subFn:o=>`${P(o.sale_price||0)} · Stock ${Number(o.current_stock??0)}`,onSelect:o=>{a.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.sale_price||0),gst_rate:Number(o.gst_rate??18)}),r()}}),document.querySelectorAll(".so-rem").forEach(o=>{o.onclick=()=>{a.items.length>1&&(a.items.splice(Number(o.dataset.idx),1),r())}}),document.querySelectorAll(".so-qty").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".so-rate").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("soForm").onsubmit=async o=>{o.preventDefault(),await R("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(a.customer_id),order_date:a.order_date,due_date:a.due_date,items:a.items.map(g=>({product_id:Number(g.product_id),quantity:Number(g.quantity),rate:Number(g.rate),gst_rate:Number(g.gst_rate||18)}))})}),N(),k("Sales Order saved"),e()}}})}r()}function Mi(e=""){const A=String(e||"").split(",").map(a=>a.trim()).filter(Boolean);let n="",s="";if(A.length&&/\b\d{6}\b/.test(A[A.length-1])){const a=A[A.length-1].match(/(\d{6})/);a&&(n=a[1])}return A.length>=2&&(s=A[A.length-1].replace(/[-\s]*\d{6}/,"").trim()||A[A.length-2]||""),{city:s,pincode:n}}async function ki(e,A,n={}){var I;const s=((I=A.boot)==null?void 0:I.business)||{},a=n.editId||null,r=n.editModuleId||null,d=n.invoiceType||"Tax";let B=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,c=!1,o=!0,g=null;const p=SA(s),m=s.state||"Andhra Pradesh (New)",w=s.state_code||nA(m,s.gstin||"")||"37",u={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:X(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let i={invoice_type:d,sub_type:n.subType||(d==="JobWork"?"Job Work":d==="PurchaseInvoice"?"Purchase Invoice":d==="DeliveryChallan"?"Delivery Challan":d==="CreditNote"?"Credit Note":d==="DebitNote"?"Debit Note":""),retail_prefix:"",customer_id:"",number:"",invoice_date:X(),due_date:d==="Retail"?X():YA(X(),15),supply_date:X(),reverse_charge:"No",seller_state:m,seller_state_code:w,place_of_supply:m,place_of_supply_code:w,challan_no:"",vehicle_no:"",billing_address:"",billing_state:m,billing_state_code:w,customer_gstin:"",same_as_billing:!0,consignee_name:"",shipping_address:"",consignee_gstin:"",consignee_state:m,consignee_state_code:w,bank_account_holder:p.bank_account_holder,bank_account_number:p.bank_account_number,bank_ifsc:p.bank_ifsc,bank_name:p.bank_name,bank_branch:p.bank_branch,tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:d==="Retail"?"This is an electronically generated document.":s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:n.attachmentUrl||"",payment_status:d==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:d==="Retail"?"Cash":"UPI",extra:u,items:[]};function E(b){var D,x,G;const h=(i.invoice_type==="PurchaseInvoice"?((D=A.boot)==null?void 0:D.suppliers)||[]:((x=A.boot)==null?void 0:x.customers)||[]).find(K=>String(K.id)===String(b));if(!h)return;const U=((G=A.boot)==null?void 0:G.business)||s,F=h.state||U.state||"Andhra Pradesh (New)",O=h.billing_state_code||nA(F,h.gstin||""),M=h.billing_address||h.address||"",z=h.shipping_address||"",J=h.same_as_billing!==void 0&&h.same_as_billing!==null?!!Number(h.same_as_billing):!z||z===M;i.customer_gstin=h.gstin||"",i.billing_address=M,i.billing_state=F,i.billing_state_code=O,i.place_of_supply=F,i.place_of_supply_code=O,i.same_as_billing=J,i.consignee_name=J?h.name||"":h.shipping_name||h.name||"",i.shipping_address=J?M:z||M,i.consignee_gstin=J?h.gstin||"":h.shipping_gstin||h.gstin||"",i.consignee_state=J?F:h.shipping_state||F,i.consignee_state_code=J?O:h.shipping_state_code||nA(h.shipping_state||F,h.shipping_gstin||h.gstin||"")}if(a)try{const b=await R(`/api/invoices/${a}`),Q=b.extra_details&&typeof b.extra_details=="object"?b.extra_details:{},h=SA({bank_account_holder:b.bank_account_holder||p.bank_account_holder,bank_account_number:b.bank_account_number||p.bank_account_number,bank_ifsc:b.bank_ifsc||p.bank_ifsc,bank_name:b.bank_name||p.bank_name,bank_branch:b.bank_branch||p.bank_branch,bank_details:b.bank_details||s.bank_details||""}),U=b.billing_state||b.customer_state||b.place_of_supply||s.state||"Andhra Pradesh (New)",F=b.billing_state_code||nA(U,b.customer_gstin||""),O=b.seller_state||s.state||"Andhra Pradesh (New)",M=b.seller_state_code||s.state_code||nA(O,s.gstin||""),z=b.same_as_billing!==void 0&&b.same_as_billing!==null?!!Number(b.same_as_billing):!b.shipping_address||b.shipping_address===(b.billing_address||b.customer_address||"");i={...i,invoice_type:b.invoice_type||"Tax",customer_id:b.customer_id,number:b.number||"",invoice_date:b.invoice_date||X(),due_date:b.due_date||YA(X(),15),supply_date:b.supply_date||b.invoice_date||X(),reverse_charge:b.reverse_charge||"No",seller_state:O,seller_state_code:M,place_of_supply:b.place_of_supply||U,place_of_supply_code:b.place_of_supply_code||F,challan_no:b.challan_no||"",vehicle_no:b.vehicle_no||"",billing_address:b.billing_address||b.customer_address||"",billing_state:U,billing_state_code:F,customer_gstin:b.customer_gstin||"",same_as_billing:z,consignee_name:b.consignee_name||b.customer_name||"",shipping_address:b.shipping_address||b.billing_address||"",consignee_gstin:b.consignee_gstin||b.customer_gstin||"",consignee_state:b.consignee_state||U,consignee_state_code:b.consignee_state_code||F,...h,cash_discount:Number(b.cash_discount||0),additional_charges:Number(b.additional_charges||0),round_off_auto:Number(b.round_off||0)!==0,terms_conditions:b.terms_conditions||s.terms_conditions||i.terms_conditions,notes:b.notes||"",include_signature:b.include_signature!==0,attachment_url:b.attachment_url||"",payment_status:b.status||"Unpaid",extra:{...u,...Q,reverse_charge:b.reverse_charge||"No",supply_date:b.supply_date||b.invoice_date||X(),challan_no:b.challan_no||"",vehicle_no:b.vehicle_no||""},items:(b.items||[]).map(J=>({product_id:J.product_id,name:J.product_name||"",hsn_sac:J.hsn_sac||"",quantity:Number(J.quantity||1),unit:J.unit||"PCS",rate:Number(J.rate||0),discount_rate:Number(J.discount_rate||0),gst_rate:Number(J.gst_rate||0)}))}}catch(b){k(b.message)}else if(r)try{const h=(await R(`/api/module-records?module=${encodeURIComponent(d==="JobWork"?"job-work":d==="DeliveryChallan"?"delivery-challans":d==="CreditNote"?"credit-notes":"debit-notes")}`)).find(U=>String(U.id)===String(r));if(h){const U=typeof h.data=="string"?(()=>{try{return JSON.parse(h.data)}catch{return{}}})():h.data||{};i={...i,sub_type:U.sub_type||i.sub_type,customer_id:U.customer_id||"",number:h.doc_number||"",invoice_date:h.record_date||X(),billing_address:U.billing_address||"",customer_gstin:U.customer_gstin||"",notes:h.notes||"",terms_conditions:U.terms_conditions||i.terms_conditions,items:Array.isArray(U.items)?U.items.map(F=>({product_id:F.product_id,name:F.product_name||F.name||"Item",hsn_sac:F.hsn_sac||"",quantity:Number(F.quantity||1),unit:F.unit||"PCS",rate:Number(F.rate||0),discount_rate:Number(F.discount_rate||0),gst_rate:Number(F.gst_rate||0)})):[]}}}catch(b){k(b.message)}function y(){var K;const b=((K=A.boot)==null?void 0:K.business)||s,Q=(i.place_of_supply||b.state)&&b.state&&i.place_of_supply!==b.state;let h=0,U=0,F=0,O=0,M=0,z=0;const J=i.items.map($=>{const j=Number($.quantity||0),q=Number($.rate||0),L=Number($.discount_rate||0),eA=Number($.gst_rate||0),uA=i.tax_inclusive&&eA>0?q/(1+eA/100):q,rA=j*uA,Z=rA*(L/100),yA=Math.max(0,rA-Z),EA=yA*(eA/100),aA=Q?EA:0,oA=Q?0:EA/2,_A=Q?0:EA/2;return h+=rA,U+=Z,F+=yA,O+=oA,M+=_A,z+=aA,{...$,effective_rate:Number(uA.toFixed(4)),taxable_amount:yA,cgst:oA,sgst:_A,igst:aA,total:yA+EA}}),D=F+O+M+z-Number(i.cash_discount||0)+Number(i.additional_charges||0),x=i.round_off_auto?Math.round(D)-D:0,G=Math.max(0,D+x);return{interState:Q,subtotal:h,discountTotal:U,taxable:F,cgst:O,sgst:M,igst:z,roundOff:x,grand:G,computedItems:J}}function C(b){const Q=i.items[b];Q&&Y({title:`Edit ${Q.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${Q.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${he.map(h=>`<option ${h===Q.unit?"selected":""}>${h}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${Q.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${Q.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${ne.map(h=>`<option value="${h}" ${Number(Q.gst_rate)===h?"selected":""}>${h}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l(Q.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=h=>{h.preventDefault();const U=Object.fromEntries(new FormData(h.target).entries());i.items[b]={...Q,quantity:Number(U.quantity||1),unit:U.unit,rate:Number(U.rate||0),discount_rate:Number(U.discount_rate||0),gst_rate:Number(U.gst_rate||0),hsn_sac:U.hsn_sac},N(),v()}}})}function v(){var $,j,q;if(i.invoice_type==="Retail"){S();return}const b=(($=A.boot)==null?void 0:$.business)||{},Q=i.invoice_type==="PurchaseInvoice"?((j=A.boot)==null?void 0:j.suppliers)||[]:((q=A.boot)==null?void 0:q.customers)||[],h=y(),U=Q.find(L=>String(L.id)===String(i.customer_id)),F=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":i.invoice_type==="DebitNote"?"Debit Note":i.invoice_type==="CreditNote"?i.sub_type||"Credit Note":i.invoice_type==="DeliveryChallan"?i.sub_type||"Delivery Challan":i.invoice_type==="PurchaseInvoice"?i.sub_type||"Purchase Invoice":i.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",O=i.invoice_type==="Proforma",M=i.invoice_type==="DebitNote",z=i.invoice_type==="CreditNote",J=i.invoice_type==="DeliveryChallan",D=i.invoice_type==="JobWork",x=i.invoice_type==="PurchaseInvoice",G=M||z||J||D,K=a||r?D?`Edit ${i.sub_type||"Job Work"}`:x?"Edit Purchase Invoice":J?`Edit ${i.sub_type||"Delivery Challan"}`:z?"Edit Credit Note":M?"Edit Debit Note":O?"Edit Proforma Invoice":"Edit Invoice":D?`Create ${i.sub_type||"Job Work"}`:x?"Create Purchase Invoice":J?`Create ${i.sub_type||"Delivery Challan"}`:z?"Create Credit Note":M?"Create Debit Note":O?"Create Proforma Invoice":"Create Invoice";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${l(K)}</h1>
        </div>
        ${D?"":'<button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>'}
      </div>

      ${z?`
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note","Sales Return"].map(L=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${L}" ${(i.sub_type||"Credit Note")===L?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${L}</span>
            </label>
          `).join("")}
        </div>
      `:J?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan","Inward Delivery Challan"].map(L=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${L}" ${(i.sub_type||"Delivery Challan")===L?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${L}</span>
            </label>
          `).join("")}
        </div>
      `:x?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:24px;overflow-x:auto">
          ${["Purchase Invoice","Bill Of Supply"].map(L=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="purSubType" value="${L}" ${(i.sub_type||"Purchase Invoice")===L?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${L}</span>
            </label>
          `).join("")}
        </div>
      `:D?"":`
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${l(F)}</span>
            <span style="font-size:13px">▾</span>
          </button>
        </div>
      `}

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice Details (Two-Column Aligned Layout) -->
        <div class="ref-block" style="gap:10px">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827">
              <span>🧾</span><span>Invoice Details</span>
            </div>
            <span class="text-xs muted">A4 GST Layout</span>
          </div>
          <div class="row-2">
            <div class="field"><label>Invoice Number</label><input class="input" id="invNoInp" value="${l(i.number)}" placeholder="Auto"></div>
            <div class="field"><label>Invoice Date</label><input class="input" type="date" id="invDateInp" value="${l(i.invoice_date)}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Date of Supply</label><input class="input" type="date" id="invSupplyDateInp" value="${l(i.supply_date||i.invoice_date)}"></div>
            <div class="field"><label>Reverse Charge</label>
              <select class="select" id="invRevChargeSel">
                <option value="No" ${(i.reverse_charge||"No")==="No"?"selected":""}>No</option>
                <option value="Yes" ${i.reverse_charge==="Yes"?"selected":""}>Yes</option>
              </select>
            </div>
          </div>
          <div class="row-2">
            <div class="field"><label>State</label>
              <select class="select" id="invSellerStateSel">
                ${CA.map(L=>`<option value="${l(L)}" ${L===i.seller_state?"selected":""}>${l(L)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>State Code</label><input class="input" id="invSellerCodeInp" value="${l(i.seller_state_code||"")}" placeholder="37" maxlength="4"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Place of Supply</label>
              <select class="select" id="invPosSel">
                ${CA.map(L=>`<option value="${l(L)}" ${L===i.place_of_supply?"selected":""}>${l(L)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Challan Number</label><input class="input" id="invChallanInp" value="${l(i.challan_no||"")}" placeholder="Optional"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Vehicle Number</label><input class="input" id="invVehicleInp" value="${l(i.vehicle_no||"")}" placeholder="AP31AB1234"></div>
            <div class="field"><label>Due Date / Status</label>
              <div style="display:flex;gap:6px">
                <input class="input" type="date" id="invDueDateInp" value="${l(i.due_date)}" style="flex:1;min-width:0;padding:8px 6px">
                <select class="select" id="invPayStatusSel" style="width:92px;padding:8px 6px">
                  ${["Unpaid","Paid","Partial","Draft"].map(L=>`<option value="${L}" ${i.payment_status===L?"selected":""}>${L}</option>`).join("")}
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Block 2: Company Details Header -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0;gap:10px">
            <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0">
              ${b.logo_url?`<img src="${l(OA(b.logo_url))}" alt="Logo" style="width:44px;height:44px;border-radius:8px;object-fit:contain;border:1px solid #e2e8f0;background:#fff">`:""}
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:700;color:#111827">${l(b.name||"My Company")}</div>
                <div class="text-xs muted" style="white-space:normal">${l([b.address,b.city,b.state,b.pincode].filter(Boolean).join(", "))}</div>
                <div class="text-xs muted">${l([b.phone?`Mob: ${b.phone}`:"",b.email].filter(Boolean).join(" · "))}</div>
                ${b.gstin?`<div class="text-xs" style="color:#31398c;font-weight:600">GSTIN: ${l(b.gstin)} (Code: ${l(b.state_code||nA(b.state||"",b.gstin||"")||"")})</div>`:""}
              </div>
            </div>
            <span style="font-size:18px;color:#31398c;font-weight:600;white-space:nowrap">Edit ›</span>
          </button>
        </div>

        <!-- Block 3: Customer Details (Receiver | Billed to & Consignee | Shipped to) -->
        <div class="ref-block" style="gap:10px">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827">
              <span>👤</span><span>${x?"Seller Details":"Customer Details"}</span>
            </div>
            ${U?'<button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change Buyer</button>':""}
          </div>
          ${U?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div style="font-size:14px;font-weight:700;color:#111827">${l(U.name)}</div>
              <div class="text-xs muted" style="margin-top:2px">Details of Receiver (Billed to)</div>
            </div>
            <div class="field"><label>Billing Address</label><textarea class="textarea" id="invBillAddrInp" style="min-height:54px">${l(i.billing_address)}</textarea></div>
            <div class="row-2">
              <div class="field"><label>Receiver GSTIN</label><input class="input" id="invCustGstinInp" value="${l(i.customer_gstin)}" placeholder="Optional 15-digit GSTIN"></div>
              <div class="field"><label>State &amp; Code</label>
                <div style="display:flex;gap:6px">
                  <select class="select" id="invBillStateSel" style="flex:1;min-width:0">${CA.map(L=>`<option value="${l(L)}" ${L===i.billing_state?"selected":""}>${l(L)}</option>`).join("")}</select>
                  <input class="input" id="invBillStateCodeInp" value="${l(i.billing_state_code||"")}" placeholder="37" maxlength="4" style="width:54px;text-align:center">
                </div>
              </div>
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:#1e293b;padding:4px 0">
              <input type="checkbox" id="invSameBillChk" ${i.same_as_billing?"checked":""}>
              <span>Consignee (Shipped to) same as Receiver (Billed to)</span>
            </label>
            ${i.same_as_billing?"":`
              <div style="border-top:1px dashed #cbd5e1;padding-top:10px;display:grid;gap:8px">
                <div class="text-xs fw-700" style="color:#31398c">Details of Consignee (Shipped to)</div>
                <div class="field"><label>Consignee Name</label><input class="input" id="invConsNameInp" value="${l(i.consignee_name)}" placeholder="Consignee / Receiver Name"></div>
                <div class="field"><label>Shipping Address</label><textarea class="textarea" id="invShipAddrInp" style="min-height:54px">${l(i.shipping_address)}</textarea></div>
                <div class="row-2">
                  <div class="field"><label>Consignee GSTIN</label><input class="input" id="invConsGstinInp" value="${l(i.consignee_gstin)}"></div>
                  <div class="field"><label>State &amp; Code</label>
                    <div style="display:flex;gap:6px">
                      <select class="select" id="invConsStateSel" style="flex:1;min-width:0">${CA.map(L=>`<option value="${l(L)}" ${L===i.consignee_state?"selected":""}>${l(L)}</option>`).join("")}</select>
                      <input class="input" id="invConsStateCodeInp" value="${l(i.consignee_state_code||"")}" placeholder="37" maxlength="4" style="width:54px;text-align:center">
                    </div>
                  </div>
                </div>
              </div>
            `}
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">${x?"+ Add Seller":"+ Select Buyer"}</button>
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

          ${h.computedItems.map((L,eA)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${l(L.name)}</strong>
                <strong style="font-size:14px;color:#111827">${P(L.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${L.quantity} ${l(L.unit)} × ${P(L.rate)} · GST ${L.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${eA}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${eA}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${!a&&!G&&!x?`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(i.record_payment_amount||0)>0?`✓ Received ${P(i.record_payment_amount)} (${l(i.record_payment_mode)})`:"+ Receive Payment"}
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
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${i.extra.vehicle_no||i.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            ${J||x||D?`
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${i.notes?"Edit":"+ Add"}</button>
              </div>
            `:""}

            ${x?`
              <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Purchase Document</span></div>
                <button type="button" id="optAttachDocBtn" style="width:104px;height:124px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden">
                  ${i.attachment_url?`<img src="${l(OA(i.attachment_url))}" alt="Attached bill" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
                </button>
              </div>
            `:""}

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${i.extra.additional_fields.map((L,eA)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${l(L.label)}:</strong> ${l(L.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${eA}" style="color:#dc2626">✕</button>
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
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${i.bank_account_number||b.bank_account_number||b.bank_details?"Edit":"+ Add"}</button>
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
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(h.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${a||r?x?"Update Purchase Invoice":G?"Update":O?"Update Proforma Invoice":"Update Invoice":x?"Save Purchase Invoice":G?"Save":O?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,f()}function f(){document.getElementById("invFormBackBtn").onclick=()=>A.back();const b=document.getElementById("retGearBtn");b&&(b.onclick=()=>{const D={number:i.number||"RET-1",invoice_date:i.invoice_date,invoice_type:"Retail",customer_name:(selBuyer==null?void 0:selBuyer.name)||"Cash Sale",billing_address:i.billing_address||(selBuyer==null?void 0:selBuyer.billing_address)||"",customer_gstin:i.customer_gstin||(selBuyer==null?void 0:selBuyer.gstin)||"",taxable_total:t.taxable,cgst_total:t.cgst,sgst_total:t.sgst,igst_total:t.igst,grand_total:t.grand,items:t.computedItems.map(x=>({...x,product_name:x.name}))};Se(A,D,i,()=>v())});const Q=document.getElementById("invGearBtn");Q&&(Q.onclick=()=>{var K;const D=y(),x=(((K=A.boot)==null?void 0:K.customers)||[]).find($=>String($.id)===String(i.customer_id)),G={number:i.number||"INV1",invoice_date:i.invoice_date,due_date:i.due_date,supply_date:i.supply_date||i.invoice_date,reverse_charge:i.reverse_charge||"No",seller_state:i.seller_state,seller_state_code:i.seller_state_code,place_of_supply:i.place_of_supply,place_of_supply_code:i.place_of_supply_code,challan_no:i.challan_no,vehicle_no:i.vehicle_no,invoice_type:i.invoice_type,customer_name:(x==null?void 0:x.name)||"Sample Buyer",billing_address:i.billing_address||(x==null?void 0:x.billing_address)||"",customer_gstin:i.customer_gstin||(x==null?void 0:x.gstin)||"",customer_phone:(x==null?void 0:x.phone)||"",customer_state:i.billing_state||i.place_of_supply,billing_state:i.billing_state||i.place_of_supply,billing_state_code:i.billing_state_code||i.place_of_supply_code,same_as_billing:i.same_as_billing?1:0,consignee_name:i.same_as_billing?(x==null?void 0:x.name)||"Sample Buyer":i.consignee_name,shipping_address:i.same_as_billing?i.billing_address||(x==null?void 0:x.billing_address)||"":i.shipping_address,consignee_gstin:i.same_as_billing?i.customer_gstin||(x==null?void 0:x.gstin)||"":i.consignee_gstin,consignee_state:i.same_as_billing?i.billing_state||i.place_of_supply:i.consignee_state,consignee_state_code:i.same_as_billing?i.billing_state_code||i.place_of_supply_code:i.consignee_state_code,bank_account_holder:i.bank_account_holder,bank_account_number:i.bank_account_number,bank_ifsc:i.bank_ifsc,bank_name:i.bank_name,bank_branch:i.bank_branch,upi_id:curBiz.upi_id||"",taxable_total:D.taxable,cgst_total:D.cgst,sgst_total:D.sgst,igst_total:D.igst,grand_total:D.grand,terms_conditions:i.terms_conditions,include_signature:i.include_signature?1:0,items:D.computedItems.map($=>({product_name:$.name,hsn_sac:$.hsn_sac,quantity:$.quantity,unit:$.unit,rate:$.rate,discount_rate:$.discount_rate,gst_rate:$.gst_rate,total:$.total}))};Se(A,G,i,()=>v())}),document.querySelectorAll('input[name="cnSubType"]').forEach(D=>{D.onchange=()=>{D.checked&&(i.sub_type=D.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach(D=>{D.onchange=()=>{D.checked&&(i.sub_type=D.value,v())}}),document.querySelectorAll('input[name="purSubType"]').forEach(D=>{D.onchange=()=>{D.checked&&(i.sub_type=D.value)}});const h=document.getElementById("optAttachDocBtn");h&&(h.onclick=async()=>{const D=await HA();if(!D)return;const x=await R("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:D.dataBase64,folder:"purchases",filename:D.filename})});i.attachment_url=x.url,k("Purchase document attached"),v()});const U=document.getElementById("optNotesBtn");U&&(U.onclick=()=>{Y({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${l(i.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=D=>{D.preventDefault(),i.notes=D.target.notes.value.trim(),N(),v()}}})});const F=document.getElementById("invTypePickBtn");F&&(F.onclick=()=>{Y({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(D=>{D.onclick=()=>{var x;if(i.invoice_type=D.dataset.picktype,i.invoice_type==="Retail"){const G=(((x=A.boot)==null?void 0:x.customers)||[]).find(K=>/cash|walk[-\s]?in/i.test(K.name||""));G&&!i.customer_id&&(i.customer_id=G.id,E(G.id)),i.payment_status="Paid"}N(),v()}})}})});const O=(D,x)=>{const G=document.getElementById(D);G&&(G.oninput=K=>x(K.target.value))},M=(D,x)=>{const G=document.getElementById(D);G&&(G.onchange=K=>x(K.target.value,K.target))};O("invNoInp",D=>{i.number=D}),M("invDateInp",D=>{i.invoice_date=D}),M("invSupplyDateInp",D=>{i.supply_date=D,i.extra.supply_date=D}),M("invRevChargeSel",D=>{i.reverse_charge=D,i.extra.reverse_charge=D}),M("invSellerStateSel",D=>{var G;i.seller_state=D;const x=nA(D,(((G=A.boot)==null?void 0:G.business)||{}).gstin||"");if(x){i.seller_state_code=x;const K=document.getElementById("invSellerCodeInp");K&&(K.value=x)}}),O("invSellerCodeInp",D=>{i.seller_state_code=D.trim()}),M("invPosSel",D=>{i.place_of_supply=D,i.place_of_supply_code=nA(D,i.customer_gstin||""),v()}),O("invChallanInp",D=>{i.challan_no=D,i.extra.challan_no=D}),O("invVehicleInp",D=>{i.vehicle_no=D.toUpperCase(),i.extra.vehicle_no=D.toUpperCase()}),M("invDueDateInp",D=>{i.due_date=D}),M("invPayStatusSel",D=>{i.payment_status=D}),document.getElementById("invEditBizRowBtn").onclick=()=>GA(A,()=>{var G;const D=((G=A.boot)==null?void 0:G.business)||{},x=SA(D);i.seller_state=D.state||i.seller_state,i.seller_state_code=D.state_code||nA(i.seller_state,D.gstin||""),i.bank_account_holder=x.bank_account_holder||i.bank_account_holder,i.bank_account_number=x.bank_account_number||i.bank_account_number,i.bank_ifsc=x.bank_ifsc||i.bank_ifsc,i.bank_name=x.bank_name||i.bank_name,i.bank_branch=x.bank_branch||i.bank_branch,v()}),O("invBillAddrInp",D=>{i.billing_address=D}),O("invCustGstinInp",D=>{i.customer_gstin=D.toUpperCase().trim();const x=nA("",i.customer_gstin);if(x){i.billing_state_code=x,i.place_of_supply_code=x;const G=document.getElementById("invBillStateCodeInp");G&&(G.value=x)}}),M("invBillStateSel",D=>{i.billing_state=D,i.place_of_supply=D;const x=nA(D,i.customer_gstin||"");x&&(i.billing_state_code=x,i.place_of_supply_code=x),v()}),O("invBillStateCodeInp",D=>{i.billing_state_code=D.trim(),i.place_of_supply_code=D.trim()}),M("invSameBillChk",(D,x)=>{var G;if(i.same_as_billing=x.checked,x.checked){const K=(((G=A.boot)==null?void 0:G.customers)||[]).find($=>String($.id)===String(i.customer_id));i.consignee_name=(K==null?void 0:K.name)||i.consignee_name,i.shipping_address=i.billing_address,i.consignee_gstin=i.customer_gstin,i.consignee_state=i.billing_state,i.consignee_state_code=i.billing_state_code}v()}),O("invConsNameInp",D=>{i.consignee_name=D}),O("invShipAddrInp",D=>{i.shipping_address=D}),O("invConsGstinInp",D=>{i.consignee_gstin=D.toUpperCase().trim();const x=nA("",i.consignee_gstin);if(x){i.consignee_state_code=x;const G=document.getElementById("invConsStateCodeInp");G&&(G.value=x)}}),M("invConsStateSel",D=>{i.consignee_state=D;const x=nA(D,i.consignee_gstin||"");if(x){i.consignee_state_code=x;const G=document.getElementById("invConsStateCodeInp");G&&(G.value=x)}}),O("invConsStateCodeInp",D=>{i.consignee_state_code=D.trim()}),document.getElementById("selectBuyerBtn").onclick=()=>XA(A,D=>{i.customer_id=D.id,E(D.id),v()},{mode:i.invoice_type==="PurchaseInvoice"?"seller":"buyer"}),document.getElementById("addItemOverlayBtn").onclick=()=>te(A,i.items,D=>{i.items=D,v()});const z=document.getElementById("invTaxIncChk");z&&(z.onchange=D=>{i.tax_inclusive=D.target.checked,v()}),document.querySelectorAll(".edit-line-btn").forEach(D=>{D.onclick=()=>C(Number(D.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(D=>{D.onclick=()=>{i.items.splice(Number(D.dataset.idx),1),v()}});const J=document.getElementById("recPaySheetBtn");J&&(J.onclick=()=>{const D=y().grand;Y({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${l(i.record_payment_amount||(D?D.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(x=>`<option ${i.record_payment_mode===x?"selected":""}>${x}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=x=>{x.preventDefault();const G=Number(x.target.amount.value||0);i.record_payment_amount=G>0?String(G):"",i.record_payment_mode=x.target.mode.value,G>=D&&D>0?i.payment_status="Paid":G>0&&(i.payment_status="Partial"),N(),v()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{o=!o,v()},o&&(document.getElementById("optTransportBtn").onclick=()=>{Y({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${l(i.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${l(i.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${l(i.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${i.extra.reverse_charge==="No"?"selected":""}>No</option><option ${i.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=D=>{D.preventDefault();const x=Object.fromEntries(new FormData(D.target).entries());i.extra={...i.extra,...x},i.challan_no=x.challan_no||"",i.vehicle_no=(x.vehicle_no||"").toUpperCase(),i.supply_date=x.supply_date||i.supply_date,i.reverse_charge=x.reverse_charge||"No",N(),v()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{Y({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=D=>{D.preventDefault(),i.extra.additional_fields.push({label:D.target.label.value,value:D.target.value.value}),N(),v()}}})},document.querySelectorAll(".rem-add-field").forEach(D=>{D.onclick=()=>{i.extra.additional_fields.splice(Number(D.dataset.i),1),v()}}),document.getElementById("optOtherBtn").onclick=()=>{Y({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${i.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${i.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${i.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${l(i.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=D=>{D.preventDefault(),i.cash_discount=Number(D.target.cash_discount.value||0),i.additional_charges=Number(D.target.additional_charges.value||0),i.round_off_auto=D.target.round_off.checked,i.notes=D.target.notes.value,N(),v()}}})},document.getElementById("optBankBtn").onclick=()=>{var G;const D=((G=A.boot)==null?void 0:G.business)||{},x=SA({...D,...i});Y({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Account Holder Name</label><input class="input" name="bank_account_holder" value="${l(x.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
            <div class="row-2">
              <div class="field"><label>Account Number</label><input class="input" name="bank_account_number" value="${l(x.bank_account_number)}" placeholder="922020039990790"></div>
              <div class="field"><label>IFSC Code</label><input class="input" name="bank_ifsc" value="${l(x.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Bank Name</label><input class="input" name="bank_name" value="${l(x.bank_name)}" placeholder="Axis Bank"></div>
              <div class="field"><label>Bank Branch Name</label><input class="input" name="bank_branch" value="${l(x.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
            </div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${l(D.upi_id||"")}" placeholder="business@upi"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async K=>{K.preventDefault();const $=Object.fromEntries(new FormData(K.target).entries()),j=($.bank_ifsc||"").trim().toUpperCase();if(j&&!Ke(j)){k("Invalid IFSC Code (format: e.g. UTIB0001888)");return}const q={bank_account_holder:($.bank_account_holder||"").trim(),bank_account_number:($.bank_account_number||"").trim(),bank_ifsc:j,bank_name:($.bank_name||"").trim(),bank_branch:($.bank_branch||"").trim(),upi_id:($.upi_id||"").trim()},L=$e(q);Object.assign(i,q),await R("/api/business",{method:"PUT",body:JSON.stringify({...D,...q,bank_details:L})}),await A.reloadBoot(),N(),k("Bank details saved"),v()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{Y({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${l(i.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=D=>{D.preventDefault(),i.terms_conditions=D.target.terms.value,N(),v()}}})},document.getElementById("optSigBtn").onclick=()=>{Y({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${i.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=D=>{i.include_signature=D.target.checked,v()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const D=y();Y({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${P(D.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${P(D.taxable)}</strong></div>
          ${D.interState?`<div class="list-row"><span>IGST</span><strong>${P(D.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${P(D.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${P(D.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${P(D.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${P(D.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>T()}function S(){var J,D;const b=((J=A.boot)==null?void 0:J.business)||{},Q=((D=A.boot)==null?void 0:D.customers)||[],h=y(),U=Q.find(x=>String(x.id)===String(i.customer_id)),F=Number((h.cgst+h.sgst+h.igst).toFixed(2)),O=x=>Number(x||0).toFixed(2),M=x=>Number(x||0)%1===0?String(Number(x||0)):Number(x||0).toFixed(2);e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${g?"Retail Invoice":a?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <button type="button" id="retGearBtn" style="font-size:20px;padding:4px 6px;color:#111827" aria-label="Invoice Settings">⚙</button>
          <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
            ${g?"Update":a?"Save":"Create"}
          </button>
        </div>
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

      <div style="background:#fff;padding-bottom:${g?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${l(b.name||"Flybirdmedia")}</div>
            ${b.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${l(b.address)}</div>`:""}
            ${b.state?`<div class="text-sm muted">${l(b.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${U?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${l(U.name)}</div>
                ${U.phone||U.email?`<div class="text-xs muted">${l(U.phone||U.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${i.items.map((x,G)=>{const K=Number(x.quantity||0)*Number(x.rate||0)*(1-Number(x.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${l(x.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${G}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${G}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${M(x.quantity)} x ${M(x.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${M(K)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${i.items.length>0||g?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${O(h.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${O(h.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${O(F)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${O(F)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${O(h.grand)}</span></div>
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

      ${g?`
        <div class="ret-bottom-bar5">
          <button type="button" class="ret-bar-item" id="retBarPreview"><span style="font-size:18px">📄</span><span>Preview</span></button>
          <button type="button" class="ret-bar-item" id="retBarSend"><span style="font-size:18px">✉️</span><span>Send</span></button>
          <button type="button" class="ret-bar-item" id="retBarShare"><span style="font-size:18px">🔗</span><span>Share</span></button>
          <button type="button" class="ret-bar-item" id="retBarDownload"><span style="font-size:18px">⬇️</span><span>Download</span></button>
          <button type="button" class="ret-bar-item" id="retBarPrint"><span style="font-size:18px">🖨</span><span>Print</span></button>
        </div>
      `:""}
    `,document.getElementById("invFormBackBtn").onclick=()=>A.back();const z=document.getElementById("retGearBtn");if(z&&(z.onclick=()=>{const x={number:i.number||"RET-1",invoice_date:i.invoice_date,invoice_type:"Retail",customer_name:(U==null?void 0:U.name)||"Cash Sale",billing_address:i.billing_address||(U==null?void 0:U.billing_address)||"",customer_gstin:i.customer_gstin||(U==null?void 0:U.gstin)||"",taxable_total:h.taxable,cgst_total:h.cgst,sgst_total:h.sgst,igst_total:h.igst,grand_total:h.grand,items:h.computedItems.map(G=>({...G,product_name:G.name}))};Se(A,x,i,()=>v())}),document.getElementById("retDateInp").onchange=x=>{i.invoice_date=x.target.value},document.getElementById("retPrefixInp").oninput=x=>{i.retail_prefix=x.target.value},document.getElementById("retNoInp").oninput=x=>{i.number=x.target.value},document.getElementById("retEditBizBtn").onclick=()=>GA(A,()=>v()),document.getElementById("retAddBuyerBtn").onclick=()=>Fi(A,x=>{i.customer_id=x.id,E(x.id),v()}),document.getElementById("retPickBuyerListBtn").onclick=()=>XA(A,x=>{i.customer_id=x.id,E(x.id),v()}),document.getElementById("retAddProdBtn").onclick=()=>te(A,i.items,x=>{i.items=x,v()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(x=>{x.onclick=()=>C(Number(x.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(x=>{x.onclick=()=>{i.items.splice(Number(x.dataset.idx),1),v()}}),document.getElementById("retOptF1").oninput=x=>{i.extra.opt_f1=x.target.value},document.getElementById("retOptV1").oninput=x=>{i.extra.opt_v1=x.target.value},document.getElementById("retOptF2").oninput=x=>{i.extra.opt_f2=x.target.value},document.getElementById("retOptV2").oninput=x=>{i.extra.opt_v2=x.target.value},document.getElementById("retTermsInp").oninput=x=>{i.terms_conditions=x.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>T(),g){const x=g,G=lA(x,b,"Retail Invoice"),K=DA("retail_invoice",x.number,x.customer_name||b.name),$=MA(x.customer_name||b.name,b.name);document.getElementById("retBarPreview").onclick=()=>be(x.id,A),document.getElementById("retBarSend").onclick=()=>gA({html:G,filename:K,title:`Retail Invoice ${x.number}`,text:$,phone:x.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>gA({html:G,filename:K,title:`Retail Invoice ${x.number}`,text:$,phone:x.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>gA({html:G,filename:K,title:`Retail Invoice ${x.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>wA(G,x.number)}}async function T(){var Q,h,U,F,O;if(c)return;if(!i.customer_id&&i.invoice_type==="Retail"){const M=((Q=A.boot)==null?void 0:Q.customers)||[],z=M.find(J=>/cash|walk[-\s]?in/i.test(J.name||""))||M[0];z&&(i.customer_id=z.id)}if(!i.customer_id){k("Select a Buyer first");return}if(!i.items.length){k("Add at least one item");return}c=!0;const b=document.getElementById("saveInvoiceBtn");b&&(b.disabled=!0,b.textContent="Saving...");try{const M=y(),z=[i.extra.opt_f1&&i.extra.opt_v1?`${i.extra.opt_f1}: ${i.extra.opt_v1}`:"",i.extra.opt_f2&&i.extra.opt_v2?`${i.extra.opt_f2}: ${i.extra.opt_v2}`:""].filter(Boolean),J=[i.notes,...z,...i.extra.additional_fields.map(j=>`${j.label}: ${j.value}`)].filter(Boolean).join(" | ");let D=i.number.trim();D&&i.retail_prefix.trim()&&!D.startsWith(i.retail_prefix.trim())&&(D=`${i.retail_prefix.trim()}${D}`);const x=(i.invoice_type==="PurchaseInvoice"?((h=A.boot)==null?void 0:h.suppliers)||[]:((U=A.boot)==null?void 0:U.customers)||[]).find(j=>String(j.id)===String(i.customer_id)),G={customer_id:Number(i.customer_id),number:D||void 0,invoice_date:i.invoice_date,due_date:i.due_date,supply_date:i.supply_date||i.invoice_date,reverse_charge:i.reverse_charge||"No",seller_state:i.seller_state,seller_state_code:i.seller_state_code,place_of_supply:i.place_of_supply,place_of_supply_code:i.place_of_supply_code||nA(i.place_of_supply,i.customer_gstin||""),challan_no:i.challan_no||"",vehicle_no:i.vehicle_no||"",invoice_type:i.invoice_type,billing_address:i.billing_address,billing_state:i.billing_state||i.place_of_supply,billing_state_code:i.billing_state_code||i.place_of_supply_code,customer_gstin:i.customer_gstin,same_as_billing:i.same_as_billing?1:0,consignee_name:i.same_as_billing?(x==null?void 0:x.name)||"":i.consignee_name,shipping_address:i.same_as_billing?i.billing_address:i.shipping_address,consignee_gstin:i.same_as_billing?i.customer_gstin:i.consignee_gstin,consignee_state:i.same_as_billing?i.billing_state||i.place_of_supply:i.consignee_state,consignee_state_code:i.same_as_billing?i.billing_state_code||i.place_of_supply_code:i.consignee_state_code,bank_account_holder:i.bank_account_holder||"",bank_account_number:i.bank_account_number||"",bank_ifsc:i.bank_ifsc||"",bank_name:i.bank_name||"",bank_branch:i.bank_branch||"",extra_details:{transporter:i.extra.transporter||"",po_number:i.extra.po_number||"",additional_fields:i.extra.additional_fields||[],opt_f1:i.extra.opt_f1||"",opt_v1:i.extra.opt_v1||"",opt_f2:i.extra.opt_f2||"",opt_v2:i.extra.opt_v2||""},cash_discount:Number(i.cash_discount||0),additional_charges:Number(i.additional_charges||0),round_off:Number(M.roundOff.toFixed(2)),terms_conditions:i.terms_conditions,notes:J,attachment_url:i.attachment_url||null,include_signature:i.include_signature?1:0,status:i.payment_status,client_request_id:B,record_payment_amount:i.record_payment_amount?Number(i.record_payment_amount):0,record_payment_mode:i.record_payment_mode,items:M.computedItems.map(j=>({product_id:Number(j.product_id),hsn_sac:j.hsn_sac,quantity:Number(j.quantity||1),unit:j.unit,rate:Number(j.effective_rate||0),discount_rate:Number(j.discount_rate||0),gst_rate:Number(j.gst_rate||0)}))};if(i.invoice_type==="PurchaseInvoice"){await R("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(i.customer_id),supplier_invoice_number:G.number||void 0,purchase_date:i.invoice_date,notes:J,attachment_url:i.attachment_url||null,items:M.computedItems.map(j=>({product_id:Number(j.product_id),quantity:Number(j.quantity||1),unit:j.unit,rate:Number(j.effective_rate||0),gst_rate:Number(j.gst_rate||0)}))})}),await A.reloadBoot(),k("Purchase Invoice saved & stock increased"),A.navigate("purchases");return}if(i.invoice_type==="DebitNote"||i.invoice_type==="CreditNote"||i.invoice_type==="DeliveryChallan"||i.invoice_type==="JobWork"){const j=i.invoice_type==="CreditNote",q=i.invoice_type==="DeliveryChallan",L=i.invoice_type==="JobWork",eA=L?"job-work":q?"delivery-challans":j?"credit-notes":"debit-notes",uA=L?i.sub_type||"Job Work":q?i.sub_type||"Delivery Challan":j?i.sub_type||"Credit Note":i.sub_type||"Debit Note",rA=L?"JW":q?"DC":j?"CN":"DN",Z=(((F=A.boot)==null?void 0:F.customers)||[]).find(aA=>String(aA.id)===String(i.customer_id)),yA={module_key:eA,doc_number:G.number||`${rA}-${Date.now().toString().slice(-4)}`,title:`${uA} - ${(Z==null?void 0:Z.name)||"Party"}`,party_name:(Z==null?void 0:Z.name)||"Party",record_date:i.invoice_date,amount:Number(M.grand.toFixed(2)),status:"Active",notes:J,data:{sub_type:uA,customer_id:Number(i.customer_id),customer_gstin:i.customer_gstin||(Z==null?void 0:Z.gstin)||"",customer_phone:(Z==null?void 0:Z.phone)||"",billing_address:i.billing_address,taxable_total:Number(M.taxable.toFixed(2)),cgst_total:Number(M.cgst.toFixed(2)),sgst_total:Number(M.sgst.toFixed(2)),igst_total:Number(M.igst.toFixed(2)),terms_conditions:i.terms_conditions,items:M.computedItems.map(aA=>({product_id:aA.product_id,product_name:aA.name,hsn_sac:aA.hsn_sac,quantity:aA.quantity,unit:aA.unit,rate:aA.rate,discount_rate:aA.discount_rate,gst_rate:aA.gst_rate,total:aA.total}))}};let EA;r?(EA=await R(`/api/module-records/${r}`,{method:"PUT",body:JSON.stringify(yA)}),EA={id:r,...yA,...EA},k(`${uA} updated`)):(EA={id:(await R("/api/module-records",{method:"POST",body:JSON.stringify(yA)})).id,...yA},k(`${uA} saved — opening PDF Draft`)),await At(EA,A,{moduleKey:eA,onDone:()=>A.navigate(`module-${eA}`)});return}const K=a||(g==null?void 0:g.id)||null;let $=K;if(K)await R(`/api/invoices/${K}`,{method:"PUT",body:JSON.stringify(G)}),k("Invoice updated");else{const j=await R("/api/invoices",{method:"POST",body:JSON.stringify(G)});$=j.id,j.number&&(i.number=j.number)}if(await A.reloadBoot(),i.invoice_type==="Retail"&&$)g=await R(`/api/invoices/${$}`),v(),Ri(g,((O=A.boot)==null?void 0:O.business)||{});else if($){k("Invoice saved — opening PDF Draft");const j=i.invoice_type==="Proforma"?"module-proforma":"invoices";await be($,A,{onDone:()=>A.navigate(j)})}else A.navigate(i.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(M){k(M.message)}finally{c=!1,b&&(b.disabled=!1,b.textContent=i.invoice_type==="Retail"?g?"Update":a?"Save":"Create":a?"Update Invoice":"Save Invoice")}}v()}function Se(e,A,n,s){var i;const a=((i=e.boot)==null?void 0:i.business)||{},r=A.invoice_type==="DebitNote",d=A.invoice_type==="CreditNote",B=A.invoice_type==="DeliveryChallan",c=A.invoice_type==="PurchaseInvoice",o=c?(n==null?void 0:n.sub_type)||"Purchase Invoice":B?(n==null?void 0:n.sub_type)||"Delivery Challan":d?(n==null?void 0:n.sub_type)||"Credit Note":r?"Debit Note":A.invoice_type==="Proforma"?"Proforma Invoice":A.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice";let g=se(o);const p={optional:!0,primary:!0,doc:!0,pdf:!0},m=document.createElement("div");m.className="ref-overlay-page";function w(E,y){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${E}" ${y?"checked":""}><span class="slider"></span></label>`}function u(){const E=Ve(),y=c?(n==null?void 0:n.sub_type)||"Purchase Invoice":B?(n==null?void 0:n.sub_type)||"Delivery Challan":d?(n==null?void 0:n.sub_type)||"Credit Note":r?"Debit Note":A.invoice_type==="Proforma"?"Proforma Invoice":A.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",C=(A.items||[]).length>0,v={...A,number:A.number||"INV-1",customer_name:C?A.customer_name:"Sample Buyer Enterprises",billing_address:C?A.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:C?A.customer_gstin:"37AABCU9603R1ZM",taxable_total:C?A.taxable_total:2375,cgst_total:C?A.cgst_total:213.75,sgst_total:C?A.sgst_total:213.75,grand_total:C?A.grand_total:2802.5,include_signature:E.show_signature?1:0,items:C?A.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},f=lA(v,a,y,g);m.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">${c?"Purchase Settings":B?"Delivery Challan Settings":d?"Credit Note Settings":r?"Debit Note Settings":"Invoice Settings"}</h2>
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
          <div id="isPreviewScaler" style="width:100%;overflow:hidden;background:#fff"></div>
        </div>

        <div style="background:#fff;border-radius:12px;padding:14px 12px;margin-bottom:12px">
          <div class="flex-between" style="margin-bottom:12px">
            <span style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:700;font-size:15px"><span>🎨</span><span>Customise</span></span>
            <strong style="font-size:16px;color:#1e293b">${c?"Purchase PDF":B?"Delivery Challan PDF":d?"Credit Note PDF":r?"Debit Note PDF":"Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${ve.map(I=>`
              <button type="button" class="is-tpl-card" data-tpl="${I.key}" style="text-align:center;background:#fff;border:2px solid ${g===I.key?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${I.hdrBg};padding:3px 4px;border-bottom:${I.boxBdr==="none"?"1.5px solid #1e3a8a":I.boxBdr}">${I.previewLbl}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${I.boxBdr==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${I.key==="Tally"||I.key==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${I.key==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${g===I.key?"#31398c":"#334155"}">${I.label}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${d?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(d?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([I,b,Q])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${I}</span>
                ${w(Q,E[Q])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${b}</div>
            </div>
          `).join("")}
        </div>

        <!-- Optional Details -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="optional" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Optional Details</span><span>${p.optional?"⌃":"⌄"}</span>
          </button>
          ${p.optional?`
            <div style="margin-top:10px">
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([I,b,Q])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${I}</span><span>${b}</span></span>
                  ${w(Q,E[Q])}
                </div>
              `).join("")}
              <button type="button" id="isAddFieldsBtn" style="margin-top:8px;display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
                <span style="font-size:18px">+</span><span>${c?"Add Fields to Purchase":"Add Fields to Invoice"}</span>
              </button>
            </div>
          `:""}
        </div>

        <!-- Primary Details -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="primary" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Primary Details</span><span>${p.primary?"⌃":"⌄"}</span>
          </button>
          ${p.primary?`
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
            <span>Document Settings</span><span>${p.doc?"⌃":"⌄"}</span>
          </button>
          ${p.doc?`
            <div style="margin-top:8px">
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([I,b])=>`
                <div class="list-row" style="padding:10px 0"><span>${I}</span>${w(b,E[b])}</div>
              `).join("")}
              <button type="button" class="list-row is-prim-row" data-act="prefix" style="padding:10px 0"><span>Prefix Management</span><span>›</span></button>
              <div class="list-row" style="padding:10px 0"><span>Notes</span>${w("doc_notes",E.doc_notes)}</div>
              <div class="list-row" style="padding:10px 0;border-bottom:none"><span>Receiver Signature</span>${w("receiver_signature",E.receiver_signature)}</div>
            </div>
          `:""}
        </div>

        <!-- PDF Settings -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="pdf" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>PDF Settings</span><span>${p.pdf?"⌃":"⌄"}</span>
          </button>
          ${p.pdf?`
            <div style="margin-top:8px">
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([I,b,Q])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${I}</span>
                    ${Q?`<button type="button" class="is-edit-pdf-txt" data-ek="${Q}" data-lbl="${I}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${w(b,E[b])}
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
      </div>`;const S=m.querySelector("#isPreviewScaler");S&&(m._cleanupPreview&&m._cleanupPreview(),m._cleanupPreview=TA(S,f,{showZoomToggle:!1,compact:!0})),m.querySelector("#isBackBtn").onclick=()=>{m._cleanupPreview&&m._cleanupPreview(),m.remove(),s&&s()},m.querySelector("#isHelpBtn").onclick=()=>ee(),m.querySelector("#isGetItBtn").onclick=()=>GA(e,()=>u()),m.querySelectorAll(".is-tpl-card").forEach(I=>{I.onclick=()=>{g=xe(o,I.dataset.tpl),k(`${g==="Classic"?"Classic (Reference)":g} template selected`),u()}}),m.querySelectorAll(".is-sec-toggle").forEach(I=>{I.onclick=()=>{p[I.dataset.sec]=!p[I.dataset.sec],u()}}),m.querySelectorAll(".is-cfg-chk").forEach(I=>{I.onchange=b=>{const Q=I.dataset.cfg,h=b.target.checked;Qt({[Q]:h}),Q==="doc_round_off"&&(n.round_off_auto=h),Q==="doc_tax_inclusive"&&(n.tax_inclusive=h),Q==="show_signature"&&(n.include_signature=h),u()}});const T=m.querySelector("#isAddFieldsBtn");T&&(T.onclick=()=>{const I=window.prompt("Custom Field Name (e.g. PO Number)");if(!I)return;const b=window.prompt(`Default value for ${I}:`)||"";n.extra.additional_fields.push({label:I.trim(),value:b.trim()}),k(`Added field ${I}`)}),m.querySelectorAll(".is-prim-row").forEach(I=>{I.onclick=()=>{const b=I.dataset.act;if(b==="company")return GA(e,()=>u());if(b==="party")return XA(e,()=>u());if(b==="items")return te(e,n.items,Q=>{n.items=Q,u()});k("Configured in Invoice Form")}}),m.querySelectorAll(".is-edit-pdf-txt").forEach(I=>{I.onclick=()=>{const b=I.dataset.ek,Q=E[b]||"",h=window.prompt(`Edit ${I.dataset.lbl}`,Q);h!==null&&(Qt({[b]:h.trim()}),u())}}),m.querySelector("#isRenameLabelsBtn").onclick=()=>k("Custom labels follow active template"),m.querySelector("#isResetDefaultBtn").onclick=()=>{ii(),g="Classic",localStorage.setItem("nb_invoice_template","Classic"),k("Invoice settings reset to default"),u()}}document.body.appendChild(m),u()}function GA(e,A){var g;const n={...((g=e.boot)==null?void 0:g.business)||{}},s=Mi(n.address||""),a=SA(n);let r=n.logo_url||"";const d=n.state||"Andhra Pradesh (New)",B=n.state_code||nA(d,n.gstin||"")||"37",c=document.createElement("div");c.className="ref-overlay-page";function o(){const p=OA(r);c.innerHTML=`
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:12px">
          <button type="button" id="bizOvCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Company &amp; Bank Settings</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="bizOvSaveBtn" style="border-radius:8px;padding:6px 18px">Save</button>
      </div>
      <div class="ref-overlay-body">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${p?`<img src="${l(p)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <div>
            <div style="font-size:15px;font-weight:600;color:#111827">Company Logo</div>
            <div class="text-xs muted">Shown on top-left of A4 Tax Invoice</div>
            ${p?'<button type="button" id="bzRemLogoBtn" class="text-xs" style="color:#dc2626;margin-top:4px;font-weight:600">Remove Logo</button>':""}
          </div>
        </div>

        <div class="ref-outline-field"><label>Company Name *</label><input id="bzName" value="${l(n.name||"")}" required></div>
        <div class="ref-outline-field"><label>GSTIN</label><input id="bzGstin" value="${l(n.gstin||"")}" placeholder="37EHFPK1342K1Z9" style="text-transform:uppercase"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${l(n.address||"")}" placeholder="SY.No:-20, Street, Mandal"></div>
        <div class="row-2">
          <div class="ref-outline-field"><label>City / District</label><input id="bzCity" value="${l(n.city||s.city||"")}" placeholder="Anakapalli"></div>
          <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${l(n.pincode||s.pincode||"")}" placeholder="531033" maxlength="6"></div>
        </div>
        <div class="row-2">
          <div class="ref-outline-field"><label>State</label>
            <select id="bzState">${CA.map(w=>`<option value="${l(w)}" ${w===d?"selected":""}>${l(w)}</option>`).join("")}</select>
          </div>
          <div class="ref-outline-field"><label>State Code</label><input id="bzStateCode" value="${l(B)}" placeholder="37" maxlength="4"></div>
        </div>
        <div class="row-2">
          <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${l(n.phone||"")}" placeholder="9876543210"></div>
          <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${l(n.pan||"")}" style="text-transform:uppercase"></div>
        </div>
        <div class="ref-outline-field"><label>Email Address</label><input id="bzEmail" type="email" value="${l(n.email||"")}" placeholder="company@example.com"></div>

        <div style="border-top:1px solid #eef0f3;padding-top:14px;display:grid;gap:12px">
          <div style="font-size:15px;font-weight:700;color:#111827">Bank Details (For Invoice Footer)</div>
          <div class="ref-outline-field"><label>Account Holder Name</label><input id="bzBankHolder" value="${l(a.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
          <div class="row-2">
            <div class="ref-outline-field"><label>Account Number</label><input id="bzBankAcc" value="${l(a.bank_account_number)}" placeholder="922020039990790"></div>
            <div class="ref-outline-field"><label>IFSC Code</label><input id="bzBankIfsc" value="${l(a.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
          </div>
          <div class="row-2">
            <div class="ref-outline-field"><label>Bank Name</label><input id="bzBankName" value="${l(a.bank_name)}" placeholder="Axis Bank"></div>
            <div class="ref-outline-field"><label>Bank Branch Name</label><input id="bzBankBranch" value="${l(a.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
          </div>
          <div class="ref-outline-field"><label>UPI ID</label><input id="bzUpiId" value="${l(n.upi_id||"")}" placeholder="business@upi"></div>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>c.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const w=await HA();if(!w)return;r=(await R("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:w.dataBase64,folder:"logos",filename:w.filename})})).url,k("Logo uploaded"),o()};const m=document.getElementById("bzRemLogoBtn");m&&(m.onclick=()=>{r="",o()}),document.getElementById("bzState").onchange=w=>{const u=nA(w.target.value,document.getElementById("bzGstin").value);u&&(document.getElementById("bzStateCode").value=u)},document.getElementById("bzGstin").oninput=w=>{const u=nA("",w.target.value);u&&(document.getElementById("bzStateCode").value=u)},document.getElementById("bizOvSaveBtn").onclick=async()=>{const w={bank_account_holder:document.getElementById("bzBankHolder").value.trim(),bank_account_number:document.getElementById("bzBankAcc").value.trim(),bank_ifsc:document.getElementById("bzBankIfsc").value.trim().toUpperCase(),bank_name:document.getElementById("bzBankName").value.trim(),bank_branch:document.getElementById("bzBankBranch").value.trim()},u={...n,name:document.getElementById("bzName").value.trim(),gstin:document.getElementById("bzGstin").value.trim().toUpperCase(),phone:document.getElementById("bzPhone").value.trim(),address:document.getElementById("bzAddr").value.trim(),city:document.getElementById("bzCity").value.trim(),state:document.getElementById("bzState").value,state_code:document.getElementById("bzStateCode").value.trim()||nA(document.getElementById("bzState").value,document.getElementById("bzGstin").value),pincode:document.getElementById("bzPin").value.trim(),pan:document.getElementById("bzPan").value.trim().toUpperCase(),email:document.getElementById("bzEmail").value.trim(),logo_url:r,...w,upi_id:document.getElementById("bzUpiId").value.trim(),bank_details:$e(w)},i=_t(u);if(i.length){k(i[0]);return}await R("/api/business",{method:"PUT",body:JSON.stringify(u)}),await e.reloadBoot(),c.remove(),k("Company & bank settings saved"),A&&A()}}document.body.appendChild(c),o()}function XA(e,A,n={}){const s=n.mode==="seller";let a="",r=!1,d="all",B=[];try{B=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{B=[]}const c=document.createElement("div");c.className="ref-overlay-page";function o(){var m,w;const g=s?((m=e.boot)==null?void 0:m.suppliers)||[]:((w=e.boot)==null?void 0:w.customers)||[],p=g.filter(u=>{if(r&&!B.includes(u.id)||d==="gst"&&!u.gstin||d==="unreg"&&u.gstin)return!1;if(a.trim()){const i=a.toLowerCase();return((u.name||"")+" "+(u.gstin||"")+" "+(u.phone||"")).toLowerCase().includes(i)}return!0});c.innerHTML=`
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
          <input id="plSearchInp" value="${l(a)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${r?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${d==="gst"?"GST Only":d==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${p.length?p.map(u=>{const i=B.includes(u.id),E=[u.billing_address,u.city,u.state,u.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${u.id}">
            <div class="ref-party-card-head">
              <span>${l(u.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${u.id}" style="font-size:16px">${i?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${E?l(E):"<span>⭐ No address available</span>"}
              ${u.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${l(u.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>c.remove(),document.getElementById("plSearchInp").oninput=u=>{a=u.target.value,o()},document.getElementById("plFavBtn").onclick=()=>{r=!r,o()},document.getElementById("plViewBtn").onclick=()=>{d=d==="all"?"gst":d==="gst"?"unreg":"all",o()},document.getElementById("plImportBtn").onclick=()=>fe(e,()=>o(),{mode:n.mode}),document.getElementById("plNewBtn").onclick=()=>fe(e,u=>{var y,C;const E=(s?((y=e.boot)==null?void 0:y.suppliers)||[]:((C=e.boot)==null?void 0:C.customers)||[]).find(v=>String(v.id)===String(u));E?(c.remove(),A(E)):o()},{mode:n.mode}),c.querySelectorAll(".pl-star-btn").forEach(u=>{u.onclick=i=>{i.stopPropagation();const E=Number(u.dataset.cid);B=B.includes(E)?B.filter(y=>y!==E):[...B,E],localStorage.setItem("nb_fav_parties",JSON.stringify(B)),o()}}),c.querySelectorAll(".ref-party-card").forEach(u=>{u.onclick=()=>{const i=g.find(E=>String(E.id)===u.dataset.cid);c.remove(),i&&A&&A(i)}})}document.body.appendChild(c),o()}function Fi(e,A){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var c,o,g;const s=document.getElementById("rabName").value.trim();if(!s)return k("Enter Buyer Name");const a=document.getElementById("rabEmail").value.trim(),r=document.getElementById("rabPhone").value.trim(),d=await R("/api/customers",{method:"POST",body:JSON.stringify({name:s,email:a,phone:r,state:((o=(c=e.boot)==null?void 0:c.business)==null?void 0:o.state)||"Andhra Pradesh"})});await e.reloadBoot(),n.remove(),k("Buyer added");const B=(((g=e.boot)==null?void 0:g.customers)||[]).find(p=>String(p.id)===String(d.id))||{id:d.id,name:s,email:a,phone:r};A&&A(B)}}function Ri(e,A={}){Y({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>N(),document.getElementById("waOpenShareNowBtn").onclick=()=>{N();const n=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",s=e.invoice_type==="Retail"?"retail_invoice":"invoice",a=lA(e,A,n);gA({html:a,filename:DA(s,e.number,e.customer_name||A.name),title:`${n} ${e.number}`,text:MA(e.customer_name||A.name,A.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function te(e,A,n,s={}){const a=s.defaultGstZero?0:null;let r="",d=!1,B=[];try{B=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{B=[]}const c=A.map(p=>({...p})),o=document.createElement("div");o.className="ref-overlay-page";function g(){var u;const p=((u=e.boot)==null?void 0:u.products)||[],m=p.filter(i=>d&&!B.includes(i.id)?!1:r.trim()?((i.name||"")+" "+(i.hsn_sac||"")).toLowerCase().includes(r.toLowerCase()):!0),w=c.reduce((i,E)=>i+Number(E.quantity||0)*Number(E.rate||0)*(1+Number(E.gst_rate||0)/100),0);o.innerHTML=`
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
          <input id="prlSearchInp" value="${l(r)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${d?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${m.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${m.length?m.map(i=>{const E=c.find(y=>String(y.product_id)===String(i.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${l(i.name)}</div>
                <div class="text-xs muted">Rate: ${P(i.sale_price||0)} · GST ${Number(i.gst_rate??18)}% · Stock ${Number(i.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${E?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${i.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${E.quantity}</strong>
                    <button type="button" class="prl-inc fw-700" data-pid="${i.id}" style="padding:2px 6px">+</button>
                  </div>
                `:`<button type="button" class="ref-add-btn prl-add-btn" data-pid="${i.id}">ADD</button>`}
                <button type="button" class="prl-more-btn" data-pid="${i.id}" style="font-size:18px;padding:4px;color:#475569">⋮</button>
              </div>
            </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No products found. Tap + Create New above.</div>'}
        </div>
      </div>
      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="prlDoneBtn" style="width:100%;font-size:15px;border-radius:10px">
          Done (${c.length} ${c.length===1?"Item":"Items"} · ${P(w)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>o.remove(),document.getElementById("prlDoneBtn").onclick=()=>{o.remove(),n(c)},document.getElementById("prlSearchInp").oninput=i=>{r=i.target.value,g()},document.getElementById("prlFavBtn").onclick=()=>{d=!d,g()},document.getElementById("prlImportBtn").onclick=()=>Le(e,()=>g()),document.getElementById("prlNewBtn").onclick=()=>Le(e,i=>{c.push({product_id:i.id,name:i.name,hsn_sac:i.hsn_sac||"",quantity:1,unit:i.primary_unit||"PCS",rate:Number(i.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number(i.gst_rate??18)}),g()}),o.querySelectorAll(".prl-add-btn").forEach(i=>{i.onclick=()=>{const E=p.find(y=>String(y.id)===i.dataset.pid);E&&(c.push({product_id:E.id,name:E.name,hsn_sac:E.hsn_sac||"",quantity:1,unit:E.primary_unit||"PCS",rate:Number(E.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number(E.gst_rate??18)}),g())}}),o.querySelectorAll(".prl-inc").forEach(i=>{i.onclick=()=>{const E=c.find(y=>String(y.product_id)===i.dataset.pid);E&&(E.quantity=Number(E.quantity||0)+1,g())}}),o.querySelectorAll(".prl-dec").forEach(i=>{i.onclick=()=>{const E=c.findIndex(y=>String(y.product_id)===i.dataset.pid);E!==-1&&(c[E].quantity>1?c[E].quantity-=1:c.splice(E,1),g())}}),o.querySelectorAll(".prl-more-btn").forEach(i=>{i.onclick=()=>{const E=Number(i.dataset.pid);B=B.includes(E)?B.filter(y=>y!==E):[...B,E],localStorage.setItem("nb_fav_products",JSON.stringify(B)),k(B.includes(E)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(o),g()}function fe(e,A,n={}){const s=n.mode==="seller";Y({title:s?"Add New Seller":"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>${s?"Seller / Business Name":"Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${CA.map(a=>{var r,d;return`<option ${a===(((d=(r=e.boot)==null?void 0:r.business)==null?void 0:d.state)||"Andhra Pradesh")?"selected":""}>${l(a)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${s?"address":"billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${s?"Save Seller":"Save Customer"}</button>
      </form>`,onOpen:()=>{const a=document.getElementById("qcForm");a.onsubmit=async r=>{r.preventDefault();const B=await R(s?"/api/suppliers":"/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(a).entries()))});await e.reloadBoot(),N(),k(s?"Seller added":"Customer added"),A&&A(B.id)}}})}function Le(e,A){Y({title:"Add Product",html:`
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
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${ne.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${he.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm"),s=document.getElementById("qpCodeLbl"),a=n.querySelector('input[name="hsn_sac"]');n.querySelectorAll('input[name="item_kind"]').forEach(r=>{r.onchange=()=>{if(r.checked){const d=r.value==="Service";s&&(s.textContent=d?"SAC":"HSN"),a&&(a.placeholder=d?"SAC code":"HSN code")}}}),n.onsubmit=async r=>{r.preventDefault();const d=Object.fromEntries(new FormData(n).entries());delete d.item_kind;const B=await R("/api/products",{method:"POST",body:JSON.stringify(d)});await e.reloadBoot(),N(),k("Product added"),A&&A({id:B.id,...d})}}})}function Si(e=[]){const A=e.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((A.length?Math.max(...A):0)+1)}async function Ti(e,A,n={}){var w,u;const s=((w=A.boot)==null?void 0:w.business)||{},a=n.editId||null;let r=null;if(a)try{r=await R(`/api/quotations/${a}`)}catch(i){k(i.message||"Could not load quotation")}let d=!0,B=!1;const o={prefix:"",number:(r==null?void 0:r.number)||Si(((u=A.boot)==null?void 0:u.quotations)||[]),quotation_date:(r==null?void 0:r.quotation_date)||X(),valid_until:(r==null?void 0:r.valid_until)||"",status:(r==null?void 0:r.status)||"Pending",customer_id:(r==null?void 0:r.customer_id)||"",place_of_supply:(r==null?void 0:r.customer_state)||s.state||"",notes:(r==null?void 0:r.notes)||"",terms_conditions:(r==null?void 0:r.terms_conditions)||s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(s.bank_name||s.upi_id),additional_fields:[],items:((r==null?void 0:r.items)||[]).map(i=>({product_id:i.product_id,name:i.product_name||i.name||"Item",hsn_sac:i.hsn_sac||"",quantity:Number(i.quantity||1),unit:i.unit||"PCS",rate:Number(i.rate||0),discount_rate:Number(i.discount_rate||0),gst_rate:Number(i.gst_rate??18)}))};function g(){var T,I;const i=(((T=A.boot)==null?void 0:T.customers)||[]).find(b=>String(b.id)===String(o.customer_id)),E=((I=A.boot)==null?void 0:I.business)||s,y=o.place_of_supply&&E.state&&o.place_of_supply!==E.state;let C=0,v=0;const f=o.items.map(b=>{const Q=Number(b.quantity||0),h=Number(b.rate||0),U=Number(b.discount_rate||0),F=Math.max(0,Q*h*(1-U/100)),O=F*(Number(b.gst_rate||0)/100);return C+=F,v+=O,{...b,taxable:C,gst:O,total:F+O,isInter:y}}),S=C+v;return{taxable:C,gstTotal:v,grand:S,computedItems:f,cust:i}}function p(){const{cust:i,taxable:E,gstTotal:y,grand:C}=g();return{number:o.number||"1",quotation_date:o.quotation_date,valid_until:o.valid_until,status:o.status,customer_name:(i==null?void 0:i.name)||"Sample Buyer",billing_address:(i==null?void 0:i.billing_address)||"",customer_gstin:(i==null?void 0:i.gstin)||"",customer_phone:(i==null?void 0:i.phone)||"",customer_state:o.place_of_supply||(i==null?void 0:i.state)||"",taxable_total:E,cgst_total:y/2,sgst_total:y/2,igst_total:0,grand_total:C,notes:o.notes,terms_conditions:o.terms_conditions,include_signature:o.include_signature?1:0,items:o.items.map(v=>({product_name:v.name,hsn_sac:v.hsn_sac,quantity:v.quantity,unit:v.unit,rate:v.rate,discount_rate:v.discount_rate,gst_rate:v.gst_rate,total:Number(v.quantity||0)*Number(v.rate||0)*(1-Number(v.discount_rate||0)/100)*(1+Number(v.gst_rate||0)/100)}))}}function m(){var v;const i=((v=A.boot)==null?void 0:v.business)||s,{grand:E,cust:y}=g();e.innerHTML=`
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
                <span>📅</span><span>${V(o.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${l(i.name||"Nest Books Business")}</div>
              ${i.gstin?`<div class="text-xs muted">GSTIN: ${l(i.gstin)} · ${l(i.state||"")}</div>`:""}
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
            ${y?'<button type="button" class="section-link" id="qClearBuyerBtn">Clear</button>':""}
          </div>
          ${y?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${l(y.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${y.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${l(y.gstin)}</div>`:""}
              ${y.billing_address?`<div class="text-xs muted" style="margin-top:2px">${l(y.billing_address)}</div>`:""}
              ${y.phone?`<div class="text-xs muted" style="margin-top:2px">${l(y.phone)}</div>`:""}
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
          ${o.items.map((f,S)=>{const T=Number(f.quantity||0)*Number(f.rate||0)*(1-Number(f.discount_rate||0)/100)*(1+Number(f.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${S}" style="font-size:14px;color:#111827;cursor:pointer">${l(f.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${P(T)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${f.quantity} ${l(f.unit)} × ${P(f.rate)} · GST ${f.gst_rate}%${f.discount_rate?` · Disc ${f.discount_rate}%`:""}</span>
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
            <span>${d?"⌃":"⌄"}</span>
          </button>

          ${d?`
            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>🧾</span><span style="font-size:15px">Additional Fields</span></div>
              ${o.additional_fields.map((f,S)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${l(f.label)}:</strong> ${l(f.value)}</span>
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
                ${o.show_bank_details&&(i.bank_name||i.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${l(i.bank_name||"")}${i.upi_id?` · UPI: ${l(i.upi_id)}`:""}</div>`:""}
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
                <div class="text-xs muted" style="margin-top:2px">${o.include_signature?i.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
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
          <strong style="color:#15803d;font-size:16px">↙ ${P(E)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${a?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>A.back(),document.getElementById("qSettingsGearBtn").onclick=()=>Ui(A,p(),()=>m()),document.getElementById("qMetaRowBtn").onclick=()=>Y({title:"Voucher Details",html:`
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
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=f=>{f.preventDefault(),o.prefix=document.getElementById("qmPrefix").value,o.number=document.getElementById("qmNum").value.trim()||o.number,o.quotation_date=document.getElementById("qmDate").value||o.quotation_date,o.valid_until=document.getElementById("qmValid").value||"",N(),m()}}}),document.getElementById("qBizRowBtn").onclick=()=>GA(A,()=>m()),document.getElementById("qSelectBuyerBtn").onclick=()=>XA(A,f=>{o.customer_id=f.id,o.place_of_supply=f.state||o.place_of_supply,m()});const C=document.getElementById("qClearBuyerBtn");C&&(C.onclick=()=>{o.customer_id="",m()}),document.getElementById("qAddItemBtn").onclick=()=>te(A,o.items,f=>{o.items=f,m()}),e.querySelectorAll(".q-rem-item").forEach(f=>{f.onclick=()=>{o.items.splice(Number(f.dataset.idx),1),m()}}),e.querySelectorAll(".q-edit-item").forEach(f=>{f.onclick=()=>{const S=Number(f.dataset.idx),T=o.items[S];Y({title:`Edit ${T.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${T.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${T.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${T.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${ne.map(I=>`<option value="${I}" ${Number(T.gst_rate)===I?"selected":""}>${I}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=I=>{I.preventDefault(),T.quantity=Number(document.getElementById("qiQty").value||1),T.rate=Number(document.getElementById("qiRate").value||0),T.discount_rate=Number(document.getElementById("qiDisc").value||0),T.gst_rate=Number(document.getElementById("qiGst").value||0),N(),m()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{d=!d,m()},d&&(document.getElementById("qAddFieldBtn").onclick=()=>Y({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=f=>{f.preventDefault(),o.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),N(),m()}}}),e.querySelectorAll(".q-del-af").forEach(f=>{f.onclick=()=>{o.additional_fields.splice(Number(f.dataset.idx),1),m()}}),document.getElementById("qEditNotesBtn").onclick=()=>Y({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${l(o.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=f=>{f.preventDefault(),o.notes=document.getElementById("qNoteText").value.trim(),N(),m()}}}),document.getElementById("qBankBtn").onclick=()=>Y({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${l(i.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${l(i.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${l(i.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${l(i.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async f=>{f.preventDefault(),await R("/api/business",{method:"PUT",body:JSON.stringify({...i,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),o.show_bank_details=!0,await A.reloadBoot(),N(),k("Bank details saved"),m()}}}),document.getElementById("qTermsInp").oninput=f=>{o.terms_conditions=f.target.value},document.getElementById("qSignBtn").onclick=()=>Y({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${o.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=f=>{o.include_signature=f.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const f=await HA();if(!f)return;const S=await R("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:f.dataBase64,folder:"signatures",filename:f.filename})});await R("/api/business",{method:"PUT",body:JSON.stringify({...i,signature_url:S.url})}),await A.reloadBoot(),k("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{N(),m()}}}),document.getElementById("qContactBtn").onclick=()=>Y({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${l(o.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${l(o.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=f=>{f.preventDefault(),o.contact_person=document.getElementById("qCpName").value.trim(),o.contact_phone=document.getElementById("qCpPhone").value.trim(),N(),m()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(B)return;if(!o.customer_id)return k("Select a Buyer first");if(!o.items.length)return k("Add at least one item");B=!0;const f=document.getElementById("saveQuotationBtn");f&&(f.disabled=!0,f.textContent="Saving...");try{const S=[o.notes,o.contact_person?`Contact: ${o.contact_person}${o.contact_phone?` (${o.contact_phone})`:""}`:"",...o.additional_fields.map(Q=>`${Q.label}: ${Q.value}`)].filter(Boolean).join(" | ");let T=o.number.trim();T&&o.prefix&&!T.startsWith(o.prefix)&&(T=`${o.prefix}${T}`);const I={customer_id:Number(o.customer_id),number:T||void 0,quotation_date:o.quotation_date,valid_until:o.valid_until||YA(o.quotation_date,15),place_of_supply:o.place_of_supply,status:o.status||"Pending",notes:S,terms_conditions:o.terms_conditions,items:o.items.map(Q=>({product_id:Number(Q.product_id),quantity:Number(Q.quantity||1),unit:Q.unit||"PCS",rate:Number(Q.rate||0),discount_rate:Number(Q.discount_rate||0),gst_rate:Number(Q.gst_rate??18)}))};let b=a;a?(await R(`/api/quotations/${a}`,{method:"PUT",body:JSON.stringify(I)}),k("Quotation updated")):(b=(await R("/api/quotations",{method:"POST",body:JSON.stringify(I)})).id,k("Quotation saved — opening PDF Draft")),await A.reloadBoot(),await bi(b,A,{onDone:()=>A.navigate("quotations")})}catch(S){k(S.message||"Could not save quotation")}finally{B=!1,f&&(f.disabled=!1,f.textContent=a?"Update Quotation":"Save Quotation")}}}m()}function Ui(e,A,n){var B;const s=((B=e.boot)==null?void 0:B.business)||{};let a=se("Quotation");const r=document.createElement("div");r.className="ref-overlay-page";function d(){const c=lA(A,s,"Quotation",a);r.innerHTML=`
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
          <div id="qsPreviewScaler" style="width:100%;overflow:hidden;background:#fff"></div>
        </div>

        <div class="flex-between" style="margin-bottom:12px">
          <button type="button" id="qsCustomiseBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:700;font-size:15px">
            <span>🎨</span><span>Customise</span>
          </button>
          <strong style="font-size:16px;color:#1e293b">Quotation PDF</strong>
        </div>

        <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:8px">
          ${ve.map(g=>`
            <button type="button" class="qs-tpl-card" data-tpl="${g.key}" style="text-align:center;background:#fff;border:2px solid ${a===g.key?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px;flex-shrink:0">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${a===g.key?"#31398c":"#334155"}">${g.label}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const o=r.querySelector("#qsPreviewScaler");o&&(r._cleanupPreview&&r._cleanupPreview(),r._cleanupPreview=TA(o,c,{showZoomToggle:!1,compact:!0})),r.querySelector("#qsBackBtn").onclick=()=>{r._cleanupPreview&&r._cleanupPreview(),r.remove(),n&&n()},r.querySelector("#qsHelpBtn").onclick=()=>{r.remove(),e.navigate("help-center")},r.querySelector("#qsGetItBtn").onclick=()=>GA(e,()=>d()),r.querySelector("#qsCustomiseBtn").onclick=()=>GA(e,()=>d()),r.querySelectorAll(".qs-tpl-card").forEach(g=>{g.onclick=()=>{a=xe("Quotation",g.dataset.tpl),k(`${a} Quotation template selected`),d()}})}document.body.appendChild(r),d()}function Kt(e={}){let A=[];try{A=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{A=[]}return!A.length&&(e.bank_name||e.bank_details||e.upi_id)&&A.push({id:"default_biz",bank_name:e.bank_name||"Primary Business Account",account_holder:e.name||"",account_no:e.bank_account||"",ifsc:e.ifsc||"",upi_id:e.upi_id||"",branch:""}),A}function Pi(e,A){const n=Kt(A).filter(s=>s.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...e}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function Ni(e,A){var a;const n=((a=e.boot)==null?void 0:a.business)||{},s=document.createElement("div");s.className="ref-overlay-page",s.innerHTML=`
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
    </div>`,document.body.appendChild(s),s.querySelector("#abBackBtn").onclick=()=>s.remove(),s.querySelector("#abSaveBtn").onclick=async()=>{const r=s.querySelector("#abBankName").value.trim();if(!r)return k("Bank name is required");const d={ifsc:s.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:r,account_holder:s.querySelector("#abHolder").value.trim(),account_no:s.querySelector("#abAccNo").value.trim(),upi_id:s.querySelector("#abUpi").value.trim(),branch:s.querySelector("#abBranch").value.trim()};Pi(d,n);try{const B=`Bank: ${d.bank_name}${d.account_no?` | A/C: ${d.account_no}`:""}${d.ifsc?` | IFSC: ${d.ifsc}`:""}`;await R("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:B,upi_id:d.upi_id||n.upi_id||""})}),await e.reloadBoot()}catch{}s.remove(),k("Bank account saved"),A&&A(d)}}async function vt(e,A,n={}){var w;const s=n.partyType||"customer",a=s==="supplier",r=((w=A.boot)==null?void 0:w.business)||{};let d=[],B=[];try{const[u,i]=await Promise.all([R(`/api/payments?party_type=${s}`),R(a?"/api/purchases":"/api/invoices")]);d=u||[],B=i||[]}catch{}const o={prefix:"",number:String((d.length||0)+1),payment_date:X(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let g=!1;function p(u){return u?B.filter(i=>String(a?i.supplier_id:i.customer_id)===String(u)&&i.status!=="Cancelled").reduce((i,E)=>i+Math.max(0,Number(E.grand_total||0)-Number(E.paid_amount||0)),0):0}function m(){var U,F,O;const u=((U=A.boot)==null?void 0:U.business)||r,E=(a?((F=A.boot)==null?void 0:F.suppliers)||[]:((O=A.boot)==null?void 0:O.customers)||[]).find(M=>String(M.id)===String(o.customer_id)),y=p(o.customer_id),C=Math.max(0,Number(o.amount||0)),v=Math.max(0,C-y),f=y-C,S=Kt(u),T=`${o.prefix||""}${o.number||"1"}`,I=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];e.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>${a?"Create Payment Made":"Create Receipt"}</h1>
        </div>
        ${E&&C>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${l(T)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${V(o.payment_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Buyer Details -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>👤</span><span>${a?"Seller Details":"Buyer Details"}</span>
            </div>
            ${E?'<button type="button" class="btn-pill-indigo" id="recPickBuyerBtn">🔄 Change</button>':""}
          </div>
          ${E?`
            <div style="margin-top:4px">
              <div class="fw-700" style="font-size:16px;color:#111827">${l(E.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${P(y)}</strong>
              </div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="recPickBuyerBtn" style="width:100%">+ &nbsp; ${a?"Add Seller":"Select Buyer"}</button>
          `}
        </div>

        <!-- Amount Collected & Mode -->
        <div class="ref-block">
          <div style="position:relative">
            <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700;color:#111827">₹</span>
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${l(o.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${I.map(([M,z])=>{const J=o.mode===M;return`
                <button type="button" class="rec-mode-pill" data-mode="${M}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${J?"#31398c":"#cbd5e1"};background:${J?"#eef2ff":"#fff"};color:#111827;font-weight:${J?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${z}</span><span>${M}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${S.map(M=>{const z=`${M.bank_name}${M.account_no?` (${M.account_no.slice(-4)})`:""}`;return`<option value="${l(z)}" ${o.account===z?"selected":""}>${l(z)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${C>0?`
            ${v>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${P(v)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${P(C)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${o.notes?`📝 ${l(o.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${E||C>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${f<0?"#dc2626":"#15803d"}">${f<0?"↗":"↙"} ${P(Math.abs(f))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${a?"Save Payment Made":"Save Receipt"}
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>A.back(),document.getElementById("recPickBuyerBtn").onclick=()=>XA(A,M=>{o.customer_id=M.id,m()},{mode:a?"seller":"buyer"}),document.getElementById("recMetaBtn").onclick=()=>Y({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">${a?"Payment Number":"Receipt Number"}</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${o.prefix?"":"selected"}>${a?"Ex: PM":"Ex: REC"}</option>
              <option value="${a?"PM-":"REC-"}" ${o.prefix===(a?"PM-":"REC-")?"selected":""}>${a?"PM-":"REC-"}</option>
              <option value="${a?"PV-":"PR-"}" ${o.prefix===(a?"PV-":"PR-")?"selected":""}>${a?"PV-":"PR-"}</option>
            </select>
            <input class="input" id="rmNum" value="${l(o.number)}" required>
          </div>
          <div class="field">
            <label>${a?"Payment Date":"Receipt Date"}</label>
            <input class="input" type="date" id="rmDate" value="${l(o.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=M=>{M.preventDefault(),o.prefix=document.getElementById("rmPrefix").value,o.number=document.getElementById("rmNum").value.trim()||o.number,o.payment_date=document.getElementById("rmDate").value||o.payment_date,N(),m()}}}),document.getElementById("recAmountInp").oninput=M=>{o.amount=M.target.value},document.getElementById("recAmountInp").onblur=()=>m(),e.querySelectorAll(".rec-mode-pill").forEach(M=>{M.onclick=()=>{o.mode=M.dataset.mode,m()}}),document.getElementById("recAccountSel").onchange=M=>{if(M.target.value==="__ADD_NEW__"){M.target.value=o.account,Ni(A,z=>{o.account=`${z.bank_name}${z.account_no?` (${z.account_no.slice(-4)})`:""}`,m()});return}o.account=M.target.value},document.getElementById("recAddNotesBtn").onclick=()=>Y({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${l(o.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=M=>{M.preventDefault(),o.notes=document.getElementById("recNoteInp").value.trim(),N(),m()}}});const b=async()=>{var z;if(g)return;if(!o.customer_id)return k(a?"Select a Seller first":"Select a Buyer first");const M=Number(((z=document.getElementById("recAmountInp"))==null?void 0:z.value)||o.amount||0);if(!(M>0))return k("Enter Amount");g=!0;try{const J=B.find(x=>String(a?x.supplier_id:x.customer_id)===String(o.customer_id)&&Number(x.grand_total||0)-Number(x.paid_amount||0)>0),D={party_type:s,party_id:Number(o.customer_id),amount:M,payment_date:o.payment_date,mode:o.mode,reference:`${o.prefix||""}${o.number||"1"}`,notes:[o.notes,o.account?`Account: ${o.account}`:""].filter(Boolean).join(" | "),document_id:J?Number(J.id):void 0};await R("/api/payments",{method:"POST",body:JSON.stringify(D)}),await A.reloadBoot(),k(a?"Payment Made saved":"Payment Receipt saved"),A.navigate(a?"payments-made":"payment-receipts")}catch(J){k(J.message||"Could not save receipt")}finally{g=!1}},Q=document.getElementById("recTopSaveBtn");Q&&(Q.onclick=b);const h=document.getElementById("recSaveBtn");h&&(h.onclick=b)}m()}const Oi=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];function Yi(e){var s;(s=document.getElementById("purCreatePickerBd"))==null||s.remove();const A=Math.max(0,Number(localStorage.getItem("nb_ai_scans_left")??10)),n=document.createElement("div");n.id="purCreatePickerBd",n.className="sheet-backdrop center",n.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px",n.innerHTML=`
    <div style="background:#fff;border-radius:16px;width:90%;max-width:340px;padding:24px 18px;box-shadow:0 20px 44px rgba(15,23,42,0.28);display:grid;grid-template-columns:1fr 1fr;gap:14px;text-align:center">
      <button type="button" id="purPickNewBtn" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:10px 6px;border-radius:12px">
        <div style="width:74px;height:74px;border-radius:50%;background:#fde68a;display:flex;align-items:center;justify-content:center;font-size:28px;color:#854d0e">📄</div>
        <span style="font-size:15px;font-weight:500;color:#111827">Create New</span>
      </button>
      <button type="button" id="purPickScanBtn" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 6px;border-radius:12px">
        <div style="width:74px;height:74px;border-radius:16px;background:#fef9e7;border:1.5px solid #f5d061;display:flex;align-items:center;justify-content:center;font-size:28px;color:#31398c">✦</div>
        <span style="font-size:15px;font-weight:500;color:#111827">Scan with Nest AI</span>
        <span style="font-size:11px;color:#b45309">${A} free scans left</span>
      </button>
    </div>`,document.body.appendChild(n),n.onclick=a=>{a.target===n&&n.remove()},n.querySelector("#purPickNewBtn").onclick=()=>{n.remove(),e.navigate("invoice-create",{invoiceType:"PurchaseInvoice"})},n.querySelector("#purPickScanBtn").onclick=async()=>{const a=await HA();if(a)try{const r=await R("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:a.dataBase64,folder:"purchases",filename:a.filename})});localStorage.setItem("nb_ai_scans_left",String(Math.max(0,A-1))),n.remove(),k("Purchase bill attached — review & save"),e.navigate("invoice-create",{invoiceType:"PurchaseInvoice",attachmentUrl:r.url})}catch(r){k(r.message)}}}function zi(e,A){let n="sort",s={...e};const a=document.createElement("div");a.className="ref-overlay-page";function r(){const d=[["sort","Sort by"],["date","Date"],["pay","Payment Status"],["doc","Document Status"]];let B="";n==="sort"?B=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([c,o])=>`
        <button type="button" class="sf-opt-btn ${s.sortBy===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${s.sortBy===c?"#f5c518":"transparent"};background:${s.sortBy===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${s.sortBy===c?"600":"400"};color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${s.sortBy===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${s.sortBy===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${o}</span>
        </button>`).join(""):n==="date"?B=Oi.map(c=>`
        <button type="button" class="sf-opt-btn ${s.dateRange===c.id?"active":""}" data-sfval="${c.id}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${s.dateRange===c.id?"#f5c518":"transparent"};background:${s.dateRange===c.id?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${s.dateRange===c.id?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${s.dateRange===c.id?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${c.label}</span>
        </button>`).join(""):n==="pay"?B=["All","Unpaid","Partial","Paid"].map(c=>`
        <button type="button" class="sf-opt-btn ${s.st===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${s.st===c?"#f5c518":"transparent"};background:${s.st===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${s.st===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${s.st===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${c}</span>
        </button>`).join(""):B=["Created","All"].map(c=>`
        <button type="button" class="sf-opt-btn ${s.docTab===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${s.docTab===c?"#f5c518":"transparent"};background:${s.docTab===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${s.docTab===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${s.docTab===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${c}</span>
        </button>`).join(""),a.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="sfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:128px;border-right:1px solid #e5e7eb;background:#fff">
          ${d.map(([c,o])=>`
            <button type="button" class="sf-cat-btn" data-cat="${c}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;font-weight:${n===c?"700":"400"};background:${n===c?"#fefce8":"#fff"};color:${n===c?"#111827":"#4b5563"}">${o}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${B}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="sfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="sfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,a.querySelector("#sfCloseBtn").onclick=()=>a.remove(),a.querySelectorAll(".sf-cat-btn").forEach(c=>{c.onclick=()=>{n=c.dataset.cat,r()}}),a.querySelectorAll(".sf-opt-btn").forEach(c=>{c.onclick=()=>{const o=c.dataset.sfval;n==="sort"?s.sortBy=o:n==="date"?s.dateRange=o:n==="pay"?s.st=o:s.docTab=o,r()}}),a.querySelector("#sfClearBtn").onclick=()=>{s={sortBy:"latest",dateRange:"all",st:"All",docTab:"Created"},a.remove(),A(s)},a.querySelector("#sfApplyBtn").onclick=()=>{a.remove(),A(s)}}document.body.appendChild(a),r()}async function Gi(e,A){let n="",s="All",a="all",r="latest",d="Created";async function B(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${iA(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>A.back();const o=await R("/api/purchases");c(o)}function c(o){let g=o.filter(u=>!(s!=="All"&&String(u.status)!==s||!UA(u.purchase_date,a)||n&&!String((u.number||"")+(u.supplier_name||"")+(u.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase())));g=[...g].sort((u,i)=>r==="oldest"?Number(u.id)-Number(i.id):r==="high"?Number(i.grand_total||0)-Number(u.grand_total||0):r==="low"?Number(u.grand_total||0)-Number(i.grand_total||0):Number(i.id)-Number(u.id));const p=!o.length&&!n&&s==="All"&&a==="all";e.innerHTML=`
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
          <button type="button" class="ref-chip ${d==="Created"?"active":""}" data-putab="Created">Created</button>
        </div>

        ${p?`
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
        `:g.length?g.map(u=>`
          <div class="ref-inv-card pur-row-card" data-id="${u.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(u.supplier_name||"Seller")}</div>
                <div class="text-xs muted" style="margin-top:3px">${l(u.number)}${u.supplier_invoice_number?` · Ref ${l(u.supplier_invoice_number)}`:""} · ${V(u.purchase_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${P(u.grand_total)}</div>
                <span class="${hA(u.status)}" style="margin-top:4px;display:inline-block">${l(u.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${P(u.paid_amount||0)}</span>
              <span>Due: ${P(Math.max(0,Number(u.grand_total)-Number(u.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>A.back(),document.getElementById("purSearchInp").oninput=u=>{n=u.target.value,c(o)},document.getElementById("purFilterBtn").onclick=()=>{zi({sortBy:r,dateRange:a,st:s,docTab:d},u=>{r=u.sortBy,a=u.dateRange,s=u.st,d=u.docTab,c(o)})};const m=()=>Yi(A);document.getElementById("purAddBtn").onclick=m;const w=document.getElementById("purEmptyCreateBtn");w&&(w.onclick=m),document.querySelectorAll(".pur-row-card").forEach(u=>{u.onclick=()=>{const i=g.find(E=>String(E.id)===u.dataset.id);i&&Hi(i,B,A)}})}B()}function Hi(e,A,n){const s=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));Y({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${l(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${V(e.purchase_date)} · Vendor Ref: ${l(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${P(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${P(s)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${s<=0?"disabled":""}>${s<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{N(),RA("supplier",{party_id:e.supplier_id,document_id:e.id,amount:s||e.grand_total},A,n)},document.getElementById("purDetPrint").onclick=()=>{var r;const a={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};wA(lA(a,(r=n.boot)==null?void 0:r.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await zA({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await R(`/api/purchases/${e.id}`,{method:"DELETE"}),N(),k("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),A())}}})}async function Li(e,A){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${iA(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>A.back();const s=await R("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(a.supplier_name)}</div><div class="text-xs muted">${l(a.number)} · ${V(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${P(a.grand_total)}</div><span class="${hA(a.status)}">${l(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${a.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>A.back(),document.getElementById("poAddBtn").onclick=()=>_i(n,A),e.querySelectorAll(".po-conv").forEach(a=>{a.onclick=async()=>{await R(`/api/purchase-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),k("Converted to Purchase & stock increased"),await A.reloadBoot(),n()}}),e.querySelectorAll(".po-del").forEach(a=>{a.onclick=async()=>{await R(`/api/purchase-orders/${a.dataset.id}`,{method:"DELETE"}),k("Moved to trash"),n()}})}n()}function _i(e,A){var d,B,c;const n=((d=A.boot)==null?void 0:d.suppliers)||[],s=((B=A.boot)==null?void 0:B.products)||[],a={supplier_id:((c=n[0])==null?void 0:c.id)||"",order_date:X(),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].purchase_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function r(){Y({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(a.supplier_id)?"selected":""}>${l(o.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${a.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((o,g)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${l(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${g}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${g}" type="number" step="0.01" min="1" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${g}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=o=>{a.supplier_id=o.target.value},document.getElementById("poDateInp").onchange=o=>{a.order_date=o.target.value},document.getElementById("poAddItemBtn").onclick=()=>me({title:"Add PO Product",items:s,labelFn:o=>o.name,subFn:o=>`Buy: ${P(o.purchase_price||0)}`,onSelect:o=>{a.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.purchase_price||0),gst_rate:Number(o.gst_rate??18)}),r()}}),document.querySelectorAll(".po-rem").forEach(o=>{o.onclick=()=>{a.items.length>1&&(a.items.splice(Number(o.dataset.idx),1),r())}}),document.querySelectorAll(".po-qty").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".po-rate").forEach(o=>{o.oninput=()=>{a.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("poForm").onsubmit=async o=>{o.preventDefault(),await R("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(a.supplier_id),order_date:a.order_date,items:a.items.map(g=>({product_id:Number(g.product_id),quantity:Number(g.quantity),rate:Number(g.rate),gst_rate:Number(g.gst_rate||18)}))})}),N(),k("Purchase Order saved"),e()}}})}r()}async function Ji(e,A){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${iA(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>A.back();const s=await R("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(a.supplier_name||"-")}</div><div class="text-xs muted">${l(a.voucher_number)} · ${V(a.refund_date)} · ${l(a.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${P(a.amount)}</div><span class="${hA(a.status)}">${l(a.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${l(a.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${a.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>A.back(),e.querySelectorAll(".vr-del-btn").forEach(a=>{a.onclick=async()=>{await R(`/api/vendor-refund-vouchers/${a.dataset.id}`,{method:"DELETE"}),k("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var r;const a=((r=A.boot)==null?void 0:r.suppliers)||[];Y({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${a.map(d=>`<option value="${d.id}">${l(d.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${X()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async d=>{d.preventDefault();const B=Object.fromEntries(new FormData(d.target).entries()),c=a.find(o=>String(o.id)===String(B.supplier_id));await R("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...B,supplier_name:(c==null?void 0:c.name)||""})}),N(),k("Vendor refund saved"),n()}}})}}n()}async function ji(e,A){let n="",s="all",a={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},r=[];async function d(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${iA(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>A.back();const[g,p]=await Promise.all([R("/api/expenses").catch(()=>[]),R("/api/expense-categories").catch(()=>[])]);r=(p||[]).map(m=>m.name),r.length||(r=["Office","Rent","Travel","Utilities","Salary","Freight","Marketing","Software","General"]),o(Array.isArray(g)?g:[])}function B(g){let p={...a};const m=document.createElement("div");m.className="ref-overlay-page";function w(i,E,y,C){const v=C===E;return`<button type="button" class="ef-pill" data-grp="${i}" data-val="${l(E)}" style="padding:8px 16px;border-radius:999px;font-size:14px;font-weight:${v?"600":"500"};background:${v?"#31398c":"#e2e8f0"};color:${v?"#fff":"#111827"}">${l(y)}</button>`}function u(){m.innerHTML=`
        <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
          <h2 style="margin:0;font-size:20px;font-weight:600">Filters</h2>
          <button type="button" id="efClearBtn" style="font-size:14px;font-weight:600;color:#31398c">Clear All</button>
        </div>
        <div class="ref-overlay-body" style="padding:68px 16px 88px;background:#fff">
          <div style="font-size:14px;color:#475569;margin-bottom:8px">Sort by</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
            ${w("sortBy","newest","Newest first",p.sortBy)}
            ${w("sortBy","oldest","Oldest first",p.sortBy)}
            ${w("sortBy","high","Amount: high to low",p.sortBy)}
            ${w("sortBy","low","Amount: low to high",p.sortBy)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Payment status</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${w("payStatus","Paid","Paid",p.payStatus)}
            ${w("payStatus","Unpaid","Unpaid",p.payStatus)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense type</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${w("expType","non_gst","Simple (Non-GST)",p.expType)}
            ${w("expType","gst","GST",p.expType)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Category</div>
          <select class="select" id="efCatSel" style="margin-bottom:18px;height:46px">
            <option value="All">All categories</option>
            ${r.map(i=>`<option value="${l(i)}" ${p.category===i?"selected":""}>${l(i)}</option>`).join("")}
          </select>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense date</div>
          <div class="row-2" style="margin-bottom:18px">
            <input class="input" type="date" id="efFrom" value="${l(p.from)}">
            <input class="input" type="date" id="efTo" value="${l(p.to)}">
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Amount</div>
          <div class="row-2">
            <input class="input" type="number" id="efMin" placeholder="Min" value="${l(p.minAmt)}">
            <input class="input" type="number" id="efMax" placeholder="Max" value="${l(p.maxAmt)}">
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="efApplyBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>
        </div>`,m.querySelectorAll(".ef-pill").forEach(i=>{i.onclick=()=>{const E=i.dataset.grp,y=i.dataset.val;E==="sortBy"?p.sortBy=y:p[E]=p[E]===y?"":y,u()}}),m.querySelector("#efCatSel").onchange=i=>{p.category=i.target.value},m.querySelector("#efFrom").onchange=i=>{p.from=i.target.value},m.querySelector("#efTo").onchange=i=>{p.to=i.target.value},m.querySelector("#efMin").oninput=i=>{p.minAmt=i.target.value},m.querySelector("#efMax").oninput=i=>{p.maxAmt=i.target.value},m.querySelector("#efClearBtn").onclick=()=>{a={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},m.remove(),o(g)},m.querySelector("#efApplyBtn").onclick=()=>{a=p,m.remove(),o(g)}}document.body.appendChild(m),u()}function c(g){const p=/\[GST\]/i.test(g.notes||"")||Number(g.gst_amount||0)>0;return`
      <div class="ref-inv-card exp-row-card" data-id="${g.id}">
        <div class="flex-between" style="align-items:flex-start">
          <div>
            <div class="fw-700" style="font-size:15px;color:#111827">${l(g.name||g.category||"Expense")}</div>
            <div class="text-xs muted" style="margin-top:3px">${l(g.category||"General")} · ${V(g.expense_date)}${g.vendor?` · ${l(g.vendor)}`:""}</div>
          </div>
          <div style="text-align:right">
            <div class="fw-700" style="font-size:15px;color:#ea580c">${P(g.amount)}</div>
            <span class="${hA(g.status||"Paid")}" style="margin-top:4px;display:inline-block">${l(g.status||"Paid")}</span>
          </div>
        </div>
        <div class="flex-between text-xs muted" style="margin-top:6px">
          <span>${p?"GST Expense":"Non-GST"} · ${l(g.payment_mode||"Cash")}</span>
          <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${g.id}">Delete</button>
        </div>
      </div>`}function o(g){let p=g.filter(E=>{const y=/\[GST\]/i.test(E.notes||"")||Number(E.gst_amount||0)>0;return!(a.category!=="All"&&E.category!==a.category||a.payStatus&&String(E.status||"Paid")!==a.payStatus||a.expType==="gst"&&!y||a.expType==="non_gst"&&y||a.from&&String(E.expense_date||"").slice(0,10)<a.from||a.to&&String(E.expense_date||"").slice(0,10)>a.to||a.minAmt!==""&&Number(E.amount||0)<Number(a.minAmt)||a.maxAmt!==""&&Number(E.amount||0)>Number(a.maxAmt)||n&&!((E.name||"")+" "+(E.category||"")+" "+(E.vendor||"")).toLowerCase().includes(n.toLowerCase()))});p=[...p].sort((E,y)=>a.sortBy==="oldest"?Number(E.id)-Number(y.id):a.sortBy==="high"?Number(y.amount||0)-Number(E.amount||0):a.sortBy==="low"?Number(E.amount||0)-Number(y.amount||0):Number(y.id)-Number(E.id));const m=!g.length&&!n&&a.category==="All"&&!a.payStatus&&!a.expType;let w="";if(m)w=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:86px 20px 24px;text-align:center">
          <div style="width:112px;height:112px;border-radius:50%;background:#1e6fb8;display:flex;align-items:center;justify-content:center;font-size:48px;color:#fff;box-shadow:0 8px 20px rgba(30,111,184,0.22)">👛</div>
          <div style="font-size:21px;font-weight:500;color:#475569;margin-top:18px">No expenses yet</div>
          <div style="font-size:13.5px;color:#64748b;margin-top:8px;max-width:270px;line-height:1.45">Record what your business spends and it will show up here.</div>
          <button type="button" class="btn btn-primary" id="expEmptyCreateBtn" style="margin-top:22px;padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
            <span>📝</span><span>Create Expense</span>
          </button>
        </div>`;else if(!p.length)w='<div class="section-card muted" style="text-align:center">No expenses match filter.</div>';else if(s==="category"||s==="vendor"){const E={};p.forEach(y=>{const C=s==="category"?y.category||"General":y.vendor||"Direct / No Seller";E[C]||(E[C]=[]),E[C].push(y)}),w=Object.entries(E).map(([y,C])=>`
        <div style="margin-top:10px">
          <div style="background:#eef2ff;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#31398c;display:flex;justify-content:space-between;margin-bottom:6px">
            <span>${l(y)}</span><span>${P(C.reduce((v,f)=>v+Number(f.amount||0),0))}</span>
          </div>
          ${C.map(c).join("")}
        </div>`).join("")}else w=p.map(c).join("");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="expSearchInp" value="${l(n)}" placeholder="Search Expenses">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="expFilterBtn" title="Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          ${[["all","All Expenses"],["category","Category Wise"],["vendor","Vendor Wise"]].map(([E,y])=>`
            <button type="button" class="ref-chip ${s===E?"active":""}" data-etab="${E}">${y}</button>
          `).join("")}
        </div>

        ${w}
      </div>`,document.getElementById("expBackBtn").onclick=()=>A.back();const u=()=>xt(null,r,g.length+1,d,A);document.getElementById("expAddBtn").onclick=u;const i=document.getElementById("expEmptyCreateBtn");i&&(i.onclick=u),document.getElementById("expSearchInp").oninput=E=>{n=E.target.value,o(g)},document.getElementById("expFilterBtn").onclick=()=>B(g),e.querySelectorAll("[data-etab]").forEach(E=>{E.onclick=()=>{s=E.dataset.etab,o(g)}}),e.querySelectorAll(".exp-row-card").forEach(E=>{E.onclick=y=>{if(y.target.closest(".exp-del-btn"))return;const C=p.find(v=>String(v.id)===E.dataset.id);C&&xt(C,r,g.length+1,d,A)}}),e.querySelectorAll(".exp-del-btn").forEach(E=>{E.onclick=async()=>{await R(`/api/expenses/${E.dataset.id}`,{method:"DELETE"}),k("Moved to Restore Deleted Docs"),d()}})}d()}function xt(e,A,n,s,a){var m;let r=e&&/\[GST\]/i.test(e.notes||"")?"gst":"non_gst",d=!0;const B=(()=>{try{return JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{return[]}})(),c={voucher_no:e?`EXP${e.id}`:`EXP${n||1}`,expense_date:(e==null?void 0:e.expense_date)||X(),invoice_date:(e==null?void 0:e.expense_date)||X(),invoice_no:"",category:(e==null?void 0:e.category)||"",vendor:(e==null?void 0:e.vendor)||"",amount:e?String(e.amount||""):"",mark_paid:((e==null?void 0:e.status)||"Paid")==="Paid",payment_mode:(e==null?void 0:e.payment_mode)||"Cash",account:((m=B[0])==null?void 0:m.name)||"",payment_date:X(),items:[],add_charges:0,tds_tcs:0,discount:0,notes:((e==null?void 0:e.notes)||"").replace(/^\[GST\]\s*/i,""),attachment_url:""},o=document.createElement("div");o.className="ref-overlay-page";function g(){const w=c.items.reduce((u,i)=>u+Number(i.quantity||1)*Number(i.rate||0)*(1-Number(i.discount_rate||0)/100)*(1+Number(i.gst_rate||0)/100),0);return Math.max(0,w+Number(c.add_charges||0)-Number(c.tds_tcs||0)-Number(c.discount||0))}function p(){const w=[...new Set([...A||[],c.category].filter(Boolean))],u=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]],i=r==="gst"&&c.items.length?g():Number(c.amount||0);o.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ceBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${e?"Edit Expense":"Create Expense"}</h2>
        </div>
      </div>

      <div style="flex:1;overflow:auto;padding-top:56px;padding-bottom:84px;background:#f1f3f6">
        <div style="background:#f5c518;padding:6px 16px 12px;display:flex;align-items:center;gap:24px">
          ${[["non_gst","Non GST Expense"],["gst","GST Expense"]].map(([F,O])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;font-weight:500;color:#111827;cursor:pointer">
              <input type="radio" name="ceType" value="${F}" ${r===F?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${O}</span>
            </label>`).join("")}
        </div>

        <div class="ref-block">
          <button type="button" class="flex-between" id="ceMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:15px;font-weight:700;color:#31398c">${l(c.voucher_no)}</div>
              <div class="text-xs muted" style="margin-top:4px">📅 ${V(c.expense_date)}</div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>

          <div style="font-size:14px;font-weight:500;color:#475569;margin-top:6px">Category</div>
          <select class="select" id="ceCatSel" style="height:46px;border-radius:8px">
            <option value="">Select Category</option>
            ${w.map(F=>`<option value="${l(F)}" ${c.category===F?"selected":""}>${l(F)}</option>`).join("")}
          </select>

          ${r==="gst"?`
            <div class="row-2" style="margin-top:6px">
              <div class="field" style="margin:0"><label>Invoice Date</label><input class="input" type="date" id="ceInvDate" value="${l(c.invoice_date)}"></div>
              <div class="field" style="margin:0"><label>Invoice No.</label><input class="input" id="ceInvNo" value="${l(c.invoice_no)}" placeholder="Bill No."></div>
            </div>
          `:""}
        </div>

        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>👤</span><span>Seller Details</span></div>
            ${c.vendor?'<button type="button" class="btn-pill-indigo" id="ceSellerBtn">Change</button>':""}
          </div>
          ${c.vendor?`
            <div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:10px;background:#fffbeb;font-weight:600">${l(c.vendor)}</div>
          `:`
            <button type="button" class="btn-soft-yellow" id="ceSellerBtn" style="width:100%">+ Add Seller</button>
          `}
        </div>

        ${r==="gst"?`
          <div class="ref-block">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>📦</span><span>Items / Services ${c.items.length?`(${c.items.length})`:""}</span></div>
            ${c.items.map(F=>`
              <div class="flex-between" style="padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;font-size:13px">
                <span><strong>${l(F.name)}</strong> (${F.quantity} ${l(F.unit)})</span>
                <strong>${P(Number(F.quantity||1)*Number(F.rate||0)*(1+Number(F.gst_rate||0)/100))}</strong>
              </div>`).join("")}
            <button type="button" class="btn-soft-yellow" id="ceAddItemBtn" style="width:100%">+ Add Item</button>
          </div>
        `:""}

        <div class="ref-block">
          ${r==="non_gst"?`
            <div style="position:relative">
              <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700">₹</span>
              <input class="input" id="ceAmtInp" type="number" step="0.01" min="0" value="${l(c.amount)}" placeholder="Expense Amount" style="height:50px;padding-left:34px;border-radius:8px;font-size:15px">
            </div>
          `:""}

          <label style="display:flex;align-items:center;gap:10px;font-size:15.5px;font-weight:600;color:#111827;cursor:pointer">
            <input type="checkbox" id="cePaidChk" ${c.mark_paid?"checked":""} style="width:18px;height:18px;accent-color:#eab308">
            <span>Mark as Paid</span>
          </label>

          ${c.mark_paid?`
            <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
              ${u.map(([F,O])=>{const M=c.payment_mode===F;return`<button type="button" class="ce-mode-pill" data-mode="${F}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${M?"#31398c":"#cbd5e1"};background:${M?"#eef2ff":"#fff"};font-weight:${M?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0"><span>${O}</span><span>${F}</span></button>`}).join("")}
            </div>
            <select class="select" id="ceAccSel" style="height:48px;border-radius:8px">
              <option value="">Account</option>
              ${B.map(F=>`<option value="${l(F.name)}" ${c.account===F.name?"selected":""}>${l(F.name)}</option>`).join("")}
            </select>
            ${r==="gst"?`<div class="field" style="margin:0"><label>Payment Date</label><input class="input" type="date" id="cePayDate" value="${l(c.payment_date)}"></div>`:""}
          `:""}
        </div>

        ${r==="gst"?`
          <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
            <button type="button" class="btn-soft-yellow" id="ceAddChgBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.add_charges?`Charges: ${P(c.add_charges)}`:"+ Add Additional Charges"}</button>
            <button type="button" class="btn-soft-yellow" id="ceTdsBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.tds_tcs?`TDS/TCS: ${P(c.tds_tcs)}`:"+ Add TDS / TCS"}</button>
            <button type="button" class="btn-soft-yellow" id="ceDiscBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.discount?`Discount: ${P(c.discount)}`:"+ Add Expense Level Discount"}</button>
          </div>
        `:""}

        <div class="ref-block">
          <button type="button" id="ceOptToggle" style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span><span>${d?"⌃":"⌄"}</span>
          </button>
          ${d?`
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
              <button type="button" class="btn-pill-indigo" id="ceNotesBtn">${c.notes?"Edit":"+ Add"}</button>
            </div>
            <div style="padding:8px 0">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Expense Document</span></div>
              <button type="button" id="ceAttachBtn" style="width:92px;height:112px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;align-items:center;justify-content:center;overflow:hidden">
                ${c.attachment_url?`<img src="${l(OA(c.attachment_url))}" alt="Expense doc" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
              </button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ceSaveBtn" style="width:100%;min-height:48px;font-size:15.5px;font-weight:600;border-radius:10px">
          ${e?"Update Expense":`Save Expense${i>0?` (${P(i)})`:""}`}
        </button>
      </div>`,o.querySelector("#ceBackBtn").onclick=()=>o.remove(),o.querySelectorAll('input[name="ceType"]').forEach(F=>{F.onchange=()=>{F.checked&&(r=F.value,p())}}),o.querySelector("#ceCatSel").onchange=F=>{c.category=F.target.value},o.querySelector("#ceMetaBtn").onclick=()=>Y({title:"Expense Voucher & Date",html:`<form id="ceMForm"><div class="row-2"><div class="field"><label>Voucher No</label><input class="input" name="v" value="${l(c.voucher_no)}"></div><div class="field"><label>Date</label><input class="input" type="date" name="d" value="${l(c.expense_date)}"></div></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("ceMForm").onsubmit=F=>{F.preventDefault(),c.voucher_no=F.target.v.value.trim()||c.voucher_no,c.expense_date=F.target.d.value||c.expense_date,N(),p()}}}),o.querySelector("#ceSellerBtn").onclick=()=>XA(a,F=>{c.vendor=F.name,p()},{mode:"seller"});const E=o.querySelector("#ceAddItemBtn");E&&(E.onclick=()=>te(a,c.items,F=>{c.items=F,p()}));const y=o.querySelector("#ceAmtInp");y&&(y.oninput=F=>{c.amount=F.target.value}),o.querySelector("#cePaidChk").onchange=F=>{c.mark_paid=F.target.checked,p()},o.querySelectorAll(".ce-mode-pill").forEach(F=>{F.onclick=()=>{c.payment_mode=F.dataset.mode,p()}});const C=o.querySelector("#ceAccSel");C&&(C.onchange=F=>{c.account=F.target.value});const v=o.querySelector("#ceInvDate");v&&(v.onchange=F=>{c.invoice_date=F.target.value});const f=o.querySelector("#ceInvNo");f&&(f.oninput=F=>{c.invoice_no=F.target.value});const S=o.querySelector("#cePayDate");S&&(S.onchange=F=>{c.payment_date=F.target.value});const T=(F,O)=>{const M=window.prompt(F,String(c[O]||0));M!==null&&(c[O]=Number(M||0),p())},I=o.querySelector("#ceAddChgBtn");I&&(I.onclick=()=>T("Additional Charges (₹)","add_charges"));const b=o.querySelector("#ceTdsBtn");b&&(b.onclick=()=>T("TDS / TCS Amount (₹)","tds_tcs"));const Q=o.querySelector("#ceDiscBtn");Q&&(Q.onclick=()=>T("Expense Level Discount (₹)","discount")),o.querySelector("#ceOptToggle").onclick=()=>{d=!d,p()};const h=o.querySelector("#ceNotesBtn");h&&(h.onclick=()=>{const F=window.prompt("Notes / Remarks",c.notes);F!==null&&(c.notes=F,p())});const U=o.querySelector("#ceAttachBtn");U&&(U.onclick=async()=>{const F=await HA();if(!F)return;const O=await R("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:F.dataBase64,folder:"expenses",filename:F.filename})});c.attachment_url=O.url,k("Expense document attached"),p()}),o.querySelector("#ceSaveBtn").onclick=async()=>{var z;const F=r==="gst"&&c.items.length?g():Number(((z=o.querySelector("#ceAmtInp"))==null?void 0:z.value)||c.amount||0);if(!(F>0))return k("Enter Expense Amount");const O=c.category||"General",M={name:(e==null?void 0:e.name)||`${O}${c.vendor?` - ${c.vendor}`:""}`,category:O,amount:Number(F.toFixed(2)),expense_date:c.expense_date,payment_mode:c.payment_mode,vendor:c.vendor,status:c.mark_paid?"Paid":"Unpaid",notes:`${r==="gst"?"[GST] ":""}${c.notes||""}`.trim()};e?await R(`/api/expenses/${e.id}`,{method:"PUT",body:JSON.stringify(M)}):await R("/api/expenses",{method:"POST",body:JSON.stringify(M)}),o.remove(),k(e?"Expense updated":"Expense saved"),s()}}document.body.appendChild(o),p()}const Ct={stock_tax:"exclusive",stock_calc:"purchase",price_mode:"last",track_from:"invoice",wholesale_price:!0,scan_barcode:!1,secondary_units:!1,item_description:!0,mrp:!0,cess:!0,show_category:!0,module_type:"latest"};function $t(){try{return{...Ct,...JSON.parse(localStorage.getItem("nb_inventory_settings")||"{}")}}catch{return{...Ct}}}function Ki(e){let A=$t();const n=document.createElement("div");n.className="ref-overlay-page";function s(d,B,c,o=""){const g=A[d]===B;return`
      <label style="display:flex;align-items:flex-start;gap:12px;padding:8px 0;cursor:pointer">
        <input type="radio" name="is_${d}" value="${B}" ${g?"checked":""} style="width:18px;height:18px;margin-top:2px;accent-color:#111827;flex-shrink:0">
        <div>
          <div style="font-size:14.5px;color:#334155;font-weight:500">${c}</div>
          ${o?`<div style="font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.4">${o}</div>`:""}
        </div>
      </label>`}function a(d,B,c){return`
      <div style="padding:12px 0;border-bottom:1px solid #f1f5f9">
        <div class="flex-between" style="gap:12px">
          <div style="font-size:15px;font-weight:500;color:#1e293b">${B}</div>
          <label class="switch"><input type="checkbox" class="inv-set-chk" data-key="${d}" ${A[d]?"checked":""}><span class="slider"></span></label>
        </div>
        <div style="font-size:12.5px;color:#64748b;margin-top:6px;line-height:1.4">${c}</div>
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
          ${s("stock_tax","exclusive","GST Exclusive")}
          ${s("stock_tax","inclusive","GST Inclusive")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Calculation of Stock Value</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px;line-height:1.4">Do you want the Calculation of Stock value based on Purchase price or Sale Price?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${s("stock_calc","purchase","On Purchase Price")}
          ${s("stock_calc","sale","On Sale Price")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sale/Purchase Price Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">Set the configuration that works for your business use-case.</div>
        ${s("price_mode","last","Pickup price from last sale/purchase","In this case it will directly pickup the price from the last sale or purchase transaction.")}
        ${s("price_mode","fixed","Show the Rate I entered in Product details (Fixed Price)","This is suited if you want to have a fixed price for majority of your customers and if prices of your products doesn't gets changes for months.")}
        ${s("price_mode","party","Maintain Party wise Price","In this case when you're making a Invoice or Purchase entry, It will show you the price as per the last transaction with that particular party.")}
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sales Inventory Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">How do you want to track the Inventory?</div>
        ${s("track_from","invoice","Track From Invoice","Reduce stock from Inventory when I'm making a Invoice.")}
        ${s("track_from","challan","Track From Delivery Challan","Reduce stock from Inventory when I'm making a delivery challan.")}
      </div>

      <div style="background:#e2e8f0;margin:0 -16px 8px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Fields</div>
      ${a("wholesale_price","Wholesale Price","Enable this if you want to provide a wholesale price for bulk quantities.")}
      ${a("scan_barcode","Scan Barcode","If you want to do the billing via barcode scanning, Enable this option.")}
      ${a("secondary_units","Secondary Units","Do you deal with multiple units for the same product in your business?")}
      ${a("item_description","Item Description","Do you want to show a small description in the document PDF? If yes, Enable this option.")}
      ${a("mrp","MRP","Enable this if you wish to show MRP and Selling price separately to the customers. This is best suited for ready made goods or services.")}
      ${a("cess","CESS","Do you charge CESS from your customers? If yes, Enable this option.")}
      ${a("show_category","Show Category","By using this feature you can categorize product.")}

      <div style="background:#e2e8f0;margin:12px -16px 12px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Settings</div>
      <div style="font-size:14.5px;font-weight:500;color:#1e293b;margin-bottom:8px">Select Inventory module type</div>
      ${s("module_type","old","Use old Inventory module")}
      ${s("module_type","latest","Use Latest Inventory module")}
    </div>
    <div class="ref-sticky-footer">
      <button type="button" class="btn btn-primary" id="invSetFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
    </div>`,document.body.appendChild(n),n.querySelector("#invSetBackBtn").onclick=()=>n.remove();const r=()=>{["stock_tax","stock_calc","price_mode","track_from","module_type"].forEach(d=>{const B=n.querySelector(`input[name="is_${d}"]:checked`);B&&(A[d]=B.value)}),n.querySelectorAll(".inv-set-chk").forEach(d=>{A[d.dataset.key]=d.checked}),localStorage.setItem("nb_inventory_settings",JSON.stringify(A)),k("Inventory Settings saved"),n.remove(),e&&e()};n.querySelector("#invSetTopSaveBtn").onclick=r,n.querySelector("#invSetFootSaveBtn").onclick=r}function It(e,A,n){let s="basic",a=A!=null&&A.hsn_sac&&String(A.hsn_sac).startsWith("99")?"Service":"Product";const r={name:(A==null?void 0:A.name)||"",description:(A==null?void 0:A.description)||"",hsn_sac:(A==null?void 0:A.hsn_sac)||"",sale_price:(A==null?void 0:A.sale_price)??"",primary_unit:(A==null?void 0:A.primary_unit)||"PCS",discount_rate:(A==null?void 0:A.discount_rate)??0,discount_type:"Percent",tax_inclusive:!1,gst_rate:(A==null?void 0:A.gst_rate)??18,cess_rate:(A==null?void 0:A.cess_rate)??0,purchase_price:(A==null?void 0:A.purchase_price)??0,purchase_tax_mode:"Exclusive GST",wholesale_price:(A==null?void 0:A.wholesale_price)??0,min_wholesale_qty:(A==null?void 0:A.min_wholesale_qty)??0,maintain_stock:Number((A==null?void 0:A.current_stock)||0)>0,opening_stock:(A==null?void 0:A.current_stock)??0,category:(A==null?void 0:A.category)||"",secondary_unit:!1,image_url:(A==null?void 0:A.image_url)||""},d=document.createElement("div");d.className="ref-overlay-page";function B(){const o=Number(r.sale_price||0),g=Number(r.discount_rate||0),p=r.discount_type==="Percent"?o*g/100:g,m=Math.max(0,o-p),w=Number(r.gst_rate||0),u=Number(r.cess_rate||0),i=r.tax_inclusive&&w>0?m/(1+w/100):m,E=i*(1+(w+u)/100);return{sp:o,taxable:i,total:E}}function c(){const o=B();if(d.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ipBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${A?"Edit Product":"Add Product"}</h2>
        </div>
        <button type="button" id="ipTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827">Save</button>
      </div>

      <div style="padding-top:56px;padding-bottom:76px;flex:1;overflow:auto;background:#fff">
        <div style="display:flex;align-items:center;justify-content:center;gap:32px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
          ${["Product","Service"].map(p=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;cursor:pointer">
              <input type="radio" name="ipKind" value="${p}" ${a===p?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${p}</span>
            </label>`).join("")}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
          <button type="button" class="ip-tab-btn" data-tab="basic" style="padding:12px;font-size:14px;font-weight:${s==="basic"?"700":"500"};background:${s==="basic"?"#fef9e7":"#f8fafc"};border-bottom:${s==="basic"?"2.5px solid #eab308":"none"};color:${s==="basic"?"#111827":"#64748b"}">Basic Details</button>
          <button type="button" class="ip-tab-btn" data-tab="optional" style="padding:12px;font-size:14px;font-weight:${s==="optional"?"700":"500"};background:${s==="optional"?"#fef9e7":"#f8fafc"};border-bottom:${s==="optional"?"2.5px solid #eab308":"none"};color:${s==="optional"?"#111827":"#64748b"}">Optional Details</button>
        </div>

        ${s==="basic"?`
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Name</div>
            <input id="ipName" value="${l(r.name)}" placeholder="Enter product / service name" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Description</div>
            <input id="ipDesc" value="${l(r.description)}" placeholder="Optional description" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;justify-content:space-between">
            <div style="flex:1">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">${a==="Service"?"SAC":"HSN"}</div>
              <input id="ipHsn" value="${l(r.hsn_sac)}" placeholder="${a==="Service"?"SAC code":"HSN code"}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <span style="font-size:18px;color:#94a3b8">🔍</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Sale Price</div>
              <input id="ipSale" type="number" step="0.01" value="${l(r.sale_price)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Unit</div>
              <select id="ipUnit" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0;background:transparent">
                ${he.map(p=>`<option ${p===r.primary_unit?"selected":""}>${p}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total</span><span>${P(o.sp)}</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Discount</div>
              <input id="ipDisc" type="number" step="0.01" value="${l(r.discount_rate)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipDiscType" style="width:100%;border:0;outline:none;font-size:15px;padding:14px 0 4px;background:transparent">
                <option value="Percent" ${r.discount_type==="Percent"?"selected":""}>Percent</option>
                <option value="Amount" ${r.discount_type==="Amount"?"selected":""}>Amount</option>
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:center;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Taxable amount</span><span>${P(o.taxable)}</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
            <span style="font-size:14px;color:${r.tax_inclusive?"#31398c":"#64748b"};font-weight:${r.tax_inclusive?"700":"400"}">Tax Inclusive</span>
            <label class="switch"><input type="checkbox" id="ipTaxInc" ${r.tax_inclusive?"":"checked"}><span class="slider"></span></label>
            <span style="font-size:14px;color:${r.tax_inclusive?"#64748b":"#31398c"};font-weight:${r.tax_inclusive?"400":"700"}">Tax Exclusive</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;padding:12px 16px;align-items:center">
            <div style="font-size:14.5px;font-weight:600;color:#111827">GST (%)</div>
            <select id="ipGst" style="width:100%;border:0;outline:none;font-size:14.5px;background:transparent">
              ${ne.map(p=>`<option value="${p}" ${Number(r.gst_rate)===p?"selected":""}>${p===0?"Not Applicable / 0%":`${p}%`}</option>`).join("")}
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569">CESS (%)</div>
              <input id="ipCess" type="number" step="0.01" value="${l(r.cess_rate)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:16px;font-size:14px;color:#334155">Percent Wise</div>
          </div>
          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total Amount</span><span>${P(o.total)}</span>
          </div>
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Purchase Price</div>
              <input id="ipPurch" type="number" step="0.01" value="${l(r.purchase_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipPurchMode" style="width:100%;border:0;outline:none;font-size:14.5px;padding:14px 0 4px;background:transparent">
                <option ${r.purchase_tax_mode==="Exclusive GST"?"selected":""}>Exclusive GST</option>
                <option ${r.purchase_tax_mode==="Inclusive GST"?"selected":""}>Inclusive GST</option>
              </select>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Wholesale Price</div>
              <input id="ipWhole" type="number" step="0.01" value="${l(r.wholesale_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Min. Wholesale Qty.</div>
              <input id="ipMinWhole" type="number" step="0.01" value="${l(r.min_wholesale_qty)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Maintain Stock</strong>
            <label class="switch"><input type="checkbox" id="ipMaintStk" ${r.maintain_stock?"checked":""}><span class="slider"></span></label>
          </div>
          ${r.maintain_stock?`
            <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Opening / Current Stock</div>
              <input id="ipOpenStk" type="number" step="0.01" value="${l(r.opening_stock)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          `:""}
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Category</div>
            <input id="ipCat" value="${l(r.category)}" placeholder="e.g. Electronics, General" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Use Secondary Unit?</strong>
            <label class="switch"><input type="checkbox" id="ipSecUnit" ${r.secondary_unit?"checked":""}><span class="slider"></span></label>
          </div>
          <div style="padding:16px">
            <div style="font-size:15px;color:#475569;margin-bottom:12px">Product Photo</div>
            <button type="button" id="ipPhotoBtn" style="width:96px;height:96px;border-radius:14px;border:1px solid #cbd5e1;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;color:#475569;overflow:hidden">
              ${r.image_url?`<img src="${l(r.image_url)}" alt="Product" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:22px">🖼</span><span>Add Photo</span>'}
            </button>
          </div>
        `}
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ipFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
      </div>`,d.querySelector("#ipBackBtn").onclick=()=>d.remove(),d.querySelectorAll('input[name="ipKind"]').forEach(p=>{p.onchange=()=>{p.checked&&(a=p.value,c())}}),d.querySelectorAll(".ip-tab-btn").forEach(p=>{p.onclick=()=>{s=p.dataset.tab,c()}}),s==="basic")d.querySelector("#ipName").oninput=p=>{r.name=p.target.value},d.querySelector("#ipDesc").oninput=p=>{r.description=p.target.value},d.querySelector("#ipHsn").oninput=p=>{r.hsn_sac=p.target.value},d.querySelector("#ipSale").oninput=p=>{r.sale_price=p.target.value},d.querySelector("#ipSale").onblur=()=>c(),d.querySelector("#ipUnit").onchange=p=>{r.primary_unit=p.target.value},d.querySelector("#ipDisc").oninput=p=>{r.discount_rate=p.target.value},d.querySelector("#ipDisc").onblur=()=>c(),d.querySelector("#ipDiscType").onchange=p=>{r.discount_type=p.target.value,c()},d.querySelector("#ipTaxInc").onchange=p=>{r.tax_inclusive=!p.target.checked,c()},d.querySelector("#ipGst").onchange=p=>{r.gst_rate=p.target.value,c()},d.querySelector("#ipCess").oninput=p=>{r.cess_rate=p.target.value},d.querySelector("#ipCess").onblur=()=>c();else{d.querySelector("#ipPurch").oninput=m=>{r.purchase_price=m.target.value},d.querySelector("#ipPurchMode").onchange=m=>{r.purchase_tax_mode=m.target.value},d.querySelector("#ipWhole").oninput=m=>{r.wholesale_price=m.target.value},d.querySelector("#ipMinWhole").oninput=m=>{r.min_wholesale_qty=m.target.value},d.querySelector("#ipMaintStk").onchange=m=>{r.maintain_stock=m.target.checked,c()};const p=d.querySelector("#ipOpenStk");p&&(p.oninput=m=>{r.opening_stock=m.target.value}),d.querySelector("#ipCat").oninput=m=>{r.category=m.target.value},d.querySelector("#ipSecUnit").onchange=m=>{r.secondary_unit=m.target.checked},d.querySelector("#ipPhotoBtn").onclick=async()=>{const m=await HA();if(!m)return;const w=await R("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:m.dataBase64,folder:"products",filename:m.filename})});r.image_url=w.url,k("Product photo uploaded"),c()}}const g=async()=>{if(!String(r.name||"").trim())return k("Enter Item Name");const p={name:r.name.trim(),description:r.description,hsn_sac:r.hsn_sac,sale_price:Number(r.sale_price||0),purchase_price:Number(r.purchase_price||0),primary_unit:r.primary_unit||"PCS",gst_rate:Number(r.gst_rate||0),opening_stock:r.maintain_stock?Number(r.opening_stock||0):0,category:r.category||""};A?(await R(`/api/products/${A.id}`,{method:"PUT",body:JSON.stringify(p)}),k("Product updated")):(await R("/api/products",{method:"POST",body:JSON.stringify(p)}),k("Product added")),await e.reloadBoot(),d.remove(),n&&n()};d.querySelector("#ipTopSaveBtn").onclick=g,d.querySelector("#ipFootSaveBtn").onclick=g}document.body.appendChild(d),c()}async function $i(e,A){let n="",s="all",a="az",r="all";async function d(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body">${iA(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>A.back();const p=await R("/api/products").catch(()=>{var m;return((m=A.boot)==null?void 0:m.products)||[]});g(Array.isArray(p)?p:[])}function B(p){let m=a,w=r;Y({title:"",html:`
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <strong style="font-size:18px;color:#1e293b">Sort &amp; Filters</strong>
          <button type="button" id="isfClearBtn" style="font-size:14px;color:#dc2626;font-weight:500">Clear all</button>
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:8px">Sort Items by</div>
        <div style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
          ${[["az","Item name - A to Z"],["za","Item name - Z to A"],["qty_asc","Quantity - Low to High"],["qty_desc","Quantity - High to Low"]].map(([u,i])=>`
            <label style="display:flex;align-items:center;gap:12px;font-size:15px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfSort" value="${u}" ${m===u?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${i}</span>
            </label>`).join("")}
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:10px">Filter Items by</div>
        <div style="display:flex;align-items:center;gap:18px;margin-bottom:18px">
          ${[["all","All"],["in","In Stock"],["out","Out of Stock"]].map(([u,i])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfStock" value="${u}" ${w===u?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${i}</span>
            </label>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" id="isfApplyBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>`,onOpen:()=>{document.querySelectorAll('input[name="isfSort"]').forEach(u=>{u.onchange=()=>{u.checked&&(m=u.value)}}),document.querySelectorAll('input[name="isfStock"]').forEach(u=>{u.onchange=()=>{u.checked&&(w=u.value)}}),document.getElementById("isfClearBtn").onclick=()=>{a="az",r="all",N(),g(p)},document.getElementById("isfApplyBtn").onclick=()=>{a=m,r=w,N(),g(p)}}})}function c(p,m){const w=Math.max(0,Number(p.current_stock||0)),u=m.stock_calc==="sale"?Number(p.sale_price||0):Number(p.purchase_price||0),i=m.stock_tax==="inclusive"?1+Number(p.gst_rate||0)/100:1;return w*u*i}function o(p,m){const w=Number(p.current_stock||0),u=c(p,m);return`
      <div style="padding:14px 4px;border-bottom:1px solid #e2e8f0">
        <div class="flex-between" style="margin-bottom:10px">
          <div style="font-size:16px;font-weight:500;color:#1e293b">${l(p.name)}</div>
          <button type="button" class="invt-more-btn" data-id="${p.id}" style="background:#f1f5f9;border-radius:8px;padding:4px 10px;font-size:16px;color:#334155">•••</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px">
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Qty</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${w.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Value</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${u===0?"0":u.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Purchase Price</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${Number(p.purchase_price||0).toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Sales Price</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${Number(p.sale_price||0).toFixed(1)}</div>
          </div>
        </div>
      </div>`}function g(p){const m=$t();let w=p.filter(i=>{const E=Number(i.current_stock||0);return!(r==="in"&&E<=0||r==="out"&&E>0||n&&!String((i.name||"")+(i.sku||"")+(i.hsn_sac||"")+(i.category||"")).toLowerCase().includes(n.toLowerCase()))});w=[...w].sort((i,E)=>a==="za"?String(E.name||"").localeCompare(String(i.name||"")):a==="qty_asc"?Number(i.current_stock||0)-Number(E.current_stock||0):a==="qty_desc"?Number(E.current_stock||0)-Number(i.current_stock||0):String(i.name||"").localeCompare(String(E.name||"")));let u="";if(!w.length)u='<div class="section-card muted" style="text-align:center;margin-top:16px">No products found. Tap <strong>+</strong> to add an item.</div>';else if(s==="category"){const i={};w.forEach(E=>{const y=(E.category||"").trim()||"Uncategorized";i[y]||(i[y]=[]),i[y].push(E)}),u=Object.entries(i).map(([E,y])=>`
        <div style="margin-top:12px">
          <div style="background:#f1f5f9;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;display:flex;justify-content:space-between">
            <span>${l(E)}</span><span>${y.length}</span>
          </div>
          ${y.map(C=>o(C,m)).join("")}
        </div>`).join("")}else u=w.map(i=>o(i,m)).join("");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding-bottom:96px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px">
            <span>🔍</span>
            <input id="invtSearch" value="${l(n)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invtFilterBtn" title="Sort & Filters" style="font-size:20px;color:#334155">⏷</button>
        </div>

        <div style="display:flex;justify-content:center;margin:12px 0 6px">
          <div style="display:inline-grid;grid-template-columns:1fr 1fr;border:1px solid #334155;border-radius:4px;overflow:hidden">
            <button type="button" class="invt-seg-btn" data-vtab="all" style="padding:7px 20px;font-size:13px;font-weight:500;background:${s==="all"?"#262626":"#fff"};color:${s==="all"?"#fff":"#334155"}">All Items</button>
            <button type="button" class="invt-seg-btn" data-vtab="category" style="padding:7px 20px;font-size:13px;font-weight:500;background:${s==="category"?"#262626":"#fff"};color:${s==="category"?"#fff":"#334155"}">Category Wise</button>
          </div>
        </div>

        ${u}
      </div>
      <button type="button" id="invtFabBtn" style="position:fixed;right:20px;bottom:76px;width:54px;height:54px;border-radius:50%;background:#f5d04c;color:#111827;font-size:28px;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;z-index:20" aria-label="Add Product">+</button>`,document.getElementById("invtBackBtn").onclick=()=>A.back(),document.getElementById("invtGearBtn").onclick=()=>Ki(()=>g(p)),document.getElementById("invtFilterBtn").onclick=()=>B(p),document.getElementById("invtSearch").oninput=i=>{n=i.target.value,g(p)},e.querySelectorAll(".invt-seg-btn").forEach(i=>{i.onclick=()=>{s=i.dataset.vtab,g(p)}}),document.getElementById("invtFabBtn").onclick=()=>It(A,null,d),e.querySelectorAll(".invt-more-btn").forEach(i=>{i.onclick=()=>{const E=p.find(y=>String(y.id)===i.dataset.id);E&&Y({title:E.name,html:`
            <div style="display:flex;flex-direction:column;gap:8px">
              <button type="button" class="btn btn-outline" id="pmEditBtn">Edit Product</button>
              <button type="button" class="btn btn-outline" id="pmAdjBtn">Adjust Stock</button>
              <button type="button" class="btn btn-danger" id="pmDelBtn">Delete Product</button>
            </div>`,onOpen:()=>{document.getElementById("pmEditBtn").onclick=()=>{N(),It(A,E,d)},document.getElementById("pmAdjBtn").onclick=()=>{N(),Y({title:`Adjust Stock — ${E.name}`,html:`<form id="adjForm">
                  <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
                  <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
                  <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
                </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async y=>{y.preventDefault();const C=Object.fromEntries(new FormData(y.target).entries());await R("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(E.id),quantity_change:Number(C.qty),notes:C.reason})}),N(),k("Stock updated"),await A.reloadBoot(),d()}}})},document.getElementById("pmDelBtn").onclick=async()=>{await zA({title:"Delete Product",message:`Delete ${E.name}?`,confirmLabel:"Delete",danger:!0})&&(await R(`/api/products/${E.id}`,{method:"DELETE"}),N(),k("Product deleted"),await A.reloadBoot(),d())}}})}})}d()}function ce(e){let A=[];try{A=JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{A=[]}if(!Array.isArray(A)||!A.length){A=[{id:"cash_default",name:"Cash",type:"CASH",group:"cash_bank",balance:0}];try{JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]").forEach((s,a)=>{A.push({id:`bank_${a}_${s.account_no||a}`,name:s.bank_name||"Bank Account",type:s.account_no?`A/C ••••${String(s.account_no).slice(-4)}`:"BANK",group:"cash_bank",balance:0})})}catch{}e!=null&&e.bank_details&&A.length===1&&A.push({id:"bank_biz",name:String(e.bank_details).split(`
`)[0].slice(0,28)||"Bank Account",type:"BANK",group:"cash_bank",balance:0}),localStorage.setItem("nb_ledger_accounts",JSON.stringify(A))}return A}function Dt(e){localStorage.setItem("nb_ledger_accounts",JSON.stringify(e))}async function Vi(e,A){let n="parties",s="debtors",a="cash_bank",r="",d=[],B=[],c=Number(localStorage.getItem("nb_ledger_vseq")||"1");async function o(){const[y,C]=await Promise.all([R("/api/invoices").catch(()=>[]),R("/api/purchases").catch(()=>[])]);d=Array.isArray(y)?y:[],B=Array.isArray(C)?C:[]}function g(){var f,S;const y=(((f=A.boot)==null?void 0:f.customers)||[]).map(T=>{const I=d.filter(b=>String(b.customer_id)===String(T.id)&&b.status!=="Cancelled").reduce((b,Q)=>b+Math.max(0,Number(Q.grand_total||0)-Number(Q.paid_amount||0)),0);return{id:T.id,partyType:"customer",name:T.name,roleLabel:"Receivable",balance:I}}),C=(((S=A.boot)==null?void 0:S.suppliers)||[]).map(T=>{const I=B.filter(b=>String(b.supplier_id)===String(T.id)&&b.status!=="Cancelled").reduce((b,Q)=>b+Math.max(0,Number(Q.grand_total||0)-Number(Q.paid_amount||0)),0);return{id:T.id,partyType:"supplier",name:T.name,roleLabel:"Payable",balance:I}});return(s==="debtors"?y:s==="creditors"?C:[...y,...C]).filter(T=>!r||String(T.name||"").toLowerCase().includes(r.toLowerCase()))}function p(y){const C=document.createElement("div");C.className="ref-overlay-page",C.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="pldBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">${l(y.name)}</h2>
        </div>
        <button type="button" id="pldPrintBtn" class="btn btn-sm btn-dark">Print</button>
      </div>
      <div id="pldBody" class="ref-overlay-body" style="padding:68px 14px 24px">${iA(2)}</div>`,document.body.appendChild(C),C.querySelector("#pldBackBtn").onclick=()=>C.remove(),R(`/api/ledger?party_type=${y.partyType}&party_id=${y.id}`).catch(()=>({entries:[]})).then(v=>{const f=v.entries||v.rows||(Array.isArray(v)?v:[]),S=f.reduce((Q,h)=>Q+Number(h.debit_amount??h.debit??0),0),T=f.reduce((Q,h)=>Q+Number(h.credit_amount??h.credit??0),0),I=v.closing_balance??y.balance??0,b=C.querySelector("#pldBody");b.innerHTML=`
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px;margin-bottom:12px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>${y.roleLabel}</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong>${P(S)}</strong>
            <strong>${P(T)}</strong>
            <strong style="color:#f5c518">${P(I)}</strong>
          </div>
        </section>
        ${f.length?f.map(Q=>{const h=Number(Q.debit_amount??Q.debit??0),U=Number(Q.credit_amount??Q.credit??0);return`
            <div class="doc-card" style="margin-bottom:8px">
              <div class="doc-card-top">
                <div><div class="fw-700">${l(Q.transaction_type||Q.particulars||"Entry")}</div><div class="text-xs muted">${V(Q.entry_date||Q.date)} ${Q.voucher_no?`· ${l(Q.voucher_no)}`:""}</div></div>
                <div style="text-align:right">
                  ${h?`<div class="text-xs" style="color:#16a34a">Dr ${P(h)}</div>`:""}
                  ${U?`<div class="text-xs" style="color:#dc2626">Cr ${P(U)}</div>`:""}
                  ${Q.balance!==void 0?`<div class="fw-700 text-xs">Bal ${P(Q.balance)}</div>`:""}
                </div>
              </div>
            </div>`}).join(""):`<div class="section-card muted" style="text-align:center">No ledger entries yet for ${l(y.name)}.</div>`}`,C.querySelector("#pldPrintBtn").onclick=()=>{var h;const Q={number:`LEDGER-${y.id}`,invoice_date:X(),customer_name:y.name,taxable_total:I,grand_total:I,items:f.length?f.map(U=>({product_name:`${V(U.entry_date||U.date)} · ${U.transaction_type||U.particulars||"Entry"}`,quantity:1,unit:"-",rate:Number(U.debit_amount??U.debit??0)||Number(U.credit_amount??U.credit??0),total:Number(U.balance??0)})):[{product_name:`${y.roleLabel} Balance`,quantity:1,unit:"-",rate:I,total:I}]};wA(lA(Q,(h=A.boot)==null?void 0:h.business,"Party Ledger Statement"),`Ledger-${y.name}`)}})}function m(y){var b;const C=ce((b=A.boot)==null?void 0:b.business),v=y==="add"?"Add Money":y==="withdraw"?"Withdraw Money":"Contra Entry (Bank/Cash Transfer)",f=y==="add"?"Add Money":y==="withdraw"?"Withdraw Money":"Transfer",S=y==="add"?"₹↙":y==="withdraw"?"₹↗":"⇄",T=String(c),I=document.createElement("div");I.className="ref-overlay-page",I.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" id="atCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:18px;font-weight:500">${v}</h2>
        </div>
      </div>
      <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#f1f3f6">
        <div style="background:#fff;border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;margin-bottom:12px">
          <div><div style="font-size:12px;color:#64748b">Voucher Number</div><div style="font-size:15px;font-weight:600;margin-top:4px">${T}</div></div>
          <div style="text-align:right"><div style="font-size:12px;color:#64748b">Date</div><div style="font-size:15px;font-weight:600;margin-top:4px">📅 ${V(X())}</div></div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:14px;margin-bottom:12px">
          <div class="ref-outline-field">
            <label>${y==="add"?"Add Money In":y==="withdraw"?"Withdraw Money From":"Transfer Money from"}</label>
            <select id="atAccFrom"><option value="">Select Account</option>${C.map(Q=>`<option value="${Q.id}">${l(Q.name)} (${P(Q.balance)})</option>`).join("")}</select>
          </div>
          ${y==="contra"?`
            <div class="ref-outline-field">
              <label>Transfer Money to</label>
              <select id="atAccTo"><option value="">Select Account</option>${C.map(Q=>`<option value="${Q.id}">${l(Q.name)} (${P(Q.balance)})</option>`).join("")}</select>
            </div>`:""}
          <div class="ref-outline-field">
            <label>${y==="add"?"Add Amount":y==="withdraw"?"Withdrawal Amount":"Transfer Amount"}</label>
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
          <span>${S}</span><span>${f}</span>
        </button>
      </div>`,document.body.appendChild(I),I.querySelector("#atCloseBtn").onclick=()=>I.remove(),I.querySelector("#atSaveBtn").onclick=()=>{var M;const Q=I.querySelector("#atAccFrom").value,h=y==="contra"?I.querySelector("#atAccTo").value:"",U=Number(I.querySelector("#atAmt").value||0);if(!Q)return k("Select an account");if(y==="contra"&&(!h||h===Q))return k("Select a different destination account");if(!(U>0))return k("Enter valid amount");const F=ce((M=A.boot)==null?void 0:M.business),O=F.find(z=>z.id===Q);if(O){if(y==="add")O.balance=Number(O.balance||0)+U;else if(y==="withdraw")O.balance=Number(O.balance||0)-U;else{const z=F.find(J=>J.id===h);if(!z)return;O.balance=Number(O.balance||0)-U,z.balance=Number(z.balance||0)+U}Dt(F),c+=1,localStorage.setItem("nb_ledger_vseq",String(c)),I.remove(),k(`${f} recorded`),E()}}}function w(){Y({title:"",html:`
        <div style="text-align:center;font-size:15px;color:#475569;margin-bottom:14px">Select the Account Type you want to add</div>
        <button type="button" id="addBankAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;margin-bottom:10px">
          <span>🏛</span><span>Add Bank Account</span>
        </button>
        <button type="button" id="addCashAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500">
          <span>💵</span><span>Add Cash Account</span>
        </button>`,onOpen:()=>{const y=C=>{Y({title:C==="bank"?"Add Bank Account":"Add Cash Account",html:`<form id="newAccForm">
              <div class="field"><label>${C==="bank"?"Bank Name":"Cash Account Name"}</label><input class="input" name="name" required placeholder="${C==="bank"?"e.g. HDFC Bank":"e.g. Petty Cash"}"></div>
              ${C==="bank"?'<div class="field"><label>Account Number</label><input class="input" name="acc_no" placeholder="Optional"></div>':""}
              <div class="field"><label>Opening Balance (₹)</label><input class="input" name="balance" type="number" step="0.01" value="0"></div>
              <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
            </form>`,onOpen:()=>{document.getElementById("newAccForm").onsubmit=v=>{var T;v.preventDefault();const f=Object.fromEntries(new FormData(v.target).entries()),S=ce((T=A.boot)==null?void 0:T.business);S.push({id:`${C}_${Date.now()}`,name:f.name.trim(),type:C==="bank"?f.acc_no?`A/C ••••${f.acc_no.slice(-4)}`:"BANK":"CASH",group:a,balance:Number(f.balance||0)}),Dt(S),N(),k("Account added"),E()}}})};document.getElementById("addBankAccOptBtn").onclick=()=>{N(),y("bank")},document.getElementById("addCashAccOptBtn").onclick=()=>{N(),y("cash")}}})}function u(y,C,v=""){var T;const f=g().filter(I=>C||I.balance!==0);if(y==="csv"){const I=["Party Name,Type,Balance",...f.map(h=>`"${String(h.name).replace(/"/g,'""')}",${h.roleLabel},${h.balance.toFixed(2)}`)].join(`
`),b=new Blob([I],{type:"text/csv;charset=utf-8;"}),Q=document.createElement("a");Q.href=URL.createObjectURL(b),Q.download=`nestbooks_ledger_${X()}.csv`,Q.click(),k(v?`CSV ready for ${v}`:"Ledger CSV downloaded");return}const S={number:`LEDGER-${X()}`,invoice_date:X(),customer_name:v?`Ledger Report (${v})`:"Party Ledger Summary",taxable_total:f.reduce((I,b)=>I+b.balance,0),grand_total:f.reduce((I,b)=>I+b.balance,0),items:f.length?f.map(I=>({product_name:`${I.name} (${I.roleLabel})`,quantity:1,unit:"-",rate:I.balance,total:I.balance})):[{product_name:"No parties",quantity:1,unit:"-",rate:0,total:0}]};wA(lA(S,(T=A.boot)==null?void 0:T.business,"Ledger Summary"),`Ledger_${X()}`)}function i(y){let C="pdf";Y({title:"",html:`
        <div class="flex-between" style="margin-bottom:14px">
          <strong style="font-size:19px;color:#111827">${y==="send"?"Send Ledger":"Download Ledger"}</strong>
          <button type="button" id="ldShCloseBtn" style="background:#f1f5f9;width:30px;height:30px;border-radius:50%;font-size:16px">✕</button>
        </div>
        ${y==="send"?`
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
        ${y==="download"?`
          <div class="flex-between" style="margin-bottom:16px;gap:12px">
            <div>
              <div style="font-size:14.5px;font-weight:600;color:#111827">Include zero balance parties</div>
              <div class="text-xs muted">Parties with no outstanding amount will be added</div>
            </div>
            <label class="switch"><input type="checkbox" id="ldZeroChk" checked><span class="slider"></span></label>
          </div>`:""}
        <button type="button" class="btn btn-primary" id="ldGoBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">${y==="send"?"Send":"Download"}</button>`,onOpen:()=>{document.getElementById("ldShCloseBtn").onclick=()=>N(),document.querySelectorAll(".ld-fmt-card").forEach(v=>{v.onclick=()=>{C=v.dataset.fmt,document.querySelectorAll(".ld-fmt-card").forEach(f=>{const S=f.dataset.fmt===C;f.style.border=S?"1.5px solid #31398c":"1px solid #e2e8f0";const T=f.querySelector(".ld-fmt-dot");T.style.borderColor=S?"#31398c":"#94a3b8",T.innerHTML=S?'<span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span>':""})}}),document.getElementById("ldGoBtn").onclick=()=>{var S,T;const v=((T=(S=document.getElementById("ldRecEmail"))==null?void 0:S.value)==null?void 0:T.trim())||"",f=document.getElementById("ldZeroChk")?document.getElementById("ldZeroChk").checked:!0;N(),u(C,f,v)}}})}function E(){var b;const y=g(),C=ce((b=A.boot)==null?void 0:b.business).filter(Q=>Q.group===a&&(!r||String(Q.name).toLowerCase().includes(r.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div>
        <button type="button" id="ledMenuBtn" style="font-size:22px;color:#111827;padding:4px 8px" aria-label="Ledger options">⋮</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding:12px 0 96px">
        <div style="padding:0 16px 12px">
          <div class="ref-search-box" style="width:100%">
            <span>🔍</span>
            <input id="ledSearchInp" value="${l(r)}" placeholder="Search">
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 16px 12px">
          <button type="button" class="led-main-tab" data-mtab="parties" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${n==="parties"?"#31398c":"#e2e8f0"};color:${n==="parties"?"#fff":"#111827"}">Parties</button>
          <button type="button" class="led-main-tab" data-mtab="account" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${n==="account"?"#31398c":"#e2e8f0"};color:${n==="account"?"#fff":"#111827"}">Account</button>
        </div>

        ${n==="parties"?`
          <div style="display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["debtors","Debtors"],["creditors","Creditors"],["both","Both"]].map(([Q,h])=>`
              <button type="button" class="led-psub-btn" data-psub="${Q}" style="padding:12px 6px;font-size:14.5px;font-weight:${s===Q?"700":"500"};color:${s===Q?"#111827":"#64748b"};border-bottom:${s===Q?"3px solid #eab308":"3px solid transparent"}">${h}</button>
            `).join("")}
          </div>
          ${y.length?y.map(Q=>`
            <button type="button" class="led-party-row" data-id="${Q.id}" data-ptype="${Q.partyType}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff;text-align:left">
              <div style="font-size:15px;font-weight:500;color:#111827">${l(Q.name)}</div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">${Q.roleLabel}</div>
                <div style="font-size:14.5px;font-weight:600;color:${Q.roleLabel==="Receivable"?"#22c55e":"#dc2626"};margin-top:2px">${P(Q.balance)}</div>
              </div>
            </button>
          `).join(""):`
            <div style="padding:120px 16px;text-align:center;color:#475569;font-size:15px">
              ${s==="creditors"?"No Creditors created":s==="debtors"?"No Debtors created":"No Parties created"}
            </div>
          `}
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["cash_bank","Cash And Bank"],["other","Other Accounts"]].map(([Q,h])=>`
              <button type="button" class="led-asub-btn" data-asub="${Q}" style="padding:12px 6px;font-size:14.5px;font-weight:${a===Q?"700":"500"};color:${a===Q?"#111827":"#64748b"};border-bottom:${a===Q?"3px solid #eab308":"3px solid transparent"}">${h}</button>
            `).join("")}
          </div>
          ${C.length?C.map(Q=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff">
              <div>
                <div style="font-size:15.5px;font-weight:500;color:#111827">${l(Q.name)}</div>
                <div style="font-size:12px;color:#22c55e;font-weight:600;margin-top:3px">${l(Q.type)}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">Balance</div>
                <div style="font-size:15px;font-weight:600;color:#111827;margin-top:2px">${P(Q.balance)}</div>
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
      `}`,document.getElementById("ledBackBtn").onclick=()=>A.back(),document.getElementById("ledMenuBtn").onclick=()=>{Y({title:"Ledger Options",html:`
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn btn-outline" id="ledOptSendBtn">Send Ledger</button>
            <button type="button" class="btn btn-outline" id="ledOptDownBtn">Download Ledger</button>
          </div>`,onOpen:()=>{document.getElementById("ledOptSendBtn").onclick=()=>{N(),i("send")},document.getElementById("ledOptDownBtn").onclick=()=>{N(),i("download")}}})},document.getElementById("ledSearchInp").oninput=Q=>{r=Q.target.value,E()},e.querySelectorAll(".led-main-tab").forEach(Q=>{Q.onclick=()=>{n=Q.dataset.mtab,E()}}),e.querySelectorAll(".led-psub-btn").forEach(Q=>{Q.onclick=()=>{s=Q.dataset.psub,E()}}),e.querySelectorAll(".led-asub-btn").forEach(Q=>{Q.onclick=()=>{a=Q.dataset.asub,E()}}),e.querySelectorAll(".led-party-row").forEach(Q=>{Q.onclick=()=>{const h=y.find(U=>String(U.id)===Q.dataset.id&&U.partyType===Q.dataset.ptype);h&&p(h)}});const v=document.getElementById("ledAddPartyFab");v&&(v.onclick=()=>fe(A,()=>E(),{mode:s==="creditors"?"seller":"buyer"}));const f=document.getElementById("ledAddMoneyBtn");f&&(f.onclick=()=>m("add"));const S=document.getElementById("ledWithMoneyBtn");S&&(S.onclick=()=>m("withdraw"));const T=document.getElementById("ledContraBtn");T&&(T.onclick=()=>m("contra"));const I=document.getElementById("ledAddAccBtn");I&&(I.onclick=w)}e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div></div><div class="page-body">${iA(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>A.back(),await o(),E()}async function Wi(e,A){let n="customers",s="";async function a(){var B,c,o,g,p,m;const r=n==="customers"?((B=A.boot)==null?void 0:B.customers)||[]:n==="suppliers"?((c=A.boot)==null?void 0:c.suppliers)||[]:((o=A.boot)==null?void 0:o.products)||[],d=r.filter(w=>!s||String((w.name||"")+(w.phone||"")+(w.gstin||"")+(w.hsn_sac||"")).toLowerCase().includes(s.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((g=A.boot)==null?void 0:g.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((p=A.boot)==null?void 0:p.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((m=A.boot)==null?void 0:m.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${l(s)}" placeholder="Search ${n}...">
        ${d.length?d.map(w=>`
          <div class="doc-card mas-row-card" data-id="${w.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(w.name)}</div><div class="text-xs muted">${l(w.gstin||w.hsn_sac||w.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${P(w.sale_price)}</strong><div class="text-xs muted">Stock ${Number(w.current_stock??0)}</div></div>`:`<span class="text-xs muted">${l(w.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>A.back(),document.getElementById("masSearchInp").oninput=w=>{s=w.target.value,a()},e.querySelectorAll("[data-mtab]").forEach(w=>{w.onclick=()=>{n=w.dataset.mtab,s="",a()}}),e.querySelectorAll(".mas-row-card").forEach(w=>{w.onclick=()=>{const u=r.find(i=>String(i.id)===w.dataset.id);u&&Mt(n,u,A,a)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return fe(A,a);if(n==="products")return Le(A,a);Mt("suppliers",null,A,a)}}a()}function Mt(e,A,n,s){if(e==="products"){Y({title:A?`Edit ${A.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${l((A==null?void 0:A.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((A==null?void 0:A.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((A==null?void 0:A.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${ne.map(d=>`<option value="${d}" ${Number((A==null?void 0:A.gst_rate)??18)===d?"selected":""}>${d}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${he.map(d=>`<option ${(A==null?void 0:A.primary_unit)===d?"selected":""}>${d}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l((A==null?void 0:A.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${A?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const d=document.getElementById("masCanBtn");d&&(d.onclick=N);const B=document.getElementById("masDelBtn");B&&(B.onclick=async()=>{await R(`/api/products/${A.id}`,{method:"DELETE"}),await n.reloadBoot(),N(),k("Product deleted"),s()}),document.getElementById("masProdForm").onsubmit=async c=>{c.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(c.target).entries()));A?await R(`/api/products/${A.id}`,{method:"PUT",body:o}):await R("/api/products",{method:"POST",body:o}),await n.reloadBoot(),N(),k("Product saved"),s()}}});return}const a=e==="customers"?"/api/customers":"/api/suppliers",r=e==="customers"?"Customer":"Vendor";Y({title:A?`Edit ${r}`:`Add New ${r}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${l((A==null?void 0:A.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${l((A==null?void 0:A.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((A==null?void 0:A.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${l((A==null?void 0:A.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${CA.map(d=>{var B,c;return`<option ${d===((A==null?void 0:A.state)||((c=(B=n.boot)==null?void 0:B.business)==null?void 0:c.state)||"Maharashtra")?"selected":""}>${l(d)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${l((A==null?void 0:A.billing_address)||"")}"></div>
      <div class="row-2">
        ${A?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const d=document.getElementById("masCanBtn");d&&(d.onclick=N);const B=document.getElementById("masDelBtn");B&&(B.onclick=async()=>{await R(`${a}/${A.id}`,{method:"DELETE"}),await n.reloadBoot(),N(),k(`${r} deleted`),s()}),document.getElementById("masPartyForm").onsubmit=async c=>{c.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(c.target).entries()));A?await R(`${a}/${A.id}`,{method:"PUT",body:o}):await R(a,{method:"POST",body:o}),await n.reloadBoot(),N(),k(`${r} saved`),s()}}})}const kt=[{id:"party_sales",title:"Party Wise",sub:"(Sales)",header:"Party Report",colLabel:"Party Name",icon:"🧑‍💼",bg:"#645f59"},{id:"prod_sales",title:"Product Wise",sub:"(Sales)",header:"Product Sales Report",colLabel:"Product Name",icon:"📋",bg:"#78716c"},{id:"party_purch",title:"Party Wise",sub:"(Purchase)",header:"Party Purchase Report",colLabel:"Party Name",icon:"🏪",bg:"#64748b"},{id:"prod_purch",title:"Product Wise",sub:"(Purchase)",header:"Product Purchase Report",colLabel:"Product Name",icon:"📦",bg:"#a16207"},{id:"gst_sales",title:"GST Sales Report",sub:"",header:"GST Sales Report",colLabel:"Invoice / Party",icon:"📈",bg:"#78716c"},{id:"gst_purch",title:"Gst Purchase Report",sub:"",header:"GST Purchase Report",colLabel:"Purchase / Party",icon:"📊",bg:"#64748b"},{id:"gstr1",title:"GSTR-1",sub:"",header:"GSTR-1 Report",colLabel:"Section",icon:"🟢",bg:"#15803d"},{id:"gstr2",title:"GSTR-2",sub:"",header:"GSTR-2 Report",colLabel:"Section",icon:"🔵",bg:"#1e3a8a"},{id:"gstr3b",title:"GSTR-3B",sub:"(Coming Soon)",header:"GSTR-3B Summary",colLabel:"Particulars",icon:"📋",bg:"#a16207",soon:!0},{id:"gstr_filing",title:"GSTR Filing Report",sub:"",header:"GSTR Filing Report",colLabel:"Particulars",icon:"📑",bg:"#a16207",badge:"BETA"},{id:"dc_report",title:"Delivery Challan Report",sub:"",header:"Delivery Challan Report",colLabel:"Party / Challan",icon:"🚚",bg:"#475569"},{id:"hsn_sales",title:"HSN Wise Sales Report",sub:"",header:"HSN Wise Sales Report",colLabel:"HSN / SAC",icon:"🏷",bg:"#1d4ed8"},{id:"bulk_export",title:"Bulk Export",sub:"",header:"Bulk Export",colLabel:"Document",icon:"📤",bg:"#5b21b6"},{id:"inv_details",title:"Invoice Details Report",sub:"",header:"Invoice Details Report",colLabel:"Invoice",icon:"🧾",bg:"#0d9488"},{id:"party_inv_det",title:"Partywise Invoice Details",sub:"",header:"Partywise Invoice Details",colLabel:"Party / Invoice",icon:"👤",bg:"#78716c"},{id:"purch_details",title:"Purchase Details Report",sub:"",header:"Purchase Details Report",colLabel:"Purchase",icon:"📥",bg:"#fef2f2"},{id:"dc_details",title:"Delivery Challan Details Report",sub:"",header:"Delivery Challan Details",colLabel:"Challan",icon:"📦",bg:"#f3f4f6"},{id:"cur_stock",title:"Current Stock Report",sub:"",header:"Current Stock Report",colLabel:"Item Name",icon:"📋",bg:"#fef9c3"},{id:"tds_pay",title:"TDS Summary Payable",sub:"",header:"TDS Summary Payable",colLabel:"Party / Bill",icon:"💹",bg:"#e0f2fe"},{id:"tds_rec",title:"TDS Summary Receivable",sub:"",header:"TDS Summary Receivable",colLabel:"Party / Invoice",icon:"💹",bg:"#e0f2fe"},{id:"gst_tds",title:"GST TDS Report",sub:"",header:"GST TDS Report",colLabel:"Party / Doc",icon:"🧾",bg:"#e0f2fe",full:!0}];async function Xi(e,A){let n=null,s="grid",a="";const r=new Date;let B=new Date(r.getFullYear(),r.getMonth()-1,r.getDate()).toISOString().slice(0,10),c=X(),o=[],g=[],p=[],m=[],w=null;async function u(){const[S,T,I,b,Q]=await Promise.all([R("/api/invoices").catch(()=>[]),R("/api/purchases").catch(()=>[]),R("/api/module-records?module=delivery-challans").catch(()=>[]),R("/api/products").catch(()=>{var h;return((h=A.boot)==null?void 0:h.products)||[]}),R("/api/reports/gst").catch(()=>null)]);o=Array.isArray(S)?S:[],g=Array.isArray(T)?T:[],p=Array.isArray(I)?I:[],m=Array.isArray(b)?b:[],w=Q}function i(S){if(!S)return!0;const T=String(S).slice(0,10);return!(B&&T<B||c&&T>c)}function E(S){const T=o.filter(h=>h.status!=="Cancelled"&&i(h.invoice_date)),I=g.filter(h=>h.status!=="Cancelled"&&i(h.purchase_date)),b=p.filter(h=>i(h.record_date));let Q=[];if(S.id==="party_sales"||S.id==="party_inv_det"){const h={};T.forEach(U=>{const F=U.customer_name||"Cash Sale";h[F]=(h[F]||0)+Number(U.grand_total||0)}),Q=Object.entries(h).map(([U,F])=>({label:U,amount:F}))}else if(S.id==="party_purch"){const h={};I.forEach(U=>{const F=U.supplier_name||"Supplier";h[F]=(h[F]||0)+Number(U.grand_total||0)}),Q=Object.entries(h).map(([U,F])=>({label:U,amount:F}))}else if(S.id==="prod_sales"||S.id==="hsn_sales"){const h={};T.forEach(U=>{const F=U.number||U.customer_name||"Sale";h[F]=(h[F]||0)+Number(U.grand_total||0)}),Q=Object.entries(h).map(([U,F])=>({label:U,amount:F}))}else if(S.id==="prod_purch"||S.id==="purch_details"||S.id==="gst_purch")Q=I.map(h=>({label:`${h.supplier_name||"Supplier"} (${h.number||""})`,amount:Number(h.grand_total||0)}));else if(S.id==="dc_report"||S.id==="dc_details")Q=b.map(h=>({label:`${h.party_name||"Party"} (#${h.doc_number||h.id})`,amount:Number(h.amount||0)}));else if(S.id==="cur_stock")Q=m.map(h=>({label:`${h.name} (${Number(h.current_stock||0)} ${h.primary_unit||"PCS"})`,amount:Math.max(0,Number(h.current_stock||0))*Number(h.purchase_price||h.sale_price||0)}));else if(S.id==="gstr1"||S.id==="gstr2"||S.id==="gstr3b"||S.id==="gstr_filing"){const h=(w==null?void 0:w.outward)||{},U=(w==null?void 0:w.inward)||{},F=Number(h.cgst||0)+Number(h.sgst||0)+Number(h.igst||0),O=Number(U.cgst||0)+Number(U.sgst||0)+Number(U.igst||0);Q=[{label:"Outward CGST (Sales)",amount:Number(h.cgst||0)},{label:"Outward SGST (Sales)",amount:Number(h.sgst||0)},{label:"Outward IGST (Sales)",amount:Number(h.igst||0)},{label:"Inward CGST (Purchases)",amount:Number(U.cgst||0)},{label:"Inward SGST (Purchases)",amount:Number(U.sgst||0)},{label:"Inward IGST (Purchases)",amount:Number(U.igst||0)},{label:"Net GST Payable",amount:Number((F-O).toFixed(2))}]}else S.id==="tds_pay"||S.id==="tds_rec"||S.id==="gst_tds"?Q=(S.id==="tds_pay"?I:T).map(U=>({label:U.customer_name||U.supplier_name||U.number||"Doc",amount:Number((Number(U.taxable_total||U.grand_total||0)*.02).toFixed(2))})):Q=T.map(h=>({label:`${h.customer_name||"Party"} (${h.number||""})`,amount:Number(h.grand_total||0)}));return Q.filter(h=>!a||String(h.label).toLowerCase().includes(a.toLowerCase()))}function y(){try{return JSON.parse(localStorage.getItem("nb_prev_reports")||"[]")}catch{return[]}}function C(S){const T=y();T.unshift(S),localStorage.setItem("nb_prev_reports",JSON.stringify(T.slice(0,30)))}function v(S,T,I,b){var O,M,z,J,D;const Q=E(S),h=Q.reduce((x,G)=>x+Number(G.amount||0),0);if(C({id:Date.now(),title:S.header,datePreset:T,fmt:I,count:Q.length,total:h,createdAt:X()}),I==="excel"){const x=[`"${S.colLabel}","Amount"`,...Q.map($=>`"${String($.label).replace(/"/g,'""')}",${Number($.amount||0).toFixed(1)}`)].join(`
`),G=new Blob([x],{type:"text/csv;charset=utf-8;"}),K=document.createElement("a");K.href=URL.createObjectURL(G),K.download=`${S.id}_${X()}.csv`,K.click(),k("Excel / CSV Report downloaded");return}const U={number:`${S.id.toUpperCase()}-${X()}`,invoice_date:X(),customer_name:`${S.header} (${T})`,taxable_total:h,grand_total:h,items:Q.length?Q.map(x=>({product_name:x.label,quantity:1,unit:"-",rate:x.amount,total:x.amount})):[{product_name:"No entries",quantity:1,unit:"-",rate:0,total:0}]},F=lA(U,(O=A.boot)==null?void 0:O.business,S.header);b?gA({html:F,filename:DA("report",S.id,((z=(M=A.boot)==null?void 0:M.business)==null?void 0:z.name)||"NestBooks"),title:S.header,text:MA(S.header,((D=(J=A.boot)==null?void 0:J.business)==null?void 0:D.name)||"Nest Books"),preferWhatsApp:!0}):wA(F,S.header)}function f(){const S=y();if(s==="previous"){e.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Previous Reports</h1></div>
        </div>
        <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px)">
          ${S.length?S.map(T=>`
            <div class="ref-inv-card" style="margin-bottom:10px">
              <div class="flex-between">
                <div>
                  <div class="fw-700" style="font-size:15px">${l(T.title)}</div>
                  <div class="text-xs muted" style="margin-top:3px">${l(T.datePreset)} · ${l(String(T.fmt).toUpperCase())} · ${V(T.createdAt)}</div>
                </div>
                <div style="text-align:right">
                  <div class="fw-700">${P(T.total)}</div>
                  <div class="text-xs muted">${T.count} rows</div>
                </div>
              </div>
            </div>`).join(""):'<div style="padding:120px 16px;text-align:center;color:#64748b;font-size:16px">No reports</div>'}
        </div>`,document.getElementById("repBackBtn").onclick=()=>{s="grid",f()};return}if(s==="generate"&&n){let T="pdf",I="Previous Financial Year",b=!1;e.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${l(n.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:16px">
          <h2 style="margin:0 0 14px;font-size:20px;font-weight:700;color:#111827">Generate Report</h2>
          <div class="ref-outline-field" style="background:#fff;margin-bottom:16px">
            <label>Date Range</label>
            <select id="repDatePreset">
              ${["This Month","Last 30 Days","Current Financial Year","Previous Financial Year","All Time"].map(Q=>`<option ${Q===I?"selected":""}>${Q}</option>`).join("")}
            </select>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px">
            <button type="button" class="rep-fmt-btn" data-fmt="pdf" style="background:#fde68a;border:1.5px solid #eab308;border-radius:10px;padding:12px 14px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:600;color:#111827">
              <span class="rep-fmt-dot" style="width:16px;height:16px;border-radius:50%;border:2px solid #111827;display:inline-flex;align-items:center;justify-content:center"><span style="width:8px;height:8px;border-radius:50%;background:#111827"></span></span>
              <span style="background:#dc2626;color:#fff;font-size:9px;font-weight:800;padding:3px 5px;border-radius:4px">PDF</span>
              <span>PDF</span>
            </button>
            <button type="button" class="rep-fmt-btn" data-fmt="excel" style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;color:#111827">
              <span class="rep-fmt-dot" style="width:16px;height:16px;border-radius:50%;border:2px solid #64748b;display:inline-flex;align-items:center;justify-content:center"></span>
              <span style="background:#16a34a;color:#fff;font-size:9px;font-weight:800;padding:3px 5px;border-radius:4px">XLS</span>
              <span>Excel</span>
            </button>
          </div>

          <label style="display:flex;align-items:center;gap:10px;font-size:15px;color:#111827;margin-bottom:20px;cursor:pointer">
            <input type="checkbox" id="repWaChk" style="width:18px;height:18px;accent-color:#16a34a">
            <span style="color:#16a34a;font-size:18px">💬</span>
            <span>Send PDF in WhatsApp</span>
          </label>

          <button type="button" class="btn btn-primary" id="repGetReportBtn" style="width:100%;min-height:48px;font-size:16px;font-weight:600;border-radius:10px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">Get Report</button>

          <div style="margin-top:24px;border-top:1px solid #e2e8f0;padding-top:16px">
            <div style="font-size:15px;font-weight:600;color:#64748b;margin-bottom:12px">Previous Reports</div>
            ${S.length?S.slice(0,5).map(Q=>`
              <div style="background:#fff;border-radius:10px;padding:12px;margin-bottom:8px;border:1px solid #e2e8f0;display:flex;justify-content:space-between">
                <div><div class="fw-700 text-sm">${l(Q.title)}</div><div class="text-xs muted">${l(Q.datePreset)} · ${l(String(Q.fmt).toUpperCase())}</div></div>
                <div class="fw-700 text-sm">${P(Q.total)}</div>
              </div>`).join(""):'<div style="padding:70px 16px;text-align:center;color:#64748b;font-size:15px">No reports</div>'}
          </div>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{s="detail",f()},document.getElementById("repDatePreset").onchange=Q=>{I=Q.target.value},document.getElementById("repWaChk").onchange=Q=>{b=Q.target.checked},e.querySelectorAll(".rep-fmt-btn").forEach(Q=>{Q.onclick=()=>{T=Q.dataset.fmt,e.querySelectorAll(".rep-fmt-btn").forEach(h=>{const U=h.dataset.fmt===T;h.style.background=U?"#fde68a":"#fff",h.style.border=U?"1.5px solid #eab308":"1px solid #e2e8f0";const F=h.querySelector(".rep-fmt-dot");F.style.borderColor=U?"#111827":"#64748b",F.innerHTML=U?'<span style="width:8px;height:8px;border-radius:50%;background:#111827"></span>':""})}}),document.getElementById("repGetReportBtn").onclick=()=>{v(n,I,T,b),f()};return}if(s==="detail"&&n){const T=E(n);e.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${l(n.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:12px 14px 88px">
          <div style="background:#8c8c8c;border-radius:10px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;color:#fff;margin-bottom:14px">
            <span style="font-size:13px;font-weight:700;white-space:nowrap">FROM :</span>
            <input type="date" id="repFromInp" value="${l(B)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
            <span style="font-size:13px;font-weight:700">TO:</span>
            <input type="date" id="repToInp" value="${l(c)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
          </div>

          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px;margin-bottom:14px;background:#fff;flex:none">
            <span>🔍</span>
            <input id="repDetSearch" value="${l(a)}" placeholder="Search">
          </div>

          <div style="display:flex;justify-content:space-between;padding:6px 12px;font-size:14px;font-weight:500;color:#111827">
            <span>${l(n.colLabel)}</span>
            <span>Amount</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px">
            ${T.length?T.map(I=>`
              <div style="background:#fff;border-radius:10px;padding:16px 14px;box-shadow:0 2px 6px rgba(0,0,0,0.05);display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div style="font-size:15px;font-weight:500;color:#111827">${l(I.label)}</div>
                <div style="font-size:15px;font-weight:500;color:#111827;white-space:nowrap">${Number(I.amount||0).toFixed(1)}</div>
              </div>
            `).join(""):'<div class="section-card muted" style="text-align:center">No records in selected date range.</div>'}
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="repGenBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:8px">Generate Report</button>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{s="grid",n=null,a="",f()},document.getElementById("repFromInp").onchange=I=>{B=I.target.value,f()},document.getElementById("repToInp").onchange=I=>{c=I.target.value,f()},document.getElementById("repDetSearch").oninput=I=>{a=I.target.value,f()},document.getElementById("repGenBtn").onclick=()=>{s="generate",f()};return}e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div>
        <button type="button" id="repPrevTopBtn" style="font-size:13.5px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>🕒</span><span>Previous Reports</span></button>
      </div>
      <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:14px 12px 28px">
        <div style="text-align:center;color:#31398c;font-size:15px;font-weight:500;margin-bottom:14px">Please select the report type</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          ${kt.map(T=>`
            <button type="button" class="rep-grid-card" data-rid="${T.id}" style="position:relative;${T.full?"grid-column:1 / -1;max-width:52%;margin:0 auto;width:100%;":""}background:#fff;border-radius:10px;padding:16px 10px;box-shadow:0 2px 8px rgba(15,23,42,0.08);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">
              ${T.badge?`<span style="position:absolute;top:8px;right:8px;background:#ef4444;color:#fff;font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px">${T.badge}</span>`:""}
              <div style="width:52px;height:52px;border-radius:50%;background:${T.bg};display:flex;align-items:center;justify-content:center;font-size:24px">${T.icon}</div>
              <div style="font-size:15px;font-weight:500;color:#1e293b;line-height:1.25">${l(T.title)}</div>
              ${T.sub?`<div style="font-size:13px;color:#475569;margin-top:-4px">${l(T.sub)}</div>`:""}
            </button>
          `).join("")}
        </div>
      </div>`,document.getElementById("repBackBtn").onclick=()=>A.back(),document.getElementById("repPrevTopBtn").onclick=()=>{s="previous",f()},e.querySelectorAll(".rep-grid-card").forEach(T=>{T.onclick=()=>{const I=kt.find(b=>b.id===T.dataset.rid);if(I){if(I.soon)return k("GSTR-3B report coming soon");n=I,a="",s="detail",f()}}})}e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${iA(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>A.back(),await u(),f()}async function Zi(e,A){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${iA(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>A.back();const s=await R("/api/banking"),a=s.accounts||[],r=s.transactions||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${a.length})</h2>
          ${a.map(d=>`
            <div class="list-row">
              <div><div class="fw-700">${l(d.account_name||d.bank_name)}</div><div class="text-xs muted">${l(d.account_type||"Bank")} ${d.ifsc?`· ${l(d.ifsc)}`:""}</div></div>
              <strong>${P(d.current_balance??d.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${r.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${r.slice(0,20).map(d=>`
            <div class="list-row">
              <div><div class="fw-700">${l(d.party_name||d.description||d.txn_type)}</div><div class="text-xs muted">${V(d.txn_date)} · ${l(d.txn_type)}</div></div>
              <strong style="color:${d.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${P(d.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>A.back(),document.getElementById("bnkAddBtn").onclick=()=>{Y({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async d=>{d.preventDefault(),await R("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),N(),k("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!a.length)return k("Add an account first");Y({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${a.map(d=>`<option value="${d.id}">${l(d.account_name||d.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${X()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async d=>{d.preventDefault(),await R("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),N(),k("Transaction saved"),n()}}})}}n()}async function qi(e,A){let n="coa";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${iA(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>A.back();const[r,d,B,c]=await Promise.all([R("/api/chart-of-accounts").catch(()=>[]),R("/api/journal-entries").catch(()=>[]),R("/api/accounting-reports").catch(()=>[]),R("/api/reports/profit").catch(()=>[])]);a(Array.isArray(r)?r:r.rows||[],Array.isArray(d)?d:d.rows||[],Array.isArray(B)?B:[],Array.isArray(c)?c:[])}function a(r,d,B,c){const o=i=>r.filter(E=>String(E.account_type||E.type||"").toLowerCase()===i).reduce((E,y)=>E+Number(y.closing_balance??y.balance??0),0),g=o("asset"),p=o("liability")+o("equity"),m=o("income"),w=o("expense"),u=c.reduce((i,E)=>i+Number(E.profit||0),0)||m-w;e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${n==="journal"?"+ Journal":n==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="coa"?"active":""}" data-at="coa">Chart of Accounts (${r.length})</button>
          <button type="button" class="filter-chip ${n==="journal"?"active":""}" data-at="journal">Journal (${d.length})</button>
          <button type="button" class="filter-chip ${n==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${n==="coa"?r.length?r.slice(0,60).map(i=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(i.account_name||i.name)}</div><div class="text-xs muted">${l(i.account_group||i.type||"")} · ${l(i.account_type||"")}</div></div><strong>${P(i.closing_balance??i.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?d.length?d.slice(0,50).map(i=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(i.entry_name||i.journal_no||i.narration||"Journal")}</div><div class="text-xs muted">${l(i.journal_no||"")} · ${V(i.entry_date)}${i.debit_account_name?` · ${l(i.debit_account_name)} → ${l(i.credit_account_name||"")}`:""}</div></div><strong>${P(i.amount||i.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${P(g)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${P(p)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${P(m)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${P(w)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${u>=0?"#16a34a":"#dc2626"}">${P(u)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${B.length})</h2>
            ${B.length?B.map(i=>`
              <div class="list-row">
                <div><div class="fw-700">${l(i.report_name)}</div><div class="text-xs muted">${l(i.reference_no)} · ${l(i.date_range)}</div></div>
                <span class="chip chip-paid">${l(i.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>A.back(),e.querySelectorAll("[data-at]").forEach(i=>{i.onclick=()=>{n=i.dataset.at,a(r,d,B,c)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?Y({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async i=>{i.preventDefault(),await R("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i.target).entries()))}),N(),k("Account added"),s()}}}):n==="journal"?Y({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${r.map(i=>`<option value="${i.id}">${l(i.account_name||i.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${r.map(i=>`<option value="${i.id}">${l(i.account_name||i.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${X()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async i=>{i.preventDefault(),await R("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i.target).entries()))}),N(),k("Journal posted"),s()}}}):(await R("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${X()})`,date_range:`${X()} to ${X()}`,data:{assets:g,liabilities:p,income:m,expense:w,profitNet:u}})}),k("Accounting snapshot saved"),s())}}s()}async function As(e,A){var B;const n=((B=A.boot)==null?void 0:B.business)||{};let s=await R("/api/digital-signature/profile").catch(()=>({})),a="intro";function r(){Y({title:"Perform Digital Signature",html:`
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${l(s.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${l(s.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(s.id_type||"Aadhaar eSign")==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${s.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${s.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${l(s.masked_id||"************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,onOpen:()=>{document.getElementById("dsVerifyForm").onsubmit=async c=>{c.preventDefault();const o=Object.fromEntries(new FormData(c.target).entries());await R("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(o)}),s={...s,...o},N(),k("Digital Signature verified & saved"),a="intro",d()}}})}function d(){const c=s.signer_name||n.name||"Nest Books User",o=s.masked_id||"************ 1234",g=new Date().toString().replace(/\s*\(.*\)$/,"");if(a==="verify"){e.innerHTML=`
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
        </div>`,document.getElementById("dsVerBackBtn").onclick=()=>{a="intro",d()},document.getElementById("dsVerHelpBtn").onclick=()=>{Y({title:"Digital Signature Help",html:'<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>'})},document.getElementById("dsPerformBtn").onclick=r;return}e.innerHTML=`
      <div style="min-height:100vh;background:#f8f7f2;display:flex;flex-direction:column">
        <div style="background:linear-gradient(180deg,#d4bc70 0%,#e9dcb3 65%,#f8f7f2 100%);padding:14px 16px 18px;position:relative">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <button type="button" id="dsBackBtn" style="font-size:22px;color:#111827;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.45);display:inline-flex;align-items:center;justify-content:center">←</button>
            ${s.signer_name?'<span style="background:#dcfce7;color:#166534;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px">✓ Verified</span>':""}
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
                  <div>Name : ${l(c)}</div>
                  <div>Aadhaar No : ${l(o)}</div>
                  <div>Digitally signed via Nest Books</div>
                  <div>Date : ${l(s.signer_name?g:"Fri Jul 23 11:45:30 IST 2025")}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:14px">
              ${[["Enhanced Security","They protect documents from unauthorized alterations."],["Fraud Prevention","Digital signatures are backed by unique digital identities, making them highly secure and reducing the risk of forgery."],["Legal Validity","Digital signatures hold legal validity and are widely accepted."]].map(([p,m])=>`
                <div style="display:flex;align-items:flex-start;gap:10px">
                  <span style="color:#64748b;font-weight:700;font-size:14px;margin-top:1px">✓</span>
                  <div>
                    <div style="font-size:15px;font-weight:700;color:#1e293b">${p}</div>
                    <div style="font-size:13.5px;color:#64748b;margin-top:3px;line-height:1.45">${m}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="ref-sticky-footer" style="padding:12px 16px 14px">
          <button type="button" class="btn btn-primary" id="dsSetupStartBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${s.signer_name?"Update Digital Signature":"Set Up Digital Signature"}
          </button>
          <div style="display:flex;align-items:center;gap:10px;margin-top:10px;font-size:12px;color:#475569;line-height:1.35">
            <span style="width:20px;height:20px;border-radius:50%;background:#6b7280;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">i</span>
            <span>Always use your own Aadhaar details when performing a digital signature.</span>
          </div>
        </div>
      </div>`,document.getElementById("dsBackBtn").onclick=()=>A.back(),document.getElementById("dsSetupStartBtn").onclick=()=>{a="verify",d()}}d()}async function es(e,A){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${iA(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>A.back();const a=(await R("/api/staff")).rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(d=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(d.name)}</div><div class="text-xs muted">${l(d.mobile)} ${d.email?`· ${l(d.email)}`:""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${l(d.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${d.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${d.id}">Remove</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No staff members added yet.</div>'}
      </div>`,document.getElementById("stfBackBtn").onclick=()=>A.back();const r=(d=null)=>{Y({title:d?`Edit ${d.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${l((d==null?void 0:d.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${l((d==null?void 0:d.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${l((d==null?void 0:d.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(B=>`<option ${((d==null?void 0:d.role)||"Staff")===B?"selected":""}>${B}</option>`).join("")}</select></div>
          <div class="field"><label>${d?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async B=>{B.preventDefault();const c=Object.fromEntries(new FormData(B.target).entries());c.password||delete c.password,d?await R(`/api/staff/${d.id}`,{method:"PUT",body:JSON.stringify(c)}):await R("/api/staff",{method:"POST",body:JSON.stringify(c)}),N(),k("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>r(null),e.querySelectorAll(".stf-edit-btn").forEach(d=>{d.onclick=()=>{const B=a.find(c=>String(c.id)===d.dataset.id);B&&r(B)}}),e.querySelectorAll(".stf-del-btn").forEach(d=>{d.onclick=async()=>{await R(`/api/staff/${d.dataset.id}`,{method:"DELETE"}),k("Staff removed"),n()}})}n()}async function ts(e,A){let n="records";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${iA(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>A.back();const[r,d,B]=await Promise.all([R("/api/gst-filing/session").catch(()=>null),R("/api/gst-filing/records").catch(()=>[]),R("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);a(r,Array.isArray(d)?d:[],B)}function a(r,d,B){var o,g,p,m,w,u;const c=B.rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${r!=null&&r.gstin?`GSTIN ${l(r.gstin)} · User: ${l(r.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${r!=null&&r.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${d.length})</button>
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${c.length})</button>
        </div>
        ${n==="records"?d.length?d.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.supplier_name||i.supplier_gstin)}</div><div class="text-xs muted">${l(i.return_type)} · ${l(i.invoice_number)} · ${V(i.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${P(i.taxable_amount??i.taxable_value??0)}</strong><div class="text-xs muted">Tax ${P(i.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${i.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((o=B.summary)==null?void 0:o.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((g=B.summary)==null?void 0:g.mismatch)??((p=B.summary)==null?void 0:p.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((m=B.summary)==null?void 0:m.missing)??(((w=B.summary)==null?void 0:w.missing_in_books)??0)+(((u=B.summary)==null?void 0:u.missing_in_portal)??0)}</strong></div>
          </section>
          ${c.slice(0,40).map(i=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${l(i.supplier_name||i.supplier_gstin||"-")}</div><div class="text-xs muted">${l(i.invoice_number)} · Portal ${P(i.portal_tax||0)} vs Books ${P(i.books_tax||0)}</div></div>
                <span class="${hA(i.status==="Matched"?"Paid":"Cancelled")}">${l(i.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>A.back(),e.querySelectorAll("[data-gt]").forEach(i=>{i.onclick=()=>{n=i.dataset.gt,a(r,d,B)}}),document.getElementById("gstConnBtn").onclick=()=>{var i,E;Y({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((r==null?void 0:r.gstin)||((E=(i=A.boot)==null?void 0:i.business)==null?void 0:E.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${l((r==null?void 0:r.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async y=>{y.preventDefault(),await R("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(y.target).entries()),connected:!0})}),N(),k("GST session saved"),s()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{Y({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${X().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${X()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async i=>{i.preventDefault(),await R("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i.target).entries()))}),N(),k("Record added"),s()}}})},e.querySelectorAll(".gst-del-rec").forEach(i=>{i.onclick=async()=>{await R(`/api/gst-filing/records/${i.dataset.id}`,{method:"DELETE"}),k("Removed"),s()}})}s()}async function ns(e,A){const n=await R("/api/tax-settings");e.innerHTML=`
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
    </div>`,document.getElementById("taxBackBtn").onclick=()=>A.back(),document.getElementById("mobTaxForm").onsubmit=async s=>{s.preventDefault();const a=s.target;await R("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:a.gstin.value.trim(),pan:a.pan.value.trim(),tax_inclusive_default:a.tax_inclusive_default.checked?1:0,invoice_autosync:a.invoice_autosync.checked?1:0,terms_conditions:a.terms_conditions.value})}),k("Tax settings synced"),await A.reloadBoot()}}async function is(e,A){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${iA(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>A.back();const s=await R("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${s.length})</h1></div>
        ${s.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${s.length?s.map(r=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(r.doc_type)} · ${l(r.doc_number)}</div><div class="text-xs muted">${l(r.party_name||"-")} · Deleted ${V(r.deleted_date)}</div></div>
              <strong>${P(r.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${r.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${r.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>A.back();const a=document.getElementById("resAllBtn");a&&(a.onclick=async()=>{await R("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:s.map(r=>r.id)})}),k("All documents restored"),await A.reloadBoot(),n()}),e.querySelectorAll(".res-ok-btn").forEach(r=>{r.onclick=async()=>{await R(`/api/deleted-documents/${r.dataset.id}/restore`,{method:"POST",body:"{}"}),k("Document restored & synced"),await A.reloadBoot(),n()}}),e.querySelectorAll(".res-perm-btn").forEach(r=>{r.onclick=async()=>{await R(`/api/deleted-documents/${r.dataset.id}`,{method:"DELETE"}),k("Removed permanently"),n()}})}n()}const Ae=document.getElementById("app"),Te={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},KA=new Map;let $A=null,Ft=0;function ss(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const A=e[e.length-1],n=A.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():A.remove(),!0}const _={boot:null,activeTab:"home",screen:"home",params:{},history:[]},W={get boot(){return _.boot},getScreenState(e,A={}){return KA.has(e)||KA.set(e,{...A}),KA.get(e)},setScreenState(e,A={}){const n=KA.get(e)||{};KA.set(e,{...n,...A})},navigate(e,A={}){if(!(_.screen===e&&JSON.stringify(_.params||{})===JSON.stringify(A||{}))){const s=window.scrollY||document.documentElement.scrollTop||0;_.history.push({tab:_.activeTab,screen:_.screen,params:_.params,scrollY:s}),_.history.length>50&&_.history.shift()}["home","pay","settings"].includes(e)&&(_.activeTab=e),_.screen=e,_.params=A,Te[_.activeTab]={screen:e,params:A},$A=0,vA()},switchTab(e){if(e==="contact"){Ze(W);return}const A=Te[e]||{screen:e,params:{}};if(e!==_.activeTab||A.screen!==_.screen){const n=window.scrollY||document.documentElement.scrollTop||0;_.history.push({tab:_.activeTab,screen:_.screen,params:_.params,scrollY:n}),_.history.length>50&&_.history.shift()}_.activeTab=e,_.screen=A.screen,_.params=A.params,$A=0,vA()},back(e={}){if(sA){BA();return}if(document.getElementById("nbSheetBackdrop")){N();return}if(ss())return;const A=_.history.pop();if(A){_.activeTab=A.tab,_.screen=A.screen,_.params=A.params||{},Te[A.tab]={screen:A.screen,params:A.params||{}},$A=Number(A.scrollY||0),vA();return}if(_.screen!=="home"){_.activeTab="home",_.screen="home",_.params={},$A=0,vA();return}if(e.fromHardwareBack){const n=Date.now();n-Ft<2e3?Ue.exitApp():(Ft=n,k("Press back again to exit"))}},rerender(){vA()},async reloadBoot(){_.boot=await R("/api/bootstrap")},openDrawer(){as()},async logout(){await R("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),AA.token="",await cA.clearToken(),_.boot=null,_.history=[],KA.clear(),Be()}};function Be(){BA(),N(),Hn(Ae,{onLoginSuccess:async()=>{await W.reloadBoot(),_.activeTab="home",_.screen="home",_.history=[],vA()}})}let sA=null;function BA(){sA&&(sA.remove(),sA=null)}function as(){var B,c;BA();const e=((B=_.boot)==null?void 0:B.business)||{},A=((c=_.boot)==null?void 0:c.current_user)||{},n=e.phone||A.mobile||A.phone||"",s="width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 18px;background:#fff;color:#334155;font-size:15px;font-weight:400;text-align:left;border:0",a=o=>`<div style="padding:14px 18px 6px;font-size:13px;font-weight:500;letter-spacing:0.6px;color:#64748b">${o}</div>`,r='<div style="height:1px;background:#e5e7eb;margin:6px 0"></div>',d=(o,g,p,m="")=>`
    <button type="button" ${o} style="${s}">
      <span style="display:inline-flex;align-items:center;gap:16px">
        <span style="width:22px;text-align:center;font-size:17px;color:#334155">${g}</span>
        <span>${p}</span>
      </span>
      ${m}
    </button>`;sA=document.createElement("div"),sA.className="drawer-backdrop",sA.innerHTML=`
    <aside class="drawer-panel" style="background:#fff;color:#111827;width:78%;max-width:312px;padding:0 0 24px;overflow-y:auto;box-shadow:4px 0 24px rgba(0,0,0,0.18)">
      <button type="button" id="drawerSwitchBiz" style="width:100%;padding:22px 16px 18px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="width:54px;height:54px;border-radius:50%;background:#e6c23a;border:1.5px solid #475569;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">🧾</div>
          <div>
            ${n?`<div style="font-size:15px;font-weight:500;color:#1e293b">${l(n)}</div>`:""}
            <div style="font-size:15px;font-weight:500;color:#475569;margin-top:2px">${l(!e.name||e.name==="Nest Books"?"Free Invoice by Nest Books":e.name)}</div>
          </div>
        </div>
        <span style="font-size:16px;color:#334155">⌄</span>
      </button>

      <div style="padding-top:6px">
        ${d('data-dn="home"',"🏠","Home")}
        ${d('data-dn="dashboard"',"📊","Dashboard",'<span style="background:#ef4444;color:#fff;font-size:10px;font-weight:700;padding:3px 9px;border-radius:6px">New</span>')}
        ${d('id="drStickersBtn"',"💬","Whatsapp Stickers")}
        ${d('data-dn="settings"',"👑","Subscription")}
        ${d('id="drReferBtn"',"👥","Refer &amp; Earn")}
        ${d('data-dn="settings"',"📝","Profile Information")}
      </div>

      ${r}
      ${a("MASTERS")}
      ${d('data-dn="inventory"',"📦","Product List")}
      ${d('data-dn="masters"',"👤","Buyer List")}
      ${d('data-dn="masters"',"📦","Seller List")}

      ${r}
      ${a("HELP CENTER")}
      ${d('id="drTutorialBtn"',"▶","Tutorial Videos")}
      ${d('data-dn="contact"',"📞","Contact Us")}
      ${d('data-dn="contact"',"💬","Help Center")}

      ${r}
      ${a("GENERAL")}
      ${d('data-dn="ledgers"',"👥","Manage Accounts")}
      ${d('id="drLangBtn"',"文","Change Language")}
      ${d('id="drWebBtn"',"🌐","Our Web Panel")}
      ${d('id="drRateBtn"',"☆","Rate App")}
      ${d('id="drUpdateBtn"',"⬇","Update App",'<span style="border:1.5px solid #eab308;color:#334155;font-size:11px;font-weight:600;padding:3px 10px;border-radius:999px">Up to Date</span>')}
      ${d('data-dn="restore-deleted"',"↺","Restore Deleted Documents")}
      ${d('id="drawerLogout"',"↪","Logout")}
      ${d('id="drawerLogoutAll"',"🌐","Logout From All Device")}
    </aside>`,sA.onclick=o=>{o.target===sA&&BA()},document.body.appendChild(sA),sA.querySelectorAll("[data-dn]").forEach(o=>{o.onclick=()=>{BA(),W.navigate(o.dataset.dn)}}),sA.querySelector("#drawerSwitchBiz").onclick=()=>{BA(),ye(W)},sA.querySelector("#drStickersBtn").onclick=()=>{BA(),k("Business WhatsApp Stickers ready in Share")},sA.querySelector("#drReferBtn").onclick=()=>{BA(),openSheet({title:"Refer & Earn",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Invite fellow business owners to Nest Books and earn promo credits on every signup.</p>
        <button type="button" class="btn btn-primary" style="width:100%" onclick="navigator.clipboard?.writeText('https://nestbooks.in');document.querySelector('.sheet-backdrop')?.remove()">Copy Referral Link</button>`})},sA.querySelector("#drTutorialBtn").onclick=()=>{BA(),Ze(W)},sA.querySelector("#drLangBtn").onclick=()=>{BA(),openSheet({title:"Select Language",html:["English","తెలుగు (Telugu)","हिन्दी (Hindi)","தமிழ் (Tamil)"].map(o=>`
        <button type="button" class="btn btn-outline dr-lang-opt" data-lang="${o}" style="width:100%;margin-bottom:8px">${o}</button>`).join(""),onOpen:()=>{document.querySelectorAll(".dr-lang-opt").forEach(o=>{o.onclick=()=>{N(),k(`Language set to ${o.dataset.lang}`)}})}})},sA.querySelector("#drWebBtn").onclick=()=>{BA(),window.open("https://nestbooks.in","_blank")},sA.querySelector("#drRateBtn").onclick=()=>{BA(),k("Thank you for rating Free Invoice by Nest Books!")},sA.querySelector("#drUpdateBtn").onclick=()=>{BA(),k(`Free Invoice by Nest Books is up to date (v${ue})`)},sA.querySelector("#drawerLogout").onclick=()=>{BA(),W.logout()},sA.querySelector("#drawerLogoutAll").onclick=()=>{BA(),W.logout()}}function pe(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const Rt={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function vA(){const e=_.screen==="invoice-create"||_.screen==="quotation-create"||_.screen==="receipt-create"||_.screen==="payment-made-create"||_.screen==="digital-signature"||_.screen==="ledgers"||_.screen==="reports"||_.screen==="module-job-work"||_.screen==="einvoice-setup"||_.screen==="eway-setup"||_.screen==="autosync-sync"||_.screen==="autosync-integration";Ae.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${AA.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${_.activeTab==="home"?"active":""}" data-tab="home">${pe(dA.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${_.activeTab==="pay"?"active":""}" data-tab="pay">${pe(dA.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${_.activeTab==="settings"?"active":""}" data-tab="settings">${pe(dA.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${pe(dA.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const A=document.getElementById("retryNetBtn");A&&(A.onclick=()=>W.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(d=>{d.onclick=()=>W.switchTab(d.dataset.tab)});const n=document.getElementById("screenContent"),s=_.screen,a=()=>s==="home"?yt(n,W):s==="all-modules"?Kn(n,W):s==="dashboard"?$n(n,W):s==="pay"?Vn(n,W):s==="settings"?si(n,W):s==="help-center"?mi(n,W):s==="invoice-create"?ki(n,W,_.params):s==="invoices"?ft(n,W,"all"):s==="retail"?ft(n,W,"retail"):s==="quotations"?yi(n,W):s==="quotation-create"?Ti(n,W,_.params):s==="einvoice-setup"?Ln(n,W):s==="eway-setup"?_n(n,W):s==="autosync-sync"?Jn(n,W):s==="autosync-integration"?jn(n,W):s==="payment-receipts"?ht(n,W,"customer","Payment Receipts"):s==="receipt-create"?vt(n,W):s==="payment-made-create"?vt(n,W,{partyType:"supplier"}):s==="payments-made"?ht(n,W,"supplier","Payment Made"):s==="sales-orders"?Ii(n,W):s==="purchases"?Gi(n,W):s==="purchase-orders"?Li(n,W):s==="vendor-refund-vouchers"?Ji(n,W):s==="expenses"?ji(n,W):s==="inventory"?$i(n,W):s==="ledgers"?Vi(n,W):s==="masters"?Wi(n,W):s==="reports"?Xi(n,W):s==="banking"?Zi(n,W):s==="accounting"?qi(n,W):s==="digital-signature"?As(n,W):s==="staff"?es(n,W):s==="gst-filing"?ts(n,W):s==="tax-settings"?ns(n,W):s==="restore-deleted"?is(n,W):Rt[s]?Ci(n,W,Rt[s]):yt(n,W),r=$A;$A=null,Promise.resolve(a()).then(()=>{r!==null&&(window.scrollTo(0,r),setTimeout(()=>window.scrollTo(0,r),120))}).catch(d=>{if(k((d==null?void 0:d.message)||"Failed to load screen"),!n)return;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${l((d==null?void 0:d.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${l(AA.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const B=document.getElementById("errBackBtn"),c=document.getElementById("errBack2Btn"),o=document.getElementById("errRetryBtn");B&&(B.onclick=()=>W.back()),c&&(c.onclick=()=>W.back()),o&&(o.onclick=()=>vA())})}async function os(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function ls(){Ae&&!Ae.innerHTML.trim()&&(Ae.innerHTML='<div style="min-height:100vh;background:#171022;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center"><div style="width:68px;height:68px;border-radius:18px;background:#f5c518;color:#171022;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:26px;margin-bottom:14px">NB</div><div style="font-size:20px;font-weight:800">Free Invoice by Nest Books</div><div style="font-size:12.5px;color:#f5c518;margin-top:4px;font-weight:600">GST Invoice Manager</div></div>'),await os(),await cn(),/^http:\/\/192\.168\.1\.16:4173$/i.test(AA.serverUrl||"")&&(AA.serverUrl="https://nstbooks.flybirdmedia.online",await cA.setServerUrl(AA.serverUrl)),AA.onUnauthorized=()=>{k("Session expired — sign in again"),Be()},AA.onNetworkChange=()=>{_.boot&&vA()};try{await Bt.setStyle({style:Pe.Light}),await Bt.setBackgroundColor({color:"#F5C518"})}catch{}try{Ue.addListener("appStateChange",async({isActive:e})=>{if(e&&AA.token&&_.boot)try{_.boot=await R("/api/bootstrap",{timeoutMs:8e3}),vA()}catch{}}),Ue.addListener("backButton",()=>{W.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{ct.hide().catch(()=>{})},350),AA.token)try{_.boot=await R("/api/bootstrap",{timeoutMs:8e3}),vA()}catch(e){k((e==null?void 0:e.message)||"Please sign in"),Be()}else Be();try{await ct.hide()}catch{}}ls();export{ut as E,_e as W,IA as _,ln as b};
