(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const r of l.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(i){if(i.ep)return;i.ep=!0;const l=n(i);fetch(i.href,l)}})();const mn="modulepreload",bn=function(t,e){return new URL(t,e).href},St={},ve=function(e,n,a){let i=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),c=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));i=Promise.allSettled(n.map(o=>{if(o=bn(o,a),o in St)return;St[o]=!0;const y=o.endsWith(".css"),p=y?'[rel="stylesheet"]':"";if(!!a)for(let v=r.length-1;v>=0;v--){const m=r[v];if(m.href===o&&(!y||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${p}`))return;const g=document.createElement("link");if(g.rel=y?"stylesheet":mn,y||(g.as="script"),g.crossOrigin="",g.href=o,c&&g.setAttribute("nonce",c),document.head.appendChild(g),y)return new Promise((v,m)=>{g.addEventListener("load",v),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${o}`)))})}))}function l(r){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=r,window.dispatchEvent(u),!u.defaultPrevented)throw r}return i.then(r=>{for(const u of r||[])u.status==="rejected"&&l(u.reason);return e().catch(l)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const fn=t=>{const e=new Map;e.set("web",{name:"web"});const n=t.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},a=(l,r)=>{n.platforms.set(l,r)},i=l=>{n.platforms.has(l)&&(n.currentPlatform=n.platforms.get(l))};return n.addPlatform=a,n.setPlatform=i,n},yn=t=>t.CapacitorPlatforms=fn(t),Qt=yn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Qt.addPlatform;Qt.setPlatform;var De;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(De||(De={}));class Te extends Error{constructor(e,n,a){super(e),this.message=e,this.code=n,this.data=a}}const vn=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},gn=t=>{var e,n,a,i,l;const r=t.CapacitorCustomPlatform||null,u=t.Capacitor||{},c=u.Plugins=u.Plugins||{},o=t.CapacitorPlatforms,y=()=>r!==null?r.name:vn(t),p=((e=o==null?void 0:o.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||y,d=()=>p()!=="web",g=((n=o==null?void 0:o.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||d,v=B=>{const _=P.get(B);return!!(_!=null&&_.platforms.has(p())||h(B))},m=((a=o==null?void 0:o.currentPlatform)===null||a===void 0?void 0:a.isPluginAvailable)||v,f=B=>{var _;return(_=u.PluginHeaders)===null||_===void 0?void 0:_.find(x=>x.name===B)},h=((i=o==null?void 0:o.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||f,N=B=>t.console.error(B),T=(B,_,x)=>Promise.reject(`${x} does not have an implementation of "${_}".`),P=new Map,$=(B,_={})=>{const x=P.get(B);if(x)return console.warn(`Capacitor plugin "${B}" already registered. Cannot register plugins twice.`),x.proxy;const I=p(),w=h(B);let E;const F=async()=>(!E&&I in _?E=typeof _[I]=="function"?E=await _[I]():E=_[I]:r!==null&&!E&&"web"in _&&(E=typeof _.web=="function"?E=await _.web():E=_.web),E),k=(Q,M)=>{var J,te;if(w){const K=w==null?void 0:w.methods.find(Z=>M===Z.name);if(K)return K.rtype==="promise"?Z=>u.nativePromise(B,M.toString(),Z):(Z,de)=>u.nativeCallback(B,M.toString(),Z,de);if(Q)return(J=Q[M])===null||J===void 0?void 0:J.bind(Q)}else{if(Q)return(te=Q[M])===null||te===void 0?void 0:te.bind(Q);throw new Te(`"${B}" plugin is not implemented on ${I}`,De.Unimplemented)}},q=Q=>{let M;const J=(...te)=>{const K=F().then(Z=>{const de=k(Z,Q);if(de){const pe=de(...te);return M=pe==null?void 0:pe.remove,pe}else throw new Te(`"${B}.${Q}()" is not implemented on ${I}`,De.Unimplemented)});return Q==="addListener"&&(K.remove=async()=>M()),K};return J.toString=()=>`${Q.toString()}() { [capacitor code] }`,Object.defineProperty(J,"name",{value:Q,writable:!1,configurable:!1}),J},j=q("addListener"),W=q("removeListener"),Y=(Q,M)=>{const J=j({eventName:Q},M),te=async()=>{const Z=await J;W({eventName:Q,callbackId:Z},M)},K=new Promise(Z=>J.then(()=>Z({remove:te})));return K.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await te()},K},ee=new Proxy({},{get(Q,M){switch(M){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return w?Y:j;case"removeListener":return W;default:return q(M)}}});return c[B]=ee,P.set(B,{name:B,proxy:ee,platforms:new Set([...Object.keys(_),...w?[I]:[]])}),ee},S=((l=o==null?void 0:o.currentPlatform)===null||l===void 0?void 0:l.registerPlugin)||$;return u.convertFileSrc||(u.convertFileSrc=B=>B),u.getPlatform=p,u.handleError=N,u.isNativePlatform=g,u.isPluginAvailable=m,u.pluginMethodNoop=T,u.registerPlugin=S,u.Exception=Te,u.DEBUG=!!u.DEBUG,u.isLoggingEnabled=!!u.isLoggingEnabled,u.platform=u.getPlatform(),u.isNative=u.isNativePlatform(),u},hn=t=>t.Capacitor=gn(t),Qe=hn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),be=Qe.registerPlugin;Qe.Plugins;class vt{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,n){let a=!1;this.listeners[e]||(this.listeners[e]=[],a=!0),this.listeners[e].push(n);const l=this.windowListeners[e];l&&!l.registered&&this.addWindowListener(l),a&&this.sendRetainedArgumentsForEvent(e);const r=async()=>this.removeListener(e,n);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,a){const i=this.listeners[e];if(!i){if(a){let l=this.retainedEventArguments[e];l||(l=[]),l.push(n),this.retainedEventArguments[e]=l}return}i.forEach(l=>l(n))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:a=>{this.notifyListeners(n,a)}}}unimplemented(e="not implemented"){return new Qe.Exception(e,De.Unimplemented)}unavailable(e="not available"){return new Qe.Exception(e,De.Unavailable)}async removeListener(e,n){const a=this.listeners[e];if(!a)return;const i=a.indexOf(n);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(a=>{this.notifyListeners(e,a)}))}}const Et=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),It=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class xn extends vt{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(a=>{if(a.length<=0)return;let[i,l]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=It(i).trim(),l=It(l).trim(),n[i]=l}),n}async setCookie(e){try{const n=Et(e.key),a=Et(e.value),i=`; expires=${(e.expires||"").replace("expires=","")}`,l=(e.path||"/").replace("path=",""),r=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${a||""}${i}; path=${l}; ${r};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}be("CapacitorCookies",{web:()=>new xn});const wn=async t=>new Promise((e,n)=>{const a=new FileReader;a.onload=()=>{const i=a.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},a.onerror=i=>n(i),a.readAsDataURL(t)}),$n=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(i=>i.toLocaleLowerCase()).reduce((i,l,r)=>(i[l]=t[e[r]],i),{})},_n=(t,e=!0)=>t?Object.entries(t).reduce((a,i)=>{const[l,r]=i;let u,c;return Array.isArray(r)?(c="",r.forEach(o=>{u=e?encodeURIComponent(o):o,c+=`${l}=${u}&`}),c.slice(0,-1)):(u=e?encodeURIComponent(r):r,c=`${l}=${u}`),`${a}&${c}`},"").substr(1):null,kn=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),i=$n(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(i.includes("application/x-www-form-urlencoded")){const l=new URLSearchParams;for(const[r,u]of Object.entries(t.data||{}))l.set(r,u);n.body=l.toString()}else if(i.includes("multipart/form-data")||t.data instanceof FormData){const l=new FormData;if(t.data instanceof FormData)t.data.forEach((u,c)=>{l.append(c,u)});else for(const u of Object.keys(t.data))l.append(u,t.data[u]);n.body=l;const r=new Headers(n.headers);r.delete("content-type"),n.headers=r}else(i.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class Bn extends vt{async request(e){const n=kn(e,e.webFetchExtra),a=_n(e.params,e.shouldEncodeUrlParams),i=a?`${e.url}?${a}`:e.url,l=await fetch(i,n),r=l.headers.get("content-type")||"";let{responseType:u="text"}=l.ok?e:{};r.includes("application/json")&&(u="json");let c,o;switch(u){case"arraybuffer":case"blob":o=await l.blob(),c=await wn(o);break;case"json":c=await l.json();break;case"document":case"text":default:c=await l.text()}const y={};return l.headers.forEach((p,d)=>{y[d]=p}),{data:c,headers:y,status:l.status,url:l.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}be("CapacitorHttp",{web:()=>new Bn});const dt=be("App",{web:()=>ve(()=>import("./web-B8paCAHB.js"),[],import.meta.url).then(t=>new t.AppWeb)}),Pt=be("SplashScreen",{web:()=>ve(()=>import("./web-DSoVAIV_.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var ct;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(ct||(ct={}));var Nt;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(Nt||(Nt={}));const Ct=be("StatusBar"),At=be("Network",{web:()=>ve(()=>import("./web-CYI1VS1F.js"),[],import.meta.url).then(t=>new t.NetworkWeb)}),gt=be("Preferences",{web:()=>ve(()=>import("./web-DJn761Zo.js"),[],import.meta.url).then(t=>new t.PreferencesWeb)});async function Ue(t,e){const n=e==null?"":String(e);try{await gt.set({key:t,value:n})}catch{localStorage.setItem(t,n)}}async function He(t,e=""){try{const{value:n}=await gt.get({key:t});return n??e}catch{return localStorage.getItem(t)??e}}async function Sn(t){try{await gt.remove({key:t})}catch{localStorage.removeItem(t)}}function ht(){var t,e;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((e=(t=window.Capacitor)==null?void 0:t.isNativePlatform)!=null&&e.call(t))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const oe={getServerUrl:()=>He("nb_server_url",ht()),setServerUrl:t=>Ue("nb_server_url",String(t||"").trim().replace(/\/+$/,"")),getToken:()=>He("nb_auth_token",""),setToken:t=>Ue("nb_auth_token",t),clearToken:()=>Sn("nb_auth_token"),getBusinessId:()=>He("nb_business_id",""),setBusinessId:t=>Ue("nb_business_id",t?String(t):""),getLastIdentifier:()=>He("nb_last_identifier",""),setLastIdentifier:t=>Ue("nb_last_identifier",t||"")},V={serverUrl:ht(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function En(){V.serverUrl=await oe.getServerUrl(),V.token=await oe.getToken(),V.businessId=await oe.getBusinessId();try{const t=await At.getStatus();V.online=!!t.connected,At.addListener("networkStatusChange",e=>{V.online=!!e.connected,V.onNetworkChange&&V.onNetworkChange(V.online)})}catch{V.online=typeof navigator<"u"?navigator.onLine:!0}}function ze(t){return t?/^https?:\/\/|^data:/i.test(t)?t:`${V.serverUrl}${t.startsWith("/")?"":"/"}${t}`:""}async function A(t,e={}){const n=V.serverUrl||ht(),a={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...e.headers||{}};V.token&&(a.Authorization=`Bearer ${V.token}`),V.businessId&&(a["X-Business-Id"]=String(V.businessId));const i=Number(e.timeoutMs||15e3),l=new AbortController,r=setTimeout(()=>l.abort(),i);let u;try{u=await fetch(`${n}${t}`,{cache:"no-store",...e,headers:a,signal:l.signal})}catch(o){throw(o==null?void 0:o.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(r)}const c=await u.json().catch(()=>({}));if(u.status===401&&!e.skipAuthRedirect)throw V.token="",await oe.clearToken(),V.onUnauthorized&&V.onUnauthorized(),new Error(c.error||"Session expired. Please sign in again.");if(!u.ok)throw new Error(c.error||`Request failed (${u.status})`);return c}async function In(t){const e=String(t||"").trim().replace(/\/+$/,""),n=new AbortController,a=setTimeout(()=>n.abort(),1e4);try{const i=await fetch(`${e}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!i.ok)throw new Error(`HTTP ${i.status}`);return i.json()}catch(i){throw(i==null?void 0:i.name)==="AbortError"?new Error("Connection timed out (10s)"):i}finally{clearTimeout(a)}}const Pn=be("Browser",{web:()=>ve(()=>import("./web-Bos1bQYh.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),Nn=be("Share",{web:()=>ve(()=>import("./web-AyqFTjqL.js"),[],import.meta.url).then(t=>new t.ShareWeb)});var pt;(function(t){t.Documents="DOCUMENTS",t.Data="DATA",t.Library="LIBRARY",t.Cache="CACHE",t.External="EXTERNAL",t.ExternalStorage="EXTERNAL_STORAGE"})(pt||(pt={}));var Tt;(function(t){t.UTF8="utf8",t.ASCII="ascii",t.UTF16="utf16"})(Tt||(Tt={}));const Cn=be("Filesystem",{web:()=>ve(()=>import("./web-iitgINtk.js"),[],import.meta.url).then(t=>new t.FilesystemWeb)});var $e;(function(t){t.Prompt="PROMPT",t.Camera="CAMERA",t.Photos="PHOTOS"})($e||($e={}));var Le;(function(t){t.Rear="REAR",t.Front="FRONT"})(Le||(Le={}));var ut;(function(t){t.Uri="uri",t.Base64="base64",t.DataUrl="dataUrl"})(ut||(ut={}));class Yt extends vt{async getPhoto(e){return new Promise(async(n,a)=>{if(e.webUseInput||e.source===$e.Photos)this.fileInputExperience(e,n,a);else if(e.source===$e.Prompt){let i=document.querySelector("pwa-action-sheet");i||(i=document.createElement("pwa-action-sheet"),document.body.appendChild(i)),i.header=e.promptLabelHeader||"Photo",i.cancelable=!1,i.options=[{title:e.promptLabelPhoto||"From Photos"},{title:e.promptLabelPicture||"Take Picture"}],i.addEventListener("onSelection",async l=>{l.detail===0?this.fileInputExperience(e,n,a):this.cameraExperience(e,n,a)})}else this.cameraExperience(e,n,a)})}async pickImages(e){return new Promise(async(n,a)=>{this.multipleFileInputExperience(n,a)})}async cameraExperience(e,n,a){if(customElements.get("pwa-camera-modal")){const i=document.createElement("pwa-camera-modal");i.facingMode=e.direction===Le.Front?"user":"environment",document.body.appendChild(i);try{await i.componentOnReady(),i.addEventListener("onPhoto",async l=>{const r=l.detail;r===null?a(new Te("User cancelled photos app")):r instanceof Error?a(r):n(await this._getCameraPhoto(r,e)),i.dismiss(),document.body.removeChild(i)}),i.present()}catch{this.fileInputExperience(e,n,a)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(e,n,a)}fileInputExperience(e,n,a){let i=document.querySelector("#_capacitor-camera-input");const l=()=>{var r;(r=i.parentNode)===null||r===void 0||r.removeChild(i)};i||(i=document.createElement("input"),i.id="_capacitor-camera-input",i.type="file",i.hidden=!0,document.body.appendChild(i),i.addEventListener("change",r=>{const u=i.files[0];let c="jpeg";if(u.type==="image/png"?c="png":u.type==="image/gif"&&(c="gif"),e.resultType==="dataUrl"||e.resultType==="base64"){const o=new FileReader;o.addEventListener("load",()=>{if(e.resultType==="dataUrl")n({dataUrl:o.result,format:c});else if(e.resultType==="base64"){const y=o.result.split(",")[1];n({base64String:y,format:c})}l()}),o.readAsDataURL(u)}else n({webPath:URL.createObjectURL(u),format:c}),l()}),i.addEventListener("cancel",r=>{a(new Te("User cancelled photos app")),l()})),i.accept="image/*",i.capture=!0,e.source===$e.Photos||e.source===$e.Prompt?i.removeAttribute("capture"):e.direction===Le.Front?i.capture="user":e.direction===Le.Rear&&(i.capture="environment"),i.click()}multipleFileInputExperience(e,n){let a=document.querySelector("#_capacitor-camera-input-multiple");const i=()=>{var l;(l=a.parentNode)===null||l===void 0||l.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input-multiple",a.type="file",a.hidden=!0,a.multiple=!0,document.body.appendChild(a),a.addEventListener("change",l=>{const r=[];for(let u=0;u<a.files.length;u++){const c=a.files[u];let o="jpeg";c.type==="image/png"?o="png":c.type==="image/gif"&&(o="gif"),r.push({webPath:URL.createObjectURL(c),format:o})}e({photos:r}),i()}),a.addEventListener("cancel",l=>{n(new Te("User cancelled photos app")),i()})),a.accept="image/*",a.click()}_getCameraPhoto(e,n){return new Promise((a,i)=>{const l=new FileReader,r=e.type.split("/")[1];n.resultType==="uri"?a({webPath:URL.createObjectURL(e),format:r,saved:!1}):(l.readAsDataURL(e),l.onloadend=()=>{const u=l.result;n.resultType==="dataUrl"?a({dataUrl:u,format:r,saved:!1}):a({base64String:u.split(",")[1],format:r,saved:!1})},l.onerror=u=>{i(u)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new Yt;const An=be("Camera",{web:()=>new Yt}),s=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),G=()=>new Date().toISOString().slice(0,10);function _e(t,e){const n=new Date(t||G());return n.setDate(n.getDate()+Number(e||0)),n.toISOString().slice(0,10)}function D(t,e="₹"){const n=Number(t||0),a=n<0?"-":"",i=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${a}${e}${i}`}function We(t,e="₹"){const n=Number(t||0);return n===0?`${e}0`:D(n,e)}function U(t){if(!t)return"-";const e=String(t).match(/^(\d{4})-(\d{2})-(\d{2})/);return e?`${e[3]}-${e[2]}-${e[1]}`:String(t)}function fe(t){const e=String(t||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(e)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(e)?"chip chip-cancelled":["draft"].includes(e)?"chip chip-draft":"chip chip-unpaid"}let Dt;function C(t){const e=document.getElementById("nbToast");e&&(e.textContent=t,e.classList.add("show"),clearTimeout(Dt),Dt=setTimeout(()=>e.classList.remove("show"),2600))}function X(t=3){return Array.from({length:t}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function L({title:t="",html:e="",center:n=!1,onOpen:a=null}){z();const i=document.createElement("div");i.id="nbSheetBackdrop",i.className=`sheet-backdrop ${n?"center":""}`,i.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${t?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${s(t)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${e}</div>
    </div>`,i.addEventListener("click",r=>{r.target===i&&z()}),document.body.appendChild(i);const l=document.getElementById("nbSheetCloseBtn");return l&&(l.onclick=z),a&&a(i),i}function z(){const t=document.getElementById("nbSheetBackdrop");t&&t.remove()}function ke({title:t,message:e,confirmLabel:n="Confirm",danger:a=!1}){return new Promise(i=>{L({title:t,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${s(e)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${a?"btn-danger":"btn-dark"}" id="nbConfirmOk">${s(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{z(),i(!1)},document.getElementById("nbConfirmOk").onclick=()=>{z(),i(!0)}}})})}async function me(t){var e;if(t)try{if(/^(tel:|mailto:|upi:)/i.test(t)){if((e=window.NestBooksNative)!=null&&e.openExternal){window.NestBooksNative.openExternal(t);return}window.location.href=t;return}await Pn.open({url:t})}catch{window.open(t,"_blank")}}function ce(t,e="Nest Books Document"){var a;if((a=window.NestBooksNative)!=null&&a.printHtml){window.NestBooksNative.printHtml(t,e);return}const n=window.open("","_blank");n?(n.document.write(t),n.document.close(),setTimeout(()=>n.print(),300)):C("Print preview opened")}function ge(t="invoice",e="",n=""){return`${([t,e,n].map(l=>String(l||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function he(t="",e=""){const n=String(t||e||"Customer").trim(),a=String(e||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${a} - GST Invoice Manager.`}async function Tn(t){var l;const[{jsPDF:e},n]=await Promise.all([ve(()=>import("./jspdf.es.min-BjFmeKvY.js").then(r=>r.j),[],import.meta.url),ve(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),a=n.default||n,i=document.createElement("iframe");i.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(i);try{await new Promise($=>{let S=!1;const B=()=>{S||(S=!0,$())};i.onload=B;const _=i.contentDocument;_&&(_.open(),_.write(t),_.close()),setTimeout(B,180)});const r=i.contentDocument,u=Array.from((r==null?void 0:r.images)||[]);u.length&&await Promise.race([Promise.all(u.map($=>$.complete?Promise.resolve():new Promise(S=>{$.onload=S,$.onerror=S}))),new Promise($=>setTimeout($,1500))]),await new Promise($=>setTimeout($,60));const c=(r==null?void 0:r.querySelector(".sheet"))||(r==null?void 0:r.body),o=Math.max((c==null?void 0:c.scrollHeight)||1123,((l=r==null?void 0:r.body)==null?void 0:l.scrollHeight)||1123);i.style.height=`${o+40}px`;const y=await a(c,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:o+40}),p=new e({orientation:"portrait",unit:"pt",format:"a4"}),d=p.internal.pageSize.getWidth(),g=p.internal.pageSize.getHeight(),v=16,m=d-v*2,f=g-v*2,h=Math.floor(y.width*f/m);let N=0,T=0;for(;N<y.height;){const $=Math.min(h,y.height-N),S=document.createElement("canvas");S.width=y.width,S.height=$;const B=S.getContext("2d");B.fillStyle="#ffffff",B.fillRect(0,0,S.width,S.height),B.drawImage(y,0,N,y.width,$,0,0,y.width,$),T>0&&p.addPage();const _=$*m/y.width;p.addImage(S.toDataURL("image/jpeg",.94),"JPEG",v,v,m,_,void 0,"FAST"),N+=$,T+=1}const P=p.output("datauristring");return String(P||"").split(",")[1]||""}finally{i.remove()}}async function re({html:t,filename:e="invoice.pdf",title:n="Invoice PDF",text:a="",phone:i="",preferWhatsApp:l=!1}){var r;try{C("Generating PDF...");const u=e.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),c=await Tn(t);if(!c)throw new Error("Empty PDF output");if((r=window.NestBooksNative)!=null&&r.sharePdfBase64){window.NestBooksNative.sharePdfBase64(c,u,a||"",i||"",!!l);return}try{const o=await Cn.writeFile({path:u,data:c,directory:pt.Cache});await Nn.share({title:n,text:a,url:o.uri,dialogTitle:l?"Send PDF via WhatsApp":n});return}catch{const o=atob(c),y=new Uint8Array(o.length);for(let v=0;v<o.length;v+=1)y[v]=o.charCodeAt(v);const p=new Blob([y],{type:"application/pdf"}),d=URL.createObjectURL(p),g=document.createElement("a");g.href=d,g.download=u,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>URL.revokeObjectURL(d),5e3),l?Ye(a||n,i):C(`Saved ${u}`)}}catch(u){C((u==null?void 0:u.message)||"Could not create PDF, sharing text instead"),l&&Ye(a||n,i)}}function Ye(t,e=""){const n=String(e||"").replace(/\D/g,""),a=n.length===10?`91${n}`:n,i=a?`https://wa.me/${a}?text=${encodeURIComponent(t)}`:`https://wa.me/?text=${encodeURIComponent(t)}`;me(i)}function Zt({to:t="",subject:e="",body:n=""}){const a=`mailto:${encodeURIComponent(t)}?subject=${encodeURIComponent(e)}&body=${encodeURIComponent(n)}`;me(a)}async function Se(){try{const t=await An.getPhoto({quality:75,allowEditing:!1,resultType:ut.DataUrl,source:$e.Prompt});return{dataBase64:t.dataUrl,filename:`photo_${Date.now()}.${t.format||"jpeg"}`}}catch{return new Promise(t=>{const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var i;const n=(i=e.files)==null?void 0:i[0];if(!n)return t(null);const a=new FileReader;a.onload=()=>t({dataBase64:a.result,filename:n.name}),a.readAsDataURL(n)},e.click()})}}function we(t,e){if(!e||e==="all")return!0;if(!t)return!1;const n=String(t).slice(0,10),a=G();return e==="today"?n===a:e==="month"?n.slice(0,7)===a.slice(0,7):e==="30d"?n>=_e(a,-30):!0}function Ze({title:t="Select",items:e=[],labelFn:n=r=>r.name||"",subFn:a=()=>"",placeholder:i="Type to search...",onSelect:l}){const r=document.getElementById("nbPickerBackdrop");r&&r.remove();const u=document.createElement("div");u.id="nbPickerBackdrop",u.className="sheet-backdrop",u.style.zIndex="10002",u.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${s(t)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${s(i)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(u);const c=()=>u.remove();u.addEventListener("click",d=>{d.target===u&&c()}),document.getElementById("nbPickerCloseBtn").onclick=c;const o=document.getElementById("nbPickerList"),y=document.getElementById("nbPickerQuery");function p(d=""){const g=d.trim().toLowerCase(),v=e.filter(m=>g?`${n(m)} ${a(m)}`.toLowerCase().includes(g):!0).slice(0,60);o.innerHTML=v.length?v.map((m,f)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${f}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${s(n(m))}</div>
          ${a(m)?`<div class="text-xs muted">${s(a(m))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',o.querySelectorAll(".nb-pick-item").forEach(m=>{m.onclick=()=>{const f=v[Number(m.dataset.idx)];c(),f&&l&&l(f)}})}y.oninput=d=>p(d.target.value),p(""),setTimeout(()=>y.focus(),50)}const Dn=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,zn=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,qn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,Fn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,Ln=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,Rn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,On=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,jn=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Mn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,Un=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,Hn=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,Wn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,Gn=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,Jn=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,Vn=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Qn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Yn=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,Zn=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Kn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Xn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,ea=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,R={invoices:Dn,retail:zn,quotation:qn,einvoice:Fn,eway:Ln,autosync:Rn,proforma:On,receipts:jn,debitnote:Mn,creditnote:Un,challan:Hn,purchases:Wn,paymentsMade:Gn,digitalSign:Jn,inventory:Vn,ledgers:Qn,reports:Yn,expenses:Zn,jobWork:Kn,payShop:Xn,payTax:ea};function Ke(t,e){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${t}" alt="${e}"></div>`}function it(t,e){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${t}" alt="${e}"></div>`}function ot(t,e="#EFF6FF",n="#2563EB",a=""){return`<div class="tile-icon ${a}" style="background:${e};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t}</svg>
  </div>`}const ie={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},mt="1.0.9",ue={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},ta=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Fe=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],at=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],je=[0,5,12,18,28];function na(t,{onLoginSuccess:e}){let n="login";async function a(){const i=await oe.getLastIdentifier();t.innerHTML=`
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
                  <input class="input" name="identifier" value="${s(i||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${s(V.serverUrl)}</strong><br>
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
            Nest Books Android App v${mt} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",a()},document.getElementById("tabRegBtn").onclick=()=>{n="register",a()},document.getElementById("serverCfgBtn").onclick=()=>Kt(a);const l=document.getElementById("loginForm");l&&(l.onsubmit=async u=>{var o;u.preventDefault();const c=document.getElementById("loginSubmitBtn");c.disabled=!0,c.textContent="Signing in...";try{const y=Object.fromEntries(new FormData(l).entries()),p=await A("/api/auth/login",{method:"POST",body:JSON.stringify(y),skipAuthRedirect:!0});V.token=p.token,V.businessId=String(((o=p.user)==null?void 0:o.business_id)||""),await oe.setToken(p.token),await oe.setBusinessId(V.businessId),await oe.setLastIdentifier(y.identifier),C(`Welcome, ${p.user.name}`),await e()}catch(y){C(y.message)}finally{c.disabled=!1,c.textContent="Sign In to Nest Books"}});const r=document.getElementById("registerForm");r&&(r.onsubmit=async u=>{var o;u.preventDefault();const c=document.getElementById("regSubmitBtn");c.disabled=!0,c.textContent="Creating account...";try{const y=Object.fromEntries(new FormData(r).entries()),p=await A("/api/auth/register",{method:"POST",body:JSON.stringify(y),skipAuthRedirect:!0});V.token=p.token,V.businessId=String(((o=p.user)==null?void 0:o.business_id)||""),await oe.setToken(p.token),await oe.setBusinessId(V.businessId),await oe.setLastIdentifier(y.email||y.mobile),C("Account created"),await e()}catch(y){C(y.message)}finally{c.disabled=!1,c.textContent="Create Nest Books Account"}})}a()}function Kt(t=null){L({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${s(V.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${ta.map(e=>`<button type="button" class="filter-chip srv-preset" data-url="${s(e.url)}">${s(e.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const e=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(a=>{a.onclick=()=>{e.value=a.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const a=await In(e.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${s(a.version||"1.0.0")})</span>`}catch(a){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${s(a.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const a=e.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(a))return C("Enter a valid http:// or https:// URL");V.serverUrl=a,await oe.setServerUrl(a),z(),C("Server URL saved"),t&&t()}}})}function Me(t,e="einvoice"){var a,i;const n=((i=(a=t.boot)==null?void 0:a.business)==null?void 0:i.id)||"1";return e==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function Xt(t){try{return!!localStorage.getItem(Me(t,"einvoice"))}catch{return!1}}function en(t){try{return!!localStorage.getItem(Me(t,"eway"))}catch{return!1}}function Re(){L({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{z(),me(ue.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{z(),me(ue.whatsappUrl)}}})}function tn(t,{title:e,targetScreen:n}){L({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${e}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${R.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${R.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{z(),t.navigate(n)}}})}function nn(t){tn(t,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function an(t){tn(t,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function bt(t,e,n,a){return`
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

      <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#1f2937">${s(e)}</h2>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-gstin" value="${s(n)}" placeholder="GSTIN" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
      </div>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-user" value="${s(a)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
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
    </form>`}function on(t,e,n,a,i){document.getElementById("portalBackBtn").onclick=()=>e.back(),document.getElementById("portalHelpBtn").onclick=()=>Re(),t.querySelectorAll(".p-call-help").forEach(l=>{l.onclick=()=>Re()}),t.querySelectorAll(".p-toggle-pass").forEach(l=>{l.onclick=()=>{const r=l.parentElement.querySelector(".p-pass");r&&(r.type=r.type==="password"?"text":"password")}}),t.querySelectorAll(".portal-login-form").forEach(l=>{l.onsubmit=r=>{r.preventDefault();const u=l.querySelector(".p-gstin").value.trim().toUpperCase(),c=l.querySelector(".p-user").value.trim(),o=l.querySelector(".p-pass").value;if(u.length<15)return C("Enter a valid 15-character GSTIN");if(!c||!o)return C("Enter Username and Password");localStorage.setItem(Me(e,n),JSON.stringify({gstin:u,username:c,linkedAt:new Date().toISOString()})),C(i),e.navigate(a)}})}function aa(t,e){var i;const n=((i=e.boot)==null?void 0:i.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(Me(e,"einvoice"))||"{}")}catch{a={}}t.innerHTML=`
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
        ${bt("einv","E-Invoice System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,on(t,e,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function ia(t,e){var l;const n=((l=e.boot)==null?void 0:l.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(Me(e,"eway"))||"{}")}catch{a={}}const i=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];t.innerHTML=`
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
        ${bt("ewb1","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>

      <div style="padding:22px 18px 14px;text-align:center">
        <h2 style="margin:0 0 10px;font-size:23px;font-weight:700;color:#1e293b;border-bottom:1.5px solid #cbd5e1;padding-bottom:8px;display:inline-block">
          Demo E-Waybill
        </h2>
        <div style="font-size:15px;color:#475569;margin-bottom:12px">Authentic Portal E-Waybill</div>
        <div style="background:#fff;border:6px solid #e2e8f0;border-radius:14px;padding:12px;text-align:left;font-size:10px;color:#1e293b;box-shadow:0 4px 16px rgba(0,0,0,0.06);max-width:340px;margin:0 auto">
          <div class="flex-between" style="border-bottom:1px solid #cbd5e1;padding-bottom:6px;margin-bottom:6px">
            <div>
              <div style="font-weight:800">${s(n.gstin||"22AQRPA5730G1Z4")}</div>
              <div style="font-weight:700">${s(n.name||"NEST BOOKS ENTERPRISES")}</div>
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
          ${i.map(([r,u,c,o])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${o?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${o}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${c};display:grid;place-items:center;font-size:28px">${r}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${u}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${bt("ewb2","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,on(t,e,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function sn(t=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${t?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${s(t)}</div>`:""}
      </div>
    </div>`}function oa(t,e){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];t.innerHTML=`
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
          ${sn()}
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>e.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Re(),document.getElementById("bcSetupNowBtn").onclick=()=>e.navigate("autosync-integration")}function sa(t,e){var u,c;const n=((u=e.boot)==null?void 0:u.business)||{},a=((c=e.boot)==null?void 0:c.current_user)||{},i=n.phone||a.mobile||a.email||"Business Account";t.innerHTML=`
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
          ${sn("For Business")}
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
              ${s((n.name||"NB").slice(0,2).toUpperCase())}
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:#111827">${s(i)}</div>
              <div class="text-sm muted">${s(n.name||"Nest Books Business")}</div>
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>e.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Re(),document.getElementById("bcTermsLink").onclick=o=>{o.preventDefault(),o.stopPropagation(),L({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>z()}})};const l=document.getElementById("bcAgreeChk"),r=document.getElementById("bcProceedBtn");l.onchange=()=>{r.disabled=!l.checked,r.style.opacity=l.checked?"1":"0.55"},r.onclick=async()=>{if(l.checked){r.disabled=!0,r.textContent="Connecting...";try{await A("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await e.reloadBoot(),C("Bharat Connect Autosync enabled"),e.navigate("tax-settings")}catch(o){C(o.message||"Could not enable Autosync"),r.disabled=!1,r.textContent="Proceed"}}}}async function zt(t,e){var u;const n=((u=e.boot)==null?void 0:u.business)||{},a=!!(n.gstin||"").trim(),i=[{label:"e-Invoice",screen:"module-einvoice",img:R.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:R.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:R.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:R.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:R.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:R.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:R.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:R.challan}],l=[{label:"Purchases",screen:"purchases",img:R.purchases},{label:"Payments Made",screen:"payments-made",img:R.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:R.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:R.inventory},{label:"Ledgers",screen:"ledgers",img:R.ledgers},{label:"Reports",screen:"reports",img:R.reports},{label:"Expenses",screen:"expenses",img:R.expenses},{label:"Job Work",screen:"module-job-work",img:R.jobWork,badge:"New"}];let r=null;try{r=await A("/api/dashboard")}catch{r=null}t.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${s(n.name||"Nest Books")}</span>
          </div>
          <div class="gst-status-pill ${a?"reg":"unreg"}">
            ${a?`GST · ${s(n.gstin)}`:"Unregistered"}
          </div>
        </button>

        <button type="button" class="header-create-link" id="topCreateInvBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ie.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${it(R.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${it(R.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${it(R.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${i.map(c=>`
            <button type="button" class="action-tile" data-nav="${c.screen}">
              ${c.badge?`<span class="badge-new">${c.badge}</span>`:""}
              ${Ke(c.img,s(c.label))}
              <span class="tile-label">${s(c.label)}</span>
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
              ${Ke(c.img,s(c.label))}
              <span class="tile-label">${s(c.label)}</span>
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
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ie.editBox}</svg>
      <span>Create Invoice</span>
    </button>
    <button type="button" id="homeAiFabBtn" aria-label="Nest AI Assistant" style="position:fixed;right:16px;bottom:76px;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#a855f7,#312e81);color:#fff;font-size:20px;box-shadow:0 8px 20px rgba(49,46,129,0.4);display:flex;align-items:center;justify-content:center;z-index:25">✦</button>
  `,document.getElementById("openDrawerBtn").onclick=()=>e.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>Xe(e),document.getElementById("topCreateInvBtn").onclick=()=>e.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>e.navigate("invoice-create"),document.getElementById("homeApplyLoanBtn").onclick=()=>L({title:"Nest Books Capital",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Apply for working capital, salary advance, or small business loans with 100% digital verification.</p>
      <form id="loanReqForm">
        <div class="field"><label>Required Loan Amount (₹)</label><input class="input" type="number" name="amount" placeholder="e.g. 200000" required></div>
        <div class="field"><label>Business Contact Number</label><input class="input" type="tel" name="phone" value="${s(b.phone||"")}" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Request Callback</button>
      </form>`,onOpen:()=>{document.getElementById("loanReqForm").onsubmit=c=>{c.preventDefault(),z(),C("Loan callback request submitted")}}}),document.getElementById("homeAiFabBtn").onclick=()=>L({title:"Nest AI Assistant",html:`<div style="display:flex;flex-direction:column;gap:8px">
      <button type="button" class="btn btn-outline" id="aiInvBtn">Create Tax / Retail Invoice</button>
      <button type="button" class="btn btn-outline" id="aiPurBtn">Scan Purchase Bill with Nest AI</button>
      <button type="button" class="btn btn-outline" id="aiRepBtn">Open GST &amp; Business Reports</button>
    </div>`,onOpen:()=>{document.getElementById("aiInvBtn").onclick=()=>{z(),e.navigate("invoice-create")},document.getElementById("aiPurBtn").onclick=()=>{z(),e.navigate("purchases")},document.getElementById("aiRepBtn").onclick=()=>{z(),e.navigate("reports")}}}),t.querySelectorAll("[data-nav]").forEach(c=>{c.onclick=()=>{const o=c.dataset.nav;if(o==="module-einvoice"&&!Xt(e)){nn(e);return}if(o==="module-eway-bill"&&!en(e)){an(e);return}e.navigate(o)}})}function la(t,e){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",R.invoices],["Retail Invoices","retail",R.retail],["Quotations","quotations",R.quotation],["Proforma Invoices","module-proforma",R.proforma],["Delivery Challans","module-delivery-challans",R.challan],["Payment Receipts","payment-receipts",R.receipts],["Credit Notes","module-credit-notes",R.creditnote],["Sales Debit Notes","module-sales-debit-note",R.debitnote],["Sales Orders","sales-orders",R.invoices],["e-Invoice","module-einvoice",R.einvoice],["e-Way Bills","module-eway-bill",R.eway],["Export Invoices","module-export-invoice",R.proforma],["Recurring Invoices","module-recurring-invoices",R.autosync],["Refund Vouchers","module-refund-vouchers",R.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",R.purchases],["Purchase Orders","purchase-orders",R.purchases],["Debit Notes","module-debit-notes",R.debitnote],["Payments Made","payments-made",R.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",R.paymentsMade],["Expenses","expenses",R.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",R.reports],["Inventory & Stock","inventory",R.inventory],["Party Ledgers","ledgers",R.ledgers],["Masters (Party & Item)","masters",R.retail],["Banking & Cash","banking",R.expenses],["Accounting","accounting",R.ledgers],["Financial Reports","reports",R.reports],["Job Work","module-job-work",R.jobWork],["Digital Signature","digital-signature",R.digitalSign],["Manage Staff","staff",R.paymentsMade],["GST Filing","gst-filing",R.einvoice],["Restore Deleted Docs","restore-deleted",R.autosync]]}];t.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${n.map(a=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${s(a.title)}</h2>
          <div class="action-grid-3">
            ${a.items.map(([i,l,r])=>`
              <button type="button" class="action-tile" data-nav="${l}">
                ${Ke(r,s(i))}
                <span class="tile-label">${s(i)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>e.back(),t.querySelectorAll("[data-nav]").forEach(a=>{a.onclick=()=>{const i=a.dataset.nav;if(i==="module-einvoice"&&!Xt(e)){nn(e);return}if(i==="module-eway-bill"&&!en(e)){an(e);return}e.navigate(i)}})}function Xe(t){var a,i,l;const e=((a=t.boot)==null?void 0:a.businesses)||[],n=(l=(i=t.boot)==null?void 0:i.business)==null?void 0:l.id;L({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${e.map(r=>`
          <button type="button" class="doc-card switch-biz-row" data-id="${r.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${r.id===n?"#171022":"#e5e7eb"}">
            <div>
              <div class="fw-700">${s(r.name)}</div>
              <div class="text-xs muted">${s(r.state||"India")} · ${r.gstin?s(r.gstin):"Unregistered"}</div>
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
            <div class="field"><label>State</label><select class="select" name="state">${Fe.map(r=>`<option ${r==="Maharashtra"?"selected":""}>${s(r)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(u=>{u.onclick=async()=>{const c=Number(u.dataset.id);await A("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:c})}).catch(()=>{}),V.businessId=String(c),await oe.setBusinessId(V.businessId),z(),C("Switched active business"),await t.reloadBoot(),t.rerender()}});const r=document.getElementById("addCompanyForm");r&&(r.onsubmit=async u=>{u.preventDefault();const c=Object.fromEntries(new FormData(r).entries()),o=await A("/api/businesses",{method:"POST",body:JSON.stringify(c)});V.businessId=String(o.id),await oe.setBusinessId(V.businessId),z(),C("New business created"),await t.reloadBoot(),t.rerender()})}})}async function ra(t,e){let n="fy",a="sales",i="2026-04-01",l=G();function r(y){n=y;const p=G();y==="month"?(i=`${p.slice(0,7)}-01`,l=p):y==="30d"?(i=_e(p,-30),l=p):(i="2026-04-01",l=p),u()}async function u(){t.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>e.back();try{const y=await A(`/api/dashboard?from=${encodeURIComponent(i)}&to=${encodeURIComponent(l)}`),p=y.kpis||{},d=y.trend||[];o(y,p,d)}catch(y){C(y.message)}}function c(y,p){const d=y.map(N=>Number(N[p]||0)),g=Math.max(1,...d),v=320,m=130,f=Math.max(12,Math.floor((v-24)/Math.max(1,y.length))-6),h=y.map((N,T)=>{const P=14+T*((v-28)/Math.max(1,y.length)),$=Math.max(3,Number(N[p]||0)/g*86),S=98-$,B=p==="sales"?"#f5c518":p==="purchases"?"#2563eb":p==="collections"?"#16a34a":"#ea580c";return`<rect x="${P.toFixed(1)}" y="${S.toFixed(1)}" width="${f}" height="${$.toFixed(1)}" rx="4" fill="${B}" />
              <text x="${(P+f/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${s((N.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${v} ${m}" style="width:100%;height:140px;display:block">${h}</svg>`}function o(y,p,d){const g=y.outstanding_receivables||[],v=y.outstanding_payables||[],m=d.reduce((T,P)=>T+Number(P.sales||0),0),f=d.reduce((T,P)=>T+Number(P.purchases||0),0),h=d.reduce((T,P)=>T+Number(P.collections||0),0),N=d.reduce((T,P)=>T+Number(P.expenses||0),0);t.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${U(i)} → ${U(l)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${D(p.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${D(p.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${D(p.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${D(p.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${We(p.sales??m)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${We(p.purchases??f)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${We(p.collections??h)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${We(p.expenses??N)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(T=>`<button type="button" class="filter-chip ${a===T?"active":""}" data-trend="${T}">${T[0].toUpperCase()+T.slice(1)}</button>`).join("")}
          </div>
          ${d.length?c(d,a):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${g.length})</h2>
          ${g.length?g.slice(0,6).map(T=>`
            <div class="list-row">
              <div><div class="fw-700">${s(T.customer_name||T.number)}</div><div class="text-xs muted">${s(T.number)} · Due ${U(T.due_date)}</div></div>
              <strong style="color:#16a34a">${D(T.balance??T.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${v.length})</h2>
          ${v.length?v.slice(0,6).map(T=>`
            <div class="list-row">
              <div><div class="fw-700">${s(T.supplier_name||T.number)}</div><div class="text-xs muted">${s(T.number)} · ${U(T.purchase_date)}</div></div>
              <strong style="color:#dc2626">${D(T.balance??T.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>e.back(),document.getElementById("dashRefreshBtn").onclick=u,t.querySelectorAll("[data-range]").forEach(T=>{T.onclick=()=>r(T.dataset.range)}),t.querySelectorAll("[data-trend]").forEach(T=>{T.onclick=()=>{a=T.dataset.trend,o(y,p,d)}})}u()}async function da(t,e){let n="overview";async function a(){t.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${X(4)}</div>`;try{const[l,r,u,c]=await Promise.all([A("/api/payments"),A("/api/invoices"),A("/api/purchases"),A("/api/dashboard")]);i(l,r,u,c)}catch(l){C(l.message)}}function i(l,r,u,c){var w,E,F;const o=((w=e.boot)==null?void 0:w.business)||{},y=l.filter(k=>k.party_type==="customer"),p=l.filter(k=>k.party_type==="supplier"),d=r.filter(k=>Number(k.grand_total)>Number(k.paid_amount||0)&&k.status!=="Cancelled"),g=u.filter(k=>Number(k.grand_total)>Number(k.paid_amount||0)),v=y.reduce((k,q)=>k+Number(q.amount||0),0),m=p.reduce((k,q)=>k+Number(q.amount||0),0),f=Number(((E=c==null?void 0:c.kpis)==null?void 0:E.gst_payable)??((F=c==null?void 0:c.cards)==null?void 0:F.gstToPay)??0),h=[["Credit Card Bill...","Business Card Bill",ie.wallet],["Mobile Prepaid","Prepaid Plans",ie.billPhonePre],["Mobile Postpaid","Monthly Postpaid",ie.billPhonePost],["FASTag","Fleet Tolls",ie.truck],["Electricity","Office Power Utility",ie.bulb],["Insurance (Health /...","Business & Health Cover",ie.shield],["DTH","TV Services",ie.dish],["Broadband Postpaid","Internet / Leased Line",ie.router]];t.innerHTML=`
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
                <div class="text-xs muted" style="margin-top:4px">Paid: ${D(m)}</div>
              </div>
              <img src="${R.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${D(f)}</div>
              </div>
              <img src="${R.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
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
              ${h.map(([k,q,j])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${s(k)}" data-desc="${s(q)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${j}</svg>
                  </div>
                  <span class="tile-label">${s(k)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${D(v)} · Due: ${d.length} invoices</div>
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
                <div><div style="font-size:11px;font-weight:800;color:#111827">${s(o.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
                <span style="background:#f5c518;color:#111827;font-size:8px;font-weight:800;padding:3px 6px;border-radius:4px">+ Create</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${R.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${R.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${R.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${R.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${R.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${R.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${R.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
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
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${d.length+g.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${l.length?l.map(k=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${s(k.party_name||"-")} <span class="chip ${k.party_type==="customer"?"chip-paid":"chip-unpaid"}">${k.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${U(k.payment_date)} · ${s(k.payment_mode||k.mode||"Bank")} ${k.reference?`· Ref: ${s(k.reference)}`:""}</div>
                </div>
                <strong style="color:${k.party_type==="customer"?"#16a34a":"#dc2626"}">${D(k.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${l.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${d.length+g.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${d.length})</h2>
            ${d.length?d.map(k=>{const q=Number(k.grand_total)-Number(k.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${s(k.customer_name)}</div>
                    <div class="text-xs muted">${s(k.number)} · Total ${D(k.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${D(q)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${k.id}" data-cid="${k.customer_id}" data-due="${q}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${g.length})</h2>
            ${g.length?g.map(k=>{const q=Number(k.grand_total)-Number(k.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${s(k.supplier_name)}</div>
                    <div class="text-xs muted">${s(k.number)} · ${U(k.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${D(q)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${k.supplier_id}" data-due="${q}" data-id="${k.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>xe("customer",{},a,e);const N=document.getElementById("payProfileBtn");N&&(N.onclick=()=>e.switchTab("settings")),t.querySelectorAll("[data-tab]").forEach(k=>{k.onclick=()=>{n=k.dataset.tab,i(l,r,u,c)}});const T=document.getElementById("openPayHistoryTab");T&&(T.onclick=()=>{n="history",i(l,r,u,c)});const P=document.getElementById("actBizPayBtn");P&&(P.onclick=()=>xe("supplier",{},a,e));const $=document.getElementById("actCollectBtn");$&&($.onclick=()=>xe("customer",{},a,e));const S=document.getElementById("actPayLinkBtn");S&&(S.onclick=()=>ca(o,d));const B=document.getElementById("actTaxBtn");B&&(B.onclick=()=>e.navigate("gst-filing"));const _=document.getElementById("promoCreateInvBtn");_&&(_.onclick=()=>e.navigate("invoice-create"));const x=(k,q)=>{L({title:`${k} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${s(k)} (${s(q)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},I=document.getElementById("bbpsFeeInfoBtn");I&&(I.onclick=()=>x("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),t.querySelectorAll(".bbps-tile").forEach(k=>{k.onclick=()=>x(k.dataset.service,k.dataset.desc)}),t.querySelectorAll(".rec-inv-btn").forEach(k=>{k.onclick=()=>xe("customer",{party_id:k.dataset.cid,document_id:k.dataset.id,amount:k.dataset.due},a,e)}),t.querySelectorAll(".pay-sup-btn").forEach(k=>{k.onclick=()=>xe("supplier",{party_id:k.dataset.sid,document_id:k.dataset.id,amount:k.dataset.due},a,e)})}a()}function xe(t,e={},n,a){var l,r;const i=t==="customer"?((l=a.boot)==null?void 0:l.customers)||[]:((r=a.boot)==null?void 0:r.suppliers)||[];L({title:t==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${t==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${i.map(u=>`<option value="${u.id}" ${String(u.id)===String(e.party_id||"")?"selected":""}>${s(u.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${s(e.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${G()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const u=document.getElementById("nbRecordPayForm");u.onsubmit=async c=>{c.preventDefault();const o=Object.fromEntries(new FormData(u).entries());o.party_type=t,e.document_id&&(o.document_id=Number(e.document_id)),await A("/api/payments",{method:"POST",body:JSON.stringify(o)}),z(),C("Payment saved & synced"),n&&n()}}})}function ca(t,e){const n=(t.upi_id||"").trim();L({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${s(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${e.map(a=>`<option value="${Number(a.grand_total)-Number(a.paid_amount||0)}" data-no="${s(a.number)}">${s(a.number)} · ${s(a.customer_name)} (${D(Number(a.grand_total)-Number(a.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const a=document.getElementById("closeUpiMissing");if(a){a.onclick=z;return}const i=document.getElementById("upiInvSel"),l=document.getElementById("upiAmtInput");i.onchange=()=>{i.value&&(l.value=Number(i.value).toFixed(2))};const r=()=>{const u=Number(l.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(t.name||"Nest Books")}&am=${u}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!l.value)return C("Enter amount");const u=r();Ye(`Hello, please pay ₹${l.value} to ${t.name} via UPI ID ${n}.
UPI Link: ${u}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!l.value)return C("Enter amount");me(r())}}})}async function pa(t,e){var r,u;const n=((r=e.boot)==null?void 0:r.business)||{},a=((u=e.boot)==null?void 0:u.current_user)||{},i=ze(n.logo_url),l=[["Invoices","invoice",R.invoices,""],["Quotations","quotation",R.quotation,""],["Purchases","purchase",R.purchases,""],["E-Invoices","einvoice",R.einvoice,"Setup"],["eWay Bills","ewaybill",R.eway,"Setup"],["Debit Note","debit-note",R.debitnote,""],["Credit Note","credit-note",R.creditnote,""],["Payment Receipts","payment-receipt",R.receipts,""],["Delivery Challan","delivery-challan",R.challan,""]];t.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${s(a.name||"Owner")} · ${s(a.role||"Owner")}</div>
        </div>
        <button type="button" class="btn btn-sm" style="background:#171022;color:#fff" id="switchCompSettingsBtn">Switch Company</button>
      </div>
    </div>

    <div class="settings-float-card">
      <div class="company-profile-top" style="justify-content:space-between">
        <div style="flex:1;min-width:0">
          <div style="font-size:17px;font-weight:800">${s(n.name||"My Company")}</div>
          <div class="text-xs muted">${n.gstin?`GSTIN: ${s(n.gstin)}`:"GST Unregistered"}</div>
          <div class="text-xs muted">${s(n.phone||"")} ${n.email?`· ${s(n.email)}`:""}</div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" style="background:#fef3c7;color:#92400e;min-height:30px;padding:4px 10px" id="addMoreBizBtn">+ Add More Details</button>
            <button type="button" class="btn btn-primary btn-sm" style="min-height:30px;padding:4px 10px" id="editBizProfileBtn">Edit Profile</button>
          </div>
        </div>
        <button type="button" class="company-logo-box" style="border-radius:50%;width:68px;height:68px" id="uploadLogoBtn">
          ${i?`<img src="${s(i)}" alt="${s(n.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${s(n.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${s(a.email||a.mobile||"Account")})</span></span><span>›</span></button>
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
          ${l.map(([c,o,y,p])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${o}" data-label="${s(c)}">
              ${p?`<span class="badge-new">${p}</span>`:""}
              ${Ke(y,s(c))}
              <span class="tile-label">${s(c)}</span>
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
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>Xe(e),document.getElementById("setCompanyBtn").onclick=()=>Xe(e),document.getElementById("editBizProfileBtn").onclick=()=>st(e),document.getElementById("addMoreBizBtn").onclick=()=>st(e,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const c=await Se();if(c)try{const o=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:c.dataBase64,folder:"logos",filename:c.filename})});await A("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:o.url})}),C("Company logo updated & synced"),await e.reloadBoot(),e.rerender()}catch(o){C(o.message)}},document.getElementById("setProfileBtn").onclick=()=>L({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${s(a.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${s(a.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${s(a.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${s(a.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${s(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>st(e)}}),document.getElementById("setPasswordBtn").onclick=()=>ua(),document.getElementById("setStaffBtn").onclick=()=>e.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>ma(),document.getElementById("setPrefixBtn").onclick=()=>ba(e),document.getElementById("setFyBtn").onclick=()=>fa(),document.getElementById("setPrintBtn").onclick=()=>ya(e),document.getElementById("setBankBtn").onclick=()=>va(e),document.getElementById("setSignBtn").onclick=()=>e.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>e.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>ga(),document.getElementById("setRestoreBtn").onclick=()=>e.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>xa(e),document.getElementById("setServerBtn").onclick=()=>Kt(()=>e.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var c,o;C("Checking for latest updates..."),window.__nbOtaStatus=(y,p)=>{y==="up_to_date"?C(`Already on latest version (${p||mt})`):y==="downloading"?C(`Downloading update v${p||""}...`):y==="native_apk_required"?C("New APK update available on website Settings"):y==="error"&&C(`Update check failed: ${p||"offline"}`)},(c=window.NestBooksNative)!=null&&c.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await e.reloadBoot(),(o=window.NestBooksNative)!=null&&o.checkOtaUpdate||C("Refreshed latest data"),e.rerender()}catch(y){C((y==null?void 0:y.message)||"Refresh failed")}},t.querySelectorAll(".doc-setting-tile").forEach(c=>{c.onclick=()=>ha(c.dataset.key,c.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>L({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>L({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${s(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await ke({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await e.logout()}}function st(t,e=!1){var a;const n=((a=t.boot)==null?void 0:a.business)||{};L({title:e?"Additional Business Details":"Edit Company Profile",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Business Name</label><input class="input" name="name" value="${s(n.name||"")}" required></div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${s(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${s(n.pan||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state">${Fe.map(i=>`<option ${i===n.state?"selected":""}>${s(i)}</option>`).join("")}</select></div>
          <div class="field"><label>Phone</label><input class="input" name="phone" value="${s(n.phone||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Email</label><input class="input" name="email" value="${s(n.email||"")}"></div>
          <div class="field"><label>Website</label><input class="input" name="website" value="${s(n.website||"")}"></div>
        </div>
        <div class="field"><label>Business Address</label><textarea class="textarea" name="address">${s(n.address||"")}</textarea></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${s(n.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const i=document.getElementById("editBizSheetForm");i.onsubmit=async l=>{l.preventDefault();const r={...n,...Object.fromEntries(new FormData(i).entries())};await A("/api/business",{method:"PUT",body:JSON.stringify(r)}),z(),C("Company profile synced"),await t.reloadBoot(),t.rerender()}}})}function ua(){L({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const t=document.getElementById("chgPwForm");t.onsubmit=async e=>{e.preventDefault();try{await A("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(t).entries()))}),z(),C("Password updated")}catch(n){C(n.message)}}}})}async function ma(){const t=await A("/api/template-settings");let e="invoice";function n(){const a=t[e]||{},i=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];L({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([l,r])=>`<option value="${l}" ${e===l?"selected":""}>${r}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${i.map(([l,r])=>`<option value="${l}" ${(a.template_key||"classic")===l?"selected":""}>${s(r)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${s(a.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${s(a.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${a.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${a.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${a.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${a.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${a.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${s(a.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=r=>{e=r.target.value,n()};const l=document.getElementById("tplForm");l.onsubmit=async r=>{r.preventDefault();const u={doc_type:e,template_key:l.template_key.value,accent_color:l.accent_color.value,header_label:l.header_label.value,footer_note:l.footer_note.value,show_logo:l.show_logo.checked,show_hsn:l.show_hsn.checked,show_gst_breakup:l.show_gst_breakup.checked,show_bank_details:l.show_bank_details.checked,show_signature:l.show_signature.checked,show_terms:!0};await A("/api/template-settings",{method:"PUT",body:JSON.stringify(u)}),z(),C("Template saved & synced")}}})}n()}async function ba(t){const e=await A("/api/prefix-settings");L({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([a,i,l])=>`<div class="field"><label>${s(i)}</label><input class="input" name="${a}" value="${s(e[a]??l)}" placeholder="${l}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const a=document.getElementById("pfxForm");a.onsubmit=async i=>{i.preventDefault(),await A("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(a).entries()))}),z(),C("Prefix settings synced"),await t.reloadBoot()}}})}async function fa(){const t=await A("/api/sequence-reset"),e=String(t.financial_year||"2026-2027").replace(/^FY\s+/i,"");L({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async a=>{a.preventDefault(),await A("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),z(),C("Sequence reset setting saved")}}})}async function ya(t){const e=await A("/api/format-settings");L({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${e.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${e.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${e.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${e.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${e.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${e.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async a=>{a.preventDefault(),await A("/api/format-settings",{method:"PUT",body:JSON.stringify({...e,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),z(),C("Print format saved"),await t.reloadBoot()}}})}function va(t){var n;const e=((n=t.boot)==null?void 0:n.business)||{};L({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${s(e.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${s(e.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("bankSetForm");a.onsubmit=async i=>{i.preventDefault(),await A("/api/business",{method:"PUT",body:JSON.stringify({...e,...Object.fromEntries(new FormData(a).entries())})}),z(),C("Bank details synced"),await t.reloadBoot()}}})}async function ga(){const t=await A("/api/auto-payment-reminder");L({title:"Auto Payment Reminders & Notifications",html:`
      <form id="remForm">
        <div class="list-row">
          <div><div class="fw-700">Enable Auto Payment Reminders</div><div class="text-xs muted">Remind buyers about pending invoices around due date</div></div>
          <label class="switch"><input type="checkbox" name="enabled" ${Number(t.enabled)?"checked":""}><span class="slider"></span></label>
        </div>
        <div class="row-2" style="margin-top:12px">
          <div class="field"><label>Remind Before Due (Days)</label><input class="input" type="number" name="before_due_days" value="${s(t.before_due_days??3)}"></div>
          <div class="field"><label>Follow-up Overdue (Days)</label><input class="input" type="number" name="after_due_days" value="${s(t.after_due_days??7)}"></div>
        </div>
        <div class="list-row"><span>Remind on WhatsApp</span><label class="switch"><input type="checkbox" name="send_whatsapp" ${Number(t.send_whatsapp??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Email</span><label class="switch"><input type="checkbox" name="send_email" ${Number(t.send_email??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Due Date</span><label class="switch"><input type="checkbox" name="on_due_date" ${Number(t.on_due_date??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="field" style="margin-top:10px"><label>Message Template</label><textarea class="textarea" name="message_template">${s(t.message_template||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Reminder Settings</button>
      </form>`,onOpen:()=>{const e=document.getElementById("remForm");e.onsubmit=async n=>{n.preventDefault(),await A("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:e.enabled.checked,send_whatsapp:e.send_whatsapp.checked,send_email:e.send_email.checked,on_due_date:e.on_due_date.checked,before_due_days:Number(e.before_due_days.value||3),after_due_days:Number(e.after_due_days.value||7),message_template:e.message_template.value})}),z(),C("Reminder settings saved")}}})}async function ha(t,e){const a=(await A("/api/document-settings"))[t]||{};L({title:`${e} Settings`,html:`
      <form id="singleDocSetForm">
        ${t==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${a.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${a.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${a.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${a.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${a.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${a.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${s(e)} Settings</button>
      </form>`,onOpen:()=>{const i=document.getElementById("singleDocSetForm");i.onsubmit=async l=>{l.preventDefault();const r={...a,cash_discount:i.cash_discount.checked,additional_charges:i.additional_charges.checked,round_off:i.round_off.checked,show_signature:i.show_signature.checked};i.receive_payment&&(r.receive_payment=i.receive_payment.checked),i.party_balance&&(r.party_balance=i.party_balance.checked),await A("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:t,settings:r})}),z(),C(`${e} settings synced`)}}})}function xa(t){let e="customers";function n(){var l,r,u;const i=(e==="customers"?((l=t.boot)==null?void 0:l.customers)||[]:e==="suppliers"?((r=t.boot)==null?void 0:r.suppliers)||[]:((u=t.boot)==null?void 0:u.products)||[]).map(c=>`<option value="${c.id}">${s(c.name)}</option>`).join("");L({title:"Merge Duplicate Records",html:`
        <div class="filter-chips" style="margin-bottom:12px">
          <button type="button" class="filter-chip ${e==="customers"?"active":""}" data-mt="customers">Buyers</button>
          <button type="button" class="filter-chip ${e==="suppliers"?"active":""}" data-mt="suppliers">Sellers</button>
          <button type="button" class="filter-chip ${e==="products"?"active":""}" data-mt="products">Products</button>
        </div>
        <form id="mergeForm">
          <div class="field"><label>Duplicate Record (Will be Merged &amp; Removed)</label><select class="select" name="source_id" required>${i}</select></div>
          <div class="field"><label>Primary Record (Keep &amp; Transfer Transactions)</label><select class="select" name="target_id" required>${i}</select></div>
          <p class="text-xs muted">All existing invoices/purchases linked to the duplicate record will be reassigned cleanly to the primary record.</p>
          <button type="submit" class="btn btn-danger" style="width:100%">Confirm &amp; Merge</button>
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(o=>{o.onclick=()=>{e=o.dataset.mt,n()}});const c=document.getElementById("mergeForm");c.onsubmit=async o=>{o.preventDefault();const y=Number(c.source_id.value),p=Number(c.target_id.value);if(!y||!p||y===p)return C("Select two different records to merge");await ke({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await A(`/api/${e}/merge`,{method:"POST",body:JSON.stringify({source_id:y,target_id:p,duplicate_id:y,primary_id:p})}),z(),C("Records merged & synced"),await t.reloadBoot())}}})}n()}const wa=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],$a=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function xt(t){L({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ot(ie.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${ue.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ot(ie.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ot(ie.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${ue.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>me(ue.phoneHref),document.getElementById("supWaBtn").onclick=()=>me(ue.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>me(`${ue.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{z(),t.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{z(),t.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{z(),t.navigate("help-center")}}})}function _a(t,e){t.innerHTML=`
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
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${ue.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${$a.map(([n,a])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${s(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${s(a)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${wa.map(([n,a])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${s(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${s(a)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>e.back(),document.getElementById("helpCallExpertBtn").onclick=()=>xt(e),document.getElementById("hcPhone").onclick=()=>me(ue.phoneHref),document.getElementById("hcEmail").onclick=()=>me(ue.mailtoHref),document.getElementById("hcWa").onclick=()=>me(ue.whatsappUrl)}const lt={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function qt(t="",e=""){if(e&&/^\d{2}/.test(e))return e.slice(0,2);const n=String(t||"").replace(/\s*\(New\)$/i,"").trim();return lt[n]||lt[Object.keys(lt).find(a=>a.toLowerCase()===n.toLowerCase())]||"-"}function ka(t){const e=Math.round(Math.abs(Number(t||0)));if(e===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],a=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],i=p=>p<20?n[p]:`${a[Math.floor(p/10)]}${p%10?" "+n[p%10]:""}`,l=p=>{const d=Math.floor(p/100),g=p%100;return`${d?n[d]+" Hundred":""}${d&&g?" ":""}${g?i(g):""}`.trim()};let r=[];const u=Math.floor(e/1e7),c=Math.floor(e%1e7/1e5),o=Math.floor(e%1e5/1e3),y=e%1e3;return u&&r.push(`${i(u)} Crore`),c&&r.push(`${i(c)} Lakh`),o&&r.push(`${i(o)} Thousand`),y&&r.push(l(y)),`${r.join(" ")} Rupees Only`}function Ne(t){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(t||0))}function Ba(t="",e=""){if(!t)return{holder:e||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof t=="object")return{holder:t.holder||e||"-",acc:t.account_no||t.acc||"-",ifsc:t.ifsc||"-",bank:t.bank_name||t.bank||"-",branch:t.branch||"-"};const n=String(t),a=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),i=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),l=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),r=n.match(/Branch[:\s-]*([^\n,|]+)/i),u=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:u?u[1].trim():e||"-",acc:a?a[1].trim():n.trim(),ifsc:i?i[1].trim():"-",bank:l?l[1].trim():"-",branch:r?r[1].trim():"-"}}const ft={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!0,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!0,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function wt(){try{const t=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...ft,...t}}catch{return{...ft}}}function Ft(t={}){const e={...wt(),...t};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(e))}catch{}return e}function Sa(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...ft}}function se(t,e={},n="Tax Invoice",a=""){var j;const i=wt();let l=a;if(!l)try{if(n==="Credit Note"||n==="Sales Return")l=localStorage.getItem("nb_cn_template")||"Classic";else if(n==="Purchase Invoice"||n==="Bill Of Supply")l=localStorage.getItem("nb_pur_template")||"Classic";else{const W=n==="Quotation"?"nb_quotation_template":n==="Debit Note"||n==="Purchase Return"?"nb_dn_template":n==="Delivery Challan"||n==="Inward Delivery Challan"?"nb_dc_template":"nb_invoice_template";l=localStorage.getItem(W)||localStorage.getItem("nb_invoice_template")||"Classic"}}catch{l="Classic"}const r=String(l||"Classic").toLowerCase(),u=ze(e.logo_url),c=ze(t.signature_url||""),o=t.items||[],y=Number(t.igst_total||0)>0,p=o.reduce((W,Y)=>W+Number(Y.quantity||0),0),d=Number(t.cgst_total||0)+Number(t.sgst_total||0)+Number(t.igst_total||0),g=typeof t.extra_details=="object"&&t.extra_details?t.extra_details:{},v=Ba(g.bank||e.bank_details,e.name),m=e.state||"",f=t.place_of_supply||t.customer_state||m,h=qt(m,e.gstin),N=qt(f,t.customer_gstin),T=t.terms_conditions||e.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,P=String(T).split(/\r?\n/).filter(Boolean).map(W=>`<div>${s(W)}</div>`).join(""),$=Math.max(0,11-o.length),S=o.map((W,Y)=>{const ee=Number(W.quantity||0),Q=Number(W.rate||0),M=Number(W.gst_rate||0),J=Number(W.taxable_amount??ee*Q),te=Number(W.cgst??(y?0:J*M/200)),K=Number(W.sgst??(y?0:J*M/200)),Z=Number(W.igst??(y?J*M/100:0)),de=Number(W.total??J+te+K+Z);return`
      <tr>
        <td class="c">${Y+1}</td>
        <td><strong>${s(W.product_name||W.description||"Item")}</strong>${W.description&&W.product_name?`<br><span class="muted">${s(W.description)}</span>`:""}</td>
        <td class="c">${s(W.hsn_sac||"-")}</td>
        <td class="r">${Ne(ee)}</td>
        <td class="c">${s(W.unit||"PCS")}</td>
        <td class="r">${Ne(Q)}</td>
        <td class="r">${D(J)}</td>
        ${y?`
          <td class="r">${M.toFixed(2)}%</td>
          <td class="r">${D(Z)}</td>
        `:`
          <td class="r">${(M/2).toFixed(2)}%</td>
          <td class="r">${D(te)}</td>
          <td class="r">${(M/2).toFixed(2)}%</td>
          <td class="r">${D(K)}</td>
        `}
        <td class="r"><strong>${D(de)}</strong></td>
      </tr>`}).join("")+Array.from({length:$}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${y?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),B=r==="tally",_=r==="clean",x=r==="detailed"||r==="modern",I=r==="minimal";if((n==="Delivery Challan"||n==="Inward Delivery Challan")&&!B&&!_&&!x&&!I){const W=ae=>new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(ae||0)),Y=o.map((ae,pn)=>{const _t=Number(ae.quantity||0),kt=Number(ae.rate||0),Bt=Number(ae.taxable_amount??_t*kt),un=Number(ae.total??Bt);return`
        <tr>
          <td class="c">${pn+1}</td>
          <td><strong>${s(ae.product_name||ae.description||"Item")}</strong>${ae.description&&ae.product_name?`<br><span class="muted">${s(ae.description)}</span>`:""}</td>
          <td class="c">${Ne(_t)}</td>
          <td class="c">${s(ae.unit||"")}</td>
          <td class="r">${W(kt)}</td>
          <td class="r">${W(Bt)}</td>
          <td class="r"><strong>${W(un)}</strong></td>
        </tr>`}).join(""),ee=Math.max(0,14-o.length),Q=Array.from({length:ee}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),M=i.show_business_slogan?i.business_slogan||"Thank you for doing business with us":"",J=i.show_bottom_slogan?i.bottom_slogan||"Thank you for your business":"",te=n.toUpperCase(),K=n==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",Z=n==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",de=t.terms_conditions||e.terms_conditions||"1. This is an electronically generated document. 2. All disputes are subject to buyer city jurisdiction.",pe=String(de).split(/\r?\n/).filter(Boolean).map(ae=>`<div>${s(ae)}</div>`).join(""),Ie=Number(t.taxable_total??t.grand_total??0),Pe=Number(t.grand_total??Ie);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${s(n)} - ${s(t.number||"")}</title>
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
      ${M?`<div class="slogan-top">${s(M)}</div>`:""}
      <div class="sheet">
        <div class="hdr">
          <div class="hdr-name">${s(e.name||"Nest Books")}</div>
          <div class="hdr-sub">${s(e.address||m||"")}</div>
          <div class="hdr-contact">${e.phone?`📞 ${s(e.phone)}`:""}${e.email?` &nbsp; ✉ ${s(e.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${s(te)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${K}</span><strong>${s(t.number||"1")}</strong></div>
          <div class="meta-row"><span>${Z}</span><strong>${U(t.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${s(m||"-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${s(t.customer_name||"Cash Sale")}</div>
          ${t.billing_address?`<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${s(t.billing_address)}</div>`:""}
          <span class="state-pill">State Code : ${s(N||"None")}</span>
        </div>
        <div class="items-wrap">
          <div class="wm-layer"><div class="wm-text">${s(e.name||"Nest Books")}</div></div>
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
              ${Q}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2" class="r">Total Quantity</td>
                <td class="c">${Ne(p)}</td>
                <td></td>
                <td></td>
                <td class="r">${Ie.toFixed(2)}</td>
                <td class="r">${W(Pe)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${s(numberToWords(Pe))} /-</div>
            </div>
            ${i.show_terms?`
              <div class="terms-box">
                <div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>
                ${pe}
              </div>
            `:""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${W(Ie)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${W(Pe)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${s(e.name||"Nest Books")}</div>
              </div>
              ${i.show_signature&&t.include_signature!==0&&c?`<img src="${s(c)}" alt="Signature" style="max-height:42px;margin:4px auto">`:'<div style="height:36px"></div>'}
              <div>
                <div class="sig-line"></div>
                <div>Authorised Signatory</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      ${J?`<div class="footer-note">${s(J)}</div>`:""}
      <div class="made-pill">Document Made From &nbsp;<strong>Nest Books</strong></div>
    </body></html>`}const E=B?"#f8fafc":"#dbeafe",F=_||I?"#cbd5e1":"#1e293b",k=`
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; font-size: 11px; line-height: 1.35; }
    .sheet { border: ${_||I?"none":`1.5px solid ${F}`}; width: 100%; min-height: 1020px; display: flex; flex-direction: column; background: #fff; }
    .top-banner { display: flex; align-items: center; padding: 10px 12px; border-bottom: ${_?"2px solid #1e3a8a":`1.5px solid ${F}`}; gap: 12px; }
    .logo-wrap { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { flex: 1; text-align: ${_||x?"left":"center"}; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
    .title-strip { display: flex; align-items: stretch; border-bottom: 1.5px solid ${F}; background: ${E}; }
    .title-main { flex: 1; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; padding: 5px 8px; }
    .copy-box { width: 170px; border-left: 1px solid ${F}; background: ${B?"#fff":"#eff6ff"}; font-size: 9.5px; }
    .copy-row { display: flex; align-items: center; border-bottom: 1px solid #94a3b8; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 22px; text-align: center; font-weight: 700; border-right: 1px solid #94a3b8; padding: 2px 0; }
    .copy-lbl { padding: 2px 6px; }
    .grid-2 { display: table; width: 100%; border-collapse: collapse; border-bottom: 1.5px solid ${F}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 6px 8px; }
    .col-2 + .col-2 { border-left: 1.5px solid ${F}; }
    .kv-row { display: flex; margin-bottom: 2px; }
    .kv-k { width: 112px; color: #1e293b; }
    .kv-v { flex: 1; font-weight: 600; }
    .subhead { background: ${E}; font-weight: 800; text-align: ${_?"left":"center"}; padding: 4px 6px; border-bottom: 1px solid ${F}; font-size: 11px; }
    table.items { width: 100%; border-collapse: collapse; }
    table.items th { background: ${B?"#fff":"#dbeafe"}; border: ${_?"none":`1px solid ${F}`}; border-bottom: 1.5px solid ${_?"#1e3a8a":F}; padding: 4px 5px; font-size: 10px; text-align: center; }
    table.items td { border-left: ${_?"none":`1px solid ${F}`}; border-right: ${_?"none":`1px solid ${F}`}; ${_?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 5px; vertical-align: top; }
    ${x||!B&&!_?"table.items td:nth-child(7), table.items th:nth-child(7) { background: #dbeafe; }":""}
    table.items tr.blank-row td { height: 22px; }
    table.items tfoot td { border-top: 1.5px solid ${F}; border-bottom: 1.5px solid ${F}; background: ${B||_?"#f8fafc":"#dbeafe"}; font-weight: 800; padding: 5px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 10px; }
    .bottom-grid { display: table; width: 100%; border-collapse: collapse; margin-top: auto; border-top: 1.5px solid ${F}; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${_?"none":`1.5px solid ${F}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .b-block { padding: 6px 8px; border-bottom: 1px solid ${F}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; padding: 3px 8px; border-bottom: 1px solid #cbd5e1; }
    .tot-line.hi { background: ${B?"#f8fafc":"#dbeafe"}; font-weight: 800; font-size: 12px; border-top: 1px solid ${F}; border-bottom: 1.5px solid ${F}; }
    .sign-box { padding: 8px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-cell { display: table-cell; border: 1px solid ${F}; padding: 3px 6px; font-size: 10px; }
  `;let q=`
    <div class="top-banner">
      ${u?`<div class="logo-wrap"><img src="${s(u)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${s(e.name||"Nest Books Business")}</div>
        <div><strong>${s(e.address||"")}</strong></div>
        <div><strong>${s(e.phone||"")}</strong></div>
        ${e.email?`<div><strong>${s(e.email)}</strong></div>`:""}
        ${e.gstin?`<div><strong>GSTIN : ${s(e.gstin)}</strong></div>`:""}
      </div>
      ${_?`<div style="text-align:right"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${s(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;return B?q=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.5px solid #1e293b;letter-spacing:0.5px">${s(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div class="biz-name">${s(e.name||"Nest Books Business")}</div>
          <div>${s(e.address||"")}</div>
          <div>${s(e.phone||"")}${e.email?` · ${s(e.email)}`:""}</div>
          ${e.gstin?`<div><strong>GSTIN: ${s(e.gstin)}</strong> &nbsp; State Code: ${s(h)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${s(t.customer_name||"-")}</div>
            <div>${s(t.billing_address||t.customer_address||"-")}</div>
            <div>GSTIN: ${s(t.customer_gstin||"-")} · State: ${s(f||"-")} (${s(N)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${s(t.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${U(t.invoice_date||t.quotation_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br>${U(t.valid_until||t.due_date||t.invoice_date)}</div><div class="meta-cell"><strong>Place of Supply</strong><br>${s(f||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${s(g.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${s(g.vehicle_no||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${s(g.reverse_charge||"No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br>${U(g.supply_date||t.invoice_date||t.quotation_date)}</div></div>
          </div>
        </div>
      </div>`:x&&(q=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.5px solid #1e293b;background:#eff6ff">${s(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2" style="display:flex;gap:10px;align-items:center">
          ${u?`<div class="logo-wrap"><img src="${s(u)}" alt="Logo"></div>`:""}
          <div>
            <div class="biz-name">${s(e.name||"Nest Books Business")}</div>
            <div>${s(e.address||"")}</div>
            <div>${s(e.phone||"")} ${e.email?`· ${s(e.email)}`:""}</div>
            ${e.gstin?`<div><strong>GSTIN: ${s(e.gstin)}</strong> (Code: ${s(h)})</div>`:""}
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice Number"}</strong><br>${s(t.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${U(t.invoice_date||t.quotation_date)}</div><div class="meta-cell"><strong>Due / Valid</strong><br>${U(t.valid_until||t.due_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Place of Supply</strong><br>${s(f||"-")}</div><div class="meta-cell"><strong>Supply Date</strong><br>${U(g.supply_date||t.invoice_date)}</div><div class="meta-cell"><strong>Rev. Charge</strong><br>${s(g.reverse_charge||"No")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${s(g.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${s(g.vehicle_no||"-")}</div><div class="meta-cell"><strong>State Code</strong><br>${s(h)}</div></div>
          </div>
        </div>
      </div>
      <div style="padding:5px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
        <strong>Dispatch From (Consignor):</strong> ${s(e.name||"-")} · ${s(e.address||"-")} · State: ${s(m||"-")} (Code: ${s(h)})
      </div>`),`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${s(n)} - ${s(t.number||"")}</title>
<style>${k}</style>
</head>
<body>
  <div class="sheet" style="position:relative">
    ${i.show_watermark&&i.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${s(i.watermark)}</div>`:""}
    ${i.show_business_slogan&&i.business_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:3px 6px;border-bottom:1px solid #e2e8f0">▲ ${s(i.business_slogan)}</div>`:""}
    ${i.show_header?q:""}

    ${!B&&!_&&!x?`
    <div class="title-strip">
      <div class="title-main">${s(n.toUpperCase())}</div>
      ${i.show_copy_box?`
      <div class="copy-box">
        <div class="copy-row"><div class="copy-chk">✓</div><div class="copy-lbl">Original for Recipient</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Duplicate for Transporter</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Triplicate for Supplier</div></div>
      </div>`:""}
    </div>

    <div class="grid-2">
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">Reverse Charge</span><span class="kv-v">: ${s(g.reverse_charge||"No")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation No.":"Invoice No."}</span><span class="kv-v">: ${s(t.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${U(t.invoice_date||t.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${s(m||"-")} &nbsp; State Code : ${s(h)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${n==="Quotation"?U(t.valid_until):s(g.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${s(g.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${U(g.supply_date||t.invoice_date||t.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${s(f||"-")}</span></div>
      </div>
    </div>
    <div style="padding:4px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
      <strong>Dispatch From (Consignor):</strong> ${s(e.name||"-")} · ${s(e.address||"-")} · State: ${s(m||"-")} (Code: ${s(h)})
    </div>
    `:""}

    ${_?`
    <div style="display:table;width:100%;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 8px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div><strong>${s(t.customer_name||"-")}</strong></div>
        <div>${s(t.billing_address||t.customer_address||"-")}</div>
        <div>GSTIN: ${s(t.customer_gstin||"-")}</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div><strong>${s(t.customer_name||"-")}</strong></div>
        <div>${s(t.shipping_address||t.billing_address||t.customer_address||"-")}</div>
        <div>State: ${s(f||"-")} (${s(N)})</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div class="kv-row"><span class="kv-k" style="width:85px">Number</span><span class="kv-v">: ${s(t.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Date</span><span class="kv-v">: ${U(t.invoice_date||t.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Supply</span><span class="kv-v">: ${s(f||"-")}</span></div>
      </div>
    </div>
    `:B?"":`
    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${s(t.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${s(t.billing_address||t.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${s(t.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${s(t.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${s(f||"-")} &nbsp; State Code : ${s(N)}</span></div>
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${s(t.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${s(t.shipping_address||t.billing_address||t.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${s(t.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${s(t.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${s(f||"-")} &nbsp; State Code : ${s(N)}</span></div>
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
          ${y?'<th colspan="2">IGST</th>':'<th colspan="2">CGST</th><th colspan="2">SGST</th>'}
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          ${y?"<th>Rate</th><th>Amount</th>":"<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>"}
        </tr>
      </thead>
      <tbody>${S}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${Ne(p)}</td>
          <td colspan="2"></td>
          <td class="r">${D(t.taxable_total)}</td>
          ${y?`
            <td></td><td class="r">${D(t.igst_total)}</td>
          `:`
            <td></td><td class="r">${D(t.cgst_total)}</td>
            <td></td><td class="r">${D(t.sgst_total)}</td>
          `}
          <td class="r">${D(t.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    ${B?`
    <table class="items" style="margin-top:4px;border-top:1.5px solid #1e293b">
      <thead>
        <tr>
          <th>HSN/SAC</th><th>QTY</th><th>Taxable Value</th><th>CGST + SGST / IGST</th><th>Total Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c">${s(((j=o[0])==null?void 0:j.hsn_sac)||"-")}</td>
          <td class="r">${Ne(p)}</td>
          <td class="r">${D(t.taxable_total)}</td>
          <td class="r">${y?`IGST ${D(t.igst_total)}`:`CGST ${D(t.cgst_total)} + SGST ${D(t.sgst_total)}`}</td>
          <td class="r"><strong>${D(d)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11.5px;font-weight:600">${s(ka(t.grand_total))}</div>
        </div>
        ${i.show_bank_upi?`
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank &amp; Payment Details</div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Account Holder Name</span><span class="kv-v">: ${s(v.holder)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Account Number</span><span class="kv-v">: ${s(v.acc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank IFSC Code</span><span class="kv-v">: ${s(v.ifsc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Name</span><span class="kv-v">: ${s(v.bank)}</span></div>
          ${e.upi_id?`<div class="kv-row"><span class="kv-k" style="width:130px">UPI ID</span><span class="kv-v">: ${s(e.upi_id)}</span></div>`:""}
        </div>`:""}
        ${i.show_terms?`
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:3px">Terms And Conditions</div>
          ${P}
          ${t.notes?`<div style="margin-top:4px"><strong>Note:</strong> ${s(t.notes)}</div>`:""}
        </div>`:""}
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${D(t.taxable_total)}</span></div>
        ${y?`
          <div class="tot-line"><span>Add : IGST</span><span>${D(t.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${D(t.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${D(t.sgst_total)}</span></div>
        `}
        ${Number(t.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${D(t.cash_discount)}</span></div>`:""}
        ${Number(t.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${D(t.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${D(d)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${D(t.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${D(t.grand_total)}</span></div>
        ${i.show_signature?`
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${s(e.name||"Nest Books")}</strong></div>
          <div>${c?`<img src="${s(c)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px">Authorised Signatory${i.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
        </div>`:""}
      </div>
    </div>
    ${i.show_bottom_slogan&&i.bottom_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:4px;border-top:1px solid #cbd5e1">${s(i.bottom_slogan)} · Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}const Ee=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function Lt(t,e,n="all"){const a=`invoices:${n}`,i=e.getScreenState?e.getScreenState(a,{activeChip:"All",dateRange:"all",searchQ:""}):{};let l=i.activeChip||"All",r=i.dateRange||"all",u=i.searchQ||"",c=25;const o=()=>{var g;return(g=e.setScreenState)==null?void 0:g.call(e,a,{activeChip:l,dateRange:r,searchQ:u})};async function y(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${X(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>e.back();try{const v=await A(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");d(v)}catch(g){C(g.message)}}function p(g){const v=String(g||"").toLowerCase();return v==="paid"?"ref-badge-status paid":v==="partial"?"ref-badge-status partial":v==="draft"||v==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function d(g){const v=g.filter(h=>{if(l==="E-Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("e-invoice")&&!h.irn||l==="Export Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(l)&&String(h.status)!==l||!we(h.invoice_date,r))return!1;if(u.trim()){const N=u.toLowerCase();return String(h.number||"").toLowerCase().includes(N)||String(h.customer_name||"").toLowerCase().includes(N)}return!0}),m=v.slice(0,c);if(n==="retail"&&!g.length){t.innerHTML=`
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
            <input id="invSearchInput" value="${s(u)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invFilterSlidersBtn" aria-label="Filters">🎛</button>
        </div>

        <div class="ref-chip-row">
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(h=>`<button type="button" class="ref-chip ${l===h?"active":""}" data-ichip="${h}">${h}</button>`).join("")}
        </div>

        ${m.length?m.map(h=>{const N=Math.max(0,Number(h.grand_total)-Number(h.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${h.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${s(h.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(h.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${s(h.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${U(h.invoice_date)}</div>
              </div>
              <span class="${p(h.status)}">${s(h.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${h.id}" data-cid="${h.customer_id}" data-bal="${N}">
                <span>🧾</span>
                <span>${N<=0&&h.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${h.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${v.length>m.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${v.length-m.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>e.back(),document.getElementById("invListCreateBtn").onclick=()=>e.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=h=>{u=h.target.value,o(),d(g)},document.querySelectorAll("[data-ichip]").forEach(h=>{h.onclick=()=>{l=h.dataset.ichip,o(),d(g)}});const f=document.getElementById("loadMoreInvBtn");f&&(f.onclick=()=>{c+=25,d(g)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{L({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Ee.map(h=>`<button type="button" class="filter-chip ${r===h.id?"active":""}" data-fdr="${h.id}">${h.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(h=>`<button type="button" class="filter-chip ${l===h?"active":""}" data-fst="${h}">${h}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(h=>{h.onclick=()=>{r=h.dataset.fdr,o(),z(),d(g)}}),document.querySelectorAll("[data-fst]").forEach(h=>{h.onclick=()=>{l=h.dataset.fst,o(),z(),d(g)}})}})},document.querySelectorAll(".ref-inv-card").forEach(h=>{h.onclick=N=>{N.target.closest(".inv-card-pay")||N.target.closest(".inv-card-more")||et(Number(h.dataset.id),e,{onDone:y})}}),document.querySelectorAll(".inv-card-pay").forEach(h=>{h.onclick=N=>{N.stopPropagation();const T=Number(h.dataset.bal||0);if(T<=0){et(Number(h.dataset.id),e,{onDone:y});return}xe("customer",{party_id:Number(h.dataset.cid),document_id:Number(h.dataset.id),amount:T},y,e)}}),document.querySelectorAll(".inv-card-more").forEach(h=>{h.onclick=N=>{N.stopPropagation(),ln(Number(h.dataset.id),y,e)}})}y()}async function et(t,e,{onDone:n}={}){var v;const a=document.getElementById("nbDraftOverlay");a&&a.remove();const i=await A(`/api/invoices/${t}`),l=((v=e.boot)==null?void 0:v.business)||{},r=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",u=se(i,l,r);Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0));const c=document.createElement("div");c.id="nbDraftOverlay",c.className="ref-overlay-page",c.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${s(i.number)} (${s(i.status||"Draft")})</h1>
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
    </div>`,document.body.appendChild(c);const o=document.getElementById("draftPdfFrame");o.srcdoc=u;const y=()=>{c.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=y,document.getElementById("draftDoneBtn").onclick=y,document.getElementById("draftEditTopBtn").onclick=()=>{c.remove(),e.navigate("invoice-create",{editId:i.id})},document.getElementById("draftPrintBtn").onclick=()=>ce(u,i.number);const p=i.invoice_type==="Retail"?"retail_invoice":i.invoice_type==="Proforma"?"proforma_invoice":"invoice",d=ge(p,i.number,i.customer_name||l.name),g=he(i.customer_name||l.name,l.name);document.getElementById("draftSharePdfBtn").onclick=()=>re({html:u,filename:d,title:`${r} ${i.number}`,text:g,phone:i.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>re({html:u,filename:d,title:`${r} ${i.number}`,text:g,phone:i.customer_phone||"",preferWhatsApp:!0})}async function ln(t,e,n){var c;const a=await A(`/api/invoices/${t}`),i=((c=n.boot)==null?void 0:c.business)||{},l=Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0)),r=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",u=a.payments||[];L({title:`${a.number} (${a.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${s(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${U(a.invoice_date)} · Due: ${U(a.due_date)} · ${s(a.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${D(a.grand_total)}</strong> · Paid: <strong>${D(a.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${D(l)}</strong></div>
      </div>

      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.slice(0,5).map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${s(o.product_name||o.description||"Item")} × ${o.quantity} ${s(o.unit||"")}</span>
              <strong>${D(o.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${u.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${u.length})</div>
          ${u.map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${U(o.payment_date)} · ${s(o.payment_mode||o.mode||"UPI")}</span>
              <strong style="color:#15803d">${D(o.amount)}</strong>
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
      ${a.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const o=se(a,i,r),y=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",p=ge(y,a.number,a.customer_name||i.name),d=he(a.customer_name||i.name,i.name);document.getElementById("actInvPrint").onclick=()=>ce(o,a.number),document.getElementById("actInvShareFile").onclick=()=>re({html:o,filename:p,title:`${r} ${a.number}`,text:d,phone:a.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{z(),n.navigate("invoice-create",{editId:a.id})},document.getElementById("actInvWa").onclick=()=>re({html:o,filename:p,title:`${r} ${a.number}`,text:d,phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{Zt({to:a.customer_email||"",subject:`${r} ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find ${r} ${a.number} (${U(a.invoice_date)}).
Grand Total: ${D(a.grand_total)}
Balance Due: ${D(l)}

Regards,
${i.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{z(),xe("customer",{party_id:a.customer_id,document_id:a.id,amount:l||a.grand_total},e,n)},document.getElementById("actInvDup").onclick=async()=>{const v=await A(`/api/invoices/${a.id}/duplicate`,{method:"POST",body:"{}"});z(),C(`Duplicated as ${v.number}`),e()};const g=document.getElementById("actInvCancel");g&&(g.onclick=async()=>{await ke({title:"Cancel Invoice",message:`Mark ${a.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await A(`/api/invoices/${a.id}/cancel`,{method:"POST",body:"{}"}),z(),C("Invoice cancelled"),e())}),document.getElementById("actInvDel").onclick=async()=>{await ke({title:"Delete Invoice",message:`Move ${a.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/invoices/${a.id}`,{method:"DELETE"}),z(),C("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),e())}}})}async function Ea(t,e){const n=e.getScreenState?e.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let a=n.qSearch||"",i=n.qStatus||"All",l=n.dateRange||"all",r=!!n.showFilters;const u=()=>{var p;return(p=e.setScreenState)==null?void 0:p.call(e,"quotations",{qSearch:a,qStatus:i,dateRange:l,showFilters:r})};async function c(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const p=await A("/api/quotations");y(p)}function o(p,d){const g=String(p||"Pending");return d==="All"?!0:d==="Pending"?g==="Pending"||g==="Draft"||g==="Sent":d==="Accepted"?g==="Accepted"||g==="Converted":d==="Cancelled"?g==="Cancelled"||g==="Rejected":g===d}function y(p){const d=p.filter(f=>!(!o(f.status,i)||!we(f.quotation_date,l)||a&&!String((f.number||"")+(f.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),g=!p.length&&!a&&i==="All"&&l==="all";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${s(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${r?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ee.map(f=>`<button type="button" class="filter-chip ${l===f.id?"active":""}" data-qdr="${f.id}">${f.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(f=>`<button type="button" class="ref-chip ${i===f?"active":""}" data-qst="${f}">${f}</button>`).join("")}
        </div>

        ${g?`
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
        `:d.length?d.map(f=>`
          <div class="ref-inv-card q-card" data-id="${f.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(f.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${s(f.number)} · ${U(f.quotation_date)}${f.valid_until?` · Valid till ${U(f.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${D(f.grand_total)}</div>
                <span class="${fe(f.status)}" style="margin-top:4px;display:inline-block">${s(f.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const v=()=>e.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=v;const m=document.getElementById("qEmptyCreateBtn");m&&(m.onclick=v),document.getElementById("qToggleFilterBtn").onclick=()=>{r=!r,u(),y(p)},document.getElementById("qSearchInp").oninput=f=>{a=f.target.value,u(),y(p)},document.querySelectorAll("[data-qdr]").forEach(f=>{f.onclick=()=>{l=f.dataset.qdr,u(),y(p)}}),document.querySelectorAll("[data-qst]").forEach(f=>{f.onclick=()=>{i=f.dataset.qst,u(),y(p)}}),document.querySelectorAll(".q-card").forEach(f=>{f.onclick=()=>Pa(Number(f.dataset.id),c,e)})}c()}async function Ia(t,e,n={}){var d;const{onDone:a}=n,i=await A(`/api/quotations/${t}`),l=((d=e.boot)==null?void 0:d.business)||{},r=se(i,l,"Quotation"),u=document.createElement("div");u.className="ref-overlay-page",u.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${s(i.number)}</h2>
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
    </div>`,document.body.appendChild(u);const c=document.getElementById("qDraftPdfFrame");c.srcdoc=r;const o=()=>{u.remove(),a&&a()};document.getElementById("qDraftCloseBtn").onclick=o,document.getElementById("qDraftDoneBtn").onclick=o,document.getElementById("qDraftEditTopBtn").onclick=()=>{u.remove(),e.navigate("quotation-create",{editId:i.id})},document.getElementById("qDraftPrintBtn").onclick=()=>ce(r,i.number);const y=ge("quotation",i.number,i.customer_name||l.name),p=he(i.customer_name||l.name,l.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>re({html:r,filename:y,title:`Quotation ${i.number}`,text:p,phone:i.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>re({html:r,filename:y,title:`Quotation ${i.number}`,text:p,phone:i.customer_phone||"",preferWhatsApp:!0})}async function Pa(t,e,n){var l;const a=await A(`/api/quotations/${t}`),i=((l=n.boot)==null?void 0:l.business)||{};L({title:`Quotation ${a.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${s(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${U(a.quotation_date)} · Valid: ${U(a.valid_until)} · Total: <strong>${D(a.grand_total)}</strong></div>
      </div>
      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.map(r=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${s(r.product_name||"Item")} × ${r.quantity}</span><strong>${D(r.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>ce(se(a,i,"Quotation"),a.number);const r=document.getElementById("qConvertBtn");a.converted_invoice_id&&(r.disabled=!0),r.onclick=async()=>{const u=await A(`/api/quotations/${a.id}/convert`,{method:"POST",body:"{}"});z(),C(`Converted to Invoice ${u.number}`),await n.reloadBoot(),e()},document.getElementById("qWaBtn").onclick=()=>re({html:se(a,i,"Quotation"),filename:ge("quotation",a.number,a.customer_name||i.name),title:`Quotation ${a.number}`,text:he(a.customer_name||i.name,i.name),phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{Zt({subject:`Quotation ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find Quotation ${a.number} for ${D(a.grand_total)}.

Regards,
${i.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{z(),n.navigate("quotation-create",{editId:a.id})},document.getElementById("qDelBtn").onclick=async()=>{await ke({title:"Delete Quotation",message:`Archive ${a.number}?`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/quotations/${a.id}`,{method:"DELETE"}),z(),C("Quotation moved to Restore Deleted Docs"),e())}}})}async function Na(t,e){const n=e.getScreenState?e.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let a=n.q||"",i=n.dateRange||"all",l=!!n.showFilters;const r=()=>{var o;return(o=e.setScreenState)==null?void 0:o.call(e,"proforma",{q:a,dateRange:i,showFilters:l})};async function u(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const o=await A("/api/invoices?type=Proforma");c(o)}function c(o){const y=o.filter(v=>!(!we(v.invoice_date,i)||a&&!String((v.number||"")+(v.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),p=!o.length&&!a&&i==="all";t.innerHTML=`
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
            <input id="pfSearchInp" value="${s(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="pfFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${l?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ee.map(v=>`<button type="button" class="filter-chip ${i===v.id?"active":""}" data-pfdr="${v.id}">${v.label}</button>`).join("")}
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
        `:y.length?y.map(v=>`
          <div class="ref-inv-card pf-card" data-id="${v.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(v.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${s(v.number)} · ${U(v.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${D(v.grand_total)}</div>
                <span class="${fe(v.status)}" style="margin-top:4px;display:inline-block">${s(v.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const d=()=>e.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=d;const g=document.getElementById("pfEmptyCreateBtn");g&&(g.onclick=d),document.getElementById("pfFilterBtn").onclick=()=>{l=!l,r(),c(o)},document.getElementById("pfSearchInp").oninput=v=>{a=v.target.value,r(),c(o)},document.querySelectorAll("[data-pfdr]").forEach(v=>{v.onclick=()=>{i=v.dataset.pfdr,r(),c(o)}}),document.querySelectorAll(".pf-card").forEach(v=>{v.onclick=()=>ln(Number(v.dataset.id),u,e)})}u()}const tt={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"},"job-work":{moduleKey:"job-work",title:"Job Work",searchPlaceholder:"Search Job Work",subTabs:["Job Work","Job Work Return"],subMatch:{"Job Work":"Job Work","Job Work Return":"Job Work Return"},emptyHeading:"No Job Work created yet",emptyStyle:"challan",ctaLabel:"Create Job Work",invoiceType:"JobWork",defaultSubType:"Job Work",pdfPrefix:"job_work",defaultDocPrefix:"JW"}};async function Ca(t,e,n){const a=e.getScreenState?e.getScreenState(n.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let i=a.q||"",l=a.subType||"All",r=a.dateRange||"all",u=!!a.showFilters;const c=()=>{var p;return(p=e.setScreenState)==null?void 0:p.call(e,n.moduleKey,{q:i,subType:l,dateRange:r,showFilters:u})};async function o(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${s(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const p=await A(`/api/module-records?module=${encodeURIComponent(n.moduleKey)}`);y(p)}function y(p){const d=p.filter(f=>{const N=(typeof f.data=="string"?(()=>{try{return JSON.parse(f.data)}catch{return{}}})():f.data||{}).sub_type||n.defaultSubType;return!(l!=="All"&&n.subMatch[l]&&N!==n.subMatch[l]||!we(f.record_date,r)||i&&!String((f.doc_number||"")+(f.party_name||"")+(f.title||"")).toLowerCase().includes(i.toLowerCase()))}),g=!p.length&&!i&&l==="All"&&r==="all";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${s(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="dnSearchInp" value="${s(i)}" placeholder="${s(n.searchPlaceholder)}">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="dnFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${u?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ee.map(f=>`<button type="button" class="filter-chip ${r===f.id?"active":""}" data-dndr="${f.id}">${f.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${n.subTabs.map(f=>`<button type="button" class="ref-chip ${l===f?"active":""}" data-dnst="${f}">${f}</button>`).join("")}
        </div>

        ${g?n.emptyStyle==="challan"?`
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
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${s(n.emptyHeading)}</div>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${s(n.ctaLabel)}</span>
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
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px">${s(n.emptyHeading)}</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${s(n.ctaLabel)}</span>
            </button>
          </div>
        `:d.length?d.map(f=>`
          <div class="ref-inv-card dn-card" data-id="${f.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(f.party_name||f.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${s(f.doc_number||`${n.defaultDocPrefix}-${f.id}`)} · ${U(f.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${D(f.amount)}</div>
                <span class="${fe(f.status)}" style="margin-top:4px;display:inline-block">${s(f.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${s(n.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const v=()=>e.navigate("invoice-create",{invoiceType:n.invoiceType});document.getElementById("dnCreateTopBtn").onclick=v;const m=document.getElementById("dnEmptyCreateBtn");m&&(m.onclick=v),document.getElementById("dnFilterBtn").onclick=()=>{u=!u,c(),y(p)},document.getElementById("dnSearchInp").oninput=f=>{i=f.target.value,c(),y(p)},document.querySelectorAll("[data-dndr]").forEach(f=>{f.onclick=()=>{r=f.dataset.dndr,c(),y(p)}}),document.querySelectorAll("[data-dnst]").forEach(f=>{f.onclick=()=>{l=f.dataset.dnst,c(),y(p)}}),document.querySelectorAll(".dn-card").forEach(f=>{f.onclick=()=>{const h=p.find(N=>String(N.id)===f.dataset.id);h&&$t(h,e,{moduleKey:n.moduleKey,onDone:o})}})}o()}function $t(t,e,n={}){var f;const{onDone:a}=n,i=n.moduleKey||t.module_key||"debit-notes",l=tt[i]||tt["debit-notes"],r=((f=e.boot)==null?void 0:f.business)||{},u=typeof t.data=="string"?(()=>{try{return JSON.parse(t.data)}catch{return{}}})():t.data||{},c=u.sub_type||l.defaultSubType,o=Array.isArray(u.items)&&u.items.length?u.items:[{product_name:t.title||c,quantity:1,unit:"NOS",rate:t.amount,total:t.amount}],y={number:t.doc_number||`${l.defaultDocPrefix}-${t.id}`,invoice_date:t.record_date,customer_name:t.party_name||"Party",billing_address:u.billing_address||"",customer_gstin:u.customer_gstin||"",customer_phone:u.customer_phone||"",taxable_total:u.taxable_total??t.amount,cgst_total:u.cgst_total||0,sgst_total:u.sgst_total||0,igst_total:u.igst_total||0,grand_total:t.amount,notes:t.notes||"",terms_conditions:u.terms_conditions||"",items:o},p=se(y,r,c),d=document.createElement("div");d.className="ref-overlay-page",d.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="dnDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">${s(c)} ${s(y.number)}</h2>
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
    </div>`,document.body.appendChild(d),d.querySelector("#dnDraftFrame").srcdoc=p;const g=()=>{d.remove(),a&&a()};d.querySelector("#dnDraftCloseBtn").onclick=g,d.querySelector("#dnDraftDoneBtn").onclick=g,d.querySelector("#dnDraftEditBtn").onclick=()=>{d.remove(),e.navigate("invoice-create",{invoiceType:l.invoiceType,editModuleId:t.id})},d.querySelector("#dnDraftPrintBtn").onclick=()=>ce(p,y.number);const v=ge(l.pdfPrefix,y.number,y.customer_name||r.name),m=he(y.customer_name||r.name,r.name);d.querySelector("#dnDraftShareBtn").onclick=()=>re({html:p,filename:v,title:`${c} ${y.number}`,text:m,phone:y.customer_phone||""}),d.querySelector("#dnDraftWaBtn").onclick=()=>re({html:p,filename:v,title:`${c} ${y.number}`,text:m,phone:y.customer_phone||"",preferWhatsApp:!0})}function Aa(t,e){let n="sort",a={...t};const i=document.createElement("div");i.className="ref-overlay-page";const l=[["sort","Sort by"],["date","Date"],["ret","Job Work Return Status"],["eway","E-Waybill Status"],["amt","Job Work Amount"]];function r(){let u="";const c=(p,d,g)=>`
      <button type="button" class="jwf-opt" data-v="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${g===p?"#f5c518":"transparent"};background:${g===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${g===p?"600":"400"};color:#111827">
        <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${g===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${g===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
        <span>${d}</span>
      </button>`;n==="sort"?u=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([p,d])=>c(p,d,a.sortBy)).join(""):n==="date"?u=Ee.map(p=>c(p.id,p.label,a.dateRange)).join(""):n==="ret"?u=["All","Pending","Returned"].map(p=>c(p,p,a.retStatus)).join(""):n==="eway"?u=["All","Generated","Not Generated"].map(p=>c(p,p,a.ewayStatus)).join(""):u=`
        <div class="field"><label>Min Amount (₹)</label><input class="input" type="number" id="jwfMin" value="${s(a.minAmt)}"></div>
        <div class="field"><label>Max Amount (₹)</label><input class="input" type="number" id="jwfMax" value="${s(a.maxAmt)}"></div>`,i.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="jwfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:136px;border-right:1px solid #e5e7eb;background:#fff">
          ${l.map(([p,d])=>`
            <button type="button" class="jwf-cat" data-cat="${p}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;line-height:1.35;font-weight:${n===p?"700":"400"};background:${n===p?"#fefce8":"#fff"};color:${n===p?"#111827":"#4b5563"}">${d}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${u}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="jwfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="jwfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,i.querySelector("#jwfCloseBtn").onclick=()=>i.remove(),i.querySelectorAll(".jwf-cat").forEach(p=>{p.onclick=()=>{n=p.dataset.cat,r()}}),i.querySelectorAll(".jwf-opt").forEach(p=>{p.onclick=()=>{const d=p.dataset.v;n==="sort"?a.sortBy=d:n==="date"?a.dateRange=d:n==="ret"?a.retStatus=d:n==="eway"&&(a.ewayStatus=d),r()}});const o=i.querySelector("#jwfMin");o&&(o.oninput=p=>{a.minAmt=p.target.value});const y=i.querySelector("#jwfMax");y&&(y.oninput=p=>{a.maxAmt=p.target.value}),i.querySelector("#jwfClearBtn").onclick=()=>{a={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""},i.remove(),e(a)},i.querySelector("#jwfApplyBtn").onclick=()=>{i.remove(),e(a)}}document.body.appendChild(i),r()}async function Ta(t,e){let n="Job Work",a="",i={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""};async function l(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const u=await A("/api/module-records?module=job-work").catch(()=>[]);r(Array.isArray(u)?u:[])}function r(u){let c=u.filter(v=>!(((typeof v.data=="string"?(()=>{try{return JSON.parse(v.data)}catch{return{}}})():v.data||{}).sub_type||"Job Work")!==n||!we(v.record_date,i.dateRange)||i.minAmt!==""&&Number(v.amount||0)<Number(i.minAmt)||i.maxAmt!==""&&Number(v.amount||0)>Number(i.maxAmt)||a&&!String((v.doc_number||"")+(v.party_name||"")+(v.title||"")).toLowerCase().includes(a.toLowerCase())));c=[...c].sort((v,m)=>i.sortBy==="oldest"?Number(v.id)-Number(m.id):i.sortBy==="high"?Number(m.amount||0)-Number(v.amount||0):i.sortBy==="low"?Number(v.amount||0)-Number(m.amount||0):Number(m.id)-Number(v.id));const o=!c.length&&!a&&i.dateRange==="all",y=n==="Job Work Return"?"No Job Work Return created yet":"No Job Work created yet",p=n==="Job Work Return"?"Create Job Work Return":"Create Job Work";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div>
      </div>
      <div class="page-body" style="padding-bottom:92px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="jwSearchInp" value="${s(a)}" placeholder="Search Job Work">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="jwFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0 14px">
          ${["Job Work","Job Work Return"].map(v=>`
            <button type="button" class="jw-tab-btn" data-jtab="${v}" style="padding:11px 8px;border-radius:999px;font-size:14.5px;font-weight:500;background:${n===v?"#31398c":"#e2e8f0"};color:${n===v?"#fff":"#111827"}">${v}</button>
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
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${y}</div>
            <button type="button" class="btn btn-primary" id="jwEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${p}</span>
            </button>
          </div>
        `:c.length?c.map(v=>`
          <div class="ref-inv-card jw-card" data-id="${v.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(v.party_name||v.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${s(v.doc_number||`JW-${v.id}`)} · ${U(v.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${D(v.amount)}</div>
                <span class="${fe(v.status)}" style="margin-top:4px;display:inline-block">${s(v.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${s(n)} match current filter.</div>`}
      </div>

      <button type="button" id="jwBottomFabBtn" style="position:fixed;left:50%;transform:translateX(-50%);bottom:18px;background:#f5d04c;color:#111827;padding:13px 26px;border-radius:999px;font-size:15px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,0.22);display:inline-flex;align-items:center;gap:8px;white-space:nowrap;z-index:20">
        <span style="font-size:18px">+</span><span>${p}</span>
      </button>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const d=()=>e.navigate("invoice-create",{invoiceType:"JobWork",subType:n}),g=document.getElementById("jwEmptyCreateBtn");g&&(g.onclick=d),document.getElementById("jwBottomFabBtn").onclick=d,document.getElementById("jwSearchInp").oninput=v=>{a=v.target.value,r(u)},document.getElementById("jwFilterBtn").onclick=()=>{Aa(i,v=>{i=v,r(u)})},t.querySelectorAll(".jw-tab-btn").forEach(v=>{v.onclick=()=>{n=v.dataset.jtab,r(u)}}),t.querySelectorAll(".jw-card").forEach(v=>{v.onclick=()=>{const m=u.find(f=>String(f.id)===v.dataset.id);m&&$t(m,e,{moduleKey:"job-work",onDone:l})}})}l()}async function Da(t,e,{moduleKey:n,title:a}){if(n==="proforma")return Na(t,e);if(n==="job-work")return Ta(t,e);if(tt[n])return Ca(t,e,tt[n]);let i="",l="all";async function r(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${s(a)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>e.back();const o=await A(`/api/module-records?module=${encodeURIComponent(n)}`);u(o)}function u(o){const y=o.filter(p=>!(!we(p.record_date,l)||i&&!String((p.title||"")+(p.party_name||"")+(p.doc_number||"")).toLowerCase().includes(i.toLowerCase())));t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${s(a)} (${y.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${s(i)}" placeholder="Search ${s(a)}...">
        <div class="filter-chips">
          ${Ee.map(p=>`<button type="button" class="filter-chip ${l===p.id?"active":""}" data-mdr="${p.id}">${p.label}</button>`).join("")}
        </div>
        ${y.length?y.map(p=>{var d;return`
          <div class="doc-card mod-rec-card" data-id="${p.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(p.title||p.doc_number||a)}</div><div class="text-xs muted">${s(p.party_name||((d=p.data)==null?void 0:d.party)||"-")} · ${U(p.record_date)}${p.doc_number?` · ${s(p.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${D(p.amount)}</div><span class="${fe(p.status)}">${s(p.status)}</span></div>
            </div>
            ${p.notes?`<div class="text-xs muted">${s(p.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${s(a)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>e.back(),document.getElementById("modSearchInp").oninput=p=>{i=p.target.value,u(o)},document.querySelectorAll("[data-mdr]").forEach(p=>{p.onclick=()=>{l=p.dataset.mdr,u(o)}}),document.getElementById("modAddBtn").onclick=()=>c(null),document.querySelectorAll(".mod-rec-card").forEach(p=>{p.onclick=()=>{const d=o.find(g=>String(g.id)===p.dataset.id);d&&c(d)}})}async function c(o){var m,f;const y=((m=e.boot)==null?void 0:m.business)||{},p=typeof(o==null?void 0:o.data)=="string"?(()=>{try{return JSON.parse(o.data)}catch{return{}}})():(o==null?void 0:o.data)||{};let d=[];try{d=await A("/api/invoices")}catch{}const g=((f=e.boot)==null?void 0:f.customers)||[],v=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${s(p.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${s(p.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${s(p.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${s(p.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${s(p.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${s(p.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${s(p.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${s(p.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${s(p.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${s(p.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${s(p.valid_until||_e(G(),15))}"></div>`:"";L({title:o?`Edit ${a}`:`New ${a}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${s((o==null?void 0:o.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${s((o==null?void 0:o.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${s((o==null?void 0:o.record_date)||G())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${s((o==null?void 0:o.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((o==null?void 0:o.amount)||0)}"></div>
          </div>
          ${v()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(h=>`<option ${((o==null?void 0:o.status)||"Active")===h?"selected":""}>${h}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${s((o==null?void 0:o.notes)||"")}</textarea></div>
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
        </form>`,onOpen:()=>{const h=document.getElementById("modCancelBtn");if(h&&(h.onclick=z),document.getElementById("modLinkCustBtn").onclick=()=>Ze({title:"Pick Customer",items:g,labelFn:P=>P.name,subFn:P=>P.gstin||P.phone||P.state||"",onSelect:P=>{document.getElementById("modPartyInp").value=P.name}}),document.getElementById("modLinkInvBtn").onclick=()=>Ze({title:"Link Existing Invoice",items:d,labelFn:P=>`${P.number} · ${P.customer_name||"Customer"}`,subFn:P=>`${U(P.invoice_date)} · ${D(P.grand_total)}`,onSelect:P=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${a} - ${P.number}`),document.getElementById("modPartyInp").value=P.customer_name||"",document.getElementById("modAmtInp").value=Number(P.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=P.number);const $=document.querySelector('#modRecForm input[name="linked_invoice"]');$&&($.value=P.number)}}),o){document.getElementById("modPrintBtn").onclick=()=>{const $={number:o.doc_number||`${n.toUpperCase()}-${o.id}`,invoice_date:o.record_date,customer_name:o.party_name||"Party",taxable_total:o.amount,grand_total:o.amount,notes:o.notes,items:[{product_name:o.title||a,quantity:1,unit:"NOS",rate:o.amount,total:o.amount}]};ce(se($,y,a),$.number)},document.getElementById("modWaBtn").onclick=()=>{Ye(`${a}: ${o.title||o.doc_number}
Party: ${o.party_name||"-"}
Date: ${U(o.record_date)}
Amount: ${D(o.amount)}
- ${y.name||"Nest Books"}`)};const P=document.getElementById("modConvertProformaBtn");P&&(P.onclick=async()=>{var _,x;const $=g.find(I=>(I.name||"").toLowerCase()===(o.party_name||"").toLowerCase())||g[0],S=(x=(_=e.boot)==null?void 0:_.products)==null?void 0:x[0];if(!$||!S)return C("Ensure at least 1 customer and 1 product exist");const B=await A("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:$.id,invoice_type:"Tax",invoice_date:G(),notes:`Converted from Proforma ${o.doc_number||o.title}`,items:[{product_id:S.id,quantity:1,rate:Number(o.amount||S.sale_price||0),gst_rate:Number(S.gst_rate??18)}]})});await A(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify({...o,status:"Completed"})}),z(),C(`Converted to Tax Invoice ${B.number}`),r()})}const N=document.getElementById("modRecForm");N.onsubmit=async P=>{P.preventDefault();const $=Object.fromEntries(new FormData(N).entries()),S=["title","doc_number","record_date","party_name","amount","status","notes"],B={};Object.entries($).forEach(([x,I])=>{S.includes(x)||(B[x]=I)});const _={module_key:n,title:$.title,doc_number:$.doc_number,record_date:$.record_date,party_name:$.party_name,amount:Number($.amount||0),status:$.status,notes:$.notes,data:B};o?await A(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify(_)}):await A("/api/module-records",{method:"POST",body:JSON.stringify(_)}),z(),C(`${a} saved`),r()};const T=document.getElementById("modDelBtn");T&&(T.onclick=async()=>{await A(`/api/module-records/${o.id}`,{method:"DELETE"}),z(),C("Moved to Restore Deleted Docs"),r()})}})}r()}async function Rt(t,e,n="customer",a="Payment Receipts"){const i=n==="customer",l=i?"Payment Receipt":"Payment Made",r=e.getScreenState?e.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let u=r.q||"",c=r.dateRange||"all",o=!!r.showFilters;const y=()=>{var g;return(g=e.setScreenState)==null?void 0:g.call(e,`pay:${n}`,{q:u,dateRange:c,showFilters:o})};async function p(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${s(l)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${X(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const g=await A(`/api/payments?party_type=${n}`);d(g)}function d(g){const v=g.filter(N=>!(!we(N.payment_date,c)||u&&!String((N.party_name||"")+(N.reference||"")+(N.payment_mode||N.mode||"")).toLowerCase().includes(u.toLowerCase()))),m=!g.length&&!u&&c==="all";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${s(l)}</h1></div>
        <button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="paySearchInp" value="${s(u)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="payFilterToggleBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${o?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ee.map(N=>`<button type="button" class="filter-chip ${c===N.id?"active":""}" data-pdr="${N.id}">${N.label}</button>`).join("")}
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
        `:v.length?v.map(N=>`
          <div class="ref-inv-card pay-row-card" data-id="${N.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(N.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${N.reference?`#${s(N.reference)} · `:""}${U(N.payment_date)} · ${s(N.payment_mode||N.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${i?"#16a34a":"#dc2626"}">${D(N.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const f=()=>e.navigate(i?"receipt-create":"payment-made-create");document.getElementById("pAddBtn").onclick=f;const h=document.getElementById("payEmptyCreateBtn");h&&(h.onclick=f),document.getElementById("payFilterToggleBtn").onclick=()=>{o=!o,y(),d(g)},document.getElementById("paySearchInp").oninput=N=>{u=N.target.value,y(),d(g)},document.querySelectorAll("[data-pdr]").forEach(N=>{N.onclick=()=>{c=N.dataset.pdr,y(),d(g)}}),document.querySelectorAll(".pay-row-card").forEach(N=>{N.onclick=()=>{var _;const T=v.find(x=>String(x.id)===N.dataset.id);if(!T)return;const P=T.payment_mode||T.mode||"Cash",$=((_=e.boot)==null?void 0:_.business)||{},S={number:T.reference||`REC-${T.id}`,invoice_date:T.payment_date,customer_name:T.party_name,taxable_total:T.amount,grand_total:T.amount,items:[{product_name:`${i?"Payment Receipt":"Payment"} (${P})${T.reference?` · ${T.reference}`:""}`,quantity:1,unit:"NOS",rate:T.amount,total:T.amount}]},B=se(S,$,l);L({title:`${i?"Payment Receipt":"Payment Voucher"} #${T.reference||T.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${s(T.party_name||"-")}</div>
              <div class="text-xs muted">${U(T.payment_date)} · Mode: ${s(P)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${D(T.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>ce(B,S.number),document.getElementById("pRecWaBtn").onclick=()=>re({html:B,filename:ge("payment_receipt",S.number,T.party_name||$.name),title:`${l} ${S.number}`,text:he(T.party_name||$.name,$.name),preferWhatsApp:!0})}})}})}p()}async function za(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>e.back();const a=await A("/api/sales-orders");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(i.customer_name)}</div><div class="text-xs muted">${s(i.number)} · ${U(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${D(i.grand_total)}</div><span class="${fe(i.status)}">${s(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${i.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>e.back(),document.getElementById("soAddBtn").onclick=()=>qa(n,e),t.querySelectorAll(".so-conv").forEach(i=>{i.onclick=async()=>{await A(`/api/sales-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),C("Converted to Invoice"),await e.reloadBoot(),n()}}),t.querySelectorAll(".so-del").forEach(i=>{i.onclick=async()=>{await A(`/api/sales-orders/${i.dataset.id}`,{method:"DELETE"}),C("Moved to trash"),n()}})}n()}function qa(t,e){var r,u,c;const n=((r=e.boot)==null?void 0:r.customers)||[],a=((u=e.boot)==null?void 0:u.products)||[],i={customer_id:((c=n[0])==null?void 0:c.id)||"",order_date:G(),due_date:_e(G(),10),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].sale_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function l(){L({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(i.customer_id)?"selected":""}>${s(o.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${i.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${i.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((o,y)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${s(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${y}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${y}" type="number" step="0.01" min="0.01" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${y}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=o=>{i.customer_id=o.target.value},document.getElementById("soDate").onchange=o=>{i.order_date=o.target.value},document.getElementById("soDue").onchange=o=>{i.due_date=o.target.value},document.getElementById("soAddItemBtn").onclick=()=>Ze({title:"Add Product",items:a,labelFn:o=>o.name,subFn:o=>`${D(o.sale_price||0)} · Stock ${Number(o.current_stock??0)}`,onSelect:o=>{i.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.sale_price||0),gst_rate:Number(o.gst_rate??18)}),l()}}),document.querySelectorAll(".so-rem").forEach(o=>{o.onclick=()=>{i.items.length>1&&(i.items.splice(Number(o.dataset.idx),1),l())}}),document.querySelectorAll(".so-qty").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".so-rate").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("soForm").onsubmit=async o=>{o.preventDefault(),await A("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(i.customer_id),order_date:i.order_date,due_date:i.due_date,items:i.items.map(y=>({product_id:Number(y.product_id),quantity:Number(y.quantity),rate:Number(y.rate),gst_rate:Number(y.gst_rate||18)}))})}),z(),C("Sales Order saved"),t()}}})}l()}function Fa(t=""){const e=String(t||"").split(",").map(i=>i.trim()).filter(Boolean);let n="",a="";if(e.length&&/\b\d{6}\b/.test(e[e.length-1])){const i=e[e.length-1].match(/(\d{6})/);i&&(n=i[1])}return e.length>=2&&(a=e[e.length-1].replace(/[-\s]*\d{6}/,"").trim()||e[e.length-2]||""),{city:a,pincode:n}}async function La(t,e,n={}){var P;const a=((P=e.boot)==null?void 0:P.business)||{},i=n.editId||null,l=n.editModuleId||null,r=n.invoiceType||"Tax";let u=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,c=!1,o=!0,y=null;const p={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:G(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let d={invoice_type:r,sub_type:n.subType||(r==="JobWork"?"Job Work":r==="PurchaseInvoice"?"Purchase Invoice":r==="DeliveryChallan"?"Delivery Challan":r==="CreditNote"?"Credit Note":r==="DebitNote"?"Debit Note":""),retail_prefix:"",customer_id:"",number:"",invoice_date:G(),due_date:r==="Retail"?G():_e(G(),15),place_of_supply:a.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:r==="Retail"?"This is an electronically generated document.":a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:n.attachmentUrl||"",payment_status:r==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:r==="Retail"?"Cash":"UPI",extra:p,items:[]};function g($){var _,x,I,w;const B=(d.invoice_type==="PurchaseInvoice"?((_=e.boot)==null?void 0:_.suppliers)||[]:((x=e.boot)==null?void 0:x.customers)||[]).find(E=>String(E.id)===String($));B&&(d.customer_gstin=B.gstin||"",d.billing_address=B.billing_address||B.address||"",d.shipping_address=B.shipping_address||B.billing_address||B.address||"",d.place_of_supply=B.state||((w=(I=e.boot)==null?void 0:I.business)==null?void 0:w.state)||"Andhra Pradesh")}if(i)try{const $=await A(`/api/invoices/${i}`);d={...d,invoice_type:$.invoice_type||"Tax",customer_id:$.customer_id,number:$.number||"",invoice_date:$.invoice_date||G(),due_date:$.due_date||_e(G(),15),place_of_supply:$.place_of_supply||a.state||"Andhra Pradesh",billing_address:$.billing_address||$.customer_address||"",shipping_address:$.shipping_address||"",customer_gstin:$.customer_gstin||"",cash_discount:Number($.cash_discount||0),additional_charges:Number($.additional_charges||0),round_off_auto:Number($.round_off||0)!==0,terms_conditions:$.terms_conditions||a.terms_conditions||d.terms_conditions,notes:$.notes||"",include_signature:$.include_signature!==0,attachment_url:$.attachment_url||"",payment_status:$.status||"Unpaid",items:($.items||[]).map(S=>({product_id:S.product_id,name:S.product_name||"",hsn_sac:S.hsn_sac||"",quantity:Number(S.quantity||1),unit:S.unit||"PCS",rate:Number(S.rate||0),discount_rate:Number(S.discount_rate||0),gst_rate:Number(S.gst_rate||0)}))}}catch($){C($.message)}else if(l)try{const B=(await A(`/api/module-records?module=${encodeURIComponent(r==="JobWork"?"job-work":r==="DeliveryChallan"?"delivery-challans":r==="CreditNote"?"credit-notes":"debit-notes")}`)).find(_=>String(_.id)===String(l));if(B){const _=typeof B.data=="string"?(()=>{try{return JSON.parse(B.data)}catch{return{}}})():B.data||{};d={...d,sub_type:_.sub_type||d.sub_type,customer_id:_.customer_id||"",number:B.doc_number||"",invoice_date:B.record_date||G(),billing_address:_.billing_address||"",customer_gstin:_.customer_gstin||"",notes:B.notes||"",terms_conditions:_.terms_conditions||d.terms_conditions,items:Array.isArray(_.items)?_.items.map(x=>({product_id:x.product_id,name:x.product_name||x.name||"Item",hsn_sac:x.hsn_sac||"",quantity:Number(x.quantity||1),unit:x.unit||"PCS",rate:Number(x.rate||0),discount_rate:Number(x.discount_rate||0),gst_rate:Number(x.gst_rate||0)})):[]}}}catch($){C($.message)}function v(){var W;const $=((W=e.boot)==null?void 0:W.business)||a,S=(d.place_of_supply||$.state)&&$.state&&d.place_of_supply!==$.state;let B=0,_=0,x=0,I=0,w=0,E=0;const F=d.items.map(Y=>{const ee=Number(Y.quantity||0),Q=Number(Y.rate||0),M=Number(Y.discount_rate||0),J=Number(Y.gst_rate||0),te=d.tax_inclusive&&J>0?Q/(1+J/100):Q,K=ee*te,Z=K*(M/100),de=Math.max(0,K-Z),pe=de*(J/100),Ie=S?pe:0,Pe=S?0:pe/2,ae=S?0:pe/2;return B+=K,_+=Z,x+=de,I+=Pe,w+=ae,E+=Ie,{...Y,effective_rate:Number(te.toFixed(4)),taxable_amount:de,cgst:Pe,sgst:ae,igst:Ie,total:de+pe}}),k=x+I+w+E-Number(d.cash_discount||0)+Number(d.additional_charges||0),q=d.round_off_auto?Math.round(k)-k:0,j=Math.max(0,k+q);return{interState:S,subtotal:B,discountTotal:_,taxable:x,cgst:I,sgst:w,igst:E,roundOff:q,grand:j,computedItems:F}}function m($){const S=d.items[$];S&&L({title:`Edit ${S.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${S.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${at.map(B=>`<option ${B===S.unit?"selected":""}>${B}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${S.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${S.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${je.map(B=>`<option value="${B}" ${Number(S.gst_rate)===B?"selected":""}>${B}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${s(S.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=B=>{B.preventDefault();const _=Object.fromEntries(new FormData(B.target).entries());d.items[$]={...S,quantity:Number(_.quantity||1),unit:_.unit,rate:Number(_.rate||0),discount_rate:Number(_.discount_rate||0),gst_rate:Number(_.gst_rate||0),hsn_sac:_.hsn_sac},z(),f()}}})}function f(){var Y,ee,Q;if(d.invoice_type==="Retail"){N();return}const $=((Y=e.boot)==null?void 0:Y.business)||{},S=d.invoice_type==="PurchaseInvoice"?((ee=e.boot)==null?void 0:ee.suppliers)||[]:((Q=e.boot)==null?void 0:Q.customers)||[],B=v(),_=S.find(M=>String(M.id)===String(d.customer_id)),x=d.invoice_type==="Retail"?"Retail Invoice":d.invoice_type==="Proforma"?"Proforma Invoice":d.invoice_type==="DebitNote"?"Debit Note":d.invoice_type==="CreditNote"?d.sub_type||"Credit Note":d.invoice_type==="DeliveryChallan"?d.sub_type||"Delivery Challan":d.invoice_type==="PurchaseInvoice"?d.sub_type||"Purchase Invoice":d.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",I=d.invoice_type==="Proforma",w=d.invoice_type==="DebitNote",E=d.invoice_type==="CreditNote",F=d.invoice_type==="DeliveryChallan",k=d.invoice_type==="JobWork",q=d.invoice_type==="PurchaseInvoice",j=w||E||F||k,W=i||l?k?`Edit ${d.sub_type||"Job Work"}`:q?"Edit Purchase Invoice":F?`Edit ${d.sub_type||"Delivery Challan"}`:E?"Edit Credit Note":w?"Edit Debit Note":I?"Edit Proforma Invoice":"Edit Invoice":k?`Create ${d.sub_type||"Job Work"}`:q?"Create Purchase Invoice":F?`Create ${d.sub_type||"Delivery Challan"}`:E?"Create Credit Note":w?"Create Debit Note":I?"Create Proforma Invoice":"Create Invoice";t.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${s(W)}</h1>
        </div>
        ${k?"":'<button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>'}
      </div>

      ${E?`
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note","Sales Return"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${M}" ${(d.sub_type||"Credit Note")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:F?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan","Inward Delivery Challan"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${M}" ${(d.sub_type||"Delivery Challan")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:q?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:24px;overflow-x:auto">
          ${["Purchase Invoice","Bill Of Supply"].map(M=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="purSubType" value="${M}" ${(d.sub_type||"Purchase Invoice")===M?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${M}</span>
            </label>
          `).join("")}
        </div>
      `:k?"":`
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${s(x)}</span>
            <span style="font-size:13px">▾</span>
          </button>
        </div>
      `}

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice / Voucher No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">${j||q?`<strong style="color:#31398c">${s(d.number||"1")}</strong>`:`Invoice No: <strong style="color:#31398c">${s(d.number||"Auto")}</strong>`}</div>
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
              <div style="font-size:16px;font-weight:600;color:#111827">${s($.name||"My Company")}</div>
              ${$.gstin?`<div class="text-xs muted">GSTIN: ${s($.gstin)} · ${s($.state||"")}</div>`:""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn-pill-indigo" id="invDispatchBtn">
              ${d.shipping_address?E||q?"✓ Shipping Address":"✓ Dispatch Address":E||q?"+ Shipping Address":"+ Dispatch Address"}
            </button>
          </div>
        </div>

        <!-- Block 3: Buyer / Seller Details -->
        <div class="ref-block">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
            <span>👤</span><span>${q?"Seller Details":"Buyer Details"}</span>
          </div>
          ${_?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${s(_.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${_.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${s(_.gstin)}</div>`:""}
              ${d.billing_address?`<div class="text-xs muted" style="margin-top:2px">${s(d.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${s(d.place_of_supply)}</div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">${q?"+ Add Seller":"+ Select Buyer"}</button>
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

          ${B.computedItems.map((M,J)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${s(M.name)}</strong>
                <strong style="font-size:14px;color:#111827">${D(M.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${M.quantity} ${s(M.unit)} × ${D(M.rate)} · GST ${M.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${J}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${J}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${!i&&!j&&!q?`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(d.record_payment_amount||0)>0?`✓ Received ${D(d.record_payment_amount)} (${s(d.record_payment_mode)})`:"+ Receive Payment"}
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

            ${F||q||k?`
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${d.notes?"Edit":"+ Add"}</button>
              </div>
            `:""}

            ${q?`
              <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Purchase Document</span></div>
                <button type="button" id="optAttachDocBtn" style="width:104px;height:124px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden">
                  ${d.attachment_url?`<img src="${s(ze(d.attachment_url))}" alt="Attached bill" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
                </button>
              </div>
            `:""}

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${d.extra.additional_fields.map((M,J)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${s(M.label)}:</strong> ${s(M.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${J}" style="color:#dc2626">✕</button>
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
                <span style="flex:1;white-space:pre-line">${s(d.terms_conditions.split(`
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
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(B.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${i||l?q?"Update Purchase Invoice":j?"Update":I?"Update Proforma Invoice":"Update Invoice":q?"Save Purchase Invoice":j?"Save":I?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,h()}function h(){document.getElementById("invFormBackBtn").onclick=()=>e.back();const $=document.getElementById("invGearBtn");$&&($.onclick=()=>{var k;const w=v(),E=(((k=e.boot)==null?void 0:k.customers)||[]).find(q=>String(q.id)===String(d.customer_id)),F={number:d.number||"INV1",invoice_date:d.invoice_date,due_date:d.due_date,invoice_type:d.invoice_type,customer_name:(E==null?void 0:E.name)||"Sample Buyer",billing_address:d.billing_address||(E==null?void 0:E.billing_address)||"",customer_gstin:d.customer_gstin||(E==null?void 0:E.gstin)||"",customer_phone:(E==null?void 0:E.phone)||"",customer_state:d.place_of_supply,taxable_total:w.taxable,cgst_total:w.cgst,sgst_total:w.sgst,igst_total:w.igst,grand_total:w.grand,terms_conditions:d.terms_conditions,include_signature:d.include_signature?1:0,items:w.computedItems.map(q=>({product_name:q.name,hsn_sac:q.hsn_sac,quantity:q.quantity,unit:q.unit,rate:q.rate,discount_rate:q.discount_rate,gst_rate:q.gst_rate,total:q.total}))};Ra(e,F,d,()=>f())}),document.querySelectorAll('input[name="cnSubType"]').forEach(w=>{w.onchange=()=>{w.checked&&(d.sub_type=w.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach(w=>{w.onchange=()=>{w.checked&&(d.sub_type=w.value,f())}}),document.querySelectorAll('input[name="purSubType"]').forEach(w=>{w.onchange=()=>{w.checked&&(d.sub_type=w.value)}});const S=document.getElementById("optAttachDocBtn");S&&(S.onclick=async()=>{const w=await Se();if(!w)return;const E=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:w.dataBase64,folder:"purchases",filename:w.filename})});d.attachment_url=E.url,C("Purchase document attached"),f()});const B=document.getElementById("optNotesBtn");B&&(B.onclick=()=>{L({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${s(d.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=w=>{w.preventDefault(),d.notes=w.target.notes.value.trim(),z(),f()}}})});const _=document.getElementById("invTypePickBtn");_&&(_.onclick=()=>{L({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(w=>{w.onclick=()=>{var E;if(d.invoice_type=w.dataset.picktype,d.invoice_type==="Retail"){const F=(((E=e.boot)==null?void 0:E.customers)||[]).find(k=>/cash|walk[-\s]?in/i.test(k.name||""));F&&!d.customer_id&&(d.customer_id=F.id,g(F.id)),d.payment_status="Paid"}z(),f()}})}})}),document.getElementById("invMetaBlockBtn").onclick=()=>{L({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${s(d.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(w=>`<option ${d.payment_status===w?"selected":""}>${w}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${s(d.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${s(d.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${Fe.map(w=>`<option ${w===d.place_of_supply?"selected":""}>${s(w)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=w=>{w.preventDefault();const E=Object.fromEntries(new FormData(w.target).entries());d.number=E.number,d.payment_status=E.payment_status,d.invoice_date=E.invoice_date,d.due_date=E.due_date,d.place_of_supply=E.place_of_supply,z(),f()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>Be(e,()=>f()),document.getElementById("invDispatchBtn").onclick=()=>{L({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${s(d.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${s(d.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=w=>{w.preventDefault(),d.billing_address=w.target.billing.value,d.shipping_address=w.target.shipping.value,z(),f()}}})},document.getElementById("selectBuyerBtn").onclick=()=>qe(e,w=>{d.customer_id=w.id,g(w.id),f()},{mode:d.invoice_type==="PurchaseInvoice"?"seller":"buyer"}),document.getElementById("addItemOverlayBtn").onclick=()=>Oe(e,d.items,w=>{d.items=w,f()});const x=document.getElementById("invTaxIncChk");x&&(x.onchange=w=>{d.tax_inclusive=w.target.checked,f()}),document.querySelectorAll(".edit-line-btn").forEach(w=>{w.onclick=()=>m(Number(w.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(w=>{w.onclick=()=>{d.items.splice(Number(w.dataset.idx),1),f()}});const I=document.getElementById("recPaySheetBtn");I&&(I.onclick=()=>{const w=v().grand;L({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${s(d.record_payment_amount||(w?w.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(E=>`<option ${d.record_payment_mode===E?"selected":""}>${E}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=E=>{E.preventDefault();const F=Number(E.target.amount.value||0);d.record_payment_amount=F>0?String(F):"",d.record_payment_mode=E.target.mode.value,F>=w&&w>0?d.payment_status="Paid":F>0&&(d.payment_status="Partial"),z(),f()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{o=!o,f()},o&&(document.getElementById("optTransportBtn").onclick=()=>{L({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${s(d.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${s(d.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${s(d.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${d.extra.reverse_charge==="No"?"selected":""}>No</option><option ${d.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=w=>{w.preventDefault();const E=Object.fromEntries(new FormData(w.target).entries());d.extra={...d.extra,...E},z(),f()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{L({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=w=>{w.preventDefault(),d.extra.additional_fields.push({label:w.target.label.value,value:w.target.value.value}),z(),f()}}})},document.querySelectorAll(".rem-add-field").forEach(w=>{w.onclick=()=>{d.extra.additional_fields.splice(Number(w.dataset.i),1),f()}}),document.getElementById("optOtherBtn").onclick=()=>{L({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${d.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${d.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${d.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${s(d.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=w=>{w.preventDefault(),d.cash_discount=Number(w.target.cash_discount.value||0),d.additional_charges=Number(w.target.additional_charges.value||0),d.round_off_auto=w.target.round_off.checked,d.notes=w.target.notes.value,z(),f()}}})},document.getElementById("optBankBtn").onclick=()=>{var E;const w=((E=e.boot)==null?void 0:E.business)||{};L({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${s(w.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${s(w.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async F=>{F.preventDefault(),await A("/api/business",{method:"PUT",body:JSON.stringify({...w,bank_details:F.target.bank_details.value,upi_id:F.target.upi_id.value})}),await e.reloadBoot(),z(),C("Bank details saved"),f()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{L({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${s(d.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=w=>{w.preventDefault(),d.terms_conditions=w.target.terms.value,z(),f()}}})},document.getElementById("optSigBtn").onclick=()=>{L({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${d.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=w=>{d.include_signature=w.target.checked,f()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const w=v();L({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${D(w.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${D(w.taxable)}</strong></div>
          ${w.interState?`<div class="list-row"><span>IGST</span><strong>${D(w.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${D(w.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${D(w.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${D(w.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${D(w.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>T()}function N(){var E,F;const $=((E=e.boot)==null?void 0:E.business)||{},S=((F=e.boot)==null?void 0:F.customers)||[],B=v(),_=S.find(k=>String(k.id)===String(d.customer_id)),x=Number((B.cgst+B.sgst+B.igst).toFixed(2)),I=k=>Number(k||0).toFixed(2),w=k=>Number(k||0)%1===0?String(Number(k||0)):Number(k||0).toFixed(2);if(t.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${y?"Retail Invoice":i?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
          ${y?"Update":i?"Save":"Create"}
        </button>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${s(d.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${s(d.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${s(d.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${y?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${s($.name||"Flybirdmedia")}</div>
            ${$.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${s($.address)}</div>`:""}
            ${$.state?`<div class="text-sm muted">${s($.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${_?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${s(_.name)}</div>
                ${_.phone||_.email?`<div class="text-xs muted">${s(_.phone||_.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${d.items.map((k,q)=>{const j=Number(k.quantity||0)*Number(k.rate||0)*(1-Number(k.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${s(k.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${q}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${q}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${w(k.quantity)} x ${w(k.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${w(j)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${d.items.length>0||y?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${I(B.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${I(B.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${I(x)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${I(x)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${I(B.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${s(d.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${s(d.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${s(d.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${s(d.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${s(d.terms_conditions)}">
        </div>
      </div>

      ${y?`
        <div class="ret-bottom-bar5">
          <button type="button" class="ret-bar-item" id="retBarPreview"><span style="font-size:18px">📄</span><span>Preview</span></button>
          <button type="button" class="ret-bar-item" id="retBarSend"><span style="font-size:18px">✉️</span><span>Send</span></button>
          <button type="button" class="ret-bar-item" id="retBarShare"><span style="font-size:18px">🔗</span><span>Share</span></button>
          <button type="button" class="ret-bar-item" id="retBarDownload"><span style="font-size:18px">⬇️</span><span>Download</span></button>
          <button type="button" class="ret-bar-item" id="retBarPrint"><span style="font-size:18px">🖨</span><span>Print</span></button>
        </div>
      `:""}
    `,document.getElementById("invFormBackBtn").onclick=()=>e.back(),document.getElementById("retDateInp").onchange=k=>{d.invoice_date=k.target.value},document.getElementById("retPrefixInp").oninput=k=>{d.retail_prefix=k.target.value},document.getElementById("retNoInp").oninput=k=>{d.number=k.target.value},document.getElementById("retEditBizBtn").onclick=()=>Be(e,()=>f()),document.getElementById("retAddBuyerBtn").onclick=()=>Oa(e,k=>{d.customer_id=k.id,g(k.id),f()}),document.getElementById("retPickBuyerListBtn").onclick=()=>qe(e,k=>{d.customer_id=k.id,g(k.id),f()}),document.getElementById("retAddProdBtn").onclick=()=>Oe(e,d.items,k=>{d.items=k,f()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(k=>{k.onclick=()=>m(Number(k.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(k=>{k.onclick=()=>{d.items.splice(Number(k.dataset.idx),1),f()}}),document.getElementById("retOptF1").oninput=k=>{d.extra.opt_f1=k.target.value},document.getElementById("retOptV1").oninput=k=>{d.extra.opt_v1=k.target.value},document.getElementById("retOptF2").oninput=k=>{d.extra.opt_f2=k.target.value},document.getElementById("retOptV2").oninput=k=>{d.extra.opt_v2=k.target.value},document.getElementById("retTermsInp").oninput=k=>{d.terms_conditions=k.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>T(),y){const k=y,q=se(k,$,"Retail Invoice"),j=ge("retail_invoice",k.number,k.customer_name||$.name),W=he(k.customer_name||$.name,$.name);document.getElementById("retBarPreview").onclick=()=>et(k.id,e),document.getElementById("retBarSend").onclick=()=>re({html:q,filename:j,title:`Retail Invoice ${k.number}`,text:W,phone:k.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>re({html:q,filename:j,title:`Retail Invoice ${k.number}`,text:W,phone:k.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>re({html:q,filename:j,title:`Retail Invoice ${k.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>ce(q,k.number)}}async function T(){var S,B,_;if(c)return;if(!d.customer_id&&d.invoice_type==="Retail"){const x=((S=e.boot)==null?void 0:S.customers)||[],I=x.find(w=>/cash|walk[-\s]?in/i.test(w.name||""))||x[0];I&&(d.customer_id=I.id)}if(!d.customer_id){C("Select a Buyer first");return}if(!d.items.length){C("Add at least one item");return}c=!0;const $=document.getElementById("saveInvoiceBtn");$&&($.disabled=!0,$.textContent="Saving...");try{const x=v(),I=[d.extra.opt_f1&&d.extra.opt_v1?`${d.extra.opt_f1}: ${d.extra.opt_v1}`:"",d.extra.opt_f2&&d.extra.opt_v2?`${d.extra.opt_f2}: ${d.extra.opt_v2}`:""].filter(Boolean),w=[d.notes,d.extra.vehicle_no?`Vehicle: ${d.extra.vehicle_no}`:"",d.extra.challan_no?`Challan: ${d.extra.challan_no}`:"",...I,...d.extra.additional_fields.map(j=>`${j.label}: ${j.value}`)].filter(Boolean).join(" | ");let E=d.number.trim();E&&d.retail_prefix.trim()&&!E.startsWith(d.retail_prefix.trim())&&(E=`${d.retail_prefix.trim()}${E}`);const F={customer_id:Number(d.customer_id),number:E||void 0,invoice_date:d.invoice_date,due_date:d.due_date,place_of_supply:d.place_of_supply,invoice_type:d.invoice_type,billing_address:d.billing_address,shipping_address:d.shipping_address,customer_gstin:d.customer_gstin,cash_discount:Number(d.cash_discount||0),additional_charges:Number(d.additional_charges||0),round_off:Number(x.roundOff.toFixed(2)),terms_conditions:d.terms_conditions,notes:w,attachment_url:d.attachment_url||null,include_signature:d.include_signature?1:0,status:d.payment_status,client_request_id:u,record_payment_amount:d.record_payment_amount?Number(d.record_payment_amount):0,record_payment_mode:d.record_payment_mode,items:x.computedItems.map(j=>({product_id:Number(j.product_id),hsn_sac:j.hsn_sac,quantity:Number(j.quantity||1),unit:j.unit,rate:Number(j.effective_rate||0),discount_rate:Number(j.discount_rate||0),gst_rate:Number(j.gst_rate||0)}))};if(d.invoice_type==="PurchaseInvoice"){await A("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(d.customer_id),supplier_invoice_number:F.number||void 0,purchase_date:d.invoice_date,notes:w,attachment_url:d.attachment_url||null,items:x.computedItems.map(j=>({product_id:Number(j.product_id),quantity:Number(j.quantity||1),unit:j.unit,rate:Number(j.effective_rate||0),gst_rate:Number(j.gst_rate||0)}))})}),await e.reloadBoot(),C("Purchase Invoice saved & stock increased"),e.navigate("purchases");return}if(d.invoice_type==="DebitNote"||d.invoice_type==="CreditNote"||d.invoice_type==="DeliveryChallan"||d.invoice_type==="JobWork"){const j=d.invoice_type==="CreditNote",W=d.invoice_type==="DeliveryChallan",Y=d.invoice_type==="JobWork",ee=Y?"job-work":W?"delivery-challans":j?"credit-notes":"debit-notes",Q=Y?d.sub_type||"Job Work":W?d.sub_type||"Delivery Challan":j?d.sub_type||"Credit Note":d.sub_type||"Debit Note",M=Y?"JW":W?"DC":j?"CN":"DN",J=(((B=e.boot)==null?void 0:B.customers)||[]).find(Z=>String(Z.id)===String(d.customer_id)),te={module_key:ee,doc_number:F.number||`${M}-${Date.now().toString().slice(-4)}`,title:`${Q} - ${(J==null?void 0:J.name)||"Party"}`,party_name:(J==null?void 0:J.name)||"Party",record_date:d.invoice_date,amount:Number(x.grand.toFixed(2)),status:"Active",notes:w,data:{sub_type:Q,customer_id:Number(d.customer_id),customer_gstin:d.customer_gstin||(J==null?void 0:J.gstin)||"",customer_phone:(J==null?void 0:J.phone)||"",billing_address:d.billing_address,taxable_total:Number(x.taxable.toFixed(2)),cgst_total:Number(x.cgst.toFixed(2)),sgst_total:Number(x.sgst.toFixed(2)),igst_total:Number(x.igst.toFixed(2)),terms_conditions:d.terms_conditions,items:x.computedItems.map(Z=>({product_id:Z.product_id,product_name:Z.name,hsn_sac:Z.hsn_sac,quantity:Z.quantity,unit:Z.unit,rate:Z.rate,discount_rate:Z.discount_rate,gst_rate:Z.gst_rate,total:Z.total}))}};let K;l?(K=await A(`/api/module-records/${l}`,{method:"PUT",body:JSON.stringify(te)}),K={id:l,...te,...K},C(`${Q} updated`)):(K={id:(await A("/api/module-records",{method:"POST",body:JSON.stringify(te)})).id,...te},C(`${Q} saved — opening PDF Draft`)),await $t(K,e,{moduleKey:ee,onDone:()=>e.navigate(`module-${ee}`)});return}const k=i||(y==null?void 0:y.id)||null;let q=k;if(k)await A(`/api/invoices/${k}`,{method:"PUT",body:JSON.stringify(F)}),C("Invoice updated");else{const j=await A("/api/invoices",{method:"POST",body:JSON.stringify(F)});q=j.id,j.number&&(d.number=j.number)}if(await e.reloadBoot(),d.invoice_type==="Retail"&&q)y=await A(`/api/invoices/${q}`),f(),ja(y,((_=e.boot)==null?void 0:_.business)||{});else if(q){C("Invoice saved — opening PDF Draft");const j=d.invoice_type==="Proforma"?"module-proforma":"invoices";await et(q,e,{onDone:()=>e.navigate(j)})}else e.navigate(d.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(x){C(x.message)}finally{c=!1,$&&($.disabled=!1,$.textContent=d.invoice_type==="Retail"?y?"Update":i?"Save":"Create":i?"Update Invoice":"Save Invoice")}}f()}function Ra(t,e,n,a){var m;const i=((m=t.boot)==null?void 0:m.business)||{},l=e.invoice_type==="DebitNote",r=e.invoice_type==="CreditNote",u=e.invoice_type==="DeliveryChallan",c=e.invoice_type==="PurchaseInvoice",o=c?"nb_pur_template":u?"nb_dc_template":r?"nb_cn_template":l?"nb_dn_template":"nb_invoice_template";let y=r||c?"Classic":localStorage.getItem(o)||localStorage.getItem("nb_invoice_template")||"Classic";const p={optional:!0,primary:!0,doc:!0,pdf:!0},d=document.createElement("div");d.className="ref-overlay-page";function g(f,h){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${f}" ${h?"checked":""}><span class="slider"></span></label>`}function v(){const f=wt(),h=c?(n==null?void 0:n.sub_type)||"Purchase Invoice":u?(n==null?void 0:n.sub_type)||"Delivery Challan":r?(n==null?void 0:n.sub_type)||"Credit Note":l?"Debit Note":e.invoice_type==="Proforma"?"Proforma Invoice":e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",N=(e.items||[]).length>0,T={...e,number:e.number||"INV-1",customer_name:N?e.customer_name:"Sample Buyer Enterprises",billing_address:N?e.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:N?e.customer_gstin:"37AABCU9603R1ZM",taxable_total:N?e.taxable_total:2375,cgst_total:N?e.cgst_total:213.75,sgst_total:N?e.sgst_total:213.75,grand_total:N?e.grand_total:2802.5,include_signature:f.show_signature?1:0,items:N?e.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},P=se(T,i,h,y);d.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">${c?"Purchase Settings":u?"Delivery Challan Settings":r?"Credit Note Settings":l?"Debit Note Settings":"Invoice Settings"}</h2>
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
            <strong style="font-size:16px;color:#1e293b">${c?"Purchase PDF":u?"Delivery Challan PDF":r?"Credit Note PDF":l?"Debit Note PDF":"Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${(r||c?[["Classic","#dbeafe","1px solid #1e293b",c?"PURCHASE INVOICE":"CREDIT NOTE"]]:[["Classic","#dbeafe","1px solid #1e293b","TAX INVOICE"],["Tally","#fff","1px solid #111827","TALLY GRID"],["Clean","#fff","none","CLEAN"],["Detailed","#dbeafe","1px solid #1e3a8a","DETAILED"]]).map(([_,x,I,w])=>`
              <button type="button" class="is-tpl-card" data-tpl="${_}" style="text-align:center;background:#fff;border:2px solid ${y===_?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${x};padding:3px 4px;border-bottom:${I==="none"?"1.5px solid #1e3a8a":I}">${w}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${I==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${_==="Tally"||_==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${_==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${y===_?"#31398c":"#334155"}">${_}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${r?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(r?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([_,x,I])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${_}</span>
                ${g(I,f[I])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${x}</div>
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
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([_,x,I])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${_}</span><span>${x}</span></span>
                  ${g(I,f[I])}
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
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([_,x])=>`
                <div class="list-row" style="padding:10px 0"><span>${_}</span>${g(x,f[x])}</div>
              `).join("")}
              <button type="button" class="list-row is-prim-row" data-act="prefix" style="padding:10px 0"><span>Prefix Management</span><span>›</span></button>
              <div class="list-row" style="padding:10px 0"><span>Notes</span>${g("doc_notes",f.doc_notes)}</div>
              <div class="list-row" style="padding:10px 0;border-bottom:none"><span>Receiver Signature</span>${g("receiver_signature",f.receiver_signature)}</div>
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
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([_,x,I])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${_}</span>
                    ${I?`<button type="button" class="is-edit-pdf-txt" data-ek="${I}" data-lbl="${_}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${g(x,f[x])}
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
      </div>`;const $=d.querySelector("#isPreviewScaler"),S=d.querySelector("#isPreviewFrame");if(S&&$){const _=$.clientWidth||window.innerWidth-40,x=Math.min(.48,_/794);S.style.transform=`scale(${x})`,$.style.height=`${Math.round(1070*x)}px`,S.onload=()=>{var I,w;try{const E=(w=(I=S.contentDocument)==null?void 0:I.body)==null?void 0:w.scrollHeight;E&&(S.style.height=`${E+20}px`,$.style.height=`${Math.round((E+16)*x)}px`)}catch{}},S.srcdoc=P}d.querySelector("#isBackBtn").onclick=()=>{d.remove(),a&&a()},d.querySelector("#isHelpBtn").onclick=()=>Re(),d.querySelector("#isGetItBtn").onclick=()=>Be(t,()=>v()),d.querySelectorAll(".is-tpl-card").forEach(_=>{_.onclick=()=>{y=_.dataset.tpl,localStorage.setItem(o,y),C(`${y} template selected`),v()}}),d.querySelectorAll(".is-sec-toggle").forEach(_=>{_.onclick=()=>{p[_.dataset.sec]=!p[_.dataset.sec],v()}}),d.querySelectorAll(".is-cfg-chk").forEach(_=>{_.onchange=x=>{const I=_.dataset.cfg,w=x.target.checked;Ft({[I]:w}),I==="doc_round_off"&&(n.round_off_auto=w),I==="doc_tax_inclusive"&&(n.tax_inclusive=w),I==="show_signature"&&(n.include_signature=w),v()}});const B=d.querySelector("#isAddFieldsBtn");B&&(B.onclick=()=>{const _=window.prompt("Custom Field Name (e.g. PO Number)");if(!_)return;const x=window.prompt(`Default value for ${_}:`)||"";n.extra.additional_fields.push({label:_.trim(),value:x.trim()}),C(`Added field ${_}`)}),d.querySelectorAll(".is-prim-row").forEach(_=>{_.onclick=()=>{const x=_.dataset.act;if(x==="company")return Be(t,()=>v());if(x==="party")return qe(t,()=>v());if(x==="items")return Oe(t,n.items,I=>{n.items=I,v()});C("Configured in Invoice Form")}}),d.querySelectorAll(".is-edit-pdf-txt").forEach(_=>{_.onclick=()=>{const x=_.dataset.ek,I=f[x]||"",w=window.prompt(`Edit ${_.dataset.lbl}`,I);w!==null&&(Ft({[x]:w.trim()}),v())}}),d.querySelector("#isRenameLabelsBtn").onclick=()=>C("Custom labels follow active template"),d.querySelector("#isResetDefaultBtn").onclick=()=>{Sa(),y="Classic",localStorage.setItem("nb_invoice_template","Classic"),C("Invoice settings reset to default"),v()}}document.body.appendChild(d),v()}function Be(t,e){var c;const n={...((c=t.boot)==null?void 0:c.business)||{}},a=Fa(n.address||"");let i=n.logo_url||"",l=[];const r=document.createElement("div");r.className="ref-overlay-page";function u(){const o=ze(i);r.innerHTML=`
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:12px">
          <button type="button" id="bizOvCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Edit Business Details</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="bizOvSaveBtn" style="border-radius:8px;padding:6px 18px">Save</button>
      </div>
      <div class="ref-overlay-body">
        <div class="ref-outline-field"><label>GST Number</label><input id="bzGstin" value="${s(n.gstin||"")}" placeholder="27AABCU9603R1ZM"></div>
        <div class="ref-outline-field"><label>Firm Name</label><input id="bzName" value="${s(n.name||"")}" required></div>
        <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${s(n.phone||"")}"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${s(n.address||"")}" placeholder="Street, Building"></div>
        <div class="ref-outline-field"><label>City</label><input id="bzCity" value="${s(a.city||"")}" placeholder="Visakhapatnam"></div>
        <div class="ref-outline-field"><label>State</label>
          <select id="bzState">${Fe.map(y=>`<option ${y===(n.state||"Andhra Pradesh")?"selected":""}>${s(y)}</option>`).join("")}</select>
        </div>
        <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${s(a.pincode||"")}" placeholder="531011"></div>
        <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${s(n.pan||"")}"></div>
        <div class="ref-outline-field"><label>E-mail</label><input id="bzEmail" type="email" value="${s(n.email||"")}"></div>

        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${o?`<img src="${s(o)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${l.map((y,p)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${s(y.label)}:</strong> ${s(y.value)}</span><button type="button" data-re="${p}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>r.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const y=await Se();if(!y)return;i=(await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:y.dataBase64,folder:"logos",filename:y.filename})})).url,C("Logo uploaded"),u()},document.getElementById("bzAddFieldBtn").onclick=()=>{const y=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!y)return;const p=window.prompt(`Value for ${y}`)||"";l.push({label:y,value:p}),u()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const y=document.getElementById("bzAddr").value.trim(),p=document.getElementById("bzCity").value.trim(),d=document.getElementById("bzPin").value.trim();let g=y;p&&!y.toLowerCase().includes(p.toLowerCase())&&(g=[g,p].filter(Boolean).join(", ")),d&&!g.includes(d)&&(g=[g,d].filter(Boolean).join(" - ")),await A("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:g,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:i})}),await t.reloadBoot(),r.remove(),C("Business details saved"),e&&e()}}document.body.appendChild(r),u()}function qe(t,e,n={}){const a=n.mode==="seller";let i="",l=!1,r="all",u=[];try{u=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{u=[]}const c=document.createElement("div");c.className="ref-overlay-page";function o(){var d,g;const y=a?((d=t.boot)==null?void 0:d.suppliers)||[]:((g=t.boot)==null?void 0:g.customers)||[],p=y.filter(v=>{if(l&&!u.includes(v.id)||r==="gst"&&!v.gstin||r==="unreg"&&v.gstin)return!1;if(i.trim()){const m=i.toLowerCase();return((v.name||"")+" "+(v.gstin||"")+" "+(v.phone||"")).toLowerCase().includes(m)}return!0});c.innerHTML=`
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
          <input id="plSearchInp" value="${s(i)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${l?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${r==="gst"?"GST Only":r==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${p.length?p.map(v=>{const m=u.includes(v.id),f=[v.billing_address,v.city,v.state,v.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${v.id}">
            <div class="ref-party-card-head">
              <span>${s(v.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${v.id}" style="font-size:16px">${m?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${f?s(f):"<span>⭐ No address available</span>"}
              ${v.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${s(v.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>c.remove(),document.getElementById("plSearchInp").oninput=v=>{i=v.target.value,o()},document.getElementById("plFavBtn").onclick=()=>{l=!l,o()},document.getElementById("plViewBtn").onclick=()=>{r=r==="all"?"gst":r==="gst"?"unreg":"all",o()},document.getElementById("plImportBtn").onclick=()=>nt(t,()=>o(),{mode:n.mode}),document.getElementById("plNewBtn").onclick=()=>nt(t,v=>{var h,N;const f=(a?((h=t.boot)==null?void 0:h.suppliers)||[]:((N=t.boot)==null?void 0:N.customers)||[]).find(T=>String(T.id)===String(v));f?(c.remove(),e(f)):o()},{mode:n.mode}),c.querySelectorAll(".pl-star-btn").forEach(v=>{v.onclick=m=>{m.stopPropagation();const f=Number(v.dataset.cid);u=u.includes(f)?u.filter(h=>h!==f):[...u,f],localStorage.setItem("nb_fav_parties",JSON.stringify(u)),o()}}),c.querySelectorAll(".ref-party-card").forEach(v=>{v.onclick=()=>{const m=y.find(f=>String(f.id)===v.dataset.cid);c.remove(),m&&e&&e(m)}})}document.body.appendChild(c),o()}function Oa(t,e){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var c,o,y;const a=document.getElementById("rabName").value.trim();if(!a)return C("Enter Buyer Name");const i=document.getElementById("rabEmail").value.trim(),l=document.getElementById("rabPhone").value.trim(),r=await A("/api/customers",{method:"POST",body:JSON.stringify({name:a,email:i,phone:l,state:((o=(c=t.boot)==null?void 0:c.business)==null?void 0:o.state)||"Andhra Pradesh"})});await t.reloadBoot(),n.remove(),C("Buyer added");const u=(((y=t.boot)==null?void 0:y.customers)||[]).find(p=>String(p.id)===String(r.id))||{id:r.id,name:a,email:i,phone:l};e&&e(u)}}function ja(t,e={}){L({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>z(),document.getElementById("waOpenShareNowBtn").onclick=()=>{z();const n=t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",a=t.invoice_type==="Retail"?"retail_invoice":"invoice",i=se(t,e,n);re({html:i,filename:ge(a,t.number,t.customer_name||e.name),title:`${n} ${t.number}`,text:he(t.customer_name||e.name,e.name),phone:t.customer_phone||"",preferWhatsApp:!0})}}})}function Oe(t,e,n,a={}){const i=a.defaultGstZero?0:null;let l="",r=!1,u=[];try{u=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{u=[]}const c=e.map(p=>({...p})),o=document.createElement("div");o.className="ref-overlay-page";function y(){var v;const p=((v=t.boot)==null?void 0:v.products)||[],d=p.filter(m=>r&&!u.includes(m.id)?!1:l.trim()?((m.name||"")+" "+(m.hsn_sac||"")).toLowerCase().includes(l.toLowerCase()):!0),g=c.reduce((m,f)=>m+Number(f.quantity||0)*Number(f.rate||0)*(1+Number(f.gst_rate||0)/100),0);o.innerHTML=`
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
          <input id="prlSearchInp" value="${s(l)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${r?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${d.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${d.length?d.map(m=>{const f=c.find(h=>String(h.product_id)===String(m.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${s(m.name)}</div>
                <div class="text-xs muted">Rate: ${D(m.sale_price||0)} · GST ${Number(m.gst_rate??18)}% · Stock ${Number(m.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${f?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${m.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${f.quantity}</strong>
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
          Done (${c.length} ${c.length===1?"Item":"Items"} · ${D(g)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>o.remove(),document.getElementById("prlDoneBtn").onclick=()=>{o.remove(),n(c)},document.getElementById("prlSearchInp").oninput=m=>{l=m.target.value,y()},document.getElementById("prlFavBtn").onclick=()=>{r=!r,y()},document.getElementById("prlImportBtn").onclick=()=>yt(t,()=>y()),document.getElementById("prlNewBtn").onclick=()=>yt(t,m=>{c.push({product_id:m.id,name:m.name,hsn_sac:m.hsn_sac||"",quantity:1,unit:m.primary_unit||"PCS",rate:Number(m.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(m.gst_rate??18)}),y()}),o.querySelectorAll(".prl-add-btn").forEach(m=>{m.onclick=()=>{const f=p.find(h=>String(h.id)===m.dataset.pid);f&&(c.push({product_id:f.id,name:f.name,hsn_sac:f.hsn_sac||"",quantity:1,unit:f.primary_unit||"PCS",rate:Number(f.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(f.gst_rate??18)}),y())}}),o.querySelectorAll(".prl-inc").forEach(m=>{m.onclick=()=>{const f=c.find(h=>String(h.product_id)===m.dataset.pid);f&&(f.quantity=Number(f.quantity||0)+1,y())}}),o.querySelectorAll(".prl-dec").forEach(m=>{m.onclick=()=>{const f=c.findIndex(h=>String(h.product_id)===m.dataset.pid);f!==-1&&(c[f].quantity>1?c[f].quantity-=1:c.splice(f,1),y())}}),o.querySelectorAll(".prl-more-btn").forEach(m=>{m.onclick=()=>{const f=Number(m.dataset.pid);u=u.includes(f)?u.filter(h=>h!==f):[...u,f],localStorage.setItem("nb_fav_products",JSON.stringify(u)),C(u.includes(f)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(o),y()}function nt(t,e,n={}){const a=n.mode==="seller";L({title:a?"Add New Seller":"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>${a?"Seller / Business Name":"Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Fe.map(i=>{var l,r;return`<option ${i===(((r=(l=t.boot)==null?void 0:l.business)==null?void 0:r.state)||"Andhra Pradesh")?"selected":""}>${s(i)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${a?"address":"billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${a?"Save Seller":"Save Customer"}</button>
      </form>`,onOpen:()=>{const i=document.getElementById("qcForm");i.onsubmit=async l=>{l.preventDefault();const u=await A(a?"/api/suppliers":"/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i).entries()))});await t.reloadBoot(),z(),C(a?"Seller added":"Customer added"),e&&e(u.id)}}})}function yt(t,e){L({title:"Add Product",html:`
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
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${je.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${at.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm"),a=document.getElementById("qpCodeLbl"),i=n.querySelector('input[name="hsn_sac"]');n.querySelectorAll('input[name="item_kind"]').forEach(l=>{l.onchange=()=>{if(l.checked){const r=l.value==="Service";a&&(a.textContent=r?"SAC":"HSN"),i&&(i.placeholder=r?"SAC code":"HSN code")}}}),n.onsubmit=async l=>{l.preventDefault();const r=Object.fromEntries(new FormData(n).entries());delete r.item_kind;const u=await A("/api/products",{method:"POST",body:JSON.stringify(r)});await t.reloadBoot(),z(),C("Product added"),e&&e({id:u.id,...r})}}})}function Ma(t=[]){const e=t.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((e.length?Math.max(...e):0)+1)}async function Ua(t,e,n={}){var g,v;const a=((g=e.boot)==null?void 0:g.business)||{},i=n.editId||null;let l=null;if(i)try{l=await A(`/api/quotations/${i}`)}catch(m){C(m.message||"Could not load quotation")}let r=!0,u=!1;const o={prefix:"",number:(l==null?void 0:l.number)||Ma(((v=e.boot)==null?void 0:v.quotations)||[]),quotation_date:(l==null?void 0:l.quotation_date)||G(),valid_until:(l==null?void 0:l.valid_until)||"",status:(l==null?void 0:l.status)||"Pending",customer_id:(l==null?void 0:l.customer_id)||"",place_of_supply:(l==null?void 0:l.customer_state)||a.state||"",notes:(l==null?void 0:l.notes)||"",terms_conditions:(l==null?void 0:l.terms_conditions)||a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(a.bank_name||a.upi_id),additional_fields:[],items:((l==null?void 0:l.items)||[]).map(m=>({product_id:m.product_id,name:m.product_name||m.name||"Item",hsn_sac:m.hsn_sac||"",quantity:Number(m.quantity||1),unit:m.unit||"PCS",rate:Number(m.rate||0),discount_rate:Number(m.discount_rate||0),gst_rate:Number(m.gst_rate??18)}))};function y(){var S,B;const m=(((S=e.boot)==null?void 0:S.customers)||[]).find(_=>String(_.id)===String(o.customer_id)),f=((B=e.boot)==null?void 0:B.business)||a,h=o.place_of_supply&&f.state&&o.place_of_supply!==f.state;let N=0,T=0;const P=o.items.map(_=>{const x=Number(_.quantity||0),I=Number(_.rate||0),w=Number(_.discount_rate||0),E=Math.max(0,x*I*(1-w/100)),F=E*(Number(_.gst_rate||0)/100);return N+=E,T+=F,{..._,taxable:N,gst:F,total:E+F,isInter:h}}),$=N+T;return{taxable:N,gstTotal:T,grand:$,computedItems:P,cust:m}}function p(){const{cust:m,taxable:f,gstTotal:h,grand:N}=y();return{number:o.number||"1",quotation_date:o.quotation_date,valid_until:o.valid_until,status:o.status,customer_name:(m==null?void 0:m.name)||"Sample Buyer",billing_address:(m==null?void 0:m.billing_address)||"",customer_gstin:(m==null?void 0:m.gstin)||"",customer_phone:(m==null?void 0:m.phone)||"",customer_state:o.place_of_supply||(m==null?void 0:m.state)||"",taxable_total:f,cgst_total:h/2,sgst_total:h/2,igst_total:0,grand_total:N,notes:o.notes,terms_conditions:o.terms_conditions,include_signature:o.include_signature?1:0,items:o.items.map(T=>({product_name:T.name,hsn_sac:T.hsn_sac,quantity:T.quantity,unit:T.unit,rate:T.rate,discount_rate:T.discount_rate,gst_rate:T.gst_rate,total:Number(T.quantity||0)*Number(T.rate||0)*(1-Number(T.discount_rate||0)/100)*(1+Number(T.gst_rate||0)/100)}))}}function d(){var T;const m=((T=e.boot)==null?void 0:T.business)||a,{grand:f,cust:h}=y();t.innerHTML=`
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
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${s((o.prefix||"")+(o.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${U(o.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${s(m.name||"Nest Books Business")}</div>
              ${m.gstin?`<div class="text-xs muted">GSTIN: ${s(m.gstin)} · ${s(m.state||"")}</div>`:""}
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
                <strong style="font-size:15px;color:#111827">${s(h.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${h.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${s(h.gstin)}</div>`:""}
              ${h.billing_address?`<div class="text-xs muted" style="margin-top:2px">${s(h.billing_address)}</div>`:""}
              ${h.phone?`<div class="text-xs muted" style="margin-top:2px">${s(h.phone)}</div>`:""}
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
          ${o.items.map((P,$)=>{const S=Number(P.quantity||0)*Number(P.rate||0)*(1-Number(P.discount_rate||0)/100)*(1+Number(P.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${$}" style="font-size:14px;color:#111827;cursor:pointer">${s(P.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${D(S)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${P.quantity} ${s(P.unit)} × ${D(P.rate)} · GST ${P.gst_rate}%${P.discount_rate?` · Disc ${P.discount_rate}%`:""}</span>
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
              ${o.additional_fields.map((P,$)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${s(P.label)}:</strong> ${s(P.value)}</span>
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
                ${o.notes?`<div class="text-xs muted" style="margin-top:3px">${s(o.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${o.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${o.show_bank_details&&(m.bank_name||m.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${s(m.bank_name||"")}${m.upi_id?` · UPI: ${s(m.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${o.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${s(o.terms_conditions)}</textarea>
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
                ${o.contact_person?`<div class="text-xs muted" style="margin-top:3px">${s(o.contact_person)}${o.contact_phone?` (${s(o.contact_phone)})`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${o.contact_person?"Edit":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${D(f)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${i?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>e.back(),document.getElementById("qSettingsGearBtn").onclick=()=>Ha(e,p(),()=>d()),document.getElementById("qMetaRowBtn").onclick=()=>L({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${o.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${o.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${o.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${o.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${s(o.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${s(o.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${s(o.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=P=>{P.preventDefault(),o.prefix=document.getElementById("qmPrefix").value,o.number=document.getElementById("qmNum").value.trim()||o.number,o.quotation_date=document.getElementById("qmDate").value||o.quotation_date,o.valid_until=document.getElementById("qmValid").value||"",z(),d()}}}),document.getElementById("qBizRowBtn").onclick=()=>Be(e,()=>d()),document.getElementById("qSelectBuyerBtn").onclick=()=>qe(e,P=>{o.customer_id=P.id,o.place_of_supply=P.state||o.place_of_supply,d()});const N=document.getElementById("qClearBuyerBtn");N&&(N.onclick=()=>{o.customer_id="",d()}),document.getElementById("qAddItemBtn").onclick=()=>Oe(e,o.items,P=>{o.items=P,d()}),t.querySelectorAll(".q-rem-item").forEach(P=>{P.onclick=()=>{o.items.splice(Number(P.dataset.idx),1),d()}}),t.querySelectorAll(".q-edit-item").forEach(P=>{P.onclick=()=>{const $=Number(P.dataset.idx),S=o.items[$];L({title:`Edit ${S.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${S.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${S.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${S.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${je.map(B=>`<option value="${B}" ${Number(S.gst_rate)===B?"selected":""}>${B}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=B=>{B.preventDefault(),S.quantity=Number(document.getElementById("qiQty").value||1),S.rate=Number(document.getElementById("qiRate").value||0),S.discount_rate=Number(document.getElementById("qiDisc").value||0),S.gst_rate=Number(document.getElementById("qiGst").value||0),z(),d()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{r=!r,d()},r&&(document.getElementById("qAddFieldBtn").onclick=()=>L({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=P=>{P.preventDefault(),o.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),z(),d()}}}),t.querySelectorAll(".q-del-af").forEach(P=>{P.onclick=()=>{o.additional_fields.splice(Number(P.dataset.idx),1),d()}}),document.getElementById("qEditNotesBtn").onclick=()=>L({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${s(o.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=P=>{P.preventDefault(),o.notes=document.getElementById("qNoteText").value.trim(),z(),d()}}}),document.getElementById("qBankBtn").onclick=()=>L({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${s(m.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${s(m.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${s(m.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${s(m.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async P=>{P.preventDefault(),await A("/api/business",{method:"PUT",body:JSON.stringify({...m,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),o.show_bank_details=!0,await e.reloadBoot(),z(),C("Bank details saved"),d()}}}),document.getElementById("qTermsInp").oninput=P=>{o.terms_conditions=P.target.value},document.getElementById("qSignBtn").onclick=()=>L({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${o.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=P=>{o.include_signature=P.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const P=await Se();if(!P)return;const $=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:P.dataBase64,folder:"signatures",filename:P.filename})});await A("/api/business",{method:"PUT",body:JSON.stringify({...m,signature_url:$.url})}),await e.reloadBoot(),C("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{z(),d()}}}),document.getElementById("qContactBtn").onclick=()=>L({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${s(o.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${s(o.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=P=>{P.preventDefault(),o.contact_person=document.getElementById("qCpName").value.trim(),o.contact_phone=document.getElementById("qCpPhone").value.trim(),z(),d()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(u)return;if(!o.customer_id)return C("Select a Buyer first");if(!o.items.length)return C("Add at least one item");u=!0;const P=document.getElementById("saveQuotationBtn");P&&(P.disabled=!0,P.textContent="Saving...");try{const $=[o.notes,o.contact_person?`Contact: ${o.contact_person}${o.contact_phone?` (${o.contact_phone})`:""}`:"",...o.additional_fields.map(x=>`${x.label}: ${x.value}`)].filter(Boolean).join(" | ");let S=o.number.trim();S&&o.prefix&&!S.startsWith(o.prefix)&&(S=`${o.prefix}${S}`);const B={customer_id:Number(o.customer_id),number:S||void 0,quotation_date:o.quotation_date,valid_until:o.valid_until||_e(o.quotation_date,15),place_of_supply:o.place_of_supply,status:o.status||"Pending",notes:$,terms_conditions:o.terms_conditions,items:o.items.map(x=>({product_id:Number(x.product_id),quantity:Number(x.quantity||1),unit:x.unit||"PCS",rate:Number(x.rate||0),discount_rate:Number(x.discount_rate||0),gst_rate:Number(x.gst_rate??18)}))};let _=i;i?(await A(`/api/quotations/${i}`,{method:"PUT",body:JSON.stringify(B)}),C("Quotation updated")):(_=(await A("/api/quotations",{method:"POST",body:JSON.stringify(B)})).id,C("Quotation saved — opening PDF Draft")),await e.reloadBoot(),await Ia(_,e,{onDone:()=>e.navigate("quotations")})}catch($){C($.message||"Could not save quotation")}finally{u=!1,P&&(P.disabled=!1,P.textContent=i?"Update Quotation":"Save Quotation")}}}d()}function Ha(t,e,n){var u;const a=((u=t.boot)==null?void 0:u.business)||{};let i=localStorage.getItem("nb_quotation_template")||"Classic";const l=document.createElement("div");l.className="ref-overlay-page";function r(){const c=se(e,a,"Quotation",i);l.innerHTML=`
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
            <button type="button" class="qs-tpl-card" data-tpl="${p}" style="text-align:center;background:#fff;border:2px solid ${i===p?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${i===p?"#31398c":"#334155"}">${p}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const o=l.querySelector("#qsPreviewScaler"),y=l.querySelector("#qsPreviewFrame");if(y&&o){const p=o.clientWidth||window.innerWidth-40,d=Math.min(.48,p/794);y.style.transform=`scale(${d})`,o.style.height=`${Math.round(920*d)}px`,y.srcdoc=c}l.querySelector("#qsBackBtn").onclick=()=>{l.remove(),n&&n()},l.querySelector("#qsHelpBtn").onclick=()=>{l.remove(),t.navigate("help-center")},l.querySelector("#qsGetItBtn").onclick=()=>Be(t,()=>r()),l.querySelector("#qsCustomiseBtn").onclick=()=>Be(t,()=>r()),l.querySelectorAll(".qs-tpl-card").forEach(p=>{p.onclick=()=>{i=p.dataset.tpl,localStorage.setItem("nb_quotation_template",i),C(`${i} Quotation template selected`),r()}})}document.body.appendChild(l),r()}function rn(t={}){let e=[];try{e=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{e=[]}return!e.length&&(t.bank_name||t.bank_details||t.upi_id)&&e.push({id:"default_biz",bank_name:t.bank_name||"Primary Business Account",account_holder:t.name||"",account_no:t.bank_account||"",ifsc:t.ifsc||"",upi_id:t.upi_id||"",branch:""}),e}function Wa(t,e){const n=rn(e).filter(a=>a.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...t}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function Ga(t,e){var i;const n=((i=t.boot)==null?void 0:i.business)||{},a=document.createElement("div");a.className="ref-overlay-page",a.innerHTML=`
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
        <input class="input" id="abHolder" value="${s(n.name||"")}" placeholder="Account Holder Name" style="height:50px;border-radius:8px">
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
    </div>`,document.body.appendChild(a),a.querySelector("#abBackBtn").onclick=()=>a.remove(),a.querySelector("#abSaveBtn").onclick=async()=>{const l=a.querySelector("#abBankName").value.trim();if(!l)return C("Bank name is required");const r={ifsc:a.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:l,account_holder:a.querySelector("#abHolder").value.trim(),account_no:a.querySelector("#abAccNo").value.trim(),upi_id:a.querySelector("#abUpi").value.trim(),branch:a.querySelector("#abBranch").value.trim()};Wa(r,n);try{const u=`Bank: ${r.bank_name}${r.account_no?` | A/C: ${r.account_no}`:""}${r.ifsc?` | IFSC: ${r.ifsc}`:""}`;await A("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:u,upi_id:r.upi_id||n.upi_id||""})}),await t.reloadBoot()}catch{}a.remove(),C("Bank account saved"),e&&e(r)}}async function Ot(t,e,n={}){var g;const a=n.partyType||"customer",i=a==="supplier",l=((g=e.boot)==null?void 0:g.business)||{};let r=[],u=[];try{const[v,m]=await Promise.all([A(`/api/payments?party_type=${a}`),A(i?"/api/purchases":"/api/invoices")]);r=v||[],u=m||[]}catch{}const o={prefix:"",number:String((r.length||0)+1),payment_date:G(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let y=!1;function p(v){return v?u.filter(m=>String(i?m.supplier_id:m.customer_id)===String(v)&&m.status!=="Cancelled").reduce((m,f)=>m+Math.max(0,Number(f.grand_total||0)-Number(f.paid_amount||0)),0):0}function d(){var w,E,F;const v=((w=e.boot)==null?void 0:w.business)||l,f=(i?((E=e.boot)==null?void 0:E.suppliers)||[]:((F=e.boot)==null?void 0:F.customers)||[]).find(k=>String(k.id)===String(o.customer_id)),h=p(o.customer_id),N=Math.max(0,Number(o.amount||0)),T=Math.max(0,N-h),P=h-N,$=rn(v),S=`${o.prefix||""}${o.number||"1"}`,B=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];t.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>${i?"Create Payment Made":"Create Receipt"}</h1>
        </div>
        ${f&&N>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${s(S)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${U(o.payment_date)}</span>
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
            ${f?'<button type="button" class="btn-pill-indigo" id="recPickBuyerBtn">🔄 Change</button>':""}
          </div>
          ${f?`
            <div style="margin-top:4px">
              <div class="fw-700" style="font-size:16px;color:#111827">${s(f.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${D(h)}</strong>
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
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${s(o.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${B.map(([k,q])=>{const j=o.mode===k;return`
                <button type="button" class="rec-mode-pill" data-mode="${k}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${j?"#31398c":"#cbd5e1"};background:${j?"#eef2ff":"#fff"};color:#111827;font-weight:${j?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${q}</span><span>${k}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${$.map(k=>{const q=`${k.bank_name}${k.account_no?` (${k.account_no.slice(-4)})`:""}`;return`<option value="${s(q)}" ${o.account===q?"selected":""}>${s(q)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${N>0?`
            ${T>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${D(T)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${D(N)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${o.notes?`📝 ${s(o.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${f||N>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${P<0?"#dc2626":"#15803d"}">${P<0?"↗":"↙"} ${D(Math.abs(P))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${i?"Save Payment Made":"Save Receipt"}
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>e.back(),document.getElementById("recPickBuyerBtn").onclick=()=>qe(e,k=>{o.customer_id=k.id,d()},{mode:i?"seller":"buyer"}),document.getElementById("recMetaBtn").onclick=()=>L({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">${i?"Payment Number":"Receipt Number"}</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${o.prefix?"":"selected"}>${i?"Ex: PM":"Ex: REC"}</option>
              <option value="${i?"PM-":"REC-"}" ${o.prefix===(i?"PM-":"REC-")?"selected":""}>${i?"PM-":"REC-"}</option>
              <option value="${i?"PV-":"PR-"}" ${o.prefix===(i?"PV-":"PR-")?"selected":""}>${i?"PV-":"PR-"}</option>
            </select>
            <input class="input" id="rmNum" value="${s(o.number)}" required>
          </div>
          <div class="field">
            <label>${i?"Payment Date":"Receipt Date"}</label>
            <input class="input" type="date" id="rmDate" value="${s(o.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=k=>{k.preventDefault(),o.prefix=document.getElementById("rmPrefix").value,o.number=document.getElementById("rmNum").value.trim()||o.number,o.payment_date=document.getElementById("rmDate").value||o.payment_date,z(),d()}}}),document.getElementById("recAmountInp").oninput=k=>{o.amount=k.target.value},document.getElementById("recAmountInp").onblur=()=>d(),t.querySelectorAll(".rec-mode-pill").forEach(k=>{k.onclick=()=>{o.mode=k.dataset.mode,d()}}),document.getElementById("recAccountSel").onchange=k=>{if(k.target.value==="__ADD_NEW__"){k.target.value=o.account,Ga(e,q=>{o.account=`${q.bank_name}${q.account_no?` (${q.account_no.slice(-4)})`:""}`,d()});return}o.account=k.target.value},document.getElementById("recAddNotesBtn").onclick=()=>L({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${s(o.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=k=>{k.preventDefault(),o.notes=document.getElementById("recNoteInp").value.trim(),z(),d()}}});const _=async()=>{var q;if(y)return;if(!o.customer_id)return C(i?"Select a Seller first":"Select a Buyer first");const k=Number(((q=document.getElementById("recAmountInp"))==null?void 0:q.value)||o.amount||0);if(!(k>0))return C("Enter Amount");y=!0;try{const j=u.find(Y=>String(i?Y.supplier_id:Y.customer_id)===String(o.customer_id)&&Number(Y.grand_total||0)-Number(Y.paid_amount||0)>0),W={party_type:a,party_id:Number(o.customer_id),amount:k,payment_date:o.payment_date,mode:o.mode,reference:`${o.prefix||""}${o.number||"1"}`,notes:[o.notes,o.account?`Account: ${o.account}`:""].filter(Boolean).join(" | "),document_id:j?Number(j.id):void 0};await A("/api/payments",{method:"POST",body:JSON.stringify(W)}),await e.reloadBoot(),C(i?"Payment Made saved":"Payment Receipt saved"),e.navigate(i?"payments-made":"payment-receipts")}catch(j){C(j.message||"Could not save receipt")}finally{y=!1}},x=document.getElementById("recTopSaveBtn");x&&(x.onclick=_);const I=document.getElementById("recSaveBtn");I&&(I.onclick=_)}d()}const Ja=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];function Va(t){var a;(a=document.getElementById("purCreatePickerBd"))==null||a.remove();const e=Math.max(0,Number(localStorage.getItem("nb_ai_scans_left")??10)),n=document.createElement("div");n.id="purCreatePickerBd",n.className="sheet-backdrop center",n.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),n.onclick=i=>{i.target===n&&n.remove()},n.querySelector("#purPickNewBtn").onclick=()=>{n.remove(),t.navigate("invoice-create",{invoiceType:"PurchaseInvoice"})},n.querySelector("#purPickScanBtn").onclick=async()=>{const i=await Se();if(i)try{const l=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:i.dataBase64,folder:"purchases",filename:i.filename})});localStorage.setItem("nb_ai_scans_left",String(Math.max(0,e-1))),n.remove(),C("Purchase bill attached — review & save"),t.navigate("invoice-create",{invoiceType:"PurchaseInvoice",attachmentUrl:l.url})}catch(l){C(l.message)}}}function Qa(t,e){let n="sort",a={...t};const i=document.createElement("div");i.className="ref-overlay-page";function l(){const r=[["sort","Sort by"],["date","Date"],["pay","Payment Status"],["doc","Document Status"]];let u="";n==="sort"?u=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([c,o])=>`
        <button type="button" class="sf-opt-btn ${a.sortBy===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.sortBy===c?"#f5c518":"transparent"};background:${a.sortBy===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${a.sortBy===c?"600":"400"};color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.sortBy===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.sortBy===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${o}</span>
        </button>`).join(""):n==="date"?u=Ja.map(c=>`
        <button type="button" class="sf-opt-btn ${a.dateRange===c.id?"active":""}" data-sfval="${c.id}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.dateRange===c.id?"#f5c518":"transparent"};background:${a.dateRange===c.id?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.dateRange===c.id?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.dateRange===c.id?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${c.label}</span>
        </button>`).join(""):n==="pay"?u=["All","Unpaid","Partial","Paid"].map(c=>`
        <button type="button" class="sf-opt-btn ${a.st===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.st===c?"#f5c518":"transparent"};background:${a.st===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.st===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.st===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${c}</span>
        </button>`).join(""):u=["Created","All"].map(c=>`
        <button type="button" class="sf-opt-btn ${a.docTab===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.docTab===c?"#f5c518":"transparent"};background:${a.docTab===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.docTab===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.docTab===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${c}</span>
        </button>`).join(""),i.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="sfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:128px;border-right:1px solid #e5e7eb;background:#fff">
          ${r.map(([c,o])=>`
            <button type="button" class="sf-cat-btn" data-cat="${c}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;font-weight:${n===c?"700":"400"};background:${n===c?"#fefce8":"#fff"};color:${n===c?"#111827":"#4b5563"}">${o}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${u}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="sfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="sfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,i.querySelector("#sfCloseBtn").onclick=()=>i.remove(),i.querySelectorAll(".sf-cat-btn").forEach(c=>{c.onclick=()=>{n=c.dataset.cat,l()}}),i.querySelectorAll(".sf-opt-btn").forEach(c=>{c.onclick=()=>{const o=c.dataset.sfval;n==="sort"?a.sortBy=o:n==="date"?a.dateRange=o:n==="pay"?a.st=o:a.docTab=o,l()}}),i.querySelector("#sfClearBtn").onclick=()=>{a={sortBy:"latest",dateRange:"all",st:"All",docTab:"Created"},i.remove(),e(a)},i.querySelector("#sfApplyBtn").onclick=()=>{i.remove(),e(a)}}document.body.appendChild(i),l()}async function Ya(t,e){let n="",a="All",i="all",l="latest",r="Created";async function u(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>e.back();const o=await A("/api/purchases");c(o)}function c(o){let y=o.filter(v=>!(a!=="All"&&String(v.status)!==a||!we(v.purchase_date,i)||n&&!String((v.number||"")+(v.supplier_name||"")+(v.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase())));y=[...y].sort((v,m)=>l==="oldest"?Number(v.id)-Number(m.id):l==="high"?Number(m.grand_total||0)-Number(v.grand_total||0):l==="low"?Number(v.grand_total||0)-Number(m.grand_total||0):Number(m.id)-Number(v.id));const p=!o.length&&!n&&a==="All"&&i==="all";t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="purSearchInp" value="${s(n)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="purFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          <button type="button" class="ref-chip ${r==="Created"?"active":""}" data-putab="Created">Created</button>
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
        `:y.length?y.map(v=>`
          <div class="ref-inv-card pur-row-card" data-id="${v.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(v.supplier_name||"Seller")}</div>
                <div class="text-xs muted" style="margin-top:3px">${s(v.number)}${v.supplier_invoice_number?` · Ref ${s(v.supplier_invoice_number)}`:""} · ${U(v.purchase_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${D(v.grand_total)}</div>
                <span class="${fe(v.status)}" style="margin-top:4px;display:inline-block">${s(v.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${D(v.paid_amount||0)}</span>
              <span>Due: ${D(Math.max(0,Number(v.grand_total)-Number(v.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>e.back(),document.getElementById("purSearchInp").oninput=v=>{n=v.target.value,c(o)},document.getElementById("purFilterBtn").onclick=()=>{Qa({sortBy:l,dateRange:i,st:a,docTab:r},v=>{l=v.sortBy,i=v.dateRange,a=v.st,r=v.docTab,c(o)})};const d=()=>Va(e);document.getElementById("purAddBtn").onclick=d;const g=document.getElementById("purEmptyCreateBtn");g&&(g.onclick=d),document.querySelectorAll(".pur-row-card").forEach(v=>{v.onclick=()=>{const m=y.find(f=>String(f.id)===v.dataset.id);m&&Za(m,u,e)}})}u()}function Za(t,e,n){const a=Math.max(0,Number(t.grand_total)-Number(t.paid_amount||0));L({title:`Purchase ${t.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${s(t.supplier_name)}</div>
        <div class="text-xs muted">Date: ${U(t.purchase_date)} · Vendor Ref: ${s(t.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${D(t.grand_total)}</strong> · Due: <strong style="color:#dc2626">${D(a)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${a<=0?"disabled":""}>${a<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{z(),xe("supplier",{party_id:t.supplier_id,document_id:t.id,amount:a||t.grand_total},e,n)},document.getElementById("purDetPrint").onclick=()=>{var l;const i={number:t.number,invoice_date:t.purchase_date,customer_name:t.supplier_name,taxable_total:t.taxable_total||t.grand_total,cgst_total:t.cgst_total||0,sgst_total:t.sgst_total||0,igst_total:t.igst_total||0,grand_total:t.grand_total,notes:t.notes,items:[{product_name:`Purchase Bill (${t.supplier_invoice_number||t.number})`,quantity:1,unit:"NOS",rate:t.taxable_total||t.grand_total,total:t.grand_total}]};ce(se(i,(l=n.boot)==null?void 0:l.business,"Purchase Invoice"),t.number)},document.getElementById("purDetDel").onclick=async()=>{await ke({title:"Delete Purchase",message:`Archive ${t.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/purchases/${t.id}`,{method:"DELETE"}),z(),C("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),e())}}})}async function Ka(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>e.back();const a=await A("/api/purchase-orders");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(i.supplier_name)}</div><div class="text-xs muted">${s(i.number)} · ${U(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${D(i.grand_total)}</div><span class="${fe(i.status)}">${s(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${i.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>e.back(),document.getElementById("poAddBtn").onclick=()=>Xa(n,e),t.querySelectorAll(".po-conv").forEach(i=>{i.onclick=async()=>{await A(`/api/purchase-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),C("Converted to Purchase & stock increased"),await e.reloadBoot(),n()}}),t.querySelectorAll(".po-del").forEach(i=>{i.onclick=async()=>{await A(`/api/purchase-orders/${i.dataset.id}`,{method:"DELETE"}),C("Moved to trash"),n()}})}n()}function Xa(t,e){var r,u,c;const n=((r=e.boot)==null?void 0:r.suppliers)||[],a=((u=e.boot)==null?void 0:u.products)||[],i={supplier_id:((c=n[0])==null?void 0:c.id)||"",order_date:G(),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].purchase_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function l(){L({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(i.supplier_id)?"selected":""}>${s(o.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${i.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((o,y)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${s(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${y}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${y}" type="number" step="0.01" min="1" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${y}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=o=>{i.supplier_id=o.target.value},document.getElementById("poDateInp").onchange=o=>{i.order_date=o.target.value},document.getElementById("poAddItemBtn").onclick=()=>Ze({title:"Add PO Product",items:a,labelFn:o=>o.name,subFn:o=>`Buy: ${D(o.purchase_price||0)}`,onSelect:o=>{i.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.purchase_price||0),gst_rate:Number(o.gst_rate??18)}),l()}}),document.querySelectorAll(".po-rem").forEach(o=>{o.onclick=()=>{i.items.length>1&&(i.items.splice(Number(o.dataset.idx),1),l())}}),document.querySelectorAll(".po-qty").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".po-rate").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("poForm").onsubmit=async o=>{o.preventDefault(),await A("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(i.supplier_id),order_date:i.order_date,items:i.items.map(y=>({product_id:Number(y.product_id),quantity:Number(y.quantity),rate:Number(y.rate),gst_rate:Number(y.gst_rate||18)}))})}),z(),C("Purchase Order saved"),t()}}})}l()}async function ei(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${X(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>e.back();const a=await A("/api/vendor-refund-vouchers");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(i.supplier_name||"-")}</div><div class="text-xs muted">${s(i.voucher_number)} · ${U(i.refund_date)} · ${s(i.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${D(i.amount)}</div><span class="${fe(i.status)}">${s(i.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${s(i.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${i.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>e.back(),t.querySelectorAll(".vr-del-btn").forEach(i=>{i.onclick=async()=>{await A(`/api/vendor-refund-vouchers/${i.dataset.id}`,{method:"DELETE"}),C("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var l;const i=((l=e.boot)==null?void 0:l.suppliers)||[];L({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${i.map(r=>`<option value="${r.id}">${s(r.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${G()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async r=>{r.preventDefault();const u=Object.fromEntries(new FormData(r.target).entries()),c=i.find(o=>String(o.id)===String(u.supplier_id));await A("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...u,supplier_name:(c==null?void 0:c.name)||""})}),z(),C("Vendor refund saved"),n()}}})}}n()}async function ti(t,e){let n="",a="all",i={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},l=[];async function r(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const[y,p]=await Promise.all([A("/api/expenses").catch(()=>[]),A("/api/expense-categories").catch(()=>[])]);l=(p||[]).map(d=>d.name),l.length||(l=["Office","Rent","Travel","Utilities","Salary","Freight","Marketing","Software","General"]),o(Array.isArray(y)?y:[])}function u(y){let p={...i};const d=document.createElement("div");d.className="ref-overlay-page";function g(m,f,h,N){const T=N===f;return`<button type="button" class="ef-pill" data-grp="${m}" data-val="${s(f)}" style="padding:8px 16px;border-radius:999px;font-size:14px;font-weight:${T?"600":"500"};background:${T?"#31398c":"#e2e8f0"};color:${T?"#fff":"#111827"}">${s(h)}</button>`}function v(){d.innerHTML=`
        <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
          <h2 style="margin:0;font-size:20px;font-weight:600">Filters</h2>
          <button type="button" id="efClearBtn" style="font-size:14px;font-weight:600;color:#31398c">Clear All</button>
        </div>
        <div class="ref-overlay-body" style="padding:68px 16px 88px;background:#fff">
          <div style="font-size:14px;color:#475569;margin-bottom:8px">Sort by</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
            ${g("sortBy","newest","Newest first",p.sortBy)}
            ${g("sortBy","oldest","Oldest first",p.sortBy)}
            ${g("sortBy","high","Amount: high to low",p.sortBy)}
            ${g("sortBy","low","Amount: low to high",p.sortBy)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Payment status</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${g("payStatus","Paid","Paid",p.payStatus)}
            ${g("payStatus","Unpaid","Unpaid",p.payStatus)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense type</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${g("expType","non_gst","Simple (Non-GST)",p.expType)}
            ${g("expType","gst","GST",p.expType)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Category</div>
          <select class="select" id="efCatSel" style="margin-bottom:18px;height:46px">
            <option value="All">All categories</option>
            ${l.map(m=>`<option value="${s(m)}" ${p.category===m?"selected":""}>${s(m)}</option>`).join("")}
          </select>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense date</div>
          <div class="row-2" style="margin-bottom:18px">
            <input class="input" type="date" id="efFrom" value="${s(p.from)}">
            <input class="input" type="date" id="efTo" value="${s(p.to)}">
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Amount</div>
          <div class="row-2">
            <input class="input" type="number" id="efMin" placeholder="Min" value="${s(p.minAmt)}">
            <input class="input" type="number" id="efMax" placeholder="Max" value="${s(p.maxAmt)}">
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="efApplyBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>
        </div>`,d.querySelectorAll(".ef-pill").forEach(m=>{m.onclick=()=>{const f=m.dataset.grp,h=m.dataset.val;f==="sortBy"?p.sortBy=h:p[f]=p[f]===h?"":h,v()}}),d.querySelector("#efCatSel").onchange=m=>{p.category=m.target.value},d.querySelector("#efFrom").onchange=m=>{p.from=m.target.value},d.querySelector("#efTo").onchange=m=>{p.to=m.target.value},d.querySelector("#efMin").oninput=m=>{p.minAmt=m.target.value},d.querySelector("#efMax").oninput=m=>{p.maxAmt=m.target.value},d.querySelector("#efClearBtn").onclick=()=>{i={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},d.remove(),o(y)},d.querySelector("#efApplyBtn").onclick=()=>{i=p,d.remove(),o(y)}}document.body.appendChild(d),v()}function c(y){const p=/\[GST\]/i.test(y.notes||"")||Number(y.gst_amount||0)>0;return`
      <div class="ref-inv-card exp-row-card" data-id="${y.id}">
        <div class="flex-between" style="align-items:flex-start">
          <div>
            <div class="fw-700" style="font-size:15px;color:#111827">${s(y.name||y.category||"Expense")}</div>
            <div class="text-xs muted" style="margin-top:3px">${s(y.category||"General")} · ${U(y.expense_date)}${y.vendor?` · ${s(y.vendor)}`:""}</div>
          </div>
          <div style="text-align:right">
            <div class="fw-700" style="font-size:15px;color:#ea580c">${D(y.amount)}</div>
            <span class="${fe(y.status||"Paid")}" style="margin-top:4px;display:inline-block">${s(y.status||"Paid")}</span>
          </div>
        </div>
        <div class="flex-between text-xs muted" style="margin-top:6px">
          <span>${p?"GST Expense":"Non-GST"} · ${s(y.payment_mode||"Cash")}</span>
          <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${y.id}">Delete</button>
        </div>
      </div>`}function o(y){let p=y.filter(f=>{const h=/\[GST\]/i.test(f.notes||"")||Number(f.gst_amount||0)>0;return!(i.category!=="All"&&f.category!==i.category||i.payStatus&&String(f.status||"Paid")!==i.payStatus||i.expType==="gst"&&!h||i.expType==="non_gst"&&h||i.from&&String(f.expense_date||"").slice(0,10)<i.from||i.to&&String(f.expense_date||"").slice(0,10)>i.to||i.minAmt!==""&&Number(f.amount||0)<Number(i.minAmt)||i.maxAmt!==""&&Number(f.amount||0)>Number(i.maxAmt)||n&&!((f.name||"")+" "+(f.category||"")+" "+(f.vendor||"")).toLowerCase().includes(n.toLowerCase()))});p=[...p].sort((f,h)=>i.sortBy==="oldest"?Number(f.id)-Number(h.id):i.sortBy==="high"?Number(h.amount||0)-Number(f.amount||0):i.sortBy==="low"?Number(f.amount||0)-Number(h.amount||0):Number(h.id)-Number(f.id));const d=!y.length&&!n&&i.category==="All"&&!i.payStatus&&!i.expType;let g="";if(d)g=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:86px 20px 24px;text-align:center">
          <div style="width:112px;height:112px;border-radius:50%;background:#1e6fb8;display:flex;align-items:center;justify-content:center;font-size:48px;color:#fff;box-shadow:0 8px 20px rgba(30,111,184,0.22)">👛</div>
          <div style="font-size:21px;font-weight:500;color:#475569;margin-top:18px">No expenses yet</div>
          <div style="font-size:13.5px;color:#64748b;margin-top:8px;max-width:270px;line-height:1.45">Record what your business spends and it will show up here.</div>
          <button type="button" class="btn btn-primary" id="expEmptyCreateBtn" style="margin-top:22px;padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
            <span>📝</span><span>Create Expense</span>
          </button>
        </div>`;else if(!p.length)g='<div class="section-card muted" style="text-align:center">No expenses match filter.</div>';else if(a==="category"||a==="vendor"){const f={};p.forEach(h=>{const N=a==="category"?h.category||"General":h.vendor||"Direct / No Seller";f[N]||(f[N]=[]),f[N].push(h)}),g=Object.entries(f).map(([h,N])=>`
        <div style="margin-top:10px">
          <div style="background:#eef2ff;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#31398c;display:flex;justify-content:space-between;margin-bottom:6px">
            <span>${s(h)}</span><span>${D(N.reduce((T,P)=>T+Number(P.amount||0),0))}</span>
          </div>
          ${N.map(c).join("")}
        </div>`).join("")}else g=p.map(c).join("");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="expSearchInp" value="${s(n)}" placeholder="Search Expenses">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="expFilterBtn" title="Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          ${[["all","All Expenses"],["category","Category Wise"],["vendor","Vendor Wise"]].map(([f,h])=>`
            <button type="button" class="ref-chip ${a===f?"active":""}" data-etab="${f}">${h}</button>
          `).join("")}
        </div>

        ${g}
      </div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const v=()=>jt(null,l,y.length+1,r,e);document.getElementById("expAddBtn").onclick=v;const m=document.getElementById("expEmptyCreateBtn");m&&(m.onclick=v),document.getElementById("expSearchInp").oninput=f=>{n=f.target.value,o(y)},document.getElementById("expFilterBtn").onclick=()=>u(y),t.querySelectorAll("[data-etab]").forEach(f=>{f.onclick=()=>{a=f.dataset.etab,o(y)}}),t.querySelectorAll(".exp-row-card").forEach(f=>{f.onclick=h=>{if(h.target.closest(".exp-del-btn"))return;const N=p.find(T=>String(T.id)===f.dataset.id);N&&jt(N,l,y.length+1,r,e)}}),t.querySelectorAll(".exp-del-btn").forEach(f=>{f.onclick=async()=>{await A(`/api/expenses/${f.dataset.id}`,{method:"DELETE"}),C("Moved to Restore Deleted Docs"),r()}})}r()}function jt(t,e,n,a,i){var d;let l=t&&/\[GST\]/i.test(t.notes||"")?"gst":"non_gst",r=!0;const u=(()=>{try{return JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{return[]}})(),c={voucher_no:t?`EXP${t.id}`:`EXP${n||1}`,expense_date:(t==null?void 0:t.expense_date)||G(),invoice_date:(t==null?void 0:t.expense_date)||G(),invoice_no:"",category:(t==null?void 0:t.category)||"",vendor:(t==null?void 0:t.vendor)||"",amount:t?String(t.amount||""):"",mark_paid:((t==null?void 0:t.status)||"Paid")==="Paid",payment_mode:(t==null?void 0:t.payment_mode)||"Cash",account:((d=u[0])==null?void 0:d.name)||"",payment_date:G(),items:[],add_charges:0,tds_tcs:0,discount:0,notes:((t==null?void 0:t.notes)||"").replace(/^\[GST\]\s*/i,""),attachment_url:""},o=document.createElement("div");o.className="ref-overlay-page";function y(){const g=c.items.reduce((v,m)=>v+Number(m.quantity||1)*Number(m.rate||0)*(1-Number(m.discount_rate||0)/100)*(1+Number(m.gst_rate||0)/100),0);return Math.max(0,g+Number(c.add_charges||0)-Number(c.tds_tcs||0)-Number(c.discount||0))}function p(){const g=[...new Set([...e||[],c.category].filter(Boolean))],v=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]],m=l==="gst"&&c.items.length?y():Number(c.amount||0);o.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ceBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${t?"Edit Expense":"Create Expense"}</h2>
        </div>
      </div>

      <div style="flex:1;overflow:auto;padding-top:56px;padding-bottom:84px;background:#f1f3f6">
        <div style="background:#f5c518;padding:6px 16px 12px;display:flex;align-items:center;gap:24px">
          ${[["non_gst","Non GST Expense"],["gst","GST Expense"]].map(([E,F])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;font-weight:500;color:#111827;cursor:pointer">
              <input type="radio" name="ceType" value="${E}" ${l===E?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${F}</span>
            </label>`).join("")}
        </div>

        <div class="ref-block">
          <button type="button" class="flex-between" id="ceMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:15px;font-weight:700;color:#31398c">${s(c.voucher_no)}</div>
              <div class="text-xs muted" style="margin-top:4px">📅 ${U(c.expense_date)}</div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>

          <div style="font-size:14px;font-weight:500;color:#475569;margin-top:6px">Category</div>
          <select class="select" id="ceCatSel" style="height:46px;border-radius:8px">
            <option value="">Select Category</option>
            ${g.map(E=>`<option value="${s(E)}" ${c.category===E?"selected":""}>${s(E)}</option>`).join("")}
          </select>

          ${l==="gst"?`
            <div class="row-2" style="margin-top:6px">
              <div class="field" style="margin:0"><label>Invoice Date</label><input class="input" type="date" id="ceInvDate" value="${s(c.invoice_date)}"></div>
              <div class="field" style="margin:0"><label>Invoice No.</label><input class="input" id="ceInvNo" value="${s(c.invoice_no)}" placeholder="Bill No."></div>
            </div>
          `:""}
        </div>

        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>👤</span><span>Seller Details</span></div>
            ${c.vendor?'<button type="button" class="btn-pill-indigo" id="ceSellerBtn">Change</button>':""}
          </div>
          ${c.vendor?`
            <div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:10px;background:#fffbeb;font-weight:600">${s(c.vendor)}</div>
          `:`
            <button type="button" class="btn-soft-yellow" id="ceSellerBtn" style="width:100%">+ Add Seller</button>
          `}
        </div>

        ${l==="gst"?`
          <div class="ref-block">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>📦</span><span>Items / Services ${c.items.length?`(${c.items.length})`:""}</span></div>
            ${c.items.map(E=>`
              <div class="flex-between" style="padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;font-size:13px">
                <span><strong>${s(E.name)}</strong> (${E.quantity} ${s(E.unit)})</span>
                <strong>${D(Number(E.quantity||1)*Number(E.rate||0)*(1+Number(E.gst_rate||0)/100))}</strong>
              </div>`).join("")}
            <button type="button" class="btn-soft-yellow" id="ceAddItemBtn" style="width:100%">+ Add Item</button>
          </div>
        `:""}

        <div class="ref-block">
          ${l==="non_gst"?`
            <div style="position:relative">
              <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700">₹</span>
              <input class="input" id="ceAmtInp" type="number" step="0.01" min="0" value="${s(c.amount)}" placeholder="Expense Amount" style="height:50px;padding-left:34px;border-radius:8px;font-size:15px">
            </div>
          `:""}

          <label style="display:flex;align-items:center;gap:10px;font-size:15.5px;font-weight:600;color:#111827;cursor:pointer">
            <input type="checkbox" id="cePaidChk" ${c.mark_paid?"checked":""} style="width:18px;height:18px;accent-color:#eab308">
            <span>Mark as Paid</span>
          </label>

          ${c.mark_paid?`
            <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
              ${v.map(([E,F])=>{const k=c.payment_mode===E;return`<button type="button" class="ce-mode-pill" data-mode="${E}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${k?"#31398c":"#cbd5e1"};background:${k?"#eef2ff":"#fff"};font-weight:${k?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0"><span>${F}</span><span>${E}</span></button>`}).join("")}
            </div>
            <select class="select" id="ceAccSel" style="height:48px;border-radius:8px">
              <option value="">Account</option>
              ${u.map(E=>`<option value="${s(E.name)}" ${c.account===E.name?"selected":""}>${s(E.name)}</option>`).join("")}
            </select>
            ${l==="gst"?`<div class="field" style="margin:0"><label>Payment Date</label><input class="input" type="date" id="cePayDate" value="${s(c.payment_date)}"></div>`:""}
          `:""}
        </div>

        ${l==="gst"?`
          <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
            <button type="button" class="btn-soft-yellow" id="ceAddChgBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.add_charges?`Charges: ${D(c.add_charges)}`:"+ Add Additional Charges"}</button>
            <button type="button" class="btn-soft-yellow" id="ceTdsBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.tds_tcs?`TDS/TCS: ${D(c.tds_tcs)}`:"+ Add TDS / TCS"}</button>
            <button type="button" class="btn-soft-yellow" id="ceDiscBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.discount?`Discount: ${D(c.discount)}`:"+ Add Expense Level Discount"}</button>
          </div>
        `:""}

        <div class="ref-block">
          <button type="button" id="ceOptToggle" style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span><span>${r?"⌃":"⌄"}</span>
          </button>
          ${r?`
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
              <button type="button" class="btn-pill-indigo" id="ceNotesBtn">${c.notes?"Edit":"+ Add"}</button>
            </div>
            <div style="padding:8px 0">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Expense Document</span></div>
              <button type="button" id="ceAttachBtn" style="width:92px;height:112px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;align-items:center;justify-content:center;overflow:hidden">
                ${c.attachment_url?`<img src="${s(ze(c.attachment_url))}" alt="Expense doc" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
              </button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ceSaveBtn" style="width:100%;min-height:48px;font-size:15.5px;font-weight:600;border-radius:10px">
          ${t?"Update Expense":`Save Expense${m>0?` (${D(m)})`:""}`}
        </button>
      </div>`,o.querySelector("#ceBackBtn").onclick=()=>o.remove(),o.querySelectorAll('input[name="ceType"]').forEach(E=>{E.onchange=()=>{E.checked&&(l=E.value,p())}}),o.querySelector("#ceCatSel").onchange=E=>{c.category=E.target.value},o.querySelector("#ceMetaBtn").onclick=()=>L({title:"Expense Voucher & Date",html:`<form id="ceMForm"><div class="row-2"><div class="field"><label>Voucher No</label><input class="input" name="v" value="${s(c.voucher_no)}"></div><div class="field"><label>Date</label><input class="input" type="date" name="d" value="${s(c.expense_date)}"></div></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("ceMForm").onsubmit=E=>{E.preventDefault(),c.voucher_no=E.target.v.value.trim()||c.voucher_no,c.expense_date=E.target.d.value||c.expense_date,z(),p()}}}),o.querySelector("#ceSellerBtn").onclick=()=>qe(i,E=>{c.vendor=E.name,p()},{mode:"seller"});const f=o.querySelector("#ceAddItemBtn");f&&(f.onclick=()=>Oe(i,c.items,E=>{c.items=E,p()}));const h=o.querySelector("#ceAmtInp");h&&(h.oninput=E=>{c.amount=E.target.value}),o.querySelector("#cePaidChk").onchange=E=>{c.mark_paid=E.target.checked,p()},o.querySelectorAll(".ce-mode-pill").forEach(E=>{E.onclick=()=>{c.payment_mode=E.dataset.mode,p()}});const N=o.querySelector("#ceAccSel");N&&(N.onchange=E=>{c.account=E.target.value});const T=o.querySelector("#ceInvDate");T&&(T.onchange=E=>{c.invoice_date=E.target.value});const P=o.querySelector("#ceInvNo");P&&(P.oninput=E=>{c.invoice_no=E.target.value});const $=o.querySelector("#cePayDate");$&&($.onchange=E=>{c.payment_date=E.target.value});const S=(E,F)=>{const k=window.prompt(E,String(c[F]||0));k!==null&&(c[F]=Number(k||0),p())},B=o.querySelector("#ceAddChgBtn");B&&(B.onclick=()=>S("Additional Charges (₹)","add_charges"));const _=o.querySelector("#ceTdsBtn");_&&(_.onclick=()=>S("TDS / TCS Amount (₹)","tds_tcs"));const x=o.querySelector("#ceDiscBtn");x&&(x.onclick=()=>S("Expense Level Discount (₹)","discount")),o.querySelector("#ceOptToggle").onclick=()=>{r=!r,p()};const I=o.querySelector("#ceNotesBtn");I&&(I.onclick=()=>{const E=window.prompt("Notes / Remarks",c.notes);E!==null&&(c.notes=E,p())});const w=o.querySelector("#ceAttachBtn");w&&(w.onclick=async()=>{const E=await Se();if(!E)return;const F=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:E.dataBase64,folder:"expenses",filename:E.filename})});c.attachment_url=F.url,C("Expense document attached"),p()}),o.querySelector("#ceSaveBtn").onclick=async()=>{var q;const E=l==="gst"&&c.items.length?y():Number(((q=o.querySelector("#ceAmtInp"))==null?void 0:q.value)||c.amount||0);if(!(E>0))return C("Enter Expense Amount");const F=c.category||"General",k={name:(t==null?void 0:t.name)||`${F}${c.vendor?` - ${c.vendor}`:""}`,category:F,amount:Number(E.toFixed(2)),expense_date:c.expense_date,payment_mode:c.payment_mode,vendor:c.vendor,status:c.mark_paid?"Paid":"Unpaid",notes:`${l==="gst"?"[GST] ":""}${c.notes||""}`.trim()};t?await A(`/api/expenses/${t.id}`,{method:"PUT",body:JSON.stringify(k)}):await A("/api/expenses",{method:"POST",body:JSON.stringify(k)}),o.remove(),C(t?"Expense updated":"Expense saved"),a()}}document.body.appendChild(o),p()}const Mt={stock_tax:"exclusive",stock_calc:"purchase",price_mode:"last",track_from:"invoice",wholesale_price:!0,scan_barcode:!1,secondary_units:!1,item_description:!0,mrp:!0,cess:!0,show_category:!0,module_type:"latest"};function dn(){try{return{...Mt,...JSON.parse(localStorage.getItem("nb_inventory_settings")||"{}")}}catch{return{...Mt}}}function ni(t){let e=dn();const n=document.createElement("div");n.className="ref-overlay-page";function a(r,u,c,o=""){const y=e[r]===u;return`
      <label style="display:flex;align-items:flex-start;gap:12px;padding:8px 0;cursor:pointer">
        <input type="radio" name="is_${r}" value="${u}" ${y?"checked":""} style="width:18px;height:18px;margin-top:2px;accent-color:#111827;flex-shrink:0">
        <div>
          <div style="font-size:14.5px;color:#334155;font-weight:500">${c}</div>
          ${o?`<div style="font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.4">${o}</div>`:""}
        </div>
      </label>`}function i(r,u,c){return`
      <div style="padding:12px 0;border-bottom:1px solid #f1f5f9">
        <div class="flex-between" style="gap:12px">
          <div style="font-size:15px;font-weight:500;color:#1e293b">${u}</div>
          <label class="switch"><input type="checkbox" class="inv-set-chk" data-key="${r}" ${e[r]?"checked":""}><span class="slider"></span></label>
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
    </div>`,document.body.appendChild(n),n.querySelector("#invSetBackBtn").onclick=()=>n.remove();const l=()=>{["stock_tax","stock_calc","price_mode","track_from","module_type"].forEach(r=>{const u=n.querySelector(`input[name="is_${r}"]:checked`);u&&(e[r]=u.value)}),n.querySelectorAll(".inv-set-chk").forEach(r=>{e[r.dataset.key]=r.checked}),localStorage.setItem("nb_inventory_settings",JSON.stringify(e)),C("Inventory Settings saved"),n.remove(),t&&t()};n.querySelector("#invSetTopSaveBtn").onclick=l,n.querySelector("#invSetFootSaveBtn").onclick=l}function Ut(t,e,n){let a="basic",i=e!=null&&e.hsn_sac&&String(e.hsn_sac).startsWith("99")?"Service":"Product";const l={name:(e==null?void 0:e.name)||"",description:(e==null?void 0:e.description)||"",hsn_sac:(e==null?void 0:e.hsn_sac)||"",sale_price:(e==null?void 0:e.sale_price)??"",primary_unit:(e==null?void 0:e.primary_unit)||"PCS",discount_rate:(e==null?void 0:e.discount_rate)??0,discount_type:"Percent",tax_inclusive:!1,gst_rate:(e==null?void 0:e.gst_rate)??18,cess_rate:(e==null?void 0:e.cess_rate)??0,purchase_price:(e==null?void 0:e.purchase_price)??0,purchase_tax_mode:"Exclusive GST",wholesale_price:(e==null?void 0:e.wholesale_price)??0,min_wholesale_qty:(e==null?void 0:e.min_wholesale_qty)??0,maintain_stock:Number((e==null?void 0:e.current_stock)||0)>0,opening_stock:(e==null?void 0:e.current_stock)??0,category:(e==null?void 0:e.category)||"",secondary_unit:!1,image_url:(e==null?void 0:e.image_url)||""},r=document.createElement("div");r.className="ref-overlay-page";function u(){const o=Number(l.sale_price||0),y=Number(l.discount_rate||0),p=l.discount_type==="Percent"?o*y/100:y,d=Math.max(0,o-p),g=Number(l.gst_rate||0),v=Number(l.cess_rate||0),m=l.tax_inclusive&&g>0?d/(1+g/100):d,f=m*(1+(g+v)/100);return{sp:o,taxable:m,total:f}}function c(){const o=u();if(r.innerHTML=`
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
              <input type="radio" name="ipKind" value="${p}" ${i===p?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${p}</span>
            </label>`).join("")}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
          <button type="button" class="ip-tab-btn" data-tab="basic" style="padding:12px;font-size:14px;font-weight:${a==="basic"?"700":"500"};background:${a==="basic"?"#fef9e7":"#f8fafc"};border-bottom:${a==="basic"?"2.5px solid #eab308":"none"};color:${a==="basic"?"#111827":"#64748b"}">Basic Details</button>
          <button type="button" class="ip-tab-btn" data-tab="optional" style="padding:12px;font-size:14px;font-weight:${a==="optional"?"700":"500"};background:${a==="optional"?"#fef9e7":"#f8fafc"};border-bottom:${a==="optional"?"2.5px solid #eab308":"none"};color:${a==="optional"?"#111827":"#64748b"}">Optional Details</button>
        </div>

        ${a==="basic"?`
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Name</div>
            <input id="ipName" value="${s(l.name)}" placeholder="Enter product / service name" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Description</div>
            <input id="ipDesc" value="${s(l.description)}" placeholder="Optional description" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;justify-content:space-between">
            <div style="flex:1">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">${i==="Service"?"SAC":"HSN"}</div>
              <input id="ipHsn" value="${s(l.hsn_sac)}" placeholder="${i==="Service"?"SAC code":"HSN code"}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <span style="font-size:18px;color:#94a3b8">🔍</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Sale Price</div>
              <input id="ipSale" type="number" step="0.01" value="${s(l.sale_price)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Unit</div>
              <select id="ipUnit" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0;background:transparent">
                ${at.map(p=>`<option ${p===l.primary_unit?"selected":""}>${p}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total</span><span>${D(o.sp)}</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Discount</div>
              <input id="ipDisc" type="number" step="0.01" value="${s(l.discount_rate)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipDiscType" style="width:100%;border:0;outline:none;font-size:15px;padding:14px 0 4px;background:transparent">
                <option value="Percent" ${l.discount_type==="Percent"?"selected":""}>Percent</option>
                <option value="Amount" ${l.discount_type==="Amount"?"selected":""}>Amount</option>
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:center;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Taxable amount</span><span>${D(o.taxable)}</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
            <span style="font-size:14px;color:${l.tax_inclusive?"#31398c":"#64748b"};font-weight:${l.tax_inclusive?"700":"400"}">Tax Inclusive</span>
            <label class="switch"><input type="checkbox" id="ipTaxInc" ${l.tax_inclusive?"":"checked"}><span class="slider"></span></label>
            <span style="font-size:14px;color:${l.tax_inclusive?"#64748b":"#31398c"};font-weight:${l.tax_inclusive?"400":"700"}">Tax Exclusive</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;padding:12px 16px;align-items:center">
            <div style="font-size:14.5px;font-weight:600;color:#111827">GST (%)</div>
            <select id="ipGst" style="width:100%;border:0;outline:none;font-size:14.5px;background:transparent">
              ${je.map(p=>`<option value="${p}" ${Number(l.gst_rate)===p?"selected":""}>${p===0?"Not Applicable / 0%":`${p}%`}</option>`).join("")}
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569">CESS (%)</div>
              <input id="ipCess" type="number" step="0.01" value="${s(l.cess_rate)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:16px;font-size:14px;color:#334155">Percent Wise</div>
          </div>
          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total Amount</span><span>${D(o.total)}</span>
          </div>
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Purchase Price</div>
              <input id="ipPurch" type="number" step="0.01" value="${s(l.purchase_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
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
              <input id="ipWhole" type="number" step="0.01" value="${s(l.wholesale_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Min. Wholesale Qty.</div>
              <input id="ipMinWhole" type="number" step="0.01" value="${s(l.min_wholesale_qty)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Maintain Stock</strong>
            <label class="switch"><input type="checkbox" id="ipMaintStk" ${l.maintain_stock?"checked":""}><span class="slider"></span></label>
          </div>
          ${l.maintain_stock?`
            <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Opening / Current Stock</div>
              <input id="ipOpenStk" type="number" step="0.01" value="${s(l.opening_stock)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          `:""}
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Category</div>
            <input id="ipCat" value="${s(l.category)}" placeholder="e.g. Electronics, General" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Use Secondary Unit?</strong>
            <label class="switch"><input type="checkbox" id="ipSecUnit" ${l.secondary_unit?"checked":""}><span class="slider"></span></label>
          </div>
          <div style="padding:16px">
            <div style="font-size:15px;color:#475569;margin-bottom:12px">Product Photo</div>
            <button type="button" id="ipPhotoBtn" style="width:96px;height:96px;border-radius:14px;border:1px solid #cbd5e1;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;color:#475569;overflow:hidden">
              ${l.image_url?`<img src="${s(l.image_url)}" alt="Product" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:22px">🖼</span><span>Add Photo</span>'}
            </button>
          </div>
        `}
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ipFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
      </div>`,r.querySelector("#ipBackBtn").onclick=()=>r.remove(),r.querySelectorAll('input[name="ipKind"]').forEach(p=>{p.onchange=()=>{p.checked&&(i=p.value,c())}}),r.querySelectorAll(".ip-tab-btn").forEach(p=>{p.onclick=()=>{a=p.dataset.tab,c()}}),a==="basic")r.querySelector("#ipName").oninput=p=>{l.name=p.target.value},r.querySelector("#ipDesc").oninput=p=>{l.description=p.target.value},r.querySelector("#ipHsn").oninput=p=>{l.hsn_sac=p.target.value},r.querySelector("#ipSale").oninput=p=>{l.sale_price=p.target.value},r.querySelector("#ipSale").onblur=()=>c(),r.querySelector("#ipUnit").onchange=p=>{l.primary_unit=p.target.value},r.querySelector("#ipDisc").oninput=p=>{l.discount_rate=p.target.value},r.querySelector("#ipDisc").onblur=()=>c(),r.querySelector("#ipDiscType").onchange=p=>{l.discount_type=p.target.value,c()},r.querySelector("#ipTaxInc").onchange=p=>{l.tax_inclusive=!p.target.checked,c()},r.querySelector("#ipGst").onchange=p=>{l.gst_rate=p.target.value,c()},r.querySelector("#ipCess").oninput=p=>{l.cess_rate=p.target.value},r.querySelector("#ipCess").onblur=()=>c();else{r.querySelector("#ipPurch").oninput=d=>{l.purchase_price=d.target.value},r.querySelector("#ipPurchMode").onchange=d=>{l.purchase_tax_mode=d.target.value},r.querySelector("#ipWhole").oninput=d=>{l.wholesale_price=d.target.value},r.querySelector("#ipMinWhole").oninput=d=>{l.min_wholesale_qty=d.target.value},r.querySelector("#ipMaintStk").onchange=d=>{l.maintain_stock=d.target.checked,c()};const p=r.querySelector("#ipOpenStk");p&&(p.oninput=d=>{l.opening_stock=d.target.value}),r.querySelector("#ipCat").oninput=d=>{l.category=d.target.value},r.querySelector("#ipSecUnit").onchange=d=>{l.secondary_unit=d.target.checked},r.querySelector("#ipPhotoBtn").onclick=async()=>{const d=await Se();if(!d)return;const g=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:d.dataBase64,folder:"products",filename:d.filename})});l.image_url=g.url,C("Product photo uploaded"),c()}}const y=async()=>{if(!String(l.name||"").trim())return C("Enter Item Name");const p={name:l.name.trim(),description:l.description,hsn_sac:l.hsn_sac,sale_price:Number(l.sale_price||0),purchase_price:Number(l.purchase_price||0),primary_unit:l.primary_unit||"PCS",gst_rate:Number(l.gst_rate||0),opening_stock:l.maintain_stock?Number(l.opening_stock||0):0,category:l.category||""};e?(await A(`/api/products/${e.id}`,{method:"PUT",body:JSON.stringify(p)}),C("Product updated")):(await A("/api/products",{method:"POST",body:JSON.stringify(p)}),C("Product added")),await t.reloadBoot(),r.remove(),n&&n()};r.querySelector("#ipTopSaveBtn").onclick=y,r.querySelector("#ipFootSaveBtn").onclick=y}document.body.appendChild(r),c()}async function ai(t,e){let n="",a="all",i="az",l="all";async function r(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body">${X(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>e.back();const p=await A("/api/products").catch(()=>{var d;return((d=e.boot)==null?void 0:d.products)||[]});y(Array.isArray(p)?p:[])}function u(p){let d=i,g=l;L({title:"",html:`
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <strong style="font-size:18px;color:#1e293b">Sort &amp; Filters</strong>
          <button type="button" id="isfClearBtn" style="font-size:14px;color:#dc2626;font-weight:500">Clear all</button>
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:8px">Sort Items by</div>
        <div style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
          ${[["az","Item name - A to Z"],["za","Item name - Z to A"],["qty_asc","Quantity - Low to High"],["qty_desc","Quantity - High to Low"]].map(([v,m])=>`
            <label style="display:flex;align-items:center;gap:12px;font-size:15px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfSort" value="${v}" ${d===v?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${m}</span>
            </label>`).join("")}
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:10px">Filter Items by</div>
        <div style="display:flex;align-items:center;gap:18px;margin-bottom:18px">
          ${[["all","All"],["in","In Stock"],["out","Out of Stock"]].map(([v,m])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfStock" value="${v}" ${g===v?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${m}</span>
            </label>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" id="isfApplyBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>`,onOpen:()=>{document.querySelectorAll('input[name="isfSort"]').forEach(v=>{v.onchange=()=>{v.checked&&(d=v.value)}}),document.querySelectorAll('input[name="isfStock"]').forEach(v=>{v.onchange=()=>{v.checked&&(g=v.value)}}),document.getElementById("isfClearBtn").onclick=()=>{i="az",l="all",z(),y(p)},document.getElementById("isfApplyBtn").onclick=()=>{i=d,l=g,z(),y(p)}}})}function c(p,d){const g=Math.max(0,Number(p.current_stock||0)),v=d.stock_calc==="sale"?Number(p.sale_price||0):Number(p.purchase_price||0),m=d.stock_tax==="inclusive"?1+Number(p.gst_rate||0)/100:1;return g*v*m}function o(p,d){const g=Number(p.current_stock||0),v=c(p,d);return`
      <div style="padding:14px 4px;border-bottom:1px solid #e2e8f0">
        <div class="flex-between" style="margin-bottom:10px">
          <div style="font-size:16px;font-weight:500;color:#1e293b">${s(p.name)}</div>
          <button type="button" class="invt-more-btn" data-id="${p.id}" style="background:#f1f5f9;border-radius:8px;padding:4px 10px;font-size:16px;color:#334155">•••</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px">
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Qty</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${g.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Value</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${v===0?"0":v.toFixed(1)}</div>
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
      </div>`}function y(p){const d=dn();let g=p.filter(m=>{const f=Number(m.current_stock||0);return!(l==="in"&&f<=0||l==="out"&&f>0||n&&!String((m.name||"")+(m.sku||"")+(m.hsn_sac||"")+(m.category||"")).toLowerCase().includes(n.toLowerCase()))});g=[...g].sort((m,f)=>i==="za"?String(f.name||"").localeCompare(String(m.name||"")):i==="qty_asc"?Number(m.current_stock||0)-Number(f.current_stock||0):i==="qty_desc"?Number(f.current_stock||0)-Number(m.current_stock||0):String(m.name||"").localeCompare(String(f.name||"")));let v="";if(!g.length)v='<div class="section-card muted" style="text-align:center;margin-top:16px">No products found. Tap <strong>+</strong> to add an item.</div>';else if(a==="category"){const m={};g.forEach(f=>{const h=(f.category||"").trim()||"Uncategorized";m[h]||(m[h]=[]),m[h].push(f)}),v=Object.entries(m).map(([f,h])=>`
        <div style="margin-top:12px">
          <div style="background:#f1f5f9;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;display:flex;justify-content:space-between">
            <span>${s(f)}</span><span>${h.length}</span>
          </div>
          ${h.map(N=>o(N,d)).join("")}
        </div>`).join("")}else v=g.map(m=>o(m,d)).join("");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding-bottom:96px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px">
            <span>🔍</span>
            <input id="invtSearch" value="${s(n)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invtFilterBtn" title="Sort & Filters" style="font-size:20px;color:#334155">⏷</button>
        </div>

        <div style="display:flex;justify-content:center;margin:12px 0 6px">
          <div style="display:inline-grid;grid-template-columns:1fr 1fr;border:1px solid #334155;border-radius:4px;overflow:hidden">
            <button type="button" class="invt-seg-btn" data-vtab="all" style="padding:7px 20px;font-size:13px;font-weight:500;background:${a==="all"?"#262626":"#fff"};color:${a==="all"?"#fff":"#334155"}">All Items</button>
            <button type="button" class="invt-seg-btn" data-vtab="category" style="padding:7px 20px;font-size:13px;font-weight:500;background:${a==="category"?"#262626":"#fff"};color:${a==="category"?"#fff":"#334155"}">Category Wise</button>
          </div>
        </div>

        ${v}
      </div>
      <button type="button" id="invtFabBtn" style="position:fixed;right:20px;bottom:76px;width:54px;height:54px;border-radius:50%;background:#f5d04c;color:#111827;font-size:28px;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;z-index:20" aria-label="Add Product">+</button>`,document.getElementById("invtBackBtn").onclick=()=>e.back(),document.getElementById("invtGearBtn").onclick=()=>ni(()=>y(p)),document.getElementById("invtFilterBtn").onclick=()=>u(p),document.getElementById("invtSearch").oninput=m=>{n=m.target.value,y(p)},t.querySelectorAll(".invt-seg-btn").forEach(m=>{m.onclick=()=>{a=m.dataset.vtab,y(p)}}),document.getElementById("invtFabBtn").onclick=()=>Ut(e,null,r),t.querySelectorAll(".invt-more-btn").forEach(m=>{m.onclick=()=>{const f=p.find(h=>String(h.id)===m.dataset.id);f&&L({title:f.name,html:`
            <div style="display:flex;flex-direction:column;gap:8px">
              <button type="button" class="btn btn-outline" id="pmEditBtn">Edit Product</button>
              <button type="button" class="btn btn-outline" id="pmAdjBtn">Adjust Stock</button>
              <button type="button" class="btn btn-danger" id="pmDelBtn">Delete Product</button>
            </div>`,onOpen:()=>{document.getElementById("pmEditBtn").onclick=()=>{z(),Ut(e,f,r)},document.getElementById("pmAdjBtn").onclick=()=>{z(),L({title:`Adjust Stock — ${f.name}`,html:`<form id="adjForm">
                  <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
                  <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
                  <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
                </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async h=>{h.preventDefault();const N=Object.fromEntries(new FormData(h.target).entries());await A("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(f.id),quantity_change:Number(N.qty),notes:N.reason})}),z(),C("Stock updated"),await e.reloadBoot(),r()}}})},document.getElementById("pmDelBtn").onclick=async()=>{await ke({title:"Delete Product",message:`Delete ${f.name}?`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/products/${f.id}`,{method:"DELETE"}),z(),C("Product deleted"),await e.reloadBoot(),r())}}})}})}r()}function Ge(t){let e=[];try{e=JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{e=[]}if(!Array.isArray(e)||!e.length){e=[{id:"cash_default",name:"Cash",type:"CASH",group:"cash_bank",balance:0}];try{JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]").forEach((a,i)=>{e.push({id:`bank_${i}_${a.account_no||i}`,name:a.bank_name||"Bank Account",type:a.account_no?`A/C ••••${String(a.account_no).slice(-4)}`:"BANK",group:"cash_bank",balance:0})})}catch{}t!=null&&t.bank_details&&e.length===1&&e.push({id:"bank_biz",name:String(t.bank_details).split(`
`)[0].slice(0,28)||"Bank Account",type:"BANK",group:"cash_bank",balance:0}),localStorage.setItem("nb_ledger_accounts",JSON.stringify(e))}return e}function Ht(t){localStorage.setItem("nb_ledger_accounts",JSON.stringify(t))}async function ii(t,e){let n="parties",a="debtors",i="cash_bank",l="",r=[],u=[],c=Number(localStorage.getItem("nb_ledger_vseq")||"1");async function o(){const[h,N]=await Promise.all([A("/api/invoices").catch(()=>[]),A("/api/purchases").catch(()=>[])]);r=Array.isArray(h)?h:[],u=Array.isArray(N)?N:[]}function y(){var P,$;const h=(((P=e.boot)==null?void 0:P.customers)||[]).map(S=>{const B=r.filter(_=>String(_.customer_id)===String(S.id)&&_.status!=="Cancelled").reduce((_,x)=>_+Math.max(0,Number(x.grand_total||0)-Number(x.paid_amount||0)),0);return{id:S.id,partyType:"customer",name:S.name,roleLabel:"Receivable",balance:B}}),N=((($=e.boot)==null?void 0:$.suppliers)||[]).map(S=>{const B=u.filter(_=>String(_.supplier_id)===String(S.id)&&_.status!=="Cancelled").reduce((_,x)=>_+Math.max(0,Number(x.grand_total||0)-Number(x.paid_amount||0)),0);return{id:S.id,partyType:"supplier",name:S.name,roleLabel:"Payable",balance:B}});return(a==="debtors"?h:a==="creditors"?N:[...h,...N]).filter(S=>!l||String(S.name||"").toLowerCase().includes(l.toLowerCase()))}function p(h){const N=document.createElement("div");N.className="ref-overlay-page",N.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="pldBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">${s(h.name)}</h2>
        </div>
        <button type="button" id="pldPrintBtn" class="btn btn-sm btn-dark">Print</button>
      </div>
      <div id="pldBody" class="ref-overlay-body" style="padding:68px 14px 24px">${X(2)}</div>`,document.body.appendChild(N),N.querySelector("#pldBackBtn").onclick=()=>N.remove(),A(`/api/ledger?party_type=${h.partyType}&party_id=${h.id}`).catch(()=>({entries:[]})).then(T=>{const P=T.entries||T.rows||(Array.isArray(T)?T:[]),$=P.reduce((x,I)=>x+Number(I.debit_amount??I.debit??0),0),S=P.reduce((x,I)=>x+Number(I.credit_amount??I.credit??0),0),B=T.closing_balance??h.balance??0,_=N.querySelector("#pldBody");_.innerHTML=`
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px;margin-bottom:12px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>${h.roleLabel}</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong>${D($)}</strong>
            <strong>${D(S)}</strong>
            <strong style="color:#f5c518">${D(B)}</strong>
          </div>
        </section>
        ${P.length?P.map(x=>{const I=Number(x.debit_amount??x.debit??0),w=Number(x.credit_amount??x.credit??0);return`
            <div class="doc-card" style="margin-bottom:8px">
              <div class="doc-card-top">
                <div><div class="fw-700">${s(x.transaction_type||x.particulars||"Entry")}</div><div class="text-xs muted">${U(x.entry_date||x.date)} ${x.voucher_no?`· ${s(x.voucher_no)}`:""}</div></div>
                <div style="text-align:right">
                  ${I?`<div class="text-xs" style="color:#16a34a">Dr ${D(I)}</div>`:""}
                  ${w?`<div class="text-xs" style="color:#dc2626">Cr ${D(w)}</div>`:""}
                  ${x.balance!==void 0?`<div class="fw-700 text-xs">Bal ${D(x.balance)}</div>`:""}
                </div>
              </div>
            </div>`}).join(""):`<div class="section-card muted" style="text-align:center">No ledger entries yet for ${s(h.name)}.</div>`}`,N.querySelector("#pldPrintBtn").onclick=()=>{var I;const x={number:`LEDGER-${h.id}`,invoice_date:G(),customer_name:h.name,taxable_total:B,grand_total:B,items:P.length?P.map(w=>({product_name:`${U(w.entry_date||w.date)} · ${w.transaction_type||w.particulars||"Entry"}`,quantity:1,unit:"-",rate:Number(w.debit_amount??w.debit??0)||Number(w.credit_amount??w.credit??0),total:Number(w.balance??0)})):[{product_name:`${h.roleLabel} Balance`,quantity:1,unit:"-",rate:B,total:B}]};ce(se(x,(I=e.boot)==null?void 0:I.business,"Party Ledger Statement"),`Ledger-${h.name}`)}})}function d(h){var _;const N=Ge((_=e.boot)==null?void 0:_.business),T=h==="add"?"Add Money":h==="withdraw"?"Withdraw Money":"Contra Entry (Bank/Cash Transfer)",P=h==="add"?"Add Money":h==="withdraw"?"Withdraw Money":"Transfer",$=h==="add"?"₹↙":h==="withdraw"?"₹↗":"⇄",S=String(c),B=document.createElement("div");B.className="ref-overlay-page",B.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" id="atCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:18px;font-weight:500">${T}</h2>
        </div>
      </div>
      <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#f1f3f6">
        <div style="background:#fff;border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;margin-bottom:12px">
          <div><div style="font-size:12px;color:#64748b">Voucher Number</div><div style="font-size:15px;font-weight:600;margin-top:4px">${S}</div></div>
          <div style="text-align:right"><div style="font-size:12px;color:#64748b">Date</div><div style="font-size:15px;font-weight:600;margin-top:4px">📅 ${U(G())}</div></div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:14px;margin-bottom:12px">
          <div class="ref-outline-field">
            <label>${h==="add"?"Add Money In":h==="withdraw"?"Withdraw Money From":"Transfer Money from"}</label>
            <select id="atAccFrom"><option value="">Select Account</option>${N.map(x=>`<option value="${x.id}">${s(x.name)} (${D(x.balance)})</option>`).join("")}</select>
          </div>
          ${h==="contra"?`
            <div class="ref-outline-field">
              <label>Transfer Money to</label>
              <select id="atAccTo"><option value="">Select Account</option>${N.map(x=>`<option value="${x.id}">${s(x.name)} (${D(x.balance)})</option>`).join("")}</select>
            </div>`:""}
          <div class="ref-outline-field">
            <label>${h==="add"?"Add Amount":h==="withdraw"?"Withdrawal Amount":"Transfer Amount"}</label>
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
          <span>${$}</span><span>${P}</span>
        </button>
      </div>`,document.body.appendChild(B),B.querySelector("#atCloseBtn").onclick=()=>B.remove(),B.querySelector("#atSaveBtn").onclick=()=>{var k;const x=B.querySelector("#atAccFrom").value,I=h==="contra"?B.querySelector("#atAccTo").value:"",w=Number(B.querySelector("#atAmt").value||0);if(!x)return C("Select an account");if(h==="contra"&&(!I||I===x))return C("Select a different destination account");if(!(w>0))return C("Enter valid amount");const E=Ge((k=e.boot)==null?void 0:k.business),F=E.find(q=>q.id===x);if(F){if(h==="add")F.balance=Number(F.balance||0)+w;else if(h==="withdraw")F.balance=Number(F.balance||0)-w;else{const q=E.find(j=>j.id===I);if(!q)return;F.balance=Number(F.balance||0)-w,q.balance=Number(q.balance||0)+w}Ht(E),c+=1,localStorage.setItem("nb_ledger_vseq",String(c)),B.remove(),C(`${P} recorded`),f()}}}function g(){L({title:"",html:`
        <div style="text-align:center;font-size:15px;color:#475569;margin-bottom:14px">Select the Account Type you want to add</div>
        <button type="button" id="addBankAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;margin-bottom:10px">
          <span>🏛</span><span>Add Bank Account</span>
        </button>
        <button type="button" id="addCashAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500">
          <span>💵</span><span>Add Cash Account</span>
        </button>`,onOpen:()=>{const h=N=>{L({title:N==="bank"?"Add Bank Account":"Add Cash Account",html:`<form id="newAccForm">
              <div class="field"><label>${N==="bank"?"Bank Name":"Cash Account Name"}</label><input class="input" name="name" required placeholder="${N==="bank"?"e.g. HDFC Bank":"e.g. Petty Cash"}"></div>
              ${N==="bank"?'<div class="field"><label>Account Number</label><input class="input" name="acc_no" placeholder="Optional"></div>':""}
              <div class="field"><label>Opening Balance (₹)</label><input class="input" name="balance" type="number" step="0.01" value="0"></div>
              <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
            </form>`,onOpen:()=>{document.getElementById("newAccForm").onsubmit=T=>{var S;T.preventDefault();const P=Object.fromEntries(new FormData(T.target).entries()),$=Ge((S=e.boot)==null?void 0:S.business);$.push({id:`${N}_${Date.now()}`,name:P.name.trim(),type:N==="bank"?P.acc_no?`A/C ••••${P.acc_no.slice(-4)}`:"BANK":"CASH",group:i,balance:Number(P.balance||0)}),Ht($),z(),C("Account added"),f()}}})};document.getElementById("addBankAccOptBtn").onclick=()=>{z(),h("bank")},document.getElementById("addCashAccOptBtn").onclick=()=>{z(),h("cash")}}})}function v(h,N,T=""){var S;const P=y().filter(B=>N||B.balance!==0);if(h==="csv"){const B=["Party Name,Type,Balance",...P.map(I=>`"${String(I.name).replace(/"/g,'""')}",${I.roleLabel},${I.balance.toFixed(2)}`)].join(`
`),_=new Blob([B],{type:"text/csv;charset=utf-8;"}),x=document.createElement("a");x.href=URL.createObjectURL(_),x.download=`nestbooks_ledger_${G()}.csv`,x.click(),C(T?`CSV ready for ${T}`:"Ledger CSV downloaded");return}const $={number:`LEDGER-${G()}`,invoice_date:G(),customer_name:T?`Ledger Report (${T})`:"Party Ledger Summary",taxable_total:P.reduce((B,_)=>B+_.balance,0),grand_total:P.reduce((B,_)=>B+_.balance,0),items:P.length?P.map(B=>({product_name:`${B.name} (${B.roleLabel})`,quantity:1,unit:"-",rate:B.balance,total:B.balance})):[{product_name:"No parties",quantity:1,unit:"-",rate:0,total:0}]};ce(se($,(S=e.boot)==null?void 0:S.business,"Ledger Summary"),`Ledger_${G()}`)}function m(h){let N="pdf";L({title:"",html:`
        <div class="flex-between" style="margin-bottom:14px">
          <strong style="font-size:19px;color:#111827">${h==="send"?"Send Ledger":"Download Ledger"}</strong>
          <button type="button" id="ldShCloseBtn" style="background:#f1f5f9;width:30px;height:30px;border-radius:50%;font-size:16px">✕</button>
        </div>
        ${h==="send"?`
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
        ${h==="download"?`
          <div class="flex-between" style="margin-bottom:16px;gap:12px">
            <div>
              <div style="font-size:14.5px;font-weight:600;color:#111827">Include zero balance parties</div>
              <div class="text-xs muted">Parties with no outstanding amount will be added</div>
            </div>
            <label class="switch"><input type="checkbox" id="ldZeroChk" checked><span class="slider"></span></label>
          </div>`:""}
        <button type="button" class="btn btn-primary" id="ldGoBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">${h==="send"?"Send":"Download"}</button>`,onOpen:()=>{document.getElementById("ldShCloseBtn").onclick=()=>z(),document.querySelectorAll(".ld-fmt-card").forEach(T=>{T.onclick=()=>{N=T.dataset.fmt,document.querySelectorAll(".ld-fmt-card").forEach(P=>{const $=P.dataset.fmt===N;P.style.border=$?"1.5px solid #31398c":"1px solid #e2e8f0";const S=P.querySelector(".ld-fmt-dot");S.style.borderColor=$?"#31398c":"#94a3b8",S.innerHTML=$?'<span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span>':""})}}),document.getElementById("ldGoBtn").onclick=()=>{var $,S;const T=((S=($=document.getElementById("ldRecEmail"))==null?void 0:$.value)==null?void 0:S.trim())||"",P=document.getElementById("ldZeroChk")?document.getElementById("ldZeroChk").checked:!0;z(),v(N,P,T)}}})}function f(){var _;const h=y(),N=Ge((_=e.boot)==null?void 0:_.business).filter(x=>x.group===i&&(!l||String(x.name).toLowerCase().includes(l.toLowerCase())));t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div>
        <button type="button" id="ledMenuBtn" style="font-size:22px;color:#111827;padding:4px 8px" aria-label="Ledger options">⋮</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding:12px 0 96px">
        <div style="padding:0 16px 12px">
          <div class="ref-search-box" style="width:100%">
            <span>🔍</span>
            <input id="ledSearchInp" value="${s(l)}" placeholder="Search">
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 16px 12px">
          <button type="button" class="led-main-tab" data-mtab="parties" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${n==="parties"?"#31398c":"#e2e8f0"};color:${n==="parties"?"#fff":"#111827"}">Parties</button>
          <button type="button" class="led-main-tab" data-mtab="account" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${n==="account"?"#31398c":"#e2e8f0"};color:${n==="account"?"#fff":"#111827"}">Account</button>
        </div>

        ${n==="parties"?`
          <div style="display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["debtors","Debtors"],["creditors","Creditors"],["both","Both"]].map(([x,I])=>`
              <button type="button" class="led-psub-btn" data-psub="${x}" style="padding:12px 6px;font-size:14.5px;font-weight:${a===x?"700":"500"};color:${a===x?"#111827":"#64748b"};border-bottom:${a===x?"3px solid #eab308":"3px solid transparent"}">${I}</button>
            `).join("")}
          </div>
          ${h.length?h.map(x=>`
            <button type="button" class="led-party-row" data-id="${x.id}" data-ptype="${x.partyType}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff;text-align:left">
              <div style="font-size:15px;font-weight:500;color:#111827">${s(x.name)}</div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">${x.roleLabel}</div>
                <div style="font-size:14.5px;font-weight:600;color:${x.roleLabel==="Receivable"?"#22c55e":"#dc2626"};margin-top:2px">${D(x.balance)}</div>
              </div>
            </button>
          `).join(""):`
            <div style="padding:120px 16px;text-align:center;color:#475569;font-size:15px">
              ${a==="creditors"?"No Creditors created":a==="debtors"?"No Debtors created":"No Parties created"}
            </div>
          `}
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["cash_bank","Cash And Bank"],["other","Other Accounts"]].map(([x,I])=>`
              <button type="button" class="led-asub-btn" data-asub="${x}" style="padding:12px 6px;font-size:14.5px;font-weight:${i===x?"700":"500"};color:${i===x?"#111827":"#64748b"};border-bottom:${i===x?"3px solid #eab308":"3px solid transparent"}">${I}</button>
            `).join("")}
          </div>
          ${N.length?N.map(x=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff">
              <div>
                <div style="font-size:15.5px;font-weight:500;color:#111827">${s(x.name)}</div>
                <div style="font-size:12px;color:#22c55e;font-weight:600;margin-top:3px">${s(x.type)}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">Balance</div>
                <div style="font-size:15px;font-weight:600;color:#111827;margin-top:2px">${D(x.balance)}</div>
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
      `}`,document.getElementById("ledBackBtn").onclick=()=>e.back(),document.getElementById("ledMenuBtn").onclick=()=>{L({title:"Ledger Options",html:`
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn btn-outline" id="ledOptSendBtn">Send Ledger</button>
            <button type="button" class="btn btn-outline" id="ledOptDownBtn">Download Ledger</button>
          </div>`,onOpen:()=>{document.getElementById("ledOptSendBtn").onclick=()=>{z(),m("send")},document.getElementById("ledOptDownBtn").onclick=()=>{z(),m("download")}}})},document.getElementById("ledSearchInp").oninput=x=>{l=x.target.value,f()},t.querySelectorAll(".led-main-tab").forEach(x=>{x.onclick=()=>{n=x.dataset.mtab,f()}}),t.querySelectorAll(".led-psub-btn").forEach(x=>{x.onclick=()=>{a=x.dataset.psub,f()}}),t.querySelectorAll(".led-asub-btn").forEach(x=>{x.onclick=()=>{i=x.dataset.asub,f()}}),t.querySelectorAll(".led-party-row").forEach(x=>{x.onclick=()=>{const I=h.find(w=>String(w.id)===x.dataset.id&&w.partyType===x.dataset.ptype);I&&p(I)}});const T=document.getElementById("ledAddPartyFab");T&&(T.onclick=()=>nt(e,()=>f(),{mode:a==="creditors"?"seller":"buyer"}));const P=document.getElementById("ledAddMoneyBtn");P&&(P.onclick=()=>d("add"));const $=document.getElementById("ledWithMoneyBtn");$&&($.onclick=()=>d("withdraw"));const S=document.getElementById("ledContraBtn");S&&(S.onclick=()=>d("contra"));const B=document.getElementById("ledAddAccBtn");B&&(B.onclick=g)}t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>e.back(),await o(),f()}async function oi(t,e){let n="customers",a="";async function i(){var u,c,o,y,p,d;const l=n==="customers"?((u=e.boot)==null?void 0:u.customers)||[]:n==="suppliers"?((c=e.boot)==null?void 0:c.suppliers)||[]:((o=e.boot)==null?void 0:o.products)||[],r=l.filter(g=>!a||String((g.name||"")+(g.phone||"")+(g.gstin||"")+(g.hsn_sac||"")).toLowerCase().includes(a.toLowerCase()));t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((y=e.boot)==null?void 0:y.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((p=e.boot)==null?void 0:p.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((d=e.boot)==null?void 0:d.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${s(a)}" placeholder="Search ${n}...">
        ${r.length?r.map(g=>`
          <div class="doc-card mas-row-card" data-id="${g.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(g.name)}</div><div class="text-xs muted">${s(g.gstin||g.hsn_sac||g.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${D(g.sale_price)}</strong><div class="text-xs muted">Stock ${Number(g.current_stock??0)}</div></div>`:`<span class="text-xs muted">${s(g.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>e.back(),document.getElementById("masSearchInp").oninput=g=>{a=g.target.value,i()},t.querySelectorAll("[data-mtab]").forEach(g=>{g.onclick=()=>{n=g.dataset.mtab,a="",i()}}),t.querySelectorAll(".mas-row-card").forEach(g=>{g.onclick=()=>{const v=l.find(m=>String(m.id)===g.dataset.id);v&&Wt(n,v,e,i)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return nt(e,i);if(n==="products")return yt(e,i);Wt("suppliers",null,e,i)}}i()}function Wt(t,e,n,a){if(t==="products"){L({title:e?`Edit ${e.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${s((e==null?void 0:e.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((e==null?void 0:e.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((e==null?void 0:e.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${je.map(r=>`<option value="${r}" ${Number((e==null?void 0:e.gst_rate)??18)===r?"selected":""}>${r}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${at.map(r=>`<option ${(e==null?void 0:e.primary_unit)===r?"selected":""}>${r}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${s((e==null?void 0:e.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=z);const u=document.getElementById("masDelBtn");u&&(u.onclick=async()=>{await A(`/api/products/${e.id}`,{method:"DELETE"}),await n.reloadBoot(),z(),C("Product deleted"),a()}),document.getElementById("masProdForm").onsubmit=async c=>{c.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(c.target).entries()));e?await A(`/api/products/${e.id}`,{method:"PUT",body:o}):await A("/api/products",{method:"POST",body:o}),await n.reloadBoot(),z(),C("Product saved"),a()}}});return}const i=t==="customers"?"/api/customers":"/api/suppliers",l=t==="customers"?"Customer":"Vendor";L({title:e?`Edit ${l}`:`Add New ${l}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${s((e==null?void 0:e.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${s((e==null?void 0:e.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${s((e==null?void 0:e.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${s((e==null?void 0:e.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Fe.map(r=>{var u,c;return`<option ${r===((e==null?void 0:e.state)||((c=(u=n.boot)==null?void 0:u.business)==null?void 0:c.state)||"Maharashtra")?"selected":""}>${s(r)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${s((e==null?void 0:e.billing_address)||"")}"></div>
      <div class="row-2">
        ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=z);const u=document.getElementById("masDelBtn");u&&(u.onclick=async()=>{await A(`${i}/${e.id}`,{method:"DELETE"}),await n.reloadBoot(),z(),C(`${l} deleted`),a()}),document.getElementById("masPartyForm").onsubmit=async c=>{c.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(c.target).entries()));e?await A(`${i}/${e.id}`,{method:"PUT",body:o}):await A(i,{method:"POST",body:o}),await n.reloadBoot(),z(),C(`${l} saved`),a()}}})}const Gt=[{id:"party_sales",title:"Party Wise",sub:"(Sales)",header:"Party Report",colLabel:"Party Name",icon:"🧑‍💼",bg:"#645f59"},{id:"prod_sales",title:"Product Wise",sub:"(Sales)",header:"Product Sales Report",colLabel:"Product Name",icon:"📋",bg:"#78716c"},{id:"party_purch",title:"Party Wise",sub:"(Purchase)",header:"Party Purchase Report",colLabel:"Party Name",icon:"🏪",bg:"#64748b"},{id:"prod_purch",title:"Product Wise",sub:"(Purchase)",header:"Product Purchase Report",colLabel:"Product Name",icon:"📦",bg:"#a16207"},{id:"gst_sales",title:"GST Sales Report",sub:"",header:"GST Sales Report",colLabel:"Invoice / Party",icon:"📈",bg:"#78716c"},{id:"gst_purch",title:"Gst Purchase Report",sub:"",header:"GST Purchase Report",colLabel:"Purchase / Party",icon:"📊",bg:"#64748b"},{id:"gstr1",title:"GSTR-1",sub:"",header:"GSTR-1 Report",colLabel:"Section",icon:"🟢",bg:"#15803d"},{id:"gstr2",title:"GSTR-2",sub:"",header:"GSTR-2 Report",colLabel:"Section",icon:"🔵",bg:"#1e3a8a"},{id:"gstr3b",title:"GSTR-3B",sub:"(Coming Soon)",header:"GSTR-3B Summary",colLabel:"Particulars",icon:"📋",bg:"#a16207",soon:!0},{id:"gstr_filing",title:"GSTR Filing Report",sub:"",header:"GSTR Filing Report",colLabel:"Particulars",icon:"📑",bg:"#a16207",badge:"BETA"},{id:"dc_report",title:"Delivery Challan Report",sub:"",header:"Delivery Challan Report",colLabel:"Party / Challan",icon:"🚚",bg:"#475569"},{id:"hsn_sales",title:"HSN Wise Sales Report",sub:"",header:"HSN Wise Sales Report",colLabel:"HSN / SAC",icon:"🏷",bg:"#1d4ed8"},{id:"bulk_export",title:"Bulk Export",sub:"",header:"Bulk Export",colLabel:"Document",icon:"📤",bg:"#5b21b6"},{id:"inv_details",title:"Invoice Details Report",sub:"",header:"Invoice Details Report",colLabel:"Invoice",icon:"🧾",bg:"#0d9488"},{id:"party_inv_det",title:"Partywise Invoice Details",sub:"",header:"Partywise Invoice Details",colLabel:"Party / Invoice",icon:"👤",bg:"#78716c"},{id:"purch_details",title:"Purchase Details Report",sub:"",header:"Purchase Details Report",colLabel:"Purchase",icon:"📥",bg:"#fef2f2"},{id:"dc_details",title:"Delivery Challan Details Report",sub:"",header:"Delivery Challan Details",colLabel:"Challan",icon:"📦",bg:"#f3f4f6"},{id:"cur_stock",title:"Current Stock Report",sub:"",header:"Current Stock Report",colLabel:"Item Name",icon:"📋",bg:"#fef9c3"},{id:"tds_pay",title:"TDS Summary Payable",sub:"",header:"TDS Summary Payable",colLabel:"Party / Bill",icon:"💹",bg:"#e0f2fe"},{id:"tds_rec",title:"TDS Summary Receivable",sub:"",header:"TDS Summary Receivable",colLabel:"Party / Invoice",icon:"💹",bg:"#e0f2fe"},{id:"gst_tds",title:"GST TDS Report",sub:"",header:"GST TDS Report",colLabel:"Party / Doc",icon:"🧾",bg:"#e0f2fe",full:!0}];async function si(t,e){let n=null,a="grid",i="";const l=new Date;let u=new Date(l.getFullYear(),l.getMonth()-1,l.getDate()).toISOString().slice(0,10),c=G(),o=[],y=[],p=[],d=[],g=null;async function v(){const[$,S,B,_,x]=await Promise.all([A("/api/invoices").catch(()=>[]),A("/api/purchases").catch(()=>[]),A("/api/module-records?module=delivery-challans").catch(()=>[]),A("/api/products").catch(()=>{var I;return((I=e.boot)==null?void 0:I.products)||[]}),A("/api/reports/gst").catch(()=>null)]);o=Array.isArray($)?$:[],y=Array.isArray(S)?S:[],p=Array.isArray(B)?B:[],d=Array.isArray(_)?_:[],g=x}function m($){if(!$)return!0;const S=String($).slice(0,10);return!(u&&S<u||c&&S>c)}function f($){const S=o.filter(I=>I.status!=="Cancelled"&&m(I.invoice_date)),B=y.filter(I=>I.status!=="Cancelled"&&m(I.purchase_date)),_=p.filter(I=>m(I.record_date));let x=[];if($.id==="party_sales"||$.id==="party_inv_det"){const I={};S.forEach(w=>{const E=w.customer_name||"Cash Sale";I[E]=(I[E]||0)+Number(w.grand_total||0)}),x=Object.entries(I).map(([w,E])=>({label:w,amount:E}))}else if($.id==="party_purch"){const I={};B.forEach(w=>{const E=w.supplier_name||"Supplier";I[E]=(I[E]||0)+Number(w.grand_total||0)}),x=Object.entries(I).map(([w,E])=>({label:w,amount:E}))}else if($.id==="prod_sales"||$.id==="hsn_sales"){const I={};S.forEach(w=>{const E=w.number||w.customer_name||"Sale";I[E]=(I[E]||0)+Number(w.grand_total||0)}),x=Object.entries(I).map(([w,E])=>({label:w,amount:E}))}else if($.id==="prod_purch"||$.id==="purch_details"||$.id==="gst_purch")x=B.map(I=>({label:`${I.supplier_name||"Supplier"} (${I.number||""})`,amount:Number(I.grand_total||0)}));else if($.id==="dc_report"||$.id==="dc_details")x=_.map(I=>({label:`${I.party_name||"Party"} (#${I.doc_number||I.id})`,amount:Number(I.amount||0)}));else if($.id==="cur_stock")x=d.map(I=>({label:`${I.name} (${Number(I.current_stock||0)} ${I.primary_unit||"PCS"})`,amount:Math.max(0,Number(I.current_stock||0))*Number(I.purchase_price||I.sale_price||0)}));else if($.id==="gstr1"||$.id==="gstr2"||$.id==="gstr3b"||$.id==="gstr_filing"){const I=(g==null?void 0:g.outward)||{},w=(g==null?void 0:g.inward)||{},E=Number(I.cgst||0)+Number(I.sgst||0)+Number(I.igst||0),F=Number(w.cgst||0)+Number(w.sgst||0)+Number(w.igst||0);x=[{label:"Outward CGST (Sales)",amount:Number(I.cgst||0)},{label:"Outward SGST (Sales)",amount:Number(I.sgst||0)},{label:"Outward IGST (Sales)",amount:Number(I.igst||0)},{label:"Inward CGST (Purchases)",amount:Number(w.cgst||0)},{label:"Inward SGST (Purchases)",amount:Number(w.sgst||0)},{label:"Inward IGST (Purchases)",amount:Number(w.igst||0)},{label:"Net GST Payable",amount:Number((E-F).toFixed(2))}]}else $.id==="tds_pay"||$.id==="tds_rec"||$.id==="gst_tds"?x=($.id==="tds_pay"?B:S).map(w=>({label:w.customer_name||w.supplier_name||w.number||"Doc",amount:Number((Number(w.taxable_total||w.grand_total||0)*.02).toFixed(2))})):x=S.map(I=>({label:`${I.customer_name||"Party"} (${I.number||""})`,amount:Number(I.grand_total||0)}));return x.filter(I=>!i||String(I.label).toLowerCase().includes(i.toLowerCase()))}function h(){try{return JSON.parse(localStorage.getItem("nb_prev_reports")||"[]")}catch{return[]}}function N($){const S=h();S.unshift($),localStorage.setItem("nb_prev_reports",JSON.stringify(S.slice(0,30)))}function T($,S,B,_){var F,k,q,j,W;const x=f($),I=x.reduce((Y,ee)=>Y+Number(ee.amount||0),0);if(N({id:Date.now(),title:$.header,datePreset:S,fmt:B,count:x.length,total:I,createdAt:G()}),B==="excel"){const Y=[`"${$.colLabel}","Amount"`,...x.map(M=>`"${String(M.label).replace(/"/g,'""')}",${Number(M.amount||0).toFixed(1)}`)].join(`
`),ee=new Blob([Y],{type:"text/csv;charset=utf-8;"}),Q=document.createElement("a");Q.href=URL.createObjectURL(ee),Q.download=`${$.id}_${G()}.csv`,Q.click(),C("Excel / CSV Report downloaded");return}const w={number:`${$.id.toUpperCase()}-${G()}`,invoice_date:G(),customer_name:`${$.header} (${S})`,taxable_total:I,grand_total:I,items:x.length?x.map(Y=>({product_name:Y.label,quantity:1,unit:"-",rate:Y.amount,total:Y.amount})):[{product_name:"No entries",quantity:1,unit:"-",rate:0,total:0}]},E=se(w,(F=e.boot)==null?void 0:F.business,$.header);_?re({html:E,filename:ge("report",$.id,((q=(k=e.boot)==null?void 0:k.business)==null?void 0:q.name)||"NestBooks"),title:$.header,text:he($.header,((W=(j=e.boot)==null?void 0:j.business)==null?void 0:W.name)||"Nest Books"),preferWhatsApp:!0}):ce(E,$.header)}function P(){const $=h();if(a==="previous"){t.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Previous Reports</h1></div>
        </div>
        <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px)">
          ${$.length?$.map(S=>`
            <div class="ref-inv-card" style="margin-bottom:10px">
              <div class="flex-between">
                <div>
                  <div class="fw-700" style="font-size:15px">${s(S.title)}</div>
                  <div class="text-xs muted" style="margin-top:3px">${s(S.datePreset)} · ${s(String(S.fmt).toUpperCase())} · ${U(S.createdAt)}</div>
                </div>
                <div style="text-align:right">
                  <div class="fw-700">${D(S.total)}</div>
                  <div class="text-xs muted">${S.count} rows</div>
                </div>
              </div>
            </div>`).join(""):'<div style="padding:120px 16px;text-align:center;color:#64748b;font-size:16px">No reports</div>'}
        </div>`,document.getElementById("repBackBtn").onclick=()=>{a="grid",P()};return}if(a==="generate"&&n){let S="pdf",B="Previous Financial Year",_=!1;t.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${s(n.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:16px">
          <h2 style="margin:0 0 14px;font-size:20px;font-weight:700;color:#111827">Generate Report</h2>
          <div class="ref-outline-field" style="background:#fff;margin-bottom:16px">
            <label>Date Range</label>
            <select id="repDatePreset">
              ${["This Month","Last 30 Days","Current Financial Year","Previous Financial Year","All Time"].map(x=>`<option ${x===B?"selected":""}>${x}</option>`).join("")}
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
            ${$.length?$.slice(0,5).map(x=>`
              <div style="background:#fff;border-radius:10px;padding:12px;margin-bottom:8px;border:1px solid #e2e8f0;display:flex;justify-content:space-between">
                <div><div class="fw-700 text-sm">${s(x.title)}</div><div class="text-xs muted">${s(x.datePreset)} · ${s(String(x.fmt).toUpperCase())}</div></div>
                <div class="fw-700 text-sm">${D(x.total)}</div>
              </div>`).join(""):'<div style="padding:70px 16px;text-align:center;color:#64748b;font-size:15px">No reports</div>'}
          </div>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{a="detail",P()},document.getElementById("repDatePreset").onchange=x=>{B=x.target.value},document.getElementById("repWaChk").onchange=x=>{_=x.target.checked},t.querySelectorAll(".rep-fmt-btn").forEach(x=>{x.onclick=()=>{S=x.dataset.fmt,t.querySelectorAll(".rep-fmt-btn").forEach(I=>{const w=I.dataset.fmt===S;I.style.background=w?"#fde68a":"#fff",I.style.border=w?"1.5px solid #eab308":"1px solid #e2e8f0";const E=I.querySelector(".rep-fmt-dot");E.style.borderColor=w?"#111827":"#64748b",E.innerHTML=w?'<span style="width:8px;height:8px;border-radius:50%;background:#111827"></span>':""})}}),document.getElementById("repGetReportBtn").onclick=()=>{T(n,B,S,_),P()};return}if(a==="detail"&&n){const S=f(n);t.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${s(n.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:12px 14px 88px">
          <div style="background:#8c8c8c;border-radius:10px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;color:#fff;margin-bottom:14px">
            <span style="font-size:13px;font-weight:700;white-space:nowrap">FROM :</span>
            <input type="date" id="repFromInp" value="${s(u)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
            <span style="font-size:13px;font-weight:700">TO:</span>
            <input type="date" id="repToInp" value="${s(c)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
          </div>

          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px;margin-bottom:14px;background:#fff;flex:none">
            <span>🔍</span>
            <input id="repDetSearch" value="${s(i)}" placeholder="Search">
          </div>

          <div style="display:flex;justify-content:space-between;padding:6px 12px;font-size:14px;font-weight:500;color:#111827">
            <span>${s(n.colLabel)}</span>
            <span>Amount</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px">
            ${S.length?S.map(B=>`
              <div style="background:#fff;border-radius:10px;padding:16px 14px;box-shadow:0 2px 6px rgba(0,0,0,0.05);display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div style="font-size:15px;font-weight:500;color:#111827">${s(B.label)}</div>
                <div style="font-size:15px;font-weight:500;color:#111827;white-space:nowrap">${Number(B.amount||0).toFixed(1)}</div>
              </div>
            `).join(""):'<div class="section-card muted" style="text-align:center">No records in selected date range.</div>'}
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="repGenBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:8px">Generate Report</button>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{a="grid",n=null,i="",P()},document.getElementById("repFromInp").onchange=B=>{u=B.target.value,P()},document.getElementById("repToInp").onchange=B=>{c=B.target.value,P()},document.getElementById("repDetSearch").oninput=B=>{i=B.target.value,P()},document.getElementById("repGenBtn").onclick=()=>{a="generate",P()};return}t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div>
        <button type="button" id="repPrevTopBtn" style="font-size:13.5px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>🕒</span><span>Previous Reports</span></button>
      </div>
      <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:14px 12px 28px">
        <div style="text-align:center;color:#31398c;font-size:15px;font-weight:500;margin-bottom:14px">Please select the report type</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          ${Gt.map(S=>`
            <button type="button" class="rep-grid-card" data-rid="${S.id}" style="position:relative;${S.full?"grid-column:1 / -1;max-width:52%;margin:0 auto;width:100%;":""}background:#fff;border-radius:10px;padding:16px 10px;box-shadow:0 2px 8px rgba(15,23,42,0.08);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">
              ${S.badge?`<span style="position:absolute;top:8px;right:8px;background:#ef4444;color:#fff;font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px">${S.badge}</span>`:""}
              <div style="width:52px;height:52px;border-radius:50%;background:${S.bg};display:flex;align-items:center;justify-content:center;font-size:24px">${S.icon}</div>
              <div style="font-size:15px;font-weight:500;color:#1e293b;line-height:1.25">${s(S.title)}</div>
              ${S.sub?`<div style="font-size:13px;color:#475569;margin-top:-4px">${s(S.sub)}</div>`:""}
            </button>
          `).join("")}
        </div>
      </div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),document.getElementById("repPrevTopBtn").onclick=()=>{a="previous",P()},t.querySelectorAll(".rep-grid-card").forEach(S=>{S.onclick=()=>{const B=Gt.find(_=>_.id===S.dataset.rid);if(B){if(B.soon)return C("GSTR-3B report coming soon");n=B,i="",a="detail",P()}}})}t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),await v(),P()}async function li(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back();const a=await A("/api/banking"),i=a.accounts||[],l=a.transactions||[];t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${i.length})</h2>
          ${i.map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${s(r.account_name||r.bank_name)}</div><div class="text-xs muted">${s(r.account_type||"Bank")} ${r.ifsc?`· ${s(r.ifsc)}`:""}</div></div>
              <strong>${D(r.current_balance??r.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${l.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${l.slice(0,20).map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${s(r.party_name||r.description||r.txn_type)}</div><div class="text-xs muted">${U(r.txn_date)} · ${s(r.txn_type)}</div></div>
              <strong style="color:${r.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${D(r.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back(),document.getElementById("bnkAddBtn").onclick=()=>{L({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async r=>{r.preventDefault(),await A("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),z(),C("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!i.length)return C("Add an account first");L({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${i.map(r=>`<option value="${r.id}">${s(r.account_name||r.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${G()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async r=>{r.preventDefault(),await A("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),z(),C("Transaction saved"),n()}}})}}n()}async function ri(t,e){let n="coa";async function a(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>e.back();const[l,r,u,c]=await Promise.all([A("/api/chart-of-accounts").catch(()=>[]),A("/api/journal-entries").catch(()=>[]),A("/api/accounting-reports").catch(()=>[]),A("/api/reports/profit").catch(()=>[])]);i(Array.isArray(l)?l:l.rows||[],Array.isArray(r)?r:r.rows||[],Array.isArray(u)?u:[],Array.isArray(c)?c:[])}function i(l,r,u,c){const o=m=>l.filter(f=>String(f.account_type||f.type||"").toLowerCase()===m).reduce((f,h)=>f+Number(h.closing_balance??h.balance??0),0),y=o("asset"),p=o("liability")+o("equity"),d=o("income"),g=o("expense"),v=c.reduce((m,f)=>m+Number(f.profit||0),0)||d-g;t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${n==="journal"?"+ Journal":n==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="coa"?"active":""}" data-at="coa">Chart of Accounts (${l.length})</button>
          <button type="button" class="filter-chip ${n==="journal"?"active":""}" data-at="journal">Journal (${r.length})</button>
          <button type="button" class="filter-chip ${n==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${n==="coa"?l.length?l.slice(0,60).map(m=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${s(m.account_name||m.name)}</div><div class="text-xs muted">${s(m.account_group||m.type||"")} · ${s(m.account_type||"")}</div></div><strong>${D(m.closing_balance??m.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?r.length?r.slice(0,50).map(m=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${s(m.entry_name||m.journal_no||m.narration||"Journal")}</div><div class="text-xs muted">${s(m.journal_no||"")} · ${U(m.entry_date)}${m.debit_account_name?` · ${s(m.debit_account_name)} → ${s(m.credit_account_name||"")}`:""}</div></div><strong>${D(m.amount||m.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${D(y)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${D(p)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${D(d)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${D(g)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${v>=0?"#16a34a":"#dc2626"}">${D(v)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${u.length})</h2>
            ${u.length?u.map(m=>`
              <div class="list-row">
                <div><div class="fw-700">${s(m.report_name)}</div><div class="text-xs muted">${s(m.reference_no)} · ${s(m.date_range)}</div></div>
                <span class="chip chip-paid">${s(m.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>e.back(),t.querySelectorAll("[data-at]").forEach(m=>{m.onclick=()=>{n=m.dataset.at,i(l,r,u,c)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?L({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async m=>{m.preventDefault(),await A("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),z(),C("Account added"),a()}}}):n==="journal"?L({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${l.map(m=>`<option value="${m.id}">${s(m.account_name||m.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${l.map(m=>`<option value="${m.id}">${s(m.account_name||m.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${G()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async m=>{m.preventDefault(),await A("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),z(),C("Journal posted"),a()}}}):(await A("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${G()})`,date_range:`${G()} to ${G()}`,data:{assets:y,liabilities:p,income:d,expense:g,profitNet:v}})}),C("Accounting snapshot saved"),a())}}a()}async function di(t,e){var u;const n=((u=e.boot)==null?void 0:u.business)||{};let a=await A("/api/digital-signature/profile").catch(()=>({})),i="intro";function l(){L({title:"Perform Digital Signature",html:`
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${s(a.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${s(a.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(a.id_type||"Aadhaar eSign")==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${a.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${a.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${s(a.masked_id||"************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,onOpen:()=>{document.getElementById("dsVerifyForm").onsubmit=async c=>{c.preventDefault();const o=Object.fromEntries(new FormData(c.target).entries());await A("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(o)}),a={...a,...o},z(),C("Digital Signature verified & saved"),i="intro",r()}}})}function r(){const c=a.signer_name||n.name||"Nest Books User",o=a.masked_id||"************ 1234",y=new Date().toString().replace(/\s*\(.*\)$/,"");if(i==="verify"){t.innerHTML=`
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
                    <div style="font-weight:800;font-size:9px">${s(n.name||"Demo")}</div>
                    <div style="color:#475569">${s(n.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;text-align:center;font-weight:800;padding:3px;border-bottom:1px solid #1e293b;font-size:8.5px">TAX INVOICE</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b;padding:4px 6px;gap:4px">
                    <div><div>Invoice Number : INV1</div><div>Invoice Date : 07-12-2026</div><div>State : ${s(n.state||"Andhra Pradesh")}</div></div>
                    <div><div>Date Of Supply : 07-12-2026</div><div>Reverse Charge : NO</div></div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b">
                    <div style="padding:4px 6px;border-right:1px solid #1e293b"><strong>Details of Receiver | Billed to:</strong><br>Name : Demo<br>State : ${s(n.state||"Andhra Pradesh")}</div>
                    <div style="padding:4px 6px"><strong>Details of Consignee | Shipped to:</strong><br>Name : Demo<br>State : ${s(n.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;font-weight:700;border-bottom:1px solid #1e293b;padding:3px 4px">
                    <span>Sr.</span><span>Name of Product</span><span>QTY</span><span>Unit</span><span>Rate</span><span style="text-align:right">Total</span>
                  </div>
                  <div style="display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;padding:4px;min-height:90px;border-bottom:1px solid #1e293b">
                    <span>1</span><span>Demo Product</span><span>1</span><span>PCS</span><span>0.00</span><span style="text-align:right">₹0.00</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1.2fr 1fr;padding:5px 6px">
                    <div><strong>Terms And Conditions</strong><br>1. Demo terms<br>2. Subject to jurisdiction</div>
                    <div style="text-align:right"><strong>Total : ₹0.00</strong><div style="margin-top:14px">For, ${s(n.name||"Nest Books")}</div><div style="margin-top:10px;color:#475569">Authorised Signatory</div></div>
                  </div>
                </div>
                <div style="text-align:center;font-size:6px;color:#475569;margin-top:4px">Document Made From <strong>Nest Books</strong></div>
              </div>
            </div>
          </div>

          <div class="ref-sticky-footer">
            <button type="button" class="btn btn-primary" id="dsPerformBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Perform Digital Signature</button>
          </div>
        </div>`,document.getElementById("dsVerBackBtn").onclick=()=>{i="intro",r()},document.getElementById("dsVerHelpBtn").onclick=()=>{L({title:"Digital Signature Help",html:'<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>'})},document.getElementById("dsPerformBtn").onclick=l;return}t.innerHTML=`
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
                  <div>Name : ${s(c)}</div>
                  <div>Aadhaar No : ${s(o)}</div>
                  <div>Digitally signed via Nest Books</div>
                  <div>Date : ${s(a.signer_name?y:"Fri Jul 23 11:45:30 IST 2025")}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:14px">
              ${[["Enhanced Security","They protect documents from unauthorized alterations."],["Fraud Prevention","Digital signatures are backed by unique digital identities, making them highly secure and reducing the risk of forgery."],["Legal Validity","Digital signatures hold legal validity and are widely accepted."]].map(([p,d])=>`
                <div style="display:flex;align-items:flex-start;gap:10px">
                  <span style="color:#64748b;font-weight:700;font-size:14px;margin-top:1px">✓</span>
                  <div>
                    <div style="font-size:15px;font-weight:700;color:#1e293b">${p}</div>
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
      </div>`,document.getElementById("dsBackBtn").onclick=()=>e.back(),document.getElementById("dsSetupStartBtn").onclick=()=>{i="verify",r()}}r()}async function ci(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${X(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const i=(await A("/api/staff")).rows||[];t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(r=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(r.name)}</div><div class="text-xs muted">${s(r.mobile)} ${r.email?`· ${s(r.email)}`:""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${s(r.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${r.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${r.id}">Remove</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No staff members added yet.</div>'}
      </div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const l=(r=null)=>{L({title:r?`Edit ${r.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${s((r==null?void 0:r.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${s((r==null?void 0:r.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${s((r==null?void 0:r.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(u=>`<option ${((r==null?void 0:r.role)||"Staff")===u?"selected":""}>${u}</option>`).join("")}</select></div>
          <div class="field"><label>${r?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async u=>{u.preventDefault();const c=Object.fromEntries(new FormData(u.target).entries());c.password||delete c.password,r?await A(`/api/staff/${r.id}`,{method:"PUT",body:JSON.stringify(c)}):await A("/api/staff",{method:"POST",body:JSON.stringify(c)}),z(),C("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>l(null),t.querySelectorAll(".stf-edit-btn").forEach(r=>{r.onclick=()=>{const u=i.find(c=>String(c.id)===r.dataset.id);u&&l(u)}}),t.querySelectorAll(".stf-del-btn").forEach(r=>{r.onclick=async()=>{await A(`/api/staff/${r.dataset.id}`,{method:"DELETE"}),C("Staff removed"),n()}})}n()}async function pi(t,e){let n="records";async function a(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>e.back();const[l,r,u]=await Promise.all([A("/api/gst-filing/session").catch(()=>null),A("/api/gst-filing/records").catch(()=>[]),A("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);i(l,Array.isArray(r)?r:[],u)}function i(l,r,u){var o,y,p,d,g,v;const c=u.rows||[];t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${l!=null&&l.gstin?`GSTIN ${s(l.gstin)} · User: ${s(l.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${l!=null&&l.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${r.length})</button>
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${c.length})</button>
        </div>
        ${n==="records"?r.length?r.map(m=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(m.supplier_name||m.supplier_gstin)}</div><div class="text-xs muted">${s(m.return_type)} · ${s(m.invoice_number)} · ${U(m.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${D(m.taxable_amount??m.taxable_value??0)}</strong><div class="text-xs muted">Tax ${D(m.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${m.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((o=u.summary)==null?void 0:o.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((y=u.summary)==null?void 0:y.mismatch)??((p=u.summary)==null?void 0:p.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((d=u.summary)==null?void 0:d.missing)??(((g=u.summary)==null?void 0:g.missing_in_books)??0)+(((v=u.summary)==null?void 0:v.missing_in_portal)??0)}</strong></div>
          </section>
          ${c.slice(0,40).map(m=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${s(m.supplier_name||m.supplier_gstin||"-")}</div><div class="text-xs muted">${s(m.invoice_number)} · Portal ${D(m.portal_tax||0)} vs Books ${D(m.books_tax||0)}</div></div>
                <span class="${fe(m.status==="Matched"?"Paid":"Cancelled")}">${s(m.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>e.back(),t.querySelectorAll("[data-gt]").forEach(m=>{m.onclick=()=>{n=m.dataset.gt,i(l,r,u)}}),document.getElementById("gstConnBtn").onclick=()=>{var m,f;L({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${s((l==null?void 0:l.gstin)||((f=(m=e.boot)==null?void 0:m.business)==null?void 0:f.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${s((l==null?void 0:l.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async h=>{h.preventDefault(),await A("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(h.target).entries()),connected:!0})}),z(),C("GST session saved"),a()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{L({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${G().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${G()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async m=>{m.preventDefault(),await A("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),z(),C("Record added"),a()}}})},t.querySelectorAll(".gst-del-rec").forEach(m=>{m.onclick=async()=>{await A(`/api/gst-filing/records/${m.dataset.id}`,{method:"DELETE"}),C("Removed"),a()}})}a()}async function ui(t,e){const n=await A("/api/tax-settings");t.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="taxBackBtn">←</button><h1>Tax &amp; Auto-Sync Settings</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <form id="mobTaxForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${s(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${s(n.pan||"")}"></div>
          <div class="list-row"><span>Tax-Inclusive Pricing Default</span><label class="switch"><input type="checkbox" name="tax_inclusive_default" ${Number(n.tax_inclusive_default)?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Invoice Auto-Sync Enabled</span><label class="switch"><input type="checkbox" name="invoice_autosync" ${Number(n.invoice_autosync)?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:10px"><label>Default Invoice Terms</label><textarea class="textarea" name="terms_conditions">${s(n.terms_conditions||"")}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Tax Settings</button>
        </form>
      </section>
    </div>`,document.getElementById("taxBackBtn").onclick=()=>e.back(),document.getElementById("mobTaxForm").onsubmit=async a=>{a.preventDefault();const i=a.target;await A("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:i.gstin.value.trim(),pan:i.pan.value.trim(),tax_inclusive_default:i.tax_inclusive_default.checked?1:0,invoice_autosync:i.invoice_autosync.checked?1:0,terms_conditions:i.terms_conditions.value})}),C("Tax settings synced"),await e.reloadBoot()}}async function mi(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${X(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const a=await A("/api/deleted-documents");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${a.length})</h1></div>
        ${a.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${a.length?a.map(l=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(l.doc_type)} · ${s(l.doc_number)}</div><div class="text-xs muted">${s(l.party_name||"-")} · Deleted ${U(l.deleted_date)}</div></div>
              <strong>${D(l.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${l.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${l.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const i=document.getElementById("resAllBtn");i&&(i.onclick=async()=>{await A("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:a.map(l=>l.id)})}),C("All documents restored"),await e.reloadBoot(),n()}),t.querySelectorAll(".res-ok-btn").forEach(l=>{l.onclick=async()=>{await A(`/api/deleted-documents/${l.dataset.id}/restore`,{method:"POST",body:"{}"}),C("Document restored & synced"),await e.reloadBoot(),n()}}),t.querySelectorAll(".res-perm-btn").forEach(l=>{l.onclick=async()=>{await A(`/api/deleted-documents/${l.dataset.id}`,{method:"DELETE"}),C("Removed permanently"),n()}})}n()}const cn=document.getElementById("app"),rt={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},Ce=new Map;let Ae=null,Jt=0;function bi(){const t=document.querySelectorAll(".ref-overlay-page");if(!t.length)return!1;const e=t[t.length-1],n=e.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():e.remove(),!0}const O={boot:null,activeTab:"home",screen:"home",params:{},history:[]},H={get boot(){return O.boot},getScreenState(t,e={}){return Ce.has(t)||Ce.set(t,{...e}),Ce.get(t)},setScreenState(t,e={}){const n=Ce.get(t)||{};Ce.set(t,{...n,...e})},navigate(t,e={}){if(!(O.screen===t&&JSON.stringify(O.params||{})===JSON.stringify(e||{}))){const a=window.scrollY||document.documentElement.scrollTop||0;O.history.push({tab:O.activeTab,screen:O.screen,params:O.params,scrollY:a}),O.history.length>50&&O.history.shift()}["home","pay","settings"].includes(t)&&(O.activeTab=t),O.screen=t,O.params=e,rt[O.activeTab]={screen:t,params:e},Ae=0,ye()},switchTab(t){if(t==="contact"){xt(H);return}const e=rt[t]||{screen:t,params:{}};if(t!==O.activeTab||e.screen!==O.screen){const n=window.scrollY||document.documentElement.scrollTop||0;O.history.push({tab:O.activeTab,screen:O.screen,params:O.params,scrollY:n}),O.history.length>50&&O.history.shift()}O.activeTab=t,O.screen=e.screen,O.params=e.params,Ae=0,ye()},back(t={}){if(ne){le();return}if(document.getElementById("nbSheetBackdrop")){z();return}if(bi())return;const e=O.history.pop();if(e){O.activeTab=e.tab,O.screen=e.screen,O.params=e.params||{},rt[e.tab]={screen:e.screen,params:e.params||{}},Ae=Number(e.scrollY||0),ye();return}if(O.screen!=="home"){O.activeTab="home",O.screen="home",O.params={},Ae=0,ye();return}if(t.fromHardwareBack){const n=Date.now();n-Jt<2e3?dt.exitApp():(Jt=n,C("Press back again to exit"))}},rerender(){ye()},async reloadBoot(){O.boot=await A("/api/bootstrap")},openDrawer(){fi()},async logout(){await A("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),V.token="",await oe.clearToken(),O.boot=null,O.history=[],Ce.clear(),Ve()}};function Ve(){le(),z(),na(cn,{onLoginSuccess:async()=>{await H.reloadBoot(),O.activeTab="home",O.screen="home",O.history=[],ye()}})}let ne=null;function le(){ne&&(ne.remove(),ne=null)}function fi(){var u,c;le();const t=((u=O.boot)==null?void 0:u.business)||{},e=((c=O.boot)==null?void 0:c.current_user)||{},n=t.phone||e.mobile||e.phone||"",a="width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 18px;background:#fff;color:#334155;font-size:15px;font-weight:400;text-align:left;border:0",i=o=>`<div style="padding:14px 18px 6px;font-size:13px;font-weight:500;letter-spacing:0.6px;color:#64748b">${o}</div>`,l='<div style="height:1px;background:#e5e7eb;margin:6px 0"></div>',r=(o,y,p,d="")=>`
    <button type="button" ${o} style="${a}">
      <span style="display:inline-flex;align-items:center;gap:16px">
        <span style="width:22px;text-align:center;font-size:17px;color:#334155">${y}</span>
        <span>${p}</span>
      </span>
      ${d}
    </button>`;ne=document.createElement("div"),ne.className="drawer-backdrop",ne.innerHTML=`
    <aside class="drawer-panel" style="background:#fff;color:#111827;width:78%;max-width:312px;padding:0 0 24px;overflow-y:auto;box-shadow:4px 0 24px rgba(0,0,0,0.18)">
      <button type="button" id="drawerSwitchBiz" style="width:100%;padding:22px 16px 18px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="width:54px;height:54px;border-radius:50%;background:#e6c23a;border:1.5px solid #475569;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">🧾</div>
          <div>
            ${n?`<div style="font-size:15px;font-weight:500;color:#1e293b">${s(n)}</div>`:""}
            <div style="font-size:15px;font-weight:500;color:#475569;margin-top:2px">${s(t.name||"Nest Books")}</div>
          </div>
        </div>
        <span style="font-size:16px;color:#334155">⌄</span>
      </button>

      <div style="padding-top:6px">
        ${r('data-dn="home"',"🏠","Home")}
        ${r('data-dn="dashboard"',"📊","Dashboard",'<span style="background:#ef4444;color:#fff;font-size:10px;font-weight:700;padding:3px 9px;border-radius:6px">New</span>')}
        ${r('id="drStickersBtn"',"💬","Whatsapp Stickers")}
        ${r('data-dn="settings"',"👑","Subscription")}
        ${r('id="drReferBtn"',"👥","Refer &amp; Earn")}
        ${r('data-dn="settings"',"📝","Profile Information")}
      </div>

      ${l}
      ${i("MASTERS")}
      ${r('data-dn="inventory"',"📦","Product List")}
      ${r('data-dn="masters"',"👤","Buyer List")}
      ${r('data-dn="masters"',"📦","Seller List")}

      ${l}
      ${i("HELP CENTER")}
      ${r('id="drTutorialBtn"',"▶","Tutorial Videos")}
      ${r('data-dn="contact"',"📞","Contact Us")}
      ${r('data-dn="contact"',"💬","Help Center")}

      ${l}
      ${i("GENERAL")}
      ${r('data-dn="ledgers"',"👥","Manage Accounts")}
      ${r('id="drLangBtn"',"文","Change Language")}
      ${r('id="drWebBtn"',"🌐","Our Web Panel")}
      ${r('id="drRateBtn"',"☆","Rate App")}
      ${r('id="drUpdateBtn"',"⬇","Update App",'<span style="border:1.5px solid #eab308;color:#334155;font-size:11px;font-weight:600;padding:3px 10px;border-radius:999px">Up to Date</span>')}
      ${r('data-dn="restore-deleted"',"↺","Restore Deleted Documents")}
      ${r('id="drawerLogout"',"↪","Logout")}
      ${r('id="drawerLogoutAll"',"🌐","Logout From All Device")}
    </aside>`,ne.onclick=o=>{o.target===ne&&le()},document.body.appendChild(ne),ne.querySelectorAll("[data-dn]").forEach(o=>{o.onclick=()=>{le(),H.navigate(o.dataset.dn)}}),ne.querySelector("#drawerSwitchBiz").onclick=()=>{le(),Xe(H)},ne.querySelector("#drStickersBtn").onclick=()=>{le(),C("Business WhatsApp Stickers ready in Share")},ne.querySelector("#drReferBtn").onclick=()=>{le(),openSheet({title:"Refer & Earn",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Invite fellow business owners to Nest Books and earn promo credits on every signup.</p>
        <button type="button" class="btn btn-primary" style="width:100%" onclick="navigator.clipboard?.writeText('https://nestbooks.in');document.querySelector('.sheet-backdrop')?.remove()">Copy Referral Link</button>`})},ne.querySelector("#drTutorialBtn").onclick=()=>{le(),xt(H)},ne.querySelector("#drLangBtn").onclick=()=>{le(),openSheet({title:"Select Language",html:["English","తెలుగు (Telugu)","हिन्दी (Hindi)","தமிழ் (Tamil)"].map(o=>`
        <button type="button" class="btn btn-outline dr-lang-opt" data-lang="${o}" style="width:100%;margin-bottom:8px">${o}</button>`).join(""),onOpen:()=>{document.querySelectorAll(".dr-lang-opt").forEach(o=>{o.onclick=()=>{z(),C(`Language set to ${o.dataset.lang}`)}})}})},ne.querySelector("#drWebBtn").onclick=()=>{le(),window.open("https://nestbooks.in","_blank")},ne.querySelector("#drRateBtn").onclick=()=>{le(),C("Thank you for rating Nest Books!")},ne.querySelector("#drUpdateBtn").onclick=()=>{le(),C("Nest Books is up to date (v1.0.9)")},ne.querySelector("#drawerLogout").onclick=()=>{le(),H.logout()},ne.querySelector("#drawerLogoutAll").onclick=()=>{le(),H.logout()}}function Je(t){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`}const Vt={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function ye(){const t=O.screen==="invoice-create"||O.screen==="quotation-create"||O.screen==="receipt-create"||O.screen==="payment-made-create"||O.screen==="digital-signature"||O.screen==="ledgers"||O.screen==="reports"||O.screen==="module-job-work"||O.screen==="einvoice-setup"||O.screen==="eway-setup"||O.screen==="autosync-sync"||O.screen==="autosync-integration";cn.innerHTML=`
    <div class="app-shell ${t?"no-nav":""}">
      ${V.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${t?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${O.activeTab==="home"?"active":""}" data-tab="home">${Je(ie.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${O.activeTab==="pay"?"active":""}" data-tab="pay">${Je(ie.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${O.activeTab==="settings"?"active":""}" data-tab="settings">${Je(ie.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Je(ie.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const e=document.getElementById("retryNetBtn");e&&(e.onclick=()=>H.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(r=>{r.onclick=()=>H.switchTab(r.dataset.tab)});const n=document.getElementById("screenContent"),a=O.screen,i=()=>a==="home"?zt(n,H):a==="all-modules"?la(n,H):a==="dashboard"?ra(n,H):a==="pay"?da(n,H):a==="settings"?pa(n,H):a==="help-center"?_a(n,H):a==="invoice-create"?La(n,H,O.params):a==="invoices"?Lt(n,H,"all"):a==="retail"?Lt(n,H,"retail"):a==="quotations"?Ea(n,H):a==="quotation-create"?Ua(n,H,O.params):a==="einvoice-setup"?aa(n,H):a==="eway-setup"?ia(n,H):a==="autosync-sync"?oa(n,H):a==="autosync-integration"?sa(n,H):a==="payment-receipts"?Rt(n,H,"customer","Payment Receipts"):a==="receipt-create"?Ot(n,H):a==="payment-made-create"?Ot(n,H,{partyType:"supplier"}):a==="payments-made"?Rt(n,H,"supplier","Payment Made"):a==="sales-orders"?za(n,H):a==="purchases"?Ya(n,H):a==="purchase-orders"?Ka(n,H):a==="vendor-refund-vouchers"?ei(n,H):a==="expenses"?ti(n,H):a==="inventory"?ai(n,H):a==="ledgers"?ii(n,H):a==="masters"?oi(n,H):a==="reports"?si(n,H):a==="banking"?li(n,H):a==="accounting"?ri(n,H):a==="digital-signature"?di(n,H):a==="staff"?ci(n,H):a==="gst-filing"?pi(n,H):a==="tax-settings"?ui(n,H):a==="restore-deleted"?mi(n,H):Vt[a]?Da(n,H,Vt[a]):zt(n,H),l=Ae;Ae=null,Promise.resolve(i()).then(()=>{l!==null&&(window.scrollTo(0,l),setTimeout(()=>window.scrollTo(0,l),120))}).catch(r=>{if(C((r==null?void 0:r.message)||"Failed to load screen"),!n)return;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${s((r==null?void 0:r.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${s(V.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const u=document.getElementById("errBackBtn"),c=document.getElementById("errBack2Btn"),o=document.getElementById("errRetryBtn");u&&(u.onclick=()=>H.back()),c&&(c.onclick=()=>H.back()),o&&(o.onclick=()=>ye())})}async function yi(){if(!document.getElementById("nbToast")){const t=document.createElement("div");t.id="nbToast",t.className="toast",document.body.appendChild(t)}}async function vi(){await yi(),await En(),/^http:\/\/192\.168\.1\.16:4173$/i.test(V.serverUrl||"")&&(V.serverUrl="https://nstbooks.flybirdmedia.online",await oe.setServerUrl(V.serverUrl)),V.onUnauthorized=()=>{C("Session expired — sign in again"),Ve()},V.onNetworkChange=()=>{O.boot&&ye()};try{await Ct.setStyle({style:ct.Light}),await Ct.setBackgroundColor({color:"#F5C518"})}catch{}try{dt.addListener("appStateChange",async({isActive:t})=>{if(t&&V.token&&O.boot)try{O.boot=await A("/api/bootstrap",{timeoutMs:8e3}),ye()}catch{}}),dt.addListener("backButton",()=>{H.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{Pt.hide().catch(()=>{})},350),V.token)try{O.boot=await A("/api/bootstrap",{timeoutMs:8e3}),ye()}catch(t){C((t==null?void 0:t.message)||"Please sign in"),Ve()}else Ve();try{await Pt.hide()}catch{}}vi();export{Tt as E,vt as W,ve as _,kn as b};
