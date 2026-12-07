(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const d of a)if(d.type==="childList")for(const l of d.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function n(a){const d={};return a.integrity&&(d.integrity=a.integrity),a.referrerPolicy&&(d.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?d.credentials="include":a.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function i(a){if(a.ep)return;a.ep=!0;const d=n(a);fetch(a.href,d)}})();const sn="modulepreload",on=function(e,t){return new URL(e,t).href},$e={},ft=function(t,n,i){let a=Promise.resolve();if(n&&n.length>0){const l=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));a=Promise.allSettled(n.map(r=>{if(r=on(r,i),r in $e)return;$e[r]=!0;const b=r.endsWith(".css"),p=b?'[rel="stylesheet"]':"";if(!!i)for(let g=l.length-1;g>=0;g--){const m=l[g];if(m.href===r&&(!b||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${r}"]${p}`))return;const v=document.createElement("link");if(v.rel=b?"stylesheet":sn,b||(v.as="script"),v.crossOrigin="",v.href=r,u&&v.setAttribute("nonce",u),document.head.appendChild(v),b)return new Promise((g,m)=>{v.addEventListener("load",g),v.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${r}`)))})}))}function d(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return a.then(l=>{for(const c of l||[])c.status==="rejected"&&d(c.reason);return t().catch(d)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const ln=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},i=(d,l)=>{n.platforms.set(d,l)},a=d=>{n.platforms.has(d)&&(n.currentPlatform=n.platforms.get(d))};return n.addPlatform=i,n.setPlatform=a,n},rn=e=>e.CapacitorPlatforms=ln(e),Me=rn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Me.addPlatform;Me.setPlatform;var At;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(At||(At={}));class Tt extends Error{constructor(t,n,i){super(t),this.message=t,this.code=n,this.data=i}}const dn=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},cn=e=>{var t,n,i,a,d;const l=e.CapacitorCustomPlatform||null,c=e.Capacitor||{},u=c.Plugins=c.Plugins||{},r=e.CapacitorPlatforms,b=()=>l!==null?l.name:dn(e),p=((t=r==null?void 0:r.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||b,s=()=>p()!=="web",v=((n=r==null?void 0:r.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||s,g=x=>{const _=I.get(x);return!!(_!=null&&_.platforms.has(p())||h(x))},m=((i=r==null?void 0:r.currentPlatform)===null||i===void 0?void 0:i.isPluginAvailable)||g,y=x=>{var _;return(_=c.PluginHeaders)===null||_===void 0?void 0:_.find(f=>f.name===x)},h=((a=r==null?void 0:r.currentPlatform)===null||a===void 0?void 0:a.getPluginHeader)||y,T=x=>e.console.error(x),P=(x,_,f)=>Promise.reject(`${f} does not have an implementation of "${_}".`),I=new Map,B=(x,_={})=>{const f=I.get(x);if(f)return console.warn(`Capacitor plugin "${x}" already registered. Cannot register plugins twice.`),f.proxy;const E=p(),q=h(x);let O;const R=async()=>(!O&&E in _?O=typeof _[E]=="function"?O=await _[E]():O=_[E]:l!==null&&!O&&"web"in _&&(O=typeof _.web=="function"?O=await _.web():O=_.web),O),w=(Y,G)=>{var J,Z;if(q){const Q=q==null?void 0:q.methods.find(et=>G===et.name);if(Q)return Q.rtype==="promise"?et=>c.nativePromise(x,G.toString(),et):(et,lt)=>c.nativeCallback(x,G.toString(),et,lt);if(Y)return(J=Y[G])===null||J===void 0?void 0:J.bind(Y)}else{if(Y)return(Z=Y[G])===null||Z===void 0?void 0:Z.bind(Y);throw new Tt(`"${x}" plugin is not implemented on ${E}`,At.Unimplemented)}},U=Y=>{let G;const J=(...Z)=>{const Q=R().then(et=>{const lt=w(et,Y);if(lt){const rt=lt(...Z);return G=rt==null?void 0:rt.remove,rt}else throw new Tt(`"${x}.${Y}()" is not implemented on ${E}`,At.Unimplemented)});return Y==="addListener"&&(Q.remove=async()=>G()),Q};return J.toString=()=>`${Y.toString()}() { [capacitor code] }`,Object.defineProperty(J,"name",{value:Y,writable:!1,configurable:!1}),J},H=U("addListener"),M=U("removeListener"),W=(Y,G)=>{const J=H({eventName:Y},G),Z=async()=>{const et=await J;M({eventName:Y,callbackId:et},G)},Q=new Promise(et=>J.then(()=>et({remove:Z})));return Q.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Z()},Q},tt=new Proxy({},{get(Y,G){switch(G){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return q?W:H;case"removeListener":return M;default:return U(G)}}});return u[x]=tt,I.set(x,{name:x,proxy:tt,platforms:new Set([...Object.keys(_),...q?[E]:[]])}),tt},N=((d=r==null?void 0:r.currentPlatform)===null||d===void 0?void 0:d.registerPlugin)||B;return c.convertFileSrc||(c.convertFileSrc=x=>x),c.getPlatform=p,c.handleError=T,c.isNativePlatform=v,c.isPluginAvailable=m,c.pluginMethodNoop=P,c.registerPlugin=N,c.Exception=Tt,c.DEBUG=!!c.DEBUG,c.isLoggingEnabled=!!c.isLoggingEnabled,c.platform=c.getPlatform(),c.isNative=c.isNativePlatform(),c},pn=e=>e.Capacitor=cn(e),Wt=pn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),pt=Wt.registerPlugin;Wt.Plugins;class be{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let i=!1;this.listeners[t]||(this.listeners[t]=[],i=!0),this.listeners[t].push(n);const d=this.windowListeners[t];d&&!d.registered&&this.addWindowListener(d),i&&this.sendRetainedArgumentsForEvent(t);const l=async()=>this.removeListener(t,n);return Promise.resolve({remove:l})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,i){const a=this.listeners[t];if(!a){if(i){let d=this.retainedEventArguments[t];d||(d=[]),d.push(n),this.retainedEventArguments[t]=d}return}a.forEach(d=>d(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:i=>{this.notifyListeners(n,i)}}}unimplemented(t="not implemented"){return new Wt.Exception(t,At.Unimplemented)}unavailable(t="not available"){return new Wt.Exception(t,At.Unavailable)}async removeListener(t,n){const i=this.listeners[t];if(!i)return;const a=i.indexOf(n);this.listeners[t].splice(a,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(i=>{this.notifyListeners(t,i)}))}}const Be=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ke=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class un extends be{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(i=>{if(i.length<=0)return;let[a,d]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=ke(a).trim(),d=ke(d).trim(),n[a]=d}),n}async setCookie(t){try{const n=Be(t.key),i=Be(t.value),a=`; expires=${(t.expires||"").replace("expires=","")}`,d=(t.path||"/").replace("path=",""),l=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${i||""}${a}; path=${d}; ${l};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}pt("CapacitorCookies",{web:()=>new un});const mn=async e=>new Promise((t,n)=>{const i=new FileReader;i.onload=()=>{const a=i.result;t(a.indexOf(",")>=0?a.split(",")[1]:a)},i.onerror=a=>n(a),i.readAsDataURL(e)}),bn=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(a=>a.toLocaleLowerCase()).reduce((a,d,l)=>(a[d]=e[t[l]],a),{})},vn=(e,t=!0)=>e?Object.entries(e).reduce((i,a)=>{const[d,l]=a;let c,u;return Array.isArray(l)?(u="",l.forEach(r=>{c=t?encodeURIComponent(r):r,u+=`${d}=${c}&`}),u.slice(0,-1)):(c=t?encodeURIComponent(l):l,u=`${d}=${c}`),`${i}&${u}`},"").substr(1):null,yn=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),a=bn(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(a.includes("application/x-www-form-urlencoded")){const d=new URLSearchParams;for(const[l,c]of Object.entries(e.data||{}))d.set(l,c);n.body=d.toString()}else if(a.includes("multipart/form-data")||e.data instanceof FormData){const d=new FormData;if(e.data instanceof FormData)e.data.forEach((c,u)=>{d.append(u,c)});else for(const c of Object.keys(e.data))d.append(c,e.data[c]);n.body=d;const l=new Headers(n.headers);l.delete("content-type"),n.headers=l}else(a.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class fn extends be{async request(t){const n=yn(t,t.webFetchExtra),i=vn(t.params,t.shouldEncodeUrlParams),a=i?`${t.url}?${i}`:t.url,d=await fetch(a,n),l=d.headers.get("content-type")||"";let{responseType:c="text"}=d.ok?t:{};l.includes("application/json")&&(c="json");let u,r;switch(c){case"arraybuffer":case"blob":r=await d.blob(),u=await mn(r);break;case"json":u=await d.json();break;case"document":case"text":default:u=await d.text()}const b={};return d.headers.forEach((p,s)=>{b[s]=p}),{data:u,headers:b,status:d.status,url:d.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}pt("CapacitorHttp",{web:()=>new fn});const oe=pt("App",{web:()=>ft(()=>import("./web-DdCjymGz.js"),[],import.meta.url).then(e=>new e.AppWeb)}),Se=pt("SplashScreen",{web:()=>ft(()=>import("./web-CuxIMS7_.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var le;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(le||(le={}));var Ie;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(Ie||(Ie={}));const Ee=pt("StatusBar"),Ne=pt("Network",{web:()=>ft(()=>import("./web-Ccy9LCqC.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),ve=pt("Preferences",{web:()=>ft(()=>import("./web-DosUWgNq.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function jt(e,t){const n=t==null?"":String(t);try{await ve.set({key:e,value:n})}catch{localStorage.setItem(e,n)}}async function Ut(e,t=""){try{const{value:n}=await ve.get({key:e});return n??t}catch{return localStorage.getItem(e)??t}}async function gn(e){try{await ve.remove({key:e})}catch{localStorage.removeItem(e)}}function ye(){var e,t;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((t=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&t.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const at={getServerUrl:()=>Ut("nb_server_url",ye()),setServerUrl:e=>jt("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>Ut("nb_auth_token",""),setToken:e=>jt("nb_auth_token",e),clearToken:()=>gn("nb_auth_token"),getBusinessId:()=>Ut("nb_business_id",""),setBusinessId:e=>jt("nb_business_id",e?String(e):""),getLastIdentifier:()=>Ut("nb_last_identifier",""),setLastIdentifier:e=>jt("nb_last_identifier",e||"")},j={serverUrl:ye(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function hn(){j.serverUrl=await at.getServerUrl(),j.token=await at.getToken(),j.businessId=await at.getBusinessId();try{const e=await Ne.getStatus();j.online=!!e.connected,Ne.addListener("networkStatusChange",t=>{j.online=!!t.connected,j.onNetworkChange&&j.onNetworkChange(j.online)})}catch{j.online=typeof navigator<"u"?navigator.onLine:!0}}function Vt(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${j.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function $(e,t={}){const n=j.serverUrl||ye(),i={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...t.headers||{}};j.token&&(i.Authorization=`Bearer ${j.token}`),j.businessId&&(i["X-Business-Id"]=String(j.businessId));const a=Number(t.timeoutMs||15e3),d=new AbortController,l=setTimeout(()=>d.abort(),a);let c;try{c=await fetch(`${n}${e}`,{cache:"no-store",...t,headers:i,signal:d.signal})}catch(r){throw(r==null?void 0:r.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(l)}const u=await c.json().catch(()=>({}));if(c.status===401&&!t.skipAuthRedirect)throw j.token="",await at.clearToken(),j.onUnauthorized&&j.onUnauthorized(),new Error(u.error||"Session expired. Please sign in again.");if(!c.ok)throw new Error(u.error||`Request failed (${c.status})`);return u}async function xn(e){const t=String(e||"").trim().replace(/\/+$/,""),n=new AbortController,i=setTimeout(()=>n.abort(),1e4);try{const a=await fetch(`${t}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}catch(a){throw(a==null?void 0:a.name)==="AbortError"?new Error("Connection timed out (10s)"):a}finally{clearTimeout(i)}}const wn=pt("Browser",{web:()=>ft(()=>import("./web-DrTcgvVS.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),_n=pt("Share",{web:()=>ft(()=>import("./web-B0QZUHVG.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var re;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(re||(re={}));var Pe;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(Pe||(Pe={}));const $n=pt("Filesystem",{web:()=>ft(()=>import("./web-CVleLn2X.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var _t;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(_t||(_t={}));var Rt;(function(e){e.Rear="REAR",e.Front="FRONT"})(Rt||(Rt={}));var de;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(de||(de={}));class je extends be{async getPhoto(t){return new Promise(async(n,i)=>{if(t.webUseInput||t.source===_t.Photos)this.fileInputExperience(t,n,i);else if(t.source===_t.Prompt){let a=document.querySelector("pwa-action-sheet");a||(a=document.createElement("pwa-action-sheet"),document.body.appendChild(a)),a.header=t.promptLabelHeader||"Photo",a.cancelable=!1,a.options=[{title:t.promptLabelPhoto||"From Photos"},{title:t.promptLabelPicture||"Take Picture"}],a.addEventListener("onSelection",async d=>{d.detail===0?this.fileInputExperience(t,n,i):this.cameraExperience(t,n,i)})}else this.cameraExperience(t,n,i)})}async pickImages(t){return new Promise(async(n,i)=>{this.multipleFileInputExperience(n,i)})}async cameraExperience(t,n,i){if(customElements.get("pwa-camera-modal")){const a=document.createElement("pwa-camera-modal");a.facingMode=t.direction===Rt.Front?"user":"environment",document.body.appendChild(a);try{await a.componentOnReady(),a.addEventListener("onPhoto",async d=>{const l=d.detail;l===null?i(new Tt("User cancelled photos app")):l instanceof Error?i(l):n(await this._getCameraPhoto(l,t)),a.dismiss(),document.body.removeChild(a)}),a.present()}catch{this.fileInputExperience(t,n,i)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(t,n,i)}fileInputExperience(t,n,i){let a=document.querySelector("#_capacitor-camera-input");const d=()=>{var l;(l=a.parentNode)===null||l===void 0||l.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input",a.type="file",a.hidden=!0,document.body.appendChild(a),a.addEventListener("change",l=>{const c=a.files[0];let u="jpeg";if(c.type==="image/png"?u="png":c.type==="image/gif"&&(u="gif"),t.resultType==="dataUrl"||t.resultType==="base64"){const r=new FileReader;r.addEventListener("load",()=>{if(t.resultType==="dataUrl")n({dataUrl:r.result,format:u});else if(t.resultType==="base64"){const b=r.result.split(",")[1];n({base64String:b,format:u})}d()}),r.readAsDataURL(c)}else n({webPath:URL.createObjectURL(c),format:u}),d()}),a.addEventListener("cancel",l=>{i(new Tt("User cancelled photos app")),d()})),a.accept="image/*",a.capture=!0,t.source===_t.Photos||t.source===_t.Prompt?a.removeAttribute("capture"):t.direction===Rt.Front?a.capture="user":t.direction===Rt.Rear&&(a.capture="environment"),a.click()}multipleFileInputExperience(t,n){let i=document.querySelector("#_capacitor-camera-input-multiple");const a=()=>{var d;(d=i.parentNode)===null||d===void 0||d.removeChild(i)};i||(i=document.createElement("input"),i.id="_capacitor-camera-input-multiple",i.type="file",i.hidden=!0,i.multiple=!0,document.body.appendChild(i),i.addEventListener("change",d=>{const l=[];for(let c=0;c<i.files.length;c++){const u=i.files[c];let r="jpeg";u.type==="image/png"?r="png":u.type==="image/gif"&&(r="gif"),l.push({webPath:URL.createObjectURL(u),format:r})}t({photos:l}),a()}),i.addEventListener("cancel",d=>{n(new Tt("User cancelled photos app")),a()})),i.accept="image/*",i.click()}_getCameraPhoto(t,n){return new Promise((i,a)=>{const d=new FileReader,l=t.type.split("/")[1];n.resultType==="uri"?i({webPath:URL.createObjectURL(t),format:l,saved:!1}):(d.readAsDataURL(t),d.onloadend=()=>{const c=d.result;n.resultType==="dataUrl"?i({dataUrl:c,format:l,saved:!1}):i({base64String:c.split(",")[1],format:l,saved:!1})},d.onerror=c=>{a(c)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new je;const Bn=pt("Camera",{web:()=>new je}),o=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),V=()=>new Date().toISOString().slice(0,10);function Bt(e,t){const n=new Date(e||V());return n.setDate(n.getDate()+Number(t||0)),n.toISOString().slice(0,10)}function S(e,t="₹"){const n=Number(e||0),i=n<0?"-":"",a=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${i}${t}${a}`}function ht(e,t="₹"){const n=Number(e||0);return n===0?`${t}0`:S(n,t)}function L(e){if(!e)return"-";const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}-${t[2]}-${t[1]}`:String(e)}function mt(e){const t=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(t)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(t)?"chip chip-cancelled":["draft"].includes(t)?"chip chip-draft":"chip chip-unpaid"}let Ce;function k(e){const t=document.getElementById("nbToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(Ce),Ce=setTimeout(()=>t.classList.remove("show"),2600))}function X(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function D({title:e="",html:t="",center:n=!1,onOpen:i=null}){C();const a=document.createElement("div");a.id="nbSheetBackdrop",a.className=`sheet-backdrop ${n?"center":""}`,a.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${o(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${t}</div>
    </div>`,a.addEventListener("click",l=>{l.target===a&&C()}),document.body.appendChild(a);const d=document.getElementById("nbSheetCloseBtn");return d&&(d.onclick=C),i&&i(a),a}function C(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function Dt({title:e,message:t,confirmLabel:n="Confirm",danger:i=!1}){return new Promise(a=>{D({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${o(t)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${i?"btn-danger":"btn-dark"}" id="nbConfirmOk">${o(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{C(),a(!1)},document.getElementById("nbConfirmOk").onclick=()=>{C(),a(!0)}}})})}async function ct(e){var t;if(e)try{if(/^(tel:|mailto:|upi:)/i.test(e)){if((t=window.NestBooksNative)!=null&&t.openExternal){window.NestBooksNative.openExternal(e);return}window.location.href=e;return}await wn.open({url:e})}catch{window.open(e,"_blank")}}function bt(e,t="Nest Books Document"){var i;if((i=window.NestBooksNative)!=null&&i.printHtml){window.NestBooksNative.printHtml(e,t);return}const n=window.open("","_blank");n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),300)):k("Print preview opened")}function xt(e="invoice",t="",n=""){return`${([e,t,n].map(d=>String(d||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function wt(e="",t=""){const n=String(e||t||"Customer").trim(),i=String(t||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${i} - GST Invoice Manager.`}async function kn(e){var d;const[{jsPDF:t},n]=await Promise.all([ft(()=>import("./jspdf.es.min-ToEXUIaC.js").then(l=>l.j),[],import.meta.url),ft(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),i=n.default||n,a=document.createElement("iframe");a.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(a);try{await new Promise(B=>{let N=!1;const x=()=>{N||(N=!0,B())};a.onload=x;const _=a.contentDocument;_&&(_.open(),_.write(e),_.close()),setTimeout(x,180)});const l=a.contentDocument,c=Array.from((l==null?void 0:l.images)||[]);c.length&&await Promise.race([Promise.all(c.map(B=>B.complete?Promise.resolve():new Promise(N=>{B.onload=N,B.onerror=N}))),new Promise(B=>setTimeout(B,1500))]),await new Promise(B=>setTimeout(B,60));const u=(l==null?void 0:l.querySelector(".sheet"))||(l==null?void 0:l.body),r=Math.max((u==null?void 0:u.scrollHeight)||1123,((d=l==null?void 0:l.body)==null?void 0:d.scrollHeight)||1123);a.style.height=`${r+40}px`;const b=await i(u,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:r+40}),p=new t({orientation:"portrait",unit:"pt",format:"a4"}),s=p.internal.pageSize.getWidth(),v=p.internal.pageSize.getHeight(),g=16,m=s-g*2,y=v-g*2,h=Math.floor(b.width*y/m);let T=0,P=0;for(;T<b.height;){const B=Math.min(h,b.height-T),N=document.createElement("canvas");N.width=b.width,N.height=B;const x=N.getContext("2d");x.fillStyle="#ffffff",x.fillRect(0,0,N.width,N.height),x.drawImage(b,0,T,b.width,B,0,0,b.width,B),P>0&&p.addPage();const _=B*m/b.width;p.addImage(N.toDataURL("image/jpeg",.94),"JPEG",g,g,m,_,void 0,"FAST"),T+=B,P+=1}const I=p.output("datauristring");return String(I||"").split(",")[1]||""}finally{a.remove()}}async function st({html:e,filename:t="invoice.pdf",title:n="Invoice PDF",text:i="",phone:a="",preferWhatsApp:d=!1}){var l;try{k("Generating PDF...");const c=t.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),u=await kn(e);if(!u)throw new Error("Empty PDF output");if((l=window.NestBooksNative)!=null&&l.sharePdfBase64){window.NestBooksNative.sharePdfBase64(u,c,i||"",a||"",!!d);return}try{const r=await $n.writeFile({path:c,data:u,directory:re.Cache});await _n.share({title:n,text:i,url:r.uri,dialogTitle:d?"Send PDF via WhatsApp":n});return}catch{const r=atob(u),b=new Uint8Array(r.length);for(let g=0;g<r.length;g+=1)b[g]=r.charCodeAt(g);const p=new Blob([b],{type:"application/pdf"}),s=URL.createObjectURL(p),v=document.createElement("a");v.href=s,v.download=c,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>URL.revokeObjectURL(s),5e3),d?Qt(i||n,a):k(`Saved ${c}`)}}catch(c){k((c==null?void 0:c.message)||"Could not create PDF, sharing text instead"),d&&Qt(i||n,a)}}function Qt(e,t=""){const n=String(t||"").replace(/\D/g,""),i=n.length===10?`91${n}`:n,a=i?`https://wa.me/${i}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;ct(a)}function Ue({to:e="",subject:t="",body:n=""}){const i=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`;ct(i)}async function fe(){try{const e=await Bn.getPhoto({quality:75,allowEditing:!1,resultType:de.DataUrl,source:_t.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var a;const n=(a=t.files)==null?void 0:a[0];if(!n)return e(null);const i=new FileReader;i.onload=()=>e({dataBase64:i.result,filename:n.name}),i.readAsDataURL(n)},t.click()})}}function St(e,t){if(!t||t==="all")return!0;if(!e)return!1;const n=String(e).slice(0,10),i=V();return t==="today"?n===i:t==="month"?n.slice(0,7)===i.slice(0,7):t==="30d"?n>=Bt(i,-30):!0}function $t({title:e="Select",items:t=[],labelFn:n=l=>l.name||"",subFn:i=()=>"",placeholder:a="Type to search...",onSelect:d}){const l=document.getElementById("nbPickerBackdrop");l&&l.remove();const c=document.createElement("div");c.id="nbPickerBackdrop",c.className="sheet-backdrop",c.style.zIndex="10002",c.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${o(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${o(a)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(c);const u=()=>c.remove();c.addEventListener("click",s=>{s.target===c&&u()}),document.getElementById("nbPickerCloseBtn").onclick=u;const r=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function p(s=""){const v=s.trim().toLowerCase(),g=t.filter(m=>v?`${n(m)} ${i(m)}`.toLowerCase().includes(v):!0).slice(0,60);r.innerHTML=g.length?g.map((m,y)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${y}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${o(n(m))}</div>
          ${i(m)?`<div class="text-xs muted">${o(i(m))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',r.querySelectorAll(".nb-pick-item").forEach(m=>{m.onclick=()=>{const y=g[Number(m.dataset.idx)];u(),y&&d&&d(y)}})}b.oninput=s=>p(s.target.value),p(""),setTimeout(()=>b.focus(),50)}const Sn=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,In=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,En=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,Nn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,Pn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,Cn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,Tn=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,An=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Dn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,qn=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,Fn=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,Rn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,On=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,Ln=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,zn=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Mn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,jn=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,Un=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Hn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Gn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,Wn=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,A={invoices:Sn,retail:In,quotation:En,einvoice:Nn,eway:Pn,autosync:Cn,proforma:Tn,receipts:An,debitnote:Dn,creditnote:qn,challan:Fn,purchases:Rn,paymentsMade:On,digitalSign:Ln,inventory:zn,ledgers:Mn,reports:jn,expenses:Un,jobWork:Hn,payShop:Gn,payTax:Wn};function Jt(e,t){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${t}"></div>`}function ne(e,t){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${t}"></div>`}function vt(e,t="#EFF6FF",n="#2563EB",i=""){return`<div class="tile-icon ${i}" style="background:${t};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const K={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',trashRestore:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},ce="1.0.9",dt={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Vn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],qt=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],ee=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],zt=[0,5,12,18,28];function Qn(e,{onLoginSuccess:t}){let n="login";async function i(){const a=await at.getLastIdentifier();e.innerHTML=`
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
                  <input class="input" name="identifier" value="${o(a||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${o(j.serverUrl)}</strong><br>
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
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",i()},document.getElementById("tabRegBtn").onclick=()=>{n="register",i()},document.getElementById("serverCfgBtn").onclick=()=>He(i);const d=document.getElementById("loginForm");d&&(d.onsubmit=async c=>{var r;c.preventDefault();const u=document.getElementById("loginSubmitBtn");u.disabled=!0,u.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(d).entries()),p=await $("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});j.token=p.token,j.businessId=String(((r=p.user)==null?void 0:r.business_id)||""),await at.setToken(p.token),await at.setBusinessId(j.businessId),await at.setLastIdentifier(b.identifier),k(`Welcome, ${p.user.name}`),await t()}catch(b){k(b.message)}finally{u.disabled=!1,u.textContent="Sign In to Nest Books"}});const l=document.getElementById("registerForm");l&&(l.onsubmit=async c=>{var r;c.preventDefault();const u=document.getElementById("regSubmitBtn");u.disabled=!0,u.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(l).entries()),p=await $("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});j.token=p.token,j.businessId=String(((r=p.user)==null?void 0:r.business_id)||""),await at.setToken(p.token),await at.setBusinessId(j.businessId),await at.setLastIdentifier(b.email||b.mobile),k("Account created"),await t()}catch(b){k(b.message)}finally{u.disabled=!1,u.textContent="Create Nest Books Account"}})}i()}function He(e=null){D({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${o(j.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Vn.map(t=>`<button type="button" class="filter-chip srv-preset" data-url="${o(t.url)}">${o(t.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const t=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(i=>{i.onclick=()=>{t.value=i.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const i=await xn(t.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${o(i.version||"1.0.0")})</span>`}catch(i){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${o(i.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const i=t.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(i))return k("Enter a valid http:// or https:// URL");j.serverUrl=i,await at.setServerUrl(i),C(),k("Server URL saved"),e&&e()}}})}function Mt(e,t="einvoice"){var i,a;const n=((a=(i=e.boot)==null?void 0:i.business)==null?void 0:a.id)||"1";return t==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function Ge(e){try{return!!localStorage.getItem(Mt(e,"einvoice"))}catch{return!1}}function We(e){try{return!!localStorage.getItem(Mt(e,"eway"))}catch{return!1}}function Ot(){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{C(),ct(dt.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{C(),ct(dt.whatsappUrl)}}})}function Ve(e,{title:t,targetScreen:n}){D({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${t}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${A.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${A.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{C(),e.navigate(n)}}})}function Qe(e){Ve(e,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Je(e){Ve(e,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function pe(e,t,n,i){return`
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
        <input class="input p-user" value="${o(i)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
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
    </form>`}function Ye(e,t,n,i,a){document.getElementById("portalBackBtn").onclick=()=>t.back(),document.getElementById("portalHelpBtn").onclick=()=>Ot(),e.querySelectorAll(".p-call-help").forEach(d=>{d.onclick=()=>Ot()}),e.querySelectorAll(".p-toggle-pass").forEach(d=>{d.onclick=()=>{const l=d.parentElement.querySelector(".p-pass");l&&(l.type=l.type==="password"?"text":"password")}}),e.querySelectorAll(".portal-login-form").forEach(d=>{d.onsubmit=l=>{l.preventDefault();const c=d.querySelector(".p-gstin").value.trim().toUpperCase(),u=d.querySelector(".p-user").value.trim(),r=d.querySelector(".p-pass").value;if(c.length<15)return k("Enter a valid 15-character GSTIN");if(!u||!r)return k("Enter Username and Password");localStorage.setItem(Mt(t,n),JSON.stringify({gstin:c,username:u,linkedAt:new Date().toISOString()})),k(a),t.navigate(i)}})}function Jn(e,t){var a;const n=((a=t.boot)==null?void 0:a.business)||{};let i={};try{i=JSON.parse(localStorage.getItem(Mt(t,"einvoice"))||"{}")}catch{i={}}e.innerHTML=`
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
        ${pe("einv","E-Invoice System Login",i.gstin||n.gstin||"",i.username||"")}
      </div>
    </div>`,Ye(e,t,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function Yn(e,t){var d;const n=((d=t.boot)==null?void 0:d.business)||{};let i={};try{i=JSON.parse(localStorage.getItem(Mt(t,"eway"))||"{}")}catch{i={}}const a=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];e.innerHTML=`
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
        ${pe("ewb1","E-way Bill System Login",i.gstin||n.gstin||"",i.username||"")}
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
          ${a.map(([l,c,u,r])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${r?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${r}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${u};display:grid;place-items:center;font-size:28px">${l}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${c}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${pe("ewb2","E-way Bill System Login",i.gstin||n.gstin||"",i.username||"")}
      </div>
    </div>`,Ye(e,t,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function Ke(e=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${e?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${o(e)}</div>`:""}
      </div>
    </div>`}function Kn(e,t){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];e.innerHTML=`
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
          ${Ke()}
          <h2 style="margin:6px 0 6px;font-size:18px;font-weight:700;color:#111827">Bharat Connect Sync</h2>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            Send Invoices Instantly and Sync Real-Time Status Updates
          </p>

          <div style="display:flex;flex-direction:column;gap:18px">
            ${n.map(([i,a,d])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${i}</div>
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>t.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Ot(),document.getElementById("bcSetupNowBtn").onclick=()=>t.navigate("autosync-integration")}function Zn(e,t){var c,u;const n=((c=t.boot)==null?void 0:c.business)||{},i=((u=t.boot)==null?void 0:u.current_user)||{},a=n.phone||i.mobile||i.email||"Business Account";e.innerHTML=`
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
          ${Ke("For Business")}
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
              <div style="font-size:15px;font-weight:700;color:#111827">${o(a)}</div>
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>t.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Ot(),document.getElementById("bcTermsLink").onclick=r=>{r.preventDefault(),r.stopPropagation(),D({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>C()}})};const d=document.getElementById("bcAgreeChk"),l=document.getElementById("bcProceedBtn");d.onchange=()=>{l.disabled=!d.checked,l.style.opacity=d.checked?"1":"0.55"},l.onclick=async()=>{if(d.checked){l.disabled=!0,l.textContent="Connecting...";try{await $("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await t.reloadBoot(),k("Bharat Connect Autosync enabled"),t.navigate("tax-settings")}catch(r){k(r.message||"Could not enable Autosync"),l.disabled=!1,l.textContent="Proceed"}}}}async function Te(e,t){var c,u,r,b,p;const n=((c=t.boot)==null?void 0:c.business)||{},i=!!(n.gstin||"").trim(),a=[{label:"e-Invoice",screen:"module-einvoice",img:A.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:A.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:A.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:A.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:A.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:A.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:A.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:A.challan}],d=[{label:"Purchases",screen:"purchases",img:A.purchases},{label:"Payments Made",screen:"payments-made",img:A.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:A.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:A.inventory},{label:"Ledgers",screen:"ledgers",img:A.ledgers},{label:"Reports",screen:"reports",img:A.reports},{label:"Expenses",screen:"expenses",img:A.expenses},{label:"Job Work",screen:"module-job-work",img:A.jobWork,badge:"New"}];let l=null;try{l=await $("/api/dashboard")}catch{l=null}e.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${o(n.name||"Nest Books")}</span>
          </div>
          <div class="gst-status-pill ${i?"reg":"unreg"}">
            ${i?`GST · ${o(n.gstin)}`:"Unregistered"}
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
          ${ne(A.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${ne(A.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${ne(A.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${a.map(s=>`
            <button type="button" class="action-tile" data-nav="${s.screen}">
              ${s.badge?`<span class="badge-new">${s.badge}</span>`:""}
              ${Jt(s.img,o(s.label))}
              <span class="tile-label">${o(s.label)}</span>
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
          ${d.map(s=>`
            <button type="button" class="action-tile" data-nav="${s.screen}">
              ${s.badge?`<span class="badge-new">${s.badge}</span>`:""}
              ${Jt(s.img,o(s.label))}
              <span class="tile-label">${o(s.label)}</span>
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
          <div class="kpi-pill"><span>You Will Receive</span><strong>${l?ht(((u=l.kpis)==null?void 0:u.receivables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>You Will Pay</span><strong>${l?ht(((r=l.kpis)==null?void 0:r.payables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${l?ht(((b=l.kpis)==null?void 0:b.cash_bank)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${l?ht(((p=l.kpis)==null?void 0:p.gst_payable)??0):"—"}</strong></div>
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
  `,document.getElementById("openDrawerBtn").onclick=()=>t.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>Yt(t),document.getElementById("topCreateInvBtn").onclick=()=>t.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>t.navigate("invoice-create"),e.querySelectorAll("[data-nav]").forEach(s=>{s.onclick=()=>{const v=s.dataset.nav;if(v==="module-einvoice"&&!Ge(t)){Qe(t);return}if(v==="module-eway-bill"&&!We(t)){Je(t);return}t.navigate(v)}})}function Xn(e,t){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",A.invoices],["Retail Invoices","retail",A.retail],["Quotations","quotations",A.quotation],["Proforma Invoices","module-proforma",A.proforma],["Delivery Challans","module-delivery-challans",A.challan],["Payment Receipts","payment-receipts",A.receipts],["Credit Notes","module-credit-notes",A.creditnote],["Sales Debit Notes","module-sales-debit-note",A.debitnote],["Sales Orders","sales-orders",A.invoices],["e-Invoice","module-einvoice",A.einvoice],["e-Way Bills","module-eway-bill",A.eway],["Export Invoices","module-export-invoice",A.proforma],["Recurring Invoices","module-recurring-invoices",A.autosync],["Refund Vouchers","module-refund-vouchers",A.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",A.purchases],["Purchase Orders","purchase-orders",A.purchases],["Debit Notes","module-debit-notes",A.debitnote],["Payments Made","payments-made",A.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",A.paymentsMade],["Expenses","expenses",A.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",A.reports],["Inventory & Stock","inventory",A.inventory],["Party Ledgers","ledgers",A.ledgers],["Masters (Party & Item)","masters",A.retail],["Banking & Cash","banking",A.expenses],["Accounting","accounting",A.ledgers],["Financial Reports","reports",A.reports],["Job Work","module-job-work",A.jobWork],["Digital Signature","digital-signature",A.digitalSign],["Manage Staff","staff",A.paymentsMade],["GST Filing","gst-filing",A.einvoice],["Restore Deleted Docs","restore-deleted",A.autosync]]}];e.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${n.map(i=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${o(i.title)}</h2>
          <div class="action-grid-3">
            ${i.items.map(([a,d,l])=>`
              <button type="button" class="action-tile" data-nav="${d}">
                ${Jt(l,o(a))}
                <span class="tile-label">${o(a)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>t.back(),e.querySelectorAll("[data-nav]").forEach(i=>{i.onclick=()=>{const a=i.dataset.nav;if(a==="module-einvoice"&&!Ge(t)){Qe(t);return}if(a==="module-eway-bill"&&!We(t)){Je(t);return}t.navigate(a)}})}function Yt(e){var i,a,d;const t=((i=e.boot)==null?void 0:i.businesses)||[],n=(d=(a=e.boot)==null?void 0:a.business)==null?void 0:d.id;D({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${t.map(l=>`
          <button type="button" class="doc-card switch-biz-row" data-id="${l.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${l.id===n?"#171022":"#e5e7eb"}">
            <div>
              <div class="fw-700">${o(l.name)}</div>
              <div class="text-xs muted">${o(l.state||"India")} · ${l.gstin?o(l.gstin):"Unregistered"}</div>
            </div>
            ${l.id===n?'<span class="chip chip-paid">Active</span>':'<span class="text-xs fw-700" style="color:#2563eb">Select</span>'}
          </button>
        `).join("")}
      </div>
      <details>
        <summary style="font-weight:700;color:#2563eb;cursor:pointer;padding:6px 0">+ Create New Company</summary>
        <form id="addCompanyForm" style="margin-top:10px">
          <div class="field"><label>Business Name</label><input class="input" name="name" required></div>
          <div class="row-2">
            <div class="field"><label>State</label><select class="select" name="state">${qt.map(l=>`<option ${l==="Maharashtra"?"selected":""}>${o(l)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(c=>{c.onclick=async()=>{const u=Number(c.dataset.id);await $("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:u})}).catch(()=>{}),j.businessId=String(u),await at.setBusinessId(j.businessId),C(),k("Switched active business"),await e.reloadBoot(),e.rerender()}});const l=document.getElementById("addCompanyForm");l&&(l.onsubmit=async c=>{c.preventDefault();const u=Object.fromEntries(new FormData(l).entries()),r=await $("/api/businesses",{method:"POST",body:JSON.stringify(u)});j.businessId=String(r.id),await at.setBusinessId(j.businessId),C(),k("New business created"),await e.reloadBoot(),e.rerender()})}})}async function ta(e,t){let n="fy",i="sales",a="2026-04-01",d=V();function l(b){n=b;const p=V();b==="month"?(a=`${p.slice(0,7)}-01`,d=p):b==="30d"?(a=Bt(p,-30),d=p):(a="2026-04-01",d=p),c()}async function c(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>t.back();try{const b=await $(`/api/dashboard?from=${encodeURIComponent(a)}&to=${encodeURIComponent(d)}`),p=b.kpis||{},s=b.trend||[];r(b,p,s)}catch(b){k(b.message)}}function u(b,p){const s=b.map(T=>Number(T[p]||0)),v=Math.max(1,...s),g=320,m=130,y=Math.max(12,Math.floor((g-24)/Math.max(1,b.length))-6),h=b.map((T,P)=>{const I=14+P*((g-28)/Math.max(1,b.length)),B=Math.max(3,Number(T[p]||0)/v*86),N=98-B,x=p==="sales"?"#f5c518":p==="purchases"?"#2563eb":p==="collections"?"#16a34a":"#ea580c";return`<rect x="${I.toFixed(1)}" y="${N.toFixed(1)}" width="${y}" height="${B.toFixed(1)}" rx="4" fill="${x}" />
              <text x="${(I+y/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${o((T.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${g} ${m}" style="width:100%;height:140px;display:block">${h}</svg>`}function r(b,p,s){const v=b.outstanding_receivables||[],g=b.outstanding_payables||[],m=s.reduce((P,I)=>P+Number(I.sales||0),0),y=s.reduce((P,I)=>P+Number(I.purchases||0),0),h=s.reduce((P,I)=>P+Number(I.collections||0),0),T=s.reduce((P,I)=>P+Number(I.expenses||0),0);e.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${L(a)} → ${L(d)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${S(p.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${S(p.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${S(p.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${S(p.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${ht(p.sales??m)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${ht(p.purchases??y)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${ht(p.collections??h)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${ht(p.expenses??T)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(P=>`<button type="button" class="filter-chip ${i===P?"active":""}" data-trend="${P}">${P[0].toUpperCase()+P.slice(1)}</button>`).join("")}
          </div>
          ${s.length?u(s,i):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${v.length})</h2>
          ${v.length?v.slice(0,6).map(P=>`
            <div class="list-row">
              <div><div class="fw-700">${o(P.customer_name||P.number)}</div><div class="text-xs muted">${o(P.number)} · Due ${L(P.due_date)}</div></div>
              <strong style="color:#16a34a">${S(P.balance??P.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${g.length})</h2>
          ${g.length?g.slice(0,6).map(P=>`
            <div class="list-row">
              <div><div class="fw-700">${o(P.supplier_name||P.number)}</div><div class="text-xs muted">${o(P.number)} · ${L(P.purchase_date)}</div></div>
              <strong style="color:#dc2626">${S(P.balance??P.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>t.back(),document.getElementById("dashRefreshBtn").onclick=c,e.querySelectorAll("[data-range]").forEach(P=>{P.onclick=()=>l(P.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(P=>{P.onclick=()=>{i=P.dataset.trend,r(b,p,s)}})}c()}async function ea(e,t){let n="overview";async function i(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${X(4)}</div>`;try{const[d,l,c,u]=await Promise.all([$("/api/payments"),$("/api/invoices"),$("/api/purchases"),$("/api/dashboard")]);a(d,l,c,u)}catch(d){k(d.message)}}function a(d,l,c,u){var q,O,R;const r=((q=t.boot)==null?void 0:q.business)||{},b=d.filter(w=>w.party_type==="customer"),p=d.filter(w=>w.party_type==="supplier"),s=l.filter(w=>Number(w.grand_total)>Number(w.paid_amount||0)&&w.status!=="Cancelled"),v=c.filter(w=>Number(w.grand_total)>Number(w.paid_amount||0)),g=b.reduce((w,U)=>w+Number(U.amount||0),0),m=p.reduce((w,U)=>w+Number(U.amount||0),0),y=Number(((O=u==null?void 0:u.kpis)==null?void 0:O.gst_payable)??((R=u==null?void 0:u.cards)==null?void 0:R.gstToPay)??0),h=[["Credit Card Bill...","Business Card Bill",K.wallet],["Mobile Prepaid","Prepaid Plans",K.billPhonePre],["Mobile Postpaid","Monthly Postpaid",K.billPhonePost],["FASTag","Fleet Tolls",K.truck],["Electricity","Office Power Utility",K.bulb],["Insurance (Health /...","Business & Health Cover",K.shield],["DTH","TV Services",K.dish],["Broadband Postpaid","Internet / Leased Line",K.router]];e.innerHTML=`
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
                <div class="text-xs muted" style="margin-top:4px">Paid: ${S(m)}</div>
              </div>
              <img src="${A.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${S(y)}</div>
              </div>
              <img src="${A.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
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
              ${h.map(([w,U,H])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${o(w)}" data-desc="${o(U)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${H}</svg>
                  </div>
                  <span class="tile-label">${o(w)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${S(g)} · Due: ${s.length} invoices</div>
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
                <div><div style="font-size:11px;font-weight:800;color:#111827">${o(r.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
                <span style="background:#f5c518;color:#111827;font-size:8px;font-weight:800;padding:3px 6px;border-radius:4px">+ Create</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${A.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${A.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${A.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${A.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${A.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${A.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${A.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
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
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${s.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${d.length?d.map(w=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${o(w.party_name||"-")} <span class="chip ${w.party_type==="customer"?"chip-paid":"chip-unpaid"}">${w.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${L(w.payment_date)} · ${o(w.payment_mode||w.mode||"Bank")} ${w.reference?`· Ref: ${o(w.reference)}`:""}</div>
                </div>
                <strong style="color:${w.party_type==="customer"?"#16a34a":"#dc2626"}">${S(w.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${d.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${s.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${s.length})</h2>
            ${s.length?s.map(w=>{const U=Number(w.grand_total)-Number(w.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${o(w.customer_name)}</div>
                    <div class="text-xs muted">${o(w.number)} · Total ${S(w.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${S(U)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${w.id}" data-cid="${w.customer_id}" data-due="${U}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${v.length})</h2>
            ${v.length?v.map(w=>{const U=Number(w.grand_total)-Number(w.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${o(w.supplier_name)}</div>
                    <div class="text-xs muted">${o(w.number)} · ${L(w.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${S(U)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${w.supplier_id}" data-due="${U}" data-id="${w.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>yt("customer",{},i,t);const T=document.getElementById("payProfileBtn");T&&(T.onclick=()=>t.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(w=>{w.onclick=()=>{n=w.dataset.tab,a(d,l,c,u)}});const P=document.getElementById("openPayHistoryTab");P&&(P.onclick=()=>{n="history",a(d,l,c,u)});const I=document.getElementById("actBizPayBtn");I&&(I.onclick=()=>yt("supplier",{},i,t));const B=document.getElementById("actCollectBtn");B&&(B.onclick=()=>yt("customer",{},i,t));const N=document.getElementById("actPayLinkBtn");N&&(N.onclick=()=>na(r,s));const x=document.getElementById("actTaxBtn");x&&(x.onclick=()=>t.navigate("gst-filing"));const _=document.getElementById("promoCreateInvBtn");_&&(_.onclick=()=>t.navigate("invoice-create"));const f=(w,U)=>{D({title:`${w} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${o(w)} (${o(U)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},E=document.getElementById("bbpsFeeInfoBtn");E&&(E.onclick=()=>f("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(w=>{w.onclick=()=>f(w.dataset.service,w.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(w=>{w.onclick=()=>yt("customer",{party_id:w.dataset.cid,document_id:w.dataset.id,amount:w.dataset.due},i,t)}),e.querySelectorAll(".pay-sup-btn").forEach(w=>{w.onclick=()=>yt("supplier",{party_id:w.dataset.sid,document_id:w.dataset.id,amount:w.dataset.due},i,t)})}i()}function yt(e,t={},n,i){var d,l;const a=e==="customer"?((d=i.boot)==null?void 0:d.customers)||[]:((l=i.boot)==null?void 0:l.suppliers)||[];D({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${e==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${a.map(c=>`<option value="${c.id}" ${String(c.id)===String(t.party_id||"")?"selected":""}>${o(c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${o(t.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${V()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const c=document.getElementById("nbRecordPayForm");c.onsubmit=async u=>{u.preventDefault();const r=Object.fromEntries(new FormData(c).entries());r.party_type=e,t.document_id&&(r.document_id=Number(t.document_id)),await $("/api/payments",{method:"POST",body:JSON.stringify(r)}),C(),k("Payment saved & synced"),n&&n()}}})}function na(e,t){const n=(e.upi_id||"").trim();D({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${o(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${t.map(i=>`<option value="${Number(i.grand_total)-Number(i.paid_amount||0)}" data-no="${o(i.number)}">${o(i.number)} · ${o(i.customer_name)} (${S(Number(i.grand_total)-Number(i.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const i=document.getElementById("closeUpiMissing");if(i){i.onclick=C;return}const a=document.getElementById("upiInvSel"),d=document.getElementById("upiAmtInput");a.onchange=()=>{a.value&&(d.value=Number(a.value).toFixed(2))};const l=()=>{const c=Number(d.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${c}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!d.value)return k("Enter amount");const c=l();Qt(`Hello, please pay ₹${d.value} to ${e.name} via UPI ID ${n}.
UPI Link: ${c}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!d.value)return k("Enter amount");ct(l())}}})}async function aa(e,t){var l,c;const n=((l=t.boot)==null?void 0:l.business)||{},i=((c=t.boot)==null?void 0:c.current_user)||{},a=Vt(n.logo_url),d=[["Invoices","invoice",A.invoices,""],["Quotations","quotation",A.quotation,""],["Purchases","purchase",A.purchases,""],["E-Invoices","einvoice",A.einvoice,"Setup"],["eWay Bills","ewaybill",A.eway,"Setup"],["Debit Note","debit-note",A.debitnote,""],["Credit Note","credit-note",A.creditnote,""],["Payment Receipts","payment-receipt",A.receipts,""],["Delivery Challan","delivery-challan",A.challan,""]];e.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${o(i.name||"Owner")} · ${o(i.role||"Owner")}</div>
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
          ${a?`<img src="${o(a)}" alt="${o(n.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${o(n.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${o(i.email||i.mobile||"Account")})</span></span><span>›</span></button>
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
          ${d.map(([u,r,b,p])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${r}" data-label="${o(u)}">
              ${p?`<span class="badge-new">${p}</span>`:""}
              ${Jt(b,o(u))}
              <span class="tile-label">${o(u)}</span>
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
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>Yt(t),document.getElementById("setCompanyBtn").onclick=()=>Yt(t),document.getElementById("editBizProfileBtn").onclick=()=>ae(t),document.getElementById("addMoreBizBtn").onclick=()=>ae(t,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const u=await fe();if(u)try{const r=await $("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:u.dataBase64,folder:"logos",filename:u.filename})});await $("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:r.url})}),k("Company logo updated & synced"),await t.reloadBoot(),t.rerender()}catch(r){k(r.message)}},document.getElementById("setProfileBtn").onclick=()=>D({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${o(i.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${o(i.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${o(i.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${o(i.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${o(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>ae(t)}}),document.getElementById("setPasswordBtn").onclick=()=>ia(),document.getElementById("setStaffBtn").onclick=()=>t.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>sa(),document.getElementById("setPrefixBtn").onclick=()=>oa(t),document.getElementById("setFyBtn").onclick=()=>la(),document.getElementById("setPrintBtn").onclick=()=>ra(t),document.getElementById("setBankBtn").onclick=()=>da(t),document.getElementById("setSignBtn").onclick=()=>t.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>t.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>ca(),document.getElementById("setRestoreBtn").onclick=()=>t.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>ua(t),document.getElementById("setServerBtn").onclick=()=>He(()=>t.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var u,r;k("Checking for latest updates..."),window.__nbOtaStatus=(b,p)=>{b==="up_to_date"?k(`Already on latest version (${p||ce})`):b==="downloading"?k(`Downloading update v${p||""}...`):b==="native_apk_required"?k("New APK update available on website Settings"):b==="error"&&k(`Update check failed: ${p||"offline"}`)},(u=window.NestBooksNative)!=null&&u.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await t.reloadBoot(),(r=window.NestBooksNative)!=null&&r.checkOtaUpdate||k("Refreshed latest data"),t.rerender()}catch(b){k((b==null?void 0:b.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(u=>{u.onclick=()=>pa(u.dataset.key,u.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>D({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>D({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${o(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await Dt({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await t.logout()}}function ae(e,t=!1){var i;const n=((i=e.boot)==null?void 0:i.business)||{};D({title:t?"Additional Business Details":"Edit Company Profile",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Business Name</label><input class="input" name="name" value="${o(n.name||"")}" required></div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${o(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${o(n.pan||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state">${qt.map(a=>`<option ${a===n.state?"selected":""}>${o(a)}</option>`).join("")}</select></div>
          <div class="field"><label>Phone</label><input class="input" name="phone" value="${o(n.phone||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Email</label><input class="input" name="email" value="${o(n.email||"")}"></div>
          <div class="field"><label>Website</label><input class="input" name="website" value="${o(n.website||"")}"></div>
        </div>
        <div class="field"><label>Business Address</label><textarea class="textarea" name="address">${o(n.address||"")}</textarea></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${o(n.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const a=document.getElementById("editBizSheetForm");a.onsubmit=async d=>{d.preventDefault();const l={...n,...Object.fromEntries(new FormData(a).entries())};await $("/api/business",{method:"PUT",body:JSON.stringify(l)}),C(),k("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function ia(){D({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async t=>{t.preventDefault();try{await $("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),C(),k("Password updated")}catch(n){k(n.message)}}}})}async function sa(){const e=await $("/api/template-settings");let t="invoice";function n(){const i=e[t]||{},a=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];D({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([d,l])=>`<option value="${d}" ${t===d?"selected":""}>${l}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${a.map(([d,l])=>`<option value="${d}" ${(i.template_key||"classic")===d?"selected":""}>${o(l)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${o(i.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${o(i.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${i.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${i.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${i.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${i.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${i.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${o(i.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=l=>{t=l.target.value,n()};const d=document.getElementById("tplForm");d.onsubmit=async l=>{l.preventDefault();const c={doc_type:t,template_key:d.template_key.value,accent_color:d.accent_color.value,header_label:d.header_label.value,footer_note:d.footer_note.value,show_logo:d.show_logo.checked,show_hsn:d.show_hsn.checked,show_gst_breakup:d.show_gst_breakup.checked,show_bank_details:d.show_bank_details.checked,show_signature:d.show_signature.checked,show_terms:!0};await $("/api/template-settings",{method:"PUT",body:JSON.stringify(c)}),C(),k("Template saved & synced")}}})}n()}async function oa(e){const t=await $("/api/prefix-settings");D({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([i,a,d])=>`<div class="field"><label>${o(a)}</label><input class="input" name="${i}" value="${o(t[i]??d)}" placeholder="${d}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const i=document.getElementById("pfxForm");i.onsubmit=async a=>{a.preventDefault(),await $("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(i).entries()))}),C(),k("Prefix settings synced"),await e.reloadBoot()}}})}async function la(){const e=await $("/api/sequence-reset"),t=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");D({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async i=>{i.preventDefault(),await $("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),C(),k("Sequence reset setting saved")}}})}async function ra(e){const t=await $("/api/format-settings");D({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${t.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${t.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${t.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${t.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${t.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${t.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async i=>{i.preventDefault(),await $("/api/format-settings",{method:"PUT",body:JSON.stringify({...t,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),C(),k("Print format saved"),await e.reloadBoot()}}})}function da(e){var n;const t=((n=e.boot)==null?void 0:n.business)||{};D({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${o(t.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${o(t.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const i=document.getElementById("bankSetForm");i.onsubmit=async a=>{a.preventDefault(),await $("/api/business",{method:"PUT",body:JSON.stringify({...t,...Object.fromEntries(new FormData(i).entries())})}),C(),k("Bank details synced"),await e.reloadBoot()}}})}async function ca(){const e=await $("/api/auto-payment-reminder");D({title:"Auto Payment Reminders & Notifications",html:`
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
      </form>`,onOpen:()=>{const t=document.getElementById("remForm");t.onsubmit=async n=>{n.preventDefault(),await $("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:t.enabled.checked,send_whatsapp:t.send_whatsapp.checked,send_email:t.send_email.checked,on_due_date:t.on_due_date.checked,before_due_days:Number(t.before_due_days.value||3),after_due_days:Number(t.after_due_days.value||7),message_template:t.message_template.value})}),C(),k("Reminder settings saved")}}})}async function pa(e,t){const i=(await $("/api/document-settings"))[e]||{};D({title:`${t} Settings`,html:`
      <form id="singleDocSetForm">
        ${e==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${i.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${i.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${i.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${i.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${i.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${i.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${o(t)} Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("singleDocSetForm");a.onsubmit=async d=>{d.preventDefault();const l={...i,cash_discount:a.cash_discount.checked,additional_charges:a.additional_charges.checked,round_off:a.round_off.checked,show_signature:a.show_signature.checked};a.receive_payment&&(l.receive_payment=a.receive_payment.checked),a.party_balance&&(l.party_balance=a.party_balance.checked),await $("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:l})}),C(),k(`${t} settings synced`)}}})}function ua(e){let t="customers";function n(){var d,l,c;const a=(t==="customers"?((d=e.boot)==null?void 0:d.customers)||[]:t==="suppliers"?((l=e.boot)==null?void 0:l.suppliers)||[]:((c=e.boot)==null?void 0:c.products)||[]).map(u=>`<option value="${u.id}">${o(u.name)}</option>`).join("");D({title:"Merge Duplicate Records",html:`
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
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(r=>{r.onclick=()=>{t=r.dataset.mt,n()}});const u=document.getElementById("mergeForm");u.onsubmit=async r=>{r.preventDefault();const b=Number(u.source_id.value),p=Number(u.target_id.value);if(!b||!p||b===p)return k("Select two different records to merge");await Dt({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await $(`/api/${t}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:p,duplicate_id:b,primary_id:p})}),C(),k("Records merged & synced"),await e.reloadBoot())}}})}n()}const ma=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],ba=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function ge(e){D({title:"Talk To Our Expert",center:!0,html:`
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
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>ct(dt.phoneHref),document.getElementById("supWaBtn").onclick=()=>ct(dt.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>ct(`${dt.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{C(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{C(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{C(),e.navigate("help-center")}}})}function va(e,t){e.innerHTML=`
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
        ${ba.map(([n,i])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${o(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${o(i)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${ma.map(([n,i])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${o(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${o(i)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>t.back(),document.getElementById("helpCallExpertBtn").onclick=()=>ge(t),document.getElementById("hcPhone").onclick=()=>ct(dt.phoneHref),document.getElementById("hcEmail").onclick=()=>ct(dt.mailtoHref),document.getElementById("hcWa").onclick=()=>ct(dt.whatsappUrl)}const ie={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function Ae(e="",t=""){if(t&&/^\d{2}/.test(t))return t.slice(0,2);const n=String(e||"").replace(/\s*\(New\)$/i,"").trim();return ie[n]||ie[Object.keys(ie).find(i=>i.toLowerCase()===n.toLowerCase())]||"-"}function ya(e){const t=Math.round(Math.abs(Number(e||0)));if(t===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],i=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],a=p=>p<20?n[p]:`${i[Math.floor(p/10)]}${p%10?" "+n[p%10]:""}`,d=p=>{const s=Math.floor(p/100),v=p%100;return`${s?n[s]+" Hundred":""}${s&&v?" ":""}${v?a(v):""}`.trim()};let l=[];const c=Math.floor(t/1e7),u=Math.floor(t%1e7/1e5),r=Math.floor(t%1e5/1e3),b=t%1e3;return c&&l.push(`${a(c)} Crore`),u&&l.push(`${a(u)} Lakh`),r&&l.push(`${a(r)} Thousand`),b&&l.push(d(b)),`${l.join(" ")} Rupees Only`}function Nt(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function fa(e="",t=""){if(!e)return{holder:t||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof e=="object")return{holder:e.holder||t||"-",acc:e.account_no||e.acc||"-",ifsc:e.ifsc||"-",bank:e.bank_name||e.bank||"-",branch:e.branch||"-"};const n=String(e),i=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),a=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),d=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),l=n.match(/Branch[:\s-]*([^\n,|]+)/i),c=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:c?c[1].trim():t||"-",acc:i?i[1].trim():n.trim(),ifsc:a?a[1].trim():"-",bank:d?d[1].trim():"-",branch:l?l[1].trim():"-"}}const ue={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!0,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!0,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function he(){try{const e=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...ue,...e}}catch{return{...ue}}}function De(e={}){const t={...he(),...e};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(t))}catch{}return t}function ga(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...ue}}function ot(e,t={},n="Tax Invoice",i=""){var H;const a=he();let d=i;if(!d)try{if(n==="Credit Note"||n==="Sales Return")d=localStorage.getItem("nb_cn_template")||"Classic";else{const M=n==="Quotation"?"nb_quotation_template":n==="Debit Note"||n==="Purchase Return"?"nb_dn_template":n==="Delivery Challan"||n==="Inward Delivery Challan"?"nb_dc_template":"nb_invoice_template";d=localStorage.getItem(M)||localStorage.getItem("nb_invoice_template")||"Classic"}}catch{d="Classic"}const l=String(d||"Classic").toLowerCase(),c=Vt(t.logo_url),u=Vt(e.signature_url||""),r=e.items||[],b=Number(e.igst_total||0)>0,p=r.reduce((M,W)=>M+Number(W.quantity||0),0),s=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),v=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:{},g=fa(v.bank||t.bank_details,t.name),m=t.state||"",y=e.place_of_supply||e.customer_state||m,h=Ae(m,t.gstin),T=Ae(y,e.customer_gstin),P=e.terms_conditions||t.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,I=String(P).split(/\r?\n/).filter(Boolean).map(M=>`<div>${o(M)}</div>`).join(""),B=Math.max(0,11-r.length),N=r.map((M,W)=>{const tt=Number(M.quantity||0),Y=Number(M.rate||0),G=Number(M.gst_rate||0),J=Number(M.taxable_amount??tt*Y),Z=Number(M.cgst??(b?0:J*G/200)),Q=Number(M.sgst??(b?0:J*G/200)),et=Number(M.igst??(b?J*G/100:0)),lt=Number(M.total??J+Z+Q+et);return`
      <tr>
        <td class="c">${W+1}</td>
        <td><strong>${o(M.product_name||M.description||"Item")}</strong>${M.description&&M.product_name?`<br><span class="muted">${o(M.description)}</span>`:""}</td>
        <td class="c">${o(M.hsn_sac||"-")}</td>
        <td class="r">${Nt(tt)}</td>
        <td class="c">${o(M.unit||"PCS")}</td>
        <td class="r">${Nt(Y)}</td>
        <td class="r">${S(J)}</td>
        ${b?`
          <td class="r">${G.toFixed(2)}%</td>
          <td class="r">${S(et)}</td>
        `:`
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${S(Z)}</td>
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${S(Q)}</td>
        `}
        <td class="r"><strong>${S(lt)}</strong></td>
      </tr>`}).join("")+Array.from({length:B}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${b?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),x=l==="tally",_=l==="clean",f=l==="detailed"||l==="modern",E=l==="minimal";if((n==="Delivery Challan"||n==="Inward Delivery Challan")&&!x&&!_&&!f&&!E){const M=nt=>new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(nt||0)),W=r.map((nt,nn)=>{const xe=Number(nt.quantity||0),we=Number(nt.rate||0),_e=Number(nt.taxable_amount??xe*we),an=Number(nt.total??_e);return`
        <tr>
          <td class="c">${nn+1}</td>
          <td><strong>${o(nt.product_name||nt.description||"Item")}</strong>${nt.description&&nt.product_name?`<br><span class="muted">${o(nt.description)}</span>`:""}</td>
          <td class="c">${Nt(xe)}</td>
          <td class="c">${o(nt.unit||"")}</td>
          <td class="r">${M(we)}</td>
          <td class="r">${M(_e)}</td>
          <td class="r"><strong>${M(an)}</strong></td>
        </tr>`}).join(""),tt=Math.max(0,14-r.length),Y=Array.from({length:tt}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),G=a.show_business_slogan?a.business_slogan||"Thank you for doing business with us":"",J=a.show_bottom_slogan?a.bottom_slogan||"Thank you for your business":"",Z=n.toUpperCase(),Q=n==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",et=n==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",lt=e.terms_conditions||t.terms_conditions||"1. This is an electronically generated document. 2. All disputes are subject to buyer city jurisdiction.",rt=String(lt).split(/\r?\n/).filter(Boolean).map(nt=>`<div>${o(nt)}</div>`).join(""),It=Number(e.taxable_total??e.grand_total??0),Et=Number(e.grand_total??It);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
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
          <div class="hdr-sub">${o(t.address||m||"")}</div>
          <div class="hdr-contact">${t.phone?`📞 ${o(t.phone)}`:""}${t.email?` &nbsp; ✉ ${o(t.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${o(Z)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${Q}</span><strong>${o(e.number||"1")}</strong></div>
          <div class="meta-row"><span>${et}</span><strong>${L(e.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${o(m||"-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${o(e.customer_name||"Cash Sale")}</div>
          ${e.billing_address?`<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${o(e.billing_address)}</div>`:""}
          <span class="state-pill">State Code : ${o(T||"None")}</span>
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
              ${W}
              ${Y}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2" class="r">Total Quantity</td>
                <td class="c">${Nt(p)}</td>
                <td></td>
                <td></td>
                <td class="r">${It.toFixed(2)}</td>
                <td class="r">${M(Et)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${o(numberToWords(Et))} /-</div>
            </div>
            ${a.show_terms?`
              <div class="terms-box">
                <div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>
                ${rt}
              </div>
            `:""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${M(It)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${M(Et)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${o(t.name||"Nest Books")}</div>
              </div>
              ${a.show_signature&&e.include_signature!==0&&u?`<img src="${o(u)}" alt="Signature" style="max-height:42px;margin:4px auto">`:'<div style="height:36px"></div>'}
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
    </body></html>`}const O=x?"#f8fafc":"#dbeafe",R=_||E?"#cbd5e1":"#1e293b",w=`
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; font-size: 11px; line-height: 1.35; }
    .sheet { border: ${_||E?"none":`1.5px solid ${R}`}; width: 100%; min-height: 1020px; display: flex; flex-direction: column; background: #fff; }
    .top-banner { display: flex; align-items: center; padding: 10px 12px; border-bottom: ${_?"2px solid #1e3a8a":`1.5px solid ${R}`}; gap: 12px; }
    .logo-wrap { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { flex: 1; text-align: ${_||f?"left":"center"}; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
    .title-strip { display: flex; align-items: stretch; border-bottom: 1.5px solid ${R}; background: ${O}; }
    .title-main { flex: 1; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; padding: 5px 8px; }
    .copy-box { width: 170px; border-left: 1px solid ${R}; background: ${x?"#fff":"#eff6ff"}; font-size: 9.5px; }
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
    .subhead { background: ${O}; font-weight: 800; text-align: ${_?"left":"center"}; padding: 4px 6px; border-bottom: 1px solid ${R}; font-size: 11px; }
    table.items { width: 100%; border-collapse: collapse; }
    table.items th { background: ${x?"#fff":"#dbeafe"}; border: ${_?"none":`1px solid ${R}`}; border-bottom: 1.5px solid ${_?"#1e3a8a":R}; padding: 4px 5px; font-size: 10px; text-align: center; }
    table.items td { border-left: ${_?"none":`1px solid ${R}`}; border-right: ${_?"none":`1px solid ${R}`}; ${_?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 5px; vertical-align: top; }
    ${f||!x&&!_?"table.items td:nth-child(7), table.items th:nth-child(7) { background: #dbeafe; }":""}
    table.items tr.blank-row td { height: 22px; }
    table.items tfoot td { border-top: 1.5px solid ${R}; border-bottom: 1.5px solid ${R}; background: ${x||_?"#f8fafc":"#dbeafe"}; font-weight: 800; padding: 5px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 10px; }
    .bottom-grid { display: table; width: 100%; border-collapse: collapse; margin-top: auto; border-top: 1.5px solid ${R}; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${_?"none":`1.5px solid ${R}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .b-block { padding: 6px 8px; border-bottom: 1px solid ${R}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; padding: 3px 8px; border-bottom: 1px solid #cbd5e1; }
    .tot-line.hi { background: ${x?"#f8fafc":"#dbeafe"}; font-weight: 800; font-size: 12px; border-top: 1px solid ${R}; border-bottom: 1.5px solid ${R}; }
    .sign-box { padding: 8px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-cell { display: table-cell; border: 1px solid ${R}; padding: 3px 6px; font-size: 10px; }
  `;let U=`
    <div class="top-banner">
      ${c?`<div class="logo-wrap"><img src="${o(c)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${o(t.name||"Nest Books Business")}</div>
        <div><strong>${o(t.address||"")}</strong></div>
        <div><strong>${o(t.phone||"")}</strong></div>
        ${t.email?`<div><strong>${o(t.email)}</strong></div>`:""}
        ${t.gstin?`<div><strong>GSTIN : ${o(t.gstin)}</strong></div>`:""}
      </div>
      ${_?`<div style="text-align:right"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${o(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;return x?U=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.5px solid #1e293b;letter-spacing:0.5px">${o(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div class="biz-name">${o(t.name||"Nest Books Business")}</div>
          <div>${o(t.address||"")}</div>
          <div>${o(t.phone||"")}${t.email?` · ${o(t.email)}`:""}</div>
          ${t.gstin?`<div><strong>GSTIN: ${o(t.gstin)}</strong> &nbsp; State Code: ${o(h)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${o(e.customer_name||"-")}</div>
            <div>${o(e.billing_address||e.customer_address||"-")}</div>
            <div>GSTIN: ${o(e.customer_gstin||"-")} · State: ${o(y||"-")} (${o(T)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${o(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${L(e.invoice_date||e.quotation_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br>${L(e.valid_until||e.due_date||e.invoice_date)}</div><div class="meta-cell"><strong>Place of Supply</strong><br>${o(y||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${o(v.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${o(v.vehicle_no||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${o(v.reverse_charge||"No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br>${L(v.supply_date||e.invoice_date||e.quotation_date)}</div></div>
          </div>
        </div>
      </div>`:f&&(U=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.5px solid #1e293b;background:#eff6ff">${o(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2" style="display:flex;gap:10px;align-items:center">
          ${c?`<div class="logo-wrap"><img src="${o(c)}" alt="Logo"></div>`:""}
          <div>
            <div class="biz-name">${o(t.name||"Nest Books Business")}</div>
            <div>${o(t.address||"")}</div>
            <div>${o(t.phone||"")} ${t.email?`· ${o(t.email)}`:""}</div>
            ${t.gstin?`<div><strong>GSTIN: ${o(t.gstin)}</strong> (Code: ${o(h)})</div>`:""}
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice Number"}</strong><br>${o(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${L(e.invoice_date||e.quotation_date)}</div><div class="meta-cell"><strong>Due / Valid</strong><br>${L(e.valid_until||e.due_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Place of Supply</strong><br>${o(y||"-")}</div><div class="meta-cell"><strong>Supply Date</strong><br>${L(v.supply_date||e.invoice_date)}</div><div class="meta-cell"><strong>Rev. Charge</strong><br>${o(v.reverse_charge||"No")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${o(v.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${o(v.vehicle_no||"-")}</div><div class="meta-cell"><strong>State Code</strong><br>${o(h)}</div></div>
          </div>
        </div>
      </div>
      <div style="padding:5px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
        <strong>Dispatch From (Consignor):</strong> ${o(t.name||"-")} · ${o(t.address||"-")} · State: ${o(m||"-")} (Code: ${o(h)})
      </div>`),`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${o(n)} - ${o(e.number||"")}</title>
<style>${w}</style>
</head>
<body>
  <div class="sheet" style="position:relative">
    ${a.show_watermark&&a.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${o(a.watermark)}</div>`:""}
    ${a.show_business_slogan&&a.business_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:3px 6px;border-bottom:1px solid #e2e8f0">▲ ${o(a.business_slogan)}</div>`:""}
    ${a.show_header?U:""}

    ${!x&&!_&&!f?`
    <div class="title-strip">
      <div class="title-main">${o(n.toUpperCase())}</div>
      ${a.show_copy_box?`
      <div class="copy-box">
        <div class="copy-row"><div class="copy-chk">✓</div><div class="copy-lbl">Original for Recipient</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Duplicate for Transporter</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Triplicate for Supplier</div></div>
      </div>`:""}
    </div>

    <div class="grid-2">
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">Reverse Charge</span><span class="kv-v">: ${o(v.reverse_charge||"No")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation No.":"Invoice No."}</span><span class="kv-v">: ${o(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${L(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${o(m||"-")} &nbsp; State Code : ${o(h)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${n==="Quotation"?L(e.valid_until):o(v.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${o(v.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${L(v.supply_date||e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${o(y||"-")}</span></div>
      </div>
    </div>
    <div style="padding:4px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
      <strong>Dispatch From (Consignor):</strong> ${o(t.name||"-")} · ${o(t.address||"-")} · State: ${o(m||"-")} (Code: ${o(h)})
    </div>
    `:""}

    ${_?`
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
        <div>State: ${o(y||"-")} (${o(T)})</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div class="kv-row"><span class="kv-k" style="width:85px">Number</span><span class="kv-v">: ${o(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Date</span><span class="kv-v">: ${L(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Supply</span><span class="kv-v">: ${o(y||"-")}</span></div>
      </div>
    </div>
    `:x?"":`
    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${o(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${o(e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${o(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${o(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${o(y||"-")} &nbsp; State Code : ${o(T)}</span></div>
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${o(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${o(e.shipping_address||e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${o(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${o(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${o(y||"-")} &nbsp; State Code : ${o(T)}</span></div>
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
      <tbody>${N}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${Nt(p)}</td>
          <td colspan="2"></td>
          <td class="r">${S(e.taxable_total)}</td>
          ${b?`
            <td></td><td class="r">${S(e.igst_total)}</td>
          `:`
            <td></td><td class="r">${S(e.cgst_total)}</td>
            <td></td><td class="r">${S(e.sgst_total)}</td>
          `}
          <td class="r">${S(e.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    ${x?`
    <table class="items" style="margin-top:4px;border-top:1.5px solid #1e293b">
      <thead>
        <tr>
          <th>HSN/SAC</th><th>QTY</th><th>Taxable Value</th><th>CGST + SGST / IGST</th><th>Total Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c">${o(((H=r[0])==null?void 0:H.hsn_sac)||"-")}</td>
          <td class="r">${Nt(p)}</td>
          <td class="r">${S(e.taxable_total)}</td>
          <td class="r">${b?`IGST ${S(e.igst_total)}`:`CGST ${S(e.cgst_total)} + SGST ${S(e.sgst_total)}`}</td>
          <td class="r"><strong>${S(s)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11.5px;font-weight:600">${o(ya(e.grand_total))}</div>
        </div>
        ${a.show_bank_upi?`
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank &amp; Payment Details</div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Account Holder Name</span><span class="kv-v">: ${o(g.holder)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Account Number</span><span class="kv-v">: ${o(g.acc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank IFSC Code</span><span class="kv-v">: ${o(g.ifsc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Name</span><span class="kv-v">: ${o(g.bank)}</span></div>
          ${t.upi_id?`<div class="kv-row"><span class="kv-k" style="width:130px">UPI ID</span><span class="kv-v">: ${o(t.upi_id)}</span></div>`:""}
        </div>`:""}
        ${a.show_terms?`
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:3px">Terms And Conditions</div>
          ${I}
          ${e.notes?`<div style="margin-top:4px"><strong>Note:</strong> ${o(e.notes)}</div>`:""}
        </div>`:""}
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${S(e.taxable_total)}</span></div>
        ${b?`
          <div class="tot-line"><span>Add : IGST</span><span>${S(e.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${S(e.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${S(e.sgst_total)}</span></div>
        `}
        ${Number(e.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${S(e.cash_discount)}</span></div>`:""}
        ${Number(e.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${S(e.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${S(s)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${S(e.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${S(e.grand_total)}</span></div>
        ${a.show_signature?`
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${o(t.name||"Nest Books")}</strong></div>
          <div>${u?`<img src="${o(u)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px">Authorised Signatory${a.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
        </div>`:""}
      </div>
    </div>
    ${a.show_bottom_slogan&&a.bottom_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:4px;border-top:1px solid #cbd5e1">${o(a.bottom_slogan)} · Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}const Ft=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function qe(e,t,n="all"){const i=`invoices:${n}`,a=t.getScreenState?t.getScreenState(i,{activeChip:"All",dateRange:"all",searchQ:""}):{};let d=a.activeChip||"All",l=a.dateRange||"all",c=a.searchQ||"",u=25;const r=()=>{var v;return(v=t.setScreenState)==null?void 0:v.call(t,i,{activeChip:d,dateRange:l,searchQ:c})};async function b(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>t.back();try{const g=await $(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");s(g)}catch(v){k(v.message)}}function p(v){const g=String(v||"").toLowerCase();return g==="paid"?"ref-badge-status paid":g==="partial"?"ref-badge-status partial":g==="draft"||g==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function s(v){const g=v.filter(h=>{if(d==="E-Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("e-invoice")&&!h.irn||d==="Export Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(d)&&String(h.status)!==d||!St(h.invoice_date,l))return!1;if(c.trim()){const T=c.toLowerCase();return String(h.number||"").toLowerCase().includes(T)||String(h.customer_name||"").toLowerCase().includes(T)}return!0}),m=g.slice(0,u);if(n==="retail"&&!v.length){e.innerHTML=`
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
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(h=>`<button type="button" class="ref-chip ${d===h?"active":""}" data-ichip="${h}">${h}</button>`).join("")}
        </div>

        ${m.length?m.map(h=>{const T=Math.max(0,Number(h.grand_total)-Number(h.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${h.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${o(h.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(h.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${o(h.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${L(h.invoice_date)}</div>
              </div>
              <span class="${p(h.status)}">${o(h.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${h.id}" data-cid="${h.customer_id}" data-bal="${T}">
                <span>🧾</span>
                <span>${T<=0&&h.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${h.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${g.length>m.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${g.length-m.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=h=>{c=h.target.value,r(),s(v)},document.querySelectorAll("[data-ichip]").forEach(h=>{h.onclick=()=>{d=h.dataset.ichip,r(),s(v)}});const y=document.getElementById("loadMoreInvBtn");y&&(y.onclick=()=>{u+=25,s(v)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{D({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Ft.map(h=>`<button type="button" class="filter-chip ${l===h.id?"active":""}" data-fdr="${h.id}">${h.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(h=>`<button type="button" class="filter-chip ${d===h?"active":""}" data-fst="${h}">${h}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(h=>{h.onclick=()=>{l=h.dataset.fdr,r(),C(),s(v)}}),document.querySelectorAll("[data-fst]").forEach(h=>{h.onclick=()=>{d=h.dataset.fst,r(),C(),s(v)}})}})},document.querySelectorAll(".ref-inv-card").forEach(h=>{h.onclick=T=>{T.target.closest(".inv-card-pay")||T.target.closest(".inv-card-more")||Kt(Number(h.dataset.id),t,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(h=>{h.onclick=T=>{T.stopPropagation();const P=Number(h.dataset.bal||0);if(P<=0){Kt(Number(h.dataset.id),t,{onDone:b});return}yt("customer",{party_id:Number(h.dataset.cid),document_id:Number(h.dataset.id),amount:P},b,t)}}),document.querySelectorAll(".inv-card-more").forEach(h=>{h.onclick=T=>{T.stopPropagation(),Ze(Number(h.dataset.id),b,t)}})}b()}async function Kt(e,t,{onDone:n}={}){var g;const i=document.getElementById("nbDraftOverlay");i&&i.remove();const a=await $(`/api/invoices/${e}`),d=((g=t.boot)==null?void 0:g.business)||{},l=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=ot(a,d,l);Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0));const u=document.createElement("div");u.id="nbDraftOverlay",u.className="ref-overlay-page",u.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${o(a.number)} (${o(a.status||"Draft")})</h1>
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
    </div>`,document.body.appendChild(u);const r=document.getElementById("draftPdfFrame");r.srcdoc=c;const b=()=>{u.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=b,document.getElementById("draftDoneBtn").onclick=b,document.getElementById("draftEditTopBtn").onclick=()=>{u.remove(),t.navigate("invoice-create",{editId:a.id})},document.getElementById("draftPrintBtn").onclick=()=>bt(c,a.number);const p=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",s=xt(p,a.number,a.customer_name||d.name),v=wt(a.customer_name||d.name,d.name);document.getElementById("draftSharePdfBtn").onclick=()=>st({html:c,filename:s,title:`${l} ${a.number}`,text:v,phone:a.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>st({html:c,filename:s,title:`${l} ${a.number}`,text:v,phone:a.customer_phone||"",preferWhatsApp:!0})}async function Ze(e,t,n){var u;const i=await $(`/api/invoices/${e}`),a=((u=n.boot)==null?void 0:u.business)||{},d=Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0)),l=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=i.payments||[];D({title:`${i.number} (${i.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${o(i.customer_name)}</div>
        <div class="text-xs muted">Date: ${L(i.invoice_date)} · Due: ${L(i.due_date)} · ${o(i.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${S(i.grand_total)}</strong> · Paid: <strong>${S(i.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${S(d)}</strong></div>
      </div>

      ${(i.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${i.items.length})</div>
          ${i.items.slice(0,5).map(r=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${o(r.product_name||r.description||"Item")} × ${r.quantity} ${o(r.unit||"")}</span>
              <strong>${S(r.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${c.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${c.length})</div>
          ${c.map(r=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${L(r.payment_date)} · ${o(r.payment_mode||r.mode||"UPI")}</span>
              <strong style="color:#15803d">${S(r.amount)}</strong>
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
      ${i.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const r=ot(i,a,l),b=i.invoice_type==="Retail"?"retail_invoice":i.invoice_type==="Proforma"?"proforma_invoice":"invoice",p=xt(b,i.number,i.customer_name||a.name),s=wt(i.customer_name||a.name,a.name);document.getElementById("actInvPrint").onclick=()=>bt(r,i.number),document.getElementById("actInvShareFile").onclick=()=>st({html:r,filename:p,title:`${l} ${i.number}`,text:s,phone:i.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{C(),n.navigate("invoice-create",{editId:i.id})},document.getElementById("actInvWa").onclick=()=>st({html:r,filename:p,title:`${l} ${i.number}`,text:s,phone:i.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{Ue({to:i.customer_email||"",subject:`${l} ${i.number} - ${a.name||"Nest Books"}`,body:`Dear ${i.customer_name},

Please find ${l} ${i.number} (${L(i.invoice_date)}).
Grand Total: ${S(i.grand_total)}
Balance Due: ${S(d)}

Regards,
${a.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{C(),yt("customer",{party_id:i.customer_id,document_id:i.id,amount:d||i.grand_total},t,n)},document.getElementById("actInvDup").onclick=async()=>{const g=await $(`/api/invoices/${i.id}/duplicate`,{method:"POST",body:"{}"});C(),k(`Duplicated as ${g.number}`),t()};const v=document.getElementById("actInvCancel");v&&(v.onclick=async()=>{await Dt({title:"Cancel Invoice",message:`Mark ${i.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await $(`/api/invoices/${i.id}/cancel`,{method:"POST",body:"{}"}),C(),k("Invoice cancelled"),t())}),document.getElementById("actInvDel").onclick=async()=>{await Dt({title:"Delete Invoice",message:`Move ${i.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await $(`/api/invoices/${i.id}`,{method:"DELETE"}),C(),k("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function ha(e,t){const n=t.getScreenState?t.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let i=n.qSearch||"",a=n.qStatus||"All",d=n.dateRange||"all",l=!!n.showFilters;const c=()=>{var p;return(p=t.setScreenState)==null?void 0:p.call(t,"quotations",{qSearch:i,qStatus:a,dateRange:d,showFilters:l})};async function u(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const p=await $("/api/quotations");b(p)}function r(p,s){const v=String(p||"Pending");return s==="All"?!0:s==="Pending"?v==="Pending"||v==="Draft"||v==="Sent":s==="Accepted"?v==="Accepted"||v==="Converted":s==="Cancelled"?v==="Cancelled"||v==="Rejected":v===s}function b(p){const s=p.filter(y=>!(!r(y.status,a)||!St(y.quotation_date,d)||i&&!String((y.number||"")+(y.customer_name||"")).toLowerCase().includes(i.toLowerCase()))),v=!p.length&&!i&&a==="All"&&d==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${o(i)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${l?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(y=>`<button type="button" class="filter-chip ${d===y.id?"active":""}" data-qdr="${y.id}">${y.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(y=>`<button type="button" class="ref-chip ${a===y?"active":""}" data-qst="${y}">${y}</button>`).join("")}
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
        `:s.length?s.map(y=>`
          <div class="ref-inv-card q-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${o(y.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${o(y.number)} · ${L(y.quotation_date)}${y.valid_until?` · Valid till ${L(y.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${S(y.grand_total)}</div>
                <span class="${mt(y.status)}" style="margin-top:4px;display:inline-block">${o(y.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const g=()=>t.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=g;const m=document.getElementById("qEmptyCreateBtn");m&&(m.onclick=g),document.getElementById("qToggleFilterBtn").onclick=()=>{l=!l,c(),b(p)},document.getElementById("qSearchInp").oninput=y=>{i=y.target.value,c(),b(p)},document.querySelectorAll("[data-qdr]").forEach(y=>{y.onclick=()=>{d=y.dataset.qdr,c(),b(p)}}),document.querySelectorAll("[data-qst]").forEach(y=>{y.onclick=()=>{a=y.dataset.qst,c(),b(p)}}),document.querySelectorAll(".q-card").forEach(y=>{y.onclick=()=>wa(Number(y.dataset.id),u,t)})}u()}async function xa(e,t,n={}){var s;const{onDone:i}=n,a=await $(`/api/quotations/${e}`),d=((s=t.boot)==null?void 0:s.business)||{},l=ot(a,d,"Quotation"),c=document.createElement("div");c.className="ref-overlay-page",c.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${o(a.number)}</h2>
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
    </div>`,document.body.appendChild(c);const u=document.getElementById("qDraftPdfFrame");u.srcdoc=l;const r=()=>{c.remove(),i&&i()};document.getElementById("qDraftCloseBtn").onclick=r,document.getElementById("qDraftDoneBtn").onclick=r,document.getElementById("qDraftEditTopBtn").onclick=()=>{c.remove(),t.navigate("quotation-create",{editId:a.id})},document.getElementById("qDraftPrintBtn").onclick=()=>bt(l,a.number);const b=xt("quotation",a.number,a.customer_name||d.name),p=wt(a.customer_name||d.name,d.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>st({html:l,filename:b,title:`Quotation ${a.number}`,text:p,phone:a.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>st({html:l,filename:b,title:`Quotation ${a.number}`,text:p,phone:a.customer_phone||"",preferWhatsApp:!0})}async function wa(e,t,n){var d;const i=await $(`/api/quotations/${e}`),a=((d=n.boot)==null?void 0:d.business)||{};D({title:`Quotation ${i.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${o(i.customer_name)}</div>
        <div class="text-xs muted">Date: ${L(i.quotation_date)} · Valid: ${L(i.valid_until)} · Total: <strong>${S(i.grand_total)}</strong></div>
      </div>
      ${(i.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${i.items.length})</div>
          ${i.items.map(l=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${o(l.product_name||"Item")} × ${l.quantity}</span><strong>${S(l.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>bt(ot(i,a,"Quotation"),i.number);const l=document.getElementById("qConvertBtn");i.converted_invoice_id&&(l.disabled=!0),l.onclick=async()=>{const c=await $(`/api/quotations/${i.id}/convert`,{method:"POST",body:"{}"});C(),k(`Converted to Invoice ${c.number}`),await n.reloadBoot(),t()},document.getElementById("qWaBtn").onclick=()=>st({html:ot(i,a,"Quotation"),filename:xt("quotation",i.number,i.customer_name||a.name),title:`Quotation ${i.number}`,text:wt(i.customer_name||a.name,a.name),phone:i.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{Ue({subject:`Quotation ${i.number} - ${a.name||"Nest Books"}`,body:`Dear ${i.customer_name},

Please find Quotation ${i.number} for ${S(i.grand_total)}.

Regards,
${a.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{C(),n.navigate("quotation-create",{editId:i.id})},document.getElementById("qDelBtn").onclick=async()=>{await Dt({title:"Delete Quotation",message:`Archive ${i.number}?`,confirmLabel:"Delete",danger:!0})&&(await $(`/api/quotations/${i.id}`,{method:"DELETE"}),C(),k("Quotation moved to Restore Deleted Docs"),t())}}})}async function _a(e,t){const n=t.getScreenState?t.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let i=n.q||"",a=n.dateRange||"all",d=!!n.showFilters;const l=()=>{var r;return(r=t.setScreenState)==null?void 0:r.call(t,"proforma",{q:i,dateRange:a,showFilters:d})};async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const r=await $("/api/invoices?type=Proforma");u(r)}function u(r){const b=r.filter(g=>!(!St(g.invoice_date,a)||i&&!String((g.number||"")+(g.customer_name||"")).toLowerCase().includes(i.toLowerCase()))),p=!r.length&&!i&&a==="all";e.innerHTML=`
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
            <input id="pfSearchInp" value="${o(i)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="pfFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${d?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(g=>`<button type="button" class="filter-chip ${a===g.id?"active":""}" data-pfdr="${g.id}">${g.label}</button>`).join("")}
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
        `:b.length?b.map(g=>`
          <div class="ref-inv-card pf-card" data-id="${g.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${o(g.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${o(g.number)} · ${L(g.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${S(g.grand_total)}</div>
                <span class="${mt(g.status)}" style="margin-top:4px;display:inline-block">${o(g.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const s=()=>t.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=s;const v=document.getElementById("pfEmptyCreateBtn");v&&(v.onclick=s),document.getElementById("pfFilterBtn").onclick=()=>{d=!d,l(),u(r)},document.getElementById("pfSearchInp").oninput=g=>{i=g.target.value,l(),u(r)},document.querySelectorAll("[data-pfdr]").forEach(g=>{g.onclick=()=>{a=g.dataset.pfdr,l(),u(r)}}),document.querySelectorAll(".pf-card").forEach(g=>{g.onclick=()=>Ze(Number(g.dataset.id),c,t)})}c()}const Zt={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"}};async function $a(e,t,n){const i=t.getScreenState?t.getScreenState(n.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let a=i.q||"",d=i.subType||"All",l=i.dateRange||"all",c=!!i.showFilters;const u=()=>{var p;return(p=t.setScreenState)==null?void 0:p.call(t,n.moduleKey,{q:a,subType:d,dateRange:l,showFilters:c})};async function r(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${o(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>t.back();const p=await $(`/api/module-records?module=${encodeURIComponent(n.moduleKey)}`);b(p)}function b(p){const s=p.filter(y=>{const T=(typeof y.data=="string"?(()=>{try{return JSON.parse(y.data)}catch{return{}}})():y.data||{}).sub_type||n.defaultSubType;return!(d!=="All"&&n.subMatch[d]&&T!==n.subMatch[d]||!St(y.record_date,l)||a&&!String((y.doc_number||"")+(y.party_name||"")+(y.title||"")).toLowerCase().includes(a.toLowerCase()))}),v=!p.length&&!a&&d==="All"&&l==="all";e.innerHTML=`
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
            <input id="dnSearchInp" value="${o(a)}" placeholder="${o(n.searchPlaceholder)}">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="dnFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${c?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(y=>`<button type="button" class="filter-chip ${l===y.id?"active":""}" data-dndr="${y.id}">${y.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${n.subTabs.map(y=>`<button type="button" class="ref-chip ${d===y?"active":""}" data-dnst="${y}">${y}</button>`).join("")}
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
        `:s.length?s.map(y=>`
          <div class="ref-inv-card dn-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${o(y.party_name||y.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${o(y.doc_number||`${n.defaultDocPrefix}-${y.id}`)} · ${L(y.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${S(y.amount)}</div>
                <span class="${mt(y.status)}" style="margin-top:4px;display:inline-block">${o(y.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${o(n.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>t.back();const g=()=>t.navigate("invoice-create",{invoiceType:n.invoiceType});document.getElementById("dnCreateTopBtn").onclick=g;const m=document.getElementById("dnEmptyCreateBtn");m&&(m.onclick=g),document.getElementById("dnFilterBtn").onclick=()=>{c=!c,u(),b(p)},document.getElementById("dnSearchInp").oninput=y=>{a=y.target.value,u(),b(p)},document.querySelectorAll("[data-dndr]").forEach(y=>{y.onclick=()=>{l=y.dataset.dndr,u(),b(p)}}),document.querySelectorAll("[data-dnst]").forEach(y=>{y.onclick=()=>{d=y.dataset.dnst,u(),b(p)}}),document.querySelectorAll(".dn-card").forEach(y=>{y.onclick=()=>{const h=p.find(T=>String(T.id)===y.dataset.id);h&&Xe(h,t,{moduleKey:n.moduleKey,onDone:r})}})}r()}function Xe(e,t,n={}){var y;const{onDone:i}=n,a=n.moduleKey||e.module_key||"debit-notes",d=Zt[a]||Zt["debit-notes"],l=((y=t.boot)==null?void 0:y.business)||{},c=typeof e.data=="string"?(()=>{try{return JSON.parse(e.data)}catch{return{}}})():e.data||{},u=c.sub_type||d.defaultSubType,r=Array.isArray(c.items)&&c.items.length?c.items:[{product_name:e.title||u,quantity:1,unit:"NOS",rate:e.amount,total:e.amount}],b={number:e.doc_number||`${d.defaultDocPrefix}-${e.id}`,invoice_date:e.record_date,customer_name:e.party_name||"Party",billing_address:c.billing_address||"",customer_gstin:c.customer_gstin||"",customer_phone:c.customer_phone||"",taxable_total:c.taxable_total??e.amount,cgst_total:c.cgst_total||0,sgst_total:c.sgst_total||0,igst_total:c.igst_total||0,grand_total:e.amount,notes:e.notes||"",terms_conditions:c.terms_conditions||"",items:r},p=ot(b,l,u),s=document.createElement("div");s.className="ref-overlay-page",s.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="dnDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">${o(u)} ${o(b.number)}</h2>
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
    </div>`,document.body.appendChild(s),s.querySelector("#dnDraftFrame").srcdoc=p;const v=()=>{s.remove(),i&&i()};s.querySelector("#dnDraftCloseBtn").onclick=v,s.querySelector("#dnDraftDoneBtn").onclick=v,s.querySelector("#dnDraftEditBtn").onclick=()=>{s.remove(),t.navigate("invoice-create",{invoiceType:d.invoiceType,editModuleId:e.id})},s.querySelector("#dnDraftPrintBtn").onclick=()=>bt(p,b.number);const g=xt(d.pdfPrefix,b.number,b.customer_name||l.name),m=wt(b.customer_name||l.name,l.name);s.querySelector("#dnDraftShareBtn").onclick=()=>st({html:p,filename:g,title:`${u} ${b.number}`,text:m,phone:b.customer_phone||""}),s.querySelector("#dnDraftWaBtn").onclick=()=>st({html:p,filename:g,title:`${u} ${b.number}`,text:m,phone:b.customer_phone||"",preferWhatsApp:!0})}async function Ba(e,t,{moduleKey:n,title:i}){if(n==="proforma")return _a(e,t);if(Zt[n])return $a(e,t,Zt[n]);let a="",d="all";async function l(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${o(i)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>t.back();const r=await $(`/api/module-records?module=${encodeURIComponent(n)}`);c(r)}function c(r){const b=r.filter(p=>!(!St(p.record_date,d)||a&&!String((p.title||"")+(p.party_name||"")+(p.doc_number||"")).toLowerCase().includes(a.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${o(i)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${o(a)}" placeholder="Search ${o(i)}...">
        <div class="filter-chips">
          ${Ft.map(p=>`<button type="button" class="filter-chip ${d===p.id?"active":""}" data-mdr="${p.id}">${p.label}</button>`).join("")}
        </div>
        ${b.length?b.map(p=>{var s;return`
          <div class="doc-card mod-rec-card" data-id="${p.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(p.title||p.doc_number||i)}</div><div class="text-xs muted">${o(p.party_name||((s=p.data)==null?void 0:s.party)||"-")} · ${L(p.record_date)}${p.doc_number?` · ${o(p.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(p.amount)}</div><span class="${mt(p.status)}">${o(p.status)}</span></div>
            </div>
            ${p.notes?`<div class="text-xs muted">${o(p.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${o(i)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>t.back(),document.getElementById("modSearchInp").oninput=p=>{a=p.target.value,c(r)},document.querySelectorAll("[data-mdr]").forEach(p=>{p.onclick=()=>{d=p.dataset.mdr,c(r)}}),document.getElementById("modAddBtn").onclick=()=>u(null),document.querySelectorAll(".mod-rec-card").forEach(p=>{p.onclick=()=>{const s=r.find(v=>String(v.id)===p.dataset.id);s&&u(s)}})}async function u(r){var m,y;const b=((m=t.boot)==null?void 0:m.business)||{},p=typeof(r==null?void 0:r.data)=="string"?(()=>{try{return JSON.parse(r.data)}catch{return{}}})():(r==null?void 0:r.data)||{};let s=[];try{s=await $("/api/invoices")}catch{}const v=((y=t.boot)==null?void 0:y.customers)||[],g=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${o(p.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${o(p.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${o(p.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${o(p.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${o(p.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${o(p.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${o(p.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${o(p.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${o(p.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${o(p.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${o(p.valid_until||Bt(V(),15))}"></div>`:"";D({title:r?`Edit ${i}`:`New ${i}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${o((r==null?void 0:r.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${o((r==null?void 0:r.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${o((r==null?void 0:r.record_date)||V())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${o((r==null?void 0:r.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((r==null?void 0:r.amount)||0)}"></div>
          </div>
          ${g()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(h=>`<option ${((r==null?void 0:r.status)||"Active")===h?"selected":""}>${h}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${o((r==null?void 0:r.notes)||"")}</textarea></div>
          ${r?`
            <div class="row-2" style="margin-bottom:8px">
              <button type="button" class="btn btn-outline btn-sm" id="modPrintBtn">Preview / PDF</button>
              <button type="button" class="btn btn-outline btn-sm" id="modWaBtn">WhatsApp</button>
            </div>
            ${n==="proforma-invoices"?'<button type="button" class="btn btn-dark btn-sm" style="width:100%;margin-bottom:8px" id="modConvertProformaBtn">Convert to Tax Invoice</button>':""}
          `:""}
          <div class="row-2">
            ${r?'<button type="button" class="btn btn-danger" id="modDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="modCancelBtn">Cancel</button>'}
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>`,onOpen:()=>{const h=document.getElementById("modCancelBtn");if(h&&(h.onclick=C),document.getElementById("modLinkCustBtn").onclick=()=>$t({title:"Pick Customer",items:v,labelFn:I=>I.name,subFn:I=>I.gstin||I.phone||I.state||"",onSelect:I=>{document.getElementById("modPartyInp").value=I.name}}),document.getElementById("modLinkInvBtn").onclick=()=>$t({title:"Link Existing Invoice",items:s,labelFn:I=>`${I.number} · ${I.customer_name||"Customer"}`,subFn:I=>`${L(I.invoice_date)} · ${S(I.grand_total)}`,onSelect:I=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${i} - ${I.number}`),document.getElementById("modPartyInp").value=I.customer_name||"",document.getElementById("modAmtInp").value=Number(I.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=I.number);const B=document.querySelector('#modRecForm input[name="linked_invoice"]');B&&(B.value=I.number)}}),r){document.getElementById("modPrintBtn").onclick=()=>{const B={number:r.doc_number||`${n.toUpperCase()}-${r.id}`,invoice_date:r.record_date,customer_name:r.party_name||"Party",taxable_total:r.amount,grand_total:r.amount,notes:r.notes,items:[{product_name:r.title||i,quantity:1,unit:"NOS",rate:r.amount,total:r.amount}]};bt(ot(B,b,i),B.number)},document.getElementById("modWaBtn").onclick=()=>{Qt(`${i}: ${r.title||r.doc_number}
Party: ${r.party_name||"-"}
Date: ${L(r.record_date)}
Amount: ${S(r.amount)}
- ${b.name||"Nest Books"}`)};const I=document.getElementById("modConvertProformaBtn");I&&(I.onclick=async()=>{var _,f;const B=v.find(E=>(E.name||"").toLowerCase()===(r.party_name||"").toLowerCase())||v[0],N=(f=(_=t.boot)==null?void 0:_.products)==null?void 0:f[0];if(!B||!N)return k("Ensure at least 1 customer and 1 product exist");const x=await $("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:B.id,invoice_type:"Tax",invoice_date:V(),notes:`Converted from Proforma ${r.doc_number||r.title}`,items:[{product_id:N.id,quantity:1,rate:Number(r.amount||N.sale_price||0),gst_rate:Number(N.gst_rate??18)}]})});await $(`/api/module-records/${r.id}`,{method:"PUT",body:JSON.stringify({...r,status:"Completed"})}),C(),k(`Converted to Tax Invoice ${x.number}`),l()})}const T=document.getElementById("modRecForm");T.onsubmit=async I=>{I.preventDefault();const B=Object.fromEntries(new FormData(T).entries()),N=["title","doc_number","record_date","party_name","amount","status","notes"],x={};Object.entries(B).forEach(([f,E])=>{N.includes(f)||(x[f]=E)});const _={module_key:n,title:B.title,doc_number:B.doc_number,record_date:B.record_date,party_name:B.party_name,amount:Number(B.amount||0),status:B.status,notes:B.notes,data:x};r?await $(`/api/module-records/${r.id}`,{method:"PUT",body:JSON.stringify(_)}):await $("/api/module-records",{method:"POST",body:JSON.stringify(_)}),C(),k(`${i} saved`),l()};const P=document.getElementById("modDelBtn");P&&(P.onclick=async()=>{await $(`/api/module-records/${r.id}`,{method:"DELETE"}),C(),k("Moved to Restore Deleted Docs"),l()})}})}l()}async function Fe(e,t,n="customer",i="Payment Receipts"){const a=n==="customer",d=a?"Payment Receipt":i,l=t.getScreenState?t.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let c=l.q||"",u=l.dateRange||"all",r=!!l.showFilters;const b=()=>{var v;return(v=t.setScreenState)==null?void 0:v.call(t,`pay:${n}`,{q:c,dateRange:u,showFilters:r})};async function p(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${o(d)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const v=await $(`/api/payments?party_type=${n}`);s(v)}function s(v){const g=v.filter(T=>!(!St(T.payment_date,u)||c&&!String((T.party_name||"")+(T.reference||"")+(T.payment_mode||T.mode||"")).toLowerCase().includes(c.toLowerCase()))),m=!v.length&&!c&&u==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${o(d)}</h1></div>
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

        ${r?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(T=>`<button type="button" class="filter-chip ${u===T.id?"active":""}" data-pdr="${T.id}">${T.label}</button>`).join("")}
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
            <div style="font-size:14px;color:#64748b;margin-top:4px">${a?"Create New Payment Receipt":"Record New Payment"}</div>
            <button type="button" class="btn btn-primary" id="payEmptyCreateBtn" style="margin-top:20px;padding:12px 26px;border-radius:999px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>+</span><span>${a?"Create New Receipt":"Create New Payment"}</span>
            </button>
          </div>
        `:g.length?g.map(T=>`
          <div class="ref-inv-card pay-row-card" data-id="${T.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${o(T.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${T.reference?`#${o(T.reference)} · `:""}${L(T.payment_date)} · ${o(T.payment_mode||T.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${a?"#16a34a":"#dc2626"}">${S(T.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const y=()=>a?t.navigate("receipt-create"):yt(n,{},p,t);document.getElementById("pAddBtn").onclick=y;const h=document.getElementById("payEmptyCreateBtn");h&&(h.onclick=y),document.getElementById("payFilterToggleBtn").onclick=()=>{r=!r,b(),s(v)},document.getElementById("paySearchInp").oninput=T=>{c=T.target.value,b(),s(v)},document.querySelectorAll("[data-pdr]").forEach(T=>{T.onclick=()=>{u=T.dataset.pdr,b(),s(v)}}),document.querySelectorAll(".pay-row-card").forEach(T=>{T.onclick=()=>{var _;const P=g.find(f=>String(f.id)===T.dataset.id);if(!P)return;const I=P.payment_mode||P.mode||"Cash",B=((_=t.boot)==null?void 0:_.business)||{},N={number:P.reference||`REC-${P.id}`,invoice_date:P.payment_date,customer_name:P.party_name,taxable_total:P.amount,grand_total:P.amount,items:[{product_name:`${a?"Payment Receipt":"Payment"} (${I})${P.reference?` · ${P.reference}`:""}`,quantity:1,unit:"NOS",rate:P.amount,total:P.amount}]},x=ot(N,B,d);D({title:`${a?"Payment Receipt":"Payment Voucher"} #${P.reference||P.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${o(P.party_name||"-")}</div>
              <div class="text-xs muted">${L(P.payment_date)} · Mode: ${o(I)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${S(P.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>bt(x,N.number),document.getElementById("pRecWaBtn").onclick=()=>st({html:x,filename:xt("payment_receipt",N.number,P.party_name||B.name),title:`${d} ${N.number}`,text:wt(P.party_name||B.name,B.name),preferWhatsApp:!0})}})}})}p()}async function ka(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>t.back();const i=await $("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(a.customer_name)}</div><div class="text-xs muted">${o(a.number)} · ${L(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(a.grand_total)}</div><span class="${mt(a.status)}">${o(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${a.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>t.back(),document.getElementById("soAddBtn").onclick=()=>Sa(n,t),e.querySelectorAll(".so-conv").forEach(a=>{a.onclick=async()=>{await $(`/api/sales-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),k("Converted to Invoice"),await t.reloadBoot(),n()}}),e.querySelectorAll(".so-del").forEach(a=>{a.onclick=async()=>{await $(`/api/sales-orders/${a.dataset.id}`,{method:"DELETE"}),k("Moved to trash"),n()}})}n()}function Sa(e,t){var l,c,u;const n=((l=t.boot)==null?void 0:l.customers)||[],i=((c=t.boot)==null?void 0:c.products)||[],a={customer_id:((u=n[0])==null?void 0:u.id)||"",order_date:V(),due_date:Bt(V(),10),items:i[0]?[{product_id:i[0].id,product_name:i[0].name,quantity:1,rate:Number(i[0].sale_price||100),gst_rate:Number(i[0].gst_rate??18)}]:[]};function d(){D({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(r=>`<option value="${r.id}" ${String(r.id)===String(a.customer_id)?"selected":""}>${o(r.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${a.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${a.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((r,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${o(r.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${b}" type="number" step="0.01" min="0.01" value="${r.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${r.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=r=>{a.customer_id=r.target.value},document.getElementById("soDate").onchange=r=>{a.order_date=r.target.value},document.getElementById("soDue").onchange=r=>{a.due_date=r.target.value},document.getElementById("soAddItemBtn").onclick=()=>$t({title:"Add Product",items:i,labelFn:r=>r.name,subFn:r=>`${S(r.sale_price||0)} · Stock ${Number(r.current_stock??0)}`,onSelect:r=>{a.items.push({product_id:r.id,product_name:r.name,quantity:1,rate:Number(r.sale_price||0),gst_rate:Number(r.gst_rate??18)}),d()}}),document.querySelectorAll(".so-rem").forEach(r=>{r.onclick=()=>{a.items.length>1&&(a.items.splice(Number(r.dataset.idx),1),d())}}),document.querySelectorAll(".so-qty").forEach(r=>{r.oninput=()=>{a.items[Number(r.dataset.idx)].quantity=Number(r.value||1)}}),document.querySelectorAll(".so-rate").forEach(r=>{r.oninput=()=>{a.items[Number(r.dataset.idx)].rate=Number(r.value||0)}}),document.getElementById("soForm").onsubmit=async r=>{r.preventDefault(),await $("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(a.customer_id),order_date:a.order_date,due_date:a.due_date,items:a.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),C(),k("Sales Order saved"),e()}}})}d()}function Ia(e=""){const t=String(e||"").split(",").map(a=>a.trim()).filter(Boolean);let n="",i="";if(t.length&&/\b\d{6}\b/.test(t[t.length-1])){const a=t[t.length-1].match(/(\d{6})/);a&&(n=a[1])}return t.length>=2&&(i=t[t.length-1].replace(/[-\s]*\d{6}/,"").trim()||t[t.length-2]||""),{city:i,pincode:n}}async function Ea(e,t,n={}){var I;const i=((I=t.boot)==null?void 0:I.business)||{},a=n.editId||null,d=n.editModuleId||null,l=n.invoiceType||"Tax";let c=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,u=!1,r=!0,b=null;const p={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:V(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let s={invoice_type:l,sub_type:l==="DeliveryChallan"?"Delivery Challan":l==="CreditNote"?"Credit Note":l==="DebitNote"?"Debit Note":"",retail_prefix:"",customer_id:"",number:"",invoice_date:V(),due_date:l==="Retail"?V():Bt(V(),15),place_of_supply:i.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:l==="Retail"?"This is an electronically generated document.":i.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:"",payment_status:l==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:l==="Retail"?"Cash":"UPI",extra:p,items:[]};function v(B){var x,_,f;const N=(((x=t.boot)==null?void 0:x.customers)||[]).find(E=>String(E.id)===String(B));N&&(s.customer_gstin=N.gstin||"",s.billing_address=N.billing_address||"",s.shipping_address=N.shipping_address||N.billing_address||"",s.place_of_supply=N.state||((f=(_=t.boot)==null?void 0:_.business)==null?void 0:f.state)||"Andhra Pradesh")}if(a)try{const B=await $(`/api/invoices/${a}`);s={...s,invoice_type:B.invoice_type||"Tax",customer_id:B.customer_id,number:B.number||"",invoice_date:B.invoice_date||V(),due_date:B.due_date||Bt(V(),15),place_of_supply:B.place_of_supply||i.state||"Andhra Pradesh",billing_address:B.billing_address||B.customer_address||"",shipping_address:B.shipping_address||"",customer_gstin:B.customer_gstin||"",cash_discount:Number(B.cash_discount||0),additional_charges:Number(B.additional_charges||0),round_off_auto:Number(B.round_off||0)!==0,terms_conditions:B.terms_conditions||i.terms_conditions||s.terms_conditions,notes:B.notes||"",include_signature:B.include_signature!==0,attachment_url:B.attachment_url||"",payment_status:B.status||"Unpaid",items:(B.items||[]).map(N=>({product_id:N.product_id,name:N.product_name||"",hsn_sac:N.hsn_sac||"",quantity:Number(N.quantity||1),unit:N.unit||"PCS",rate:Number(N.rate||0),discount_rate:Number(N.discount_rate||0),gst_rate:Number(N.gst_rate||0)}))}}catch(B){k(B.message)}else if(d)try{const x=(await $(`/api/module-records?module=${encodeURIComponent(l==="DeliveryChallan"?"delivery-challans":l==="CreditNote"?"credit-notes":"debit-notes")}`)).find(_=>String(_.id)===String(d));if(x){const _=typeof x.data=="string"?(()=>{try{return JSON.parse(x.data)}catch{return{}}})():x.data||{};s={...s,sub_type:_.sub_type||s.sub_type,customer_id:_.customer_id||"",number:x.doc_number||"",invoice_date:x.record_date||V(),billing_address:_.billing_address||"",customer_gstin:_.customer_gstin||"",notes:x.notes||"",terms_conditions:_.terms_conditions||s.terms_conditions,items:Array.isArray(_.items)?_.items.map(f=>({product_id:f.product_id,name:f.product_name||f.name||"Item",hsn_sac:f.hsn_sac||"",quantity:Number(f.quantity||1),unit:f.unit||"PCS",rate:Number(f.rate||0),discount_rate:Number(f.discount_rate||0),gst_rate:Number(f.gst_rate||0)})):[]}}}catch(B){k(B.message)}function g(){var M;const B=((M=t.boot)==null?void 0:M.business)||i,N=(s.place_of_supply||B.state)&&B.state&&s.place_of_supply!==B.state;let x=0,_=0,f=0,E=0,q=0,O=0;const R=s.items.map(W=>{const tt=Number(W.quantity||0),Y=Number(W.rate||0),G=Number(W.discount_rate||0),J=Number(W.gst_rate||0),Z=s.tax_inclusive&&J>0?Y/(1+J/100):Y,Q=tt*Z,et=Q*(G/100),lt=Math.max(0,Q-et),rt=lt*(J/100),It=N?rt:0,Et=N?0:rt/2,nt=N?0:rt/2;return x+=Q,_+=et,f+=lt,E+=Et,q+=nt,O+=It,{...W,effective_rate:Number(Z.toFixed(4)),taxable_amount:lt,cgst:Et,sgst:nt,igst:It,total:lt+rt}}),w=f+E+q+O-Number(s.cash_discount||0)+Number(s.additional_charges||0),U=s.round_off_auto?Math.round(w)-w:0,H=Math.max(0,w+U);return{interState:N,subtotal:x,discountTotal:_,taxable:f,cgst:E,sgst:q,igst:O,roundOff:U,grand:H,computedItems:R}}function m(B){const N=s.items[B];N&&D({title:`Edit ${N.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${N.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${ee.map(x=>`<option ${x===N.unit?"selected":""}>${x}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${N.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${N.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${zt.map(x=>`<option value="${x}" ${Number(N.gst_rate)===x?"selected":""}>${x}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${o(N.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=x=>{x.preventDefault();const _=Object.fromEntries(new FormData(x.target).entries());s.items[B]={...N,quantity:Number(_.quantity||1),unit:_.unit,rate:Number(_.rate||0),discount_rate:Number(_.discount_rate||0),gst_rate:Number(_.gst_rate||0),hsn_sac:_.hsn_sac},C(),y()}}})}function y(){var H,M;if(s.invoice_type==="Retail"){T();return}const B=((H=t.boot)==null?void 0:H.business)||{},N=((M=t.boot)==null?void 0:M.customers)||[],x=g(),_=N.find(W=>String(W.id)===String(s.customer_id)),f=s.invoice_type==="Retail"?"Retail Invoice":s.invoice_type==="Proforma"?"Proforma Invoice":s.invoice_type==="DebitNote"?"Debit Note":s.invoice_type==="CreditNote"?s.sub_type||"Credit Note":s.invoice_type==="DeliveryChallan"?s.sub_type||"Delivery Challan":s.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",E=s.invoice_type==="Proforma",q=s.invoice_type==="DebitNote",O=s.invoice_type==="CreditNote",R=s.invoice_type==="DeliveryChallan",w=q||O||R,U=a||d?R?`Edit ${s.sub_type||"Delivery Challan"}`:O?"Edit Credit Note":q?"Edit Debit Note":E?"Edit Proforma Invoice":"Edit Invoice":R?`Create ${s.sub_type||"Delivery Challan"}`:O?"Create Credit Note":q?"Create Debit Note":E?"Create Proforma Invoice":"Create Invoice";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${o(U)}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      ${O?`
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note","Sales Return"].map(W=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${W}" ${(s.sub_type||"Credit Note")===W?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${W}</span>
            </label>
          `).join("")}
        </div>
      `:R?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan","Inward Delivery Challan"].map(W=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${W}" ${(s.sub_type||"Delivery Challan")===W?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${W}</span>
            </label>
          `).join("")}
        </div>
      `:`
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${o(f)}</span>
            <span style="font-size:13px">▾</span>
          </button>
        </div>
      `}

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice / Voucher No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">${w?`<strong style="color:#31398c">${o(s.number||"1")}</strong>`:`Invoice No: <strong style="color:#31398c">${o(s.number||"Auto")}</strong>`}</div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${L(s.invoice_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </div>
        </button>

        <!-- Block 2: Firm / Company Details + Dispatch Address -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${o(B.name||"My Company")}</div>
              ${B.gstin?`<div class="text-xs muted">GSTIN: ${o(B.gstin)} · ${o(B.state||"")}</div>`:""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn-pill-indigo" id="invDispatchBtn">
              ${s.shipping_address?O?"✓ Shipping Address":"✓ Dispatch Address":O?"+ Shipping Address":"+ Dispatch Address"}
            </button>
          </div>
        </div>

        <!-- Block 3: Buyer Details -->
        <div class="ref-block">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
            <span>👤</span><span>Buyer Details</span>
          </div>
          ${_?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${o(_.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${_.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${o(_.gstin)}</div>`:""}
              ${s.billing_address?`<div class="text-xs muted" style="margin-top:2px">${o(s.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${o(s.place_of_supply)}</div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">+ Select Buyer</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${s.items.length?`(${s.items.length})`:""}</span>
            </div>
            ${s.items.length?`<label class="text-xs muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="invTaxIncChk" ${s.tax_inclusive?"checked":""}> Tax Incl.</label>`:""}
          </div>

          ${x.computedItems.map((W,tt)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${o(W.name)}</strong>
                <strong style="font-size:14px;color:#111827">${S(W.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${W.quantity} ${o(W.unit)} × ${S(W.rate)} · GST ${W.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${tt}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${tt}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${!a&&!w?`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(s.record_payment_amount||0)>0?`✓ Received ${S(s.record_payment_amount)} (${o(s.record_payment_mode)})`:"+ Receive Payment"}
            </button>
          </div>
        `:""}

        <!-- Collapsible Optional Details (Images 3, 8, 9) -->
        <div class="ref-block" style="padding-top:10px;padding-bottom:10px">
          <button type="button" id="toggleOptionalBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${r?"▾":"▸"}</span>
          </button>

          ${r?`
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🚚</span><span style="font-size:15px">Transport Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${s.extra.vehicle_no||s.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            ${R?`
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${s.notes?"Edit":"+ Add"}</button>
              </div>
            `:""}

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${s.extra.additional_fields.map((W,tt)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${o(W.label)}:</strong> ${o(W.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${tt}" style="color:#dc2626">✕</button>
                </div>
              `).join("")}
              <button type="button" id="optAddFieldBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:600;font-size:13px;padding-left:6px">
                <span style="background:#31398c;color:#fff;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:14px">+</span>
                <span>Add Fields</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📄</span><span style="font-size:15px">Other Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optOtherBtn">${s.cash_discount||s.additional_charges||s.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🏦</span><span style="font-size:15px">Bank Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${B.bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <button type="button" class="ref-terms-box" id="optTermsBoxBtn" style="width:100%;text-align:left">
                <span style="flex:1;white-space:pre-line">${o(s.terms_conditions.split(`
`).slice(0,2).join(`
`))}</span>
                <span>▾</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>✍</span><span style="font-size:15px">Signature and Stamp</span></div>
              <button type="button" class="btn-pill-indigo" id="optSigBtn">${s.include_signature?"Enabled":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <!-- Sticky Bottom Amount & Save Bar -->
      <div class="ref-sticky-footer">
        <button type="button" id="totBreakupBtn" style="width:100%;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;font-size:15px;color:#111827">
          <span>Total Invoice Amount</span>
          <span style="color:#16a34a">↙</span>
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(x.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${a||d?w?"Update":E?"Update Proforma Invoice":"Update Invoice":w?"Save":E?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,h()}function h(){document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("invGearBtn").onclick=()=>{var O;const f=g(),E=(((O=t.boot)==null?void 0:O.customers)||[]).find(R=>String(R.id)===String(s.customer_id)),q={number:s.number||"INV1",invoice_date:s.invoice_date,due_date:s.due_date,invoice_type:s.invoice_type,customer_name:(E==null?void 0:E.name)||"Sample Buyer",billing_address:s.billing_address||(E==null?void 0:E.billing_address)||"",customer_gstin:s.customer_gstin||(E==null?void 0:E.gstin)||"",customer_phone:(E==null?void 0:E.phone)||"",customer_state:s.place_of_supply,taxable_total:f.taxable,cgst_total:f.cgst,sgst_total:f.sgst,igst_total:f.igst,grand_total:f.grand,terms_conditions:s.terms_conditions,include_signature:s.include_signature?1:0,items:f.computedItems.map(R=>({product_name:R.name,hsn_sac:R.hsn_sac,quantity:R.quantity,unit:R.unit,rate:R.rate,discount_rate:R.discount_rate,gst_rate:R.gst_rate,total:R.total}))};Na(t,q,s,()=>y())},document.querySelectorAll('input[name="cnSubType"]').forEach(f=>{f.onchange=()=>{f.checked&&(s.sub_type=f.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach(f=>{f.onchange=()=>{f.checked&&(s.sub_type=f.value,y())}});const B=document.getElementById("optNotesBtn");B&&(B.onclick=()=>{D({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${o(s.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=f=>{f.preventDefault(),s.notes=f.target.notes.value.trim(),C(),y()}}})});const N=document.getElementById("invTypePickBtn");N&&(N.onclick=()=>{D({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(f=>{f.onclick=()=>{var E;if(s.invoice_type=f.dataset.picktype,s.invoice_type==="Retail"){const q=(((E=t.boot)==null?void 0:E.customers)||[]).find(O=>/cash|walk[-\s]?in/i.test(O.name||""));q&&!s.customer_id&&(s.customer_id=q.id,v(q.id)),s.payment_status="Paid"}C(),y()}})}})}),document.getElementById("invMetaBlockBtn").onclick=()=>{D({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${o(s.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(f=>`<option ${s.payment_status===f?"selected":""}>${f}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${o(s.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${o(s.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${qt.map(f=>`<option ${f===s.place_of_supply?"selected":""}>${o(f)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=f=>{f.preventDefault();const E=Object.fromEntries(new FormData(f.target).entries());s.number=E.number,s.payment_status=E.payment_status,s.invoice_date=E.invoice_date,s.due_date=E.due_date,s.place_of_supply=E.place_of_supply,C(),y()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>kt(t,()=>y()),document.getElementById("invDispatchBtn").onclick=()=>{D({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${o(s.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${o(s.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=f=>{f.preventDefault(),s.billing_address=f.target.billing.value,s.shipping_address=f.target.shipping.value,C(),y()}}})},document.getElementById("selectBuyerBtn").onclick=()=>Lt(t,f=>{s.customer_id=f.id,v(f.id),y()}),document.getElementById("addItemOverlayBtn").onclick=()=>Xt(t,s.items,f=>{s.items=f,y()});const x=document.getElementById("invTaxIncChk");x&&(x.onchange=f=>{s.tax_inclusive=f.target.checked,y()}),document.querySelectorAll(".edit-line-btn").forEach(f=>{f.onclick=()=>m(Number(f.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(f=>{f.onclick=()=>{s.items.splice(Number(f.dataset.idx),1),y()}});const _=document.getElementById("recPaySheetBtn");_&&(_.onclick=()=>{const f=g().grand;D({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${o(s.record_payment_amount||(f?f.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(E=>`<option ${s.record_payment_mode===E?"selected":""}>${E}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=E=>{E.preventDefault();const q=Number(E.target.amount.value||0);s.record_payment_amount=q>0?String(q):"",s.record_payment_mode=E.target.mode.value,q>=f&&f>0?s.payment_status="Paid":q>0&&(s.payment_status="Partial"),C(),y()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{r=!r,y()},r&&(document.getElementById("optTransportBtn").onclick=()=>{D({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${o(s.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${o(s.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${o(s.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${s.extra.reverse_charge==="No"?"selected":""}>No</option><option ${s.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=f=>{f.preventDefault();const E=Object.fromEntries(new FormData(f.target).entries());s.extra={...s.extra,...E},C(),y()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{D({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=f=>{f.preventDefault(),s.extra.additional_fields.push({label:f.target.label.value,value:f.target.value.value}),C(),y()}}})},document.querySelectorAll(".rem-add-field").forEach(f=>{f.onclick=()=>{s.extra.additional_fields.splice(Number(f.dataset.i),1),y()}}),document.getElementById("optOtherBtn").onclick=()=>{D({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${s.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${s.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${s.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${o(s.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=f=>{f.preventDefault(),s.cash_discount=Number(f.target.cash_discount.value||0),s.additional_charges=Number(f.target.additional_charges.value||0),s.round_off_auto=f.target.round_off.checked,s.notes=f.target.notes.value,C(),y()}}})},document.getElementById("optBankBtn").onclick=()=>{var E;const f=((E=t.boot)==null?void 0:E.business)||{};D({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${o(f.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${o(f.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async q=>{q.preventDefault(),await $("/api/business",{method:"PUT",body:JSON.stringify({...f,bank_details:q.target.bank_details.value,upi_id:q.target.upi_id.value})}),await t.reloadBoot(),C(),k("Bank details saved"),y()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{D({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${o(s.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=f=>{f.preventDefault(),s.terms_conditions=f.target.terms.value,C(),y()}}})},document.getElementById("optSigBtn").onclick=()=>{D({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${s.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=f=>{s.include_signature=f.target.checked,y()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const f=g();D({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${S(f.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${S(f.taxable)}</strong></div>
          ${f.interState?`<div class="list-row"><span>IGST</span><strong>${S(f.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${S(f.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${S(f.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${S(f.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${S(f.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>P()}function T(){var O,R;const B=((O=t.boot)==null?void 0:O.business)||{},N=((R=t.boot)==null?void 0:R.customers)||[],x=g(),_=N.find(w=>String(w.id)===String(s.customer_id)),f=Number((x.cgst+x.sgst+x.igst).toFixed(2)),E=w=>Number(w||0).toFixed(2),q=w=>Number(w||0)%1===0?String(Number(w||0)):Number(w||0).toFixed(2);if(e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${b?"Retail Invoice":a?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
          ${b?"Update":a?"Save":"Create"}
        </button>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${o(s.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${o(s.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${o(s.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${b?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${o(B.name||"Flybirdmedia")}</div>
            ${B.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${o(B.address)}</div>`:""}
            ${B.state?`<div class="text-sm muted">${o(B.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${_?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${o(_.name)}</div>
                ${_.phone||_.email?`<div class="text-xs muted">${o(_.phone||_.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${s.items.map((w,U)=>{const H=Number(w.quantity||0)*Number(w.rate||0)*(1-Number(w.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${o(w.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${U}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${U}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${q(w.quantity)} x ${q(w.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${q(H)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${s.items.length>0||b?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${E(x.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${E(x.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${E(f)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${E(f)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${E(x.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${o(s.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${o(s.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${o(s.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${o(s.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${o(s.terms_conditions)}">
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
    `,document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("retDateInp").onchange=w=>{s.invoice_date=w.target.value},document.getElementById("retPrefixInp").oninput=w=>{s.retail_prefix=w.target.value},document.getElementById("retNoInp").oninput=w=>{s.number=w.target.value},document.getElementById("retEditBizBtn").onclick=()=>kt(t,()=>y()),document.getElementById("retAddBuyerBtn").onclick=()=>Pa(t,w=>{s.customer_id=w.id,v(w.id),y()}),document.getElementById("retPickBuyerListBtn").onclick=()=>Lt(t,w=>{s.customer_id=w.id,v(w.id),y()}),document.getElementById("retAddProdBtn").onclick=()=>Xt(t,s.items,w=>{s.items=w,y()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(w=>{w.onclick=()=>m(Number(w.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(w=>{w.onclick=()=>{s.items.splice(Number(w.dataset.idx),1),y()}}),document.getElementById("retOptF1").oninput=w=>{s.extra.opt_f1=w.target.value},document.getElementById("retOptV1").oninput=w=>{s.extra.opt_v1=w.target.value},document.getElementById("retOptF2").oninput=w=>{s.extra.opt_f2=w.target.value},document.getElementById("retOptV2").oninput=w=>{s.extra.opt_v2=w.target.value},document.getElementById("retTermsInp").oninput=w=>{s.terms_conditions=w.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>P(),b){const w=b,U=ot(w,B,"Retail Invoice"),H=xt("retail_invoice",w.number,w.customer_name||B.name),M=wt(w.customer_name||B.name,B.name);document.getElementById("retBarPreview").onclick=()=>Kt(w.id,t),document.getElementById("retBarSend").onclick=()=>st({html:U,filename:H,title:`Retail Invoice ${w.number}`,text:M,phone:w.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>st({html:U,filename:H,title:`Retail Invoice ${w.number}`,text:M,phone:w.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>st({html:U,filename:H,title:`Retail Invoice ${w.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>bt(U,w.number)}}async function P(){var N,x,_;if(u)return;if(!s.customer_id&&s.invoice_type==="Retail"){const f=((N=t.boot)==null?void 0:N.customers)||[],E=f.find(q=>/cash|walk[-\s]?in/i.test(q.name||""))||f[0];E&&(s.customer_id=E.id)}if(!s.customer_id){k("Select a Buyer first");return}if(!s.items.length){k("Add at least one item");return}u=!0;const B=document.getElementById("saveInvoiceBtn");B&&(B.disabled=!0,B.textContent="Saving...");try{const f=g(),E=[s.extra.opt_f1&&s.extra.opt_v1?`${s.extra.opt_f1}: ${s.extra.opt_v1}`:"",s.extra.opt_f2&&s.extra.opt_v2?`${s.extra.opt_f2}: ${s.extra.opt_v2}`:""].filter(Boolean),q=[s.notes,s.extra.vehicle_no?`Vehicle: ${s.extra.vehicle_no}`:"",s.extra.challan_no?`Challan: ${s.extra.challan_no}`:"",...E,...s.extra.additional_fields.map(H=>`${H.label}: ${H.value}`)].filter(Boolean).join(" | ");let O=s.number.trim();O&&s.retail_prefix.trim()&&!O.startsWith(s.retail_prefix.trim())&&(O=`${s.retail_prefix.trim()}${O}`);const R={customer_id:Number(s.customer_id),number:O||void 0,invoice_date:s.invoice_date,due_date:s.due_date,place_of_supply:s.place_of_supply,invoice_type:s.invoice_type,billing_address:s.billing_address,shipping_address:s.shipping_address,customer_gstin:s.customer_gstin,cash_discount:Number(s.cash_discount||0),additional_charges:Number(s.additional_charges||0),round_off:Number(f.roundOff.toFixed(2)),terms_conditions:s.terms_conditions,notes:q,attachment_url:s.attachment_url||null,include_signature:s.include_signature?1:0,status:s.payment_status,client_request_id:c,record_payment_amount:s.record_payment_amount?Number(s.record_payment_amount):0,record_payment_mode:s.record_payment_mode,items:f.computedItems.map(H=>({product_id:Number(H.product_id),hsn_sac:H.hsn_sac,quantity:Number(H.quantity||1),unit:H.unit,rate:Number(H.effective_rate||0),discount_rate:Number(H.discount_rate||0),gst_rate:Number(H.gst_rate||0)}))};if(s.invoice_type==="DebitNote"||s.invoice_type==="CreditNote"||s.invoice_type==="DeliveryChallan"){const H=s.invoice_type==="CreditNote",M=s.invoice_type==="DeliveryChallan",W=M?"delivery-challans":H?"credit-notes":"debit-notes",tt=M?s.sub_type||"Delivery Challan":H?s.sub_type||"Credit Note":s.sub_type||"Debit Note",Y=M?"DC":H?"CN":"DN",G=(((x=t.boot)==null?void 0:x.customers)||[]).find(Q=>String(Q.id)===String(s.customer_id)),J={module_key:W,doc_number:R.number||`${Y}-${Date.now().toString().slice(-4)}`,title:`${tt} - ${(G==null?void 0:G.name)||"Party"}`,party_name:(G==null?void 0:G.name)||"Party",record_date:s.invoice_date,amount:Number(f.grand.toFixed(2)),status:"Active",notes:q,data:{sub_type:tt,customer_id:Number(s.customer_id),customer_gstin:s.customer_gstin||(G==null?void 0:G.gstin)||"",customer_phone:(G==null?void 0:G.phone)||"",billing_address:s.billing_address,taxable_total:Number(f.taxable.toFixed(2)),cgst_total:Number(f.cgst.toFixed(2)),sgst_total:Number(f.sgst.toFixed(2)),igst_total:Number(f.igst.toFixed(2)),terms_conditions:s.terms_conditions,items:f.computedItems.map(Q=>({product_id:Q.product_id,product_name:Q.name,hsn_sac:Q.hsn_sac,quantity:Q.quantity,unit:Q.unit,rate:Q.rate,discount_rate:Q.discount_rate,gst_rate:Q.gst_rate,total:Q.total}))}};let Z;d?(Z=await $(`/api/module-records/${d}`,{method:"PUT",body:JSON.stringify(J)}),Z={id:d,...J,...Z},k(`${tt} updated`)):(Z={id:(await $("/api/module-records",{method:"POST",body:JSON.stringify(J)})).id,...J},k(`${tt} saved — opening PDF Draft`)),await Xe(Z,t,{moduleKey:W,onDone:()=>t.navigate(`module-${W}`)});return}const w=a||(b==null?void 0:b.id)||null;let U=w;if(w)await $(`/api/invoices/${w}`,{method:"PUT",body:JSON.stringify(R)}),k("Invoice updated");else{const H=await $("/api/invoices",{method:"POST",body:JSON.stringify(R)});U=H.id,H.number&&(s.number=H.number)}if(await t.reloadBoot(),s.invoice_type==="Retail"&&U)b=await $(`/api/invoices/${U}`),y(),Ca(b,((_=t.boot)==null?void 0:_.business)||{});else if(U){k("Invoice saved — opening PDF Draft");const H=s.invoice_type==="Proforma"?"module-proforma":"invoices";await Kt(U,t,{onDone:()=>t.navigate(H)})}else t.navigate(s.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(f){k(f.message)}finally{u=!1,B&&(B.disabled=!1,B.textContent=s.invoice_type==="Retail"?b?"Update":a?"Save":"Create":a?"Update Invoice":"Save Invoice")}}y()}function Na(e,t,n,i){var g;const a=((g=e.boot)==null?void 0:g.business)||{},d=t.invoice_type==="DebitNote",l=t.invoice_type==="CreditNote",c=t.invoice_type==="DeliveryChallan",u=c?"nb_dc_template":l?"nb_cn_template":d?"nb_dn_template":"nb_invoice_template";let r=l?"Classic":localStorage.getItem(u)||localStorage.getItem("nb_invoice_template")||"Classic";const b={optional:!0,primary:!0,doc:!0,pdf:!0},p=document.createElement("div");p.className="ref-overlay-page";function s(m,y){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${m}" ${y?"checked":""}><span class="slider"></span></label>`}function v(){const m=he(),y=c?(n==null?void 0:n.sub_type)||"Delivery Challan":l?(n==null?void 0:n.sub_type)||"Credit Note":d?"Debit Note":t.invoice_type==="Proforma"?"Proforma Invoice":t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",h=(t.items||[]).length>0,T={...t,number:t.number||"INV-1",customer_name:h?t.customer_name:"Sample Buyer Enterprises",billing_address:h?t.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:h?t.customer_gstin:"37AABCU9603R1ZM",taxable_total:h?t.taxable_total:2375,cgst_total:h?t.cgst_total:213.75,sgst_total:h?t.sgst_total:213.75,grand_total:h?t.grand_total:2802.5,include_signature:m.show_signature?1:0,items:h?t.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},P=ot(T,a,y,r);p.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">${c?"Delivery Challan Settings":l?"Credit Note Settings":d?"Debit Note Settings":"Invoice Settings"}</h2>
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
            <strong style="font-size:16px;color:#1e293b">${c?"Delivery Challan PDF":l?"Credit Note PDF":d?"Debit Note PDF":"Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${(l?[["Classic","#dbeafe","1px solid #1e293b","CREDIT NOTE"]]:[["Classic","#dbeafe","1px solid #1e293b","TAX INVOICE"],["Tally","#fff","1px solid #111827","TALLY GRID"],["Clean","#fff","none","CLEAN"],["Detailed","#dbeafe","1px solid #1e3a8a","DETAILED"]]).map(([x,_,f,E])=>`
              <button type="button" class="is-tpl-card" data-tpl="${x}" style="text-align:center;background:#fff;border:2px solid ${r===x?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${_};padding:3px 4px;border-bottom:${f==="none"?"1.5px solid #1e3a8a":f}">${E}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${f==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${x==="Tally"||x==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${x==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${r===x?"#31398c":"#334155"}">${x}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${l?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(l?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([x,_,f])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${x}</span>
                ${s(f,m[f])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${_}</div>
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
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([x,_,f])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${x}</span><span>${_}</span></span>
                  ${s(f,m[f])}
                </div>
              `).join("")}
              <button type="button" id="isAddFieldsBtn" style="margin-top:8px;display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
                <span style="font-size:18px">+</span><span>Add Fields to Invoice</span>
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
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([x,_])=>`
                <div class="list-row" style="padding:10px 0"><span>${x}</span>${s(_,m[_])}</div>
              `).join("")}
              <button type="button" class="list-row is-prim-row" data-act="prefix" style="padding:10px 0"><span>Prefix Management</span><span>›</span></button>
              <div class="list-row" style="padding:10px 0"><span>Notes</span>${s("doc_notes",m.doc_notes)}</div>
              <div class="list-row" style="padding:10px 0;border-bottom:none"><span>Receiver Signature</span>${s("receiver_signature",m.receiver_signature)}</div>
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
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([x,_,f])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${x}</span>
                    ${f?`<button type="button" class="is-edit-pdf-txt" data-ek="${f}" data-lbl="${x}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${s(_,m[_])}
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
      </div>`;const I=p.querySelector("#isPreviewScaler"),B=p.querySelector("#isPreviewFrame");if(B&&I){const x=I.clientWidth||window.innerWidth-40,_=Math.min(.48,x/794);B.style.transform=`scale(${_})`,I.style.height=`${Math.round(1070*_)}px`,B.onload=()=>{var f,E;try{const q=(E=(f=B.contentDocument)==null?void 0:f.body)==null?void 0:E.scrollHeight;q&&(B.style.height=`${q+20}px`,I.style.height=`${Math.round((q+16)*_)}px`)}catch{}},B.srcdoc=P}p.querySelector("#isBackBtn").onclick=()=>{p.remove(),i&&i()},p.querySelector("#isHelpBtn").onclick=()=>Ot(),p.querySelector("#isGetItBtn").onclick=()=>kt(e,()=>v()),p.querySelectorAll(".is-tpl-card").forEach(x=>{x.onclick=()=>{r=x.dataset.tpl,localStorage.setItem(u,r),k(`${r} template selected`),v()}}),p.querySelectorAll(".is-sec-toggle").forEach(x=>{x.onclick=()=>{b[x.dataset.sec]=!b[x.dataset.sec],v()}}),p.querySelectorAll(".is-cfg-chk").forEach(x=>{x.onchange=_=>{const f=x.dataset.cfg,E=_.target.checked;De({[f]:E}),f==="doc_round_off"&&(n.round_off_auto=E),f==="doc_tax_inclusive"&&(n.tax_inclusive=E),f==="show_signature"&&(n.include_signature=E),v()}});const N=p.querySelector("#isAddFieldsBtn");N&&(N.onclick=()=>{const x=window.prompt("Custom Field Name (e.g. PO Number)");if(!x)return;const _=window.prompt(`Default value for ${x}:`)||"";n.extra.additional_fields.push({label:x.trim(),value:_.trim()}),k(`Added field ${x}`)}),p.querySelectorAll(".is-prim-row").forEach(x=>{x.onclick=()=>{const _=x.dataset.act;if(_==="company")return kt(e,()=>v());if(_==="party")return Lt(e,()=>v());if(_==="items")return Xt(e,n.items,f=>{n.items=f,v()});k("Configured in Invoice Form")}}),p.querySelectorAll(".is-edit-pdf-txt").forEach(x=>{x.onclick=()=>{const _=x.dataset.ek,f=m[_]||"",E=window.prompt(`Edit ${x.dataset.lbl}`,f);E!==null&&(De({[_]:E.trim()}),v())}}),p.querySelector("#isRenameLabelsBtn").onclick=()=>k("Custom labels follow active template"),p.querySelector("#isResetDefaultBtn").onclick=()=>{ga(),r="Classic",localStorage.setItem("nb_invoice_template","Classic"),k("Invoice settings reset to default"),v()}}document.body.appendChild(p),v()}function kt(e,t){var u;const n={...((u=e.boot)==null?void 0:u.business)||{}},i=Ia(n.address||"");let a=n.logo_url||"",d=[];const l=document.createElement("div");l.className="ref-overlay-page";function c(){const r=Vt(a);l.innerHTML=`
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
        <div class="ref-outline-field"><label>City</label><input id="bzCity" value="${o(i.city||"")}" placeholder="Visakhapatnam"></div>
        <div class="ref-outline-field"><label>State</label>
          <select id="bzState">${qt.map(b=>`<option ${b===(n.state||"Andhra Pradesh")?"selected":""}>${o(b)}</option>`).join("")}</select>
        </div>
        <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${o(i.pincode||"")}" placeholder="531011"></div>
        <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${o(n.pan||"")}"></div>
        <div class="ref-outline-field"><label>E-mail</label><input id="bzEmail" type="email" value="${o(n.email||"")}"></div>

        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${r?`<img src="${o(r)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${d.map((b,p)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${o(b.label)}:</strong> ${o(b.value)}</span><button type="button" data-re="${p}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>l.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const b=await fe();if(!b)return;a=(await $("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:b.dataBase64,folder:"logos",filename:b.filename})})).url,k("Logo uploaded"),c()},document.getElementById("bzAddFieldBtn").onclick=()=>{const b=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!b)return;const p=window.prompt(`Value for ${b}`)||"";d.push({label:b,value:p}),c()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const b=document.getElementById("bzAddr").value.trim(),p=document.getElementById("bzCity").value.trim(),s=document.getElementById("bzPin").value.trim();let v=b;p&&!b.toLowerCase().includes(p.toLowerCase())&&(v=[v,p].filter(Boolean).join(", ")),s&&!v.includes(s)&&(v=[v,s].filter(Boolean).join(" - ")),await $("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:v,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:a})}),await e.reloadBoot(),l.remove(),k("Business details saved"),t&&t()}}document.body.appendChild(l),c()}function Lt(e,t){let n="",i=!1,a="all",d=[];try{d=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{d=[]}const l=document.createElement("div");l.className="ref-overlay-page";function c(){var b;const u=((b=e.boot)==null?void 0:b.customers)||[],r=u.filter(p=>{if(i&&!d.includes(p.id)||a==="gst"&&!p.gstin||a==="unreg"&&p.gstin)return!1;if(n.trim()){const s=n.toLowerCase();return((p.name||"")+" "+(p.gstin||"")+" "+(p.phone||"")).toLowerCase().includes(s)}return!0});l.innerHTML=`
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
          <input id="plSearchInp" value="${o(n)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${i?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${a==="gst"?"GST Only":a==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${r.length?r.map(p=>{const s=d.includes(p.id),v=[p.billing_address,p.city,p.state,p.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${p.id}">
            <div class="ref-party-card-head">
              <span>${o(p.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${p.id}" style="font-size:16px">${s?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${v?o(v):"<span>⭐ No address available</span>"}
              ${p.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${o(p.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>l.remove(),document.getElementById("plSearchInp").oninput=p=>{n=p.target.value,c()},document.getElementById("plFavBtn").onclick=()=>{i=!i,c()},document.getElementById("plViewBtn").onclick=()=>{a=a==="all"?"gst":a==="gst"?"unreg":"all",c()},document.getElementById("plImportBtn").onclick=()=>me(e,()=>c()),document.getElementById("plNewBtn").onclick=()=>me(e,p=>{var v;const s=(((v=e.boot)==null?void 0:v.customers)||[]).find(g=>String(g.id)===String(p));s?(l.remove(),t(s)):c()}),l.querySelectorAll(".pl-star-btn").forEach(p=>{p.onclick=s=>{s.stopPropagation();const v=Number(p.dataset.cid);d=d.includes(v)?d.filter(g=>g!==v):[...d,v],localStorage.setItem("nb_fav_parties",JSON.stringify(d)),c()}}),l.querySelectorAll(".ref-party-card").forEach(p=>{p.onclick=()=>{const s=u.find(v=>String(v.id)===p.dataset.cid);l.remove(),s&&t&&t(s)}})}document.body.appendChild(l),c()}function Pa(e,t){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var u,r,b;const i=document.getElementById("rabName").value.trim();if(!i)return k("Enter Buyer Name");const a=document.getElementById("rabEmail").value.trim(),d=document.getElementById("rabPhone").value.trim(),l=await $("/api/customers",{method:"POST",body:JSON.stringify({name:i,email:a,phone:d,state:((r=(u=e.boot)==null?void 0:u.business)==null?void 0:r.state)||"Andhra Pradesh"})});await e.reloadBoot(),n.remove(),k("Buyer added");const c=(((b=e.boot)==null?void 0:b.customers)||[]).find(p=>String(p.id)===String(l.id))||{id:l.id,name:i,email:a,phone:d};t&&t(c)}}function Ca(e,t={}){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>C(),document.getElementById("waOpenShareNowBtn").onclick=()=>{C();const n=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",i=e.invoice_type==="Retail"?"retail_invoice":"invoice",a=ot(e,t,n);st({html:a,filename:xt(i,e.number,e.customer_name||t.name),title:`${n} ${e.number}`,text:wt(e.customer_name||t.name,t.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function Xt(e,t,n,i={}){const a=i.defaultGstZero?0:null;let d="",l=!1,c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{c=[]}const u=t.map(p=>({...p})),r=document.createElement("div");r.className="ref-overlay-page";function b(){var g;const p=((g=e.boot)==null?void 0:g.products)||[],s=p.filter(m=>l&&!c.includes(m.id)?!1:d.trim()?((m.name||"")+" "+(m.hsn_sac||"")).toLowerCase().includes(d.toLowerCase()):!0),v=u.reduce((m,y)=>m+Number(y.quantity||0)*Number(y.rate||0)*(1+Number(y.gst_rate||0)/100),0);r.innerHTML=`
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
          <input id="prlSearchInp" value="${o(d)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${l?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${s.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${s.length?s.map(m=>{const y=u.find(h=>String(h.product_id)===String(m.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${o(m.name)}</div>
                <div class="text-xs muted">Rate: ${S(m.sale_price||0)} · GST ${Number(m.gst_rate??18)}% · Stock ${Number(m.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${y?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${m.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${y.quantity}</strong>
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
          Done (${u.length} ${u.length===1?"Item":"Items"} · ${S(v)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>r.remove(),document.getElementById("prlDoneBtn").onclick=()=>{r.remove(),n(u)},document.getElementById("prlSearchInp").oninput=m=>{d=m.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{l=!l,b()},document.getElementById("prlImportBtn").onclick=()=>te(e,()=>b()),document.getElementById("prlNewBtn").onclick=()=>te(e,m=>{u.push({product_id:m.id,name:m.name,hsn_sac:m.hsn_sac||"",quantity:1,unit:m.primary_unit||"PCS",rate:Number(m.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number(m.gst_rate??18)}),b()}),r.querySelectorAll(".prl-add-btn").forEach(m=>{m.onclick=()=>{const y=p.find(h=>String(h.id)===m.dataset.pid);y&&(u.push({product_id:y.id,name:y.name,hsn_sac:y.hsn_sac||"",quantity:1,unit:y.primary_unit||"PCS",rate:Number(y.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number(y.gst_rate??18)}),b())}}),r.querySelectorAll(".prl-inc").forEach(m=>{m.onclick=()=>{const y=u.find(h=>String(h.product_id)===m.dataset.pid);y&&(y.quantity=Number(y.quantity||0)+1,b())}}),r.querySelectorAll(".prl-dec").forEach(m=>{m.onclick=()=>{const y=u.findIndex(h=>String(h.product_id)===m.dataset.pid);y!==-1&&(u[y].quantity>1?u[y].quantity-=1:u.splice(y,1),b())}}),r.querySelectorAll(".prl-more-btn").forEach(m=>{m.onclick=()=>{const y=Number(m.dataset.pid);c=c.includes(y)?c.filter(h=>h!==y):[...c,y],localStorage.setItem("nb_fav_products",JSON.stringify(c)),k(c.includes(y)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(r),b()}function me(e,t){D({title:"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>Customer / Business Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${qt.map(n=>{var i,a;return`<option ${n===(((a=(i=e.boot)==null?void 0:i.business)==null?void 0:a.state)||"Andhra Pradesh")?"selected":""}>${o(n)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="billing_address" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Customer</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qcForm");n.onsubmit=async i=>{i.preventDefault();const a=await $("/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(n).entries()))});await e.reloadBoot(),C(),k("Customer added"),t&&t(a.id)}}})}function te(e,t){D({title:"Add Product",html:`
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
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${zt.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${ee.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm"),i=document.getElementById("qpCodeLbl"),a=n.querySelector('input[name="hsn_sac"]');n.querySelectorAll('input[name="item_kind"]').forEach(d=>{d.onchange=()=>{if(d.checked){const l=d.value==="Service";i&&(i.textContent=l?"SAC":"HSN"),a&&(a.placeholder=l?"SAC code":"HSN code")}}}),n.onsubmit=async d=>{d.preventDefault();const l=Object.fromEntries(new FormData(n).entries());delete l.item_kind;const c=await $("/api/products",{method:"POST",body:JSON.stringify(l)});await e.reloadBoot(),C(),k("Product added"),t&&t({id:c.id,...l})}}})}function Ta(e=[]){const t=e.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((t.length?Math.max(...t):0)+1)}async function Aa(e,t,n={}){var v,g;const i=((v=t.boot)==null?void 0:v.business)||{},a=n.editId||null;let d=null;if(a)try{d=await $(`/api/quotations/${a}`)}catch(m){k(m.message||"Could not load quotation")}let l=!0,c=!1;const r={prefix:"",number:(d==null?void 0:d.number)||Ta(((g=t.boot)==null?void 0:g.quotations)||[]),quotation_date:(d==null?void 0:d.quotation_date)||V(),valid_until:(d==null?void 0:d.valid_until)||"",status:(d==null?void 0:d.status)||"Pending",customer_id:(d==null?void 0:d.customer_id)||"",place_of_supply:(d==null?void 0:d.customer_state)||i.state||"",notes:(d==null?void 0:d.notes)||"",terms_conditions:(d==null?void 0:d.terms_conditions)||i.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(i.bank_name||i.upi_id),additional_fields:[],items:((d==null?void 0:d.items)||[]).map(m=>({product_id:m.product_id,name:m.product_name||m.name||"Item",hsn_sac:m.hsn_sac||"",quantity:Number(m.quantity||1),unit:m.unit||"PCS",rate:Number(m.rate||0),discount_rate:Number(m.discount_rate||0),gst_rate:Number(m.gst_rate??18)}))};function b(){var N,x;const m=(((N=t.boot)==null?void 0:N.customers)||[]).find(_=>String(_.id)===String(r.customer_id)),y=((x=t.boot)==null?void 0:x.business)||i,h=r.place_of_supply&&y.state&&r.place_of_supply!==y.state;let T=0,P=0;const I=r.items.map(_=>{const f=Number(_.quantity||0),E=Number(_.rate||0),q=Number(_.discount_rate||0),O=Math.max(0,f*E*(1-q/100)),R=O*(Number(_.gst_rate||0)/100);return T+=O,P+=R,{..._,taxable:T,gst:R,total:O+R,isInter:h}}),B=T+P;return{taxable:T,gstTotal:P,grand:B,computedItems:I,cust:m}}function p(){const{cust:m,taxable:y,gstTotal:h,grand:T}=b();return{number:r.number||"1",quotation_date:r.quotation_date,valid_until:r.valid_until,status:r.status,customer_name:(m==null?void 0:m.name)||"Sample Buyer",billing_address:(m==null?void 0:m.billing_address)||"",customer_gstin:(m==null?void 0:m.gstin)||"",customer_phone:(m==null?void 0:m.phone)||"",customer_state:r.place_of_supply||(m==null?void 0:m.state)||"",taxable_total:y,cgst_total:h/2,sgst_total:h/2,igst_total:0,grand_total:T,notes:r.notes,terms_conditions:r.terms_conditions,include_signature:r.include_signature?1:0,items:r.items.map(P=>({product_name:P.name,hsn_sac:P.hsn_sac,quantity:P.quantity,unit:P.unit,rate:P.rate,discount_rate:P.discount_rate,gst_rate:P.gst_rate,total:Number(P.quantity||0)*Number(P.rate||0)*(1-Number(P.discount_rate||0)/100)*(1+Number(P.gst_rate||0)/100)}))}}function s(){var P;const m=((P=t.boot)==null?void 0:P.business)||i,{grand:y,cust:h}=b();e.innerHTML=`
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
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${o((r.prefix||"")+(r.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${L(r.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${o(m.name||"Nest Books Business")}</div>
              ${m.gstin?`<div class="text-xs muted">GSTIN: ${o(m.gstin)} · ${o(m.state||"")}</div>`:""}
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
                <strong style="font-size:15px;color:#111827">${o(h.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${h.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${o(h.gstin)}</div>`:""}
              ${h.billing_address?`<div class="text-xs muted" style="margin-top:2px">${o(h.billing_address)}</div>`:""}
              ${h.phone?`<div class="text-xs muted" style="margin-top:2px">${o(h.phone)}</div>`:""}
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="qSelectBuyerBtn" style="width:100%">+ &nbsp; Select Buyer</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${r.items.length?`(${r.items.length})`:""}</span>
            </div>
          </div>
          ${r.items.map((I,B)=>{const N=Number(I.quantity||0)*Number(I.rate||0)*(1-Number(I.discount_rate||0)/100)*(1+Number(I.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${B}" style="font-size:14px;color:#111827;cursor:pointer">${o(I.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${S(N)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${I.quantity} ${o(I.unit)} × ${S(I.rate)} · GST ${I.gst_rate}%${I.discount_rate?` · Disc ${I.discount_rate}%`:""}</span>
                  <div style="display:flex;gap:10px">
                    <button type="button" class="fw-700 q-edit-item" data-idx="${B}" style="color:#31398c">Edit</button>
                    <button type="button" class="fw-700 q-rem-item" data-idx="${B}" style="color:#dc2626">Remove</button>
                  </div>
                </div>
              </div>`}).join("")}
          <button type="button" class="btn-soft-yellow" id="qAddItemBtn" style="width:100%">+ &nbsp; Add Item</button>
        </div>

        <!-- Block 5: Collapsible Optional Details -->
        <div class="ref-block" style="padding-top:12px;padding-bottom:16px">
          <button type="button" id="qOptToggleBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${l?"⌃":"⌄"}</span>
          </button>

          ${l?`
            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>🧾</span><span style="font-size:15px">Additional Fields</span></div>
              ${r.additional_fields.map((I,B)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${o(I.label)}:</strong> ${o(I.value)}</span>
                  <button type="button" class="q-del-af" data-idx="${B}" style="color:#dc2626;font-weight:700">✕</button>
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
                ${r.notes?`<div class="text-xs muted" style="margin-top:3px">${o(r.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${r.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${r.show_bank_details&&(m.bank_name||m.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${o(m.bank_name||"")}${m.upi_id?` · UPI: ${o(m.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${r.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${o(r.terms_conditions)}</textarea>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">✍</span><span style="font-size:15px">Signature and Stamp</span></div>
                <div class="text-xs muted" style="margin-top:2px">${r.include_signature?m.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
              </div>
              <button type="button" class="btn-pill-indigo" id="qSignBtn">${r.include_signature?"Change":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">👤</span><span style="font-size:15px">Contact Person</span></div>
                ${r.contact_person?`<div class="text-xs muted" style="margin-top:3px">${o(r.contact_person)}${r.contact_phone?` (${o(r.contact_phone)})`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${r.contact_person?"Edit":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${S(y)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${a?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>t.back(),document.getElementById("qSettingsGearBtn").onclick=()=>Da(t,p(),()=>s()),document.getElementById("qMetaRowBtn").onclick=()=>D({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${r.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${r.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${r.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${r.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${o(r.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${o(r.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${o(r.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=I=>{I.preventDefault(),r.prefix=document.getElementById("qmPrefix").value,r.number=document.getElementById("qmNum").value.trim()||r.number,r.quotation_date=document.getElementById("qmDate").value||r.quotation_date,r.valid_until=document.getElementById("qmValid").value||"",C(),s()}}}),document.getElementById("qBizRowBtn").onclick=()=>kt(t,()=>s()),document.getElementById("qSelectBuyerBtn").onclick=()=>Lt(t,I=>{r.customer_id=I.id,r.place_of_supply=I.state||r.place_of_supply,s()});const T=document.getElementById("qClearBuyerBtn");T&&(T.onclick=()=>{r.customer_id="",s()}),document.getElementById("qAddItemBtn").onclick=()=>Xt(t,r.items,I=>{r.items=I,s()}),e.querySelectorAll(".q-rem-item").forEach(I=>{I.onclick=()=>{r.items.splice(Number(I.dataset.idx),1),s()}}),e.querySelectorAll(".q-edit-item").forEach(I=>{I.onclick=()=>{const B=Number(I.dataset.idx),N=r.items[B];D({title:`Edit ${N.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${N.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${N.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${N.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${zt.map(x=>`<option value="${x}" ${Number(N.gst_rate)===x?"selected":""}>${x}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=x=>{x.preventDefault(),N.quantity=Number(document.getElementById("qiQty").value||1),N.rate=Number(document.getElementById("qiRate").value||0),N.discount_rate=Number(document.getElementById("qiDisc").value||0),N.gst_rate=Number(document.getElementById("qiGst").value||0),C(),s()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{l=!l,s()},l&&(document.getElementById("qAddFieldBtn").onclick=()=>D({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=I=>{I.preventDefault(),r.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),C(),s()}}}),e.querySelectorAll(".q-del-af").forEach(I=>{I.onclick=()=>{r.additional_fields.splice(Number(I.dataset.idx),1),s()}}),document.getElementById("qEditNotesBtn").onclick=()=>D({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${o(r.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=I=>{I.preventDefault(),r.notes=document.getElementById("qNoteText").value.trim(),C(),s()}}}),document.getElementById("qBankBtn").onclick=()=>D({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${o(m.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${o(m.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${o(m.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${o(m.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async I=>{I.preventDefault(),await $("/api/business",{method:"PUT",body:JSON.stringify({...m,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),r.show_bank_details=!0,await t.reloadBoot(),C(),k("Bank details saved"),s()}}}),document.getElementById("qTermsInp").oninput=I=>{r.terms_conditions=I.target.value},document.getElementById("qSignBtn").onclick=()=>D({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${r.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=I=>{r.include_signature=I.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const I=await fe();if(!I)return;const B=await $("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:I.dataBase64,folder:"signatures",filename:I.filename})});await $("/api/business",{method:"PUT",body:JSON.stringify({...m,signature_url:B.url})}),await t.reloadBoot(),k("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{C(),s()}}}),document.getElementById("qContactBtn").onclick=()=>D({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${o(r.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${o(r.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=I=>{I.preventDefault(),r.contact_person=document.getElementById("qCpName").value.trim(),r.contact_phone=document.getElementById("qCpPhone").value.trim(),C(),s()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(c)return;if(!r.customer_id)return k("Select a Buyer first");if(!r.items.length)return k("Add at least one item");c=!0;const I=document.getElementById("saveQuotationBtn");I&&(I.disabled=!0,I.textContent="Saving...");try{const B=[r.notes,r.contact_person?`Contact: ${r.contact_person}${r.contact_phone?` (${r.contact_phone})`:""}`:"",...r.additional_fields.map(f=>`${f.label}: ${f.value}`)].filter(Boolean).join(" | ");let N=r.number.trim();N&&r.prefix&&!N.startsWith(r.prefix)&&(N=`${r.prefix}${N}`);const x={customer_id:Number(r.customer_id),number:N||void 0,quotation_date:r.quotation_date,valid_until:r.valid_until||Bt(r.quotation_date,15),place_of_supply:r.place_of_supply,status:r.status||"Pending",notes:B,terms_conditions:r.terms_conditions,items:r.items.map(f=>({product_id:Number(f.product_id),quantity:Number(f.quantity||1),unit:f.unit||"PCS",rate:Number(f.rate||0),discount_rate:Number(f.discount_rate||0),gst_rate:Number(f.gst_rate??18)}))};let _=a;a?(await $(`/api/quotations/${a}`,{method:"PUT",body:JSON.stringify(x)}),k("Quotation updated")):(_=(await $("/api/quotations",{method:"POST",body:JSON.stringify(x)})).id,k("Quotation saved — opening PDF Draft")),await t.reloadBoot(),await xa(_,t,{onDone:()=>t.navigate("quotations")})}catch(B){k(B.message||"Could not save quotation")}finally{c=!1,I&&(I.disabled=!1,I.textContent=a?"Update Quotation":"Save Quotation")}}}s()}function Da(e,t,n){var c;const i=((c=e.boot)==null?void 0:c.business)||{};let a=localStorage.getItem("nb_quotation_template")||"Classic";const d=document.createElement("div");d.className="ref-overlay-page";function l(){const u=ot(t,i,"Quotation",a);d.innerHTML=`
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
          ${["Classic","Modern","Minimal"].map(p=>`
            <button type="button" class="qs-tpl-card" data-tpl="${p}" style="text-align:center;background:#fff;border:2px solid ${a===p?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${a===p?"#31398c":"#334155"}">${p}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const r=d.querySelector("#qsPreviewScaler"),b=d.querySelector("#qsPreviewFrame");if(b&&r){const p=r.clientWidth||window.innerWidth-40,s=Math.min(.48,p/794);b.style.transform=`scale(${s})`,r.style.height=`${Math.round(920*s)}px`,b.srcdoc=u}d.querySelector("#qsBackBtn").onclick=()=>{d.remove(),n&&n()},d.querySelector("#qsHelpBtn").onclick=()=>{d.remove(),e.navigate("help-center")},d.querySelector("#qsGetItBtn").onclick=()=>kt(e,()=>l()),d.querySelector("#qsCustomiseBtn").onclick=()=>kt(e,()=>l()),d.querySelectorAll(".qs-tpl-card").forEach(p=>{p.onclick=()=>{a=p.dataset.tpl,localStorage.setItem("nb_quotation_template",a),k(`${a} Quotation template selected`),l()}})}document.body.appendChild(d),l()}function tn(e={}){let t=[];try{t=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{t=[]}return!t.length&&(e.bank_name||e.bank_details||e.upi_id)&&t.push({id:"default_biz",bank_name:e.bank_name||"Primary Business Account",account_holder:e.name||"",account_no:e.bank_account||"",ifsc:e.ifsc||"",upi_id:e.upi_id||"",branch:""}),t}function qa(e,t){const n=tn(t).filter(i=>i.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...e}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function Fa(e,t){var a;const n=((a=e.boot)==null?void 0:a.business)||{},i=document.createElement("div");i.className="ref-overlay-page",i.innerHTML=`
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
    </div>`,document.body.appendChild(i),i.querySelector("#abBackBtn").onclick=()=>i.remove(),i.querySelector("#abSaveBtn").onclick=async()=>{const d=i.querySelector("#abBankName").value.trim();if(!d)return k("Bank name is required");const l={ifsc:i.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:d,account_holder:i.querySelector("#abHolder").value.trim(),account_no:i.querySelector("#abAccNo").value.trim(),upi_id:i.querySelector("#abUpi").value.trim(),branch:i.querySelector("#abBranch").value.trim()};qa(l,n);try{const c=`Bank: ${l.bank_name}${l.account_no?` | A/C: ${l.account_no}`:""}${l.ifsc?` | IFSC: ${l.ifsc}`:""}`;await $("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:c,upi_id:l.upi_id||n.upi_id||""})}),await e.reloadBoot()}catch{}i.remove(),k("Bank account saved"),t&&t(l)}}async function Ra(e,t){var b;const n=((b=t.boot)==null?void 0:b.business)||{};let i=[],a=[];try{const[p,s]=await Promise.all([$("/api/payments?party_type=customer"),$("/api/invoices")]);i=p||[],a=s||[]}catch{}const l={prefix:"",number:String((i.length||0)+1),payment_date:V(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let c=!1;function u(p){return p?a.filter(s=>String(s.customer_id)===String(p)&&s.status!=="Cancelled").reduce((s,v)=>s+Math.max(0,Number(v.grand_total||0)-Number(v.paid_amount||0)),0):0}function r(){var _,f;const p=((_=t.boot)==null?void 0:_.business)||n,v=(((f=t.boot)==null?void 0:f.customers)||[]).find(E=>String(E.id)===String(l.customer_id)),g=u(l.customer_id),m=Math.max(0,Number(l.amount||0)),y=Math.max(0,m-g),h=g-m,T=tn(p),P=`${l.prefix||""}${l.number||"1"}`,I=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];e.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>Create Receipt</h1>
        </div>
        ${v&&m>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${o(P)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${L(l.payment_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Buyer Details -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>👤</span><span>Buyer Details</span>
            </div>
            ${v?'<button type="button" class="btn-pill-indigo" id="recPickBuyerBtn">🔄 Change</button>':""}
          </div>
          ${v?`
            <div style="margin-top:4px">
              <div class="fw-700" style="font-size:16px;color:#111827">${o(v.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${S(g)}</strong>
              </div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="recPickBuyerBtn" style="width:100%">+ &nbsp; Select Buyer</button>
          `}
        </div>

        <!-- Amount Collected & Mode -->
        <div class="ref-block">
          <div style="position:relative">
            <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700;color:#111827">₹</span>
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${o(l.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${I.map(([E,q])=>{const O=l.mode===E;return`
                <button type="button" class="rec-mode-pill" data-mode="${E}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${O?"#31398c":"#cbd5e1"};background:${O?"#eef2ff":"#fff"};color:#111827;font-weight:${O?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${q}</span><span>${E}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${T.map(E=>{const q=`${E.bank_name}${E.account_no?` (${E.account_no.slice(-4)})`:""}`;return`<option value="${o(q)}" ${l.account===q?"selected":""}>${o(q)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${m>0?`
            ${y>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${S(y)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${S(m)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${l.notes?`📝 ${o(l.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${v||m>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${h<0?"#dc2626":"#15803d"}">${h<0?"↗":"↙"} ${S(Math.abs(h))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            Save Receipt
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>t.back(),document.getElementById("recPickBuyerBtn").onclick=()=>Lt(t,E=>{l.customer_id=E.id,r()}),document.getElementById("recMetaBtn").onclick=()=>D({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Receipt Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${l.prefix?"":"selected"}>Ex: REC</option>
              <option value="REC-" ${l.prefix==="REC-"?"selected":""}>REC-</option>
              <option value="PR-" ${l.prefix==="PR-"?"selected":""}>PR-</option>
            </select>
            <input class="input" id="rmNum" value="${o(l.number)}" required>
          </div>
          <div class="field">
            <label>Receipt Date</label>
            <input class="input" type="date" id="rmDate" value="${o(l.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=E=>{E.preventDefault(),l.prefix=document.getElementById("rmPrefix").value,l.number=document.getElementById("rmNum").value.trim()||l.number,l.payment_date=document.getElementById("rmDate").value||l.payment_date,C(),r()}}}),document.getElementById("recAmountInp").oninput=E=>{l.amount=E.target.value},document.getElementById("recAmountInp").onblur=()=>r(),e.querySelectorAll(".rec-mode-pill").forEach(E=>{E.onclick=()=>{l.mode=E.dataset.mode,r()}}),document.getElementById("recAccountSel").onchange=E=>{if(E.target.value==="__ADD_NEW__"){E.target.value=l.account,Fa(t,q=>{l.account=`${q.bank_name}${q.account_no?` (${q.account_no.slice(-4)})`:""}`,r()});return}l.account=E.target.value},document.getElementById("recAddNotesBtn").onclick=()=>D({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${o(l.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=E=>{E.preventDefault(),l.notes=document.getElementById("recNoteInp").value.trim(),C(),r()}}});const B=async()=>{var q;if(c)return;if(!l.customer_id)return k("Select a Buyer first");const E=Number(((q=document.getElementById("recAmountInp"))==null?void 0:q.value)||l.amount||0);if(!(E>0))return k("Enter Amount Collected");c=!0;try{const O=a.find(w=>String(w.customer_id)===String(l.customer_id)&&Number(w.grand_total||0)-Number(w.paid_amount||0)>0),R={party_type:"customer",party_id:Number(l.customer_id),amount:E,payment_date:l.payment_date,mode:l.mode,reference:`${l.prefix||""}${l.number||"1"}`,notes:[l.notes,l.account?`Account: ${l.account}`:""].filter(Boolean).join(" | "),document_id:O?Number(O.id):void 0};await $("/api/payments",{method:"POST",body:JSON.stringify(R)}),await t.reloadBoot(),k("Payment Receipt saved"),t.navigate("payment-receipts")}catch(O){k(O.message||"Could not save receipt")}finally{c=!1}},N=document.getElementById("recTopSaveBtn");N&&(N.onclick=B);const x=document.getElementById("recSaveBtn");x&&(x.onclick=B)}r()}const Oa=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function La(e,t){let n="",i="All",a="all";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div><button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>t.back();const c=await $("/api/purchases");l(c)}function l(c){const u=c.filter(p=>!(i!=="All"&&String(p.status)!==i||!St(p.purchase_date,a)||n&&!String((p.number||"")+(p.supplier_name||"")+(p.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase()))),r=u.reduce((p,s)=>p+Number(s.grand_total||0),0),b=u.reduce((p,s)=>p+Number(s.paid_amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases (${u.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Purchases</span><span>Balance Payable</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${S(r)}</strong>
            <strong style="font-size:15px;color:#f87171">${S(Math.max(0,r-b))}</strong>
          </div>
        </section>
        <input class="input" id="purSearchInp" value="${o(n)}" placeholder="Search bill no. or supplier...">
        <div class="filter-chips">
          ${Oa.map(p=>`<button type="button" class="filter-chip ${a===p.id?"active":""}" data-pudr="${p.id}">${p.label}</button>`).join("")}
        </div>
        <div class="filter-chips">
          ${["All","Unpaid","Partial","Paid"].map(p=>`<button type="button" class="filter-chip ${i===p?"active":""}" data-pust="${p}">${p}</button>`).join("")}
        </div>
        ${u.length?u.map(p=>`
          <div class="doc-card pur-row-card" data-id="${p.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(p.supplier_name)}</div><div class="text-xs muted">${o(p.number)}${p.supplier_invoice_number?` · Ref ${o(p.supplier_invoice_number)}`:""} · ${L(p.purchase_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(p.grand_total)}</div><span class="${mt(p.status)}">${o(p.status)}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>Paid: ${S(p.paid_amount||0)}</span>
              <span>Due: ${S(Math.max(0,Number(p.grand_total)-Number(p.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>t.back(),document.getElementById("purSearchInp").oninput=p=>{n=p.target.value,l(c)},document.querySelectorAll("[data-pudr]").forEach(p=>{p.onclick=()=>{a=p.dataset.pudr,l(c)}}),document.querySelectorAll("[data-pust]").forEach(p=>{p.onclick=()=>{i=p.dataset.pust,l(c)}}),document.getElementById("purAddBtn").onclick=()=>Ma(d,t),document.querySelectorAll(".pur-row-card").forEach(p=>{p.onclick=()=>{const s=u.find(v=>String(v.id)===p.dataset.id);s&&za(s,d,t)}})}d()}function za(e,t,n){const i=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));D({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${o(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${L(e.purchase_date)} · Vendor Ref: ${o(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${S(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${S(i)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${i<=0?"disabled":""}>${i<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{C(),yt("supplier",{party_id:e.supplier_id,document_id:e.id,amount:i||e.grand_total},t,n)},document.getElementById("purDetPrint").onclick=()=>{var d;const a={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};bt(ot(a,(d=n.boot)==null?void 0:d.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await Dt({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await $(`/api/purchases/${e.id}`,{method:"DELETE"}),C(),k("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}function Ma(e,t){var c,u,r;const n=((c=t.boot)==null?void 0:c.suppliers)||[],i=((u=t.boot)==null?void 0:u.products)||[],a={supplier_id:((r=n[0])==null?void 0:r.id)||"",purchase_date:V(),supplier_invoice_number:"",notes:"",pay_now:"",payment_mode:"Bank Transfer",items:i[0]?[{product_id:i[0].id,product_name:i[0].name,quantity:1,unit:i[0].primary_unit||"PCS",rate:Number(i[0].purchase_price||i[0].sale_price||100),gst_rate:Number(i[0].gst_rate??18)}]:[]};function d(){return a.items.reduce((b,p)=>b+Number(p.quantity||0)*Number(p.rate||0)*(1+Number(p.gst_rate||0)/100),0)}function l(){D({title:"Record Purchase Invoice",html:!n.length||!i.length?`
        <p class="text-sm muted">Add a Vendor and Product in Masters first before recording a Purchase bill.</p>
      `:`
        <form id="purForm">
          <div class="flex-between" style="margin-bottom:4px">
            <label class="text-xs fw-700 muted">Supplier / Vendor</label>
            <button type="button" class="section-link" id="purPickSupBtn">Search</button>
          </div>
          <div class="field"><select class="select" id="purSupSel">${n.map(b=>`<option value="${b.id}" ${String(b.id)===String(a.supplier_id)?"selected":""}>${o(b.name)}</option>`).join("")}</select></div>
          <div class="row-2">
            <div class="field"><label>Purchase Date</label><input class="input" type="date" id="purDateInp" value="${a.purchase_date}" required></div>
            <div class="field"><label>Vendor Inv No.</label><input class="input" id="purRefInp" value="${o(a.supplier_invoice_number)}" placeholder="Supplier bill ref"></div>
          </div>

          <div class="flex-between" style="margin:6px 0">
            <strong class="text-sm">Purchase Items (${a.items.length})</strong>
            <button type="button" class="section-link" id="purAddItemBtn">+ Add Item</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((b,p)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <button type="button" class="text-xs fw-700 pur-pick-item" data-idx="${p}">${o(b.product_name)} ▾</button>
                  <button type="button" class="text-xs fw-700 pur-rem-item" data-idx="${p}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input pur-qty" data-idx="${p}" type="number" step="0.001" min="0.001" value="${b.quantity}"></div>
                  <div class="field" style="margin:0"><label>Unit</label><select class="select pur-unit" data-idx="${p}">${ee.map(s=>`<option ${s===b.unit?"selected":""}>${s}</option>`).join("")}</select></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Buy Rate (₹)</label><input class="input pur-rate" data-idx="${p}" type="number" step="0.01" min="0" value="${b.rate}"></div>
                  <div class="field" style="margin:0"><label>GST %</label><select class="select pur-gst" data-idx="${p}">${zt.map(s=>`<option value="${s}" ${Number(b.gst_rate)===s?"selected":""}>${s}%</option>`).join("")}</select></div>
                </div>
              </div>`).join("")}
          </div>

          <div class="row-2">
            <div class="field"><label>Pay Now (₹ Optional)</label><input class="input" type="number" step="0.01" min="0" id="purPayNow" value="${o(a.pay_now)}" placeholder="0.00"></div>
            <div class="field"><label>Payment Mode</label><select class="select" id="purPayMode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          </div>
          <div class="field"><label>Notes</label><input class="input" id="purNotesInp" value="${o(a.notes)}"></div>
          <div class="flex-between" style="margin-bottom:10px;padding:8px 12px;background:#171022;color:#fff;border-radius:10px">
            <span class="text-sm">Total Bill</span>
            <strong id="purTotalSpan" style="color:#f5c518">${S(d())}</strong>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Bill</button>
        </form>`,onOpen:()=>{const b=document.getElementById("purForm");if(!b)return;document.getElementById("purPickSupBtn").onclick=()=>$t({title:"Pick Supplier",items:n,labelFn:s=>s.name,subFn:s=>s.phone||s.state||"",onSelect:s=>{a.supplier_id=s.id,l()}}),document.getElementById("purSupSel").onchange=s=>{a.supplier_id=s.target.value},document.getElementById("purDateInp").onchange=s=>{a.purchase_date=s.target.value},document.getElementById("purRefInp").oninput=s=>{a.supplier_invoice_number=s.target.value},document.getElementById("purPayNow").oninput=s=>{a.pay_now=s.target.value},document.getElementById("purPayMode").onchange=s=>{a.payment_mode=s.target.value},document.getElementById("purNotesInp").oninput=s=>{a.notes=s.target.value},document.getElementById("purAddItemBtn").onclick=()=>$t({title:"Add Purchase Product",items:i,labelFn:s=>s.name,subFn:s=>`Buy: ${S(s.purchase_price||s.sale_price||0)} · Stock ${Number(s.current_stock??0)}`,onSelect:s=>{a.items.push({product_id:s.id,product_name:s.name,quantity:1,unit:s.primary_unit||"PCS",rate:Number(s.purchase_price||s.sale_price||100),gst_rate:Number(s.gst_rate??18)}),l()}}),document.querySelectorAll(".pur-pick-item").forEach(s=>{s.onclick=()=>{const v=Number(s.dataset.idx);$t({title:"Select Product",items:i,labelFn:g=>g.name,subFn:g=>`Buy: ${S(g.purchase_price||g.sale_price||0)}`,onSelect:g=>{a.items[v]={...a.items[v],product_id:g.id,product_name:g.name,unit:g.primary_unit||"PCS",rate:Number(g.purchase_price||g.sale_price||100),gst_rate:Number(g.gst_rate??18)},l()}})}}),document.querySelectorAll(".pur-rem-item").forEach(s=>{s.onclick=()=>{a.items.length>1&&(a.items.splice(Number(s.dataset.idx),1),l())}});const p=()=>{const s=document.getElementById("purTotalSpan");s&&(s.textContent=S(d()))};document.querySelectorAll(".pur-qty").forEach(s=>{s.oninput=()=>{a.items[Number(s.dataset.idx)].quantity=Number(s.value||0),p()}}),document.querySelectorAll(".pur-unit").forEach(s=>{s.onchange=()=>{a.items[Number(s.dataset.idx)].unit=s.value}}),document.querySelectorAll(".pur-rate").forEach(s=>{s.oninput=()=>{a.items[Number(s.dataset.idx)].rate=Number(s.value||0),p()}}),document.querySelectorAll(".pur-gst").forEach(s=>{s.onchange=()=>{a.items[Number(s.dataset.idx)].gst_rate=Number(s.value||0),p()}}),b.onsubmit=async s=>{s.preventDefault();const v=await $("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(a.supplier_id),supplier_invoice_number:a.supplier_invoice_number||void 0,purchase_date:a.purchase_date,notes:a.notes,items:a.items.map(m=>({product_id:Number(m.product_id),quantity:Number(m.quantity),unit:m.unit,rate:Number(m.rate),gst_rate:Number(m.gst_rate)}))})}),g=Number(a.pay_now||0);g>0&&(v!=null&&v.id)&&await $("/api/payments",{method:"POST",body:JSON.stringify({party_type:"supplier",party_id:Number(a.supplier_id),document_id:v.id,amount:g,payment_date:a.purchase_date,payment_mode:a.payment_mode,notes:`Paid with bill ${v.number||""}`})}),C(),k("Purchase saved & stock increased"),await t.reloadBoot(),e()}}})}l()}async function ja(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>t.back();const i=await $("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(a.supplier_name)}</div><div class="text-xs muted">${o(a.number)} · ${L(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(a.grand_total)}</div><span class="${mt(a.status)}">${o(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${a.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>t.back(),document.getElementById("poAddBtn").onclick=()=>Ua(n,t),e.querySelectorAll(".po-conv").forEach(a=>{a.onclick=async()=>{await $(`/api/purchase-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),k("Converted to Purchase & stock increased"),await t.reloadBoot(),n()}}),e.querySelectorAll(".po-del").forEach(a=>{a.onclick=async()=>{await $(`/api/purchase-orders/${a.dataset.id}`,{method:"DELETE"}),k("Moved to trash"),n()}})}n()}function Ua(e,t){var l,c,u;const n=((l=t.boot)==null?void 0:l.suppliers)||[],i=((c=t.boot)==null?void 0:c.products)||[],a={supplier_id:((u=n[0])==null?void 0:u.id)||"",order_date:V(),items:i[0]?[{product_id:i[0].id,product_name:i[0].name,quantity:1,rate:Number(i[0].purchase_price||100),gst_rate:Number(i[0].gst_rate??18)}]:[]};function d(){D({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(r=>`<option value="${r.id}" ${String(r.id)===String(a.supplier_id)?"selected":""}>${o(r.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${a.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((r,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${o(r.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${b}" type="number" step="0.01" min="1" value="${r.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${r.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=r=>{a.supplier_id=r.target.value},document.getElementById("poDateInp").onchange=r=>{a.order_date=r.target.value},document.getElementById("poAddItemBtn").onclick=()=>$t({title:"Add PO Product",items:i,labelFn:r=>r.name,subFn:r=>`Buy: ${S(r.purchase_price||0)}`,onSelect:r=>{a.items.push({product_id:r.id,product_name:r.name,quantity:1,rate:Number(r.purchase_price||0),gst_rate:Number(r.gst_rate??18)}),d()}}),document.querySelectorAll(".po-rem").forEach(r=>{r.onclick=()=>{a.items.length>1&&(a.items.splice(Number(r.dataset.idx),1),d())}}),document.querySelectorAll(".po-qty").forEach(r=>{r.oninput=()=>{a.items[Number(r.dataset.idx)].quantity=Number(r.value||1)}}),document.querySelectorAll(".po-rate").forEach(r=>{r.oninput=()=>{a.items[Number(r.dataset.idx)].rate=Number(r.value||0)}}),document.getElementById("poForm").onsubmit=async r=>{r.preventDefault(),await $("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(a.supplier_id),order_date:a.order_date,items:a.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),C(),k("Purchase Order saved"),e()}}})}d()}async function Ha(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${X(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>t.back();const i=await $("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(a.supplier_name||"-")}</div><div class="text-xs muted">${o(a.voucher_number)} · ${L(a.refund_date)} · ${o(a.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(a.amount)}</div><span class="${mt(a.status)}">${o(a.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${o(a.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${a.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>t.back(),e.querySelectorAll(".vr-del-btn").forEach(a=>{a.onclick=async()=>{await $(`/api/vendor-refund-vouchers/${a.dataset.id}`,{method:"DELETE"}),k("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var d;const a=((d=t.boot)==null?void 0:d.suppliers)||[];D({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${a.map(l=>`<option value="${l.id}">${o(l.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${V()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async l=>{l.preventDefault();const c=Object.fromEntries(new FormData(l.target).entries()),u=a.find(r=>String(r.id)===String(c.supplier_id));await $("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...c,supplier_name:(u==null?void 0:u.name)||""})}),C(),k("Vendor refund saved"),n()}}})}}n()}async function Ga(e,t){let n="All",i=[];async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>t.back();const[l,c]=await Promise.all([$("/api/expenses"),$("/api/expense-categories").catch(()=>[])]);i=(c||[]).map(u=>u.name),i.length||(i=["Office","Rent","Travel","Utilities","Salary","Freight","General"]),d(l)}function d(l){const c=l.filter(r=>n==="All"||r.category===n),u=c.reduce((r,b)=>r+Number(b.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${c.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${S(u)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All",...i].map(r=>`<button type="button" class="filter-chip ${n===r?"active":""}" data-ecat="${o(r)}">${o(r)}</button>`).join("")}
        </div>
        ${c.length?c.map(r=>`
          <div class="doc-card exp-row-card" data-id="${r.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(r.name||r.category)}</div><div class="text-xs muted">${o(r.category)} · ${L(r.expense_date)} ${r.vendor?`· ${o(r.vendor)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${S(r.amount)}</div><span class="${mt(r.status||"Paid")}">${o(r.status||"Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${o(r.payment_mode||"Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${r.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No expenses match filter.</div>'}
      </div>`,document.getElementById("expBackBtn").onclick=()=>t.back(),document.getElementById("expAddBtn").onclick=()=>Re(null,i,a),document.querySelectorAll("[data-ecat]").forEach(r=>{r.onclick=()=>{n=r.dataset.ecat,d(l)}}),e.querySelectorAll(".exp-row-card").forEach(r=>{r.onclick=b=>{if(b.target.closest(".exp-del-btn"))return;const p=c.find(s=>String(s.id)===r.dataset.id);p&&Re(p,i,a)}}),e.querySelectorAll(".exp-del-btn").forEach(r=>{r.onclick=async()=>{await $(`/api/expenses/${r.dataset.id}`,{method:"DELETE"}),k("Moved to Restore Deleted Docs"),a()}})}a()}function Re(e,t,n){const i=[...new Set([...t||[],e==null?void 0:e.category].filter(Boolean))];D({title:e?"Edit Business Expense":"Add Business Expense",html:`
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" value="${o((e==null?void 0:e.name)||"")}" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category">${i.map(a=>`<option ${(e==null?void 0:e.category)===a?"selected":""}>${o(a)}</option>`).join("")}</select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" value="${e?Number(e.amount||0):""}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${o((e==null?void 0:e.expense_date)||V())}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode">${["UPI","Bank Transfer","Cash","Card"].map(a=>`<option ${(e==null?void 0:e.payment_mode)===a?"selected":""}>${a}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor" value="${o((e==null?void 0:e.vendor)||"")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${e?"Update Expense":"Save Expense"}</button>
      </form>`,onOpen:()=>{document.getElementById("expForm").onsubmit=async a=>{a.preventDefault();const d=JSON.stringify(Object.fromEntries(new FormData(a.target).entries()));e?await $(`/api/expenses/${e.id}`,{method:"PUT",body:d}):await $("/api/expenses",{method:"POST",body:d}),C(),k(e?"Expense updated":"Expense saved & synced"),n()}}})}async function Wa(e,t){let n="",i="items";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory &amp; Stock</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>t.back();const[l,c]=await Promise.all([$("/api/products").catch(()=>{var u;return((u=t.boot)==null?void 0:u.products)||[]}),$("/api/inventory").catch(()=>[])]);d(Array.isArray(l)?l:[],Array.isArray(c)?c:[])}function d(l,c){const u=l.filter(s=>Number(s.current_stock||0)<=Number(s.minimum_stock||0)).length,r=l.reduce((s,v)=>s+Math.max(0,Number(v.current_stock||0))*Number(v.purchase_price||v.sale_price||0),0),b=l.filter(s=>!(i==="low"&&Number(s.current_stock||0)>Number(s.minimum_stock||0)||n&&!String((s.name||"")+(s.sku||"")+(s.hsn_sac||"")).toLowerCase().includes(n.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory (${l.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="invtAddProdBtn">+ Item</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Stock Value</span><span>Low Stock Alerts</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${S(r)}</strong>
            <strong style="font-size:15px;color:${u?"#f87171":"#4ade80"}">${u} items</strong>
          </div>
        </section>

        <div class="filter-chips">
          <button type="button" class="filter-chip ${i==="items"?"active":""}" data-itab="items">All Items (${l.length})</button>
          <button type="button" class="filter-chip ${i==="low"?"active":""}" data-itab="low">Low Stock (${u})</button>
          <button type="button" class="filter-chip ${i==="moves"?"active":""}" data-itab="moves">Movements (${c.length})</button>
        </div>

        ${i!=="moves"?`
          <input class="input" id="invtSearch" value="${o(n)}" placeholder="Search item, SKU or HSN...">
          ${b.length?b.map(s=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${o(s.name)}</div><div class="text-xs muted">HSN: ${o(s.hsn_sac||"-")} · GST ${Number(s.gst_rate||0)}% · Sale ${S(s.sale_price||0)}</div></div>
                <div style="text-align:right">
                  <div class="fw-700" style="color:${Number(s.current_stock||0)<=Number(s.minimum_stock||0)?"#dc2626":"#16a34a"}">${Number(s.current_stock||0)} ${o(s.primary_unit||"PCS")}</div>
                  <button type="button" class="text-xs fw-700 adj-stock-btn" style="color:#2563eb" data-id="${s.id}" data-name="${o(s.name)}">Adjust Stock</button>
                </div>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No items match filter.</div>'}
        `:`
          ${c.length?c.slice(0,40).map(s=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${o(s.product_name||"Item")}</div><div class="text-xs muted">${o(s.transaction_type||"Adjustment")} · ${L(s.transaction_date)} ${s.reference_number?`· ${o(s.reference_number)}`:""}</div></div>
                <strong style="color:${Number(s.quantity_change)>=0?"#16a34a":"#dc2626"}">${Number(s.quantity_change)>=0?"+":""}${Number(s.quantity_change||0)}</strong>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No stock movements recorded yet.</div>'}
        `}
      </div>`,document.getElementById("invtBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-itab]").forEach(s=>{s.onclick=()=>{i=s.dataset.itab,d(l,c)}});const p=document.getElementById("invtSearch");p&&(p.oninput=s=>{n=s.target.value,d(l,c)}),document.getElementById("invtAddProdBtn").onclick=()=>te(t,a),e.querySelectorAll(".adj-stock-btn").forEach(s=>{s.onclick=()=>{D({title:`Adjust Stock — ${s.dataset.name}`,html:`<form id="adjForm">
            <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
            <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
          </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async v=>{v.preventDefault();const g=Object.fromEntries(new FormData(v.target).entries());await $("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(s.dataset.id),quantity_change:Number(g.qty),notes:g.reason})}),C(),k("Stock updated"),await t.reloadBoot(),a()}}})}})}a()}async function Va(e,t){var l;let n="customer";const i=()=>{var c,u;return n==="customer"?((c=t.boot)==null?void 0:c.customers)||[]:((u=t.boot)==null?void 0:u.suppliers)||[]};let a=((l=i()[0])==null?void 0:l.id)||"";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>t.back();const c=a?await $(`/api/ledger?party_type=${n}&party_id=${a}`).catch(()=>({entries:[]})):{entries:[]},u=c.entries||c.rows||(Array.isArray(c)?c:[]),r=i(),b=r.find(m=>String(m.id)===String(a)),p=u.reduce((m,y)=>m+Number(y.debit_amount??y.debit??0),0),s=u.reduce((m,y)=>m+Number(y.credit_amount??y.credit??0),0),v=c.closing_balance??(u.length?u[u.length-1].balance:0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div>
        ${u.length?'<button type="button" class="btn btn-sm btn-dark" id="ledPrintBtn">Print</button>':""}
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customer"?"active":""}" data-pt="customer">Customers</button>
          <button type="button" class="filter-chip ${n==="supplier"?"active":""}" data-pt="supplier">Suppliers</button>
        </div>
        <select class="select" id="ledPartySel">
          ${r.length?r.map(m=>`<option value="${m.id}" ${String(m.id)===String(a)?"selected":""}>${o(m.name)}</option>`).join(""):`<option value="">No ${n}s found</option>`}
        </select>

        ${u.length?`
          <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
            <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>Closing Bal</span></div>
            <div class="flex-between" style="margin-top:4px">
              <strong>${S(p)}</strong>
              <strong>${S(s)}</strong>
              <strong style="color:#f5c518">${S(v||0)}</strong>
            </div>
          </section>`:""}

        ${u.length?u.map(m=>{const y=Number(m.debit_amount??m.debit??0),h=Number(m.credit_amount??m.credit??0),T=m.transaction_type||m.particulars||m.description||m.type||"Entry",P=m.entry_date||m.date,I=m.voucher_no||m.ref||"";return`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(T)}</div><div class="text-xs muted">${L(P)} ${I?`· ${o(I)}`:""}</div></div>
              <div style="text-align:right">
                ${y?`<div class="text-xs" style="color:#16a34a">Dr ${S(y)}</div>`:""}
                ${h?`<div class="text-xs" style="color:#dc2626">Cr ${S(h)}</div>`:""}
                ${m.balance!==void 0?`<div class="fw-700 text-xs">Bal ${S(m.balance)}</div>`:""}
              </div>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>'}
      </div>`,document.getElementById("ledBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-pt]").forEach(m=>{m.onclick=()=>{var y;n=m.dataset.pt,a=((y=i()[0])==null?void 0:y.id)||"",d()}}),document.getElementById("ledPartySel").onchange=m=>{a=m.target.value,d()};const g=document.getElementById("ledPrintBtn");g&&(g.onclick=()=>{var y;const m={number:`LEDGER-${a}`,invoice_date:V(),customer_name:(b==null?void 0:b.name)||"Party Ledger",taxable_total:v||0,grand_total:v||0,items:u.map(h=>({product_name:`${L(h.entry_date||h.date)} · ${h.transaction_type||h.particulars||"Entry"} (${h.voucher_no||h.ref||""})`,quantity:1,unit:"-",rate:Number(h.debit_amount??h.debit??0)||Number(h.credit_amount??h.credit??0),total:Number(h.balance??0)}))};bt(ot(m,(y=t.boot)==null?void 0:y.business,"Party Ledger Statement"),`Ledger-${(b==null?void 0:b.name)||""}`)})}d()}async function Qa(e,t){let n="customers",i="";async function a(){var c,u,r,b,p,s;const d=n==="customers"?((c=t.boot)==null?void 0:c.customers)||[]:n==="suppliers"?((u=t.boot)==null?void 0:u.suppliers)||[]:((r=t.boot)==null?void 0:r.products)||[],l=d.filter(v=>!i||String((v.name||"")+(v.phone||"")+(v.gstin||"")+(v.hsn_sac||"")).toLowerCase().includes(i.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=t.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((p=t.boot)==null?void 0:p.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((s=t.boot)==null?void 0:s.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${o(i)}" placeholder="Search ${n}...">
        ${l.length?l.map(v=>`
          <div class="doc-card mas-row-card" data-id="${v.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(v.name)}</div><div class="text-xs muted">${o(v.gstin||v.hsn_sac||v.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${S(v.sale_price)}</strong><div class="text-xs muted">Stock ${Number(v.current_stock??0)}</div></div>`:`<span class="text-xs muted">${o(v.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>t.back(),document.getElementById("masSearchInp").oninput=v=>{i=v.target.value,a()},e.querySelectorAll("[data-mtab]").forEach(v=>{v.onclick=()=>{n=v.dataset.mtab,i="",a()}}),e.querySelectorAll(".mas-row-card").forEach(v=>{v.onclick=()=>{const g=d.find(m=>String(m.id)===v.dataset.id);g&&Oe(n,g,t,a)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return me(t,a);if(n==="products")return te(t,a);Oe("suppliers",null,t,a)}}a()}function Oe(e,t,n,i){if(e==="products"){D({title:t?`Edit ${t.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${o((t==null?void 0:t.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((t==null?void 0:t.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((t==null?void 0:t.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${zt.map(l=>`<option value="${l}" ${Number((t==null?void 0:t.gst_rate)??18)===l?"selected":""}>${l}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${ee.map(l=>`<option ${(t==null?void 0:t.primary_unit)===l?"selected":""}>${l}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${o((t==null?void 0:t.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const l=document.getElementById("masCanBtn");l&&(l.onclick=C);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await $(`/api/products/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),C(),k("Product deleted"),i()}),document.getElementById("masProdForm").onsubmit=async u=>{u.preventDefault();const r=JSON.stringify(Object.fromEntries(new FormData(u.target).entries()));t?await $(`/api/products/${t.id}`,{method:"PUT",body:r}):await $("/api/products",{method:"POST",body:r}),await n.reloadBoot(),C(),k("Product saved"),i()}}});return}const a=e==="customers"?"/api/customers":"/api/suppliers",d=e==="customers"?"Customer":"Vendor";D({title:t?`Edit ${d}`:`Add New ${d}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${o((t==null?void 0:t.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${o((t==null?void 0:t.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${o((t==null?void 0:t.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${o((t==null?void 0:t.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${qt.map(l=>{var c,u;return`<option ${l===((t==null?void 0:t.state)||((u=(c=n.boot)==null?void 0:c.business)==null?void 0:u.state)||"Maharashtra")?"selected":""}>${o(l)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${o((t==null?void 0:t.billing_address)||"")}"></div>
      <div class="row-2">
        ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const l=document.getElementById("masCanBtn");l&&(l.onclick=C);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await $(`${a}/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),C(),k(`${d} deleted`),i()}),document.getElementById("masPartyForm").onsubmit=async u=>{u.preventDefault();const r=JSON.stringify(Object.fromEntries(new FormData(u.target).entries()));t?await $(`${a}/${t.id}`,{method:"PUT",body:r}):await $(a,{method:"POST",body:r}),await n.reloadBoot(),C(),k(`${d} saved`),i()}}})}async function Ja(e,t){let n="sales";async function i(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>t.back();const a=await $(`/api/reports/${n}`);let d=[];if(n==="gst"&&a&&!Array.isArray(a)&&(a.outward||a.inward)){const c=a.outward||{},u=a.inward||{},r=Number(c.cgst||0)+Number(c.sgst||0)+Number(c.igst||0)+Number(c.cess||0),b=Number(u.cgst||0)+Number(u.sgst||0)+Number(u.igst||0)+Number(u.cess||0);d=[{label:"Outward CGST (Sales)",status:"GSTR-1",amount:Number(c.cgst||0)},{label:"Outward SGST (Sales)",status:"GSTR-1",amount:Number(c.sgst||0)},{label:"Outward IGST (Sales)",status:"GSTR-1",amount:Number(c.igst||0)},{label:"Inward CGST (Purchases)",status:"GSTR-2B ITC",amount:Number(u.cgst||0)},{label:"Inward SGST (Purchases)",status:"GSTR-2B ITC",amount:Number(u.sgst||0)},{label:"Inward IGST (Purchases)",status:"GSTR-2B ITC",amount:Number(u.igst||0)},{label:"Net GST Payable (Outward - Input)",status:"GSTR-3B",amount:Number((r-b).toFixed(2))}]}else d=Array.isArray(a)?a:a.rows||[];const l=n==="gst"&&d.length?Number(d[d.length-1].amount||0):d.reduce((c,u)=>c+Number(u.grand_total??u.amount??u.balance??u.stock_value??u.profit??0),0);e.innerHTML=`
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales","Sales"],["purchases","Purchases"],["gst","GST"],["stock","Stock"],["profit","Profit"],["outstanding","Outstanding"]].map(([c,u])=>`
            <button type="button" class="filter-chip ${n===c?"active":""}" data-rtype="${c}">${u}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${n.toUpperCase()} (${d.length} rows)</span><strong style="color:#f5c518">${S(l)}</strong></div>
        </section>
        ${d.length?d.slice(0,50).map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(c.name||c.number||c.customer_name||c.supplier_name||c.month||c.label||"Record")}</div><div class="text-xs muted">${o(c.invoice_date||c.purchase_date||c.status||c.hsn_sac||"")}</div></div>
              <strong>${S(c.grand_total??c.amount??c.balance??c.stock_value??c.profit??0)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No rows in this report.</div>'}
      </div>`,document.getElementById("repBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-rtype]").forEach(c=>{c.onclick=()=>{n=c.dataset.rtype,i()}})}i()}async function Ya(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back();const i=await $("/api/banking"),a=i.accounts||[],d=i.transactions||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${a.length})</h2>
          ${a.map(l=>`
            <div class="list-row">
              <div><div class="fw-700">${o(l.account_name||l.bank_name)}</div><div class="text-xs muted">${o(l.account_type||"Bank")} ${l.ifsc?`· ${o(l.ifsc)}`:""}</div></div>
              <strong>${S(l.current_balance??l.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${d.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${d.slice(0,20).map(l=>`
            <div class="list-row">
              <div><div class="fw-700">${o(l.party_name||l.description||l.txn_type)}</div><div class="text-xs muted">${L(l.txn_date)} · ${o(l.txn_type)}</div></div>
              <strong style="color:${l.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${S(l.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back(),document.getElementById("bnkAddBtn").onclick=()=>{D({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async l=>{l.preventDefault(),await $("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(l.target).entries()))}),C(),k("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!a.length)return k("Add an account first");D({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${a.map(l=>`<option value="${l.id}">${o(l.account_name||l.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${V()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async l=>{l.preventDefault(),await $("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(l.target).entries()))}),C(),k("Transaction saved"),n()}}})}}n()}async function Ka(e,t){let n="coa";async function i(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>t.back();const[d,l,c,u]=await Promise.all([$("/api/chart-of-accounts").catch(()=>[]),$("/api/journal-entries").catch(()=>[]),$("/api/accounting-reports").catch(()=>[]),$("/api/reports/profit").catch(()=>[])]);a(Array.isArray(d)?d:d.rows||[],Array.isArray(l)?l:l.rows||[],Array.isArray(c)?c:[],Array.isArray(u)?u:[])}function a(d,l,c,u){const r=m=>d.filter(y=>String(y.account_type||y.type||"").toLowerCase()===m).reduce((y,h)=>y+Number(h.closing_balance??h.balance??0),0),b=r("asset"),p=r("liability")+r("equity"),s=r("income"),v=r("expense"),g=u.reduce((m,y)=>m+Number(y.profit||0),0)||s-v;e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${n==="journal"?"+ Journal":n==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="coa"?"active":""}" data-at="coa">Chart of Accounts (${d.length})</button>
          <button type="button" class="filter-chip ${n==="journal"?"active":""}" data-at="journal">Journal (${l.length})</button>
          <button type="button" class="filter-chip ${n==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${n==="coa"?d.length?d.slice(0,60).map(m=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${o(m.account_name||m.name)}</div><div class="text-xs muted">${o(m.account_group||m.type||"")} · ${o(m.account_type||"")}</div></div><strong>${S(m.closing_balance??m.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?l.length?l.slice(0,50).map(m=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${o(m.entry_name||m.journal_no||m.narration||"Journal")}</div><div class="text-xs muted">${o(m.journal_no||"")} · ${L(m.entry_date)}${m.debit_account_name?` · ${o(m.debit_account_name)} → ${o(m.credit_account_name||"")}`:""}</div></div><strong>${S(m.amount||m.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${S(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${S(p)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${S(s)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${S(v)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${g>=0?"#16a34a":"#dc2626"}">${S(g)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${c.length})</h2>
            ${c.length?c.map(m=>`
              <div class="list-row">
                <div><div class="fw-700">${o(m.report_name)}</div><div class="text-xs muted">${o(m.reference_no)} · ${o(m.date_range)}</div></div>
                <span class="chip chip-paid">${o(m.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-at]").forEach(m=>{m.onclick=()=>{n=m.dataset.at,a(d,l,c,u)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?D({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async m=>{m.preventDefault(),await $("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),C(),k("Account added"),i()}}}):n==="journal"?D({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${d.map(m=>`<option value="${m.id}">${o(m.account_name||m.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${d.map(m=>`<option value="${m.id}">${o(m.account_name||m.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${V()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async m=>{m.preventDefault(),await $("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),C(),k("Journal posted"),i()}}}):(await $("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${V()})`,date_range:`${V()} to ${V()}`,data:{assets:b,liabilities:p,income:s,expense:v,profitNet:g}})}),k("Accounting snapshot saved"),i())}}i()}async function Za(e,t){var a;const n=((a=t.boot)==null?void 0:a.business)||{},i=await $("/api/digital-signature/profile").catch(()=>({}));e.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="dsBackBtn">←</button><h1>Digital Signature</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Authorised Signatory Profile</h2>
        <form id="dsForm">
          <div class="field"><label>Authorised Signatory Name</label><input class="input" name="signer_name" value="${o(i.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${o(i.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${i.id_type==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${i.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${i.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Certificate / Reference ID (Masked)</label><input class="input" name="masked_id" value="${o(i.masked_id||"")}" placeholder="e.g. XXXX-1234"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Signatory Profile</button>
        </form>
        <p class="text-xs muted" style="margin:10px 0 0;line-height:1.5">Authorised signatory details appear automatically in PDF invoice footers when signature is enabled.</p>
      </section>
    </div>`,document.getElementById("dsBackBtn").onclick=()=>t.back(),document.getElementById("dsForm").onsubmit=async d=>{d.preventDefault(),await $("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),k("Signatory profile saved")}}async function Xa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const a=(await $("/api/staff")).rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(l=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(l.name)}</div><div class="text-xs muted">${o(l.mobile)} ${l.email?`· ${o(l.email)}`:""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${o(l.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${l.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${l.id}">Remove</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No staff members added yet.</div>'}
      </div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const d=(l=null)=>{D({title:l?`Edit ${l.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${o((l==null?void 0:l.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${o((l==null?void 0:l.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${o((l==null?void 0:l.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(c=>`<option ${((l==null?void 0:l.role)||"Staff")===c?"selected":""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>${l?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async c=>{c.preventDefault();const u=Object.fromEntries(new FormData(c.target).entries());u.password||delete u.password,l?await $(`/api/staff/${l.id}`,{method:"PUT",body:JSON.stringify(u)}):await $("/api/staff",{method:"POST",body:JSON.stringify(u)}),C(),k("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>d(null),e.querySelectorAll(".stf-edit-btn").forEach(l=>{l.onclick=()=>{const c=a.find(u=>String(u.id)===l.dataset.id);c&&d(c)}}),e.querySelectorAll(".stf-del-btn").forEach(l=>{l.onclick=async()=>{await $(`/api/staff/${l.dataset.id}`,{method:"DELETE"}),k("Staff removed"),n()}})}n()}async function ti(e,t){let n="records";async function i(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>t.back();const[d,l,c]=await Promise.all([$("/api/gst-filing/session").catch(()=>null),$("/api/gst-filing/records").catch(()=>[]),$("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);a(d,Array.isArray(l)?l:[],c)}function a(d,l,c){var r,b,p,s,v,g;const u=c.rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${d!=null&&d.gstin?`GSTIN ${o(d.gstin)} · User: ${o(d.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${d!=null&&d.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${l.length})</button>
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${u.length})</button>
        </div>
        ${n==="records"?l.length?l.map(m=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(m.supplier_name||m.supplier_gstin)}</div><div class="text-xs muted">${o(m.return_type)} · ${o(m.invoice_number)} · ${L(m.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${S(m.taxable_amount??m.taxable_value??0)}</strong><div class="text-xs muted">Tax ${S(m.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${m.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((r=c.summary)==null?void 0:r.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=c.summary)==null?void 0:b.mismatch)??((p=c.summary)==null?void 0:p.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((s=c.summary)==null?void 0:s.missing)??(((v=c.summary)==null?void 0:v.missing_in_books)??0)+(((g=c.summary)==null?void 0:g.missing_in_portal)??0)}</strong></div>
          </section>
          ${u.slice(0,40).map(m=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${o(m.supplier_name||m.supplier_gstin||"-")}</div><div class="text-xs muted">${o(m.invoice_number)} · Portal ${S(m.portal_tax||0)} vs Books ${S(m.books_tax||0)}</div></div>
                <span class="${mt(m.status==="Matched"?"Paid":"Cancelled")}">${o(m.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-gt]").forEach(m=>{m.onclick=()=>{n=m.dataset.gt,a(d,l,c)}}),document.getElementById("gstConnBtn").onclick=()=>{var m,y;D({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${o((d==null?void 0:d.gstin)||((y=(m=t.boot)==null?void 0:m.business)==null?void 0:y.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${o((d==null?void 0:d.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async h=>{h.preventDefault(),await $("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(h.target).entries()),connected:!0})}),C(),k("GST session saved"),i()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{D({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${V().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${V()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async m=>{m.preventDefault(),await $("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),C(),k("Record added"),i()}}})},e.querySelectorAll(".gst-del-rec").forEach(m=>{m.onclick=async()=>{await $(`/api/gst-filing/records/${m.dataset.id}`,{method:"DELETE"}),k("Removed"),i()}})}i()}async function ei(e,t){const n=await $("/api/tax-settings");e.innerHTML=`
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
    </div>`,document.getElementById("taxBackBtn").onclick=()=>t.back(),document.getElementById("mobTaxForm").onsubmit=async i=>{i.preventDefault();const a=i.target;await $("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:a.gstin.value.trim(),pan:a.pan.value.trim(),tax_inclusive_default:a.tax_inclusive_default.checked?1:0,invoice_autosync:a.invoice_autosync.checked?1:0,terms_conditions:a.terms_conditions.value})}),k("Tax settings synced"),await t.reloadBoot()}}async function ni(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const i=await $("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${i.length})</h1></div>
        ${i.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${i.length?i.map(d=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${o(d.doc_type)} · ${o(d.doc_number)}</div><div class="text-xs muted">${o(d.party_name||"-")} · Deleted ${L(d.deleted_date)}</div></div>
              <strong>${S(d.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${d.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${d.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const a=document.getElementById("resAllBtn");a&&(a.onclick=async()=>{await $("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:i.map(d=>d.id)})}),k("All documents restored"),await t.reloadBoot(),n()}),e.querySelectorAll(".res-ok-btn").forEach(d=>{d.onclick=async()=>{await $(`/api/deleted-documents/${d.dataset.id}/restore`,{method:"POST",body:"{}"}),k("Document restored & synced"),await t.reloadBoot(),n()}}),e.querySelectorAll(".res-perm-btn").forEach(d=>{d.onclick=async()=>{await $(`/api/deleted-documents/${d.dataset.id}`,{method:"DELETE"}),k("Removed permanently"),n()}})}n()}const en=document.getElementById("app"),se={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},Pt=new Map;let Ct=null,Le=0;function ai(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const t=e[e.length-1],n=t.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():t.remove(),!0}const F={boot:null,activeTab:"home",screen:"home",params:{},history:[]},z={get boot(){return F.boot},getScreenState(e,t={}){return Pt.has(e)||Pt.set(e,{...t}),Pt.get(e)},setScreenState(e,t={}){const n=Pt.get(e)||{};Pt.set(e,{...n,...t})},navigate(e,t={}){if(!(F.screen===e&&JSON.stringify(F.params||{})===JSON.stringify(t||{}))){const i=window.scrollY||document.documentElement.scrollTop||0;F.history.push({tab:F.activeTab,screen:F.screen,params:F.params,scrollY:i}),F.history.length>50&&F.history.shift()}["home","pay","settings"].includes(e)&&(F.activeTab=e),F.screen=e,F.params=t,se[F.activeTab]={screen:e,params:t},Ct=0,ut()},switchTab(e){if(e==="contact"){ge(z);return}const t=se[e]||{screen:e,params:{}};if(e!==F.activeTab||t.screen!==F.screen){const n=window.scrollY||document.documentElement.scrollTop||0;F.history.push({tab:F.activeTab,screen:F.screen,params:F.params,scrollY:n}),F.history.length>50&&F.history.shift()}F.activeTab=e,F.screen=t.screen,F.params=t.params,Ct=0,ut()},back(e={}){if(it){gt();return}if(document.getElementById("nbSheetBackdrop")){C();return}if(ai())return;const t=F.history.pop();if(t){F.activeTab=t.tab,F.screen=t.screen,F.params=t.params||{},se[t.tab]={screen:t.screen,params:t.params||{}},Ct=Number(t.scrollY||0),ut();return}if(F.screen!=="home"){F.activeTab="home",F.screen="home",F.params={},Ct=0,ut();return}if(e.fromHardwareBack){const n=Date.now();n-Le<2e3?oe.exitApp():(Le=n,k("Press back again to exit"))}},rerender(){ut()},async reloadBoot(){F.boot=await $("/api/bootstrap")},openDrawer(){ii()},async logout(){await $("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),j.token="",await at.clearToken(),F.boot=null,F.history=[],Pt.clear(),Gt()}};function Gt(){gt(),C(),Qn(en,{onLoginSuccess:async()=>{await z.reloadBoot(),F.activeTab="home",F.screen="home",F.history=[],ut()}})}let it=null;function gt(){it&&(it.remove(),it=null)}function ii(){var n,i;gt();const e=((n=F.boot)==null?void 0:n.business)||{},t=((i=F.boot)==null?void 0:i.current_user)||{};it=document.createElement("div"),it.className="drawer-backdrop",it.innerHTML=`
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
    </aside>`,it.onclick=a=>{a.target===it&&gt()},document.body.appendChild(it),it.querySelectorAll("[data-dn]").forEach(a=>{a.onclick=()=>{gt(),z.navigate(a.dataset.dn)}}),it.querySelector("#drawerSwitchBiz").onclick=()=>{gt(),Yt(z)},it.querySelector("#drawerSupport").onclick=()=>{gt(),ge(z)},it.querySelector("#drawerLogout").onclick=()=>{gt(),z.logout()}}function Ht(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const ze={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function ut(){const e=F.screen==="invoice-create"||F.screen==="quotation-create"||F.screen==="receipt-create"||F.screen==="einvoice-setup"||F.screen==="eway-setup"||F.screen==="autosync-sync"||F.screen==="autosync-integration";en.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${j.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${F.activeTab==="home"?"active":""}" data-tab="home">${Ht(K.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${F.activeTab==="pay"?"active":""}" data-tab="pay">${Ht(K.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${F.activeTab==="settings"?"active":""}" data-tab="settings">${Ht(K.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Ht(K.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const t=document.getElementById("retryNetBtn");t&&(t.onclick=()=>z.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(l=>{l.onclick=()=>z.switchTab(l.dataset.tab)});const n=document.getElementById("screenContent"),i=F.screen,a=()=>i==="home"?Te(n,z):i==="all-modules"?Xn(n,z):i==="dashboard"?ta(n,z):i==="pay"?ea(n,z):i==="settings"?aa(n,z):i==="help-center"?va(n,z):i==="invoice-create"?Ea(n,z,F.params):i==="invoices"?qe(n,z,"all"):i==="retail"?qe(n,z,"retail"):i==="quotations"?ha(n,z):i==="quotation-create"?Aa(n,z,F.params):i==="einvoice-setup"?Jn(n,z):i==="eway-setup"?Yn(n,z):i==="autosync-sync"?Kn(n,z):i==="autosync-integration"?Zn(n,z):i==="payment-receipts"?Fe(n,z,"customer","Payment Receipts"):i==="receipt-create"?Ra(n,z):i==="payments-made"?Fe(n,z,"supplier","Payments Made"):i==="sales-orders"?ka(n,z):i==="purchases"?La(n,z):i==="purchase-orders"?ja(n,z):i==="vendor-refund-vouchers"?Ha(n,z):i==="expenses"?Ga(n,z):i==="inventory"?Wa(n,z):i==="ledgers"?Va(n,z):i==="masters"?Qa(n,z):i==="reports"?Ja(n,z):i==="banking"?Ya(n,z):i==="accounting"?Ka(n,z):i==="digital-signature"?Za(n,z):i==="staff"?Xa(n,z):i==="gst-filing"?ti(n,z):i==="tax-settings"?ei(n,z):i==="restore-deleted"?ni(n,z):ze[i]?Ba(n,z,ze[i]):Te(n,z),d=Ct;Ct=null,Promise.resolve(a()).then(()=>{d!==null&&(window.scrollTo(0,d),setTimeout(()=>window.scrollTo(0,d),120))}).catch(l=>{if(k((l==null?void 0:l.message)||"Failed to load screen"),!n)return;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${o((l==null?void 0:l.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${o(j.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const c=document.getElementById("errBackBtn"),u=document.getElementById("errBack2Btn"),r=document.getElementById("errRetryBtn");c&&(c.onclick=()=>z.back()),u&&(u.onclick=()=>z.back()),r&&(r.onclick=()=>ut())})}async function si(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function oi(){await si(),await hn(),/^http:\/\/192\.168\.1\.16:4173$/i.test(j.serverUrl||"")&&(j.serverUrl="https://nstbooks.flybirdmedia.online",await at.setServerUrl(j.serverUrl)),j.onUnauthorized=()=>{k("Session expired — sign in again"),Gt()},j.onNetworkChange=()=>{F.boot&&ut()};try{await Ee.setStyle({style:le.Light}),await Ee.setBackgroundColor({color:"#F5C518"})}catch{}try{oe.addListener("appStateChange",async({isActive:e})=>{if(e&&j.token&&F.boot)try{F.boot=await $("/api/bootstrap",{timeoutMs:8e3}),ut()}catch{}}),oe.addListener("backButton",()=>{z.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{Se.hide().catch(()=>{})},350),j.token)try{F.boot=await $("/api/bootstrap",{timeoutMs:8e3}),ut()}catch(e){k((e==null?void 0:e.message)||"Please sign in"),Gt()}else Gt();try{await Se.hide()}catch{}}oi();export{Pe as E,be as W,ft as _,yn as b};
