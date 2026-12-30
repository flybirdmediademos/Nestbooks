(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&i(d)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();const Fn="modulepreload",Ln=function(t,e){return new URL(t,e).href},Zt={},Se=function(e,n,i){let o=Promise.resolve();if(n&&n.length>0){const d=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),c=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));o=Promise.allSettled(n.map(s=>{if(s=Ln(s,i),s in Zt)return;Zt[s]=!0;const m=s.endsWith(".css"),p=m?'[rel="stylesheet"]':"";if(!!i)for(let b=d.length-1;b>=0;b--){const a=d[b];if(a.href===s&&(!m||a.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${s}"]${p}`))return;const v=document.createElement("link");if(v.rel=m?"stylesheet":Fn,m||(v.as="script"),v.crossOrigin="",v.href=s,c&&v.setAttribute("nonce",c),document.head.appendChild(v),m)return new Promise((b,a)=>{v.addEventListener("load",b),v.addEventListener("error",()=>a(new Error(`Unable to preload CSS for ${s}`)))})}))}function l(d){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=d,window.dispatchEvent(u),!u.defaultPrevented)throw d}return o.then(d=>{for(const u of d||[])u.status==="rejected"&&l(u.reason);return e().catch(l)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Rn=t=>{const e=new Map;e.set("web",{name:"web"});const n=t.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},i=(l,d)=>{n.platforms.set(l,d)},o=l=>{n.platforms.has(l)&&(n.currentPlatform=n.platforms.get(l))};return n.addPlatform=i,n.setPlatform=o,n},On=t=>t.CapacitorPlatforms=Rn(t),wn=On(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});wn.addPlatform;wn.setPlatform;var Je;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(Je||(Je={}));class Ve extends Error{constructor(e,n,i){super(e),this.message=e,this.code=n,this.data=i}}const jn=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Mn=t=>{var e,n,i,o,l;const d=t.CapacitorCustomPlatform||null,u=t.Capacitor||{},c=u.Plugins=u.Plugins||{},s=t.CapacitorPlatforms,m=()=>d!==null?d.name:jn(t),p=((e=s==null?void 0:s.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||m,y=()=>p()!=="web",v=((n=s==null?void 0:s.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||y,b=I=>{const h=$.get(I);return!!(h!=null&&h.platforms.has(p())||g(I))},a=((i=s==null?void 0:s.currentPlatform)===null||i===void 0?void 0:i.isPluginAvailable)||b,f=I=>{var h;return(h=u.PluginHeaders)===null||h===void 0?void 0:h.find(x=>x.name===I)},g=((o=s==null?void 0:s.currentPlatform)===null||o===void 0?void 0:o.getPluginHeader)||f,B=I=>t.console.error(I),_=(I,h,x)=>Promise.reject(`${x} does not have an implementation of "${h}".`),$=new Map,T=(I,h={})=>{const x=$.get(I);if(x)return console.warn(`Capacitor plugin "${I}" already registered. Cannot register plugins twice.`),x.proxy;const k=p(),D=g(I);let E;const L=async()=>(!E&&k in h?E=typeof h[k]=="function"?E=await h[k]():E=h[k]:d!==null&&!E&&"web"in h&&(E=typeof h.web=="function"?E=await h.web():E=h.web),E),N=(G,X)=>{var H,K;if(D){const M=D==null?void 0:D.methods.find(te=>X===te.name);if(M)return M.rtype==="promise"?te=>u.nativePromise(I,X.toString(),te):(te,be)=>u.nativeCallback(I,X.toString(),te,be);if(G)return(H=G[X])===null||H===void 0?void 0:H.bind(G)}else{if(G)return(K=G[X])===null||K===void 0?void 0:K.bind(G);throw new Ve(`"${I}" plugin is not implemented on ${k}`,Je.Unimplemented)}},O=G=>{let X;const H=(...K)=>{const M=L().then(te=>{const be=N(te,G);if(be){const le=be(...K);return X=le==null?void 0:le.remove,le}else throw new Ve(`"${I}.${G}()" is not implemented on ${k}`,Je.Unimplemented)});return G==="addListener"&&(M.remove=async()=>X()),M};return H.toString=()=>`${G.toString()}() { [capacitor code] }`,Object.defineProperty(H,"name",{value:G,writable:!1,configurable:!1}),H},w=O("addListener"),S=O("removeListener"),F=(G,X)=>{const H=w({eventName:G},X),K=async()=>{const te=await H;S({eventName:G,callbackId:te},X)},M=new Promise(te=>H.then(()=>te({remove:K})));return M.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await K()},M},V=new Proxy({},{get(G,X){switch(X){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return D?F:w;case"removeListener":return S;default:return O(X)}}});return c[I]=V,$.set(I,{name:I,proxy:V,platforms:new Set([...Object.keys(h),...D?[k]:[]])}),V},A=((l=s==null?void 0:s.currentPlatform)===null||l===void 0?void 0:l.registerPlugin)||T;return u.convertFileSrc||(u.convertFileSrc=I=>I),u.getPlatform=p,u.handleError=B,u.isNativePlatform=v,u.isPluginAvailable=a,u.pluginMethodNoop=_,u.registerPlugin=A,u.Exception=Ve,u.DEBUG=!!u.DEBUG,u.isLoggingEnabled=!!u.isLoggingEnabled,u.platform=u.getPlatform(),u.isNative=u.isNativePlatform(),u},Un=t=>t.Capacitor=Mn(t),ut=Un(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),we=ut.registerPlugin;ut.Plugins;class qt{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,n){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(n);const l=this.windowListeners[e];l&&!l.registered&&this.addWindowListener(l),i&&this.sendRetainedArgumentsForEvent(e);const d=async()=>this.removeListener(e,n);return Promise.resolve({remove:d})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,i){const o=this.listeners[e];if(!o){if(i){let l=this.retainedEventArguments[e];l||(l=[]),l.push(n),this.retainedEventArguments[e]=l}return}o.forEach(l=>l(n))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:i=>{this.notifyListeners(n,i)}}}unimplemented(e="not implemented"){return new ut.Exception(e,Je.Unimplemented)}unavailable(e="not available"){return new ut.Exception(e,Je.Unavailable)}async removeListener(e,n){const i=this.listeners[e];if(!i)return;const o=i.indexOf(n);this.listeners[e].splice(o,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(i=>{this.notifyListeners(e,i)}))}}const Kt=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Xt=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Hn extends qt{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(i=>{if(i.length<=0)return;let[o,l]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");o=Xt(o).trim(),l=Xt(l).trim(),n[o]=l}),n}async setCookie(e){try{const n=Kt(e.key),i=Kt(e.value),o=`; expires=${(e.expires||"").replace("expires=","")}`,l=(e.path||"/").replace("path=",""),d=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${i||""}${o}; path=${l}; ${d};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}we("CapacitorCookies",{web:()=>new Hn});const Gn=async t=>new Promise((e,n)=>{const i=new FileReader;i.onload=()=>{const o=i.result;e(o.indexOf(",")>=0?o.split(",")[1]:o)},i.onerror=o=>n(o),i.readAsDataURL(t)}),Wn=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(o=>o.toLocaleLowerCase()).reduce((o,l,d)=>(o[l]=t[e[d]],o),{})},Vn=(t,e=!0)=>t?Object.entries(t).reduce((i,o)=>{const[l,d]=o;let u,c;return Array.isArray(d)?(c="",d.forEach(s=>{u=e?encodeURIComponent(s):s,c+=`${l}=${u}&`}),c.slice(0,-1)):(u=e?encodeURIComponent(d):d,c=`${l}=${u}`),`${i}&${c}`},"").substr(1):null,Jn=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),o=Wn(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(o.includes("application/x-www-form-urlencoded")){const l=new URLSearchParams;for(const[d,u]of Object.entries(t.data||{}))l.set(d,u);n.body=l.toString()}else if(o.includes("multipart/form-data")||t.data instanceof FormData){const l=new FormData;if(t.data instanceof FormData)t.data.forEach((u,c)=>{l.append(c,u)});else for(const u of Object.keys(t.data))l.append(u,t.data[u]);n.body=l;const d=new Headers(n.headers);d.delete("content-type"),n.headers=d}else(o.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class Qn extends qt{async request(e){const n=Jn(e,e.webFetchExtra),i=Vn(e.params,e.shouldEncodeUrlParams),o=i?`${e.url}?${i}`:e.url,l=await fetch(o,n),d=l.headers.get("content-type")||"";let{responseType:u="text"}=l.ok?e:{};d.includes("application/json")&&(u="json");let c,s;switch(u){case"arraybuffer":case"blob":s=await l.blob(),c=await Gn(s);break;case"json":c=await l.json();break;case"document":case"text":default:c=await l.text()}const m={};return l.headers.forEach((p,y)=>{m[y]=p}),{data:c,headers:m,status:l.status,url:l.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}we("CapacitorHttp",{web:()=>new Qn});const Et=we("App",{web:()=>Se(()=>import("./web-DDAEPYdL.js"),[],import.meta.url).then(t=>new t.AppWeb)}),en=we("SplashScreen",{web:()=>Se(()=>import("./web-D0c9gvUf.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var Nt;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Nt||(Nt={}));var tn;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(tn||(tn={}));const nn=we("StatusBar"),an=we("Network",{web:()=>Se(()=>import("./web-DtZBfBfV.js"),[],import.meta.url).then(t=>new t.NetworkWeb)}),Ft=we("Preferences",{web:()=>Se(()=>import("./web-DmCsRPfe.js"),[],import.meta.url).then(t=>new t.PreferencesWeb)});async function ot(t,e){const n=e==null?"":String(e);try{await Ft.set({key:t,value:n})}catch{localStorage.setItem(t,n)}}async function st(t,e=""){try{const{value:n}=await Ft.get({key:t});return n??e}catch{return localStorage.getItem(t)??e}}async function Yn(t){try{await Ft.remove({key:t})}catch{localStorage.removeItem(t)}}function Lt(){var t,e;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((e=(t=window.Capacitor)==null?void 0:t.isNativePlatform)!=null&&e.call(t))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const de={getServerUrl:()=>st("nb_server_url",Lt()),setServerUrl:t=>ot("nb_server_url",String(t||"").trim().replace(/\/+$/,"")),getToken:()=>st("nb_auth_token",""),setToken:t=>ot("nb_auth_token",t),clearToken:()=>Yn("nb_auth_token"),getBusinessId:()=>st("nb_business_id",""),setBusinessId:t=>ot("nb_business_id",t?String(t):""),getLastIdentifier:()=>st("nb_last_identifier",""),setLastIdentifier:t=>ot("nb_last_identifier",t||"")},Z={serverUrl:Lt(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function Zn(){Z.serverUrl=await de.getServerUrl(),Z.token=await de.getToken(),Z.businessId=await de.getBusinessId();try{const t=await an.getStatus();Z.online=!!t.connected,an.addListener("networkStatusChange",e=>{Z.online=!!e.connected,Z.onNetworkChange&&Z.onNetworkChange(Z.online)})}catch{Z.online=typeof navigator<"u"?navigator.onLine:!0}}function qe(t){return t?/^https?:\/\/|^data:/i.test(t)?t:`${Z.serverUrl}${t.startsWith("/")?"":"/"}${t}`:""}async function C(t,e={}){const n=Z.serverUrl||Lt(),i={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...e.headers||{}};Z.token&&(i.Authorization=`Bearer ${Z.token}`),Z.businessId&&(i["X-Business-Id"]=String(Z.businessId));const o=Number(e.timeoutMs||15e3),l=new AbortController,d=setTimeout(()=>l.abort(),o);let u;try{u=await fetch(`${n}${t}`,{cache:"no-store",...e,headers:i,signal:l.signal})}catch(s){throw(s==null?void 0:s.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(d)}const c=await u.json().catch(()=>({}));if(u.status===401&&!e.skipAuthRedirect)throw Z.token="",await de.clearToken(),Z.onUnauthorized&&Z.onUnauthorized(),new Error(c.error||"Session expired. Please sign in again.");if(!u.ok)throw new Error(c.error||`Request failed (${u.status})`);return c}async function Kn(t){const e=String(t||"").trim().replace(/\/+$/,""),n=new AbortController,i=setTimeout(()=>n.abort(),1e4);try{const o=await fetch(`${e}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}catch(o){throw(o==null?void 0:o.name)==="AbortError"?new Error("Connection timed out (10s)"):o}finally{clearTimeout(i)}}const mt="1.0.12",he={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Xn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Be=["Andhra Pradesh","Andhra Pradesh (New)","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Lakshadweep","Puducherry"],wt=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],tt=[0,5,12,18,28],ea=we("Browser",{web:()=>Se(()=>import("./web-BMsBD4HQ.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),ta=we("Share",{web:()=>Se(()=>import("./web-BGES56sH.js"),[],import.meta.url).then(t=>new t.ShareWeb)});var Pt;(function(t){t.Documents="DOCUMENTS",t.Data="DATA",t.Library="LIBRARY",t.Cache="CACHE",t.External="EXTERNAL",t.ExternalStorage="EXTERNAL_STORAGE"})(Pt||(Pt={}));var on;(function(t){t.UTF8="utf8",t.ASCII="ascii",t.UTF16="utf16"})(on||(on={}));const na=we("Filesystem",{web:()=>Se(()=>import("./web-CHXhewt_.js"),[],import.meta.url).then(t=>new t.FilesystemWeb)});var ze;(function(t){t.Prompt="PROMPT",t.Camera="CAMERA",t.Photos="PHOTOS"})(ze||(ze={}));var Ze;(function(t){t.Rear="REAR",t.Front="FRONT"})(Ze||(Ze={}));var Ct;(function(t){t.Uri="uri",t.Base64="base64",t.DataUrl="dataUrl"})(Ct||(Ct={}));class _n extends qt{async getPhoto(e){return new Promise(async(n,i)=>{if(e.webUseInput||e.source===ze.Photos)this.fileInputExperience(e,n,i);else if(e.source===ze.Prompt){let o=document.querySelector("pwa-action-sheet");o||(o=document.createElement("pwa-action-sheet"),document.body.appendChild(o)),o.header=e.promptLabelHeader||"Photo",o.cancelable=!1,o.options=[{title:e.promptLabelPhoto||"From Photos"},{title:e.promptLabelPicture||"Take Picture"}],o.addEventListener("onSelection",async l=>{l.detail===0?this.fileInputExperience(e,n,i):this.cameraExperience(e,n,i)})}else this.cameraExperience(e,n,i)})}async pickImages(e){return new Promise(async(n,i)=>{this.multipleFileInputExperience(n,i)})}async cameraExperience(e,n,i){if(customElements.get("pwa-camera-modal")){const o=document.createElement("pwa-camera-modal");o.facingMode=e.direction===Ze.Front?"user":"environment",document.body.appendChild(o);try{await o.componentOnReady(),o.addEventListener("onPhoto",async l=>{const d=l.detail;d===null?i(new Ve("User cancelled photos app")):d instanceof Error?i(d):n(await this._getCameraPhoto(d,e)),o.dismiss(),document.body.removeChild(o)}),o.present()}catch{this.fileInputExperience(e,n,i)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(e,n,i)}fileInputExperience(e,n,i){let o=document.querySelector("#_capacitor-camera-input");const l=()=>{var d;(d=o.parentNode)===null||d===void 0||d.removeChild(o)};o||(o=document.createElement("input"),o.id="_capacitor-camera-input",o.type="file",o.hidden=!0,document.body.appendChild(o),o.addEventListener("change",d=>{const u=o.files[0];let c="jpeg";if(u.type==="image/png"?c="png":u.type==="image/gif"&&(c="gif"),e.resultType==="dataUrl"||e.resultType==="base64"){const s=new FileReader;s.addEventListener("load",()=>{if(e.resultType==="dataUrl")n({dataUrl:s.result,format:c});else if(e.resultType==="base64"){const m=s.result.split(",")[1];n({base64String:m,format:c})}l()}),s.readAsDataURL(u)}else n({webPath:URL.createObjectURL(u),format:c}),l()}),o.addEventListener("cancel",d=>{i(new Ve("User cancelled photos app")),l()})),o.accept="image/*",o.capture=!0,e.source===ze.Photos||e.source===ze.Prompt?o.removeAttribute("capture"):e.direction===Ze.Front?o.capture="user":e.direction===Ze.Rear&&(o.capture="environment"),o.click()}multipleFileInputExperience(e,n){let i=document.querySelector("#_capacitor-camera-input-multiple");const o=()=>{var l;(l=i.parentNode)===null||l===void 0||l.removeChild(i)};i||(i=document.createElement("input"),i.id="_capacitor-camera-input-multiple",i.type="file",i.hidden=!0,i.multiple=!0,document.body.appendChild(i),i.addEventListener("change",l=>{const d=[];for(let u=0;u<i.files.length;u++){const c=i.files[u];let s="jpeg";c.type==="image/png"?s="png":c.type==="image/gif"&&(s="gif"),d.push({webPath:URL.createObjectURL(c),format:s})}e({photos:d}),o()}),i.addEventListener("cancel",l=>{n(new Ve("User cancelled photos app")),o()})),i.accept="image/*",i.click()}_getCameraPhoto(e,n){return new Promise((i,o)=>{const l=new FileReader,d=e.type.split("/")[1];n.resultType==="uri"?i({webPath:URL.createObjectURL(e),format:d,saved:!1}):(l.readAsDataURL(e),l.onloadend=()=>{const u=l.result;n.resultType==="dataUrl"?i({dataUrl:u,format:d,saved:!1}):i({base64String:u.split(",")[1],format:d,saved:!1})},l.onerror=u=>{o(u)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new _n;const aa=we("Camera",{web:()=>new _n}),r=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Q=()=>new Date().toISOString().slice(0,10);function Fe(t,e){const n=new Date(t||Q());return n.setDate(n.getDate()+Number(e||0)),n.toISOString().slice(0,10)}function z(t,e="₹"){const n=Number(t||0),i=n<0?"-":"",o=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${i}${e}${o}`}function lt(t,e="₹"){const n=Number(t||0);return n===0?`${e}0`:z(n,e)}function W(t){if(!t)return"-";const e=String(t).match(/^(\d{4})-(\d{2})-(\d{2})/);return e?`${e[3]}-${e[2]}-${e[1]}`:String(t)}function _e(t){const e=String(t||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(e)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(e)?"chip chip-cancelled":["draft"].includes(e)?"chip chip-draft":"chip chip-unpaid"}let sn;function P(t){const e=document.getElementById("nbToast");e&&(e.textContent=t,e.classList.add("show"),clearTimeout(sn),sn=setTimeout(()=>e.classList.remove("show"),2600))}function ae(t=3){return Array.from({length:t}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function R({title:t="",html:e="",center:n=!1,onOpen:i=null}){q();const o=document.createElement("div");o.id="nbSheetBackdrop",o.className=`sheet-backdrop ${n?"center":""}`,o.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${t?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${r(t)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${e}</div>
    </div>`,o.addEventListener("click",d=>{d.target===o&&q()}),document.body.appendChild(o);const l=document.getElementById("nbSheetCloseBtn");return l&&(l.onclick=q),i&&i(o),o}function q(){const t=document.getElementById("nbSheetBackdrop");t&&t.remove()}function Le({title:t,message:e,confirmLabel:n="Confirm",danger:i=!1}){return new Promise(o=>{R({title:t,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${r(e)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${i?"btn-danger":"btn-dark"}" id="nbConfirmOk">${r(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{q(),o(!1)},document.getElementById("nbConfirmOk").onclick=()=>{q(),o(!0)}}})})}async function xe(t){var e;if(t)try{if(/^(tel:|mailto:|upi:|whatsapp:)/i.test(t)||/^https?:\/\/wa\.me\//i.test(t)){if((e=window.NestBooksNative)!=null&&e.openExternal){window.NestBooksNative.openExternal(t);return}if(!/^https?:/i.test(t)){window.location.href=t;return}}await ea.open({url:t})}catch{window.open(t,"_blank")}}function ve(t,e="Nest Books Document"){var i;if((i=window.NestBooksNative)!=null&&i.printHtml){window.NestBooksNative.printHtml(t,e);return}const n=window.open("","_blank");n?(n.document.write(t),n.document.close(),setTimeout(()=>n.print(),300)):P("Print preview opened")}function Ie(t="invoice",e="",n=""){return`${([t,e,n].map(l=>String(l||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function Ee(t="",e=""){const n=String(t||e||"Customer").trim(),i=String(e||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${i} - GST Invoice Manager.`}async function ia(t){var l;const[{jsPDF:e},n]=await Promise.all([Se(()=>import("./jspdf.es.min-vOnUaE4-.js").then(d=>d.j),[],import.meta.url),Se(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),i=n.default||n,o=document.createElement("iframe");o.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(o);try{await new Promise(_=>{let $=!1;const T=()=>{$||($=!0,_())};o.onload=T;const A=o.contentDocument;A&&(A.open(),A.write(t),A.close()),setTimeout(T,180)});const d=o.contentDocument,u=Array.from((d==null?void 0:d.images)||[]);u.length&&await Promise.race([Promise.all(u.map(_=>_.complete?Promise.resolve():new Promise($=>{_.onload=$,_.onerror=$}))),new Promise(_=>setTimeout(_,1500))]),await new Promise(_=>setTimeout(_,60));const c=(d==null?void 0:d.querySelector(".sheet"))||(d==null?void 0:d.body),s=Math.max((c==null?void 0:c.scrollHeight)||1123,((l=d==null?void 0:d.body)==null?void 0:l.scrollHeight)||1123);o.style.height=`${s+40}px`;const m=await i(c,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:s+40}),p=new e({orientation:"portrait",unit:"pt",format:"a4"}),y=p.internal.pageSize.getWidth(),v=p.internal.pageSize.getHeight(),b=16,a=y-b*2,f=v-b*2,g=Math.floor(m.width*f/a);if(m.height<=Math.round(g*1.06)){const _=Math.min(1,g/m.height),$=a*_,T=m.height*a/m.width*_,A=b+(a-$)/2;p.addImage(m.toDataURL("image/jpeg",.94),"JPEG",A,b,$,T,void 0,"FAST")}else{let _=0,$=0;const T=Math.round(m.width*.03);for(;_<m.height;){const A=m.height-_;if($>0&&A<=T)break;const I=Math.min(g,A),h=document.createElement("canvas");h.width=m.width,h.height=I;const x=h.getContext("2d");x.fillStyle="#ffffff",x.fillRect(0,0,h.width,h.height),x.drawImage(m,0,_,m.width,I,0,0,m.width,I),$>0&&p.addPage();const k=I*a/m.width;p.addImage(h.toDataURL("image/jpeg",.94),"JPEG",b,b,a,k,void 0,"FAST"),_+=I,$+=1}}const B=p.output("datauristring");return String(B||"").split(",")[1]||""}finally{o.remove()}}function nt(t,e,{showZoomToggle:n=!0,compact:i=!1,onHeightChange:o=null}={}){if(!t)return()=>{};const l=794;let d=!1,u=1100;t.innerHTML=`
    ${n?`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;padding:0 2px">
        <span style="font-size:11.5px;font-weight:600;color:#475569">A4 Print Preview</span>
        <div style="display:inline-flex;background:#cbd5e1;border-radius:999px;padding:2px;gap:2px">
          <button type="button" data-pzoom="fit" style="border:0;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;background:#171022;color:#fff">Fit Page</button>
          <button type="button" data-pzoom="full" style="border:0;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;background:transparent;color:#334155">100% Zoom</button>
        </div>
      </div>
    `:""}
    <div data-pdf-scroll style="width:100%;max-width:100%;min-width:0;box-sizing:border-box;${i?"overflow:hidden;":"flex:1;min-height:0;overflow:auto;"}">
      <div data-pdf-paper style="position:relative;width:100%;margin:${d?"0":"0 auto"};background:#fff;border-radius:${i?"4px":"6px"};box-shadow:${i?"none":"0 4px 16px rgba(15,23,42,0.14)"};overflow:hidden;">
        <iframe data-pdf-frame title="Document PDF Preview" scrolling="no" style="position:absolute;top:0;left:0;width:${l}px;height:${u}px;border:0;background:#fff;transform-origin:top left;pointer-events:none;"></iframe>
      </div>
    </div>`;const c=t.querySelector("[data-pdf-scroll]"),s=t.querySelector("[data-pdf-paper]"),m=t.querySelector("[data-pdf-frame]"),p=t.querySelector('[data-pzoom="fit"]'),y=t.querySelector('[data-pzoom="full"]');function v(){if(!s||!m||!t.isConnected)return;const f=(c==null?void 0:c.clientWidth)||t.clientWidth||(window.innerWidth||360)-24,g=Math.max(240,(window.innerWidth||f)-16),B=Math.max(240,i?f:Math.min(f,g)),_=d?1:Math.min(i?.48:1.05,B/l),$=Math.round(l*_),T=Math.round(u*_);m.style.height=`${u}px`,m.style.transform=`scale(${_})`,s.style.width=`${$}px`,s.style.height=`${T}px`,s.style.margin=$<=B?"0 auto":"0",p&&y&&(p.style.background=d?"transparent":"#171022",p.style.color=d?"#334155":"#fff",y.style.background=d?"#171022":"transparent",y.style.color=d?"#fff":"#334155"),o&&o(T)}m.onload=()=>{var f,g;try{const B=m.contentDocument,_=B==null?void 0:B.querySelector(".sheet");u=Math.max(980,Number(((f=B==null?void 0:B.documentElement)==null?void 0:f.scrollHeight)||0),Number(((g=B==null?void 0:B.body)==null?void 0:g.scrollHeight)||0),Number((_==null?void 0:_.scrollHeight)||0))+10}catch{}v()},p&&y&&(p.onclick=()=>{d=!1,v()},y.onclick=()=>{d=!0,v()}),m.srcdoc=e,v();const b=requestAnimationFrame(()=>v()),a=()=>v();return window.addEventListener("resize",a),()=>{cancelAnimationFrame(b),window.removeEventListener("resize",a)}}async function me({html:t,filename:e="invoice.pdf",title:n="Invoice PDF",text:i="",phone:o="",preferWhatsApp:l=!1}){var d,u,c,s;try{P("Generating PDF...");const m=e.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),p=await ia(t);if(!p)throw new Error("Empty PDF output");if(Number(((u=(d=window.NestBooksNative)==null?void 0:d.getBridgeVersion)==null?void 0:u.call(d))||0)>=2&&((c=window.NestBooksNative)!=null&&c.sharePdfBase64)){window.NestBooksNative.sharePdfBase64(p,m,i||"",o||"",!!l);return}try{const v=await na.writeFile({path:m,data:p,directory:Pt.Cache});await ta.share({title:n,text:i,url:v.uri,dialogTitle:l?"Send PDF via WhatsApp":n});return}catch(v){if(/cancel/i.test(String((v==null?void 0:v.message)||"")))return;if((s=window.NestBooksNative)!=null&&s.sharePdfBase64){window.NestBooksNative.sharePdfBase64(p,m,i||"","",!1);return}const b=atob(p),a=new Uint8Array(b.length);for(let _=0;_<b.length;_+=1)a[_]=b.charCodeAt(_);const f=new Blob([a],{type:"application/pdf"}),g=URL.createObjectURL(f),B=document.createElement("a");B.href=g,B.download=m,document.body.appendChild(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(g),5e3),l?bt(i||n,o):P(`Saved ${m}`)}}catch(m){P((m==null?void 0:m.message)||"Could not create PDF, sharing text instead"),l&&bt(i||n,o)}}function bt(t,e=""){const n=String(e||"").replace(/\D/g,""),i=n.length===10?`91${n}`:n,o=i?`https://wa.me/${i}?text=${encodeURIComponent(t)}`:`https://wa.me/?text=${encodeURIComponent(t)}`;xe(o)}function kn({to:t="",subject:e="",body:n=""}){const i=`mailto:${encodeURIComponent(t)}?subject=${encodeURIComponent(e)}&body=${encodeURIComponent(n)}`;xe(i)}async function Oe(){try{const t=await aa.getPhoto({quality:75,allowEditing:!1,resultType:Ct.DataUrl,source:ze.Prompt});return{dataBase64:t.dataUrl,filename:`photo_${Date.now()}.${t.format||"jpeg"}`}}catch{return new Promise(t=>{const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var o;const n=(o=e.files)==null?void 0:o[0];if(!n)return t(null);const i=new FileReader;i.onload=()=>t({dataBase64:i.result,filename:n.name}),i.readAsDataURL(n)},e.click()})}}function Te(t,e){if(!e||e==="all")return!0;if(!t)return!1;const n=String(t).slice(0,10),i=Q();return e==="today"?n===i:e==="month"?n.slice(0,7)===i.slice(0,7):e==="30d"?n>=Fe(i,-30):!0}function ft({title:t="Select",items:e=[],labelFn:n=d=>d.name||"",subFn:i=()=>"",placeholder:o="Type to search...",onSelect:l}){const d=document.getElementById("nbPickerBackdrop");d&&d.remove();const u=document.createElement("div");u.id="nbPickerBackdrop",u.className="sheet-backdrop",u.style.zIndex="10002",u.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${r(t)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${r(o)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(u);const c=()=>u.remove();u.addEventListener("click",y=>{y.target===u&&c()}),document.getElementById("nbPickerCloseBtn").onclick=c;const s=document.getElementById("nbPickerList"),m=document.getElementById("nbPickerQuery");function p(y=""){const v=y.trim().toLowerCase(),b=e.filter(a=>v?`${n(a)} ${i(a)}`.toLowerCase().includes(v):!0).slice(0,60);s.innerHTML=b.length?b.map((a,f)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${f}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${r(n(a))}</div>
          ${i(a)?`<div class="text-xs muted">${r(i(a))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',s.querySelectorAll(".nb-pick-item").forEach(a=>{a.onclick=()=>{const f=b[Number(a.dataset.idx)];c(),f&&l&&l(f)}})}m.oninput=y=>p(y.target.value),p(""),setTimeout(()=>m.focus(),50)}const oa=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,sa=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,la=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,ra=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,da=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,ca=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,pa=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,ua=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,ma=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,ba=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,fa=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,ya=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,va=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,ga=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,ha=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,xa=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,wa=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,_a=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,ka=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,$a=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,Ba=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,j={invoices:oa,retail:sa,quotation:la,einvoice:ra,eway:da,autosync:ca,proforma:pa,receipts:ua,debitnote:ma,creditnote:ba,challan:fa,purchases:ya,paymentsMade:va,digitalSign:ga,inventory:ha,ledgers:xa,reports:wa,expenses:_a,jobWork:ka,payShop:$a,payTax:Ba};function yt(t,e){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${t}" alt="${e}"></div>`}function kt(t,e){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${t}" alt="${e}"></div>`}function $t(t,e="#EFF6FF",n="#2563EB",i=""){return`<div class="tile-icon ${i}" style="background:${e};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t}</svg>
  </div>`}const re={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'};function Sa(t,{onLoginSuccess:e}){let n="login";async function i(){const o=await de.getLastIdentifier();t.innerHTML=`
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
                  <input class="input" name="identifier" value="${r(o||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${r(Z.serverUrl)}</strong><br>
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
            Free Invoice by Nest Books v${mt} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",i()},document.getElementById("tabRegBtn").onclick=()=>{n="register",i()},document.getElementById("serverCfgBtn").onclick=()=>$n(i);const l=document.getElementById("loginForm");l&&(l.onsubmit=async u=>{var s;u.preventDefault();const c=document.getElementById("loginSubmitBtn");c.disabled=!0,c.textContent="Signing in...";try{const m=Object.fromEntries(new FormData(l).entries()),p=await C("/api/auth/login",{method:"POST",body:JSON.stringify(m),skipAuthRedirect:!0});Z.token=p.token,Z.businessId=String(((s=p.user)==null?void 0:s.business_id)||""),await de.setToken(p.token),await de.setBusinessId(Z.businessId),await de.setLastIdentifier(m.identifier),P(`Welcome, ${p.user.name}`),await e()}catch(m){P(m.message)}finally{c.disabled=!1,c.textContent="Sign In to Nest Books"}});const d=document.getElementById("registerForm");d&&(d.onsubmit=async u=>{var s;u.preventDefault();const c=document.getElementById("regSubmitBtn");c.disabled=!0,c.textContent="Creating account...";try{const m=Object.fromEntries(new FormData(d).entries()),p=await C("/api/auth/register",{method:"POST",body:JSON.stringify(m),skipAuthRedirect:!0});Z.token=p.token,Z.businessId=String(((s=p.user)==null?void 0:s.business_id)||""),await de.setToken(p.token),await de.setBusinessId(Z.businessId),await de.setLastIdentifier(m.email||m.mobile),P("Account created"),await e()}catch(m){P(m.message)}finally{c.disabled=!1,c.textContent="Create Nest Books Account"}})}i()}function $n(t=null){R({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${r(Z.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Xn.map(e=>`<button type="button" class="filter-chip srv-preset" data-url="${r(e.url)}">${r(e.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const e=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(i=>{i.onclick=()=>{e.value=i.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const i=await Kn(e.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${r(i.version||"1.0.0")})</span>`}catch(i){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${r(i.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const i=e.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(i))return P("Enter a valid http:// or https:// URL");Z.serverUrl=i,await de.setServerUrl(i),q(),P("Server URL saved"),t&&t()}}})}function at(t,e="einvoice"){var i,o;const n=((o=(i=t.boot)==null?void 0:i.business)==null?void 0:o.id)||"1";return e==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function Bn(t){try{return!!localStorage.getItem(at(t,"einvoice"))}catch{return!1}}function Sn(t){try{return!!localStorage.getItem(at(t,"eway"))}catch{return!1}}function Xe(){R({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{q(),xe(he.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{q(),xe(he.whatsappUrl)}}})}function In(t,{title:e,targetScreen:n}){R({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${e}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${j.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${j.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{q(),t.navigate(n)}}})}function En(t){In(t,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Nn(t){In(t,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function At(t,e,n,i){return`
    <form class="portal-login-form" data-suffix="${t}" style="width:100%;max-width:400px;background:#fff;border-radius:18px;padding:22px 18px 20px;box-shadow:0 10px 28px rgba(0,0,0,0.12);text-align:center;margin:0 auto">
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

      <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#1f2937">${r(e)}</h2>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-gstin" value="${r(n)}" placeholder="GSTIN" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
      </div>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-user" value="${r(i)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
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
    </form>`}function Pn(t,e,n,i,o){document.getElementById("portalBackBtn").onclick=()=>e.back(),document.getElementById("portalHelpBtn").onclick=()=>Xe(),t.querySelectorAll(".p-call-help").forEach(l=>{l.onclick=()=>Xe()}),t.querySelectorAll(".p-toggle-pass").forEach(l=>{l.onclick=()=>{const d=l.parentElement.querySelector(".p-pass");d&&(d.type=d.type==="password"?"text":"password")}}),t.querySelectorAll(".portal-login-form").forEach(l=>{l.onsubmit=d=>{d.preventDefault();const u=l.querySelector(".p-gstin").value.trim().toUpperCase(),c=l.querySelector(".p-user").value.trim(),s=l.querySelector(".p-pass").value;if(u.length<15)return P("Enter a valid 15-character GSTIN");if(!c||!s)return P("Enter Username and Password");localStorage.setItem(at(e,n),JSON.stringify({gstin:u,username:c,linkedAt:new Date().toISOString()})),P(o),e.navigate(i)}})}function Ia(t,e){var o;const n=((o=e.boot)==null?void 0:o.business)||{};let i={};try{i=JSON.parse(localStorage.getItem(at(e,"einvoice"))||"{}")}catch{i={}}t.innerHTML=`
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
        ${At("einv","E-Invoice System Login",i.gstin||n.gstin||"",i.username||"")}
      </div>
    </div>`,Pn(t,e,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function Ea(t,e){var l;const n=((l=e.boot)==null?void 0:l.business)||{};let i={};try{i=JSON.parse(localStorage.getItem(at(e,"eway"))||"{}")}catch{i={}}const o=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];t.innerHTML=`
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
        ${At("ewb1","E-way Bill System Login",i.gstin||n.gstin||"",i.username||"")}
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
          ${o.map(([d,u,c,s])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${s?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${s}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${c};display:grid;place-items:center;font-size:28px">${d}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${u}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${At("ewb2","E-way Bill System Login",i.gstin||n.gstin||"",i.username||"")}
      </div>
    </div>`,Pn(t,e,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function Cn(t=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${t?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${r(t)}</div>`:""}
      </div>
    </div>`}function Na(t,e){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];t.innerHTML=`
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
          ${Cn()}
          <h2 style="margin:6px 0 6px;font-size:18px;font-weight:700;color:#111827">Bharat Connect Sync</h2>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            Send Invoices Instantly and Sync Real-Time Status Updates
          </p>

          <div style="display:flex;flex-direction:column;gap:18px">
            ${n.map(([i,o,l])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${i}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${o}</div>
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>e.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Xe(),document.getElementById("bcSetupNowBtn").onclick=()=>e.navigate("autosync-integration")}function Pa(t,e){var u,c;const n=((u=e.boot)==null?void 0:u.business)||{},i=((c=e.boot)==null?void 0:c.current_user)||{},o=n.phone||i.mobile||i.email||"Business Account";t.innerHTML=`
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
          ${Cn("For Business")}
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
              <div style="font-size:15px;font-weight:700;color:#111827">${r(o)}</div>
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>e.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Xe(),document.getElementById("bcTermsLink").onclick=s=>{s.preventDefault(),s.stopPropagation(),R({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>q()}})};const l=document.getElementById("bcAgreeChk"),d=document.getElementById("bcProceedBtn");l.onchange=()=>{d.disabled=!l.checked,d.style.opacity=l.checked?"1":"0.55"},d.onclick=async()=>{if(l.checked){d.disabled=!0,d.textContent="Connecting...";try{await C("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await e.reloadBoot(),P("Bharat Connect Autosync enabled"),e.navigate("tax-settings")}catch(s){P(s.message||"Could not enable Autosync"),d.disabled=!1,d.textContent="Proceed"}}}}async function ln(t,e){var u;const n=((u=e.boot)==null?void 0:u.business)||{},i=!!(n.gstin||"").trim(),o=[{label:"e-Invoice",screen:"module-einvoice",img:j.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:j.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:j.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:j.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:j.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:j.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:j.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:j.challan}],l=[{label:"Purchases",screen:"purchases",img:j.purchases},{label:"Payments Made",screen:"payments-made",img:j.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:j.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:j.inventory},{label:"Ledgers",screen:"ledgers",img:j.ledgers},{label:"Reports",screen:"reports",img:j.reports},{label:"Expenses",screen:"expenses",img:j.expenses},{label:"Job Work",screen:"module-job-work",img:j.jobWork,badge:"New"}];t.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${r(!n.name||n.name==="Nest Books"?"Free Invoice by Nest Books":n.name)}</span>
          </div>
          <div class="gst-status-pill ${i?"reg":"unreg"}">
            ${i?`GST · ${r(n.gstin)}`:"Unregistered"}
          </div>
        </button>

        <button type="button" class="header-create-link" id="topCreateInvBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${re.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${kt(j.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${kt(j.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${kt(j.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${o.map(c=>`
            <button type="button" class="action-tile" data-nav="${c.screen}">
              ${c.badge?`<span class="badge-new">${c.badge}</span>`:""}
              ${yt(c.img,r(c.label))}
              <span class="tile-label">${r(c.label)}</span>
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
          ${l.map(c=>`
            <button type="button" class="action-tile" data-nav="${c.screen}">
              ${c.badge?`<span class="badge-new">${c.badge}</span>`:""}
              ${yt(c.img,r(c.label))}
              <span class="tile-label">${r(c.label)}</span>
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
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${re.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `;const d=(c,s)=>{const m=t.querySelector(`#${c}`)||document.getElementById(c);m&&(m.onclick=s)};d("openDrawerBtn",()=>e.openDrawer()),d("openCompanySwitchBtn",()=>vt(e)),d("topCreateInvBtn",()=>e.navigate("invoice-create")),d("fabCreateInvBtn",()=>e.navigate("invoice-create")),d("homeApplyLoanBtn",()=>R({title:"Nest Books Capital",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Apply for working capital, salary advance, or small business loans with 100% digital verification.</p>
      <form id="loanReqForm">
        <div class="field"><label>Required Loan Amount (₹)</label><input class="input" type="number" name="amount" placeholder="e.g. 200000" required></div>
        <div class="field"><label>Business Contact Number</label><input class="input" type="tel" name="phone" value="${r(n.phone||"")}" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Request Callback</button>
      </form>`,onOpen:()=>{const c=document.getElementById("loanReqForm");c&&(c.onsubmit=s=>{s.preventDefault(),q(),P("Loan callback request submitted")})}})),t.querySelectorAll("[data-nav]").forEach(c=>{c.onclick=()=>{const s=c.dataset.nav;if(s==="module-einvoice"&&!Bn(e)){En(e);return}if(s==="module-eway-bill"&&!Sn(e)){Nn(e);return}e.navigate(s)}})}function Ca(t,e){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",j.invoices],["Retail Invoices","retail",j.retail],["Quotations","quotations",j.quotation],["Proforma Invoices","module-proforma",j.proforma],["Delivery Challans","module-delivery-challans",j.challan],["Payment Receipts","payment-receipts",j.receipts],["Credit Notes","module-credit-notes",j.creditnote],["Sales Debit Notes","module-sales-debit-note",j.debitnote],["Sales Orders","sales-orders",j.invoices],["e-Invoice","module-einvoice",j.einvoice],["e-Way Bills","module-eway-bill",j.eway],["Export Invoices","module-export-invoice",j.proforma],["Recurring Invoices","module-recurring-invoices",j.autosync],["Refund Vouchers","module-refund-vouchers",j.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",j.purchases],["Purchase Orders","purchase-orders",j.purchases],["Debit Notes","module-debit-notes",j.debitnote],["Payments Made","payments-made",j.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",j.paymentsMade],["Expenses","expenses",j.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",j.reports],["Inventory & Stock","inventory",j.inventory],["Party Ledgers","ledgers",j.ledgers],["Masters (Party & Item)","masters",j.retail],["Banking & Cash","banking",j.expenses],["Accounting","accounting",j.ledgers],["Financial Reports","reports",j.reports],["Job Work","module-job-work",j.jobWork],["Digital Signature","digital-signature",j.digitalSign],["Manage Staff","staff",j.paymentsMade],["GST Filing","gst-filing",j.einvoice],["Restore Deleted Docs","restore-deleted",j.autosync]]}];t.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${n.map(i=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${r(i.title)}</h2>
          <div class="action-grid-3">
            ${i.items.map(([o,l,d])=>`
              <button type="button" class="action-tile" data-nav="${l}">
                ${yt(d,r(o))}
                <span class="tile-label">${r(o)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>e.back(),t.querySelectorAll("[data-nav]").forEach(i=>{i.onclick=()=>{const o=i.dataset.nav;if(o==="module-einvoice"&&!Bn(e)){En(e);return}if(o==="module-eway-bill"&&!Sn(e)){Nn(e);return}e.navigate(o)}})}function vt(t){var i,o,l;const e=((i=t.boot)==null?void 0:i.businesses)||[],n=(l=(o=t.boot)==null?void 0:o.business)==null?void 0:l.id;R({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${e.map(d=>`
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
            <div class="field"><label>State</label><select class="select" name="state">${Be.map(d=>`<option ${d==="Maharashtra"?"selected":""}>${r(d)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(u=>{u.onclick=async()=>{const c=Number(u.dataset.id);await C("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:c})}).catch(()=>{}),Z.businessId=String(c),await de.setBusinessId(Z.businessId),q(),P("Switched active business"),await t.reloadBoot(),t.rerender()}});const d=document.getElementById("addCompanyForm");d&&(d.onsubmit=async u=>{u.preventDefault();const c=Object.fromEntries(new FormData(d).entries()),s=await C("/api/businesses",{method:"POST",body:JSON.stringify(c)});Z.businessId=String(s.id),await de.setBusinessId(Z.businessId),q(),P("New business created"),await t.reloadBoot(),t.rerender()})}})}async function Aa(t,e){let n="fy",i="sales",o="2026-04-01",l=Q();function d(m){n=m;const p=Q();m==="month"?(o=`${p.slice(0,7)}-01`,l=p):m==="30d"?(o=Fe(p,-30),l=p):(o="2026-04-01",l=p),u()}async function u(){t.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${ae(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>e.back();try{const m=await C(`/api/dashboard?from=${encodeURIComponent(o)}&to=${encodeURIComponent(l)}`),p=m.kpis||{},y=m.trend||[];s(m,p,y)}catch(m){P(m.message)}}function c(m,p){const y=m.map(B=>Number(B[p]||0)),v=Math.max(1,...y),b=320,a=130,f=Math.max(12,Math.floor((b-24)/Math.max(1,m.length))-6),g=m.map((B,_)=>{const $=14+_*((b-28)/Math.max(1,m.length)),T=Math.max(3,Number(B[p]||0)/v*86),A=98-T,I=p==="sales"?"#f5c518":p==="purchases"?"#2563eb":p==="collections"?"#16a34a":"#ea580c";return`<rect x="${$.toFixed(1)}" y="${A.toFixed(1)}" width="${f}" height="${T.toFixed(1)}" rx="4" fill="${I}" />
              <text x="${($+f/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${r((B.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${b} ${a}" style="width:100%;height:140px;display:block">${g}</svg>`}function s(m,p,y){const v=m.outstanding_receivables||[],b=m.outstanding_payables||[],a=y.reduce((_,$)=>_+Number($.sales||0),0),f=y.reduce((_,$)=>_+Number($.purchases||0),0),g=y.reduce((_,$)=>_+Number($.collections||0),0),B=y.reduce((_,$)=>_+Number($.expenses||0),0);t.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${W(o)} → ${W(l)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${z(p.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${z(p.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${z(p.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${z(p.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${lt(p.sales??a)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${lt(p.purchases??f)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${lt(p.collections??g)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${lt(p.expenses??B)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(_=>`<button type="button" class="filter-chip ${i===_?"active":""}" data-trend="${_}">${_[0].toUpperCase()+_.slice(1)}</button>`).join("")}
          </div>
          ${y.length?c(y,i):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${v.length})</h2>
          ${v.length?v.slice(0,6).map(_=>`
            <div class="list-row">
              <div><div class="fw-700">${r(_.customer_name||_.number)}</div><div class="text-xs muted">${r(_.number)} · Due ${W(_.due_date)}</div></div>
              <strong style="color:#16a34a">${z(_.balance??_.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${b.length})</h2>
          ${b.length?b.slice(0,6).map(_=>`
            <div class="list-row">
              <div><div class="fw-700">${r(_.supplier_name||_.number)}</div><div class="text-xs muted">${r(_.number)} · ${W(_.purchase_date)}</div></div>
              <strong style="color:#dc2626">${z(_.balance??_.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>e.back(),document.getElementById("dashRefreshBtn").onclick=u,t.querySelectorAll("[data-range]").forEach(_=>{_.onclick=()=>d(_.dataset.range)}),t.querySelectorAll("[data-trend]").forEach(_=>{_.onclick=()=>{i=_.dataset.trend,s(m,p,y)}})}u()}async function Ta(t,e){let n="overview";async function i(){t.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${ae(4)}</div>`;try{const[l,d,u,c]=await Promise.all([C("/api/payments"),C("/api/invoices"),C("/api/purchases"),C("/api/dashboard")]);o(l,d,u,c)}catch(l){P(l.message)}}function o(l,d,u,c){var D,E,L;const s=((D=e.boot)==null?void 0:D.business)||{},m=l.filter(N=>N.party_type==="customer"),p=l.filter(N=>N.party_type==="supplier"),y=d.filter(N=>Number(N.grand_total)>Number(N.paid_amount||0)&&N.status!=="Cancelled"),v=u.filter(N=>Number(N.grand_total)>Number(N.paid_amount||0)),b=m.reduce((N,O)=>N+Number(O.amount||0),0),a=p.reduce((N,O)=>N+Number(O.amount||0),0),f=Number(((E=c==null?void 0:c.kpis)==null?void 0:E.gst_payable)??((L=c==null?void 0:c.cards)==null?void 0:L.gstToPay)??0),g=[["Credit Card Bill...","Business Card Bill",re.wallet],["Mobile Prepaid","Prepaid Plans",re.billPhonePre],["Mobile Postpaid","Monthly Postpaid",re.billPhonePost],["FASTag","Fleet Tolls",re.truck],["Electricity","Office Power Utility",re.bulb],["Insurance (Health /...","Business & Health Cover",re.shield],["DTH","TV Services",re.dish],["Broadband Postpaid","Internet / Leased Line",re.router]];t.innerHTML=`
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
                <div class="text-xs muted" style="margin-top:4px">Paid: ${z(a)}</div>
              </div>
              <img src="${j.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${z(f)}</div>
              </div>
              <img src="${j.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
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
              ${g.map(([N,O,w])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${r(N)}" data-desc="${r(O)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${w}</svg>
                  </div>
                  <span class="tile-label">${r(N)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${z(b)} · Due: ${y.length} invoices</div>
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
                <div><div style="font-size:11px;font-weight:800;color:#111827">${r(s.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
                <span style="background:#f5c518;color:#111827;font-size:8px;font-weight:800;padding:3px 6px;border-radius:4px">+ Create</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${j.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${j.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${j.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${j.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${j.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${j.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${j.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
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
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${y.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${l.length?l.map(N=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${r(N.party_name||"-")} <span class="chip ${N.party_type==="customer"?"chip-paid":"chip-unpaid"}">${N.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${W(N.payment_date)} · ${r(N.payment_mode||N.mode||"Bank")} ${N.reference?`· Ref: ${r(N.reference)}`:""}</div>
                </div>
                <strong style="color:${N.party_type==="customer"?"#16a34a":"#dc2626"}">${z(N.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${l.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${y.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${y.length})</h2>
            ${y.length?y.map(N=>{const O=Number(N.grand_total)-Number(N.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${r(N.customer_name)}</div>
                    <div class="text-xs muted">${r(N.number)} · Total ${z(N.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${z(O)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${N.id}" data-cid="${N.customer_id}" data-due="${O}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${v.length})</h2>
            ${v.length?v.map(N=>{const O=Number(N.grand_total)-Number(N.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${r(N.supplier_name)}</div>
                    <div class="text-xs muted">${r(N.number)} · ${W(N.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${z(O)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${N.supplier_id}" data-due="${O}" data-id="${N.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>Ce("customer",{},i,e);const B=document.getElementById("payProfileBtn");B&&(B.onclick=()=>e.switchTab("settings")),t.querySelectorAll("[data-tab]").forEach(N=>{N.onclick=()=>{n=N.dataset.tab,o(l,d,u,c)}});const _=document.getElementById("openPayHistoryTab");_&&(_.onclick=()=>{n="history",o(l,d,u,c)});const $=document.getElementById("actBizPayBtn");$&&($.onclick=()=>Ce("supplier",{},i,e));const T=document.getElementById("actCollectBtn");T&&(T.onclick=()=>Ce("customer",{},i,e));const A=document.getElementById("actPayLinkBtn");A&&(A.onclick=()=>Da(s,y));const I=document.getElementById("actTaxBtn");I&&(I.onclick=()=>e.navigate("gst-filing"));const h=document.getElementById("promoCreateInvBtn");h&&(h.onclick=()=>e.navigate("invoice-create"));const x=(N,O)=>{R({title:`${N} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${r(N)} (${r(O)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},k=document.getElementById("bbpsFeeInfoBtn");k&&(k.onclick=()=>x("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),t.querySelectorAll(".bbps-tile").forEach(N=>{N.onclick=()=>x(N.dataset.service,N.dataset.desc)}),t.querySelectorAll(".rec-inv-btn").forEach(N=>{N.onclick=()=>Ce("customer",{party_id:N.dataset.cid,document_id:N.dataset.id,amount:N.dataset.due},i,e)}),t.querySelectorAll(".pay-sup-btn").forEach(N=>{N.onclick=()=>Ce("supplier",{party_id:N.dataset.sid,document_id:N.dataset.id,amount:N.dataset.due},i,e)})}i()}function Ce(t,e={},n,i){var l,d;const o=t==="customer"?((l=i.boot)==null?void 0:l.customers)||[]:((d=i.boot)==null?void 0:d.suppliers)||[];R({title:t==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${t==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${o.map(u=>`<option value="${u.id}" ${String(u.id)===String(e.party_id||"")?"selected":""}>${r(u.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${r(e.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${Q()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const u=document.getElementById("nbRecordPayForm");u.onsubmit=async c=>{c.preventDefault();const s=Object.fromEntries(new FormData(u).entries());s.party_type=t,e.document_id&&(s.document_id=Number(e.document_id)),await C("/api/payments",{method:"POST",body:JSON.stringify(s)}),q(),P("Payment saved & synced"),n&&n()}}})}function Da(t,e){const n=(t.upi_id||"").trim();R({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${r(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${e.map(i=>`<option value="${Number(i.grand_total)-Number(i.paid_amount||0)}" data-no="${r(i.number)}">${r(i.number)} · ${r(i.customer_name)} (${z(Number(i.grand_total)-Number(i.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const i=document.getElementById("closeUpiMissing");if(i){i.onclick=q;return}const o=document.getElementById("upiInvSel"),l=document.getElementById("upiAmtInput");o.onchange=()=>{o.value&&(l.value=Number(o.value).toFixed(2))};const d=()=>{const u=Number(l.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(t.name||"Nest Books")}&am=${u}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!l.value)return P("Enter amount");const u=d();bt(`Hello, please pay ₹${l.value} to ${t.name} via UPI ID ${n}.
UPI Link: ${u}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!l.value)return P("Enter amount");xe(d())}}})}const rt={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24","Dadra and Nagar Haveli and Daman and Diu":"26",Maharashtra:"27",Karnataka:"29",Goa:"30",Lakshadweep:"31",Kerala:"32","Tamil Nadu":"33",Puducherry:"34","Andaman and Nicobar Islands":"35",Telangana:"36","Andhra Pradesh":"37","Andhra Pradesh (New)":"37",Ladakh:"38"};function ne(t="",e=""){const n=String(e||"").trim().toUpperCase();if(/^\d{2}[A-Z0-9]{13}$/i.test(n)||/^\d{2}[A-Z]{5}/.test(n))return n.slice(0,2);const i=String(t||"").trim();if(!i)return"";if(rt[i])return rt[i];const o=i.replace(/\s*\(New\)$/i,"").trim(),l=Object.keys(rt).find(d=>d.toLowerCase()===i.toLowerCase()||d.toLowerCase()===o.toLowerCase());return l?rt[l]:""}function za(t=""){const e=String(t||"").trim().toUpperCase();return!e||/^(URP|UNREGISTERED)$/i.test(e)?!0:/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(e)}function qa(t=""){const e=String(t||"").trim();return e?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e):!0}function Fa(t=""){const e=String(t||"").replace(/\D/g,"");return e?e.length>=9&&e.length<=15:!0}function La(t=""){const e=String(t||"").trim();return e?/^\d{6}$/.test(e):!0}function Rt(t=""){const e=String(t||"").trim().toUpperCase();return e?/^[A-Z]{4}0[A-Z0-9]{6}$/.test(e):!0}function An(t={}){const e=[];return String(t.name||"").trim()||e.push("Company Name is required"),qa(t.email)||e.push("Enter a valid Email address"),Fa(t.phone)||e.push("Enter a valid Mobile Number"),La(t.pincode)||e.push("Pincode must be 6 digits"),za(t.gstin)||e.push("GSTIN format looks invalid (15 characters, e.g. 37EHFPK1342K1Z9)"),Rt(t.bank_ifsc)||e.push("IFSC format looks invalid (11 characters, e.g. UTIB0004121)"),e}function Ot({bank_account_holder:t="",bank_account_number:e="",bank_ifsc:n="",bank_name:i="",bank_branch:o=""}={}){const l=[];return t&&l.push(`Holder: ${t.trim()}`),e&&l.push(`Account: ${e.trim()}`),n&&l.push(`IFSC: ${n.trim().toUpperCase()}`),i&&l.push(`Bank: ${i.trim()}`),o&&l.push(`Branch: ${o.trim()}`),l.join(`
`)}function Ae(t={}){const e=t.bank_details||t.bank||"",n=typeof e=="object"?"":String(e||""),i=o=>{const l=n.match(o);return l?l[1].trim():""};return{bank_account_holder:t.bank_account_holder||(typeof e=="object"?e.holder||"":i(/(?:Account\s*)?Holder(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||t.name||"",bank_account_number:t.bank_account_number||(typeof e=="object"?e.account_no||e.acc||"":i(/(?:Bank\s*)?(?:A\/C|Account(?:\s*No\.?| Number)?|Acc)[:\s-]+([A-Z0-9]+)/i))||"",bank_ifsc:t.bank_ifsc||(typeof e=="object"?e.ifsc||"":i(/(?:Bank\s*)?IFSC(?:\s*Code)?[:\s-]+([A-Z0-9]{11})/i))||"",bank_name:t.bank_name||(typeof e=="object"?e.bank_name||e.bank||"":i(/Bank(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||"",bank_branch:t.bank_branch||(typeof e=="object"?e.branch||"":i(/(?:Bank\s*)?Branch(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||""}}async function Ra(t,e){var d,u;const n=((d=e.boot)==null?void 0:d.business)||{},i=((u=e.boot)==null?void 0:u.current_user)||{},o=qe(n.logo_url),l=[["Invoices","invoice",j.invoices,""],["Quotations","quotation",j.quotation,""],["Purchases","purchase",j.purchases,""],["E-Invoices","einvoice",j.einvoice,"Setup"],["eWay Bills","ewaybill",j.eway,"Setup"],["Debit Note","debit-note",j.debitnote,""],["Credit Note","credit-note",j.creditnote,""],["Payment Receipts","payment-receipt",j.receipts,""],["Delivery Challan","delivery-challan",j.challan,""]];t.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${r(i.name||"Owner")} · ${r(i.role||"Owner")}</div>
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
          ${o?`<img src="${r(o)}" alt="${r(n.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${r(n.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${r(i.email||i.mobile||"Account")})</span></span><span>›</span></button>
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
          ${l.map(([c,s,m,p])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${s}" data-label="${r(c)}">
              ${p?`<span class="badge-new">${p}</span>`:""}
              ${yt(m,r(c))}
              <span class="tile-label">${r(c)}</span>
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
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${mt}</span></span><span class="chip chip-paid">Auto-Update</span></div>
        <button type="button" class="list-row" id="checkOtaUpdateBtn"><span class="list-row-left"><span class="row-icon">🔄</span><span>Check &amp; Refresh App Updates</span></span><span>›</span></button>
        <button type="button" class="btn btn-danger" style="width:100%;margin-top:10px" id="logoutAppBtn">Logout</button>
      </section>
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>vt(e),document.getElementById("setCompanyBtn").onclick=()=>vt(e),document.getElementById("editBizProfileBtn").onclick=()=>Bt(e),document.getElementById("addMoreBizBtn").onclick=()=>Bt(e,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const c=await Oe();if(c)try{const s=await C("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:c.dataBase64,folder:"logos",filename:c.filename})});await C("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:s.url})}),P("Company logo updated & synced"),await e.reloadBoot(),e.rerender()}catch(s){P(s.message)}},document.getElementById("setProfileBtn").onclick=()=>R({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${r(i.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${r(i.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${r(i.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${r(i.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${r(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>Bt(e)}}),document.getElementById("setPasswordBtn").onclick=()=>Oa(),document.getElementById("setStaffBtn").onclick=()=>e.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>ja(),document.getElementById("setPrefixBtn").onclick=()=>Ma(e),document.getElementById("setFyBtn").onclick=()=>Ua(),document.getElementById("setPrintBtn").onclick=()=>Ha(e),document.getElementById("setBankBtn").onclick=()=>Ga(e),document.getElementById("setSignBtn").onclick=()=>e.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>e.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>Wa(),document.getElementById("setRestoreBtn").onclick=()=>e.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>Ja(e),document.getElementById("setServerBtn").onclick=()=>$n(()=>e.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var c,s;P("Checking for latest updates..."),window.__nbOtaStatus=(m,p)=>{m==="up_to_date"?P(`Already on latest version (${p||mt})`):m==="downloading"?P(`Downloading update v${p||""}...`):m==="native_apk_required"?P("New APK update available on website Settings"):m==="error"&&P(`Update check failed: ${p||"offline"}`)},(c=window.NestBooksNative)!=null&&c.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await e.reloadBoot(),(s=window.NestBooksNative)!=null&&s.checkOtaUpdate||P("Refreshed latest data"),e.rerender()}catch(m){P((m==null?void 0:m.message)||"Refresh failed")}},t.querySelectorAll(".doc-setting-tile").forEach(c=>{c.onclick=()=>Va(c.dataset.key,c.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>R({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>R({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${r(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await Le({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await e.logout()}}function Bt(t,e=!1){var l;const n=((l=t.boot)==null?void 0:l.business)||{},i=n.state||"Andhra Pradesh (New)",o=n.state_code||ne(i,n.gstin||"")||"37";R({title:e?"Additional Business Details":"Company Settings",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Company Name *</label><input class="input" name="name" value="${r(n.name||"")}" required></div>
        <div class="field"><label>Address</label><textarea class="textarea" name="address" style="min-height:56px">${r(n.address||"")}</textarea></div>
        <div class="row-2">
          <div class="field"><label>City / District</label><input class="input" name="city" value="${r(n.city||"")}" placeholder="Anakapalli"></div>
          <div class="field"><label>Pincode</label><input class="input" name="pincode" value="${r(n.pincode||"")}" placeholder="531033" maxlength="6"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state" id="setBizState">${Be.map(d=>`<option value="${r(d)}" ${d===i?"selected":""}>${r(d)}</option>`).join("")}</select></div>
          <div class="field"><label>State Code</label><input class="input" name="state_code" id="setBizStateCode" value="${r(o)}" placeholder="37" maxlength="4"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mobile Number</label><input class="input" type="tel" name="phone" value="${r(n.phone||"")}"></div>
          <div class="field"><label>Email Address</label><input class="input" type="email" name="email" value="${r(n.email||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" id="setBizGstin" value="${r(n.gstin||"")}" placeholder="37EHFPK1342K1Z9" style="text-transform:uppercase"></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${r(n.pan||"")}" style="text-transform:uppercase"></div>
        </div>
        <div class="field"><label>Website</label><input class="input" name="website" value="${r(n.website||"")}"></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${r(n.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const d=document.getElementById("editBizSheetForm"),u=document.getElementById("setBizState"),c=document.getElementById("setBizStateCode"),s=document.getElementById("setBizGstin");u.onchange=()=>{const m=ne(u.value,s.value);m&&(c.value=m)},s.oninput=()=>{const m=ne("",s.value);m&&(c.value=m)},d.onsubmit=async m=>{m.preventDefault();const p=Object.fromEntries(new FormData(d).entries()),y={...n,...p,gstin:(p.gstin||"").trim().toUpperCase(),pan:(p.pan||"").trim().toUpperCase(),state_code:(p.state_code||"").trim()||ne(p.state,p.gstin)},v=An(y);if(v.length){P(v[0]);return}await C("/api/business",{method:"PUT",body:JSON.stringify(y)}),q(),P("Company profile synced"),await t.reloadBoot(),t.rerender()}}})}function Oa(){R({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const t=document.getElementById("chgPwForm");t.onsubmit=async e=>{e.preventDefault();try{await C("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(t).entries()))}),q(),P("Password updated")}catch(n){P(n.message)}}}})}async function ja(){const t=await C("/api/template-settings");let e="invoice";function n(){const i=t[e]||{},o=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];R({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([l,d])=>`<option value="${l}" ${e===l?"selected":""}>${d}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${o.map(([l,d])=>`<option value="${l}" ${(i.template_key||"classic")===l?"selected":""}>${r(d)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${r(i.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${r(i.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${i.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${i.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${i.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${i.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${i.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${r(i.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=d=>{e=d.target.value,n()};const l=document.getElementById("tplForm");l.onsubmit=async d=>{d.preventDefault();const u={doc_type:e,template_key:l.template_key.value,accent_color:l.accent_color.value,header_label:l.header_label.value,footer_note:l.footer_note.value,show_logo:l.show_logo.checked,show_hsn:l.show_hsn.checked,show_gst_breakup:l.show_gst_breakup.checked,show_bank_details:l.show_bank_details.checked,show_signature:l.show_signature.checked,show_terms:!0};await C("/api/template-settings",{method:"PUT",body:JSON.stringify(u)}),q(),P("Template saved & synced")}}})}n()}async function Ma(t){const e=await C("/api/prefix-settings");R({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([i,o,l])=>`<div class="field"><label>${r(o)}</label><input class="input" name="${i}" value="${r(e[i]??l)}" placeholder="${l}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const i=document.getElementById("pfxForm");i.onsubmit=async o=>{o.preventDefault(),await C("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(i).entries()))}),q(),P("Prefix settings synced"),await t.reloadBoot()}}})}async function Ua(){const t=await C("/api/sequence-reset"),e=String(t.financial_year||"2026-2027").replace(/^FY\s+/i,"");R({title:"Financial Year & Sequence Reset",html:`
      <form id="seqResetForm">
        <p class="text-xs muted" style="margin:0 0 12px">Pick the financial year whose sequence number new documents should follow.</p>
        <div class="field"><label>Active Financial Year</label>
          <select class="select" name="financial_year">
            <option value="2025-2026" ${e.startsWith("2025")?"selected":""}>FY 2025-26 (1 Apr 2025 - 31 Mar 2026)</option>
            <option value="2026-2027" ${e.startsWith("2026")?"selected":""}>FY 2026-27 (1 Apr 2026 - 31 Mar 2027)</option>
            <option value="2027-2028" ${e.startsWith("2027")?"selected":""}>FY 2027-28 (1 Apr 2027 - 31 Mar 2028)</option>
          </select>
        </div>
        <div class="list-row" style="margin-bottom:12px"><span>Reset document counters to 1</span><label class="switch"><input type="checkbox" name="reset_counters"><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Financial Year</button>
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async i=>{i.preventDefault(),await C("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),q(),P("Sequence reset setting saved")}}})}async function Ha(t){const e=await C("/api/format-settings");R({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${e.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${e.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${e.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${e.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${e.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${e.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async i=>{i.preventDefault(),await C("/api/format-settings",{method:"PUT",body:JSON.stringify({...e,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),q(),P("Print format saved"),await t.reloadBoot()}}})}function Ga(t){var i;const e=((i=t.boot)==null?void 0:i.business)||{},n=Ae(e);R({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>Account Holder Name</label><input class="input" name="bank_account_holder" value="${r(n.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
        <div class="row-2">
          <div class="field"><label>Account Number</label><input class="input" name="bank_account_number" value="${r(n.bank_account_number)}" placeholder="922020039990790"></div>
          <div class="field"><label>IFSC Code</label><input class="input" name="bank_ifsc" value="${r(n.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Bank Name</label><input class="input" name="bank_name" value="${r(n.bank_name)}" placeholder="Axis Bank"></div>
          <div class="field"><label>Bank Branch Name</label><input class="input" name="bank_branch" value="${r(n.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
        </div>
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${r(e.upi_id||"")}" placeholder="business@okaxis"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const o=document.getElementById("bankSetForm");o.onsubmit=async l=>{l.preventDefault();const d=Object.fromEntries(new FormData(o).entries()),u=(d.bank_ifsc||"").trim().toUpperCase();if(u&&!Rt(u)){P("Invalid IFSC Code (format: e.g. UTIB0001888)");return}const c={bank_account_holder:(d.bank_account_holder||"").trim(),bank_account_number:(d.bank_account_number||"").trim(),bank_ifsc:u,bank_name:(d.bank_name||"").trim(),bank_branch:(d.bank_branch||"").trim(),upi_id:(d.upi_id||"").trim()};await C("/api/business",{method:"PUT",body:JSON.stringify({...e,...c,bank_details:Ot(c)})}),q(),P("Bank details synced"),await t.reloadBoot()}}})}async function Wa(){const t=await C("/api/auto-payment-reminder");R({title:"Auto Payment Reminders & Notifications",html:`
      <form id="remForm">
        <div class="list-row">
          <div><div class="fw-700">Enable Auto Payment Reminders</div><div class="text-xs muted">Remind buyers about pending invoices around due date</div></div>
          <label class="switch"><input type="checkbox" name="enabled" ${Number(t.enabled)?"checked":""}><span class="slider"></span></label>
        </div>
        <div class="row-2" style="margin-top:12px">
          <div class="field"><label>Remind Before Due (Days)</label><input class="input" type="number" name="before_due_days" value="${r(t.before_due_days??3)}"></div>
          <div class="field"><label>Follow-up Overdue (Days)</label><input class="input" type="number" name="after_due_days" value="${r(t.after_due_days??7)}"></div>
        </div>
        <div class="list-row"><span>Remind on WhatsApp</span><label class="switch"><input type="checkbox" name="send_whatsapp" ${Number(t.send_whatsapp??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Email</span><label class="switch"><input type="checkbox" name="send_email" ${Number(t.send_email??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Due Date</span><label class="switch"><input type="checkbox" name="on_due_date" ${Number(t.on_due_date??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="field" style="margin-top:10px"><label>Message Template</label><textarea class="textarea" name="message_template">${r(t.message_template||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Reminder Settings</button>
      </form>`,onOpen:()=>{const e=document.getElementById("remForm");e.onsubmit=async n=>{n.preventDefault(),await C("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:e.enabled.checked,send_whatsapp:e.send_whatsapp.checked,send_email:e.send_email.checked,on_due_date:e.on_due_date.checked,before_due_days:Number(e.before_due_days.value||3),after_due_days:Number(e.after_due_days.value||7),message_template:e.message_template.value})}),q(),P("Reminder settings saved")}}})}async function Va(t,e){const i=(await C("/api/document-settings"))[t]||{};R({title:`${e} Settings`,html:`
      <form id="singleDocSetForm">
        ${t==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${i.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${i.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${i.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${i.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${i.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${i.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${r(e)} Settings</button>
      </form>`,onOpen:()=>{const o=document.getElementById("singleDocSetForm");o.onsubmit=async l=>{l.preventDefault();const d={...i,cash_discount:o.cash_discount.checked,additional_charges:o.additional_charges.checked,round_off:o.round_off.checked,show_signature:o.show_signature.checked};o.receive_payment&&(d.receive_payment=o.receive_payment.checked),o.party_balance&&(d.party_balance=o.party_balance.checked),await C("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:t,settings:d})}),q(),P(`${e} settings synced`)}}})}function Ja(t){let e="customers";function n(){var l,d,u;const o=(e==="customers"?((l=t.boot)==null?void 0:l.customers)||[]:e==="suppliers"?((d=t.boot)==null?void 0:d.suppliers)||[]:((u=t.boot)==null?void 0:u.products)||[]).map(c=>`<option value="${c.id}">${r(c.name)}</option>`).join("");R({title:"Merge Duplicate Records",html:`
        <div class="filter-chips" style="margin-bottom:12px">
          <button type="button" class="filter-chip ${e==="customers"?"active":""}" data-mt="customers">Buyers</button>
          <button type="button" class="filter-chip ${e==="suppliers"?"active":""}" data-mt="suppliers">Sellers</button>
          <button type="button" class="filter-chip ${e==="products"?"active":""}" data-mt="products">Products</button>
        </div>
        <form id="mergeForm">
          <div class="field"><label>Duplicate Record (Will be Merged &amp; Removed)</label><select class="select" name="source_id" required>${o}</select></div>
          <div class="field"><label>Primary Record (Keep &amp; Transfer Transactions)</label><select class="select" name="target_id" required>${o}</select></div>
          <p class="text-xs muted">All existing invoices/purchases linked to the duplicate record will be reassigned cleanly to the primary record.</p>
          <button type="submit" class="btn btn-danger" style="width:100%">Confirm &amp; Merge</button>
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(s=>{s.onclick=()=>{e=s.dataset.mt,n()}});const c=document.getElementById("mergeForm");c.onsubmit=async s=>{s.preventDefault();const m=Number(c.source_id.value),p=Number(c.target_id.value);if(!m||!p||m===p)return P("Select two different records to merge");await Le({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await C(`/api/${e}/merge`,{method:"POST",body:JSON.stringify({source_id:m,target_id:p,duplicate_id:m,primary_id:p})}),q(),P("Records merged & synced"),await t.reloadBoot())}}})}n()}const Qa=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],Ya=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function jt(t){R({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${$t(re.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${he.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${$t(re.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${$t(re.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${he.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>xe(he.phoneHref),document.getElementById("supWaBtn").onclick=()=>xe(he.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>xe(`${he.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{q(),t.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{q(),t.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{q(),t.navigate("help-center")}}})}function Za(t,e){t.innerHTML=`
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
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${he.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${Ya.map(([n,i])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${r(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${r(i)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${Qa.map(([n,i])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${r(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${r(i)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>e.back(),document.getElementById("helpCallExpertBtn").onclick=()=>jt(e),document.getElementById("hcPhone").onclick=()=>xe(he.phoneHref),document.getElementById("hcEmail").onclick=()=>xe(he.mailtoHref),document.getElementById("hcWa").onclick=()=>xe(he.whatsappUrl)}function rn(t){const e=Math.round(Math.abs(Number(t||0)));if(e===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],i=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],o=p=>p<20?n[p]:`${i[Math.floor(p/10)]}${p%10?" "+n[p%10]:""}`,l=p=>{const y=Math.floor(p/100),v=p%100;return`${y?n[y]+" Hundred":""}${y&&v?" ":""}${v?o(v):""}`.trim()};let d=[];const u=Math.floor(e/1e7),c=Math.floor(e%1e7/1e5),s=Math.floor(e%1e5/1e3),m=e%1e3;return u&&d.push(`${o(u)} Crore`),c&&d.push(`${o(c)} Lakh`),s&&d.push(`${o(s)} Thousand`),m&&d.push(l(m)),`${d.join(" ")} Rupees Only`}function Ye(t){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(t||0))}function ye(t){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(t||0))}function Ka(t){const e=Number(t||0),n=Math.round(e*100)%10!==0;return new Intl.NumberFormat("en-IN",{minimumFractionDigits:n?2:1,maximumFractionDigits:2}).format(e)}function St(t=""){return String(t||"").replace(/\s+/g," ").replace(/^((?:m\/s\.?\s*){2,})/i,"M/S. ").trim()}function Tt(t=""){return String(t||"").replace(/,{2,}/g,", ").replace(/\s*,\s*/g,", ").replace(/\s+/g," ").replace(/^,\s*/g,"").trim()}function Xa(t="",e="",n="",i=""){const o=Tt(t),l=o.toLowerCase(),d=[];return e&&!l.includes(String(e).trim().toLowerCase())&&d.push(String(e).trim()),n&&!l.includes(String(n).replace(/\s*\(New\)$/i,"").trim().toLowerCase())&&d.push(String(n).trim()),i&&!l.includes(String(i).trim())&&d.push(String(i).trim()),[o.replace(/,\s*$/,""),...d].filter(Boolean).join(", ")}function ei(t={},e={},n={}){const o=(t.bank_account_holder||t.bank_account_number||t.bank_ifsc||t.bank_name||t.bank_branch?Ae({...e,...t}):null)||Ae(n.bank?{...e,bank_details:n.bank}:e);return{holder:o.bank_account_holder||e.name||"-",acc:o.bank_account_number||"-",ifsc:o.bank_ifsc||"-",bank:o.bank_name||"-",branch:o.bank_branch||"-"}}const Dt={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!1,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!1,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function Mt(){try{const t=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...Dt,...t}}catch{return{...Dt}}}function dn(t={}){const e={...Mt(),...t};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(e))}catch{}return e}function ti(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...Dt}}function ce(t,e={},n="Tax Invoice",i=""){var Vt;const o=Mt();let l=i;if(!l)try{if(n==="Credit Note"||n==="Sales Return")l=localStorage.getItem("nb_cn_template")||"Classic";else if(n==="Purchase Invoice"||n==="Bill Of Supply")l=localStorage.getItem("nb_pur_template")||"Classic";else{const ee=n==="Quotation"?"nb_quotation_template":n==="Debit Note"||n==="Purchase Return"?"nb_dn_template":n==="Delivery Challan"||n==="Inward Delivery Challan"?"nb_dc_template":"nb_invoice_template";l=localStorage.getItem(ee)||localStorage.getItem("nb_invoice_template")||"Classic"}}catch{l="Classic"}const d=String(l||"Classic").toLowerCase(),u=qe(e.logo_url),c=qe(t.signature_url||""),s=t.items||[],m=Number(t.igst_total||0)>0,p=s.reduce((ee,$e)=>ee+Number($e.quantity||0),0),y=Number(t.cgst_total||0)+Number(t.sgst_total||0)+Number(t.igst_total||0),v=typeof t.extra_details=="object"&&t.extra_details?t.extra_details:(()=>{try{return typeof t.extra_details=="string"&&t.extra_details?JSON.parse(t.extra_details):{}}catch{return{}}})(),b=ei(t,e,v),a=t.seller_state||e.state||"",f=t.seller_state_code||e.state_code||ne(a,e.gstin)||"-",g=t.billing_state||t.place_of_supply||t.customer_state||a||"",B=t.billing_state_code||t.place_of_supply_code||ne(g,t.customer_gstin)||"-",_=t.same_as_billing!==void 0?Number(t.same_as_billing)!==0:!0,$=St(!_&&t.consignee_name?t.consignee_name:t.customer_name||"-"),T=!_&&t.consignee_gstin!==void 0?t.consignee_gstin||"":t.customer_gstin||"",A=!_&&t.consignee_state?t.consignee_state:g,I=!_&&t.consignee_state_code?t.consignee_state_code:ne(A,T)||B,h=t.reverse_charge??v.reverse_charge??"No",x=t.challan_no??v.challan_no??"",k=t.vehicle_no??v.vehicle_no??"",D=t.supply_date||v.supply_date||t.invoice_date||t.quotation_date||"",E=t.place_of_supply||"",L=St(e.name||"Nest Books Business"),N=Xa(e.address||"",e.city||"",e.state||"",e.pincode||""),O=St(t.customer_name||"-"),w=Tt(t.billing_address||t.customer_address||"")||"-",S=_?w:Tt(t.shipping_address||t.customer_shipping_address||t.billing_address||t.customer_address||"")||"-",F=t.terms_conditions||e.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,V=String(F).split(/\r?\n/).filter(Boolean).map(ee=>`<div>${r(ee)}</div>`).join(""),G=Math.max(0,8-s.length),X=s.map((ee,$e)=>{const Ne=Number(ee.quantity||0),it=Number(ee.rate||0),Pe=Number(ee.gst_rate||0),De=Number(ee.taxable_amount??Ne*it),Ue=Number(ee.cgst??(m?0:De*Pe/200)),He=Number(ee.sgst??(m?0:De*Pe/200)),pe=Number(ee.igst??(m?De*Pe/100:0)),_t=Number(ee.total??De+Ue+He+pe);return`
      <tr>
        <td class="c">${$e+1}</td>
        <td class="prod-cell">${r(ee.product_name||ee.description||"Item")}${ee.description&&ee.product_name&&ee.description!==ee.product_name?`<br><span class="muted">${r(ee.description)}</span>`:""}</td>
        <td class="c">${r(ee.hsn_sac||"-")}</td>
        <td class="r num">${Ye(Ne)}</td>
        <td class="c">${r(ee.unit||"PCS")}</td>
        <td class="r num">${Ka(it)}</td>
        <td class="r num">${ye(De)}</td>
        ${m?`
          <td class="c num">${Pe.toFixed(2)}%</td>
          <td class="r num">${ye(pe)}</td>
        `:`
          <td class="c num">${(Pe/2).toFixed(2)}%</td>
          <td class="r num">${ye(Ue)}</td>
          <td class="c num">${(Pe/2).toFixed(2)}%</td>
          <td class="r num">${ye(He)}</td>
        `}
        <td class="r num"><strong>${ye(_t)}</strong></td>
      </tr>`}).join("")+Array.from({length:G}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${m?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),H=d==="tally",K=d==="clean",M=d==="detailed"||d==="modern",te=d==="minimal";if((n==="Delivery Challan"||n==="Inward Delivery Challan")&&!H&&!K&&!M&&!te){const ee=s.map((pe,_t)=>{const Jt=Number(pe.quantity||0),Qt=Number(pe.rate||0),Yt=Number(pe.taxable_amount??Jt*Qt),qn=Number(pe.total??Yt);return`
        <tr>
          <td class="c">${_t+1}</td>
          <td><strong>${r(pe.product_name||pe.description||"Item")}</strong>${pe.description&&pe.product_name&&pe.description!==pe.product_name?`<br><span class="muted">${r(pe.description)}</span>`:""}</td>
          <td class="c">${Ye(Jt)}</td>
          <td class="c">${r(pe.unit||"")}</td>
          <td class="r">${ye(Qt)}</td>
          <td class="r">${ye(Yt)}</td>
          <td class="r"><strong>${ye(qn)}</strong></td>
        </tr>`}).join(""),$e=Math.max(0,12-s.length),Ne=Array.from({length:$e}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),it=n.toUpperCase(),Pe=n==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",De=n==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",Ue=Number(t.taxable_total??t.grand_total??0),He=Number(t.grand_total??Ue);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${r(n)} - ${r(t.number||"")}</title>
      <style>
        @page { size: A4 portrait; margin: 8mm; }
        * { box-sizing: border-box; }
        html, body { background: #fff; margin: 0; padding: 0; width: 100%; }
        body { font-family: Arial, Helvetica, sans-serif; color: #111827; padding: 14px 16px; font-size: 11px; line-height: 1.38; }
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
          <div class="hdr-name">${r(L)}</div>
          <div class="hdr-sub">${r(N||a||"")}</div>
          <div class="hdr-contact">${e.phone?`Mobile: ${r(e.phone)}`:""}${e.email?` &nbsp;|&nbsp; Email: ${r(e.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${r(it)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${Pe}</span><strong>${r(t.number||"1")}</strong></div>
          <div class="meta-row"><span>${De}</span><strong style="white-space:nowrap">${W(t.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${r(a||"-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${r(O==="-"?"Cash Sale":O)}</div>
          ${w!=="-"?`<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${r(w)}</div>`:""}
          <span class="state-pill">State Code : ${r(B)}</span>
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
            <tbody>${ee}${Ne}</tbody>
            <tfoot>
              <tr>
                <td colspan="2" class="r">Total Quantity</td>
                <td class="c">${Ye(p)}</td>
                <td></td><td></td>
                <td class="r">${ye(Ue)}</td>
                <td class="r">${ye(He)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${r(rn(He))}</div>
            </div>
            ${o.show_terms?`<div class="terms-box"><div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>${V}</div>`:""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${ye(Ue)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${ye(He)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${r(L)}</div>
              </div>
              ${o.show_signature&&t.include_signature!==0&&c?`<img src="${r(c)}" alt="Signature" style="max-height:42px;margin:4px auto">`:'<div style="height:36px"></div>'}
              <div><div class="sig-line"></div><div>Authorised Signatory</div></div>
            </div>
          </div>
        </div>
      </div>
    </body></html>`}const le=H?"#f8fafc":"#cfe2f3",Y=K||te?"#cbd5e1":"#111827",ge=m?`<colgroup>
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
      </colgroup>`,fe=`
    @page { size: A4 portrait; margin: 8mm; }
    * { box-sizing: border-box; }
    html, body { background: #fff; margin: 0; padding: 0; width: 100%; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; padding: 14px; font-size: 10.5px; line-height: 1.38; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .sheet { border: ${K||te?"1px solid #cbd5e1":`1.2px solid ${Y}`}; width: 100%; min-width: 730px; max-width: 766px; min-height: 1020px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; position: relative; }
    @media print {
      body { padding: 0; }
      .sheet { min-width: 0; max-width: none; min-height: auto; }
      tr { page-break-inside: avoid; break-inside: avoid; }
    }
    .nowrap { white-space: nowrap; }
    .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .top-banner { display: grid; grid-template-columns: ${u&&!K?"104px 1fr":K?u?"84px 1fr auto":"1fr auto":"1fr"}; align-items: center; padding: 10px 14px 9px; border-bottom: ${K?"2px solid #1e3a8a":`1.2px solid ${Y}`}; gap: 10px; }
    .logo-wrap { width: 92px; height: 92px; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 88px; height: 88px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { text-align: ${K||M?"left":"center"}; min-width: 0; }
    .biz-name { font-size: 17px; font-weight: 800; color: #000; margin-bottom: 3px; letter-spacing: 0.2px; }
    .biz-line { font-size: 10.5px; font-weight: 700; color: #111827; line-height: 1.42; word-break: break-word; }
    .title-strip { position: relative; display: flex; align-items: center; justify-content: center; min-height: 46px; border-bottom: 1.2px solid ${Y}; background: ${le}; }
    .title-main { font-size: 15px; font-weight: 800; letter-spacing: 0.6px; padding: 10px 8px; color: #000; text-align: center; }
    .copy-box { position: absolute; right: 0; top: 0; bottom: 0; width: 156px; border-left: 1.2px solid ${Y}; background: ${H?"#fff":"#f4f8fc"}; font-size: 9px; display: flex; flex-direction: column; }
    .copy-row { flex: 1; display: flex; align-items: stretch; border-bottom: 1px solid ${Y}; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 18px; border-right: 1px solid ${Y}; display: inline-flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 800; color: #111827; flex-shrink: 0; }
    .copy-lbl { padding: 1px 6px; display: flex; align-items: center; font-weight: 500; color: #111827; white-space: nowrap; }
    .grid-2 { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-bottom: 1.2px solid ${Y}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 0; position: relative; }
    .col-2 + .col-2 { border-left: 1.2px solid ${Y}; }
    .col-pad { padding: 6px 8px; }
    .kv-row { display: flex; align-items: flex-start; margin-bottom: 3px; line-height: 1.38; font-size: 10.2px; }
    .kv-row:last-child { margin-bottom: 0; }
    .kv-k { width: 104px; flex-shrink: 0; white-space: nowrap; color: #111827; font-weight: 500; }
    .kv-k.narrow { width: 58px; }
    .kv-sep { width: 10px; flex-shrink: 0; text-align: center; font-weight: 600; color: #111827; }
    .kv-v { flex: 1; min-width: 0; font-weight: 600; color: #0f172a; word-break: break-word; overflow-wrap: anywhere; }
    .state-split { display: flex; align-items: stretch; justify-content: space-between; margin: 2px -8px -6px 0; min-height: 28px; }
    .state-main { flex: 1; display: flex; align-items: flex-start; padding-right: 6px; min-width: 0; font-size: 10.2px; }
    .state-code-box { width: 88px; flex-shrink: 0; border-top: 1px solid ${Y}; border-left: 1px solid ${Y}; padding: 2px 6px; font-size: 9.8px; display: flex; align-items: center; justify-content: space-between; gap: 4px; background: #fff; }
    .state-code-lbl { line-height: 1.1; color: #111827; font-weight: 500; }
    .state-code-val { font-weight: 700; white-space: nowrap; color: #000; }
    .subhead { background: ${le}; font-weight: 800; text-align: ${K?"left":"center"}; padding: 4px 8px; border-bottom: 1.2px solid ${Y}; font-size: 10.5px; color: #000; }
    table.items { width: 100%; table-layout: fixed; border-collapse: collapse; flex: 1; }
    table.items th { background: ${H?"#f8fafc":le}; border: ${K?"none":`1px solid ${Y}`}; border-bottom: 1.2px solid ${K?"#1e3a8a":Y}; padding: 4px 3px; font-size: 9.5px; font-weight: 800; text-align: center; color: #000; line-height: 1.25; }
    table.items td { border-left: ${K?"none":`1px solid ${Y}`}; border-right: ${K?"none":`1px solid ${Y}`}; ${K?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 4px; vertical-align: top; font-size: 10px; color: #0f172a; }
    table.items td.prod-cell { word-break: break-word; overflow-wrap: anywhere; }
    ${M||!H&&!K?`table.items td:nth-child(7), table.items th:nth-child(7) { background: ${le}; }`:""}
    table.items tr.blank-row td { height: 24px; }
    table.items tfoot td { border-top: 1.2px solid ${Y}; border-bottom: 1.2px solid ${Y}; background: #f8fafc; font-weight: 800; padding: 5px 4px; font-size: 10px; color: #000; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 9.3px; }
    .bottom-wrap { margin-top: auto; border-top: 1.2px solid ${Y}; }
    .mid-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${K?"none":`1.2px solid ${Y}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .words-blk { padding: 7px 10px; border-bottom: 1.2px solid ${Y}; text-align: center; }
    .bank-blk { padding: 6px 10px; }
    .bank-row { display: flex; justify-content: space-between; align-items: baseline; font-size: 10px; line-height: 1.48; gap: 10px; }
    .bank-k { color: #111827; font-weight: 500; white-space: nowrap; }
    .bank-v { font-weight: 600; color: #000; text-align: right; word-break: break-word; }
    .tot-line { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px; border-bottom: 1px solid ${Y}; font-size: 10.2px; }
    .tot-line:last-child { border-bottom: none; }
    .tot-line.hi { background: ${H?"#f8fafc":le}; font-weight: 800; font-size: 10.5px; color: #000; }
    .tot-k { flex: 1; color: #0f172a; }
    .tot-sep { width: 12px; text-align: center; font-weight: 700; }
    .tot-v { min-width: 82px; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 700; }
    .footer-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-top: 1.2px solid ${Y}; }
    .terms-cell { display: table-cell; width: 58%; vertical-align: top; border-right: ${K?"none":`1.2px solid ${Y}`}; padding: 7px 10px; min-height: 108px; }
    .sign-cell { display: table-cell; width: 42%; vertical-align: top; padding: 7px 10px; text-align: center; }
    .sign-inner { min-height: 98px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-tbl { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .meta-cell { display: table-cell; width: 50%; border: 1px solid ${Y}; padding: 4px 6px; font-size: 9.8px; vertical-align: top; word-break: break-word; }
  `;let oe=`
    <div class="top-banner">
      ${u?`<div class="logo-wrap"><img src="${r(u)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${r(L)}</div>
        ${N?`<div class="biz-line">${r(N)},</div>`:""}
        ${e.phone?`<div class="biz-line">${r(e.phone)},</div>`:""}
        ${e.email?`<div class="biz-line">${r(e.email)}</div>`:""}
        ${e.gstin?`<div class="biz-line">GSTIN : ${r(e.gstin)}</div>`:""}
      </div>
      ${K?`<div style="text-align:right;white-space:nowrap"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${r(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;H?oe=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.2px solid ${Y};letter-spacing:0.6px">${r(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2 col-pad">
          <div class="biz-name" style="font-size:15px">${r(L)}</div>
          ${N?`<div style="font-size:10px;color:#334155;margin-bottom:2px">${r(N)}</div>`:""}
          <div style="font-size:10px">${e.phone?r(e.phone):""}${e.email?` · ${r(e.email)}`:""}</div>
          ${e.gstin?`<div style="font-size:10px;margin-top:2px"><strong>GSTIN: ${r(e.gstin)}</strong> · State Code: ${r(f)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${r(O)}</div>
            <div style="font-size:10px;color:#334155">${r(w)}</div>
            <div style="font-size:10px;margin-top:2px">GSTIN: ${r(t.customer_gstin||"-")} · State: ${r(g||"-")} (${r(B)})</div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${r(t.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br><span class="nowrap">${W(t.invoice_date||t.quotation_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br><span class="nowrap">${W(t.valid_until||t.due_date||t.invoice_date)}</span></div><div class="meta-cell"><strong>Place of Supply</strong><br>${r(E||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${r(x||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${r(k||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${r(h)}</div><div class="meta-cell"><strong>Date of Supply</strong><br><span class="nowrap">${W(D)}</span></div></div>
          </div>
        </div>
      </div>`:M&&(oe=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.2px solid ${Y};background:${le};letter-spacing:0.6px">${r(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2 col-pad">
          <div style="display:flex;gap:10px;align-items:center">
            ${u?`<div class="logo-wrap" style="flex-shrink:0;width:72px;height:72px"><img src="${r(u)}" alt="Logo" style="width:68px;height:68px"></div>`:""}
            <div style="min-width:0;flex:1">
              <div class="biz-name" style="font-size:15px">${r(L)}</div>
              ${N?`<div style="font-size:10px;color:#334155">${r(N)}</div>`:""}
              <div style="font-size:10px">${e.phone?r(e.phone):""}${e.email?` · ${r(e.email)}`:""}</div>
              ${e.gstin?`<div style="font-size:10px"><strong>GSTIN: ${r(e.gstin)}</strong> (Code: ${r(f)})</div>`:""}
            </div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>${n==="Quotation"?"Quotation No":"Invoice No."}</strong><br>${r(t.number||"-")}</div><div class="meta-cell" style="width:33%"><strong>Date</strong><br><span class="nowrap">${W(t.invoice_date||t.quotation_date)}</span></div><div class="meta-cell" style="width:33%"><strong>Due / Valid</strong><br><span class="nowrap">${W(t.valid_until||t.due_date||t.invoice_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Place of Supply</strong><br>${r(E||"-")}</div><div class="meta-cell" style="width:33%"><strong>Supply Date</strong><br><span class="nowrap">${W(D)}</span></div><div class="meta-cell" style="width:33%"><strong>Rev. Charge</strong><br>${r(h)}</div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Challan No</strong><br>${r(x||"-")}</div><div class="meta-cell" style="width:33%"><strong>Vehicle No</strong><br>${r(k||"-")}</div><div class="meta-cell" style="width:33%"><strong>State Code</strong><br>${r(f)}</div></div>
          </div>
        </div>
      </div>`);const se=(ee,$e,Ne="")=>`
    <div class="kv-row">
      <span class="kv-k ${Ne}">${ee}</span>
      <span class="kv-sep">:</span>
      <span class="kv-v">${$e}</span>
    </div>`,Me=(ee,$e,Ne)=>`
    <div class="state-split">
      <div class="state-main">
        <span class="kv-k ${ee}">State</span>
        <span class="kv-sep">:</span>
        <span class="kv-v">${r($e||"-")}</span>
      </div>
      <div class="state-code-box">
        <span class="state-code-lbl">State<br>Code</span>
        <span class="state-code-val">: ${r(Ne||"-")}</span>
      </div>
    </div>`,Ht=Number(t.cash_discount||0),Gt=Number(t.additional_charges||0),Wt=Number(t.round_off||0);return`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${r(n)} - ${r(t.number||"")}</title>
<style>${fe}</style>
</head>
<body>
  <div class="sheet">
    ${o.show_watermark&&o.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${r(o.watermark)}</div>`:""}
    ${o.show_business_slogan&&o.business_slogan?`<div style="text-align:center;font-size:9.5px;color:#475569;padding:4px 8px;border-bottom:1px solid #e2e8f0">▲ ${r(o.business_slogan)}</div>`:""}
    ${o.show_header?oe:""}

    ${!H&&!K&&!M?`
    <div class="title-strip">
      <div class="title-main">${r(n.toUpperCase())}</div>
      ${o.show_copy_box?`
      <div class="copy-box">
        <div class="copy-row"><span class="copy-chk">✓</span><span class="copy-lbl">Original for Recipient</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Duplicate for Transporter</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Triplicate for Supplier</span></div>
      </div>`:""}
    </div>

    <div class="grid-2">
      <div class="col-2 col-pad">
        ${se("Reverse Charge",r(h))}
        ${se(n==="Quotation"?"Quotation No.":"Invoice No.",r(t.number||"-"))}
        ${se(n==="Quotation"?"Quotation Date":"Invoice Date",`<span class="nowrap">${W(t.invoice_date||t.quotation_date)}</span>`)}
        ${Me("",a,f)}
      </div>
      <div class="col-2 col-pad">
        ${se(n==="Quotation"?"Valid Until":"Challan No.",n==="Quotation"?`<span class="nowrap">${W(t.valid_until)}</span>`:r(x))}
        ${se("Vehicle No.",r(k))}
        ${se("Date of Supply",`<span class="nowrap">${W(D)}</span>`)}
        ${se("Place of Supply",r(E))}
      </div>
    </div>
    `:""}

    ${K?`
    <div style="display:table;width:100%;table-layout:fixed;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div style="word-break:break-word"><strong>${r(O)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${r(w)}</div>
        <div style="font-size:10px;margin-top:2px">GSTIN: ${r(t.customer_gstin||"-")}</div>
      </div>
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div style="word-break:break-word"><strong>${r($)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${r(S)}</div>
        <div style="font-size:10px;margin-top:2px">State: ${r(A||"-")} (${r(I)})</div>
      </div>
      <div style="display:table-cell;width:32%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        ${se("Number",r(t.number||"-"),"narrow")}
        ${se("Date",`<span class="nowrap">${W(t.invoice_date||t.quotation_date)}</span>`,"narrow")}
        ${se("Supply",r(E||"-"),"narrow")}
      </div>
    </div>
    `:H?"":`
    <div class="grid-2">
      <div class="col-2">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div class="col-pad">
          ${se("Name",r(O),"narrow")}
          ${se("Address",r(w),"narrow")}
          ${se("GSTIN",r(t.customer_gstin||"-"),"narrow")}
          ${Me("narrow",g,B)}
        </div>
      </div>
      <div class="col-2">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div class="col-pad">
          ${se("Name",r($),"narrow")}
          ${se("Address",r(S),"narrow")}
          ${se("GSTIN",r(T||"-"),"narrow")}
          ${Me("narrow",A,I)}
        </div>
      </div>
    </div>
    `}

    <table class="items">
      ${ge}
      <thead>
        <tr>
          <th rowspan="2">Sr.<br>No.</th>
          <th rowspan="2">Name of product</th>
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
      <tbody>${X}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r num">${Ye(p)}</td>
          <td colspan="2"></td>
          <td class="r num">${z(t.taxable_total)}</td>
          ${m?`
            <td></td><td class="r num">${z(t.igst_total)}</td>
          `:`
            <td></td><td class="r num">${z(t.cgst_total)}</td>
            <td></td><td class="r num">${z(t.sgst_total)}</td>
          `}
          <td class="r num">${z(t.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    ${H?`
    <table class="items" style="margin-top:4px;border-top:1.2px solid ${Y};flex:0">
      <thead>
        <tr>
          <th>HSN/SAC</th><th>QTY</th><th>Taxable Value</th><th>CGST + SGST / IGST</th><th>Total Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c">${r(((Vt=s[0])==null?void 0:Vt.hsn_sac)||"-")}</td>
          <td class="r num">${Ye(p)}</td>
          <td class="r num">${z(t.taxable_total)}</td>
          <td class="r num">${m?`IGST ${z(t.igst_total)}`:`CGST ${z(t.cgst_total)} + SGST ${z(t.sgst_total)}`}</td>
          <td class="r num"><strong>${z(y)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-wrap">
      <div class="mid-split">
        <div class="b-left">
          <div class="words-blk">
            <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
            <div style="font-size:11px;font-weight:500">${r(rn(t.grand_total))}</div>
          </div>
          ${o.show_bank_upi?`
          <div class="bank-blk">
            <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank Details</div>
            <div class="bank-row"><span class="bank-k">Account Holder Name :</span><span class="bank-v">${r(b.holder)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Account Number :</span><span class="bank-v">${r(b.acc)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank IFSC Code :</span><span class="bank-v">${r(b.ifsc)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Name :</span><span class="bank-v">${r(b.bank)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Branch Name :</span><span class="bank-v">${r(b.branch)}</span></div>
            ${e.upi_id?`<div class="bank-row"><span class="bank-k">UPI ID :</span><span class="bank-v">${r(e.upi_id)}</span></div>`:""}
          </div>`:""}
        </div>

        <div class="b-right">
          <div class="tot-line hi"><span class="tot-k">Total Amount Before Tax</span><span class="tot-sep">:</span><span class="tot-v">${z(t.taxable_total)}</span></div>
          ${m?`
            <div class="tot-line"><span class="tot-k">Add : IGST</span><span class="tot-sep">:</span><span class="tot-v">${z(t.igst_total)}</span></div>
          `:`
            <div class="tot-line"><span class="tot-k">Add : CGST</span><span class="tot-sep">:</span><span class="tot-v">${z(t.cgst_total)}</span></div>
            <div class="tot-line"><span class="tot-k">Add : SGST</span><span class="tot-sep">:</span><span class="tot-v">${z(t.sgst_total)}</span></div>
          `}
          ${Ht?`<div class="tot-line"><span class="tot-k">Less : Cash Discount</span><span class="tot-sep">:</span><span class="tot-v">-${z(Ht)}</span></div>`:""}
          ${Gt?`<div class="tot-line"><span class="tot-k">Add : Other Charges</span><span class="tot-sep">:</span><span class="tot-v">${z(Gt)}</span></div>`:""}
          <div class="tot-line hi"><span class="tot-k">Tax Amount : GST</span><span class="tot-sep">:</span><span class="tot-v">${z(y)}</span></div>
          ${Wt?`<div class="tot-line"><span class="tot-k">Round Off Value</span><span class="tot-sep">:</span><span class="tot-v">${z(Wt)}</span></div>`:""}
          <div class="tot-line hi"><span class="tot-k">Amount With Tax</span><span class="tot-sep">:</span><span class="tot-v">${z(t.grand_total)}</span></div>
        </div>
      </div>

      <div class="footer-split">
        <div class="terms-cell">
          ${o.show_terms?`
            <div style="font-weight:800;margin-bottom:4px">Terms And Conditions</div>
            <div style="font-size:10px;color:#111827;line-height:1.45">${V}</div>
            ${t.notes?`<div style="margin-top:4px;font-size:10px"><strong>Note:</strong> ${r(t.notes)}</div>`:""}
          `:""}
        </div>
        <div class="sign-cell">
          ${o.show_signature?`
          <div class="sign-inner">
            <div style="font-size:10px;font-weight:700">Certified that the particular given above are true and correct<br><span style="font-size:11.5px;font-weight:800">For, ${r(L)}</span></div>
            <div>${c?`<img src="${r(c)}" alt="Sign" style="max-height:46px;object-fit:contain">`:'<div style="height:36px"></div>'}</div>
            <div style="font-size:10px">Authorised Signatory${o.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
          </div>`:""}
        </div>
      </div>
    </div>
    ${o.show_bottom_slogan&&o.bottom_slogan?`<div style="text-align:center;font-size:9.5px;color:#475569;padding:5px 8px;border-top:1px solid #cbd5e1">${r(o.bottom_slogan)} &middot; Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}const je=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function cn(t,e,n="all"){const i=`invoices:${n}`,o=e.getScreenState?e.getScreenState(i,{activeChip:"All",dateRange:"all",searchQ:""}):{};let l=o.activeChip||"All",d=o.dateRange||"all",u=o.searchQ||"",c=25;const s=()=>{var v;return(v=e.setScreenState)==null?void 0:v.call(e,i,{activeChip:l,dateRange:d,searchQ:u})};async function m(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${ae(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>e.back();try{const b=await C(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");y(b)}catch(v){P(v.message)}}function p(v){const b=String(v||"").toLowerCase();return b==="paid"?"ref-badge-status paid":b==="partial"?"ref-badge-status partial":b==="draft"||b==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function y(v){const b=v.filter(g=>{if(l==="E-Invoices"&&!String(g.invoice_type||"").toLowerCase().includes("e-invoice")&&!g.irn||l==="Export Invoices"&&!String(g.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(l)&&String(g.status)!==l||!Te(g.invoice_date,d))return!1;if(u.trim()){const B=u.toLowerCase();return String(g.number||"").toLowerCase().includes(B)||String(g.customer_name||"").toLowerCase().includes(B)}return!0}),a=b.slice(0,c);if(n==="retail"&&!v.length){t.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left">
            <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
            <h1>Retail Invoices</h1>
          </div>
          <button type="button" style="color:#111827;font-size:15px;font-weight:500" id="invListCreateBtn">Create New</button>
        </div>
        <div class="ret-empty-state" id="retEmptyTapArea">
          <div><strong id="retTapHereBtn" style="color:#111827;cursor:pointer">Tap here</strong> to create your<br>first Retail Invoice<br>or<br>Use <strong style="color:#111827">Create New</strong> button in<br>the top</div>
        </div>`,document.getElementById("invListBackBtn").onclick=()=>e.back(),document.getElementById("invListCreateBtn").onclick=()=>e.navigate("invoice-create",{invoiceType:"Retail"}),document.getElementById("retTapHereBtn").onclick=()=>e.navigate("invoice-create",{invoiceType:"Retail"}),document.getElementById("retEmptyTapArea").onclick=()=>e.navigate("invoice-create",{invoiceType:"Retail"});return}t.innerHTML=`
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
            <input id="invSearchInput" value="${r(u)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invFilterSlidersBtn" aria-label="Filters">🎛</button>
        </div>

        <div class="ref-chip-row">
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(g=>`<button type="button" class="ref-chip ${l===g?"active":""}" data-ichip="${g}">${g}</button>`).join("")}
        </div>

        ${a.length?a.map(g=>{const B=Math.max(0,Number(g.grand_total)-Number(g.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${g.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${r(g.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(g.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${r(g.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${W(g.invoice_date)}</div>
              </div>
              <span class="${p(g.status)}">${r(g.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${g.id}" data-cid="${g.customer_id}" data-bal="${B}">
                <span>🧾</span>
                <span>${B<=0&&g.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${g.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${b.length>a.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${b.length-a.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>e.back(),document.getElementById("invListCreateBtn").onclick=()=>e.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=g=>{u=g.target.value,s(),y(v)},document.querySelectorAll("[data-ichip]").forEach(g=>{g.onclick=()=>{l=g.dataset.ichip,s(),y(v)}});const f=document.getElementById("loadMoreInvBtn");f&&(f.onclick=()=>{c+=25,y(v)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{R({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${je.map(g=>`<button type="button" class="filter-chip ${d===g.id?"active":""}" data-fdr="${g.id}">${g.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(g=>`<button type="button" class="filter-chip ${l===g?"active":""}" data-fst="${g}">${g}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(g=>{g.onclick=()=>{d=g.dataset.fdr,s(),q(),y(v)}}),document.querySelectorAll("[data-fst]").forEach(g=>{g.onclick=()=>{l=g.dataset.fst,s(),q(),y(v)}})}})},document.querySelectorAll(".ref-inv-card").forEach(g=>{g.onclick=B=>{B.target.closest(".inv-card-pay")||B.target.closest(".inv-card-more")||gt(Number(g.dataset.id),e,{onDone:m})}}),document.querySelectorAll(".inv-card-pay").forEach(g=>{g.onclick=B=>{B.stopPropagation();const _=Number(g.dataset.bal||0);if(_<=0){gt(Number(g.dataset.id),e,{onDone:m});return}Ce("customer",{party_id:Number(g.dataset.cid),document_id:Number(g.dataset.id),amount:_},m,e)}}),document.querySelectorAll(".inv-card-more").forEach(g=>{g.onclick=B=>{B.stopPropagation(),Tn(Number(g.dataset.id),m,e)}})}m()}async function gt(t,e,{onDone:n}={}){var b;const i=document.getElementById("nbDraftOverlay");i&&i.remove();const o=await C(`/api/invoices/${t}`),l=((b=e.boot)==null?void 0:b.business)||{},d=o.invoice_type==="Retail"?"Retail Invoice":o.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",u=ce(o,l,d);Math.max(0,Number(o.grand_total)-Number(o.paid_amount||0));const c=document.createElement("div");c.id="nbDraftOverlay",c.className="ref-overlay-page",c.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",c.innerHTML=`
    <div class="sub-header yellow-top" style="flex-shrink:0">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${r(o.number)} (${r(o.status||"Draft")})</h1>
      </div>
      <button type="button" class="btn btn-sm btn-dark" id="draftEditTopBtn">Edit</button>
    </div>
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
    </div>`,document.body.appendChild(c);const s=nt(document.getElementById("draftPdfViewport"),u),m=()=>{s(),c.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=m,document.getElementById("draftDoneBtn").onclick=m,document.getElementById("draftEditTopBtn").onclick=()=>{s(),c.remove(),e.navigate("invoice-create",{editId:o.id})},document.getElementById("draftPrintBtn").onclick=()=>ve(u,o.number);const p=o.invoice_type==="Retail"?"retail_invoice":o.invoice_type==="Proforma"?"proforma_invoice":"invoice",y=Ie(p,o.number,o.customer_name||l.name),v=Ee(o.customer_name||l.name,l.name);document.getElementById("draftSharePdfBtn").onclick=()=>me({html:u,filename:y,title:`${d} ${o.number}`,text:v,phone:o.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>me({html:u,filename:y,title:`${d} ${o.number}`,text:v,phone:o.customer_phone||"",preferWhatsApp:!0})}async function Tn(t,e,n){var c;const i=await C(`/api/invoices/${t}`),o=((c=n.boot)==null?void 0:c.business)||{},l=Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0)),d=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",u=i.payments||[];R({title:`${i.number} (${i.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${r(i.customer_name)}</div>
        <div class="text-xs muted">Date: ${W(i.invoice_date)} · Due: ${W(i.due_date)} · ${r(i.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${z(i.grand_total)}</strong> · Paid: <strong>${z(i.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${z(l)}</strong></div>
      </div>

      ${(i.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${i.items.length})</div>
          ${i.items.slice(0,5).map(s=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${r(s.product_name||s.description||"Item")} × ${s.quantity} ${r(s.unit||"")}</span>
              <strong>${z(s.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${u.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${u.length})</div>
          ${u.map(s=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${W(s.payment_date)} · ${r(s.payment_mode||s.mode||"UPI")}</span>
              <strong style="color:#15803d">${z(s.amount)}</strong>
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
      ${i.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const s=ce(i,o,d),m=i.invoice_type==="Retail"?"retail_invoice":i.invoice_type==="Proforma"?"proforma_invoice":"invoice",p=Ie(m,i.number,i.customer_name||o.name),y=Ee(i.customer_name||o.name,o.name);document.getElementById("actInvPrint").onclick=()=>ve(s,i.number),document.getElementById("actInvShareFile").onclick=()=>me({html:s,filename:p,title:`${d} ${i.number}`,text:y,phone:i.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{q(),n.navigate("invoice-create",{editId:i.id})},document.getElementById("actInvWa").onclick=()=>me({html:s,filename:p,title:`${d} ${i.number}`,text:y,phone:i.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{kn({to:i.customer_email||"",subject:`${d} ${i.number} - ${o.name||"Nest Books"}`,body:`Dear ${i.customer_name},

Please find ${d} ${i.number} (${W(i.invoice_date)}).
Grand Total: ${z(i.grand_total)}
Balance Due: ${z(l)}

Regards,
${o.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{q(),Ce("customer",{party_id:i.customer_id,document_id:i.id,amount:l||i.grand_total},e,n)},document.getElementById("actInvDup").onclick=async()=>{const b=await C(`/api/invoices/${i.id}/duplicate`,{method:"POST",body:"{}"});q(),P(`Duplicated as ${b.number}`),e()};const v=document.getElementById("actInvCancel");v&&(v.onclick=async()=>{await Le({title:"Cancel Invoice",message:`Mark ${i.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await C(`/api/invoices/${i.id}/cancel`,{method:"POST",body:"{}"}),q(),P("Invoice cancelled"),e())}),document.getElementById("actInvDel").onclick=async()=>{await Le({title:"Delete Invoice",message:`Move ${i.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await C(`/api/invoices/${i.id}`,{method:"DELETE"}),q(),P("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),e())}}})}async function ni(t,e){const n=e.getScreenState?e.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let i=n.qSearch||"",o=n.qStatus||"All",l=n.dateRange||"all",d=!!n.showFilters;const u=()=>{var p;return(p=e.setScreenState)==null?void 0:p.call(e,"quotations",{qSearch:i,qStatus:o,dateRange:l,showFilters:d})};async function c(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${ae(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const p=await C("/api/quotations");m(p)}function s(p,y){const v=String(p||"Pending");return y==="All"?!0:y==="Pending"?v==="Pending"||v==="Draft"||v==="Sent":y==="Accepted"?v==="Accepted"||v==="Converted":y==="Cancelled"?v==="Cancelled"||v==="Rejected":v===y}function m(p){const y=p.filter(f=>!(!s(f.status,o)||!Te(f.quotation_date,l)||i&&!String((f.number||"")+(f.customer_name||"")).toLowerCase().includes(i.toLowerCase()))),v=!p.length&&!i&&o==="All"&&l==="all";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${r(i)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${d?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${je.map(f=>`<button type="button" class="filter-chip ${l===f.id?"active":""}" data-qdr="${f.id}">${f.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(f=>`<button type="button" class="ref-chip ${o===f?"active":""}" data-qst="${f}">${f}</button>`).join("")}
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
        `:y.length?y.map(f=>`
          <div class="ref-inv-card q-card" data-id="${f.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(f.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(f.number)} · ${W(f.quotation_date)}${f.valid_until?` · Valid till ${W(f.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${z(f.grand_total)}</div>
                <span class="${_e(f.status)}" style="margin-top:4px;display:inline-block">${r(f.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const b=()=>e.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=b;const a=document.getElementById("qEmptyCreateBtn");a&&(a.onclick=b),document.getElementById("qToggleFilterBtn").onclick=()=>{d=!d,u(),m(p)},document.getElementById("qSearchInp").oninput=f=>{i=f.target.value,u(),m(p)},document.querySelectorAll("[data-qdr]").forEach(f=>{f.onclick=()=>{l=f.dataset.qdr,u(),m(p)}}),document.querySelectorAll("[data-qst]").forEach(f=>{f.onclick=()=>{o=f.dataset.qst,u(),m(p)}}),document.querySelectorAll(".q-card").forEach(f=>{f.onclick=()=>ii(Number(f.dataset.id),c,e)})}c()}async function ai(t,e,n={}){var y;const{onDone:i}=n,o=await C(`/api/quotations/${t}`),l=((y=e.boot)==null?void 0:y.business)||{},d=ce(o,l,"Quotation"),u=document.createElement("div");u.className="ref-overlay-page",u.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",u.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${r(o.number)}</h2>
      </div>
      <button type="button" id="qDraftEditTopBtn" style="font-size:14px;font-weight:600;color:#111827">Edit</button>
    </div>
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
    </div>`,document.body.appendChild(u);const c=nt(document.getElementById("qDraftPdfViewport"),d),s=()=>{c(),u.remove(),i&&i()};document.getElementById("qDraftCloseBtn").onclick=s,document.getElementById("qDraftDoneBtn").onclick=s,document.getElementById("qDraftEditTopBtn").onclick=()=>{c(),u.remove(),e.navigate("quotation-create",{editId:o.id})},document.getElementById("qDraftPrintBtn").onclick=()=>ve(d,o.number);const m=Ie("quotation",o.number,o.customer_name||l.name),p=Ee(o.customer_name||l.name,l.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>me({html:d,filename:m,title:`Quotation ${o.number}`,text:p,phone:o.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>me({html:d,filename:m,title:`Quotation ${o.number}`,text:p,phone:o.customer_phone||"",preferWhatsApp:!0})}async function ii(t,e,n){var l;const i=await C(`/api/quotations/${t}`),o=((l=n.boot)==null?void 0:l.business)||{};R({title:`Quotation ${i.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${r(i.customer_name)}</div>
        <div class="text-xs muted">Date: ${W(i.quotation_date)} · Valid: ${W(i.valid_until)} · Total: <strong>${z(i.grand_total)}</strong></div>
      </div>
      ${(i.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${i.items.length})</div>
          ${i.items.map(d=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${r(d.product_name||"Item")} × ${d.quantity}</span><strong>${z(d.total)}</strong></div>`).join("")}
        </div>`:""}
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="qPrintBtn">Preview / PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="qConvertBtn">${i.converted_invoice_id?"Converted":"Convert to Invoice"}</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="qWaBtn">WhatsApp</button>
        <button type="button" class="btn btn-outline btn-sm" id="qMailBtn">Email</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="qEditBtn">Edit</button>
        <button type="button" class="btn btn-danger btn-sm" id="qDelBtn">Delete</button>
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>ve(ce(i,o,"Quotation"),i.number);const d=document.getElementById("qConvertBtn");i.converted_invoice_id&&(d.disabled=!0),d.onclick=async()=>{const u=await C(`/api/quotations/${i.id}/convert`,{method:"POST",body:"{}"});q(),P(`Converted to Invoice ${u.number}`),await n.reloadBoot(),e()},document.getElementById("qWaBtn").onclick=()=>me({html:ce(i,o,"Quotation"),filename:Ie("quotation",i.number,i.customer_name||o.name),title:`Quotation ${i.number}`,text:Ee(i.customer_name||o.name,o.name),phone:i.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{kn({subject:`Quotation ${i.number} - ${o.name||"Nest Books"}`,body:`Dear ${i.customer_name},

Please find Quotation ${i.number} for ${z(i.grand_total)}.

Regards,
${o.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{q(),n.navigate("quotation-create",{editId:i.id})},document.getElementById("qDelBtn").onclick=async()=>{await Le({title:"Delete Quotation",message:`Archive ${i.number}?`,confirmLabel:"Delete",danger:!0})&&(await C(`/api/quotations/${i.id}`,{method:"DELETE"}),q(),P("Quotation moved to Restore Deleted Docs"),e())}}})}async function oi(t,e){const n=e.getScreenState?e.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let i=n.q||"",o=n.dateRange||"all",l=!!n.showFilters;const d=()=>{var s;return(s=e.setScreenState)==null?void 0:s.call(e,"proforma",{q:i,dateRange:o,showFilters:l})};async function u(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ae(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const s=await C("/api/invoices?type=Proforma");c(s)}function c(s){const m=s.filter(b=>!(!Te(b.invoice_date,o)||i&&!String((b.number||"")+(b.customer_name||"")).toLowerCase().includes(i.toLowerCase()))),p=!s.length&&!i&&o==="all";t.innerHTML=`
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
            <input id="pfSearchInp" value="${r(i)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="pfFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${l?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${je.map(b=>`<button type="button" class="filter-chip ${o===b.id?"active":""}" data-pfdr="${b.id}">${b.label}</button>`).join("")}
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
        `:m.length?m.map(b=>`
          <div class="ref-inv-card pf-card" data-id="${b.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(b.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(b.number)} · ${W(b.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${z(b.grand_total)}</div>
                <span class="${_e(b.status)}" style="margin-top:4px;display:inline-block">${r(b.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const y=()=>e.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=y;const v=document.getElementById("pfEmptyCreateBtn");v&&(v.onclick=y),document.getElementById("pfFilterBtn").onclick=()=>{l=!l,d(),c(s)},document.getElementById("pfSearchInp").oninput=b=>{i=b.target.value,d(),c(s)},document.querySelectorAll("[data-pfdr]").forEach(b=>{b.onclick=()=>{o=b.dataset.pfdr,d(),c(s)}}),document.querySelectorAll(".pf-card").forEach(b=>{b.onclick=()=>Tn(Number(b.dataset.id),u,e)})}u()}const ht={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"},"job-work":{moduleKey:"job-work",title:"Job Work",searchPlaceholder:"Search Job Work",subTabs:["Job Work","Job Work Return"],subMatch:{"Job Work":"Job Work","Job Work Return":"Job Work Return"},emptyHeading:"No Job Work created yet",emptyStyle:"challan",ctaLabel:"Create Job Work",invoiceType:"JobWork",defaultSubType:"Job Work",pdfPrefix:"job_work",defaultDocPrefix:"JW"}};async function si(t,e,n){const i=e.getScreenState?e.getScreenState(n.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let o=i.q||"",l=i.subType||"All",d=i.dateRange||"all",u=!!i.showFilters;const c=()=>{var p;return(p=e.setScreenState)==null?void 0:p.call(e,n.moduleKey,{q:o,subType:l,dateRange:d,showFilters:u})};async function s(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${r(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ae(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const p=await C(`/api/module-records?module=${encodeURIComponent(n.moduleKey)}`);m(p)}function m(p){const y=p.filter(f=>{const B=(typeof f.data=="string"?(()=>{try{return JSON.parse(f.data)}catch{return{}}})():f.data||{}).sub_type||n.defaultSubType;return!(l!=="All"&&n.subMatch[l]&&B!==n.subMatch[l]||!Te(f.record_date,d)||o&&!String((f.doc_number||"")+(f.party_name||"")+(f.title||"")).toLowerCase().includes(o.toLowerCase()))}),v=!p.length&&!o&&l==="All"&&d==="all";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${r(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="dnSearchInp" value="${r(o)}" placeholder="${r(n.searchPlaceholder)}">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="dnFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${u?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${je.map(f=>`<button type="button" class="filter-chip ${d===f.id?"active":""}" data-dndr="${f.id}">${f.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${n.subTabs.map(f=>`<button type="button" class="ref-chip ${l===f?"active":""}" data-dnst="${f}">${f}</button>`).join("")}
        </div>

        ${v?n.emptyStyle==="challan"?`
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
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${r(n.emptyHeading)}</div>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${r(n.ctaLabel)}</span>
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
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px">${r(n.emptyHeading)}</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${r(n.ctaLabel)}</span>
            </button>
          </div>
        `:y.length?y.map(f=>`
          <div class="ref-inv-card dn-card" data-id="${f.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(f.party_name||f.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(f.doc_number||`${n.defaultDocPrefix}-${f.id}`)} · ${W(f.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${z(f.amount)}</div>
                <span class="${_e(f.status)}" style="margin-top:4px;display:inline-block">${r(f.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${r(n.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const b=()=>e.navigate("invoice-create",{invoiceType:n.invoiceType});document.getElementById("dnCreateTopBtn").onclick=b;const a=document.getElementById("dnEmptyCreateBtn");a&&(a.onclick=b),document.getElementById("dnFilterBtn").onclick=()=>{u=!u,c(),m(p)},document.getElementById("dnSearchInp").oninput=f=>{o=f.target.value,c(),m(p)},document.querySelectorAll("[data-dndr]").forEach(f=>{f.onclick=()=>{d=f.dataset.dndr,c(),m(p)}}),document.querySelectorAll("[data-dnst]").forEach(f=>{f.onclick=()=>{l=f.dataset.dnst,c(),m(p)}}),document.querySelectorAll(".dn-card").forEach(f=>{f.onclick=()=>{const g=p.find(B=>String(B.id)===f.dataset.id);g&&Ut(g,e,{moduleKey:n.moduleKey,onDone:s})}})}s()}function Ut(t,e,n={}){var g;const{onDone:i}=n,o=n.moduleKey||t.module_key||"debit-notes",l=ht[o]||ht["debit-notes"],d=((g=e.boot)==null?void 0:g.business)||{},u=typeof t.data=="string"?(()=>{try{return JSON.parse(t.data)}catch{return{}}})():t.data||{},c=u.sub_type||l.defaultSubType,s=Array.isArray(u.items)&&u.items.length?u.items:[{product_name:t.title||c,quantity:1,unit:"NOS",rate:t.amount,total:t.amount}],m={number:t.doc_number||`${l.defaultDocPrefix}-${t.id}`,invoice_date:t.record_date,customer_name:t.party_name||"Party",billing_address:u.billing_address||"",customer_gstin:u.customer_gstin||"",customer_phone:u.customer_phone||"",taxable_total:u.taxable_total??t.amount,cgst_total:u.cgst_total||0,sgst_total:u.sgst_total||0,igst_total:u.igst_total||0,grand_total:t.amount,notes:t.notes||"",terms_conditions:u.terms_conditions||"",items:s},p=ce(m,d,c),y=document.createElement("div");y.className="ref-overlay-page",y.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",y.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="dnDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">${r(c)} ${r(m.number)}</h2>
      </div>
      <button type="button" id="dnDraftEditBtn" style="font-size:14px;font-weight:600;color:#111827">Edit</button>
    </div>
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
    </div>`,document.body.appendChild(y);const v=nt(y.querySelector("#dnDraftViewport"),p),b=()=>{v(),y.remove(),i&&i()};y.querySelector("#dnDraftCloseBtn").onclick=b,y.querySelector("#dnDraftDoneBtn").onclick=b,y.querySelector("#dnDraftEditBtn").onclick=()=>{v(),y.remove(),e.navigate("invoice-create",{invoiceType:l.invoiceType,editModuleId:t.id})},y.querySelector("#dnDraftPrintBtn").onclick=()=>ve(p,m.number);const a=Ie(l.pdfPrefix,m.number,m.customer_name||d.name),f=Ee(m.customer_name||d.name,d.name);y.querySelector("#dnDraftShareBtn").onclick=()=>me({html:p,filename:a,title:`${c} ${m.number}`,text:f,phone:m.customer_phone||""}),y.querySelector("#dnDraftWaBtn").onclick=()=>me({html:p,filename:a,title:`${c} ${m.number}`,text:f,phone:m.customer_phone||"",preferWhatsApp:!0})}function li(t,e){let n="sort",i={...t};const o=document.createElement("div");o.className="ref-overlay-page";const l=[["sort","Sort by"],["date","Date"],["ret","Job Work Return Status"],["eway","E-Waybill Status"],["amt","Job Work Amount"]];function d(){let u="";const c=(p,y,v)=>`
      <button type="button" class="jwf-opt" data-v="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${v===p?"#f5c518":"transparent"};background:${v===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${v===p?"600":"400"};color:#111827">
        <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${v===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${v===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
        <span>${y}</span>
      </button>`;n==="sort"?u=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([p,y])=>c(p,y,i.sortBy)).join(""):n==="date"?u=je.map(p=>c(p.id,p.label,i.dateRange)).join(""):n==="ret"?u=["All","Pending","Returned"].map(p=>c(p,p,i.retStatus)).join(""):n==="eway"?u=["All","Generated","Not Generated"].map(p=>c(p,p,i.ewayStatus)).join(""):u=`
        <div class="field"><label>Min Amount (₹)</label><input class="input" type="number" id="jwfMin" value="${r(i.minAmt)}"></div>
        <div class="field"><label>Max Amount (₹)</label><input class="input" type="number" id="jwfMax" value="${r(i.maxAmt)}"></div>`,o.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="jwfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:136px;border-right:1px solid #e5e7eb;background:#fff">
          ${l.map(([p,y])=>`
            <button type="button" class="jwf-cat" data-cat="${p}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;line-height:1.35;font-weight:${n===p?"700":"400"};background:${n===p?"#fefce8":"#fff"};color:${n===p?"#111827":"#4b5563"}">${y}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${u}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="jwfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="jwfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,o.querySelector("#jwfCloseBtn").onclick=()=>o.remove(),o.querySelectorAll(".jwf-cat").forEach(p=>{p.onclick=()=>{n=p.dataset.cat,d()}}),o.querySelectorAll(".jwf-opt").forEach(p=>{p.onclick=()=>{const y=p.dataset.v;n==="sort"?i.sortBy=y:n==="date"?i.dateRange=y:n==="ret"?i.retStatus=y:n==="eway"&&(i.ewayStatus=y),d()}});const s=o.querySelector("#jwfMin");s&&(s.oninput=p=>{i.minAmt=p.target.value});const m=o.querySelector("#jwfMax");m&&(m.oninput=p=>{i.maxAmt=p.target.value}),o.querySelector("#jwfClearBtn").onclick=()=>{i={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""},o.remove(),e(i)},o.querySelector("#jwfApplyBtn").onclick=()=>{o.remove(),e(i)}}document.body.appendChild(o),d()}async function ri(t,e){let n="Job Work",i="",o={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""};async function l(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div></div><div class="page-body">${ae(3)}</div>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const u=await C("/api/module-records?module=job-work").catch(()=>[]);d(Array.isArray(u)?u:[])}function d(u){let c=u.filter(b=>!(((typeof b.data=="string"?(()=>{try{return JSON.parse(b.data)}catch{return{}}})():b.data||{}).sub_type||"Job Work")!==n||!Te(b.record_date,o.dateRange)||o.minAmt!==""&&Number(b.amount||0)<Number(o.minAmt)||o.maxAmt!==""&&Number(b.amount||0)>Number(o.maxAmt)||i&&!String((b.doc_number||"")+(b.party_name||"")+(b.title||"")).toLowerCase().includes(i.toLowerCase())));c=[...c].sort((b,a)=>o.sortBy==="oldest"?Number(b.id)-Number(a.id):o.sortBy==="high"?Number(a.amount||0)-Number(b.amount||0):o.sortBy==="low"?Number(b.amount||0)-Number(a.amount||0):Number(a.id)-Number(b.id));const s=!c.length&&!i&&o.dateRange==="all",m=n==="Job Work Return"?"No Job Work Return created yet":"No Job Work created yet",p=n==="Job Work Return"?"Create Job Work Return":"Create Job Work";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div>
      </div>
      <div class="page-body" style="padding-bottom:92px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="jwSearchInp" value="${r(i)}" placeholder="Search Job Work">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="jwFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0 14px">
          ${["Job Work","Job Work Return"].map(b=>`
            <button type="button" class="jw-tab-btn" data-jtab="${b}" style="padding:11px 8px;border-radius:999px;font-size:14.5px;font-weight:500;background:${n===b?"#31398c":"#e2e8f0"};color:${n===b?"#fff":"#111827"}">${b}</button>
          `).join("")}
        </div>

        ${s?`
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
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${m}</div>
            <button type="button" class="btn btn-primary" id="jwEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${p}</span>
            </button>
          </div>
        `:c.length?c.map(b=>`
          <div class="ref-inv-card jw-card" data-id="${b.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(b.party_name||b.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(b.doc_number||`JW-${b.id}`)} · ${W(b.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${z(b.amount)}</div>
                <span class="${_e(b.status)}" style="margin-top:4px;display:inline-block">${r(b.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${r(n)} match current filter.</div>`}
      </div>

      <button type="button" id="jwBottomFabBtn" style="position:fixed;left:50%;transform:translateX(-50%);bottom:18px;background:#f5d04c;color:#111827;padding:13px 26px;border-radius:999px;font-size:15px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,0.22);display:inline-flex;align-items:center;gap:8px;white-space:nowrap;z-index:20">
        <span style="font-size:18px">+</span><span>${p}</span>
      </button>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const y=()=>e.navigate("invoice-create",{invoiceType:"JobWork",subType:n}),v=document.getElementById("jwEmptyCreateBtn");v&&(v.onclick=y),document.getElementById("jwBottomFabBtn").onclick=y,document.getElementById("jwSearchInp").oninput=b=>{i=b.target.value,d(u)},document.getElementById("jwFilterBtn").onclick=()=>{li(o,b=>{o=b,d(u)})},t.querySelectorAll(".jw-tab-btn").forEach(b=>{b.onclick=()=>{n=b.dataset.jtab,d(u)}}),t.querySelectorAll(".jw-card").forEach(b=>{b.onclick=()=>{const a=u.find(f=>String(f.id)===b.dataset.id);a&&Ut(a,e,{moduleKey:"job-work",onDone:l})}})}l()}async function di(t,e,{moduleKey:n,title:i}){if(n==="proforma")return oi(t,e);if(n==="job-work")return ri(t,e);if(ht[n])return si(t,e,ht[n]);let o="",l="all";async function d(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${r(i)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${ae(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>e.back();const s=await C(`/api/module-records?module=${encodeURIComponent(n)}`);u(s)}function u(s){const m=s.filter(p=>!(!Te(p.record_date,l)||o&&!String((p.title||"")+(p.party_name||"")+(p.doc_number||"")).toLowerCase().includes(o.toLowerCase())));t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${r(i)} (${m.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${r(o)}" placeholder="Search ${r(i)}...">
        <div class="filter-chips">
          ${je.map(p=>`<button type="button" class="filter-chip ${l===p.id?"active":""}" data-mdr="${p.id}">${p.label}</button>`).join("")}
        </div>
        ${m.length?m.map(p=>{var y;return`
          <div class="doc-card mod-rec-card" data-id="${p.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(p.title||p.doc_number||i)}</div><div class="text-xs muted">${r(p.party_name||((y=p.data)==null?void 0:y.party)||"-")} · ${W(p.record_date)}${p.doc_number?` · ${r(p.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${z(p.amount)}</div><span class="${_e(p.status)}">${r(p.status)}</span></div>
            </div>
            ${p.notes?`<div class="text-xs muted">${r(p.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${r(i)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>e.back(),document.getElementById("modSearchInp").oninput=p=>{o=p.target.value,u(s)},document.querySelectorAll("[data-mdr]").forEach(p=>{p.onclick=()=>{l=p.dataset.mdr,u(s)}}),document.getElementById("modAddBtn").onclick=()=>c(null),document.querySelectorAll(".mod-rec-card").forEach(p=>{p.onclick=()=>{const y=s.find(v=>String(v.id)===p.dataset.id);y&&c(y)}})}async function c(s){var a,f;const m=((a=e.boot)==null?void 0:a.business)||{},p=typeof(s==null?void 0:s.data)=="string"?(()=>{try{return JSON.parse(s.data)}catch{return{}}})():(s==null?void 0:s.data)||{};let y=[];try{y=await C("/api/invoices")}catch{}const v=((f=e.boot)==null?void 0:f.customers)||[],b=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${r(p.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${r(p.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${r(p.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(p.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${r(p.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${r(p.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${r(p.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${r(p.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${r(p.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${r(p.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${r(p.valid_until||Fe(Q(),15))}"></div>`:"";R({title:s?`Edit ${i}`:`New ${i}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${r((s==null?void 0:s.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${r((s==null?void 0:s.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${r((s==null?void 0:s.record_date)||Q())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${r((s==null?void 0:s.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((s==null?void 0:s.amount)||0)}"></div>
          </div>
          ${b()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(g=>`<option ${((s==null?void 0:s.status)||"Active")===g?"selected":""}>${g}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${r((s==null?void 0:s.notes)||"")}</textarea></div>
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
        </form>`,onOpen:()=>{const g=document.getElementById("modCancelBtn");if(g&&(g.onclick=q),document.getElementById("modLinkCustBtn").onclick=()=>ft({title:"Pick Customer",items:v,labelFn:$=>$.name,subFn:$=>$.gstin||$.phone||$.state||"",onSelect:$=>{document.getElementById("modPartyInp").value=$.name}}),document.getElementById("modLinkInvBtn").onclick=()=>ft({title:"Link Existing Invoice",items:y,labelFn:$=>`${$.number} · ${$.customer_name||"Customer"}`,subFn:$=>`${W($.invoice_date)} · ${z($.grand_total)}`,onSelect:$=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${i} - ${$.number}`),document.getElementById("modPartyInp").value=$.customer_name||"",document.getElementById("modAmtInp").value=Number($.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=$.number);const T=document.querySelector('#modRecForm input[name="linked_invoice"]');T&&(T.value=$.number)}}),s){document.getElementById("modPrintBtn").onclick=()=>{const T={number:s.doc_number||`${n.toUpperCase()}-${s.id}`,invoice_date:s.record_date,customer_name:s.party_name||"Party",taxable_total:s.amount,grand_total:s.amount,notes:s.notes,items:[{product_name:s.title||i,quantity:1,unit:"NOS",rate:s.amount,total:s.amount}]};ve(ce(T,m,i),T.number)},document.getElementById("modWaBtn").onclick=()=>{bt(`${i}: ${s.title||s.doc_number}
Party: ${s.party_name||"-"}
Date: ${W(s.record_date)}
Amount: ${z(s.amount)}
- ${m.name||"Nest Books"}`)};const $=document.getElementById("modConvertProformaBtn");$&&($.onclick=async()=>{var h,x;const T=v.find(k=>(k.name||"").toLowerCase()===(s.party_name||"").toLowerCase())||v[0],A=(x=(h=e.boot)==null?void 0:h.products)==null?void 0:x[0];if(!T||!A)return P("Ensure at least 1 customer and 1 product exist");const I=await C("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:T.id,invoice_type:"Tax",invoice_date:Q(),notes:`Converted from Proforma ${s.doc_number||s.title}`,items:[{product_id:A.id,quantity:1,rate:Number(s.amount||A.sale_price||0),gst_rate:Number(A.gst_rate??18)}]})});await C(`/api/module-records/${s.id}`,{method:"PUT",body:JSON.stringify({...s,status:"Completed"})}),q(),P(`Converted to Tax Invoice ${I.number}`),d()})}const B=document.getElementById("modRecForm");B.onsubmit=async $=>{$.preventDefault();const T=Object.fromEntries(new FormData(B).entries()),A=["title","doc_number","record_date","party_name","amount","status","notes"],I={};Object.entries(T).forEach(([x,k])=>{A.includes(x)||(I[x]=k)});const h={module_key:n,title:T.title,doc_number:T.doc_number,record_date:T.record_date,party_name:T.party_name,amount:Number(T.amount||0),status:T.status,notes:T.notes,data:I};s?await C(`/api/module-records/${s.id}`,{method:"PUT",body:JSON.stringify(h)}):await C("/api/module-records",{method:"POST",body:JSON.stringify(h)}),q(),P(`${i} saved`),d()};const _=document.getElementById("modDelBtn");_&&(_.onclick=async()=>{await C(`/api/module-records/${s.id}`,{method:"DELETE"}),q(),P("Moved to Restore Deleted Docs"),d()})}})}d()}async function pn(t,e,n="customer",i="Payment Receipts"){const o=n==="customer",l=o?"Payment Receipt":"Payment Made",d=e.getScreenState?e.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let u=d.q||"",c=d.dateRange||"all",s=!!d.showFilters;const m=()=>{var v;return(v=e.setScreenState)==null?void 0:v.call(e,`pay:${n}`,{q:u,dateRange:c,showFilters:s})};async function p(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${r(l)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${ae(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const v=await C(`/api/payments?party_type=${n}`);y(v)}function y(v){const b=v.filter(B=>!(!Te(B.payment_date,c)||u&&!String((B.party_name||"")+(B.reference||"")+(B.payment_mode||B.mode||"")).toLowerCase().includes(u.toLowerCase()))),a=!v.length&&!u&&c==="all";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${r(l)}</h1></div>
        <button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="paySearchInp" value="${r(u)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="payFilterToggleBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${s?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${je.map(B=>`<button type="button" class="filter-chip ${c===B.id?"active":""}" data-pdr="${B.id}">${B.label}</button>`).join("")}
          </div>
        `:""}

        ${a?`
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
            <div style="font-size:14px;color:#64748b;margin-top:4px">${o?"Create New Payment Receipt":"Create New Payment Made"}</div>
            <button type="button" class="btn btn-primary" id="payEmptyCreateBtn" style="margin-top:20px;padding:12px 26px;border-radius:999px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>+</span><span>Create New Receipt</span>
            </button>
          </div>
        `:b.length?b.map(B=>`
          <div class="ref-inv-card pay-row-card" data-id="${B.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(B.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${B.reference?`#${r(B.reference)} · `:""}${W(B.payment_date)} · ${r(B.payment_mode||B.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${o?"#16a34a":"#dc2626"}">${z(B.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const f=()=>e.navigate(o?"receipt-create":"payment-made-create");document.getElementById("pAddBtn").onclick=f;const g=document.getElementById("payEmptyCreateBtn");g&&(g.onclick=f),document.getElementById("payFilterToggleBtn").onclick=()=>{s=!s,m(),y(v)},document.getElementById("paySearchInp").oninput=B=>{u=B.target.value,m(),y(v)},document.querySelectorAll("[data-pdr]").forEach(B=>{B.onclick=()=>{c=B.dataset.pdr,m(),y(v)}}),document.querySelectorAll(".pay-row-card").forEach(B=>{B.onclick=()=>{var h;const _=b.find(x=>String(x.id)===B.dataset.id);if(!_)return;const $=_.payment_mode||_.mode||"Cash",T=((h=e.boot)==null?void 0:h.business)||{},A={number:_.reference||`REC-${_.id}`,invoice_date:_.payment_date,customer_name:_.party_name,taxable_total:_.amount,grand_total:_.amount,items:[{product_name:`${o?"Payment Receipt":"Payment"} (${$})${_.reference?` · ${_.reference}`:""}`,quantity:1,unit:"NOS",rate:_.amount,total:_.amount}]},I=ce(A,T,l);R({title:`${o?"Payment Receipt":"Payment Voucher"} #${_.reference||_.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${r(_.party_name||"-")}</div>
              <div class="text-xs muted">${W(_.payment_date)} · Mode: ${r($)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${z(_.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>ve(I,A.number),document.getElementById("pRecWaBtn").onclick=()=>me({html:I,filename:Ie("payment_receipt",A.number,_.party_name||T.name),title:`${l} ${A.number}`,text:Ee(_.party_name||T.name,T.name),preferWhatsApp:!0})}})}})}p()}async function ci(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${ae(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>e.back();const i=await C("/api/sales-orders");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(o=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(o.customer_name)}</div><div class="text-xs muted">${r(o.number)} · ${W(o.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${z(o.grand_total)}</div><span class="${_e(o.status)}">${r(o.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${o.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${o.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${o.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>e.back(),document.getElementById("soAddBtn").onclick=()=>pi(n,e),t.querySelectorAll(".so-conv").forEach(o=>{o.onclick=async()=>{await C(`/api/sales-orders/${o.dataset.id}/convert`,{method:"POST",body:"{}"}),P("Converted to Invoice"),await e.reloadBoot(),n()}}),t.querySelectorAll(".so-del").forEach(o=>{o.onclick=async()=>{await C(`/api/sales-orders/${o.dataset.id}`,{method:"DELETE"}),P("Moved to trash"),n()}})}n()}function pi(t,e){var d,u,c;const n=((d=e.boot)==null?void 0:d.customers)||[],i=((u=e.boot)==null?void 0:u.products)||[],o={customer_id:((c=n[0])==null?void 0:c.id)||"",order_date:Q(),due_date:Fe(Q(),10),items:i[0]?[{product_id:i[0].id,product_name:i[0].name,quantity:1,rate:Number(i[0].sale_price||100),gst_rate:Number(i[0].gst_rate??18)}]:[]};function l(){R({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(s=>`<option value="${s.id}" ${String(s.id)===String(o.customer_id)?"selected":""}>${r(s.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${o.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${o.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${o.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${o.items.map((s,m)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${r(s.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${m}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${m}" type="number" step="0.01" min="0.01" value="${s.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${m}" type="number" step="0.01" min="0" value="${s.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=s=>{o.customer_id=s.target.value},document.getElementById("soDate").onchange=s=>{o.order_date=s.target.value},document.getElementById("soDue").onchange=s=>{o.due_date=s.target.value},document.getElementById("soAddItemBtn").onclick=()=>ft({title:"Add Product",items:i,labelFn:s=>s.name,subFn:s=>`${z(s.sale_price||0)} · Stock ${Number(s.current_stock??0)}`,onSelect:s=>{o.items.push({product_id:s.id,product_name:s.name,quantity:1,rate:Number(s.sale_price||0),gst_rate:Number(s.gst_rate??18)}),l()}}),document.querySelectorAll(".so-rem").forEach(s=>{s.onclick=()=>{o.items.length>1&&(o.items.splice(Number(s.dataset.idx),1),l())}}),document.querySelectorAll(".so-qty").forEach(s=>{s.oninput=()=>{o.items[Number(s.dataset.idx)].quantity=Number(s.value||1)}}),document.querySelectorAll(".so-rate").forEach(s=>{s.oninput=()=>{o.items[Number(s.dataset.idx)].rate=Number(s.value||0)}}),document.getElementById("soForm").onsubmit=async s=>{s.preventDefault(),await C("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(o.customer_id),order_date:o.order_date,due_date:o.due_date,items:o.items.map(m=>({product_id:Number(m.product_id),quantity:Number(m.quantity),rate:Number(m.rate),gst_rate:Number(m.gst_rate||18)}))})}),q(),P("Sales Order saved"),t()}}})}l()}function ui(t=""){const e=String(t||"").split(",").map(o=>o.trim()).filter(Boolean);let n="",i="";if(e.length&&/\b\d{6}\b/.test(e[e.length-1])){const o=e[e.length-1].match(/(\d{6})/);o&&(n=o[1])}return e.length>=2&&(i=e[e.length-1].replace(/[-\s]*\d{6}/,"").trim()||e[e.length-2]||""),{city:i,pincode:n}}async function mi(t,e,n={}){var I;const i=((I=e.boot)==null?void 0:I.business)||{},o=n.editId||null,l=n.editModuleId||null,d=n.invoiceType||"Tax";let u=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,c=!1,s=!0,m=null;const p=Ae(i),y=i.state||"Andhra Pradesh (New)",v=i.state_code||ne(y,i.gstin||"")||"37",b={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:Q(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let a={invoice_type:d,sub_type:n.subType||(d==="JobWork"?"Job Work":d==="PurchaseInvoice"?"Purchase Invoice":d==="DeliveryChallan"?"Delivery Challan":d==="CreditNote"?"Credit Note":d==="DebitNote"?"Debit Note":""),retail_prefix:"",customer_id:"",number:"",invoice_date:Q(),due_date:d==="Retail"?Q():Fe(Q(),15),supply_date:Q(),reverse_charge:"No",seller_state:y,seller_state_code:v,place_of_supply:y,place_of_supply_code:v,challan_no:"",vehicle_no:"",billing_address:"",billing_state:y,billing_state_code:v,customer_gstin:"",same_as_billing:!0,consignee_name:"",shipping_address:"",consignee_gstin:"",consignee_state:y,consignee_state_code:v,bank_account_holder:p.bank_account_holder,bank_account_number:p.bank_account_number,bank_ifsc:p.bank_ifsc,bank_name:p.bank_name,bank_branch:p.bank_branch,tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:d==="Retail"?"This is an electronically generated document.":i.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:n.attachmentUrl||"",payment_status:d==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:d==="Retail"?"Cash":"UPI",extra:b,items:[]};function f(h){var S,F,V;const k=(a.invoice_type==="PurchaseInvoice"?((S=e.boot)==null?void 0:S.suppliers)||[]:((F=e.boot)==null?void 0:F.customers)||[]).find(G=>String(G.id)===String(h));if(!k)return;const D=((V=e.boot)==null?void 0:V.business)||i,E=k.state||D.state||"Andhra Pradesh (New)",L=k.billing_state_code||ne(E,k.gstin||""),N=k.billing_address||k.address||"",O=k.shipping_address||"",w=k.same_as_billing!==void 0&&k.same_as_billing!==null?!!Number(k.same_as_billing):!O||O===N;a.customer_gstin=k.gstin||"",a.billing_address=N,a.billing_state=E,a.billing_state_code=L,a.place_of_supply=E,a.place_of_supply_code=L,a.same_as_billing=w,a.consignee_name=w?k.name||"":k.shipping_name||k.name||"",a.shipping_address=w?N:O||N,a.consignee_gstin=w?k.gstin||"":k.shipping_gstin||k.gstin||"",a.consignee_state=w?E:k.shipping_state||E,a.consignee_state_code=w?L:k.shipping_state_code||ne(k.shipping_state||E,k.shipping_gstin||k.gstin||"")}if(o)try{const h=await C(`/api/invoices/${o}`),x=h.extra_details&&typeof h.extra_details=="object"?h.extra_details:{},k=Ae({bank_account_holder:h.bank_account_holder||p.bank_account_holder,bank_account_number:h.bank_account_number||p.bank_account_number,bank_ifsc:h.bank_ifsc||p.bank_ifsc,bank_name:h.bank_name||p.bank_name,bank_branch:h.bank_branch||p.bank_branch,bank_details:h.bank_details||i.bank_details||""}),D=h.billing_state||h.customer_state||h.place_of_supply||i.state||"Andhra Pradesh (New)",E=h.billing_state_code||ne(D,h.customer_gstin||""),L=h.seller_state||i.state||"Andhra Pradesh (New)",N=h.seller_state_code||i.state_code||ne(L,i.gstin||""),O=h.same_as_billing!==void 0&&h.same_as_billing!==null?!!Number(h.same_as_billing):!h.shipping_address||h.shipping_address===(h.billing_address||h.customer_address||"");a={...a,invoice_type:h.invoice_type||"Tax",customer_id:h.customer_id,number:h.number||"",invoice_date:h.invoice_date||Q(),due_date:h.due_date||Fe(Q(),15),supply_date:h.supply_date||h.invoice_date||Q(),reverse_charge:h.reverse_charge||"No",seller_state:L,seller_state_code:N,place_of_supply:h.place_of_supply||D,place_of_supply_code:h.place_of_supply_code||E,challan_no:h.challan_no||"",vehicle_no:h.vehicle_no||"",billing_address:h.billing_address||h.customer_address||"",billing_state:D,billing_state_code:E,customer_gstin:h.customer_gstin||"",same_as_billing:O,consignee_name:h.consignee_name||h.customer_name||"",shipping_address:h.shipping_address||h.billing_address||"",consignee_gstin:h.consignee_gstin||h.customer_gstin||"",consignee_state:h.consignee_state||D,consignee_state_code:h.consignee_state_code||E,...k,cash_discount:Number(h.cash_discount||0),additional_charges:Number(h.additional_charges||0),round_off_auto:Number(h.round_off||0)!==0,terms_conditions:h.terms_conditions||i.terms_conditions||a.terms_conditions,notes:h.notes||"",include_signature:h.include_signature!==0,attachment_url:h.attachment_url||"",payment_status:h.status||"Unpaid",extra:{...b,...x,reverse_charge:h.reverse_charge||"No",supply_date:h.supply_date||h.invoice_date||Q(),challan_no:h.challan_no||"",vehicle_no:h.vehicle_no||""},items:(h.items||[]).map(w=>({product_id:w.product_id,name:w.product_name||"",hsn_sac:w.hsn_sac||"",quantity:Number(w.quantity||1),unit:w.unit||"PCS",rate:Number(w.rate||0),discount_rate:Number(w.discount_rate||0),gst_rate:Number(w.gst_rate||0)}))}}catch(h){P(h.message)}else if(l)try{const k=(await C(`/api/module-records?module=${encodeURIComponent(d==="JobWork"?"job-work":d==="DeliveryChallan"?"delivery-challans":d==="CreditNote"?"credit-notes":"debit-notes")}`)).find(D=>String(D.id)===String(l));if(k){const D=typeof k.data=="string"?(()=>{try{return JSON.parse(k.data)}catch{return{}}})():k.data||{};a={...a,sub_type:D.sub_type||a.sub_type,customer_id:D.customer_id||"",number:k.doc_number||"",invoice_date:k.record_date||Q(),billing_address:D.billing_address||"",customer_gstin:D.customer_gstin||"",notes:k.notes||"",terms_conditions:D.terms_conditions||a.terms_conditions,items:Array.isArray(D.items)?D.items.map(E=>({product_id:E.product_id,name:E.product_name||E.name||"Item",hsn_sac:E.hsn_sac||"",quantity:Number(E.quantity||1),unit:E.unit||"PCS",rate:Number(E.rate||0),discount_rate:Number(E.discount_rate||0),gst_rate:Number(E.gst_rate||0)})):[]}}}catch(h){P(h.message)}function g(){var G;const h=((G=e.boot)==null?void 0:G.business)||i,x=(a.place_of_supply||h.state)&&h.state&&a.place_of_supply!==h.state;let k=0,D=0,E=0,L=0,N=0,O=0;const w=a.items.map(X=>{const H=Number(X.quantity||0),K=Number(X.rate||0),M=Number(X.discount_rate||0),te=Number(X.gst_rate||0),be=a.tax_inclusive&&te>0?K/(1+te/100):K,le=H*be,Y=le*(M/100),ge=Math.max(0,le-Y),fe=ge*(te/100),oe=x?fe:0,se=x?0:fe/2,Me=x?0:fe/2;return k+=le,D+=Y,E+=ge,L+=se,N+=Me,O+=oe,{...X,effective_rate:Number(be.toFixed(4)),taxable_amount:ge,cgst:se,sgst:Me,igst:oe,total:ge+fe}}),S=E+L+N+O-Number(a.cash_discount||0)+Number(a.additional_charges||0),F=a.round_off_auto?Math.round(S)-S:0,V=Math.max(0,S+F);return{interState:x,subtotal:k,discountTotal:D,taxable:E,cgst:L,sgst:N,igst:O,roundOff:F,grand:V,computedItems:w}}function B(h){const x=a.items[h];x&&R({title:`Edit ${x.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${x.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${wt.map(k=>`<option ${k===x.unit?"selected":""}>${k}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${x.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${x.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${tt.map(k=>`<option value="${k}" ${Number(x.gst_rate)===k?"selected":""}>${k}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r(x.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=k=>{k.preventDefault();const D=Object.fromEntries(new FormData(k.target).entries());a.items[h]={...x,quantity:Number(D.quantity||1),unit:D.unit,rate:Number(D.rate||0),discount_rate:Number(D.discount_rate||0),gst_rate:Number(D.gst_rate||0),hsn_sac:D.hsn_sac},q(),_()}}})}function _(){var X,H,K;if(a.invoice_type==="Retail"){T();return}const h=((X=e.boot)==null?void 0:X.business)||{},x=a.invoice_type==="PurchaseInvoice"?((H=e.boot)==null?void 0:H.suppliers)||[]:((K=e.boot)==null?void 0:K.customers)||[],k=g(),D=x.find(M=>String(M.id)===String(a.customer_id)),E=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":a.invoice_type==="DebitNote"?"Debit Note":a.invoice_type==="CreditNote"?a.sub_type||"Credit Note":a.invoice_type==="DeliveryChallan"?a.sub_type||"Delivery Challan":a.invoice_type==="PurchaseInvoice"?a.sub_type||"Purchase Invoice":a.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",L=a.invoice_type==="Proforma",N=a.invoice_type==="DebitNote",O=a.invoice_type==="CreditNote",w=a.invoice_type==="DeliveryChallan",S=a.invoice_type==="JobWork",F=a.invoice_type==="PurchaseInvoice",V=N||O||w||S,G=o||l?S?`Edit ${a.sub_type||"Job Work"}`:F?"Edit Purchase Invoice":w?`Edit ${a.sub_type||"Delivery Challan"}`:O?"Edit Credit Note":N?"Edit Debit Note":L?"Edit Proforma Invoice":"Edit Invoice":S?`Create ${a.sub_type||"Job Work"}`:F?"Create Purchase Invoice":w?`Create ${a.sub_type||"Delivery Challan"}`:O?"Create Credit Note":N?"Create Debit Note":L?"Create Proforma Invoice":"Create Invoice";t.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${r(G)}</h1>
        </div>
        ${S?"":'<button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>'}
      </div>

      ${O?`
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note","Sales Return"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${M}" ${(a.sub_type||"Credit Note")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:w?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan","Inward Delivery Challan"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${M}" ${(a.sub_type||"Delivery Challan")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:F?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:24px;overflow-x:auto">
          ${["Purchase Invoice","Bill Of Supply"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="purSubType" value="${M}" ${(a.sub_type||"Purchase Invoice")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:S?"":`
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${r(E)}</span>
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
            <div class="field"><label>Invoice Number</label><input class="input" id="invNoInp" value="${r(a.number)}" placeholder="Auto"></div>
            <div class="field"><label>Invoice Date</label><input class="input" type="date" id="invDateInp" value="${r(a.invoice_date)}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Date of Supply</label><input class="input" type="date" id="invSupplyDateInp" value="${r(a.supply_date||a.invoice_date)}"></div>
            <div class="field"><label>Reverse Charge</label>
              <select class="select" id="invRevChargeSel">
                <option value="No" ${(a.reverse_charge||"No")==="No"?"selected":""}>No</option>
                <option value="Yes" ${a.reverse_charge==="Yes"?"selected":""}>Yes</option>
              </select>
            </div>
          </div>
          <div class="row-2">
            <div class="field"><label>State</label>
              <select class="select" id="invSellerStateSel">
                ${Be.map(M=>`<option value="${r(M)}" ${M===a.seller_state?"selected":""}>${r(M)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>State Code</label><input class="input" id="invSellerCodeInp" value="${r(a.seller_state_code||"")}" placeholder="37" maxlength="4"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Place of Supply</label>
              <select class="select" id="invPosSel">
                ${Be.map(M=>`<option value="${r(M)}" ${M===a.place_of_supply?"selected":""}>${r(M)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Challan Number</label><input class="input" id="invChallanInp" value="${r(a.challan_no||"")}" placeholder="Optional"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Vehicle Number</label><input class="input" id="invVehicleInp" value="${r(a.vehicle_no||"")}" placeholder="AP31AB1234"></div>
            <div class="field"><label>Due Date / Status</label>
              <div style="display:flex;gap:6px">
                <input class="input" type="date" id="invDueDateInp" value="${r(a.due_date)}" style="flex:1;min-width:0;padding:8px 6px">
                <select class="select" id="invPayStatusSel" style="width:92px;padding:8px 6px">
                  ${["Unpaid","Paid","Partial","Draft"].map(M=>`<option value="${M}" ${a.payment_status===M?"selected":""}>${M}</option>`).join("")}
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Block 2: Company Details Header -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0;gap:10px">
            <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0">
              ${h.logo_url?`<img src="${r(qe(h.logo_url))}" alt="Logo" style="width:44px;height:44px;border-radius:8px;object-fit:contain;border:1px solid #e2e8f0;background:#fff">`:""}
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:700;color:#111827">${r(h.name||"My Company")}</div>
                <div class="text-xs muted" style="white-space:normal">${r([h.address,h.city,h.state,h.pincode].filter(Boolean).join(", "))}</div>
                <div class="text-xs muted">${r([h.phone?`Mob: ${h.phone}`:"",h.email].filter(Boolean).join(" · "))}</div>
                ${h.gstin?`<div class="text-xs" style="color:#31398c;font-weight:600">GSTIN: ${r(h.gstin)} (Code: ${r(h.state_code||ne(h.state||"",h.gstin||"")||"")})</div>`:""}
              </div>
            </div>
            <span style="font-size:18px;color:#31398c;font-weight:600;white-space:nowrap">Edit ›</span>
          </button>
        </div>

        <!-- Block 3: Customer Details (Receiver | Billed to & Consignee | Shipped to) -->
        <div class="ref-block" style="gap:10px">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827">
              <span>👤</span><span>${F?"Seller Details":"Customer Details"}</span>
            </div>
            ${D?'<button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change Buyer</button>':""}
          </div>
          ${D?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div style="font-size:14px;font-weight:700;color:#111827">${r(D.name)}</div>
              <div class="text-xs muted" style="margin-top:2px">Details of Receiver (Billed to)</div>
            </div>
            <div class="field"><label>Billing Address</label><textarea class="textarea" id="invBillAddrInp" style="min-height:54px">${r(a.billing_address)}</textarea></div>
            <div class="row-2">
              <div class="field"><label>Receiver GSTIN</label><input class="input" id="invCustGstinInp" value="${r(a.customer_gstin)}" placeholder="Optional 15-digit GSTIN"></div>
              <div class="field"><label>State &amp; Code</label>
                <div style="display:flex;gap:6px">
                  <select class="select" id="invBillStateSel" style="flex:1;min-width:0">${Be.map(M=>`<option value="${r(M)}" ${M===a.billing_state?"selected":""}>${r(M)}</option>`).join("")}</select>
                  <input class="input" id="invBillStateCodeInp" value="${r(a.billing_state_code||"")}" placeholder="37" maxlength="4" style="width:54px;text-align:center">
                </div>
              </div>
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:#1e293b;padding:4px 0">
              <input type="checkbox" id="invSameBillChk" ${a.same_as_billing?"checked":""}>
              <span>Consignee (Shipped to) same as Receiver (Billed to)</span>
            </label>
            ${a.same_as_billing?"":`
              <div style="border-top:1px dashed #cbd5e1;padding-top:10px;display:grid;gap:8px">
                <div class="text-xs fw-700" style="color:#31398c">Details of Consignee (Shipped to)</div>
                <div class="field"><label>Consignee Name</label><input class="input" id="invConsNameInp" value="${r(a.consignee_name)}" placeholder="Consignee / Receiver Name"></div>
                <div class="field"><label>Shipping Address</label><textarea class="textarea" id="invShipAddrInp" style="min-height:54px">${r(a.shipping_address)}</textarea></div>
                <div class="row-2">
                  <div class="field"><label>Consignee GSTIN</label><input class="input" id="invConsGstinInp" value="${r(a.consignee_gstin)}"></div>
                  <div class="field"><label>State &amp; Code</label>
                    <div style="display:flex;gap:6px">
                      <select class="select" id="invConsStateSel" style="flex:1;min-width:0">${Be.map(M=>`<option value="${r(M)}" ${M===a.consignee_state?"selected":""}>${r(M)}</option>`).join("")}</select>
                      <input class="input" id="invConsStateCodeInp" value="${r(a.consignee_state_code||"")}" placeholder="37" maxlength="4" style="width:54px;text-align:center">
                    </div>
                  </div>
                </div>
              </div>
            `}
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">${F?"+ Add Seller":"+ Select Buyer"}</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${a.items.length?`(${a.items.length})`:""}</span>
            </div>
            ${a.items.length?`<label class="text-xs muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="invTaxIncChk" ${a.tax_inclusive?"checked":""}> Tax Incl.</label>`:""}
          </div>

          ${k.computedItems.map((M,te)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${r(M.name)}</strong>
                <strong style="font-size:14px;color:#111827">${z(M.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${M.quantity} ${r(M.unit)} × ${z(M.rate)} · GST ${M.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${te}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${te}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${!o&&!V&&!F?`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(a.record_payment_amount||0)>0?`✓ Received ${z(a.record_payment_amount)} (${r(a.record_payment_mode)})`:"+ Receive Payment"}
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
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${a.extra.vehicle_no||a.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            ${w||F||S?`
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${a.notes?"Edit":"+ Add"}</button>
              </div>
            `:""}

            ${F?`
              <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Purchase Document</span></div>
                <button type="button" id="optAttachDocBtn" style="width:104px;height:124px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden">
                  ${a.attachment_url?`<img src="${r(qe(a.attachment_url))}" alt="Attached bill" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
                </button>
              </div>
            `:""}

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${a.extra.additional_fields.map((M,te)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${r(M.label)}:</strong> ${r(M.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${te}" style="color:#dc2626">✕</button>
                </div>
              `).join("")}
              <button type="button" id="optAddFieldBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:600;font-size:13px;padding-left:6px">
                <span style="background:#31398c;color:#fff;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:14px">+</span>
                <span>Add Fields</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📄</span><span style="font-size:15px">Other Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optOtherBtn">${a.cash_discount||a.additional_charges||a.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🏦</span><span style="font-size:15px">Bank Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${a.bank_account_number||h.bank_account_number||h.bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <button type="button" class="ref-terms-box" id="optTermsBoxBtn" style="width:100%;text-align:left">
                <span style="flex:1;white-space:pre-line">${r(a.terms_conditions.split(`
`).slice(0,2).join(`
`))}</span>
                <span>▾</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>✍</span><span style="font-size:15px">Signature and Stamp</span></div>
              <button type="button" class="btn-pill-indigo" id="optSigBtn">${a.include_signature?"Enabled":"+ Add"}</button>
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
          ${o||l?F?"Update Purchase Invoice":V?"Update":L?"Update Proforma Invoice":"Update Invoice":F?"Save Purchase Invoice":V?"Save":L?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,$()}function $(){document.getElementById("invFormBackBtn").onclick=()=>e.back();const h=document.getElementById("invGearBtn");h&&(h.onclick=()=>{var V;const w=g(),S=(((V=e.boot)==null?void 0:V.customers)||[]).find(G=>String(G.id)===String(a.customer_id)),F={number:a.number||"INV1",invoice_date:a.invoice_date,due_date:a.due_date,supply_date:a.supply_date||a.invoice_date,reverse_charge:a.reverse_charge||"No",seller_state:a.seller_state,seller_state_code:a.seller_state_code,place_of_supply:a.place_of_supply,place_of_supply_code:a.place_of_supply_code,challan_no:a.challan_no,vehicle_no:a.vehicle_no,invoice_type:a.invoice_type,customer_name:(S==null?void 0:S.name)||"Sample Buyer",billing_address:a.billing_address||(S==null?void 0:S.billing_address)||"",customer_gstin:a.customer_gstin||(S==null?void 0:S.gstin)||"",customer_phone:(S==null?void 0:S.phone)||"",customer_state:a.billing_state||a.place_of_supply,billing_state:a.billing_state||a.place_of_supply,billing_state_code:a.billing_state_code||a.place_of_supply_code,same_as_billing:a.same_as_billing?1:0,consignee_name:a.same_as_billing?(S==null?void 0:S.name)||"Sample Buyer":a.consignee_name,shipping_address:a.same_as_billing?a.billing_address||(S==null?void 0:S.billing_address)||"":a.shipping_address,consignee_gstin:a.same_as_billing?a.customer_gstin||(S==null?void 0:S.gstin)||"":a.consignee_gstin,consignee_state:a.same_as_billing?a.billing_state||a.place_of_supply:a.consignee_state,consignee_state_code:a.same_as_billing?a.billing_state_code||a.place_of_supply_code:a.consignee_state_code,bank_account_holder:a.bank_account_holder,bank_account_number:a.bank_account_number,bank_ifsc:a.bank_ifsc,bank_name:a.bank_name,bank_branch:a.bank_branch,upi_id:curBiz.upi_id||"",taxable_total:w.taxable,cgst_total:w.cgst,sgst_total:w.sgst,igst_total:w.igst,grand_total:w.grand,terms_conditions:a.terms_conditions,include_signature:a.include_signature?1:0,items:w.computedItems.map(G=>({product_name:G.name,hsn_sac:G.hsn_sac,quantity:G.quantity,unit:G.unit,rate:G.rate,discount_rate:G.discount_rate,gst_rate:G.gst_rate,total:G.total}))};bi(e,F,a,()=>_())}),document.querySelectorAll('input[name="cnSubType"]').forEach(w=>{w.onchange=()=>{w.checked&&(a.sub_type=w.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach(w=>{w.onchange=()=>{w.checked&&(a.sub_type=w.value,_())}}),document.querySelectorAll('input[name="purSubType"]').forEach(w=>{w.onchange=()=>{w.checked&&(a.sub_type=w.value)}});const x=document.getElementById("optAttachDocBtn");x&&(x.onclick=async()=>{const w=await Oe();if(!w)return;const S=await C("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:w.dataBase64,folder:"purchases",filename:w.filename})});a.attachment_url=S.url,P("Purchase document attached"),_()});const k=document.getElementById("optNotesBtn");k&&(k.onclick=()=>{R({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${r(a.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=w=>{w.preventDefault(),a.notes=w.target.notes.value.trim(),q(),_()}}})});const D=document.getElementById("invTypePickBtn");D&&(D.onclick=()=>{R({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(w=>{w.onclick=()=>{var S;if(a.invoice_type=w.dataset.picktype,a.invoice_type==="Retail"){const F=(((S=e.boot)==null?void 0:S.customers)||[]).find(V=>/cash|walk[-\s]?in/i.test(V.name||""));F&&!a.customer_id&&(a.customer_id=F.id,f(F.id)),a.payment_status="Paid"}q(),_()}})}})});const E=(w,S)=>{const F=document.getElementById(w);F&&(F.oninput=V=>S(V.target.value))},L=(w,S)=>{const F=document.getElementById(w);F&&(F.onchange=V=>S(V.target.value,V.target))};E("invNoInp",w=>{a.number=w}),L("invDateInp",w=>{a.invoice_date=w}),L("invSupplyDateInp",w=>{a.supply_date=w,a.extra.supply_date=w}),L("invRevChargeSel",w=>{a.reverse_charge=w,a.extra.reverse_charge=w}),L("invSellerStateSel",w=>{var F;a.seller_state=w;const S=ne(w,(((F=e.boot)==null?void 0:F.business)||{}).gstin||"");if(S){a.seller_state_code=S;const V=document.getElementById("invSellerCodeInp");V&&(V.value=S)}}),E("invSellerCodeInp",w=>{a.seller_state_code=w.trim()}),L("invPosSel",w=>{a.place_of_supply=w,a.place_of_supply_code=ne(w,a.customer_gstin||""),_()}),E("invChallanInp",w=>{a.challan_no=w,a.extra.challan_no=w}),E("invVehicleInp",w=>{a.vehicle_no=w.toUpperCase(),a.extra.vehicle_no=w.toUpperCase()}),L("invDueDateInp",w=>{a.due_date=w}),L("invPayStatusSel",w=>{a.payment_status=w}),document.getElementById("invEditBizRowBtn").onclick=()=>Re(e,()=>{var F;const w=((F=e.boot)==null?void 0:F.business)||{},S=Ae(w);a.seller_state=w.state||a.seller_state,a.seller_state_code=w.state_code||ne(a.seller_state,w.gstin||""),a.bank_account_holder=S.bank_account_holder||a.bank_account_holder,a.bank_account_number=S.bank_account_number||a.bank_account_number,a.bank_ifsc=S.bank_ifsc||a.bank_ifsc,a.bank_name=S.bank_name||a.bank_name,a.bank_branch=S.bank_branch||a.bank_branch,_()}),E("invBillAddrInp",w=>{a.billing_address=w}),E("invCustGstinInp",w=>{a.customer_gstin=w.toUpperCase().trim();const S=ne("",a.customer_gstin);if(S){a.billing_state_code=S,a.place_of_supply_code=S;const F=document.getElementById("invBillStateCodeInp");F&&(F.value=S)}}),L("invBillStateSel",w=>{a.billing_state=w,a.place_of_supply=w;const S=ne(w,a.customer_gstin||"");S&&(a.billing_state_code=S,a.place_of_supply_code=S),_()}),E("invBillStateCodeInp",w=>{a.billing_state_code=w.trim(),a.place_of_supply_code=w.trim()}),L("invSameBillChk",(w,S)=>{var F;if(a.same_as_billing=S.checked,S.checked){const V=(((F=e.boot)==null?void 0:F.customers)||[]).find(G=>String(G.id)===String(a.customer_id));a.consignee_name=(V==null?void 0:V.name)||a.consignee_name,a.shipping_address=a.billing_address,a.consignee_gstin=a.customer_gstin,a.consignee_state=a.billing_state,a.consignee_state_code=a.billing_state_code}_()}),E("invConsNameInp",w=>{a.consignee_name=w}),E("invShipAddrInp",w=>{a.shipping_address=w}),E("invConsGstinInp",w=>{a.consignee_gstin=w.toUpperCase().trim();const S=ne("",a.consignee_gstin);if(S){a.consignee_state_code=S;const F=document.getElementById("invConsStateCodeInp");F&&(F.value=S)}}),L("invConsStateSel",w=>{a.consignee_state=w;const S=ne(w,a.consignee_gstin||"");if(S){a.consignee_state_code=S;const F=document.getElementById("invConsStateCodeInp");F&&(F.value=S)}}),E("invConsStateCodeInp",w=>{a.consignee_state_code=w.trim()}),document.getElementById("selectBuyerBtn").onclick=()=>Qe(e,w=>{a.customer_id=w.id,f(w.id),_()},{mode:a.invoice_type==="PurchaseInvoice"?"seller":"buyer"}),document.getElementById("addItemOverlayBtn").onclick=()=>et(e,a.items,w=>{a.items=w,_()});const N=document.getElementById("invTaxIncChk");N&&(N.onchange=w=>{a.tax_inclusive=w.target.checked,_()}),document.querySelectorAll(".edit-line-btn").forEach(w=>{w.onclick=()=>B(Number(w.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(w=>{w.onclick=()=>{a.items.splice(Number(w.dataset.idx),1),_()}});const O=document.getElementById("recPaySheetBtn");O&&(O.onclick=()=>{const w=g().grand;R({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${r(a.record_payment_amount||(w?w.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(S=>`<option ${a.record_payment_mode===S?"selected":""}>${S}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=S=>{S.preventDefault();const F=Number(S.target.amount.value||0);a.record_payment_amount=F>0?String(F):"",a.record_payment_mode=S.target.mode.value,F>=w&&w>0?a.payment_status="Paid":F>0&&(a.payment_status="Partial"),q(),_()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{s=!s,_()},s&&(document.getElementById("optTransportBtn").onclick=()=>{R({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${r(a.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(a.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${r(a.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${a.extra.reverse_charge==="No"?"selected":""}>No</option><option ${a.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=w=>{w.preventDefault();const S=Object.fromEntries(new FormData(w.target).entries());a.extra={...a.extra,...S},a.challan_no=S.challan_no||"",a.vehicle_no=(S.vehicle_no||"").toUpperCase(),a.supply_date=S.supply_date||a.supply_date,a.reverse_charge=S.reverse_charge||"No",q(),_()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{R({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=w=>{w.preventDefault(),a.extra.additional_fields.push({label:w.target.label.value,value:w.target.value.value}),q(),_()}}})},document.querySelectorAll(".rem-add-field").forEach(w=>{w.onclick=()=>{a.extra.additional_fields.splice(Number(w.dataset.i),1),_()}}),document.getElementById("optOtherBtn").onclick=()=>{R({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${a.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${a.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${a.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${r(a.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=w=>{w.preventDefault(),a.cash_discount=Number(w.target.cash_discount.value||0),a.additional_charges=Number(w.target.additional_charges.value||0),a.round_off_auto=w.target.round_off.checked,a.notes=w.target.notes.value,q(),_()}}})},document.getElementById("optBankBtn").onclick=()=>{var F;const w=((F=e.boot)==null?void 0:F.business)||{},S=Ae({...w,...a});R({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Account Holder Name</label><input class="input" name="bank_account_holder" value="${r(S.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
            <div class="row-2">
              <div class="field"><label>Account Number</label><input class="input" name="bank_account_number" value="${r(S.bank_account_number)}" placeholder="922020039990790"></div>
              <div class="field"><label>IFSC Code</label><input class="input" name="bank_ifsc" value="${r(S.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Bank Name</label><input class="input" name="bank_name" value="${r(S.bank_name)}" placeholder="Axis Bank"></div>
              <div class="field"><label>Bank Branch Name</label><input class="input" name="bank_branch" value="${r(S.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
            </div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${r(w.upi_id||"")}" placeholder="business@upi"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async V=>{V.preventDefault();const G=Object.fromEntries(new FormData(V.target).entries()),X=(G.bank_ifsc||"").trim().toUpperCase();if(X&&!Rt(X)){P("Invalid IFSC Code (format: e.g. UTIB0001888)");return}const H={bank_account_holder:(G.bank_account_holder||"").trim(),bank_account_number:(G.bank_account_number||"").trim(),bank_ifsc:X,bank_name:(G.bank_name||"").trim(),bank_branch:(G.bank_branch||"").trim(),upi_id:(G.upi_id||"").trim()},K=Ot(H);Object.assign(a,H),await C("/api/business",{method:"PUT",body:JSON.stringify({...w,...H,bank_details:K})}),await e.reloadBoot(),q(),P("Bank details saved"),_()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{R({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${r(a.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=w=>{w.preventDefault(),a.terms_conditions=w.target.terms.value,q(),_()}}})},document.getElementById("optSigBtn").onclick=()=>{R({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${a.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=w=>{a.include_signature=w.target.checked,_()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const w=g();R({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${z(w.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${z(w.taxable)}</strong></div>
          ${w.interState?`<div class="list-row"><span>IGST</span><strong>${z(w.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${z(w.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${z(w.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${z(w.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${z(w.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>A()}function T(){var O,w;const h=((O=e.boot)==null?void 0:O.business)||{},x=((w=e.boot)==null?void 0:w.customers)||[],k=g(),D=x.find(S=>String(S.id)===String(a.customer_id)),E=Number((k.cgst+k.sgst+k.igst).toFixed(2)),L=S=>Number(S||0).toFixed(2),N=S=>Number(S||0)%1===0?String(Number(S||0)):Number(S||0).toFixed(2);if(t.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${m?"Retail Invoice":o?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
          ${m?"Update":o?"Save":"Create"}
        </button>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${r(a.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${r(a.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${r(a.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${m?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${r(h.name||"Flybirdmedia")}</div>
            ${h.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${r(h.address)}</div>`:""}
            ${h.state?`<div class="text-sm muted">${r(h.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${D?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${r(D.name)}</div>
                ${D.phone||D.email?`<div class="text-xs muted">${r(D.phone||D.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${a.items.map((S,F)=>{const V=Number(S.quantity||0)*Number(S.rate||0)*(1-Number(S.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${r(S.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${F}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${F}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${N(S.quantity)} x ${N(S.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${N(V)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${a.items.length>0||m?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${L(k.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${L(k.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${L(E)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${L(E)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${L(k.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${r(a.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${r(a.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${r(a.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${r(a.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${r(a.terms_conditions)}">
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
    `,document.getElementById("invFormBackBtn").onclick=()=>e.back(),document.getElementById("retDateInp").onchange=S=>{a.invoice_date=S.target.value},document.getElementById("retPrefixInp").oninput=S=>{a.retail_prefix=S.target.value},document.getElementById("retNoInp").oninput=S=>{a.number=S.target.value},document.getElementById("retEditBizBtn").onclick=()=>Re(e,()=>_()),document.getElementById("retAddBuyerBtn").onclick=()=>fi(e,S=>{a.customer_id=S.id,f(S.id),_()}),document.getElementById("retPickBuyerListBtn").onclick=()=>Qe(e,S=>{a.customer_id=S.id,f(S.id),_()}),document.getElementById("retAddProdBtn").onclick=()=>et(e,a.items,S=>{a.items=S,_()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(S=>{S.onclick=()=>B(Number(S.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(S=>{S.onclick=()=>{a.items.splice(Number(S.dataset.idx),1),_()}}),document.getElementById("retOptF1").oninput=S=>{a.extra.opt_f1=S.target.value},document.getElementById("retOptV1").oninput=S=>{a.extra.opt_v1=S.target.value},document.getElementById("retOptF2").oninput=S=>{a.extra.opt_f2=S.target.value},document.getElementById("retOptV2").oninput=S=>{a.extra.opt_v2=S.target.value},document.getElementById("retTermsInp").oninput=S=>{a.terms_conditions=S.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>A(),m){const S=m,F=ce(S,h,"Retail Invoice"),V=Ie("retail_invoice",S.number,S.customer_name||h.name),G=Ee(S.customer_name||h.name,h.name);document.getElementById("retBarPreview").onclick=()=>gt(S.id,e),document.getElementById("retBarSend").onclick=()=>me({html:F,filename:V,title:`Retail Invoice ${S.number}`,text:G,phone:S.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>me({html:F,filename:V,title:`Retail Invoice ${S.number}`,text:G,phone:S.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>me({html:F,filename:V,title:`Retail Invoice ${S.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>ve(F,S.number)}}async function A(){var x,k,D,E,L;if(c)return;if(!a.customer_id&&a.invoice_type==="Retail"){const N=((x=e.boot)==null?void 0:x.customers)||[],O=N.find(w=>/cash|walk[-\s]?in/i.test(w.name||""))||N[0];O&&(a.customer_id=O.id)}if(!a.customer_id){P("Select a Buyer first");return}if(!a.items.length){P("Add at least one item");return}c=!0;const h=document.getElementById("saveInvoiceBtn");h&&(h.disabled=!0,h.textContent="Saving...");try{const N=g(),O=[a.extra.opt_f1&&a.extra.opt_v1?`${a.extra.opt_f1}: ${a.extra.opt_v1}`:"",a.extra.opt_f2&&a.extra.opt_v2?`${a.extra.opt_f2}: ${a.extra.opt_v2}`:""].filter(Boolean),w=[a.notes,...O,...a.extra.additional_fields.map(H=>`${H.label}: ${H.value}`)].filter(Boolean).join(" | ");let S=a.number.trim();S&&a.retail_prefix.trim()&&!S.startsWith(a.retail_prefix.trim())&&(S=`${a.retail_prefix.trim()}${S}`);const F=(a.invoice_type==="PurchaseInvoice"?((k=e.boot)==null?void 0:k.suppliers)||[]:((D=e.boot)==null?void 0:D.customers)||[]).find(H=>String(H.id)===String(a.customer_id)),V={customer_id:Number(a.customer_id),number:S||void 0,invoice_date:a.invoice_date,due_date:a.due_date,supply_date:a.supply_date||a.invoice_date,reverse_charge:a.reverse_charge||"No",seller_state:a.seller_state,seller_state_code:a.seller_state_code,place_of_supply:a.place_of_supply,place_of_supply_code:a.place_of_supply_code||ne(a.place_of_supply,a.customer_gstin||""),challan_no:a.challan_no||"",vehicle_no:a.vehicle_no||"",invoice_type:a.invoice_type,billing_address:a.billing_address,billing_state:a.billing_state||a.place_of_supply,billing_state_code:a.billing_state_code||a.place_of_supply_code,customer_gstin:a.customer_gstin,same_as_billing:a.same_as_billing?1:0,consignee_name:a.same_as_billing?(F==null?void 0:F.name)||"":a.consignee_name,shipping_address:a.same_as_billing?a.billing_address:a.shipping_address,consignee_gstin:a.same_as_billing?a.customer_gstin:a.consignee_gstin,consignee_state:a.same_as_billing?a.billing_state||a.place_of_supply:a.consignee_state,consignee_state_code:a.same_as_billing?a.billing_state_code||a.place_of_supply_code:a.consignee_state_code,bank_account_holder:a.bank_account_holder||"",bank_account_number:a.bank_account_number||"",bank_ifsc:a.bank_ifsc||"",bank_name:a.bank_name||"",bank_branch:a.bank_branch||"",extra_details:{transporter:a.extra.transporter||"",po_number:a.extra.po_number||"",additional_fields:a.extra.additional_fields||[],opt_f1:a.extra.opt_f1||"",opt_v1:a.extra.opt_v1||"",opt_f2:a.extra.opt_f2||"",opt_v2:a.extra.opt_v2||""},cash_discount:Number(a.cash_discount||0),additional_charges:Number(a.additional_charges||0),round_off:Number(N.roundOff.toFixed(2)),terms_conditions:a.terms_conditions,notes:w,attachment_url:a.attachment_url||null,include_signature:a.include_signature?1:0,status:a.payment_status,client_request_id:u,record_payment_amount:a.record_payment_amount?Number(a.record_payment_amount):0,record_payment_mode:a.record_payment_mode,items:N.computedItems.map(H=>({product_id:Number(H.product_id),hsn_sac:H.hsn_sac,quantity:Number(H.quantity||1),unit:H.unit,rate:Number(H.effective_rate||0),discount_rate:Number(H.discount_rate||0),gst_rate:Number(H.gst_rate||0)}))};if(a.invoice_type==="PurchaseInvoice"){await C("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(a.customer_id),supplier_invoice_number:V.number||void 0,purchase_date:a.invoice_date,notes:w,attachment_url:a.attachment_url||null,items:N.computedItems.map(H=>({product_id:Number(H.product_id),quantity:Number(H.quantity||1),unit:H.unit,rate:Number(H.effective_rate||0),gst_rate:Number(H.gst_rate||0)}))})}),await e.reloadBoot(),P("Purchase Invoice saved & stock increased"),e.navigate("purchases");return}if(a.invoice_type==="DebitNote"||a.invoice_type==="CreditNote"||a.invoice_type==="DeliveryChallan"||a.invoice_type==="JobWork"){const H=a.invoice_type==="CreditNote",K=a.invoice_type==="DeliveryChallan",M=a.invoice_type==="JobWork",te=M?"job-work":K?"delivery-challans":H?"credit-notes":"debit-notes",be=M?a.sub_type||"Job Work":K?a.sub_type||"Delivery Challan":H?a.sub_type||"Credit Note":a.sub_type||"Debit Note",le=M?"JW":K?"DC":H?"CN":"DN",Y=(((E=e.boot)==null?void 0:E.customers)||[]).find(oe=>String(oe.id)===String(a.customer_id)),ge={module_key:te,doc_number:V.number||`${le}-${Date.now().toString().slice(-4)}`,title:`${be} - ${(Y==null?void 0:Y.name)||"Party"}`,party_name:(Y==null?void 0:Y.name)||"Party",record_date:a.invoice_date,amount:Number(N.grand.toFixed(2)),status:"Active",notes:w,data:{sub_type:be,customer_id:Number(a.customer_id),customer_gstin:a.customer_gstin||(Y==null?void 0:Y.gstin)||"",customer_phone:(Y==null?void 0:Y.phone)||"",billing_address:a.billing_address,taxable_total:Number(N.taxable.toFixed(2)),cgst_total:Number(N.cgst.toFixed(2)),sgst_total:Number(N.sgst.toFixed(2)),igst_total:Number(N.igst.toFixed(2)),terms_conditions:a.terms_conditions,items:N.computedItems.map(oe=>({product_id:oe.product_id,product_name:oe.name,hsn_sac:oe.hsn_sac,quantity:oe.quantity,unit:oe.unit,rate:oe.rate,discount_rate:oe.discount_rate,gst_rate:oe.gst_rate,total:oe.total}))}};let fe;l?(fe=await C(`/api/module-records/${l}`,{method:"PUT",body:JSON.stringify(ge)}),fe={id:l,...ge,...fe},P(`${be} updated`)):(fe={id:(await C("/api/module-records",{method:"POST",body:JSON.stringify(ge)})).id,...ge},P(`${be} saved — opening PDF Draft`)),await Ut(fe,e,{moduleKey:te,onDone:()=>e.navigate(`module-${te}`)});return}const G=o||(m==null?void 0:m.id)||null;let X=G;if(G)await C(`/api/invoices/${G}`,{method:"PUT",body:JSON.stringify(V)}),P("Invoice updated");else{const H=await C("/api/invoices",{method:"POST",body:JSON.stringify(V)});X=H.id,H.number&&(a.number=H.number)}if(await e.reloadBoot(),a.invoice_type==="Retail"&&X)m=await C(`/api/invoices/${X}`),_(),yi(m,((L=e.boot)==null?void 0:L.business)||{});else if(X){P("Invoice saved — opening PDF Draft");const H=a.invoice_type==="Proforma"?"module-proforma":"invoices";await gt(X,e,{onDone:()=>e.navigate(H)})}else e.navigate(a.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(N){P(N.message)}finally{c=!1,h&&(h.disabled=!1,h.textContent=a.invoice_type==="Retail"?m?"Update":o?"Save":"Create":o?"Update Invoice":"Save Invoice")}}_()}function bi(t,e,n,i){var a;const o=((a=t.boot)==null?void 0:a.business)||{},l=e.invoice_type==="DebitNote",d=e.invoice_type==="CreditNote",u=e.invoice_type==="DeliveryChallan",c=e.invoice_type==="PurchaseInvoice",s=c?"nb_pur_template":u?"nb_dc_template":d?"nb_cn_template":l?"nb_dn_template":"nb_invoice_template";let m=d||c?"Classic":localStorage.getItem(s)||localStorage.getItem("nb_invoice_template")||"Classic";const p={optional:!0,primary:!0,doc:!0,pdf:!0},y=document.createElement("div");y.className="ref-overlay-page";function v(f,g){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${f}" ${g?"checked":""}><span class="slider"></span></label>`}function b(){const f=Mt(),g=c?(n==null?void 0:n.sub_type)||"Purchase Invoice":u?(n==null?void 0:n.sub_type)||"Delivery Challan":d?(n==null?void 0:n.sub_type)||"Credit Note":l?"Debit Note":e.invoice_type==="Proforma"?"Proforma Invoice":e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",B=(e.items||[]).length>0,_={...e,number:e.number||"INV-1",customer_name:B?e.customer_name:"Sample Buyer Enterprises",billing_address:B?e.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:B?e.customer_gstin:"37AABCU9603R1ZM",taxable_total:B?e.taxable_total:2375,cgst_total:B?e.cgst_total:213.75,sgst_total:B?e.sgst_total:213.75,grand_total:B?e.grand_total:2802.5,include_signature:f.show_signature?1:0,items:B?e.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},$=ce(_,o,g,m);y.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">${c?"Purchase Settings":u?"Delivery Challan Settings":d?"Credit Note Settings":l?"Debit Note Settings":"Invoice Settings"}</h2>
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
            <strong style="font-size:16px;color:#1e293b">${c?"Purchase PDF":u?"Delivery Challan PDF":d?"Credit Note PDF":l?"Debit Note PDF":"Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${(d||c?[["Classic","#dbeafe","1px solid #1e293b",c?"PURCHASE INVOICE":"CREDIT NOTE"]]:[["Classic","#dbeafe","1px solid #1e293b","TAX INVOICE"],["Tally","#fff","1px solid #111827","TALLY GRID"],["Clean","#fff","none","CLEAN"],["Detailed","#dbeafe","1px solid #1e3a8a","DETAILED"]]).map(([I,h,x,k])=>`
              <button type="button" class="is-tpl-card" data-tpl="${I}" style="text-align:center;background:#fff;border:2px solid ${m===I?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${h};padding:3px 4px;border-bottom:${x==="none"?"1.5px solid #1e3a8a":x}">${k}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${x==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${I==="Tally"||I==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${I==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${m===I?"#31398c":"#334155"}">${I}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${d?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(d?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([I,h,x])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${I}</span>
                ${v(x,f[x])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${h}</div>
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
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([I,h,x])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${I}</span><span>${h}</span></span>
                  ${v(x,f[x])}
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
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([I,h])=>`
                <div class="list-row" style="padding:10px 0"><span>${I}</span>${v(h,f[h])}</div>
              `).join("")}
              <button type="button" class="list-row is-prim-row" data-act="prefix" style="padding:10px 0"><span>Prefix Management</span><span>›</span></button>
              <div class="list-row" style="padding:10px 0"><span>Notes</span>${v("doc_notes",f.doc_notes)}</div>
              <div class="list-row" style="padding:10px 0;border-bottom:none"><span>Receiver Signature</span>${v("receiver_signature",f.receiver_signature)}</div>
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
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([I,h,x])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${I}</span>
                    ${x?`<button type="button" class="is-edit-pdf-txt" data-ek="${x}" data-lbl="${I}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${v(h,f[h])}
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
      </div>`;const T=y.querySelector("#isPreviewScaler");T&&(y._cleanupPreview&&y._cleanupPreview(),y._cleanupPreview=nt(T,$,{showZoomToggle:!1,compact:!0})),y.querySelector("#isBackBtn").onclick=()=>{y._cleanupPreview&&y._cleanupPreview(),y.remove(),i&&i()},y.querySelector("#isHelpBtn").onclick=()=>Xe(),y.querySelector("#isGetItBtn").onclick=()=>Re(t,()=>b()),y.querySelectorAll(".is-tpl-card").forEach(I=>{I.onclick=()=>{m=I.dataset.tpl,localStorage.setItem(s,m),P(`${m} template selected`),b()}}),y.querySelectorAll(".is-sec-toggle").forEach(I=>{I.onclick=()=>{p[I.dataset.sec]=!p[I.dataset.sec],b()}}),y.querySelectorAll(".is-cfg-chk").forEach(I=>{I.onchange=h=>{const x=I.dataset.cfg,k=h.target.checked;dn({[x]:k}),x==="doc_round_off"&&(n.round_off_auto=k),x==="doc_tax_inclusive"&&(n.tax_inclusive=k),x==="show_signature"&&(n.include_signature=k),b()}});const A=y.querySelector("#isAddFieldsBtn");A&&(A.onclick=()=>{const I=window.prompt("Custom Field Name (e.g. PO Number)");if(!I)return;const h=window.prompt(`Default value for ${I}:`)||"";n.extra.additional_fields.push({label:I.trim(),value:h.trim()}),P(`Added field ${I}`)}),y.querySelectorAll(".is-prim-row").forEach(I=>{I.onclick=()=>{const h=I.dataset.act;if(h==="company")return Re(t,()=>b());if(h==="party")return Qe(t,()=>b());if(h==="items")return et(t,n.items,x=>{n.items=x,b()});P("Configured in Invoice Form")}}),y.querySelectorAll(".is-edit-pdf-txt").forEach(I=>{I.onclick=()=>{const h=I.dataset.ek,x=f[h]||"",k=window.prompt(`Edit ${I.dataset.lbl}`,x);k!==null&&(dn({[h]:k.trim()}),b())}}),y.querySelector("#isRenameLabelsBtn").onclick=()=>P("Custom labels follow active template"),y.querySelector("#isResetDefaultBtn").onclick=()=>{ti(),m="Classic",localStorage.setItem("nb_invoice_template","Classic"),P("Invoice settings reset to default"),b()}}document.body.appendChild(y),b()}function Re(t,e){var m;const n={...((m=t.boot)==null?void 0:m.business)||{}},i=ui(n.address||""),o=Ae(n);let l=n.logo_url||"";const d=n.state||"Andhra Pradesh (New)",u=n.state_code||ne(d,n.gstin||"")||"37",c=document.createElement("div");c.className="ref-overlay-page";function s(){const p=qe(l);c.innerHTML=`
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
            ${p?`<img src="${r(p)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <div>
            <div style="font-size:15px;font-weight:600;color:#111827">Company Logo</div>
            <div class="text-xs muted">Shown on top-left of A4 Tax Invoice</div>
            ${p?'<button type="button" id="bzRemLogoBtn" class="text-xs" style="color:#dc2626;margin-top:4px;font-weight:600">Remove Logo</button>':""}
          </div>
        </div>

        <div class="ref-outline-field"><label>Company Name *</label><input id="bzName" value="${r(n.name||"")}" required></div>
        <div class="ref-outline-field"><label>GSTIN</label><input id="bzGstin" value="${r(n.gstin||"")}" placeholder="37EHFPK1342K1Z9" style="text-transform:uppercase"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${r(n.address||"")}" placeholder="SY.No:-20, Street, Mandal"></div>
        <div class="row-2">
          <div class="ref-outline-field"><label>City / District</label><input id="bzCity" value="${r(n.city||i.city||"")}" placeholder="Anakapalli"></div>
          <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${r(n.pincode||i.pincode||"")}" placeholder="531033" maxlength="6"></div>
        </div>
        <div class="row-2">
          <div class="ref-outline-field"><label>State</label>
            <select id="bzState">${Be.map(v=>`<option value="${r(v)}" ${v===d?"selected":""}>${r(v)}</option>`).join("")}</select>
          </div>
          <div class="ref-outline-field"><label>State Code</label><input id="bzStateCode" value="${r(u)}" placeholder="37" maxlength="4"></div>
        </div>
        <div class="row-2">
          <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${r(n.phone||"")}" placeholder="9876543210"></div>
          <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${r(n.pan||"")}" style="text-transform:uppercase"></div>
        </div>
        <div class="ref-outline-field"><label>Email Address</label><input id="bzEmail" type="email" value="${r(n.email||"")}" placeholder="company@example.com"></div>

        <div style="border-top:1px solid #eef0f3;padding-top:14px;display:grid;gap:12px">
          <div style="font-size:15px;font-weight:700;color:#111827">Bank Details (For Invoice Footer)</div>
          <div class="ref-outline-field"><label>Account Holder Name</label><input id="bzBankHolder" value="${r(o.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
          <div class="row-2">
            <div class="ref-outline-field"><label>Account Number</label><input id="bzBankAcc" value="${r(o.bank_account_number)}" placeholder="922020039990790"></div>
            <div class="ref-outline-field"><label>IFSC Code</label><input id="bzBankIfsc" value="${r(o.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
          </div>
          <div class="row-2">
            <div class="ref-outline-field"><label>Bank Name</label><input id="bzBankName" value="${r(o.bank_name)}" placeholder="Axis Bank"></div>
            <div class="ref-outline-field"><label>Bank Branch Name</label><input id="bzBankBranch" value="${r(o.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
          </div>
          <div class="ref-outline-field"><label>UPI ID</label><input id="bzUpiId" value="${r(n.upi_id||"")}" placeholder="business@upi"></div>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>c.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const v=await Oe();if(!v)return;l=(await C("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:v.dataBase64,folder:"logos",filename:v.filename})})).url,P("Logo uploaded"),s()};const y=document.getElementById("bzRemLogoBtn");y&&(y.onclick=()=>{l="",s()}),document.getElementById("bzState").onchange=v=>{const b=ne(v.target.value,document.getElementById("bzGstin").value);b&&(document.getElementById("bzStateCode").value=b)},document.getElementById("bzGstin").oninput=v=>{const b=ne("",v.target.value);b&&(document.getElementById("bzStateCode").value=b)},document.getElementById("bizOvSaveBtn").onclick=async()=>{const v={bank_account_holder:document.getElementById("bzBankHolder").value.trim(),bank_account_number:document.getElementById("bzBankAcc").value.trim(),bank_ifsc:document.getElementById("bzBankIfsc").value.trim().toUpperCase(),bank_name:document.getElementById("bzBankName").value.trim(),bank_branch:document.getElementById("bzBankBranch").value.trim()},b={...n,name:document.getElementById("bzName").value.trim(),gstin:document.getElementById("bzGstin").value.trim().toUpperCase(),phone:document.getElementById("bzPhone").value.trim(),address:document.getElementById("bzAddr").value.trim(),city:document.getElementById("bzCity").value.trim(),state:document.getElementById("bzState").value,state_code:document.getElementById("bzStateCode").value.trim()||ne(document.getElementById("bzState").value,document.getElementById("bzGstin").value),pincode:document.getElementById("bzPin").value.trim(),pan:document.getElementById("bzPan").value.trim().toUpperCase(),email:document.getElementById("bzEmail").value.trim(),logo_url:l,...v,upi_id:document.getElementById("bzUpiId").value.trim(),bank_details:Ot(v)},a=An(b);if(a.length){P(a[0]);return}await C("/api/business",{method:"PUT",body:JSON.stringify(b)}),await t.reloadBoot(),c.remove(),P("Company & bank settings saved"),e&&e()}}document.body.appendChild(c),s()}function Qe(t,e,n={}){const i=n.mode==="seller";let o="",l=!1,d="all",u=[];try{u=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{u=[]}const c=document.createElement("div");c.className="ref-overlay-page";function s(){var y,v;const m=i?((y=t.boot)==null?void 0:y.suppliers)||[]:((v=t.boot)==null?void 0:v.customers)||[],p=m.filter(b=>{if(l&&!u.includes(b.id)||d==="gst"&&!b.gstin||d==="unreg"&&b.gstin)return!1;if(o.trim()){const a=o.toLowerCase();return((b.name||"")+" "+(b.gstin||"")+" "+(b.phone||"")).toLowerCase().includes(a)}return!0});c.innerHTML=`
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
          <input id="plSearchInp" value="${r(o)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${l?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${d==="gst"?"GST Only":d==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${p.length?p.map(b=>{const a=u.includes(b.id),f=[b.billing_address,b.city,b.state,b.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${b.id}">
            <div class="ref-party-card-head">
              <span>${r(b.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${b.id}" style="font-size:16px">${a?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${f?r(f):"<span>⭐ No address available</span>"}
              ${b.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${r(b.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>c.remove(),document.getElementById("plSearchInp").oninput=b=>{o=b.target.value,s()},document.getElementById("plFavBtn").onclick=()=>{l=!l,s()},document.getElementById("plViewBtn").onclick=()=>{d=d==="all"?"gst":d==="gst"?"unreg":"all",s()},document.getElementById("plImportBtn").onclick=()=>xt(t,()=>s(),{mode:n.mode}),document.getElementById("plNewBtn").onclick=()=>xt(t,b=>{var g,B;const f=(i?((g=t.boot)==null?void 0:g.suppliers)||[]:((B=t.boot)==null?void 0:B.customers)||[]).find(_=>String(_.id)===String(b));f?(c.remove(),e(f)):s()},{mode:n.mode}),c.querySelectorAll(".pl-star-btn").forEach(b=>{b.onclick=a=>{a.stopPropagation();const f=Number(b.dataset.cid);u=u.includes(f)?u.filter(g=>g!==f):[...u,f],localStorage.setItem("nb_fav_parties",JSON.stringify(u)),s()}}),c.querySelectorAll(".ref-party-card").forEach(b=>{b.onclick=()=>{const a=m.find(f=>String(f.id)===b.dataset.cid);c.remove(),a&&e&&e(a)}})}document.body.appendChild(c),s()}function fi(t,e){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var c,s,m;const i=document.getElementById("rabName").value.trim();if(!i)return P("Enter Buyer Name");const o=document.getElementById("rabEmail").value.trim(),l=document.getElementById("rabPhone").value.trim(),d=await C("/api/customers",{method:"POST",body:JSON.stringify({name:i,email:o,phone:l,state:((s=(c=t.boot)==null?void 0:c.business)==null?void 0:s.state)||"Andhra Pradesh"})});await t.reloadBoot(),n.remove(),P("Buyer added");const u=(((m=t.boot)==null?void 0:m.customers)||[]).find(p=>String(p.id)===String(d.id))||{id:d.id,name:i,email:o,phone:l};e&&e(u)}}function yi(t,e={}){R({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>q(),document.getElementById("waOpenShareNowBtn").onclick=()=>{q();const n=t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",i=t.invoice_type==="Retail"?"retail_invoice":"invoice",o=ce(t,e,n);me({html:o,filename:Ie(i,t.number,t.customer_name||e.name),title:`${n} ${t.number}`,text:Ee(t.customer_name||e.name,e.name),phone:t.customer_phone||"",preferWhatsApp:!0})}}})}function et(t,e,n,i={}){const o=i.defaultGstZero?0:null;let l="",d=!1,u=[];try{u=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{u=[]}const c=e.map(p=>({...p})),s=document.createElement("div");s.className="ref-overlay-page";function m(){var b;const p=((b=t.boot)==null?void 0:b.products)||[],y=p.filter(a=>d&&!u.includes(a.id)?!1:l.trim()?((a.name||"")+" "+(a.hsn_sac||"")).toLowerCase().includes(l.toLowerCase()):!0),v=c.reduce((a,f)=>a+Number(f.quantity||0)*Number(f.rate||0)*(1+Number(f.gst_rate||0)/100),0);s.innerHTML=`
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
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${y.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${y.length?y.map(a=>{const f=c.find(g=>String(g.product_id)===String(a.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${r(a.name)}</div>
                <div class="text-xs muted">Rate: ${z(a.sale_price||0)} · GST ${Number(a.gst_rate??18)}% · Stock ${Number(a.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${f?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${a.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${f.quantity}</strong>
                    <button type="button" class="prl-inc fw-700" data-pid="${a.id}" style="padding:2px 6px">+</button>
                  </div>
                `:`<button type="button" class="ref-add-btn prl-add-btn" data-pid="${a.id}">ADD</button>`}
                <button type="button" class="prl-more-btn" data-pid="${a.id}" style="font-size:18px;padding:4px;color:#475569">⋮</button>
              </div>
            </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No products found. Tap + Create New above.</div>'}
        </div>
      </div>
      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="prlDoneBtn" style="width:100%;font-size:15px;border-radius:10px">
          Done (${c.length} ${c.length===1?"Item":"Items"} · ${z(v)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>s.remove(),document.getElementById("prlDoneBtn").onclick=()=>{s.remove(),n(c)},document.getElementById("prlSearchInp").oninput=a=>{l=a.target.value,m()},document.getElementById("prlFavBtn").onclick=()=>{d=!d,m()},document.getElementById("prlImportBtn").onclick=()=>zt(t,()=>m()),document.getElementById("prlNewBtn").onclick=()=>zt(t,a=>{c.push({product_id:a.id,name:a.name,hsn_sac:a.hsn_sac||"",quantity:1,unit:a.primary_unit||"PCS",rate:Number(a.sale_price||0),discount_rate:0,gst_rate:o!==null?o:Number(a.gst_rate??18)}),m()}),s.querySelectorAll(".prl-add-btn").forEach(a=>{a.onclick=()=>{const f=p.find(g=>String(g.id)===a.dataset.pid);f&&(c.push({product_id:f.id,name:f.name,hsn_sac:f.hsn_sac||"",quantity:1,unit:f.primary_unit||"PCS",rate:Number(f.sale_price||0),discount_rate:0,gst_rate:o!==null?o:Number(f.gst_rate??18)}),m())}}),s.querySelectorAll(".prl-inc").forEach(a=>{a.onclick=()=>{const f=c.find(g=>String(g.product_id)===a.dataset.pid);f&&(f.quantity=Number(f.quantity||0)+1,m())}}),s.querySelectorAll(".prl-dec").forEach(a=>{a.onclick=()=>{const f=c.findIndex(g=>String(g.product_id)===a.dataset.pid);f!==-1&&(c[f].quantity>1?c[f].quantity-=1:c.splice(f,1),m())}}),s.querySelectorAll(".prl-more-btn").forEach(a=>{a.onclick=()=>{const f=Number(a.dataset.pid);u=u.includes(f)?u.filter(g=>g!==f):[...u,f],localStorage.setItem("nb_fav_products",JSON.stringify(u)),P(u.includes(f)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(s),m()}function xt(t,e,n={}){const i=n.mode==="seller";R({title:i?"Add New Seller":"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>${i?"Seller / Business Name":"Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Be.map(o=>{var l,d;return`<option ${o===(((d=(l=t.boot)==null?void 0:l.business)==null?void 0:d.state)||"Andhra Pradesh")?"selected":""}>${r(o)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${i?"address":"billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${i?"Save Seller":"Save Customer"}</button>
      </form>`,onOpen:()=>{const o=document.getElementById("qcForm");o.onsubmit=async l=>{l.preventDefault();const u=await C(i?"/api/suppliers":"/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(o).entries()))});await t.reloadBoot(),q(),P(i?"Seller added":"Customer added"),e&&e(u.id)}}})}function zt(t,e){R({title:"Add Product",html:`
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
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${tt.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${wt.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm"),i=document.getElementById("qpCodeLbl"),o=n.querySelector('input[name="hsn_sac"]');n.querySelectorAll('input[name="item_kind"]').forEach(l=>{l.onchange=()=>{if(l.checked){const d=l.value==="Service";i&&(i.textContent=d?"SAC":"HSN"),o&&(o.placeholder=d?"SAC code":"HSN code")}}}),n.onsubmit=async l=>{l.preventDefault();const d=Object.fromEntries(new FormData(n).entries());delete d.item_kind;const u=await C("/api/products",{method:"POST",body:JSON.stringify(d)});await t.reloadBoot(),q(),P("Product added"),e&&e({id:u.id,...d})}}})}function vi(t=[]){const e=t.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((e.length?Math.max(...e):0)+1)}async function gi(t,e,n={}){var v,b;const i=((v=e.boot)==null?void 0:v.business)||{},o=n.editId||null;let l=null;if(o)try{l=await C(`/api/quotations/${o}`)}catch(a){P(a.message||"Could not load quotation")}let d=!0,u=!1;const s={prefix:"",number:(l==null?void 0:l.number)||vi(((b=e.boot)==null?void 0:b.quotations)||[]),quotation_date:(l==null?void 0:l.quotation_date)||Q(),valid_until:(l==null?void 0:l.valid_until)||"",status:(l==null?void 0:l.status)||"Pending",customer_id:(l==null?void 0:l.customer_id)||"",place_of_supply:(l==null?void 0:l.customer_state)||i.state||"",notes:(l==null?void 0:l.notes)||"",terms_conditions:(l==null?void 0:l.terms_conditions)||i.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(i.bank_name||i.upi_id),additional_fields:[],items:((l==null?void 0:l.items)||[]).map(a=>({product_id:a.product_id,name:a.product_name||a.name||"Item",hsn_sac:a.hsn_sac||"",quantity:Number(a.quantity||1),unit:a.unit||"PCS",rate:Number(a.rate||0),discount_rate:Number(a.discount_rate||0),gst_rate:Number(a.gst_rate??18)}))};function m(){var A,I;const a=(((A=e.boot)==null?void 0:A.customers)||[]).find(h=>String(h.id)===String(s.customer_id)),f=((I=e.boot)==null?void 0:I.business)||i,g=s.place_of_supply&&f.state&&s.place_of_supply!==f.state;let B=0,_=0;const $=s.items.map(h=>{const x=Number(h.quantity||0),k=Number(h.rate||0),D=Number(h.discount_rate||0),E=Math.max(0,x*k*(1-D/100)),L=E*(Number(h.gst_rate||0)/100);return B+=E,_+=L,{...h,taxable:B,gst:L,total:E+L,isInter:g}}),T=B+_;return{taxable:B,gstTotal:_,grand:T,computedItems:$,cust:a}}function p(){const{cust:a,taxable:f,gstTotal:g,grand:B}=m();return{number:s.number||"1",quotation_date:s.quotation_date,valid_until:s.valid_until,status:s.status,customer_name:(a==null?void 0:a.name)||"Sample Buyer",billing_address:(a==null?void 0:a.billing_address)||"",customer_gstin:(a==null?void 0:a.gstin)||"",customer_phone:(a==null?void 0:a.phone)||"",customer_state:s.place_of_supply||(a==null?void 0:a.state)||"",taxable_total:f,cgst_total:g/2,sgst_total:g/2,igst_total:0,grand_total:B,notes:s.notes,terms_conditions:s.terms_conditions,include_signature:s.include_signature?1:0,items:s.items.map(_=>({product_name:_.name,hsn_sac:_.hsn_sac,quantity:_.quantity,unit:_.unit,rate:_.rate,discount_rate:_.discount_rate,gst_rate:_.gst_rate,total:Number(_.quantity||0)*Number(_.rate||0)*(1-Number(_.discount_rate||0)/100)*(1+Number(_.gst_rate||0)/100)}))}}function y(){var _;const a=((_=e.boot)==null?void 0:_.business)||i,{grand:f,cust:g}=m();t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="qFormBackBtn">←</button>
          <h1>${o?"Edit Quotation":"Create Quotation"}</h1>
        </div>
        <button type="button" class="icon-btn-circle" id="qSettingsGearBtn" title="Quotation Settings">⚙</button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Quotation Number & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qMetaRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${r((s.prefix||"")+(s.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${W(s.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${r(a.name||"Nest Books Business")}</div>
              ${a.gstin?`<div class="text-xs muted">GSTIN: ${r(a.gstin)} · ${r(a.state||"")}</div>`:""}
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
                <strong style="font-size:15px;color:#111827">${r(g.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${g.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${r(g.gstin)}</div>`:""}
              ${g.billing_address?`<div class="text-xs muted" style="margin-top:2px">${r(g.billing_address)}</div>`:""}
              ${g.phone?`<div class="text-xs muted" style="margin-top:2px">${r(g.phone)}</div>`:""}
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
          ${s.items.map(($,T)=>{const A=Number($.quantity||0)*Number($.rate||0)*(1-Number($.discount_rate||0)/100)*(1+Number($.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${T}" style="font-size:14px;color:#111827;cursor:pointer">${r($.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${z(A)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${$.quantity} ${r($.unit)} × ${z($.rate)} · GST ${$.gst_rate}%${$.discount_rate?` · Disc ${$.discount_rate}%`:""}</span>
                  <div style="display:flex;gap:10px">
                    <button type="button" class="fw-700 q-edit-item" data-idx="${T}" style="color:#31398c">Edit</button>
                    <button type="button" class="fw-700 q-rem-item" data-idx="${T}" style="color:#dc2626">Remove</button>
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
              ${s.additional_fields.map(($,T)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${r($.label)}:</strong> ${r($.value)}</span>
                  <button type="button" class="q-del-af" data-idx="${T}" style="color:#dc2626;font-weight:700">✕</button>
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
                ${s.notes?`<div class="text-xs muted" style="margin-top:3px">${r(s.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${s.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${s.show_bank_details&&(a.bank_name||a.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${r(a.bank_name||"")}${a.upi_id?` · UPI: ${r(a.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${s.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${r(s.terms_conditions)}</textarea>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">✍</span><span style="font-size:15px">Signature and Stamp</span></div>
                <div class="text-xs muted" style="margin-top:2px">${s.include_signature?a.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
              </div>
              <button type="button" class="btn-pill-indigo" id="qSignBtn">${s.include_signature?"Change":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">👤</span><span style="font-size:15px">Contact Person</span></div>
                ${s.contact_person?`<div class="text-xs muted" style="margin-top:3px">${r(s.contact_person)}${s.contact_phone?` (${r(s.contact_phone)})`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${s.contact_person?"Edit":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${z(f)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${o?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>e.back(),document.getElementById("qSettingsGearBtn").onclick=()=>hi(e,p(),()=>y()),document.getElementById("qMetaRowBtn").onclick=()=>R({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${s.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${s.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${s.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${s.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${r(s.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${r(s.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${r(s.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=$=>{$.preventDefault(),s.prefix=document.getElementById("qmPrefix").value,s.number=document.getElementById("qmNum").value.trim()||s.number,s.quotation_date=document.getElementById("qmDate").value||s.quotation_date,s.valid_until=document.getElementById("qmValid").value||"",q(),y()}}}),document.getElementById("qBizRowBtn").onclick=()=>Re(e,()=>y()),document.getElementById("qSelectBuyerBtn").onclick=()=>Qe(e,$=>{s.customer_id=$.id,s.place_of_supply=$.state||s.place_of_supply,y()});const B=document.getElementById("qClearBuyerBtn");B&&(B.onclick=()=>{s.customer_id="",y()}),document.getElementById("qAddItemBtn").onclick=()=>et(e,s.items,$=>{s.items=$,y()}),t.querySelectorAll(".q-rem-item").forEach($=>{$.onclick=()=>{s.items.splice(Number($.dataset.idx),1),y()}}),t.querySelectorAll(".q-edit-item").forEach($=>{$.onclick=()=>{const T=Number($.dataset.idx),A=s.items[T];R({title:`Edit ${A.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${A.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${A.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${A.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${tt.map(I=>`<option value="${I}" ${Number(A.gst_rate)===I?"selected":""}>${I}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=I=>{I.preventDefault(),A.quantity=Number(document.getElementById("qiQty").value||1),A.rate=Number(document.getElementById("qiRate").value||0),A.discount_rate=Number(document.getElementById("qiDisc").value||0),A.gst_rate=Number(document.getElementById("qiGst").value||0),q(),y()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{d=!d,y()},d&&(document.getElementById("qAddFieldBtn").onclick=()=>R({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=$=>{$.preventDefault(),s.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),q(),y()}}}),t.querySelectorAll(".q-del-af").forEach($=>{$.onclick=()=>{s.additional_fields.splice(Number($.dataset.idx),1),y()}}),document.getElementById("qEditNotesBtn").onclick=()=>R({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${r(s.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=$=>{$.preventDefault(),s.notes=document.getElementById("qNoteText").value.trim(),q(),y()}}}),document.getElementById("qBankBtn").onclick=()=>R({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${r(a.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${r(a.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${r(a.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${r(a.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async $=>{$.preventDefault(),await C("/api/business",{method:"PUT",body:JSON.stringify({...a,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),s.show_bank_details=!0,await e.reloadBoot(),q(),P("Bank details saved"),y()}}}),document.getElementById("qTermsInp").oninput=$=>{s.terms_conditions=$.target.value},document.getElementById("qSignBtn").onclick=()=>R({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${s.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=$=>{s.include_signature=$.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const $=await Oe();if(!$)return;const T=await C("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:$.dataBase64,folder:"signatures",filename:$.filename})});await C("/api/business",{method:"PUT",body:JSON.stringify({...a,signature_url:T.url})}),await e.reloadBoot(),P("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{q(),y()}}}),document.getElementById("qContactBtn").onclick=()=>R({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${r(s.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${r(s.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=$=>{$.preventDefault(),s.contact_person=document.getElementById("qCpName").value.trim(),s.contact_phone=document.getElementById("qCpPhone").value.trim(),q(),y()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(u)return;if(!s.customer_id)return P("Select a Buyer first");if(!s.items.length)return P("Add at least one item");u=!0;const $=document.getElementById("saveQuotationBtn");$&&($.disabled=!0,$.textContent="Saving...");try{const T=[s.notes,s.contact_person?`Contact: ${s.contact_person}${s.contact_phone?` (${s.contact_phone})`:""}`:"",...s.additional_fields.map(x=>`${x.label}: ${x.value}`)].filter(Boolean).join(" | ");let A=s.number.trim();A&&s.prefix&&!A.startsWith(s.prefix)&&(A=`${s.prefix}${A}`);const I={customer_id:Number(s.customer_id),number:A||void 0,quotation_date:s.quotation_date,valid_until:s.valid_until||Fe(s.quotation_date,15),place_of_supply:s.place_of_supply,status:s.status||"Pending",notes:T,terms_conditions:s.terms_conditions,items:s.items.map(x=>({product_id:Number(x.product_id),quantity:Number(x.quantity||1),unit:x.unit||"PCS",rate:Number(x.rate||0),discount_rate:Number(x.discount_rate||0),gst_rate:Number(x.gst_rate??18)}))};let h=o;o?(await C(`/api/quotations/${o}`,{method:"PUT",body:JSON.stringify(I)}),P("Quotation updated")):(h=(await C("/api/quotations",{method:"POST",body:JSON.stringify(I)})).id,P("Quotation saved — opening PDF Draft")),await e.reloadBoot(),await ai(h,e,{onDone:()=>e.navigate("quotations")})}catch(T){P(T.message||"Could not save quotation")}finally{u=!1,$&&($.disabled=!1,$.textContent=o?"Update Quotation":"Save Quotation")}}}y()}function hi(t,e,n){var u;const i=((u=t.boot)==null?void 0:u.business)||{};let o=localStorage.getItem("nb_quotation_template")||"Classic";const l=document.createElement("div");l.className="ref-overlay-page";function d(){const c=ce(e,i,"Quotation",o);l.innerHTML=`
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
          ${["Classic","Modern","Minimal"].map(m=>`
            <button type="button" class="qs-tpl-card" data-tpl="${m}" style="text-align:center;background:#fff;border:2px solid ${o===m?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${o===m?"#31398c":"#334155"}">${m}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const s=l.querySelector("#qsPreviewScaler");s&&(l._cleanupPreview&&l._cleanupPreview(),l._cleanupPreview=nt(s,c,{showZoomToggle:!1,compact:!0})),l.querySelector("#qsBackBtn").onclick=()=>{l._cleanupPreview&&l._cleanupPreview(),l.remove(),n&&n()},l.querySelector("#qsHelpBtn").onclick=()=>{l.remove(),t.navigate("help-center")},l.querySelector("#qsGetItBtn").onclick=()=>Re(t,()=>d()),l.querySelector("#qsCustomiseBtn").onclick=()=>Re(t,()=>d()),l.querySelectorAll(".qs-tpl-card").forEach(m=>{m.onclick=()=>{o=m.dataset.tpl,localStorage.setItem("nb_quotation_template",o),P(`${o} Quotation template selected`),d()}})}document.body.appendChild(l),d()}function Dn(t={}){let e=[];try{e=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{e=[]}return!e.length&&(t.bank_name||t.bank_details||t.upi_id)&&e.push({id:"default_biz",bank_name:t.bank_name||"Primary Business Account",account_holder:t.name||"",account_no:t.bank_account||"",ifsc:t.ifsc||"",upi_id:t.upi_id||"",branch:""}),e}function xi(t,e){const n=Dn(e).filter(i=>i.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...t}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function wi(t,e){var o;const n=((o=t.boot)==null?void 0:o.business)||{},i=document.createElement("div");i.className="ref-overlay-page",i.innerHTML=`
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
        <input class="input" id="abHolder" value="${r(n.name||"")}" placeholder="Account Holder Name" style="height:50px;border-radius:8px">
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
    </div>`,document.body.appendChild(i),i.querySelector("#abBackBtn").onclick=()=>i.remove(),i.querySelector("#abSaveBtn").onclick=async()=>{const l=i.querySelector("#abBankName").value.trim();if(!l)return P("Bank name is required");const d={ifsc:i.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:l,account_holder:i.querySelector("#abHolder").value.trim(),account_no:i.querySelector("#abAccNo").value.trim(),upi_id:i.querySelector("#abUpi").value.trim(),branch:i.querySelector("#abBranch").value.trim()};xi(d,n);try{const u=`Bank: ${d.bank_name}${d.account_no?` | A/C: ${d.account_no}`:""}${d.ifsc?` | IFSC: ${d.ifsc}`:""}`;await C("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:u,upi_id:d.upi_id||n.upi_id||""})}),await t.reloadBoot()}catch{}i.remove(),P("Bank account saved"),e&&e(d)}}async function un(t,e,n={}){var v;const i=n.partyType||"customer",o=i==="supplier",l=((v=e.boot)==null?void 0:v.business)||{};let d=[],u=[];try{const[b,a]=await Promise.all([C(`/api/payments?party_type=${i}`),C(o?"/api/purchases":"/api/invoices")]);d=b||[],u=a||[]}catch{}const s={prefix:"",number:String((d.length||0)+1),payment_date:Q(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let m=!1;function p(b){return b?u.filter(a=>String(o?a.supplier_id:a.customer_id)===String(b)&&a.status!=="Cancelled").reduce((a,f)=>a+Math.max(0,Number(f.grand_total||0)-Number(f.paid_amount||0)),0):0}function y(){var D,E,L;const b=((D=e.boot)==null?void 0:D.business)||l,f=(o?((E=e.boot)==null?void 0:E.suppliers)||[]:((L=e.boot)==null?void 0:L.customers)||[]).find(N=>String(N.id)===String(s.customer_id)),g=p(s.customer_id),B=Math.max(0,Number(s.amount||0)),_=Math.max(0,B-g),$=g-B,T=Dn(b),A=`${s.prefix||""}${s.number||"1"}`,I=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];t.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>${o?"Create Payment Made":"Create Receipt"}</h1>
        </div>
        ${f&&B>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${r(A)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${W(s.payment_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Buyer Details -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>👤</span><span>${o?"Seller Details":"Buyer Details"}</span>
            </div>
            ${f?'<button type="button" class="btn-pill-indigo" id="recPickBuyerBtn">🔄 Change</button>':""}
          </div>
          ${f?`
            <div style="margin-top:4px">
              <div class="fw-700" style="font-size:16px;color:#111827">${r(f.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${z(g)}</strong>
              </div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="recPickBuyerBtn" style="width:100%">+ &nbsp; ${o?"Add Seller":"Select Buyer"}</button>
          `}
        </div>

        <!-- Amount Collected & Mode -->
        <div class="ref-block">
          <div style="position:relative">
            <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700;color:#111827">₹</span>
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${r(s.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${I.map(([N,O])=>{const w=s.mode===N;return`
                <button type="button" class="rec-mode-pill" data-mode="${N}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${w?"#31398c":"#cbd5e1"};background:${w?"#eef2ff":"#fff"};color:#111827;font-weight:${w?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${O}</span><span>${N}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${T.map(N=>{const O=`${N.bank_name}${N.account_no?` (${N.account_no.slice(-4)})`:""}`;return`<option value="${r(O)}" ${s.account===O?"selected":""}>${r(O)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${B>0?`
            ${_>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${z(_)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${z(B)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${s.notes?`📝 ${r(s.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${f||B>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${$<0?"#dc2626":"#15803d"}">${$<0?"↗":"↙"} ${z(Math.abs($))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${o?"Save Payment Made":"Save Receipt"}
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>e.back(),document.getElementById("recPickBuyerBtn").onclick=()=>Qe(e,N=>{s.customer_id=N.id,y()},{mode:o?"seller":"buyer"}),document.getElementById("recMetaBtn").onclick=()=>R({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">${o?"Payment Number":"Receipt Number"}</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${s.prefix?"":"selected"}>${o?"Ex: PM":"Ex: REC"}</option>
              <option value="${o?"PM-":"REC-"}" ${s.prefix===(o?"PM-":"REC-")?"selected":""}>${o?"PM-":"REC-"}</option>
              <option value="${o?"PV-":"PR-"}" ${s.prefix===(o?"PV-":"PR-")?"selected":""}>${o?"PV-":"PR-"}</option>
            </select>
            <input class="input" id="rmNum" value="${r(s.number)}" required>
          </div>
          <div class="field">
            <label>${o?"Payment Date":"Receipt Date"}</label>
            <input class="input" type="date" id="rmDate" value="${r(s.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=N=>{N.preventDefault(),s.prefix=document.getElementById("rmPrefix").value,s.number=document.getElementById("rmNum").value.trim()||s.number,s.payment_date=document.getElementById("rmDate").value||s.payment_date,q(),y()}}}),document.getElementById("recAmountInp").oninput=N=>{s.amount=N.target.value},document.getElementById("recAmountInp").onblur=()=>y(),t.querySelectorAll(".rec-mode-pill").forEach(N=>{N.onclick=()=>{s.mode=N.dataset.mode,y()}}),document.getElementById("recAccountSel").onchange=N=>{if(N.target.value==="__ADD_NEW__"){N.target.value=s.account,wi(e,O=>{s.account=`${O.bank_name}${O.account_no?` (${O.account_no.slice(-4)})`:""}`,y()});return}s.account=N.target.value},document.getElementById("recAddNotesBtn").onclick=()=>R({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${r(s.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=N=>{N.preventDefault(),s.notes=document.getElementById("recNoteInp").value.trim(),q(),y()}}});const h=async()=>{var O;if(m)return;if(!s.customer_id)return P(o?"Select a Seller first":"Select a Buyer first");const N=Number(((O=document.getElementById("recAmountInp"))==null?void 0:O.value)||s.amount||0);if(!(N>0))return P("Enter Amount");m=!0;try{const w=u.find(F=>String(o?F.supplier_id:F.customer_id)===String(s.customer_id)&&Number(F.grand_total||0)-Number(F.paid_amount||0)>0),S={party_type:i,party_id:Number(s.customer_id),amount:N,payment_date:s.payment_date,mode:s.mode,reference:`${s.prefix||""}${s.number||"1"}`,notes:[s.notes,s.account?`Account: ${s.account}`:""].filter(Boolean).join(" | "),document_id:w?Number(w.id):void 0};await C("/api/payments",{method:"POST",body:JSON.stringify(S)}),await e.reloadBoot(),P(o?"Payment Made saved":"Payment Receipt saved"),e.navigate(o?"payments-made":"payment-receipts")}catch(w){P(w.message||"Could not save receipt")}finally{m=!1}},x=document.getElementById("recTopSaveBtn");x&&(x.onclick=h);const k=document.getElementById("recSaveBtn");k&&(k.onclick=h)}y()}const _i=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];function ki(t){var i;(i=document.getElementById("purCreatePickerBd"))==null||i.remove();const e=Math.max(0,Number(localStorage.getItem("nb_ai_scans_left")??10)),n=document.createElement("div");n.id="purCreatePickerBd",n.className="sheet-backdrop center",n.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px",n.innerHTML=`
    <div style="background:#fff;border-radius:16px;width:90%;max-width:340px;padding:24px 18px;box-shadow:0 20px 44px rgba(15,23,42,0.28);display:grid;grid-template-columns:1fr 1fr;gap:14px;text-align:center">
      <button type="button" id="purPickNewBtn" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:10px 6px;border-radius:12px">
        <div style="width:74px;height:74px;border-radius:50%;background:#fde68a;display:flex;align-items:center;justify-content:center;font-size:28px;color:#854d0e">📄</div>
        <span style="font-size:15px;font-weight:500;color:#111827">Create New</span>
      </button>
      <button type="button" id="purPickScanBtn" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 6px;border-radius:12px">
        <div style="width:74px;height:74px;border-radius:16px;background:#fef9e7;border:1.5px solid #f5d061;display:flex;align-items:center;justify-content:center;font-size:28px;color:#31398c">✦</div>
        <span style="font-size:15px;font-weight:500;color:#111827">Scan with Nest AI</span>
        <span style="font-size:11px;color:#b45309">${e} free scans left</span>
      </button>
    </div>`,document.body.appendChild(n),n.onclick=o=>{o.target===n&&n.remove()},n.querySelector("#purPickNewBtn").onclick=()=>{n.remove(),t.navigate("invoice-create",{invoiceType:"PurchaseInvoice"})},n.querySelector("#purPickScanBtn").onclick=async()=>{const o=await Oe();if(o)try{const l=await C("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:o.dataBase64,folder:"purchases",filename:o.filename})});localStorage.setItem("nb_ai_scans_left",String(Math.max(0,e-1))),n.remove(),P("Purchase bill attached — review & save"),t.navigate("invoice-create",{invoiceType:"PurchaseInvoice",attachmentUrl:l.url})}catch(l){P(l.message)}}}function $i(t,e){let n="sort",i={...t};const o=document.createElement("div");o.className="ref-overlay-page";function l(){const d=[["sort","Sort by"],["date","Date"],["pay","Payment Status"],["doc","Document Status"]];let u="";n==="sort"?u=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([c,s])=>`
        <button type="button" class="sf-opt-btn ${i.sortBy===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${i.sortBy===c?"#f5c518":"transparent"};background:${i.sortBy===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${i.sortBy===c?"600":"400"};color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${i.sortBy===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${i.sortBy===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${s}</span>
        </button>`).join(""):n==="date"?u=_i.map(c=>`
        <button type="button" class="sf-opt-btn ${i.dateRange===c.id?"active":""}" data-sfval="${c.id}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${i.dateRange===c.id?"#f5c518":"transparent"};background:${i.dateRange===c.id?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${i.dateRange===c.id?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${i.dateRange===c.id?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${c.label}</span>
        </button>`).join(""):n==="pay"?u=["All","Unpaid","Partial","Paid"].map(c=>`
        <button type="button" class="sf-opt-btn ${i.st===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${i.st===c?"#f5c518":"transparent"};background:${i.st===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${i.st===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${i.st===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${c}</span>
        </button>`).join(""):u=["Created","All"].map(c=>`
        <button type="button" class="sf-opt-btn ${i.docTab===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${i.docTab===c?"#f5c518":"transparent"};background:${i.docTab===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${i.docTab===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${i.docTab===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${c}</span>
        </button>`).join(""),o.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="sfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:128px;border-right:1px solid #e5e7eb;background:#fff">
          ${d.map(([c,s])=>`
            <button type="button" class="sf-cat-btn" data-cat="${c}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;font-weight:${n===c?"700":"400"};background:${n===c?"#fefce8":"#fff"};color:${n===c?"#111827":"#4b5563"}">${s}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${u}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="sfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="sfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,o.querySelector("#sfCloseBtn").onclick=()=>o.remove(),o.querySelectorAll(".sf-cat-btn").forEach(c=>{c.onclick=()=>{n=c.dataset.cat,l()}}),o.querySelectorAll(".sf-opt-btn").forEach(c=>{c.onclick=()=>{const s=c.dataset.sfval;n==="sort"?i.sortBy=s:n==="date"?i.dateRange=s:n==="pay"?i.st=s:i.docTab=s,l()}}),o.querySelector("#sfClearBtn").onclick=()=>{i={sortBy:"latest",dateRange:"all",st:"All",docTab:"Created"},o.remove(),e(i)},o.querySelector("#sfApplyBtn").onclick=()=>{o.remove(),e(i)}}document.body.appendChild(o),l()}async function Bi(t,e){let n="",i="All",o="all",l="latest",d="Created";async function u(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ae(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>e.back();const s=await C("/api/purchases");c(s)}function c(s){let m=s.filter(b=>!(i!=="All"&&String(b.status)!==i||!Te(b.purchase_date,o)||n&&!String((b.number||"")+(b.supplier_name||"")+(b.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase())));m=[...m].sort((b,a)=>l==="oldest"?Number(b.id)-Number(a.id):l==="high"?Number(a.grand_total||0)-Number(b.grand_total||0):l==="low"?Number(b.grand_total||0)-Number(a.grand_total||0):Number(a.id)-Number(b.id));const p=!s.length&&!n&&i==="All"&&o==="all";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="purSearchInp" value="${r(n)}" placeholder="Search">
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
        `:m.length?m.map(b=>`
          <div class="ref-inv-card pur-row-card" data-id="${b.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(b.supplier_name||"Seller")}</div>
                <div class="text-xs muted" style="margin-top:3px">${r(b.number)}${b.supplier_invoice_number?` · Ref ${r(b.supplier_invoice_number)}`:""} · ${W(b.purchase_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${z(b.grand_total)}</div>
                <span class="${_e(b.status)}" style="margin-top:4px;display:inline-block">${r(b.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${z(b.paid_amount||0)}</span>
              <span>Due: ${z(Math.max(0,Number(b.grand_total)-Number(b.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>e.back(),document.getElementById("purSearchInp").oninput=b=>{n=b.target.value,c(s)},document.getElementById("purFilterBtn").onclick=()=>{$i({sortBy:l,dateRange:o,st:i,docTab:d},b=>{l=b.sortBy,o=b.dateRange,i=b.st,d=b.docTab,c(s)})};const y=()=>ki(e);document.getElementById("purAddBtn").onclick=y;const v=document.getElementById("purEmptyCreateBtn");v&&(v.onclick=y),document.querySelectorAll(".pur-row-card").forEach(b=>{b.onclick=()=>{const a=m.find(f=>String(f.id)===b.dataset.id);a&&Si(a,u,e)}})}u()}function Si(t,e,n){const i=Math.max(0,Number(t.grand_total)-Number(t.paid_amount||0));R({title:`Purchase ${t.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${r(t.supplier_name)}</div>
        <div class="text-xs muted">Date: ${W(t.purchase_date)} · Vendor Ref: ${r(t.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${z(t.grand_total)}</strong> · Due: <strong style="color:#dc2626">${z(i)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${i<=0?"disabled":""}>${i<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{q(),Ce("supplier",{party_id:t.supplier_id,document_id:t.id,amount:i||t.grand_total},e,n)},document.getElementById("purDetPrint").onclick=()=>{var l;const o={number:t.number,invoice_date:t.purchase_date,customer_name:t.supplier_name,taxable_total:t.taxable_total||t.grand_total,cgst_total:t.cgst_total||0,sgst_total:t.sgst_total||0,igst_total:t.igst_total||0,grand_total:t.grand_total,notes:t.notes,items:[{product_name:`Purchase Bill (${t.supplier_invoice_number||t.number})`,quantity:1,unit:"NOS",rate:t.taxable_total||t.grand_total,total:t.grand_total}]};ve(ce(o,(l=n.boot)==null?void 0:l.business,"Purchase Invoice"),t.number)},document.getElementById("purDetDel").onclick=async()=>{await Le({title:"Delete Purchase",message:`Archive ${t.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await C(`/api/purchases/${t.id}`,{method:"DELETE"}),q(),P("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),e())}}})}async function Ii(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${ae(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>e.back();const i=await C("/api/purchase-orders");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(o=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(o.supplier_name)}</div><div class="text-xs muted">${r(o.number)} · ${W(o.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${z(o.grand_total)}</div><span class="${_e(o.status)}">${r(o.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${o.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${o.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${o.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>e.back(),document.getElementById("poAddBtn").onclick=()=>Ei(n,e),t.querySelectorAll(".po-conv").forEach(o=>{o.onclick=async()=>{await C(`/api/purchase-orders/${o.dataset.id}/convert`,{method:"POST",body:"{}"}),P("Converted to Purchase & stock increased"),await e.reloadBoot(),n()}}),t.querySelectorAll(".po-del").forEach(o=>{o.onclick=async()=>{await C(`/api/purchase-orders/${o.dataset.id}`,{method:"DELETE"}),P("Moved to trash"),n()}})}n()}function Ei(t,e){var d,u,c;const n=((d=e.boot)==null?void 0:d.suppliers)||[],i=((u=e.boot)==null?void 0:u.products)||[],o={supplier_id:((c=n[0])==null?void 0:c.id)||"",order_date:Q(),items:i[0]?[{product_id:i[0].id,product_name:i[0].name,quantity:1,rate:Number(i[0].purchase_price||100),gst_rate:Number(i[0].gst_rate??18)}]:[]};function l(){R({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(s=>`<option value="${s.id}" ${String(s.id)===String(o.supplier_id)?"selected":""}>${r(s.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${o.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${o.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${o.items.map((s,m)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${r(s.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${m}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${m}" type="number" step="0.01" min="1" value="${s.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${m}" type="number" step="0.01" min="0" value="${s.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=s=>{o.supplier_id=s.target.value},document.getElementById("poDateInp").onchange=s=>{o.order_date=s.target.value},document.getElementById("poAddItemBtn").onclick=()=>ft({title:"Add PO Product",items:i,labelFn:s=>s.name,subFn:s=>`Buy: ${z(s.purchase_price||0)}`,onSelect:s=>{o.items.push({product_id:s.id,product_name:s.name,quantity:1,rate:Number(s.purchase_price||0),gst_rate:Number(s.gst_rate??18)}),l()}}),document.querySelectorAll(".po-rem").forEach(s=>{s.onclick=()=>{o.items.length>1&&(o.items.splice(Number(s.dataset.idx),1),l())}}),document.querySelectorAll(".po-qty").forEach(s=>{s.oninput=()=>{o.items[Number(s.dataset.idx)].quantity=Number(s.value||1)}}),document.querySelectorAll(".po-rate").forEach(s=>{s.oninput=()=>{o.items[Number(s.dataset.idx)].rate=Number(s.value||0)}}),document.getElementById("poForm").onsubmit=async s=>{s.preventDefault(),await C("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(o.supplier_id),order_date:o.order_date,items:o.items.map(m=>({product_id:Number(m.product_id),quantity:Number(m.quantity),rate:Number(m.rate),gst_rate:Number(m.gst_rate||18)}))})}),q(),P("Purchase Order saved"),t()}}})}l()}async function Ni(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${ae(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>e.back();const i=await C("/api/vendor-refund-vouchers");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(o=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(o.supplier_name||"-")}</div><div class="text-xs muted">${r(o.voucher_number)} · ${W(o.refund_date)} · ${r(o.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${z(o.amount)}</div><span class="${_e(o.status)}">${r(o.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${r(o.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${o.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>e.back(),t.querySelectorAll(".vr-del-btn").forEach(o=>{o.onclick=async()=>{await C(`/api/vendor-refund-vouchers/${o.dataset.id}`,{method:"DELETE"}),P("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var l;const o=((l=e.boot)==null?void 0:l.suppliers)||[];R({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${o.map(d=>`<option value="${d.id}">${r(d.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${Q()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async d=>{d.preventDefault();const u=Object.fromEntries(new FormData(d.target).entries()),c=o.find(s=>String(s.id)===String(u.supplier_id));await C("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...u,supplier_name:(c==null?void 0:c.name)||""})}),q(),P("Vendor refund saved"),n()}}})}}n()}async function Pi(t,e){let n="",i="all",o={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},l=[];async function d(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ae(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const[m,p]=await Promise.all([C("/api/expenses").catch(()=>[]),C("/api/expense-categories").catch(()=>[])]);l=(p||[]).map(y=>y.name),l.length||(l=["Office","Rent","Travel","Utilities","Salary","Freight","Marketing","Software","General"]),s(Array.isArray(m)?m:[])}function u(m){let p={...o};const y=document.createElement("div");y.className="ref-overlay-page";function v(a,f,g,B){const _=B===f;return`<button type="button" class="ef-pill" data-grp="${a}" data-val="${r(f)}" style="padding:8px 16px;border-radius:999px;font-size:14px;font-weight:${_?"600":"500"};background:${_?"#31398c":"#e2e8f0"};color:${_?"#fff":"#111827"}">${r(g)}</button>`}function b(){y.innerHTML=`
        <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
          <h2 style="margin:0;font-size:20px;font-weight:600">Filters</h2>
          <button type="button" id="efClearBtn" style="font-size:14px;font-weight:600;color:#31398c">Clear All</button>
        </div>
        <div class="ref-overlay-body" style="padding:68px 16px 88px;background:#fff">
          <div style="font-size:14px;color:#475569;margin-bottom:8px">Sort by</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
            ${v("sortBy","newest","Newest first",p.sortBy)}
            ${v("sortBy","oldest","Oldest first",p.sortBy)}
            ${v("sortBy","high","Amount: high to low",p.sortBy)}
            ${v("sortBy","low","Amount: low to high",p.sortBy)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Payment status</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${v("payStatus","Paid","Paid",p.payStatus)}
            ${v("payStatus","Unpaid","Unpaid",p.payStatus)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense type</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${v("expType","non_gst","Simple (Non-GST)",p.expType)}
            ${v("expType","gst","GST",p.expType)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Category</div>
          <select class="select" id="efCatSel" style="margin-bottom:18px;height:46px">
            <option value="All">All categories</option>
            ${l.map(a=>`<option value="${r(a)}" ${p.category===a?"selected":""}>${r(a)}</option>`).join("")}
          </select>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense date</div>
          <div class="row-2" style="margin-bottom:18px">
            <input class="input" type="date" id="efFrom" value="${r(p.from)}">
            <input class="input" type="date" id="efTo" value="${r(p.to)}">
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Amount</div>
          <div class="row-2">
            <input class="input" type="number" id="efMin" placeholder="Min" value="${r(p.minAmt)}">
            <input class="input" type="number" id="efMax" placeholder="Max" value="${r(p.maxAmt)}">
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="efApplyBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>
        </div>`,y.querySelectorAll(".ef-pill").forEach(a=>{a.onclick=()=>{const f=a.dataset.grp,g=a.dataset.val;f==="sortBy"?p.sortBy=g:p[f]=p[f]===g?"":g,b()}}),y.querySelector("#efCatSel").onchange=a=>{p.category=a.target.value},y.querySelector("#efFrom").onchange=a=>{p.from=a.target.value},y.querySelector("#efTo").onchange=a=>{p.to=a.target.value},y.querySelector("#efMin").oninput=a=>{p.minAmt=a.target.value},y.querySelector("#efMax").oninput=a=>{p.maxAmt=a.target.value},y.querySelector("#efClearBtn").onclick=()=>{o={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},y.remove(),s(m)},y.querySelector("#efApplyBtn").onclick=()=>{o=p,y.remove(),s(m)}}document.body.appendChild(y),b()}function c(m){const p=/\[GST\]/i.test(m.notes||"")||Number(m.gst_amount||0)>0;return`
      <div class="ref-inv-card exp-row-card" data-id="${m.id}">
        <div class="flex-between" style="align-items:flex-start">
          <div>
            <div class="fw-700" style="font-size:15px;color:#111827">${r(m.name||m.category||"Expense")}</div>
            <div class="text-xs muted" style="margin-top:3px">${r(m.category||"General")} · ${W(m.expense_date)}${m.vendor?` · ${r(m.vendor)}`:""}</div>
          </div>
          <div style="text-align:right">
            <div class="fw-700" style="font-size:15px;color:#ea580c">${z(m.amount)}</div>
            <span class="${_e(m.status||"Paid")}" style="margin-top:4px;display:inline-block">${r(m.status||"Paid")}</span>
          </div>
        </div>
        <div class="flex-between text-xs muted" style="margin-top:6px">
          <span>${p?"GST Expense":"Non-GST"} · ${r(m.payment_mode||"Cash")}</span>
          <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${m.id}">Delete</button>
        </div>
      </div>`}function s(m){let p=m.filter(f=>{const g=/\[GST\]/i.test(f.notes||"")||Number(f.gst_amount||0)>0;return!(o.category!=="All"&&f.category!==o.category||o.payStatus&&String(f.status||"Paid")!==o.payStatus||o.expType==="gst"&&!g||o.expType==="non_gst"&&g||o.from&&String(f.expense_date||"").slice(0,10)<o.from||o.to&&String(f.expense_date||"").slice(0,10)>o.to||o.minAmt!==""&&Number(f.amount||0)<Number(o.minAmt)||o.maxAmt!==""&&Number(f.amount||0)>Number(o.maxAmt)||n&&!((f.name||"")+" "+(f.category||"")+" "+(f.vendor||"")).toLowerCase().includes(n.toLowerCase()))});p=[...p].sort((f,g)=>o.sortBy==="oldest"?Number(f.id)-Number(g.id):o.sortBy==="high"?Number(g.amount||0)-Number(f.amount||0):o.sortBy==="low"?Number(f.amount||0)-Number(g.amount||0):Number(g.id)-Number(f.id));const y=!m.length&&!n&&o.category==="All"&&!o.payStatus&&!o.expType;let v="";if(y)v=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:86px 20px 24px;text-align:center">
          <div style="width:112px;height:112px;border-radius:50%;background:#1e6fb8;display:flex;align-items:center;justify-content:center;font-size:48px;color:#fff;box-shadow:0 8px 20px rgba(30,111,184,0.22)">👛</div>
          <div style="font-size:21px;font-weight:500;color:#475569;margin-top:18px">No expenses yet</div>
          <div style="font-size:13.5px;color:#64748b;margin-top:8px;max-width:270px;line-height:1.45">Record what your business spends and it will show up here.</div>
          <button type="button" class="btn btn-primary" id="expEmptyCreateBtn" style="margin-top:22px;padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
            <span>📝</span><span>Create Expense</span>
          </button>
        </div>`;else if(!p.length)v='<div class="section-card muted" style="text-align:center">No expenses match filter.</div>';else if(i==="category"||i==="vendor"){const f={};p.forEach(g=>{const B=i==="category"?g.category||"General":g.vendor||"Direct / No Seller";f[B]||(f[B]=[]),f[B].push(g)}),v=Object.entries(f).map(([g,B])=>`
        <div style="margin-top:10px">
          <div style="background:#eef2ff;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#31398c;display:flex;justify-content:space-between;margin-bottom:6px">
            <span>${r(g)}</span><span>${z(B.reduce((_,$)=>_+Number($.amount||0),0))}</span>
          </div>
          ${B.map(c).join("")}
        </div>`).join("")}else v=p.map(c).join("");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="expSearchInp" value="${r(n)}" placeholder="Search Expenses">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="expFilterBtn" title="Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          ${[["all","All Expenses"],["category","Category Wise"],["vendor","Vendor Wise"]].map(([f,g])=>`
            <button type="button" class="ref-chip ${i===f?"active":""}" data-etab="${f}">${g}</button>
          `).join("")}
        </div>

        ${v}
      </div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const b=()=>mn(null,l,m.length+1,d,e);document.getElementById("expAddBtn").onclick=b;const a=document.getElementById("expEmptyCreateBtn");a&&(a.onclick=b),document.getElementById("expSearchInp").oninput=f=>{n=f.target.value,s(m)},document.getElementById("expFilterBtn").onclick=()=>u(m),t.querySelectorAll("[data-etab]").forEach(f=>{f.onclick=()=>{i=f.dataset.etab,s(m)}}),t.querySelectorAll(".exp-row-card").forEach(f=>{f.onclick=g=>{if(g.target.closest(".exp-del-btn"))return;const B=p.find(_=>String(_.id)===f.dataset.id);B&&mn(B,l,m.length+1,d,e)}}),t.querySelectorAll(".exp-del-btn").forEach(f=>{f.onclick=async()=>{await C(`/api/expenses/${f.dataset.id}`,{method:"DELETE"}),P("Moved to Restore Deleted Docs"),d()}})}d()}function mn(t,e,n,i,o){var y;let l=t&&/\[GST\]/i.test(t.notes||"")?"gst":"non_gst",d=!0;const u=(()=>{try{return JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{return[]}})(),c={voucher_no:t?`EXP${t.id}`:`EXP${n||1}`,expense_date:(t==null?void 0:t.expense_date)||Q(),invoice_date:(t==null?void 0:t.expense_date)||Q(),invoice_no:"",category:(t==null?void 0:t.category)||"",vendor:(t==null?void 0:t.vendor)||"",amount:t?String(t.amount||""):"",mark_paid:((t==null?void 0:t.status)||"Paid")==="Paid",payment_mode:(t==null?void 0:t.payment_mode)||"Cash",account:((y=u[0])==null?void 0:y.name)||"",payment_date:Q(),items:[],add_charges:0,tds_tcs:0,discount:0,notes:((t==null?void 0:t.notes)||"").replace(/^\[GST\]\s*/i,""),attachment_url:""},s=document.createElement("div");s.className="ref-overlay-page";function m(){const v=c.items.reduce((b,a)=>b+Number(a.quantity||1)*Number(a.rate||0)*(1-Number(a.discount_rate||0)/100)*(1+Number(a.gst_rate||0)/100),0);return Math.max(0,v+Number(c.add_charges||0)-Number(c.tds_tcs||0)-Number(c.discount||0))}function p(){const v=[...new Set([...e||[],c.category].filter(Boolean))],b=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]],a=l==="gst"&&c.items.length?m():Number(c.amount||0);s.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ceBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${t?"Edit Expense":"Create Expense"}</h2>
        </div>
      </div>

      <div style="flex:1;overflow:auto;padding-top:56px;padding-bottom:84px;background:#f1f3f6">
        <div style="background:#f5c518;padding:6px 16px 12px;display:flex;align-items:center;gap:24px">
          ${[["non_gst","Non GST Expense"],["gst","GST Expense"]].map(([E,L])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;font-weight:500;color:#111827;cursor:pointer">
              <input type="radio" name="ceType" value="${E}" ${l===E?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${L}</span>
            </label>`).join("")}
        </div>

        <div class="ref-block">
          <button type="button" class="flex-between" id="ceMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:15px;font-weight:700;color:#31398c">${r(c.voucher_no)}</div>
              <div class="text-xs muted" style="margin-top:4px">📅 ${W(c.expense_date)}</div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>

          <div style="font-size:14px;font-weight:500;color:#475569;margin-top:6px">Category</div>
          <select class="select" id="ceCatSel" style="height:46px;border-radius:8px">
            <option value="">Select Category</option>
            ${v.map(E=>`<option value="${r(E)}" ${c.category===E?"selected":""}>${r(E)}</option>`).join("")}
          </select>

          ${l==="gst"?`
            <div class="row-2" style="margin-top:6px">
              <div class="field" style="margin:0"><label>Invoice Date</label><input class="input" type="date" id="ceInvDate" value="${r(c.invoice_date)}"></div>
              <div class="field" style="margin:0"><label>Invoice No.</label><input class="input" id="ceInvNo" value="${r(c.invoice_no)}" placeholder="Bill No."></div>
            </div>
          `:""}
        </div>

        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>👤</span><span>Seller Details</span></div>
            ${c.vendor?'<button type="button" class="btn-pill-indigo" id="ceSellerBtn">Change</button>':""}
          </div>
          ${c.vendor?`
            <div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:10px;background:#fffbeb;font-weight:600">${r(c.vendor)}</div>
          `:`
            <button type="button" class="btn-soft-yellow" id="ceSellerBtn" style="width:100%">+ Add Seller</button>
          `}
        </div>

        ${l==="gst"?`
          <div class="ref-block">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>📦</span><span>Items / Services ${c.items.length?`(${c.items.length})`:""}</span></div>
            ${c.items.map(E=>`
              <div class="flex-between" style="padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;font-size:13px">
                <span><strong>${r(E.name)}</strong> (${E.quantity} ${r(E.unit)})</span>
                <strong>${z(Number(E.quantity||1)*Number(E.rate||0)*(1+Number(E.gst_rate||0)/100))}</strong>
              </div>`).join("")}
            <button type="button" class="btn-soft-yellow" id="ceAddItemBtn" style="width:100%">+ Add Item</button>
          </div>
        `:""}

        <div class="ref-block">
          ${l==="non_gst"?`
            <div style="position:relative">
              <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700">₹</span>
              <input class="input" id="ceAmtInp" type="number" step="0.01" min="0" value="${r(c.amount)}" placeholder="Expense Amount" style="height:50px;padding-left:34px;border-radius:8px;font-size:15px">
            </div>
          `:""}

          <label style="display:flex;align-items:center;gap:10px;font-size:15.5px;font-weight:600;color:#111827;cursor:pointer">
            <input type="checkbox" id="cePaidChk" ${c.mark_paid?"checked":""} style="width:18px;height:18px;accent-color:#eab308">
            <span>Mark as Paid</span>
          </label>

          ${c.mark_paid?`
            <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
              ${b.map(([E,L])=>{const N=c.payment_mode===E;return`<button type="button" class="ce-mode-pill" data-mode="${E}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${N?"#31398c":"#cbd5e1"};background:${N?"#eef2ff":"#fff"};font-weight:${N?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0"><span>${L}</span><span>${E}</span></button>`}).join("")}
            </div>
            <select class="select" id="ceAccSel" style="height:48px;border-radius:8px">
              <option value="">Account</option>
              ${u.map(E=>`<option value="${r(E.name)}" ${c.account===E.name?"selected":""}>${r(E.name)}</option>`).join("")}
            </select>
            ${l==="gst"?`<div class="field" style="margin:0"><label>Payment Date</label><input class="input" type="date" id="cePayDate" value="${r(c.payment_date)}"></div>`:""}
          `:""}
        </div>

        ${l==="gst"?`
          <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
            <button type="button" class="btn-soft-yellow" id="ceAddChgBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.add_charges?`Charges: ${z(c.add_charges)}`:"+ Add Additional Charges"}</button>
            <button type="button" class="btn-soft-yellow" id="ceTdsBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.tds_tcs?`TDS/TCS: ${z(c.tds_tcs)}`:"+ Add TDS / TCS"}</button>
            <button type="button" class="btn-soft-yellow" id="ceDiscBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.discount?`Discount: ${z(c.discount)}`:"+ Add Expense Level Discount"}</button>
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
                ${c.attachment_url?`<img src="${r(qe(c.attachment_url))}" alt="Expense doc" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
              </button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ceSaveBtn" style="width:100%;min-height:48px;font-size:15.5px;font-weight:600;border-radius:10px">
          ${t?"Update Expense":`Save Expense${a>0?` (${z(a)})`:""}`}
        </button>
      </div>`,s.querySelector("#ceBackBtn").onclick=()=>s.remove(),s.querySelectorAll('input[name="ceType"]').forEach(E=>{E.onchange=()=>{E.checked&&(l=E.value,p())}}),s.querySelector("#ceCatSel").onchange=E=>{c.category=E.target.value},s.querySelector("#ceMetaBtn").onclick=()=>R({title:"Expense Voucher & Date",html:`<form id="ceMForm"><div class="row-2"><div class="field"><label>Voucher No</label><input class="input" name="v" value="${r(c.voucher_no)}"></div><div class="field"><label>Date</label><input class="input" type="date" name="d" value="${r(c.expense_date)}"></div></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("ceMForm").onsubmit=E=>{E.preventDefault(),c.voucher_no=E.target.v.value.trim()||c.voucher_no,c.expense_date=E.target.d.value||c.expense_date,q(),p()}}}),s.querySelector("#ceSellerBtn").onclick=()=>Qe(o,E=>{c.vendor=E.name,p()},{mode:"seller"});const f=s.querySelector("#ceAddItemBtn");f&&(f.onclick=()=>et(o,c.items,E=>{c.items=E,p()}));const g=s.querySelector("#ceAmtInp");g&&(g.oninput=E=>{c.amount=E.target.value}),s.querySelector("#cePaidChk").onchange=E=>{c.mark_paid=E.target.checked,p()},s.querySelectorAll(".ce-mode-pill").forEach(E=>{E.onclick=()=>{c.payment_mode=E.dataset.mode,p()}});const B=s.querySelector("#ceAccSel");B&&(B.onchange=E=>{c.account=E.target.value});const _=s.querySelector("#ceInvDate");_&&(_.onchange=E=>{c.invoice_date=E.target.value});const $=s.querySelector("#ceInvNo");$&&($.oninput=E=>{c.invoice_no=E.target.value});const T=s.querySelector("#cePayDate");T&&(T.onchange=E=>{c.payment_date=E.target.value});const A=(E,L)=>{const N=window.prompt(E,String(c[L]||0));N!==null&&(c[L]=Number(N||0),p())},I=s.querySelector("#ceAddChgBtn");I&&(I.onclick=()=>A("Additional Charges (₹)","add_charges"));const h=s.querySelector("#ceTdsBtn");h&&(h.onclick=()=>A("TDS / TCS Amount (₹)","tds_tcs"));const x=s.querySelector("#ceDiscBtn");x&&(x.onclick=()=>A("Expense Level Discount (₹)","discount")),s.querySelector("#ceOptToggle").onclick=()=>{d=!d,p()};const k=s.querySelector("#ceNotesBtn");k&&(k.onclick=()=>{const E=window.prompt("Notes / Remarks",c.notes);E!==null&&(c.notes=E,p())});const D=s.querySelector("#ceAttachBtn");D&&(D.onclick=async()=>{const E=await Oe();if(!E)return;const L=await C("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:E.dataBase64,folder:"expenses",filename:E.filename})});c.attachment_url=L.url,P("Expense document attached"),p()}),s.querySelector("#ceSaveBtn").onclick=async()=>{var O;const E=l==="gst"&&c.items.length?m():Number(((O=s.querySelector("#ceAmtInp"))==null?void 0:O.value)||c.amount||0);if(!(E>0))return P("Enter Expense Amount");const L=c.category||"General",N={name:(t==null?void 0:t.name)||`${L}${c.vendor?` - ${c.vendor}`:""}`,category:L,amount:Number(E.toFixed(2)),expense_date:c.expense_date,payment_mode:c.payment_mode,vendor:c.vendor,status:c.mark_paid?"Paid":"Unpaid",notes:`${l==="gst"?"[GST] ":""}${c.notes||""}`.trim()};t?await C(`/api/expenses/${t.id}`,{method:"PUT",body:JSON.stringify(N)}):await C("/api/expenses",{method:"POST",body:JSON.stringify(N)}),s.remove(),P(t?"Expense updated":"Expense saved"),i()}}document.body.appendChild(s),p()}const bn={stock_tax:"exclusive",stock_calc:"purchase",price_mode:"last",track_from:"invoice",wholesale_price:!0,scan_barcode:!1,secondary_units:!1,item_description:!0,mrp:!0,cess:!0,show_category:!0,module_type:"latest"};function zn(){try{return{...bn,...JSON.parse(localStorage.getItem("nb_inventory_settings")||"{}")}}catch{return{...bn}}}function Ci(t){let e=zn();const n=document.createElement("div");n.className="ref-overlay-page";function i(d,u,c,s=""){const m=e[d]===u;return`
      <label style="display:flex;align-items:flex-start;gap:12px;padding:8px 0;cursor:pointer">
        <input type="radio" name="is_${d}" value="${u}" ${m?"checked":""} style="width:18px;height:18px;margin-top:2px;accent-color:#111827;flex-shrink:0">
        <div>
          <div style="font-size:14.5px;color:#334155;font-weight:500">${c}</div>
          ${s?`<div style="font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.4">${s}</div>`:""}
        </div>
      </label>`}function o(d,u,c){return`
      <div style="padding:12px 0;border-bottom:1px solid #f1f5f9">
        <div class="flex-between" style="gap:12px">
          <div style="font-size:15px;font-weight:500;color:#1e293b">${u}</div>
          <label class="switch"><input type="checkbox" class="inv-set-chk" data-key="${d}" ${e[d]?"checked":""}><span class="slider"></span></label>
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
          ${i("stock_tax","exclusive","GST Exclusive")}
          ${i("stock_tax","inclusive","GST Inclusive")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Calculation of Stock Value</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px;line-height:1.4">Do you want the Calculation of Stock value based on Purchase price or Sale Price?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${i("stock_calc","purchase","On Purchase Price")}
          ${i("stock_calc","sale","On Sale Price")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sale/Purchase Price Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">Set the configuration that works for your business use-case.</div>
        ${i("price_mode","last","Pickup price from last sale/purchase","In this case it will directly pickup the price from the last sale or purchase transaction.")}
        ${i("price_mode","fixed","Show the Rate I entered in Product details (Fixed Price)","This is suited if you want to have a fixed price for majority of your customers and if prices of your products doesn't gets changes for months.")}
        ${i("price_mode","party","Maintain Party wise Price","In this case when you're making a Invoice or Purchase entry, It will show you the price as per the last transaction with that particular party.")}
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sales Inventory Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">How do you want to track the Inventory?</div>
        ${i("track_from","invoice","Track From Invoice","Reduce stock from Inventory when I'm making a Invoice.")}
        ${i("track_from","challan","Track From Delivery Challan","Reduce stock from Inventory when I'm making a delivery challan.")}
      </div>

      <div style="background:#e2e8f0;margin:0 -16px 8px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Fields</div>
      ${o("wholesale_price","Wholesale Price","Enable this if you want to provide a wholesale price for bulk quantities.")}
      ${o("scan_barcode","Scan Barcode","If you want to do the billing via barcode scanning, Enable this option.")}
      ${o("secondary_units","Secondary Units","Do you deal with multiple units for the same product in your business?")}
      ${o("item_description","Item Description","Do you want to show a small description in the document PDF? If yes, Enable this option.")}
      ${o("mrp","MRP","Enable this if you wish to show MRP and Selling price separately to the customers. This is best suited for ready made goods or services.")}
      ${o("cess","CESS","Do you charge CESS from your customers? If yes, Enable this option.")}
      ${o("show_category","Show Category","By using this feature you can categorize product.")}

      <div style="background:#e2e8f0;margin:12px -16px 12px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Settings</div>
      <div style="font-size:14.5px;font-weight:500;color:#1e293b;margin-bottom:8px">Select Inventory module type</div>
      ${i("module_type","old","Use old Inventory module")}
      ${i("module_type","latest","Use Latest Inventory module")}
    </div>
    <div class="ref-sticky-footer">
      <button type="button" class="btn btn-primary" id="invSetFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
    </div>`,document.body.appendChild(n),n.querySelector("#invSetBackBtn").onclick=()=>n.remove();const l=()=>{["stock_tax","stock_calc","price_mode","track_from","module_type"].forEach(d=>{const u=n.querySelector(`input[name="is_${d}"]:checked`);u&&(e[d]=u.value)}),n.querySelectorAll(".inv-set-chk").forEach(d=>{e[d.dataset.key]=d.checked}),localStorage.setItem("nb_inventory_settings",JSON.stringify(e)),P("Inventory Settings saved"),n.remove(),t&&t()};n.querySelector("#invSetTopSaveBtn").onclick=l,n.querySelector("#invSetFootSaveBtn").onclick=l}function fn(t,e,n){let i="basic",o=e!=null&&e.hsn_sac&&String(e.hsn_sac).startsWith("99")?"Service":"Product";const l={name:(e==null?void 0:e.name)||"",description:(e==null?void 0:e.description)||"",hsn_sac:(e==null?void 0:e.hsn_sac)||"",sale_price:(e==null?void 0:e.sale_price)??"",primary_unit:(e==null?void 0:e.primary_unit)||"PCS",discount_rate:(e==null?void 0:e.discount_rate)??0,discount_type:"Percent",tax_inclusive:!1,gst_rate:(e==null?void 0:e.gst_rate)??18,cess_rate:(e==null?void 0:e.cess_rate)??0,purchase_price:(e==null?void 0:e.purchase_price)??0,purchase_tax_mode:"Exclusive GST",wholesale_price:(e==null?void 0:e.wholesale_price)??0,min_wholesale_qty:(e==null?void 0:e.min_wholesale_qty)??0,maintain_stock:Number((e==null?void 0:e.current_stock)||0)>0,opening_stock:(e==null?void 0:e.current_stock)??0,category:(e==null?void 0:e.category)||"",secondary_unit:!1,image_url:(e==null?void 0:e.image_url)||""},d=document.createElement("div");d.className="ref-overlay-page";function u(){const s=Number(l.sale_price||0),m=Number(l.discount_rate||0),p=l.discount_type==="Percent"?s*m/100:m,y=Math.max(0,s-p),v=Number(l.gst_rate||0),b=Number(l.cess_rate||0),a=l.tax_inclusive&&v>0?y/(1+v/100):y,f=a*(1+(v+b)/100);return{sp:s,taxable:a,total:f}}function c(){const s=u();if(d.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ipBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${e?"Edit Product":"Add Product"}</h2>
        </div>
        <button type="button" id="ipTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827">Save</button>
      </div>

      <div style="padding-top:56px;padding-bottom:76px;flex:1;overflow:auto;background:#fff">
        <div style="display:flex;align-items:center;justify-content:center;gap:32px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
          ${["Product","Service"].map(p=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;cursor:pointer">
              <input type="radio" name="ipKind" value="${p}" ${o===p?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${p}</span>
            </label>`).join("")}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
          <button type="button" class="ip-tab-btn" data-tab="basic" style="padding:12px;font-size:14px;font-weight:${i==="basic"?"700":"500"};background:${i==="basic"?"#fef9e7":"#f8fafc"};border-bottom:${i==="basic"?"2.5px solid #eab308":"none"};color:${i==="basic"?"#111827":"#64748b"}">Basic Details</button>
          <button type="button" class="ip-tab-btn" data-tab="optional" style="padding:12px;font-size:14px;font-weight:${i==="optional"?"700":"500"};background:${i==="optional"?"#fef9e7":"#f8fafc"};border-bottom:${i==="optional"?"2.5px solid #eab308":"none"};color:${i==="optional"?"#111827":"#64748b"}">Optional Details</button>
        </div>

        ${i==="basic"?`
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Name</div>
            <input id="ipName" value="${r(l.name)}" placeholder="Enter product / service name" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Description</div>
            <input id="ipDesc" value="${r(l.description)}" placeholder="Optional description" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;justify-content:space-between">
            <div style="flex:1">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">${o==="Service"?"SAC":"HSN"}</div>
              <input id="ipHsn" value="${r(l.hsn_sac)}" placeholder="${o==="Service"?"SAC code":"HSN code"}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <span style="font-size:18px;color:#94a3b8">🔍</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Sale Price</div>
              <input id="ipSale" type="number" step="0.01" value="${r(l.sale_price)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Unit</div>
              <select id="ipUnit" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0;background:transparent">
                ${wt.map(p=>`<option ${p===l.primary_unit?"selected":""}>${p}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total</span><span>${z(s.sp)}</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Discount</div>
              <input id="ipDisc" type="number" step="0.01" value="${r(l.discount_rate)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipDiscType" style="width:100%;border:0;outline:none;font-size:15px;padding:14px 0 4px;background:transparent">
                <option value="Percent" ${l.discount_type==="Percent"?"selected":""}>Percent</option>
                <option value="Amount" ${l.discount_type==="Amount"?"selected":""}>Amount</option>
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:center;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Taxable amount</span><span>${z(s.taxable)}</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
            <span style="font-size:14px;color:${l.tax_inclusive?"#31398c":"#64748b"};font-weight:${l.tax_inclusive?"700":"400"}">Tax Inclusive</span>
            <label class="switch"><input type="checkbox" id="ipTaxInc" ${l.tax_inclusive?"":"checked"}><span class="slider"></span></label>
            <span style="font-size:14px;color:${l.tax_inclusive?"#64748b":"#31398c"};font-weight:${l.tax_inclusive?"400":"700"}">Tax Exclusive</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;padding:12px 16px;align-items:center">
            <div style="font-size:14.5px;font-weight:600;color:#111827">GST (%)</div>
            <select id="ipGst" style="width:100%;border:0;outline:none;font-size:14.5px;background:transparent">
              ${tt.map(p=>`<option value="${p}" ${Number(l.gst_rate)===p?"selected":""}>${p===0?"Not Applicable / 0%":`${p}%`}</option>`).join("")}
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569">CESS (%)</div>
              <input id="ipCess" type="number" step="0.01" value="${r(l.cess_rate)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:16px;font-size:14px;color:#334155">Percent Wise</div>
          </div>
          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total Amount</span><span>${z(s.total)}</span>
          </div>
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Purchase Price</div>
              <input id="ipPurch" type="number" step="0.01" value="${r(l.purchase_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipPurchMode" style="width:100%;border:0;outline:none;font-size:14.5px;padding:14px 0 4px;background:transparent">
                <option ${l.purchase_tax_mode==="Exclusive GST"?"selected":""}>Exclusive GST</option>
                <option ${l.purchase_tax_mode==="Inclusive GST"?"selected":""}>Inclusive GST</option>
              </select>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Wholesale Price</div>
              <input id="ipWhole" type="number" step="0.01" value="${r(l.wholesale_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Min. Wholesale Qty.</div>
              <input id="ipMinWhole" type="number" step="0.01" value="${r(l.min_wholesale_qty)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Maintain Stock</strong>
            <label class="switch"><input type="checkbox" id="ipMaintStk" ${l.maintain_stock?"checked":""}><span class="slider"></span></label>
          </div>
          ${l.maintain_stock?`
            <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Opening / Current Stock</div>
              <input id="ipOpenStk" type="number" step="0.01" value="${r(l.opening_stock)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          `:""}
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Category</div>
            <input id="ipCat" value="${r(l.category)}" placeholder="e.g. Electronics, General" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Use Secondary Unit?</strong>
            <label class="switch"><input type="checkbox" id="ipSecUnit" ${l.secondary_unit?"checked":""}><span class="slider"></span></label>
          </div>
          <div style="padding:16px">
            <div style="font-size:15px;color:#475569;margin-bottom:12px">Product Photo</div>
            <button type="button" id="ipPhotoBtn" style="width:96px;height:96px;border-radius:14px;border:1px solid #cbd5e1;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;color:#475569;overflow:hidden">
              ${l.image_url?`<img src="${r(l.image_url)}" alt="Product" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:22px">🖼</span><span>Add Photo</span>'}
            </button>
          </div>
        `}
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ipFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
      </div>`,d.querySelector("#ipBackBtn").onclick=()=>d.remove(),d.querySelectorAll('input[name="ipKind"]').forEach(p=>{p.onchange=()=>{p.checked&&(o=p.value,c())}}),d.querySelectorAll(".ip-tab-btn").forEach(p=>{p.onclick=()=>{i=p.dataset.tab,c()}}),i==="basic")d.querySelector("#ipName").oninput=p=>{l.name=p.target.value},d.querySelector("#ipDesc").oninput=p=>{l.description=p.target.value},d.querySelector("#ipHsn").oninput=p=>{l.hsn_sac=p.target.value},d.querySelector("#ipSale").oninput=p=>{l.sale_price=p.target.value},d.querySelector("#ipSale").onblur=()=>c(),d.querySelector("#ipUnit").onchange=p=>{l.primary_unit=p.target.value},d.querySelector("#ipDisc").oninput=p=>{l.discount_rate=p.target.value},d.querySelector("#ipDisc").onblur=()=>c(),d.querySelector("#ipDiscType").onchange=p=>{l.discount_type=p.target.value,c()},d.querySelector("#ipTaxInc").onchange=p=>{l.tax_inclusive=!p.target.checked,c()},d.querySelector("#ipGst").onchange=p=>{l.gst_rate=p.target.value,c()},d.querySelector("#ipCess").oninput=p=>{l.cess_rate=p.target.value},d.querySelector("#ipCess").onblur=()=>c();else{d.querySelector("#ipPurch").oninput=y=>{l.purchase_price=y.target.value},d.querySelector("#ipPurchMode").onchange=y=>{l.purchase_tax_mode=y.target.value},d.querySelector("#ipWhole").oninput=y=>{l.wholesale_price=y.target.value},d.querySelector("#ipMinWhole").oninput=y=>{l.min_wholesale_qty=y.target.value},d.querySelector("#ipMaintStk").onchange=y=>{l.maintain_stock=y.target.checked,c()};const p=d.querySelector("#ipOpenStk");p&&(p.oninput=y=>{l.opening_stock=y.target.value}),d.querySelector("#ipCat").oninput=y=>{l.category=y.target.value},d.querySelector("#ipSecUnit").onchange=y=>{l.secondary_unit=y.target.checked},d.querySelector("#ipPhotoBtn").onclick=async()=>{const y=await Oe();if(!y)return;const v=await C("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:y.dataBase64,folder:"products",filename:y.filename})});l.image_url=v.url,P("Product photo uploaded"),c()}}const m=async()=>{if(!String(l.name||"").trim())return P("Enter Item Name");const p={name:l.name.trim(),description:l.description,hsn_sac:l.hsn_sac,sale_price:Number(l.sale_price||0),purchase_price:Number(l.purchase_price||0),primary_unit:l.primary_unit||"PCS",gst_rate:Number(l.gst_rate||0),opening_stock:l.maintain_stock?Number(l.opening_stock||0):0,category:l.category||""};e?(await C(`/api/products/${e.id}`,{method:"PUT",body:JSON.stringify(p)}),P("Product updated")):(await C("/api/products",{method:"POST",body:JSON.stringify(p)}),P("Product added")),await t.reloadBoot(),d.remove(),n&&n()};d.querySelector("#ipTopSaveBtn").onclick=m,d.querySelector("#ipFootSaveBtn").onclick=m}document.body.appendChild(d),c()}async function Ai(t,e){let n="",i="all",o="az",l="all";async function d(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body">${ae(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>e.back();const p=await C("/api/products").catch(()=>{var y;return((y=e.boot)==null?void 0:y.products)||[]});m(Array.isArray(p)?p:[])}function u(p){let y=o,v=l;R({title:"",html:`
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <strong style="font-size:18px;color:#1e293b">Sort &amp; Filters</strong>
          <button type="button" id="isfClearBtn" style="font-size:14px;color:#dc2626;font-weight:500">Clear all</button>
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:8px">Sort Items by</div>
        <div style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
          ${[["az","Item name - A to Z"],["za","Item name - Z to A"],["qty_asc","Quantity - Low to High"],["qty_desc","Quantity - High to Low"]].map(([b,a])=>`
            <label style="display:flex;align-items:center;gap:12px;font-size:15px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfSort" value="${b}" ${y===b?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${a}</span>
            </label>`).join("")}
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:10px">Filter Items by</div>
        <div style="display:flex;align-items:center;gap:18px;margin-bottom:18px">
          ${[["all","All"],["in","In Stock"],["out","Out of Stock"]].map(([b,a])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfStock" value="${b}" ${v===b?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${a}</span>
            </label>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" id="isfApplyBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>`,onOpen:()=>{document.querySelectorAll('input[name="isfSort"]').forEach(b=>{b.onchange=()=>{b.checked&&(y=b.value)}}),document.querySelectorAll('input[name="isfStock"]').forEach(b=>{b.onchange=()=>{b.checked&&(v=b.value)}}),document.getElementById("isfClearBtn").onclick=()=>{o="az",l="all",q(),m(p)},document.getElementById("isfApplyBtn").onclick=()=>{o=y,l=v,q(),m(p)}}})}function c(p,y){const v=Math.max(0,Number(p.current_stock||0)),b=y.stock_calc==="sale"?Number(p.sale_price||0):Number(p.purchase_price||0),a=y.stock_tax==="inclusive"?1+Number(p.gst_rate||0)/100:1;return v*b*a}function s(p,y){const v=Number(p.current_stock||0),b=c(p,y);return`
      <div style="padding:14px 4px;border-bottom:1px solid #e2e8f0">
        <div class="flex-between" style="margin-bottom:10px">
          <div style="font-size:16px;font-weight:500;color:#1e293b">${r(p.name)}</div>
          <button type="button" class="invt-more-btn" data-id="${p.id}" style="background:#f1f5f9;border-radius:8px;padding:4px 10px;font-size:16px;color:#334155">•••</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px">
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Qty</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${v.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Value</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${b===0?"0":b.toFixed(1)}</div>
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
      </div>`}function m(p){const y=zn();let v=p.filter(a=>{const f=Number(a.current_stock||0);return!(l==="in"&&f<=0||l==="out"&&f>0||n&&!String((a.name||"")+(a.sku||"")+(a.hsn_sac||"")+(a.category||"")).toLowerCase().includes(n.toLowerCase()))});v=[...v].sort((a,f)=>o==="za"?String(f.name||"").localeCompare(String(a.name||"")):o==="qty_asc"?Number(a.current_stock||0)-Number(f.current_stock||0):o==="qty_desc"?Number(f.current_stock||0)-Number(a.current_stock||0):String(a.name||"").localeCompare(String(f.name||"")));let b="";if(!v.length)b='<div class="section-card muted" style="text-align:center;margin-top:16px">No products found. Tap <strong>+</strong> to add an item.</div>';else if(i==="category"){const a={};v.forEach(f=>{const g=(f.category||"").trim()||"Uncategorized";a[g]||(a[g]=[]),a[g].push(f)}),b=Object.entries(a).map(([f,g])=>`
        <div style="margin-top:12px">
          <div style="background:#f1f5f9;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;display:flex;justify-content:space-between">
            <span>${r(f)}</span><span>${g.length}</span>
          </div>
          ${g.map(B=>s(B,y)).join("")}
        </div>`).join("")}else b=v.map(a=>s(a,y)).join("");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding-bottom:96px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px">
            <span>🔍</span>
            <input id="invtSearch" value="${r(n)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invtFilterBtn" title="Sort & Filters" style="font-size:20px;color:#334155">⏷</button>
        </div>

        <div style="display:flex;justify-content:center;margin:12px 0 6px">
          <div style="display:inline-grid;grid-template-columns:1fr 1fr;border:1px solid #334155;border-radius:4px;overflow:hidden">
            <button type="button" class="invt-seg-btn" data-vtab="all" style="padding:7px 20px;font-size:13px;font-weight:500;background:${i==="all"?"#262626":"#fff"};color:${i==="all"?"#fff":"#334155"}">All Items</button>
            <button type="button" class="invt-seg-btn" data-vtab="category" style="padding:7px 20px;font-size:13px;font-weight:500;background:${i==="category"?"#262626":"#fff"};color:${i==="category"?"#fff":"#334155"}">Category Wise</button>
          </div>
        </div>

        ${b}
      </div>
      <button type="button" id="invtFabBtn" style="position:fixed;right:20px;bottom:76px;width:54px;height:54px;border-radius:50%;background:#f5d04c;color:#111827;font-size:28px;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;z-index:20" aria-label="Add Product">+</button>`,document.getElementById("invtBackBtn").onclick=()=>e.back(),document.getElementById("invtGearBtn").onclick=()=>Ci(()=>m(p)),document.getElementById("invtFilterBtn").onclick=()=>u(p),document.getElementById("invtSearch").oninput=a=>{n=a.target.value,m(p)},t.querySelectorAll(".invt-seg-btn").forEach(a=>{a.onclick=()=>{i=a.dataset.vtab,m(p)}}),document.getElementById("invtFabBtn").onclick=()=>fn(e,null,d),t.querySelectorAll(".invt-more-btn").forEach(a=>{a.onclick=()=>{const f=p.find(g=>String(g.id)===a.dataset.id);f&&R({title:f.name,html:`
            <div style="display:flex;flex-direction:column;gap:8px">
              <button type="button" class="btn btn-outline" id="pmEditBtn">Edit Product</button>
              <button type="button" class="btn btn-outline" id="pmAdjBtn">Adjust Stock</button>
              <button type="button" class="btn btn-danger" id="pmDelBtn">Delete Product</button>
            </div>`,onOpen:()=>{document.getElementById("pmEditBtn").onclick=()=>{q(),fn(e,f,d)},document.getElementById("pmAdjBtn").onclick=()=>{q(),R({title:`Adjust Stock — ${f.name}`,html:`<form id="adjForm">
                  <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
                  <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
                  <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
                </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async g=>{g.preventDefault();const B=Object.fromEntries(new FormData(g.target).entries());await C("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(f.id),quantity_change:Number(B.qty),notes:B.reason})}),q(),P("Stock updated"),await e.reloadBoot(),d()}}})},document.getElementById("pmDelBtn").onclick=async()=>{await Le({title:"Delete Product",message:`Delete ${f.name}?`,confirmLabel:"Delete",danger:!0})&&(await C(`/api/products/${f.id}`,{method:"DELETE"}),q(),P("Product deleted"),await e.reloadBoot(),d())}}})}})}d()}function dt(t){let e=[];try{e=JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{e=[]}if(!Array.isArray(e)||!e.length){e=[{id:"cash_default",name:"Cash",type:"CASH",group:"cash_bank",balance:0}];try{JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]").forEach((i,o)=>{e.push({id:`bank_${o}_${i.account_no||o}`,name:i.bank_name||"Bank Account",type:i.account_no?`A/C ••••${String(i.account_no).slice(-4)}`:"BANK",group:"cash_bank",balance:0})})}catch{}t!=null&&t.bank_details&&e.length===1&&e.push({id:"bank_biz",name:String(t.bank_details).split(`
`)[0].slice(0,28)||"Bank Account",type:"BANK",group:"cash_bank",balance:0}),localStorage.setItem("nb_ledger_accounts",JSON.stringify(e))}return e}function yn(t){localStorage.setItem("nb_ledger_accounts",JSON.stringify(t))}async function Ti(t,e){let n="parties",i="debtors",o="cash_bank",l="",d=[],u=[],c=Number(localStorage.getItem("nb_ledger_vseq")||"1");async function s(){const[g,B]=await Promise.all([C("/api/invoices").catch(()=>[]),C("/api/purchases").catch(()=>[])]);d=Array.isArray(g)?g:[],u=Array.isArray(B)?B:[]}function m(){var $,T;const g=((($=e.boot)==null?void 0:$.customers)||[]).map(A=>{const I=d.filter(h=>String(h.customer_id)===String(A.id)&&h.status!=="Cancelled").reduce((h,x)=>h+Math.max(0,Number(x.grand_total||0)-Number(x.paid_amount||0)),0);return{id:A.id,partyType:"customer",name:A.name,roleLabel:"Receivable",balance:I}}),B=(((T=e.boot)==null?void 0:T.suppliers)||[]).map(A=>{const I=u.filter(h=>String(h.supplier_id)===String(A.id)&&h.status!=="Cancelled").reduce((h,x)=>h+Math.max(0,Number(x.grand_total||0)-Number(x.paid_amount||0)),0);return{id:A.id,partyType:"supplier",name:A.name,roleLabel:"Payable",balance:I}});return(i==="debtors"?g:i==="creditors"?B:[...g,...B]).filter(A=>!l||String(A.name||"").toLowerCase().includes(l.toLowerCase()))}function p(g){const B=document.createElement("div");B.className="ref-overlay-page",B.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="pldBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">${r(g.name)}</h2>
        </div>
        <button type="button" id="pldPrintBtn" class="btn btn-sm btn-dark">Print</button>
      </div>
      <div id="pldBody" class="ref-overlay-body" style="padding:68px 14px 24px">${ae(2)}</div>`,document.body.appendChild(B),B.querySelector("#pldBackBtn").onclick=()=>B.remove(),C(`/api/ledger?party_type=${g.partyType}&party_id=${g.id}`).catch(()=>({entries:[]})).then(_=>{const $=_.entries||_.rows||(Array.isArray(_)?_:[]),T=$.reduce((x,k)=>x+Number(k.debit_amount??k.debit??0),0),A=$.reduce((x,k)=>x+Number(k.credit_amount??k.credit??0),0),I=_.closing_balance??g.balance??0,h=B.querySelector("#pldBody");h.innerHTML=`
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px;margin-bottom:12px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>${g.roleLabel}</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong>${z(T)}</strong>
            <strong>${z(A)}</strong>
            <strong style="color:#f5c518">${z(I)}</strong>
          </div>
        </section>
        ${$.length?$.map(x=>{const k=Number(x.debit_amount??x.debit??0),D=Number(x.credit_amount??x.credit??0);return`
            <div class="doc-card" style="margin-bottom:8px">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(x.transaction_type||x.particulars||"Entry")}</div><div class="text-xs muted">${W(x.entry_date||x.date)} ${x.voucher_no?`· ${r(x.voucher_no)}`:""}</div></div>
                <div style="text-align:right">
                  ${k?`<div class="text-xs" style="color:#16a34a">Dr ${z(k)}</div>`:""}
                  ${D?`<div class="text-xs" style="color:#dc2626">Cr ${z(D)}</div>`:""}
                  ${x.balance!==void 0?`<div class="fw-700 text-xs">Bal ${z(x.balance)}</div>`:""}
                </div>
              </div>
            </div>`}).join(""):`<div class="section-card muted" style="text-align:center">No ledger entries yet for ${r(g.name)}.</div>`}`,B.querySelector("#pldPrintBtn").onclick=()=>{var k;const x={number:`LEDGER-${g.id}`,invoice_date:Q(),customer_name:g.name,taxable_total:I,grand_total:I,items:$.length?$.map(D=>({product_name:`${W(D.entry_date||D.date)} · ${D.transaction_type||D.particulars||"Entry"}`,quantity:1,unit:"-",rate:Number(D.debit_amount??D.debit??0)||Number(D.credit_amount??D.credit??0),total:Number(D.balance??0)})):[{product_name:`${g.roleLabel} Balance`,quantity:1,unit:"-",rate:I,total:I}]};ve(ce(x,(k=e.boot)==null?void 0:k.business,"Party Ledger Statement"),`Ledger-${g.name}`)}})}function y(g){var h;const B=dt((h=e.boot)==null?void 0:h.business),_=g==="add"?"Add Money":g==="withdraw"?"Withdraw Money":"Contra Entry (Bank/Cash Transfer)",$=g==="add"?"Add Money":g==="withdraw"?"Withdraw Money":"Transfer",T=g==="add"?"₹↙":g==="withdraw"?"₹↗":"⇄",A=String(c),I=document.createElement("div");I.className="ref-overlay-page",I.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" id="atCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:18px;font-weight:500">${_}</h2>
        </div>
      </div>
      <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#f1f3f6">
        <div style="background:#fff;border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;margin-bottom:12px">
          <div><div style="font-size:12px;color:#64748b">Voucher Number</div><div style="font-size:15px;font-weight:600;margin-top:4px">${A}</div></div>
          <div style="text-align:right"><div style="font-size:12px;color:#64748b">Date</div><div style="font-size:15px;font-weight:600;margin-top:4px">📅 ${W(Q())}</div></div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:14px;margin-bottom:12px">
          <div class="ref-outline-field">
            <label>${g==="add"?"Add Money In":g==="withdraw"?"Withdraw Money From":"Transfer Money from"}</label>
            <select id="atAccFrom"><option value="">Select Account</option>${B.map(x=>`<option value="${x.id}">${r(x.name)} (${z(x.balance)})</option>`).join("")}</select>
          </div>
          ${g==="contra"?`
            <div class="ref-outline-field">
              <label>Transfer Money to</label>
              <select id="atAccTo"><option value="">Select Account</option>${B.map(x=>`<option value="${x.id}">${r(x.name)} (${z(x.balance)})</option>`).join("")}</select>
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
          <span>${T}</span><span>${$}</span>
        </button>
      </div>`,document.body.appendChild(I),I.querySelector("#atCloseBtn").onclick=()=>I.remove(),I.querySelector("#atSaveBtn").onclick=()=>{var N;const x=I.querySelector("#atAccFrom").value,k=g==="contra"?I.querySelector("#atAccTo").value:"",D=Number(I.querySelector("#atAmt").value||0);if(!x)return P("Select an account");if(g==="contra"&&(!k||k===x))return P("Select a different destination account");if(!(D>0))return P("Enter valid amount");const E=dt((N=e.boot)==null?void 0:N.business),L=E.find(O=>O.id===x);if(L){if(g==="add")L.balance=Number(L.balance||0)+D;else if(g==="withdraw")L.balance=Number(L.balance||0)-D;else{const O=E.find(w=>w.id===k);if(!O)return;L.balance=Number(L.balance||0)-D,O.balance=Number(O.balance||0)+D}yn(E),c+=1,localStorage.setItem("nb_ledger_vseq",String(c)),I.remove(),P(`${$} recorded`),f()}}}function v(){R({title:"",html:`
        <div style="text-align:center;font-size:15px;color:#475569;margin-bottom:14px">Select the Account Type you want to add</div>
        <button type="button" id="addBankAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;margin-bottom:10px">
          <span>🏛</span><span>Add Bank Account</span>
        </button>
        <button type="button" id="addCashAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500">
          <span>💵</span><span>Add Cash Account</span>
        </button>`,onOpen:()=>{const g=B=>{R({title:B==="bank"?"Add Bank Account":"Add Cash Account",html:`<form id="newAccForm">
              <div class="field"><label>${B==="bank"?"Bank Name":"Cash Account Name"}</label><input class="input" name="name" required placeholder="${B==="bank"?"e.g. HDFC Bank":"e.g. Petty Cash"}"></div>
              ${B==="bank"?'<div class="field"><label>Account Number</label><input class="input" name="acc_no" placeholder="Optional"></div>':""}
              <div class="field"><label>Opening Balance (₹)</label><input class="input" name="balance" type="number" step="0.01" value="0"></div>
              <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
            </form>`,onOpen:()=>{document.getElementById("newAccForm").onsubmit=_=>{var A;_.preventDefault();const $=Object.fromEntries(new FormData(_.target).entries()),T=dt((A=e.boot)==null?void 0:A.business);T.push({id:`${B}_${Date.now()}`,name:$.name.trim(),type:B==="bank"?$.acc_no?`A/C ••••${$.acc_no.slice(-4)}`:"BANK":"CASH",group:o,balance:Number($.balance||0)}),yn(T),q(),P("Account added"),f()}}})};document.getElementById("addBankAccOptBtn").onclick=()=>{q(),g("bank")},document.getElementById("addCashAccOptBtn").onclick=()=>{q(),g("cash")}}})}function b(g,B,_=""){var A;const $=m().filter(I=>B||I.balance!==0);if(g==="csv"){const I=["Party Name,Type,Balance",...$.map(k=>`"${String(k.name).replace(/"/g,'""')}",${k.roleLabel},${k.balance.toFixed(2)}`)].join(`
`),h=new Blob([I],{type:"text/csv;charset=utf-8;"}),x=document.createElement("a");x.href=URL.createObjectURL(h),x.download=`nestbooks_ledger_${Q()}.csv`,x.click(),P(_?`CSV ready for ${_}`:"Ledger CSV downloaded");return}const T={number:`LEDGER-${Q()}`,invoice_date:Q(),customer_name:_?`Ledger Report (${_})`:"Party Ledger Summary",taxable_total:$.reduce((I,h)=>I+h.balance,0),grand_total:$.reduce((I,h)=>I+h.balance,0),items:$.length?$.map(I=>({product_name:`${I.name} (${I.roleLabel})`,quantity:1,unit:"-",rate:I.balance,total:I.balance})):[{product_name:"No parties",quantity:1,unit:"-",rate:0,total:0}]};ve(ce(T,(A=e.boot)==null?void 0:A.business,"Ledger Summary"),`Ledger_${Q()}`)}function a(g){let B="pdf";R({title:"",html:`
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
        <button type="button" class="btn btn-primary" id="ldGoBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">${g==="send"?"Send":"Download"}</button>`,onOpen:()=>{document.getElementById("ldShCloseBtn").onclick=()=>q(),document.querySelectorAll(".ld-fmt-card").forEach(_=>{_.onclick=()=>{B=_.dataset.fmt,document.querySelectorAll(".ld-fmt-card").forEach($=>{const T=$.dataset.fmt===B;$.style.border=T?"1.5px solid #31398c":"1px solid #e2e8f0";const A=$.querySelector(".ld-fmt-dot");A.style.borderColor=T?"#31398c":"#94a3b8",A.innerHTML=T?'<span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span>':""})}}),document.getElementById("ldGoBtn").onclick=()=>{var T,A;const _=((A=(T=document.getElementById("ldRecEmail"))==null?void 0:T.value)==null?void 0:A.trim())||"",$=document.getElementById("ldZeroChk")?document.getElementById("ldZeroChk").checked:!0;q(),b(B,$,_)}}})}function f(){var h;const g=m(),B=dt((h=e.boot)==null?void 0:h.business).filter(x=>x.group===o&&(!l||String(x.name).toLowerCase().includes(l.toLowerCase())));t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div>
        <button type="button" id="ledMenuBtn" style="font-size:22px;color:#111827;padding:4px 8px" aria-label="Ledger options">⋮</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding:12px 0 96px">
        <div style="padding:0 16px 12px">
          <div class="ref-search-box" style="width:100%">
            <span>🔍</span>
            <input id="ledSearchInp" value="${r(l)}" placeholder="Search">
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 16px 12px">
          <button type="button" class="led-main-tab" data-mtab="parties" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${n==="parties"?"#31398c":"#e2e8f0"};color:${n==="parties"?"#fff":"#111827"}">Parties</button>
          <button type="button" class="led-main-tab" data-mtab="account" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${n==="account"?"#31398c":"#e2e8f0"};color:${n==="account"?"#fff":"#111827"}">Account</button>
        </div>

        ${n==="parties"?`
          <div style="display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["debtors","Debtors"],["creditors","Creditors"],["both","Both"]].map(([x,k])=>`
              <button type="button" class="led-psub-btn" data-psub="${x}" style="padding:12px 6px;font-size:14.5px;font-weight:${i===x?"700":"500"};color:${i===x?"#111827":"#64748b"};border-bottom:${i===x?"3px solid #eab308":"3px solid transparent"}">${k}</button>
            `).join("")}
          </div>
          ${g.length?g.map(x=>`
            <button type="button" class="led-party-row" data-id="${x.id}" data-ptype="${x.partyType}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff;text-align:left">
              <div style="font-size:15px;font-weight:500;color:#111827">${r(x.name)}</div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">${x.roleLabel}</div>
                <div style="font-size:14.5px;font-weight:600;color:${x.roleLabel==="Receivable"?"#22c55e":"#dc2626"};margin-top:2px">${z(x.balance)}</div>
              </div>
            </button>
          `).join(""):`
            <div style="padding:120px 16px;text-align:center;color:#475569;font-size:15px">
              ${i==="creditors"?"No Creditors created":i==="debtors"?"No Debtors created":"No Parties created"}
            </div>
          `}
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["cash_bank","Cash And Bank"],["other","Other Accounts"]].map(([x,k])=>`
              <button type="button" class="led-asub-btn" data-asub="${x}" style="padding:12px 6px;font-size:14.5px;font-weight:${o===x?"700":"500"};color:${o===x?"#111827":"#64748b"};border-bottom:${o===x?"3px solid #eab308":"3px solid transparent"}">${k}</button>
            `).join("")}
          </div>
          ${B.length?B.map(x=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff">
              <div>
                <div style="font-size:15.5px;font-weight:500;color:#111827">${r(x.name)}</div>
                <div style="font-size:12px;color:#22c55e;font-weight:600;margin-top:3px">${r(x.type)}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">Balance</div>
                <div style="font-size:15px;font-weight:600;color:#111827;margin-top:2px">${z(x.balance)}</div>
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
      `}`,document.getElementById("ledBackBtn").onclick=()=>e.back(),document.getElementById("ledMenuBtn").onclick=()=>{R({title:"Ledger Options",html:`
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn btn-outline" id="ledOptSendBtn">Send Ledger</button>
            <button type="button" class="btn btn-outline" id="ledOptDownBtn">Download Ledger</button>
          </div>`,onOpen:()=>{document.getElementById("ledOptSendBtn").onclick=()=>{q(),a("send")},document.getElementById("ledOptDownBtn").onclick=()=>{q(),a("download")}}})},document.getElementById("ledSearchInp").oninput=x=>{l=x.target.value,f()},t.querySelectorAll(".led-main-tab").forEach(x=>{x.onclick=()=>{n=x.dataset.mtab,f()}}),t.querySelectorAll(".led-psub-btn").forEach(x=>{x.onclick=()=>{i=x.dataset.psub,f()}}),t.querySelectorAll(".led-asub-btn").forEach(x=>{x.onclick=()=>{o=x.dataset.asub,f()}}),t.querySelectorAll(".led-party-row").forEach(x=>{x.onclick=()=>{const k=g.find(D=>String(D.id)===x.dataset.id&&D.partyType===x.dataset.ptype);k&&p(k)}});const _=document.getElementById("ledAddPartyFab");_&&(_.onclick=()=>xt(e,()=>f(),{mode:i==="creditors"?"seller":"buyer"}));const $=document.getElementById("ledAddMoneyBtn");$&&($.onclick=()=>y("add"));const T=document.getElementById("ledWithMoneyBtn");T&&(T.onclick=()=>y("withdraw"));const A=document.getElementById("ledContraBtn");A&&(A.onclick=()=>y("contra"));const I=document.getElementById("ledAddAccBtn");I&&(I.onclick=v)}t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div></div><div class="page-body">${ae(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>e.back(),await s(),f()}async function Di(t,e){let n="customers",i="";async function o(){var u,c,s,m,p,y;const l=n==="customers"?((u=e.boot)==null?void 0:u.customers)||[]:n==="suppliers"?((c=e.boot)==null?void 0:c.suppliers)||[]:((s=e.boot)==null?void 0:s.products)||[],d=l.filter(v=>!i||String((v.name||"")+(v.phone||"")+(v.gstin||"")+(v.hsn_sac||"")).toLowerCase().includes(i.toLowerCase()));t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((m=e.boot)==null?void 0:m.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((p=e.boot)==null?void 0:p.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((y=e.boot)==null?void 0:y.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${r(i)}" placeholder="Search ${n}...">
        ${d.length?d.map(v=>`
          <div class="doc-card mas-row-card" data-id="${v.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(v.name)}</div><div class="text-xs muted">${r(v.gstin||v.hsn_sac||v.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${z(v.sale_price)}</strong><div class="text-xs muted">Stock ${Number(v.current_stock??0)}</div></div>`:`<span class="text-xs muted">${r(v.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>e.back(),document.getElementById("masSearchInp").oninput=v=>{i=v.target.value,o()},t.querySelectorAll("[data-mtab]").forEach(v=>{v.onclick=()=>{n=v.dataset.mtab,i="",o()}}),t.querySelectorAll(".mas-row-card").forEach(v=>{v.onclick=()=>{const b=l.find(a=>String(a.id)===v.dataset.id);b&&vn(n,b,e,o)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return xt(e,o);if(n==="products")return zt(e,o);vn("suppliers",null,e,o)}}o()}function vn(t,e,n,i){if(t==="products"){R({title:e?`Edit ${e.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${r((e==null?void 0:e.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((e==null?void 0:e.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((e==null?void 0:e.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${tt.map(d=>`<option value="${d}" ${Number((e==null?void 0:e.gst_rate)??18)===d?"selected":""}>${d}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${wt.map(d=>`<option ${(e==null?void 0:e.primary_unit)===d?"selected":""}>${d}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r((e==null?void 0:e.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const d=document.getElementById("masCanBtn");d&&(d.onclick=q);const u=document.getElementById("masDelBtn");u&&(u.onclick=async()=>{await C(`/api/products/${e.id}`,{method:"DELETE"}),await n.reloadBoot(),q(),P("Product deleted"),i()}),document.getElementById("masProdForm").onsubmit=async c=>{c.preventDefault();const s=JSON.stringify(Object.fromEntries(new FormData(c.target).entries()));e?await C(`/api/products/${e.id}`,{method:"PUT",body:s}):await C("/api/products",{method:"POST",body:s}),await n.reloadBoot(),q(),P("Product saved"),i()}}});return}const o=t==="customers"?"/api/customers":"/api/suppliers",l=t==="customers"?"Customer":"Vendor";R({title:e?`Edit ${l}`:`Add New ${l}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${r((e==null?void 0:e.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${r((e==null?void 0:e.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((e==null?void 0:e.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${r((e==null?void 0:e.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Be.map(d=>{var u,c;return`<option ${d===((e==null?void 0:e.state)||((c=(u=n.boot)==null?void 0:u.business)==null?void 0:c.state)||"Maharashtra")?"selected":""}>${r(d)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${r((e==null?void 0:e.billing_address)||"")}"></div>
      <div class="row-2">
        ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const d=document.getElementById("masCanBtn");d&&(d.onclick=q);const u=document.getElementById("masDelBtn");u&&(u.onclick=async()=>{await C(`${o}/${e.id}`,{method:"DELETE"}),await n.reloadBoot(),q(),P(`${l} deleted`),i()}),document.getElementById("masPartyForm").onsubmit=async c=>{c.preventDefault();const s=JSON.stringify(Object.fromEntries(new FormData(c.target).entries()));e?await C(`${o}/${e.id}`,{method:"PUT",body:s}):await C(o,{method:"POST",body:s}),await n.reloadBoot(),q(),P(`${l} saved`),i()}}})}const gn=[{id:"party_sales",title:"Party Wise",sub:"(Sales)",header:"Party Report",colLabel:"Party Name",icon:"🧑‍💼",bg:"#645f59"},{id:"prod_sales",title:"Product Wise",sub:"(Sales)",header:"Product Sales Report",colLabel:"Product Name",icon:"📋",bg:"#78716c"},{id:"party_purch",title:"Party Wise",sub:"(Purchase)",header:"Party Purchase Report",colLabel:"Party Name",icon:"🏪",bg:"#64748b"},{id:"prod_purch",title:"Product Wise",sub:"(Purchase)",header:"Product Purchase Report",colLabel:"Product Name",icon:"📦",bg:"#a16207"},{id:"gst_sales",title:"GST Sales Report",sub:"",header:"GST Sales Report",colLabel:"Invoice / Party",icon:"📈",bg:"#78716c"},{id:"gst_purch",title:"Gst Purchase Report",sub:"",header:"GST Purchase Report",colLabel:"Purchase / Party",icon:"📊",bg:"#64748b"},{id:"gstr1",title:"GSTR-1",sub:"",header:"GSTR-1 Report",colLabel:"Section",icon:"🟢",bg:"#15803d"},{id:"gstr2",title:"GSTR-2",sub:"",header:"GSTR-2 Report",colLabel:"Section",icon:"🔵",bg:"#1e3a8a"},{id:"gstr3b",title:"GSTR-3B",sub:"(Coming Soon)",header:"GSTR-3B Summary",colLabel:"Particulars",icon:"📋",bg:"#a16207",soon:!0},{id:"gstr_filing",title:"GSTR Filing Report",sub:"",header:"GSTR Filing Report",colLabel:"Particulars",icon:"📑",bg:"#a16207",badge:"BETA"},{id:"dc_report",title:"Delivery Challan Report",sub:"",header:"Delivery Challan Report",colLabel:"Party / Challan",icon:"🚚",bg:"#475569"},{id:"hsn_sales",title:"HSN Wise Sales Report",sub:"",header:"HSN Wise Sales Report",colLabel:"HSN / SAC",icon:"🏷",bg:"#1d4ed8"},{id:"bulk_export",title:"Bulk Export",sub:"",header:"Bulk Export",colLabel:"Document",icon:"📤",bg:"#5b21b6"},{id:"inv_details",title:"Invoice Details Report",sub:"",header:"Invoice Details Report",colLabel:"Invoice",icon:"🧾",bg:"#0d9488"},{id:"party_inv_det",title:"Partywise Invoice Details",sub:"",header:"Partywise Invoice Details",colLabel:"Party / Invoice",icon:"👤",bg:"#78716c"},{id:"purch_details",title:"Purchase Details Report",sub:"",header:"Purchase Details Report",colLabel:"Purchase",icon:"📥",bg:"#fef2f2"},{id:"dc_details",title:"Delivery Challan Details Report",sub:"",header:"Delivery Challan Details",colLabel:"Challan",icon:"📦",bg:"#f3f4f6"},{id:"cur_stock",title:"Current Stock Report",sub:"",header:"Current Stock Report",colLabel:"Item Name",icon:"📋",bg:"#fef9c3"},{id:"tds_pay",title:"TDS Summary Payable",sub:"",header:"TDS Summary Payable",colLabel:"Party / Bill",icon:"💹",bg:"#e0f2fe"},{id:"tds_rec",title:"TDS Summary Receivable",sub:"",header:"TDS Summary Receivable",colLabel:"Party / Invoice",icon:"💹",bg:"#e0f2fe"},{id:"gst_tds",title:"GST TDS Report",sub:"",header:"GST TDS Report",colLabel:"Party / Doc",icon:"🧾",bg:"#e0f2fe",full:!0}];async function zi(t,e){let n=null,i="grid",o="";const l=new Date;let u=new Date(l.getFullYear(),l.getMonth()-1,l.getDate()).toISOString().slice(0,10),c=Q(),s=[],m=[],p=[],y=[],v=null;async function b(){const[T,A,I,h,x]=await Promise.all([C("/api/invoices").catch(()=>[]),C("/api/purchases").catch(()=>[]),C("/api/module-records?module=delivery-challans").catch(()=>[]),C("/api/products").catch(()=>{var k;return((k=e.boot)==null?void 0:k.products)||[]}),C("/api/reports/gst").catch(()=>null)]);s=Array.isArray(T)?T:[],m=Array.isArray(A)?A:[],p=Array.isArray(I)?I:[],y=Array.isArray(h)?h:[],v=x}function a(T){if(!T)return!0;const A=String(T).slice(0,10);return!(u&&A<u||c&&A>c)}function f(T){const A=s.filter(k=>k.status!=="Cancelled"&&a(k.invoice_date)),I=m.filter(k=>k.status!=="Cancelled"&&a(k.purchase_date)),h=p.filter(k=>a(k.record_date));let x=[];if(T.id==="party_sales"||T.id==="party_inv_det"){const k={};A.forEach(D=>{const E=D.customer_name||"Cash Sale";k[E]=(k[E]||0)+Number(D.grand_total||0)}),x=Object.entries(k).map(([D,E])=>({label:D,amount:E}))}else if(T.id==="party_purch"){const k={};I.forEach(D=>{const E=D.supplier_name||"Supplier";k[E]=(k[E]||0)+Number(D.grand_total||0)}),x=Object.entries(k).map(([D,E])=>({label:D,amount:E}))}else if(T.id==="prod_sales"||T.id==="hsn_sales"){const k={};A.forEach(D=>{const E=D.number||D.customer_name||"Sale";k[E]=(k[E]||0)+Number(D.grand_total||0)}),x=Object.entries(k).map(([D,E])=>({label:D,amount:E}))}else if(T.id==="prod_purch"||T.id==="purch_details"||T.id==="gst_purch")x=I.map(k=>({label:`${k.supplier_name||"Supplier"} (${k.number||""})`,amount:Number(k.grand_total||0)}));else if(T.id==="dc_report"||T.id==="dc_details")x=h.map(k=>({label:`${k.party_name||"Party"} (#${k.doc_number||k.id})`,amount:Number(k.amount||0)}));else if(T.id==="cur_stock")x=y.map(k=>({label:`${k.name} (${Number(k.current_stock||0)} ${k.primary_unit||"PCS"})`,amount:Math.max(0,Number(k.current_stock||0))*Number(k.purchase_price||k.sale_price||0)}));else if(T.id==="gstr1"||T.id==="gstr2"||T.id==="gstr3b"||T.id==="gstr_filing"){const k=(v==null?void 0:v.outward)||{},D=(v==null?void 0:v.inward)||{},E=Number(k.cgst||0)+Number(k.sgst||0)+Number(k.igst||0),L=Number(D.cgst||0)+Number(D.sgst||0)+Number(D.igst||0);x=[{label:"Outward CGST (Sales)",amount:Number(k.cgst||0)},{label:"Outward SGST (Sales)",amount:Number(k.sgst||0)},{label:"Outward IGST (Sales)",amount:Number(k.igst||0)},{label:"Inward CGST (Purchases)",amount:Number(D.cgst||0)},{label:"Inward SGST (Purchases)",amount:Number(D.sgst||0)},{label:"Inward IGST (Purchases)",amount:Number(D.igst||0)},{label:"Net GST Payable",amount:Number((E-L).toFixed(2))}]}else T.id==="tds_pay"||T.id==="tds_rec"||T.id==="gst_tds"?x=(T.id==="tds_pay"?I:A).map(D=>({label:D.customer_name||D.supplier_name||D.number||"Doc",amount:Number((Number(D.taxable_total||D.grand_total||0)*.02).toFixed(2))})):x=A.map(k=>({label:`${k.customer_name||"Party"} (${k.number||""})`,amount:Number(k.grand_total||0)}));return x.filter(k=>!o||String(k.label).toLowerCase().includes(o.toLowerCase()))}function g(){try{return JSON.parse(localStorage.getItem("nb_prev_reports")||"[]")}catch{return[]}}function B(T){const A=g();A.unshift(T),localStorage.setItem("nb_prev_reports",JSON.stringify(A.slice(0,30)))}function _(T,A,I,h){var L,N,O,w,S;const x=f(T),k=x.reduce((F,V)=>F+Number(V.amount||0),0);if(B({id:Date.now(),title:T.header,datePreset:A,fmt:I,count:x.length,total:k,createdAt:Q()}),I==="excel"){const F=[`"${T.colLabel}","Amount"`,...x.map(X=>`"${String(X.label).replace(/"/g,'""')}",${Number(X.amount||0).toFixed(1)}`)].join(`
`),V=new Blob([F],{type:"text/csv;charset=utf-8;"}),G=document.createElement("a");G.href=URL.createObjectURL(V),G.download=`${T.id}_${Q()}.csv`,G.click(),P("Excel / CSV Report downloaded");return}const D={number:`${T.id.toUpperCase()}-${Q()}`,invoice_date:Q(),customer_name:`${T.header} (${A})`,taxable_total:k,grand_total:k,items:x.length?x.map(F=>({product_name:F.label,quantity:1,unit:"-",rate:F.amount,total:F.amount})):[{product_name:"No entries",quantity:1,unit:"-",rate:0,total:0}]},E=ce(D,(L=e.boot)==null?void 0:L.business,T.header);h?me({html:E,filename:Ie("report",T.id,((O=(N=e.boot)==null?void 0:N.business)==null?void 0:O.name)||"NestBooks"),title:T.header,text:Ee(T.header,((S=(w=e.boot)==null?void 0:w.business)==null?void 0:S.name)||"Nest Books"),preferWhatsApp:!0}):ve(E,T.header)}function $(){const T=g();if(i==="previous"){t.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Previous Reports</h1></div>
        </div>
        <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px)">
          ${T.length?T.map(A=>`
            <div class="ref-inv-card" style="margin-bottom:10px">
              <div class="flex-between">
                <div>
                  <div class="fw-700" style="font-size:15px">${r(A.title)}</div>
                  <div class="text-xs muted" style="margin-top:3px">${r(A.datePreset)} · ${r(String(A.fmt).toUpperCase())} · ${W(A.createdAt)}</div>
                </div>
                <div style="text-align:right">
                  <div class="fw-700">${z(A.total)}</div>
                  <div class="text-xs muted">${A.count} rows</div>
                </div>
              </div>
            </div>`).join(""):'<div style="padding:120px 16px;text-align:center;color:#64748b;font-size:16px">No reports</div>'}
        </div>`,document.getElementById("repBackBtn").onclick=()=>{i="grid",$()};return}if(i==="generate"&&n){let A="pdf",I="Previous Financial Year",h=!1;t.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${r(n.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:16px">
          <h2 style="margin:0 0 14px;font-size:20px;font-weight:700;color:#111827">Generate Report</h2>
          <div class="ref-outline-field" style="background:#fff;margin-bottom:16px">
            <label>Date Range</label>
            <select id="repDatePreset">
              ${["This Month","Last 30 Days","Current Financial Year","Previous Financial Year","All Time"].map(x=>`<option ${x===I?"selected":""}>${x}</option>`).join("")}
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
            ${T.length?T.slice(0,5).map(x=>`
              <div style="background:#fff;border-radius:10px;padding:12px;margin-bottom:8px;border:1px solid #e2e8f0;display:flex;justify-content:space-between">
                <div><div class="fw-700 text-sm">${r(x.title)}</div><div class="text-xs muted">${r(x.datePreset)} · ${r(String(x.fmt).toUpperCase())}</div></div>
                <div class="fw-700 text-sm">${z(x.total)}</div>
              </div>`).join(""):'<div style="padding:70px 16px;text-align:center;color:#64748b;font-size:15px">No reports</div>'}
          </div>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{i="detail",$()},document.getElementById("repDatePreset").onchange=x=>{I=x.target.value},document.getElementById("repWaChk").onchange=x=>{h=x.target.checked},t.querySelectorAll(".rep-fmt-btn").forEach(x=>{x.onclick=()=>{A=x.dataset.fmt,t.querySelectorAll(".rep-fmt-btn").forEach(k=>{const D=k.dataset.fmt===A;k.style.background=D?"#fde68a":"#fff",k.style.border=D?"1.5px solid #eab308":"1px solid #e2e8f0";const E=k.querySelector(".rep-fmt-dot");E.style.borderColor=D?"#111827":"#64748b",E.innerHTML=D?'<span style="width:8px;height:8px;border-radius:50%;background:#111827"></span>':""})}}),document.getElementById("repGetReportBtn").onclick=()=>{_(n,I,A,h),$()};return}if(i==="detail"&&n){const A=f(n);t.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${r(n.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:12px 14px 88px">
          <div style="background:#8c8c8c;border-radius:10px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;color:#fff;margin-bottom:14px">
            <span style="font-size:13px;font-weight:700;white-space:nowrap">FROM :</span>
            <input type="date" id="repFromInp" value="${r(u)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
            <span style="font-size:13px;font-weight:700">TO:</span>
            <input type="date" id="repToInp" value="${r(c)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
          </div>

          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px;margin-bottom:14px;background:#fff;flex:none">
            <span>🔍</span>
            <input id="repDetSearch" value="${r(o)}" placeholder="Search">
          </div>

          <div style="display:flex;justify-content:space-between;padding:6px 12px;font-size:14px;font-weight:500;color:#111827">
            <span>${r(n.colLabel)}</span>
            <span>Amount</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px">
            ${A.length?A.map(I=>`
              <div style="background:#fff;border-radius:10px;padding:16px 14px;box-shadow:0 2px 6px rgba(0,0,0,0.05);display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div style="font-size:15px;font-weight:500;color:#111827">${r(I.label)}</div>
                <div style="font-size:15px;font-weight:500;color:#111827;white-space:nowrap">${Number(I.amount||0).toFixed(1)}</div>
              </div>
            `).join(""):'<div class="section-card muted" style="text-align:center">No records in selected date range.</div>'}
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="repGenBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:8px">Generate Report</button>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{i="grid",n=null,o="",$()},document.getElementById("repFromInp").onchange=I=>{u=I.target.value,$()},document.getElementById("repToInp").onchange=I=>{c=I.target.value,$()},document.getElementById("repDetSearch").oninput=I=>{o=I.target.value,$()},document.getElementById("repGenBtn").onclick=()=>{i="generate",$()};return}t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div>
        <button type="button" id="repPrevTopBtn" style="font-size:13.5px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>🕒</span><span>Previous Reports</span></button>
      </div>
      <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:14px 12px 28px">
        <div style="text-align:center;color:#31398c;font-size:15px;font-weight:500;margin-bottom:14px">Please select the report type</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          ${gn.map(A=>`
            <button type="button" class="rep-grid-card" data-rid="${A.id}" style="position:relative;${A.full?"grid-column:1 / -1;max-width:52%;margin:0 auto;width:100%;":""}background:#fff;border-radius:10px;padding:16px 10px;box-shadow:0 2px 8px rgba(15,23,42,0.08);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">
              ${A.badge?`<span style="position:absolute;top:8px;right:8px;background:#ef4444;color:#fff;font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px">${A.badge}</span>`:""}
              <div style="width:52px;height:52px;border-radius:50%;background:${A.bg};display:flex;align-items:center;justify-content:center;font-size:24px">${A.icon}</div>
              <div style="font-size:15px;font-weight:500;color:#1e293b;line-height:1.25">${r(A.title)}</div>
              ${A.sub?`<div style="font-size:13px;color:#475569;margin-top:-4px">${r(A.sub)}</div>`:""}
            </button>
          `).join("")}
        </div>
      </div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),document.getElementById("repPrevTopBtn").onclick=()=>{i="previous",$()},t.querySelectorAll(".rep-grid-card").forEach(A=>{A.onclick=()=>{const I=gn.find(h=>h.id===A.dataset.rid);if(I){if(I.soon)return P("GSTR-3B report coming soon");n=I,o="",i="detail",$()}}})}t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${ae(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),await b(),$()}async function qi(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${ae(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back();const i=await C("/api/banking"),o=i.accounts||[],l=i.transactions||[];t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${o.length})</h2>
          ${o.map(d=>`
            <div class="list-row">
              <div><div class="fw-700">${r(d.account_name||d.bank_name)}</div><div class="text-xs muted">${r(d.account_type||"Bank")} ${d.ifsc?`· ${r(d.ifsc)}`:""}</div></div>
              <strong>${z(d.current_balance??d.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${l.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${l.slice(0,20).map(d=>`
            <div class="list-row">
              <div><div class="fw-700">${r(d.party_name||d.description||d.txn_type)}</div><div class="text-xs muted">${W(d.txn_date)} · ${r(d.txn_type)}</div></div>
              <strong style="color:${d.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${z(d.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back(),document.getElementById("bnkAddBtn").onclick=()=>{R({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async d=>{d.preventDefault(),await C("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),q(),P("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!o.length)return P("Add an account first");R({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${o.map(d=>`<option value="${d.id}">${r(d.account_name||d.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${Q()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async d=>{d.preventDefault(),await C("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),q(),P("Transaction saved"),n()}}})}}n()}async function Fi(t,e){let n="coa";async function i(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${ae(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>e.back();const[l,d,u,c]=await Promise.all([C("/api/chart-of-accounts").catch(()=>[]),C("/api/journal-entries").catch(()=>[]),C("/api/accounting-reports").catch(()=>[]),C("/api/reports/profit").catch(()=>[])]);o(Array.isArray(l)?l:l.rows||[],Array.isArray(d)?d:d.rows||[],Array.isArray(u)?u:[],Array.isArray(c)?c:[])}function o(l,d,u,c){const s=a=>l.filter(f=>String(f.account_type||f.type||"").toLowerCase()===a).reduce((f,g)=>f+Number(g.closing_balance??g.balance??0),0),m=s("asset"),p=s("liability")+s("equity"),y=s("income"),v=s("expense"),b=c.reduce((a,f)=>a+Number(f.profit||0),0)||y-v;t.innerHTML=`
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
        ${n==="coa"?l.length?l.slice(0,60).map(a=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${r(a.account_name||a.name)}</div><div class="text-xs muted">${r(a.account_group||a.type||"")} · ${r(a.account_type||"")}</div></div><strong>${z(a.closing_balance??a.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?d.length?d.slice(0,50).map(a=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${r(a.entry_name||a.journal_no||a.narration||"Journal")}</div><div class="text-xs muted">${r(a.journal_no||"")} · ${W(a.entry_date)}${a.debit_account_name?` · ${r(a.debit_account_name)} → ${r(a.credit_account_name||"")}`:""}</div></div><strong>${z(a.amount||a.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${z(m)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${z(p)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${z(y)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${z(v)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${b>=0?"#16a34a":"#dc2626"}">${z(b)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${u.length})</h2>
            ${u.length?u.map(a=>`
              <div class="list-row">
                <div><div class="fw-700">${r(a.report_name)}</div><div class="text-xs muted">${r(a.reference_no)} · ${r(a.date_range)}</div></div>
                <span class="chip chip-paid">${r(a.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>e.back(),t.querySelectorAll("[data-at]").forEach(a=>{a.onclick=()=>{n=a.dataset.at,o(l,d,u,c)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?R({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async a=>{a.preventDefault(),await C("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(a.target).entries()))}),q(),P("Account added"),i()}}}):n==="journal"?R({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${l.map(a=>`<option value="${a.id}">${r(a.account_name||a.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${l.map(a=>`<option value="${a.id}">${r(a.account_name||a.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${Q()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async a=>{a.preventDefault(),await C("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(a.target).entries()))}),q(),P("Journal posted"),i()}}}):(await C("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${Q()})`,date_range:`${Q()} to ${Q()}`,data:{assets:m,liabilities:p,income:y,expense:v,profitNet:b}})}),P("Accounting snapshot saved"),i())}}i()}async function Li(t,e){var u;const n=((u=e.boot)==null?void 0:u.business)||{};let i=await C("/api/digital-signature/profile").catch(()=>({})),o="intro";function l(){R({title:"Perform Digital Signature",html:`
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${r(i.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${r(i.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(i.id_type||"Aadhaar eSign")==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${i.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${i.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${r(i.masked_id||"************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,onOpen:()=>{document.getElementById("dsVerifyForm").onsubmit=async c=>{c.preventDefault();const s=Object.fromEntries(new FormData(c.target).entries());await C("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(s)}),i={...i,...s},q(),P("Digital Signature verified & saved"),o="intro",d()}}})}function d(){const c=i.signer_name||n.name||"Nest Books User",s=i.masked_id||"************ 1234",m=new Date().toString().replace(/\s*\(.*\)$/,"");if(o==="verify"){t.innerHTML=`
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
                    <div style="font-weight:800;font-size:9px">${r(n.name||"Demo")}</div>
                    <div style="color:#475569">${r(n.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;text-align:center;font-weight:800;padding:3px;border-bottom:1px solid #1e293b;font-size:8.5px">TAX INVOICE</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b;padding:4px 6px;gap:4px">
                    <div><div>Invoice Number : INV1</div><div>Invoice Date : 07-12-2026</div><div>State : ${r(n.state||"Andhra Pradesh")}</div></div>
                    <div><div>Date Of Supply : 07-12-2026</div><div>Reverse Charge : NO</div></div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b">
                    <div style="padding:4px 6px;border-right:1px solid #1e293b"><strong>Details of Receiver | Billed to:</strong><br>Name : Demo<br>State : ${r(n.state||"Andhra Pradesh")}</div>
                    <div style="padding:4px 6px"><strong>Details of Consignee | Shipped to:</strong><br>Name : Demo<br>State : ${r(n.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;font-weight:700;border-bottom:1px solid #1e293b;padding:3px 4px">
                    <span>Sr.</span><span>Name of Product</span><span>QTY</span><span>Unit</span><span>Rate</span><span style="text-align:right">Total</span>
                  </div>
                  <div style="display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;padding:4px;min-height:90px;border-bottom:1px solid #1e293b">
                    <span>1</span><span>Demo Product</span><span>1</span><span>PCS</span><span>0.00</span><span style="text-align:right">₹0.00</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1.2fr 1fr;padding:5px 6px">
                    <div><strong>Terms And Conditions</strong><br>1. Demo terms<br>2. Subject to jurisdiction</div>
                    <div style="text-align:right"><strong>Total : ₹0.00</strong><div style="margin-top:14px">For, ${r(n.name||"Nest Books")}</div><div style="margin-top:10px;color:#475569">Authorised Signatory</div></div>
                  </div>
                </div>
                <div style="text-align:center;font-size:6px;color:#475569;margin-top:4px">Document Made From <strong>Nest Books</strong></div>
              </div>
            </div>
          </div>

          <div class="ref-sticky-footer">
            <button type="button" class="btn btn-primary" id="dsPerformBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Perform Digital Signature</button>
          </div>
        </div>`,document.getElementById("dsVerBackBtn").onclick=()=>{o="intro",d()},document.getElementById("dsVerHelpBtn").onclick=()=>{R({title:"Digital Signature Help",html:'<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>'})},document.getElementById("dsPerformBtn").onclick=l;return}t.innerHTML=`
      <div style="min-height:100vh;background:#f8f7f2;display:flex;flex-direction:column">
        <div style="background:linear-gradient(180deg,#d4bc70 0%,#e9dcb3 65%,#f8f7f2 100%);padding:14px 16px 18px;position:relative">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <button type="button" id="dsBackBtn" style="font-size:22px;color:#111827;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.45);display:inline-flex;align-items:center;justify-content:center">←</button>
            ${i.signer_name?'<span style="background:#dcfce7;color:#166534;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px">✓ Verified</span>':""}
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
                  <div>Name : ${r(c)}</div>
                  <div>Aadhaar No : ${r(s)}</div>
                  <div>Digitally signed via Nest Books</div>
                  <div>Date : ${r(i.signer_name?m:"Fri Jul 23 11:45:30 IST 2025")}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:14px">
              ${[["Enhanced Security","They protect documents from unauthorized alterations."],["Fraud Prevention","Digital signatures are backed by unique digital identities, making them highly secure and reducing the risk of forgery."],["Legal Validity","Digital signatures hold legal validity and are widely accepted."]].map(([p,y])=>`
                <div style="display:flex;align-items:flex-start;gap:10px">
                  <span style="color:#64748b;font-weight:700;font-size:14px;margin-top:1px">✓</span>
                  <div>
                    <div style="font-size:15px;font-weight:700;color:#1e293b">${p}</div>
                    <div style="font-size:13.5px;color:#64748b;margin-top:3px;line-height:1.45">${y}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="ref-sticky-footer" style="padding:12px 16px 14px">
          <button type="button" class="btn btn-primary" id="dsSetupStartBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${i.signer_name?"Update Digital Signature":"Set Up Digital Signature"}
          </button>
          <div style="display:flex;align-items:center;gap:10px;margin-top:10px;font-size:12px;color:#475569;line-height:1.35">
            <span style="width:20px;height:20px;border-radius:50%;background:#6b7280;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">i</span>
            <span>Always use your own Aadhaar details when performing a digital signature.</span>
          </div>
        </div>
      </div>`,document.getElementById("dsBackBtn").onclick=()=>e.back(),document.getElementById("dsSetupStartBtn").onclick=()=>{o="verify",d()}}d()}async function Ri(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${ae(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const o=(await C("/api/staff")).rows||[];t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${o.length?o.map(d=>`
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
      </div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const l=(d=null)=>{R({title:d?`Edit ${d.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${r((d==null?void 0:d.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${r((d==null?void 0:d.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${r((d==null?void 0:d.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(u=>`<option ${((d==null?void 0:d.role)||"Staff")===u?"selected":""}>${u}</option>`).join("")}</select></div>
          <div class="field"><label>${d?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async u=>{u.preventDefault();const c=Object.fromEntries(new FormData(u.target).entries());c.password||delete c.password,d?await C(`/api/staff/${d.id}`,{method:"PUT",body:JSON.stringify(c)}):await C("/api/staff",{method:"POST",body:JSON.stringify(c)}),q(),P("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>l(null),t.querySelectorAll(".stf-edit-btn").forEach(d=>{d.onclick=()=>{const u=o.find(c=>String(c.id)===d.dataset.id);u&&l(u)}}),t.querySelectorAll(".stf-del-btn").forEach(d=>{d.onclick=async()=>{await C(`/api/staff/${d.dataset.id}`,{method:"DELETE"}),P("Staff removed"),n()}})}n()}async function Oi(t,e){let n="records";async function i(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${ae(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>e.back();const[l,d,u]=await Promise.all([C("/api/gst-filing/session").catch(()=>null),C("/api/gst-filing/records").catch(()=>[]),C("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);o(l,Array.isArray(d)?d:[],u)}function o(l,d,u){var s,m,p,y,v,b;const c=u.rows||[];t.innerHTML=`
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
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${c.length})</button>
        </div>
        ${n==="records"?d.length?d.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(a.supplier_name||a.supplier_gstin)}</div><div class="text-xs muted">${r(a.return_type)} · ${r(a.invoice_number)} · ${W(a.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${z(a.taxable_amount??a.taxable_value??0)}</strong><div class="text-xs muted">Tax ${z(a.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${a.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((s=u.summary)==null?void 0:s.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((m=u.summary)==null?void 0:m.mismatch)??((p=u.summary)==null?void 0:p.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((y=u.summary)==null?void 0:y.missing)??(((v=u.summary)==null?void 0:v.missing_in_books)??0)+(((b=u.summary)==null?void 0:b.missing_in_portal)??0)}</strong></div>
          </section>
          ${c.slice(0,40).map(a=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(a.supplier_name||a.supplier_gstin||"-")}</div><div class="text-xs muted">${r(a.invoice_number)} · Portal ${z(a.portal_tax||0)} vs Books ${z(a.books_tax||0)}</div></div>
                <span class="${_e(a.status==="Matched"?"Paid":"Cancelled")}">${r(a.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>e.back(),t.querySelectorAll("[data-gt]").forEach(a=>{a.onclick=()=>{n=a.dataset.gt,o(l,d,u)}}),document.getElementById("gstConnBtn").onclick=()=>{var a,f;R({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((l==null?void 0:l.gstin)||((f=(a=e.boot)==null?void 0:a.business)==null?void 0:f.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${r((l==null?void 0:l.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async g=>{g.preventDefault(),await C("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(g.target).entries()),connected:!0})}),q(),P("GST session saved"),i()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{R({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${Q().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${Q()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async a=>{a.preventDefault(),await C("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(a.target).entries()))}),q(),P("Record added"),i()}}})},t.querySelectorAll(".gst-del-rec").forEach(a=>{a.onclick=async()=>{await C(`/api/gst-filing/records/${a.dataset.id}`,{method:"DELETE"}),P("Removed"),i()}})}i()}async function ji(t,e){const n=await C("/api/tax-settings");t.innerHTML=`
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
    </div>`,document.getElementById("taxBackBtn").onclick=()=>e.back(),document.getElementById("mobTaxForm").onsubmit=async i=>{i.preventDefault();const o=i.target;await C("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:o.gstin.value.trim(),pan:o.pan.value.trim(),tax_inclusive_default:o.tax_inclusive_default.checked?1:0,invoice_autosync:o.invoice_autosync.checked?1:0,terms_conditions:o.terms_conditions.value})}),P("Tax settings synced"),await e.reloadBoot()}}async function Mi(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${ae(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const i=await C("/api/deleted-documents");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${i.length})</h1></div>
        ${i.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${i.length?i.map(l=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(l.doc_type)} · ${r(l.doc_number)}</div><div class="text-xs muted">${r(l.party_name||"-")} · Deleted ${W(l.deleted_date)}</div></div>
              <strong>${z(l.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${l.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${l.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const o=document.getElementById("resAllBtn");o&&(o.onclick=async()=>{await C("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:i.map(l=>l.id)})}),P("All documents restored"),await e.reloadBoot(),n()}),t.querySelectorAll(".res-ok-btn").forEach(l=>{l.onclick=async()=>{await C(`/api/deleted-documents/${l.dataset.id}/restore`,{method:"POST",body:"{}"}),P("Document restored & synced"),await e.reloadBoot(),n()}}),t.querySelectorAll(".res-perm-btn").forEach(l=>{l.onclick=async()=>{await C(`/api/deleted-documents/${l.dataset.id}`,{method:"DELETE"}),P("Removed permanently"),n()}})}n()}const Ke=document.getElementById("app"),It={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},Ge=new Map;let We=null,hn=0;function Ui(){const t=document.querySelectorAll(".ref-overlay-page");if(!t.length)return!1;const e=t[t.length-1],n=e.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():e.remove(),!0}const U={boot:null,activeTab:"home",screen:"home",params:{},history:[]},J={get boot(){return U.boot},getScreenState(t,e={}){return Ge.has(t)||Ge.set(t,{...e}),Ge.get(t)},setScreenState(t,e={}){const n=Ge.get(t)||{};Ge.set(t,{...n,...e})},navigate(t,e={}){if(!(U.screen===t&&JSON.stringify(U.params||{})===JSON.stringify(e||{}))){const i=window.scrollY||document.documentElement.scrollTop||0;U.history.push({tab:U.activeTab,screen:U.screen,params:U.params,scrollY:i}),U.history.length>50&&U.history.shift()}["home","pay","settings"].includes(t)&&(U.activeTab=t),U.screen=t,U.params=e,It[U.activeTab]={screen:t,params:e},We=0,ke()},switchTab(t){if(t==="contact"){jt(J);return}const e=It[t]||{screen:t,params:{}};if(t!==U.activeTab||e.screen!==U.screen){const n=window.scrollY||document.documentElement.scrollTop||0;U.history.push({tab:U.activeTab,screen:U.screen,params:U.params,scrollY:n}),U.history.length>50&&U.history.shift()}U.activeTab=t,U.screen=e.screen,U.params=e.params,We=0,ke()},back(t={}){if(ie){ue();return}if(document.getElementById("nbSheetBackdrop")){q();return}if(Ui())return;const e=U.history.pop();if(e){U.activeTab=e.tab,U.screen=e.screen,U.params=e.params||{},It[e.tab]={screen:e.screen,params:e.params||{}},We=Number(e.scrollY||0),ke();return}if(U.screen!=="home"){U.activeTab="home",U.screen="home",U.params={},We=0,ke();return}if(t.fromHardwareBack){const n=Date.now();n-hn<2e3?Et.exitApp():(hn=n,P("Press back again to exit"))}},rerender(){ke()},async reloadBoot(){U.boot=await C("/api/bootstrap")},openDrawer(){Hi()},async logout(){await C("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),Z.token="",await de.clearToken(),U.boot=null,U.history=[],Ge.clear(),pt()}};function pt(){ue(),q(),Sa(Ke,{onLoginSuccess:async()=>{await J.reloadBoot(),U.activeTab="home",U.screen="home",U.history=[],ke()}})}let ie=null;function ue(){ie&&(ie.remove(),ie=null)}function Hi(){var u,c;ue();const t=((u=U.boot)==null?void 0:u.business)||{},e=((c=U.boot)==null?void 0:c.current_user)||{},n=t.phone||e.mobile||e.phone||"",i="width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 18px;background:#fff;color:#334155;font-size:15px;font-weight:400;text-align:left;border:0",o=s=>`<div style="padding:14px 18px 6px;font-size:13px;font-weight:500;letter-spacing:0.6px;color:#64748b">${s}</div>`,l='<div style="height:1px;background:#e5e7eb;margin:6px 0"></div>',d=(s,m,p,y="")=>`
    <button type="button" ${s} style="${i}">
      <span style="display:inline-flex;align-items:center;gap:16px">
        <span style="width:22px;text-align:center;font-size:17px;color:#334155">${m}</span>
        <span>${p}</span>
      </span>
      ${y}
    </button>`;ie=document.createElement("div"),ie.className="drawer-backdrop",ie.innerHTML=`
    <aside class="drawer-panel" style="background:#fff;color:#111827;width:78%;max-width:312px;padding:0 0 24px;overflow-y:auto;box-shadow:4px 0 24px rgba(0,0,0,0.18)">
      <button type="button" id="drawerSwitchBiz" style="width:100%;padding:22px 16px 18px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="width:54px;height:54px;border-radius:50%;background:#e6c23a;border:1.5px solid #475569;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">🧾</div>
          <div>
            ${n?`<div style="font-size:15px;font-weight:500;color:#1e293b">${r(n)}</div>`:""}
            <div style="font-size:15px;font-weight:500;color:#475569;margin-top:2px">${r(!t.name||t.name==="Nest Books"?"Free Invoice by Nest Books":t.name)}</div>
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

      ${l}
      ${o("MASTERS")}
      ${d('data-dn="inventory"',"📦","Product List")}
      ${d('data-dn="masters"',"👤","Buyer List")}
      ${d('data-dn="masters"',"📦","Seller List")}

      ${l}
      ${o("HELP CENTER")}
      ${d('id="drTutorialBtn"',"▶","Tutorial Videos")}
      ${d('data-dn="contact"',"📞","Contact Us")}
      ${d('data-dn="contact"',"💬","Help Center")}

      ${l}
      ${o("GENERAL")}
      ${d('data-dn="ledgers"',"👥","Manage Accounts")}
      ${d('id="drLangBtn"',"文","Change Language")}
      ${d('id="drWebBtn"',"🌐","Our Web Panel")}
      ${d('id="drRateBtn"',"☆","Rate App")}
      ${d('id="drUpdateBtn"',"⬇","Update App",'<span style="border:1.5px solid #eab308;color:#334155;font-size:11px;font-weight:600;padding:3px 10px;border-radius:999px">Up to Date</span>')}
      ${d('data-dn="restore-deleted"',"↺","Restore Deleted Documents")}
      ${d('id="drawerLogout"',"↪","Logout")}
      ${d('id="drawerLogoutAll"',"🌐","Logout From All Device")}
    </aside>`,ie.onclick=s=>{s.target===ie&&ue()},document.body.appendChild(ie),ie.querySelectorAll("[data-dn]").forEach(s=>{s.onclick=()=>{ue(),J.navigate(s.dataset.dn)}}),ie.querySelector("#drawerSwitchBiz").onclick=()=>{ue(),vt(J)},ie.querySelector("#drStickersBtn").onclick=()=>{ue(),P("Business WhatsApp Stickers ready in Share")},ie.querySelector("#drReferBtn").onclick=()=>{ue(),openSheet({title:"Refer & Earn",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Invite fellow business owners to Nest Books and earn promo credits on every signup.</p>
        <button type="button" class="btn btn-primary" style="width:100%" onclick="navigator.clipboard?.writeText('https://nestbooks.in');document.querySelector('.sheet-backdrop')?.remove()">Copy Referral Link</button>`})},ie.querySelector("#drTutorialBtn").onclick=()=>{ue(),jt(J)},ie.querySelector("#drLangBtn").onclick=()=>{ue(),openSheet({title:"Select Language",html:["English","తెలుగు (Telugu)","हिन्दी (Hindi)","தமிழ் (Tamil)"].map(s=>`
        <button type="button" class="btn btn-outline dr-lang-opt" data-lang="${s}" style="width:100%;margin-bottom:8px">${s}</button>`).join(""),onOpen:()=>{document.querySelectorAll(".dr-lang-opt").forEach(s=>{s.onclick=()=>{q(),P(`Language set to ${s.dataset.lang}`)}})}})},ie.querySelector("#drWebBtn").onclick=()=>{ue(),window.open("https://nestbooks.in","_blank")},ie.querySelector("#drRateBtn").onclick=()=>{ue(),P("Thank you for rating Free Invoice by Nest Books!")},ie.querySelector("#drUpdateBtn").onclick=()=>{ue(),P(`Free Invoice by Nest Books is up to date (v${mt})`)},ie.querySelector("#drawerLogout").onclick=()=>{ue(),J.logout()},ie.querySelector("#drawerLogoutAll").onclick=()=>{ue(),J.logout()}}function ct(t){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`}const xn={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function ke(){const t=U.screen==="invoice-create"||U.screen==="quotation-create"||U.screen==="receipt-create"||U.screen==="payment-made-create"||U.screen==="digital-signature"||U.screen==="ledgers"||U.screen==="reports"||U.screen==="module-job-work"||U.screen==="einvoice-setup"||U.screen==="eway-setup"||U.screen==="autosync-sync"||U.screen==="autosync-integration";Ke.innerHTML=`
    <div class="app-shell ${t?"no-nav":""}">
      ${Z.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${t?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${U.activeTab==="home"?"active":""}" data-tab="home">${ct(re.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${U.activeTab==="pay"?"active":""}" data-tab="pay">${ct(re.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${U.activeTab==="settings"?"active":""}" data-tab="settings">${ct(re.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${ct(re.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const e=document.getElementById("retryNetBtn");e&&(e.onclick=()=>J.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(d=>{d.onclick=()=>J.switchTab(d.dataset.tab)});const n=document.getElementById("screenContent"),i=U.screen,o=()=>i==="home"?ln(n,J):i==="all-modules"?Ca(n,J):i==="dashboard"?Aa(n,J):i==="pay"?Ta(n,J):i==="settings"?Ra(n,J):i==="help-center"?Za(n,J):i==="invoice-create"?mi(n,J,U.params):i==="invoices"?cn(n,J,"all"):i==="retail"?cn(n,J,"retail"):i==="quotations"?ni(n,J):i==="quotation-create"?gi(n,J,U.params):i==="einvoice-setup"?Ia(n,J):i==="eway-setup"?Ea(n,J):i==="autosync-sync"?Na(n,J):i==="autosync-integration"?Pa(n,J):i==="payment-receipts"?pn(n,J,"customer","Payment Receipts"):i==="receipt-create"?un(n,J):i==="payment-made-create"?un(n,J,{partyType:"supplier"}):i==="payments-made"?pn(n,J,"supplier","Payment Made"):i==="sales-orders"?ci(n,J):i==="purchases"?Bi(n,J):i==="purchase-orders"?Ii(n,J):i==="vendor-refund-vouchers"?Ni(n,J):i==="expenses"?Pi(n,J):i==="inventory"?Ai(n,J):i==="ledgers"?Ti(n,J):i==="masters"?Di(n,J):i==="reports"?zi(n,J):i==="banking"?qi(n,J):i==="accounting"?Fi(n,J):i==="digital-signature"?Li(n,J):i==="staff"?Ri(n,J):i==="gst-filing"?Oi(n,J):i==="tax-settings"?ji(n,J):i==="restore-deleted"?Mi(n,J):xn[i]?di(n,J,xn[i]):ln(n,J),l=We;We=null,Promise.resolve(o()).then(()=>{l!==null&&(window.scrollTo(0,l),setTimeout(()=>window.scrollTo(0,l),120))}).catch(d=>{if(P((d==null?void 0:d.message)||"Failed to load screen"),!n)return;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${r((d==null?void 0:d.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${r(Z.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const u=document.getElementById("errBackBtn"),c=document.getElementById("errBack2Btn"),s=document.getElementById("errRetryBtn");u&&(u.onclick=()=>J.back()),c&&(c.onclick=()=>J.back()),s&&(s.onclick=()=>ke())})}async function Gi(){if(!document.getElementById("nbToast")){const t=document.createElement("div");t.id="nbToast",t.className="toast",document.body.appendChild(t)}}async function Wi(){Ke&&!Ke.innerHTML.trim()&&(Ke.innerHTML='<div style="min-height:100vh;background:#171022;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center"><div style="width:68px;height:68px;border-radius:18px;background:#f5c518;color:#171022;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:26px;margin-bottom:14px">NB</div><div style="font-size:20px;font-weight:800">Free Invoice by Nest Books</div><div style="font-size:12.5px;color:#f5c518;margin-top:4px;font-weight:600">GST Invoice Manager</div></div>'),await Gi(),await Zn(),/^http:\/\/192\.168\.1\.16:4173$/i.test(Z.serverUrl||"")&&(Z.serverUrl="https://nstbooks.flybirdmedia.online",await de.setServerUrl(Z.serverUrl)),Z.onUnauthorized=()=>{P("Session expired — sign in again"),pt()},Z.onNetworkChange=()=>{U.boot&&ke()};try{await nn.setStyle({style:Nt.Light}),await nn.setBackgroundColor({color:"#F5C518"})}catch{}try{Et.addListener("appStateChange",async({isActive:t})=>{if(t&&Z.token&&U.boot)try{U.boot=await C("/api/bootstrap",{timeoutMs:8e3}),ke()}catch{}}),Et.addListener("backButton",()=>{J.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{en.hide().catch(()=>{})},350),Z.token)try{U.boot=await C("/api/bootstrap",{timeoutMs:8e3}),ke()}catch(t){P((t==null?void 0:t.message)||"Please sign in"),pt()}else pt();try{await en.hide()}catch{}}Wi();export{on as E,qt as W,Se as _,Jn as b};
