(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const d of i)if(d.type==="childList")for(const o of d.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const d={};return i.integrity&&(d.integrity=i.integrity),i.referrerPolicy&&(d.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?d.credentials="include":i.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function a(i){if(i.ep)return;i.ep=!0;const d=n(i);fetch(i.href,d)}})();const Qe="modulepreload",Ve=function(e,t){return new URL(e,t).href},ye={},mt=function(t,n,a){let i=Promise.resolve();if(n&&n.length>0){const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),m=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=Promise.allSettled(n.map(s=>{if(s=Ve(s,a),s in ye)return;ye[s]=!0;const b=s.endsWith(".css"),l=b?'[rel="stylesheet"]':"";if(!!a)for(let g=o.length-1;g>=0;g--){const u=o[g];if(u.href===s&&(!b||u.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${s}"]${l}`))return;const v=document.createElement("link");if(v.rel=b?"stylesheet":Qe,b||(v.as="script"),v.crossOrigin="",v.href=s,m&&v.setAttribute("nonce",m),document.head.appendChild(v),b)return new Promise((g,u)=>{v.addEventListener("load",g),v.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${s}`)))})}))}function d(o){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=o,window.dispatchEvent(c),!c.defaultPrevented)throw o}return i.then(o=>{for(const c of o||[])c.status==="rejected"&&d(c.reason);return t().catch(d)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Je=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},a=(d,o)=>{n.platforms.set(d,o)},i=d=>{n.platforms.has(d)&&(n.currentPlatform=n.platforms.get(d))};return n.addPlatform=a,n.setPlatform=i,n},Ye=e=>e.CapacitorPlatforms=Je(e),Te=Ye(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Te.addPlatform;Te.setPlatform;var It;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(It||(It={}));class St extends Error{constructor(t,n,a){super(t),this.message=t,this.code=n,this.data=a}}const Ze=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Ke=e=>{var t,n,a,i,d;const o=e.CapacitorCustomPlatform||null,c=e.Capacitor||{},m=c.Plugins=c.Plugins||{},s=e.CapacitorPlatforms,b=()=>o!==null?o.name:Ze(e),l=((t=s==null?void 0:s.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||b,p=()=>l()!=="web",v=((n=s==null?void 0:s.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||p,g=h=>{const E=f.get(h);return!!(E!=null&&E.platforms.has(l())||x(h))},u=((a=s==null?void 0:s.currentPlatform)===null||a===void 0?void 0:a.isPluginAvailable)||g,$=h=>{var E;return(E=c.PluginHeaders)===null||E===void 0?void 0:E.find(q=>q.name===h)},x=((i=s==null?void 0:s.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||$,C=h=>e.console.error(h),I=(h,E,q)=>Promise.reject(`${q} does not have an implementation of "${E}".`),f=new Map,S=(h,E={})=>{const q=f.get(h);if(q)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),q.proxy;const A=l(),R=x(h);let O;const N=async()=>(!O&&A in E?O=typeof E[A]=="function"?O=await E[A]():O=E[A]:o!==null&&!O&&"web"in E&&(O=typeof E.web=="function"?O=await E.web():O=E.web),O),_=(G,W)=>{var V,Z;if(R){const it=R==null?void 0:R.methods.find(J=>W===J.name);if(it)return it.rtype==="promise"?J=>c.nativePromise(h,W.toString(),J):(J,ct)=>c.nativeCallback(h,W.toString(),J,ct);if(G)return(V=G[W])===null||V===void 0?void 0:V.bind(G)}else{if(G)return(Z=G[W])===null||Z===void 0?void 0:Z.bind(G);throw new St(`"${h}" plugin is not implemented on ${A}`,It.Unimplemented)}},U=G=>{let W;const V=(...Z)=>{const it=N().then(J=>{const ct=_(J,G);if(ct){const gt=ct(...Z);return W=gt==null?void 0:gt.remove,gt}else throw new St(`"${h}.${G}()" is not implemented on ${A}`,It.Unimplemented)});return G==="addListener"&&(it.remove=async()=>W()),it};return V.toString=()=>`${G.toString()}() { [capacitor code] }`,Object.defineProperty(V,"name",{value:G,writable:!1,configurable:!1}),V},X=U("addListener"),at=U("removeListener"),rt=(G,W)=>{const V=X({eventName:G},W),Z=async()=>{const J=await V;at({eventName:G,callbackId:J},W)},it=new Promise(J=>V.then(()=>J({remove:Z})));return it.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Z()},it},et=new Proxy({},{get(G,W){switch(W){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return R?rt:X;case"removeListener":return at;default:return U(W)}}});return m[h]=et,f.set(h,{name:h,proxy:et,platforms:new Set([...Object.keys(E),...R?[A]:[]])}),et},y=((d=s==null?void 0:s.currentPlatform)===null||d===void 0?void 0:d.registerPlugin)||S;return c.convertFileSrc||(c.convertFileSrc=h=>h),c.getPlatform=l,c.handleError=C,c.isNativePlatform=v,c.isPluginAvailable=u,c.pluginMethodNoop=I,c.registerPlugin=y,c.Exception=St,c.DEBUG=!!c.DEBUG,c.isLoggingEnabled=!!c.isLoggingEnabled,c.platform=c.getPlatform(),c.isNative=c.isNativePlatform(),c},Xe=e=>e.Capacitor=Ke(e),Mt=Xe(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),lt=Mt.registerPlugin;Mt.Plugins;class de{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let a=!1;this.listeners[t]||(this.listeners[t]=[],a=!0),this.listeners[t].push(n);const d=this.windowListeners[t];d&&!d.registered&&this.addWindowListener(d),a&&this.sendRetainedArgumentsForEvent(t);const o=async()=>this.removeListener(t,n);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,a){const i=this.listeners[t];if(!i){if(a){let d=this.retainedEventArguments[t];d||(d=[]),d.push(n),this.retainedEventArguments[t]=d}return}i.forEach(d=>d(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:a=>{this.notifyListeners(n,a)}}}unimplemented(t="not implemented"){return new Mt.Exception(t,It.Unimplemented)}unavailable(t="not available"){return new Mt.Exception(t,It.Unavailable)}async removeListener(t,n){const a=this.listeners[t];if(!a)return;const i=a.indexOf(n);this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(a=>{this.notifyListeners(t,a)}))}}const fe=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ge=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class tn extends de{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(a=>{if(a.length<=0)return;let[i,d]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=ge(i).trim(),d=ge(d).trim(),n[i]=d}),n}async setCookie(t){try{const n=fe(t.key),a=fe(t.value),i=`; expires=${(t.expires||"").replace("expires=","")}`,d=(t.path||"/").replace("path=",""),o=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${a||""}${i}; path=${d}; ${o};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}lt("CapacitorCookies",{web:()=>new tn});const en=async e=>new Promise((t,n)=>{const a=new FileReader;a.onload=()=>{const i=a.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},a.onerror=i=>n(i),a.readAsDataURL(e)}),nn=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(i=>i.toLocaleLowerCase()).reduce((i,d,o)=>(i[d]=e[t[o]],i),{})},an=(e,t=!0)=>e?Object.entries(e).reduce((a,i)=>{const[d,o]=i;let c,m;return Array.isArray(o)?(m="",o.forEach(s=>{c=t?encodeURIComponent(s):s,m+=`${d}=${c}&`}),m.slice(0,-1)):(c=t?encodeURIComponent(o):o,m=`${d}=${c}`),`${a}&${m}`},"").substr(1):null,sn=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),i=nn(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(i.includes("application/x-www-form-urlencoded")){const d=new URLSearchParams;for(const[o,c]of Object.entries(e.data||{}))d.set(o,c);n.body=d.toString()}else if(i.includes("multipart/form-data")||e.data instanceof FormData){const d=new FormData;if(e.data instanceof FormData)e.data.forEach((c,m)=>{d.append(m,c)});else for(const c of Object.keys(e.data))d.append(c,e.data[c]);n.body=d;const o=new Headers(n.headers);o.delete("content-type"),n.headers=o}else(i.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class on extends de{async request(t){const n=sn(t,t.webFetchExtra),a=an(t.params,t.shouldEncodeUrlParams),i=a?`${t.url}?${a}`:t.url,d=await fetch(i,n),o=d.headers.get("content-type")||"";let{responseType:c="text"}=d.ok?t:{};o.includes("application/json")&&(c="json");let m,s;switch(c){case"arraybuffer":case"blob":s=await d.blob(),m=await en(s);break;case"json":m=await d.json();break;case"document":case"text":default:m=await d.text()}const b={};return d.headers.forEach((l,p)=>{b[p]=l}),{data:m,headers:b,status:d.status,url:d.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}lt("CapacitorHttp",{web:()=>new on});const ee=lt("App",{web:()=>mt(()=>import("./web-CpMStiEf.js"),[],import.meta.url).then(e=>new e.AppWeb)}),he=lt("SplashScreen",{web:()=>mt(()=>import("./web-DXmUKyU6.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var ne;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ne||(ne={}));var xe;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(xe||(xe={}));const we=lt("StatusBar"),$e=lt("Network",{web:()=>mt(()=>import("./web-BexmyIjr.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),ce=lt("Preferences",{web:()=>mt(()=>import("./web-N4xrqlNB.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function Rt(e,t){const n=t==null?"":String(t);try{await ce.set({key:e,value:n})}catch{localStorage.setItem(e,n)}}async function Ot(e,t=""){try{const{value:n}=await ce.get({key:e});return n??t}catch{return localStorage.getItem(e)??t}}async function ln(e){try{await ce.remove({key:e})}catch{localStorage.removeItem(e)}}function pe(){var e,t;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((t=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&t.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const Y={getServerUrl:()=>Ot("nb_server_url",pe()),setServerUrl:e=>Rt("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>Ot("nb_auth_token",""),setToken:e=>Rt("nb_auth_token",e),clearToken:()=>ln("nb_auth_token"),getBusinessId:()=>Ot("nb_business_id",""),setBusinessId:e=>Rt("nb_business_id",e?String(e):""),getLastIdentifier:()=>Ot("nb_last_identifier",""),setLastIdentifier:e=>Rt("nb_last_identifier",e||"")},M={serverUrl:pe(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function rn(){M.serverUrl=await Y.getServerUrl(),M.token=await Y.getToken(),M.businessId=await Y.getBusinessId();try{const e=await $e.getStatus();M.online=!!e.connected,$e.addListener("networkStatusChange",t=>{M.online=!!t.connected,M.onNetworkChange&&M.onNetworkChange(M.online)})}catch{M.online=typeof navigator<"u"?navigator.onLine:!0}}function jt(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${M.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function w(e,t={}){const n=M.serverUrl||pe(),a={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...t.headers||{}};M.token&&(a.Authorization=`Bearer ${M.token}`),M.businessId&&(a["X-Business-Id"]=String(M.businessId));const i=Number(t.timeoutMs||15e3),d=new AbortController,o=setTimeout(()=>d.abort(),i);let c;try{c=await fetch(`${n}${e}`,{cache:"no-store",...t,headers:a,signal:d.signal})}catch(s){throw(s==null?void 0:s.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(o)}const m=await c.json().catch(()=>({}));if(c.status===401&&!t.skipAuthRedirect)throw M.token="",await Y.clearToken(),M.onUnauthorized&&M.onUnauthorized(),new Error(m.error||"Session expired. Please sign in again.");if(!c.ok)throw new Error(m.error||`Request failed (${c.status})`);return m}async function dn(e){const t=String(e||"").trim().replace(/\/+$/,""),n=new AbortController,a=setTimeout(()=>n.abort(),1e4);try{const i=await fetch(`${t}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!i.ok)throw new Error(`HTTP ${i.status}`);return i.json()}catch(i){throw(i==null?void 0:i.name)==="AbortError"?new Error("Connection timed out (10s)"):i}finally{clearTimeout(a)}}const cn=lt("Browser",{web:()=>mt(()=>import("./web-CpGqb_3q.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),pn=lt("Share",{web:()=>mt(()=>import("./web-wysUvZOD.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var ae;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(ae||(ae={}));var Be;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(Be||(Be={}));const un=lt("Filesystem",{web:()=>mt(()=>import("./web-De3Y9F88.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var ht;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(ht||(ht={}));var At;(function(e){e.Rear="REAR",e.Front="FRONT"})(At||(At={}));var ie;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(ie||(ie={}));class De extends de{async getPhoto(t){return new Promise(async(n,a)=>{if(t.webUseInput||t.source===ht.Photos)this.fileInputExperience(t,n,a);else if(t.source===ht.Prompt){let i=document.querySelector("pwa-action-sheet");i||(i=document.createElement("pwa-action-sheet"),document.body.appendChild(i)),i.header=t.promptLabelHeader||"Photo",i.cancelable=!1,i.options=[{title:t.promptLabelPhoto||"From Photos"},{title:t.promptLabelPicture||"Take Picture"}],i.addEventListener("onSelection",async d=>{d.detail===0?this.fileInputExperience(t,n,a):this.cameraExperience(t,n,a)})}else this.cameraExperience(t,n,a)})}async pickImages(t){return new Promise(async(n,a)=>{this.multipleFileInputExperience(n,a)})}async cameraExperience(t,n,a){if(customElements.get("pwa-camera-modal")){const i=document.createElement("pwa-camera-modal");i.facingMode=t.direction===At.Front?"user":"environment",document.body.appendChild(i);try{await i.componentOnReady(),i.addEventListener("onPhoto",async d=>{const o=d.detail;o===null?a(new St("User cancelled photos app")):o instanceof Error?a(o):n(await this._getCameraPhoto(o,t)),i.dismiss(),document.body.removeChild(i)}),i.present()}catch{this.fileInputExperience(t,n,a)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(t,n,a)}fileInputExperience(t,n,a){let i=document.querySelector("#_capacitor-camera-input");const d=()=>{var o;(o=i.parentNode)===null||o===void 0||o.removeChild(i)};i||(i=document.createElement("input"),i.id="_capacitor-camera-input",i.type="file",i.hidden=!0,document.body.appendChild(i),i.addEventListener("change",o=>{const c=i.files[0];let m="jpeg";if(c.type==="image/png"?m="png":c.type==="image/gif"&&(m="gif"),t.resultType==="dataUrl"||t.resultType==="base64"){const s=new FileReader;s.addEventListener("load",()=>{if(t.resultType==="dataUrl")n({dataUrl:s.result,format:m});else if(t.resultType==="base64"){const b=s.result.split(",")[1];n({base64String:b,format:m})}d()}),s.readAsDataURL(c)}else n({webPath:URL.createObjectURL(c),format:m}),d()}),i.addEventListener("cancel",o=>{a(new St("User cancelled photos app")),d()})),i.accept="image/*",i.capture=!0,t.source===ht.Photos||t.source===ht.Prompt?i.removeAttribute("capture"):t.direction===At.Front?i.capture="user":t.direction===At.Rear&&(i.capture="environment"),i.click()}multipleFileInputExperience(t,n){let a=document.querySelector("#_capacitor-camera-input-multiple");const i=()=>{var d;(d=a.parentNode)===null||d===void 0||d.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input-multiple",a.type="file",a.hidden=!0,a.multiple=!0,document.body.appendChild(a),a.addEventListener("change",d=>{const o=[];for(let c=0;c<a.files.length;c++){const m=a.files[c];let s="jpeg";m.type==="image/png"?s="png":m.type==="image/gif"&&(s="gif"),o.push({webPath:URL.createObjectURL(m),format:s})}t({photos:o}),i()}),a.addEventListener("cancel",d=>{n(new St("User cancelled photos app")),i()})),a.accept="image/*",a.click()}_getCameraPhoto(t,n){return new Promise((a,i)=>{const d=new FileReader,o=t.type.split("/")[1];n.resultType==="uri"?a({webPath:URL.createObjectURL(t),format:o,saved:!1}):(d.readAsDataURL(t),d.onloadend=()=>{const c=d.result;n.resultType==="dataUrl"?a({dataUrl:c,format:o,saved:!1}):a({base64String:c.split(",")[1],format:o,saved:!1})},d.onerror=c=>{i(c)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new De;const mn=lt("Camera",{web:()=>new De}),r=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),j=()=>new Date().toISOString().slice(0,10);function wt(e,t){const n=new Date(e||j());return n.setDate(n.getDate()+Number(t||0)),n.toISOString().slice(0,10)}function k(e,t="₹"){const n=Number(e||0),a=n<0?"-":"",i=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${a}${t}${i}`}function ft(e,t="₹"){const n=Number(e||0);return n===0?`${t}0`:k(n,t)}function z(e){if(!e)return"-";const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}-${t[2]}-${t[1]}`:String(e)}function bt(e){const t=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(t)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(t)?"chip chip-cancelled":["draft"].includes(t)?"chip chip-draft":"chip chip-unpaid"}let _e;function B(e){const t=document.getElementById("nbToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(_e),_e=setTimeout(()=>t.classList.remove("show"),2600))}function Q(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function D({title:e="",html:t="",center:n=!1,onOpen:a=null}){P();const i=document.createElement("div");i.id="nbSheetBackdrop",i.className=`sheet-backdrop ${n?"center":""}`,i.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${r(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${t}</div>
    </div>`,i.addEventListener("click",o=>{o.target===i&&P()}),document.body.appendChild(i);const d=document.getElementById("nbSheetCloseBtn");return d&&(d.onclick=P),a&&a(i),i}function P(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function Et({title:e,message:t,confirmLabel:n="Confirm",danger:a=!1}){return new Promise(i=>{D({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${r(t)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${a?"btn-danger":"btn-dark"}" id="nbConfirmOk">${r(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{P(),i(!1)},document.getElementById("nbConfirmOk").onclick=()=>{P(),i(!0)}}})})}async function ot(e){var t;if(e)try{if(/^(tel:|mailto:|upi:)/i.test(e)){if((t=window.NestBooksNative)!=null&&t.openExternal){window.NestBooksNative.openExternal(e);return}window.location.href=e;return}await cn.open({url:e})}catch{window.open(e,"_blank")}}function vt(e,t="Nest Books Document"){var a;if((a=window.NestBooksNative)!=null&&a.printHtml){window.NestBooksNative.printHtml(e,t);return}const n=window.open("","_blank");n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),300)):B("Print preview opened")}function $t(e="invoice",t="",n=""){return`${([e,t,n].map(d=>String(d||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function Bt(e="",t=""){const n=String(e||t||"Customer").trim(),a=String(t||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${a} - GST Invoice Manager.`}async function bn(e){var d;const[{jsPDF:t},n]=await Promise.all([mt(()=>import("./jspdf.es.min-C17iwspY.js").then(o=>o.j),[],import.meta.url),mt(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),a=n.default||n,i=document.createElement("iframe");i.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(i);try{await new Promise(S=>{let y=!1;const h=()=>{y||(y=!0,S())};i.onload=h;const E=i.contentDocument;E&&(E.open(),E.write(e),E.close()),setTimeout(h,180)});const o=i.contentDocument,c=Array.from((o==null?void 0:o.images)||[]);c.length&&await Promise.race([Promise.all(c.map(S=>S.complete?Promise.resolve():new Promise(y=>{S.onload=y,S.onerror=y}))),new Promise(S=>setTimeout(S,1500))]),await new Promise(S=>setTimeout(S,60));const m=(o==null?void 0:o.querySelector(".sheet"))||(o==null?void 0:o.body),s=Math.max((m==null?void 0:m.scrollHeight)||1123,((d=o==null?void 0:o.body)==null?void 0:d.scrollHeight)||1123);i.style.height=`${s+40}px`;const b=await a(m,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:s+40}),l=new t({orientation:"portrait",unit:"pt",format:"a4"}),p=l.internal.pageSize.getWidth(),v=l.internal.pageSize.getHeight(),g=16,u=p-g*2,$=v-g*2,x=Math.floor(b.width*$/u);let C=0,I=0;for(;C<b.height;){const S=Math.min(x,b.height-C),y=document.createElement("canvas");y.width=b.width,y.height=S;const h=y.getContext("2d");h.fillStyle="#ffffff",h.fillRect(0,0,y.width,y.height),h.drawImage(b,0,C,b.width,S,0,0,b.width,S),I>0&&l.addPage();const E=S*u/b.width;l.addImage(y.toDataURL("image/jpeg",.94),"JPEG",g,g,u,E,void 0,"FAST"),C+=S,I+=1}const f=l.output("datauristring");return String(f||"").split(",")[1]||""}finally{i.remove()}}async function nt({html:e,filename:t="invoice.pdf",title:n="Invoice PDF",text:a="",phone:i="",preferWhatsApp:d=!1}){var o;try{B("Generating PDF...");const c=t.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),m=await bn(e);if(!m)throw new Error("Empty PDF output");if((o=window.NestBooksNative)!=null&&o.sharePdfBase64){window.NestBooksNative.sharePdfBase64(m,c,a||"",i||"",!!d);return}try{const s=await un.writeFile({path:c,data:m,directory:ae.Cache});await pn.share({title:n,text:a,url:s.uri,dialogTitle:d?"Send PDF via WhatsApp":n});return}catch{const s=atob(m),b=new Uint8Array(s.length);for(let g=0;g<s.length;g+=1)b[g]=s.charCodeAt(g);const l=new Blob([b],{type:"application/pdf"}),p=URL.createObjectURL(l),v=document.createElement("a");v.href=p,v.download=c,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>URL.revokeObjectURL(p),5e3),d?Ut(a||n,i):B(`Saved ${c}`)}}catch(c){B((c==null?void 0:c.message)||"Could not create PDF, sharing text instead"),d&&Ut(a||n,i)}}function Ut(e,t=""){const n=String(t||"").replace(/\D/g,""),a=n.length===10?`91${n}`:n,i=a?`https://wa.me/${a}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;ot(i)}function qe({to:e="",subject:t="",body:n=""}){const a=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`;ot(a)}async function ue(){try{const e=await mn.getPhoto({quality:75,allowEditing:!1,resultType:ie.DataUrl,source:ht.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var i;const n=(i=t.files)==null?void 0:i[0];if(!n)return e(null);const a=new FileReader;a.onload=()=>e({dataBase64:a.result,filename:n.name}),a.readAsDataURL(n)},t.click()})}}function Nt(e,t){if(!t||t==="all")return!0;if(!e)return!1;const n=String(e).slice(0,10),a=j();return t==="today"?n===a:t==="month"?n.slice(0,7)===a.slice(0,7):t==="30d"?n>=wt(a,-30):!0}function xt({title:e="Select",items:t=[],labelFn:n=o=>o.name||"",subFn:a=()=>"",placeholder:i="Type to search...",onSelect:d}){const o=document.getElementById("nbPickerBackdrop");o&&o.remove();const c=document.createElement("div");c.id="nbPickerBackdrop",c.className="sheet-backdrop",c.style.zIndex="10002",c.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${r(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${r(i)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(c);const m=()=>c.remove();c.addEventListener("click",p=>{p.target===c&&m()}),document.getElementById("nbPickerCloseBtn").onclick=m;const s=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function l(p=""){const v=p.trim().toLowerCase(),g=t.filter(u=>v?`${n(u)} ${a(u)}`.toLowerCase().includes(v):!0).slice(0,60);s.innerHTML=g.length?g.map((u,$)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${$}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${r(n(u))}</div>
          ${a(u)?`<div class="text-xs muted">${r(a(u))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',s.querySelectorAll(".nb-pick-item").forEach(u=>{u.onclick=()=>{const $=g[Number(u.dataset.idx)];m(),$&&d&&d($)}})}b.oninput=p=>l(p.target.value),l(""),setTimeout(()=>b.focus(),50)}const vn=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,yn=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,fn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,gn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,hn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,xn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,wn=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,$n=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Bn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,_n=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,kn=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,Sn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,In=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,En=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,Pn=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Nn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Cn=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,An=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Tn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Dn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,qn=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,T={invoices:vn,retail:yn,quotation:fn,einvoice:gn,eway:hn,autosync:xn,proforma:wn,receipts:$n,debitnote:Bn,creditnote:_n,challan:kn,purchases:Sn,paymentsMade:In,digitalSign:En,inventory:Pn,ledgers:Nn,reports:Cn,expenses:An,jobWork:Tn,payShop:Dn,payTax:qn};function Ht(e,t){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${t}"></div>`}function Yt(e,t){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${t}"></div>`}function pt(e,t="#EFF6FF",n="#2563EB",a=""){return`<div class="tile-icon ${a}" style="background:${t};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const H={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',trashRestore:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},se="1.0.9",st={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Fn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Ct=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],Jt=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],Dt=[0,5,12,18,28];function Rn(e,{onLoginSuccess:t}){let n="login";async function a(){const i=await Y.getLastIdentifier();e.innerHTML=`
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
                  <input class="input" name="identifier" value="${r(i||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${r(M.serverUrl)}</strong><br>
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
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",a()},document.getElementById("tabRegBtn").onclick=()=>{n="register",a()},document.getElementById("serverCfgBtn").onclick=()=>Fe(a);const d=document.getElementById("loginForm");d&&(d.onsubmit=async c=>{var s;c.preventDefault();const m=document.getElementById("loginSubmitBtn");m.disabled=!0,m.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(d).entries()),l=await w("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});M.token=l.token,M.businessId=String(((s=l.user)==null?void 0:s.business_id)||""),await Y.setToken(l.token),await Y.setBusinessId(M.businessId),await Y.setLastIdentifier(b.identifier),B(`Welcome, ${l.user.name}`),await t()}catch(b){B(b.message)}finally{m.disabled=!1,m.textContent="Sign In to Nest Books"}});const o=document.getElementById("registerForm");o&&(o.onsubmit=async c=>{var s;c.preventDefault();const m=document.getElementById("regSubmitBtn");m.disabled=!0,m.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(o).entries()),l=await w("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});M.token=l.token,M.businessId=String(((s=l.user)==null?void 0:s.business_id)||""),await Y.setToken(l.token),await Y.setBusinessId(M.businessId),await Y.setLastIdentifier(b.email||b.mobile),B("Account created"),await t()}catch(b){B(b.message)}finally{m.disabled=!1,m.textContent="Create Nest Books Account"}})}a()}function Fe(e=null){D({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${r(M.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Fn.map(t=>`<button type="button" class="filter-chip srv-preset" data-url="${r(t.url)}">${r(t.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const t=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(a=>{a.onclick=()=>{t.value=a.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const a=await dn(t.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${r(a.version||"1.0.0")})</span>`}catch(a){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${r(a.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const a=t.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(a))return B("Enter a valid http:// or https:// URL");M.serverUrl=a,await Y.setServerUrl(a),P(),B("Server URL saved"),e&&e()}}})}function qt(e,t="einvoice"){var a,i;const n=((i=(a=e.boot)==null?void 0:a.business)==null?void 0:i.id)||"1";return t==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function Re(e){try{return!!localStorage.getItem(qt(e,"einvoice"))}catch{return!1}}function Oe(e){try{return!!localStorage.getItem(qt(e,"eway"))}catch{return!1}}function Tt(){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{P(),ot(st.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{P(),ot(st.whatsappUrl)}}})}function Le(e,{title:t,targetScreen:n}){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{P(),e.navigate(n)}}})}function ze(e){Le(e,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Me(e){Le(e,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function oe(e,t,n,a){return`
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
        <input class="input p-user" value="${r(a)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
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
    </form>`}function je(e,t,n,a,i){document.getElementById("portalBackBtn").onclick=()=>t.back(),document.getElementById("portalHelpBtn").onclick=()=>Tt(),e.querySelectorAll(".p-call-help").forEach(d=>{d.onclick=()=>Tt()}),e.querySelectorAll(".p-toggle-pass").forEach(d=>{d.onclick=()=>{const o=d.parentElement.querySelector(".p-pass");o&&(o.type=o.type==="password"?"text":"password")}}),e.querySelectorAll(".portal-login-form").forEach(d=>{d.onsubmit=o=>{o.preventDefault();const c=d.querySelector(".p-gstin").value.trim().toUpperCase(),m=d.querySelector(".p-user").value.trim(),s=d.querySelector(".p-pass").value;if(c.length<15)return B("Enter a valid 15-character GSTIN");if(!m||!s)return B("Enter Username and Password");localStorage.setItem(qt(t,n),JSON.stringify({gstin:c,username:m,linkedAt:new Date().toISOString()})),B(i),t.navigate(a)}})}function On(e,t){var i;const n=((i=t.boot)==null?void 0:i.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(qt(t,"einvoice"))||"{}")}catch{a={}}e.innerHTML=`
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
        ${oe("einv","E-Invoice System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,je(e,t,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function Ln(e,t){var d;const n=((d=t.boot)==null?void 0:d.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(qt(t,"eway"))||"{}")}catch{a={}}const i=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];e.innerHTML=`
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
        ${oe("ewb1","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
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
          ${i.map(([o,c,m,s])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${s?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${s}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${m};display:grid;place-items:center;font-size:28px">${o}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${c}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${oe("ewb2","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,je(e,t,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function Ue(e=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${e?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${r(e)}</div>`:""}
      </div>
    </div>`}function zn(e,t){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];e.innerHTML=`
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
            ${n.map(([a,i,d])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${a}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${i}</div>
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>t.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Tt(),document.getElementById("bcSetupNowBtn").onclick=()=>t.navigate("autosync-integration")}function Mn(e,t){var c,m;const n=((c=t.boot)==null?void 0:c.business)||{},a=((m=t.boot)==null?void 0:m.current_user)||{},i=n.phone||a.mobile||a.email||"Business Account";e.innerHTML=`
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
              <div style="font-size:15px;font-weight:700;color:#111827">${r(i)}</div>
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>t.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Tt(),document.getElementById("bcTermsLink").onclick=s=>{s.preventDefault(),s.stopPropagation(),D({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>P()}})};const d=document.getElementById("bcAgreeChk"),o=document.getElementById("bcProceedBtn");d.onchange=()=>{o.disabled=!d.checked,o.style.opacity=d.checked?"1":"0.55"},o.onclick=async()=>{if(d.checked){o.disabled=!0,o.textContent="Connecting...";try{await w("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await t.reloadBoot(),B("Bharat Connect Autosync enabled"),t.navigate("tax-settings")}catch(s){B(s.message||"Could not enable Autosync"),o.disabled=!1,o.textContent="Proceed"}}}}async function ke(e,t){var c,m,s,b,l;const n=((c=t.boot)==null?void 0:c.business)||{},a=!!(n.gstin||"").trim(),i=[{label:"e-Invoice",screen:"module-einvoice",img:T.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:T.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:T.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:T.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:T.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:T.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:T.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:T.challan}],d=[{label:"Purchases",screen:"purchases",img:T.purchases},{label:"Payments Made",screen:"payments-made",img:T.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:T.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:T.inventory},{label:"Ledgers",screen:"ledgers",img:T.ledgers},{label:"Reports",screen:"reports",img:T.reports},{label:"Expenses",screen:"expenses",img:T.expenses},{label:"Job Work",screen:"module-job-work",img:T.jobWork,badge:"New"}];let o=null;try{o=await w("/api/dashboard")}catch{o=null}e.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${r(n.name||"Nest Books")}</span>
          </div>
          <div class="gst-status-pill ${a?"reg":"unreg"}">
            ${a?`GST · ${r(n.gstin)}`:"Unregistered"}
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
          ${Yt(T.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${Yt(T.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${Yt(T.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${i.map(p=>`
            <button type="button" class="action-tile" data-nav="${p.screen}">
              ${p.badge?`<span class="badge-new">${p.badge}</span>`:""}
              ${Ht(p.img,r(p.label))}
              <span class="tile-label">${r(p.label)}</span>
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
              ${Ht(p.img,r(p.label))}
              <span class="tile-label">${r(p.label)}</span>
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
          <div class="kpi-pill"><span>You Will Receive</span><strong>${o?ft(((m=o.kpis)==null?void 0:m.receivables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>You Will Pay</span><strong>${o?ft(((s=o.kpis)==null?void 0:s.payables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${o?ft(((b=o.kpis)==null?void 0:b.cash_bank)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${o?ft(((l=o.kpis)==null?void 0:l.gst_payable)??0):"—"}</strong></div>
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
  `,document.getElementById("openDrawerBtn").onclick=()=>t.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>Gt(t),document.getElementById("topCreateInvBtn").onclick=()=>t.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>t.navigate("invoice-create"),e.querySelectorAll("[data-nav]").forEach(p=>{p.onclick=()=>{const v=p.dataset.nav;if(v==="module-einvoice"&&!Re(t)){ze(t);return}if(v==="module-eway-bill"&&!Oe(t)){Me(t);return}t.navigate(v)}})}function jn(e,t){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",T.invoices],["Retail Invoices","retail",T.retail],["Quotations","quotations",T.quotation],["Proforma Invoices","module-proforma",T.proforma],["Delivery Challans","module-delivery-challans",T.challan],["Payment Receipts","payment-receipts",T.receipts],["Credit Notes","module-credit-notes",T.creditnote],["Sales Debit Notes","module-sales-debit-note",T.debitnote],["Sales Orders","sales-orders",T.invoices],["e-Invoice","module-einvoice",T.einvoice],["e-Way Bills","module-eway-bill",T.eway],["Export Invoices","module-export-invoice",T.proforma],["Recurring Invoices","module-recurring-invoices",T.autosync],["Refund Vouchers","module-refund-vouchers",T.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",T.purchases],["Purchase Orders","purchase-orders",T.purchases],["Debit Notes","module-debit-notes",T.debitnote],["Payments Made","payments-made",T.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",T.paymentsMade],["Expenses","expenses",T.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",T.reports],["Inventory & Stock","inventory",T.inventory],["Party Ledgers","ledgers",T.ledgers],["Masters (Party & Item)","masters",T.retail],["Banking & Cash","banking",T.expenses],["Accounting","accounting",T.ledgers],["Financial Reports","reports",T.reports],["Job Work","module-job-work",T.jobWork],["Digital Signature","digital-signature",T.digitalSign],["Manage Staff","staff",T.paymentsMade],["GST Filing","gst-filing",T.einvoice],["Restore Deleted Docs","restore-deleted",T.autosync]]}];e.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${n.map(a=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${r(a.title)}</h2>
          <div class="action-grid-3">
            ${a.items.map(([i,d,o])=>`
              <button type="button" class="action-tile" data-nav="${d}">
                ${Ht(o,r(i))}
                <span class="tile-label">${r(i)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>t.back(),e.querySelectorAll("[data-nav]").forEach(a=>{a.onclick=()=>{const i=a.dataset.nav;if(i==="module-einvoice"&&!Re(t)){ze(t);return}if(i==="module-eway-bill"&&!Oe(t)){Me(t);return}t.navigate(i)}})}function Gt(e){var a,i,d;const t=((a=e.boot)==null?void 0:a.businesses)||[],n=(d=(i=e.boot)==null?void 0:i.business)==null?void 0:d.id;D({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${t.map(o=>`
          <button type="button" class="doc-card switch-biz-row" data-id="${o.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${o.id===n?"#171022":"#e5e7eb"}">
            <div>
              <div class="fw-700">${r(o.name)}</div>
              <div class="text-xs muted">${r(o.state||"India")} · ${o.gstin?r(o.gstin):"Unregistered"}</div>
            </div>
            ${o.id===n?'<span class="chip chip-paid">Active</span>':'<span class="text-xs fw-700" style="color:#2563eb">Select</span>'}
          </button>
        `).join("")}
      </div>
      <details>
        <summary style="font-weight:700;color:#2563eb;cursor:pointer;padding:6px 0">+ Create New Company</summary>
        <form id="addCompanyForm" style="margin-top:10px">
          <div class="field"><label>Business Name</label><input class="input" name="name" required></div>
          <div class="row-2">
            <div class="field"><label>State</label><select class="select" name="state">${Ct.map(o=>`<option ${o==="Maharashtra"?"selected":""}>${r(o)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(c=>{c.onclick=async()=>{const m=Number(c.dataset.id);await w("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:m})}).catch(()=>{}),M.businessId=String(m),await Y.setBusinessId(M.businessId),P(),B("Switched active business"),await e.reloadBoot(),e.rerender()}});const o=document.getElementById("addCompanyForm");o&&(o.onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(o).entries()),s=await w("/api/businesses",{method:"POST",body:JSON.stringify(m)});M.businessId=String(s.id),await Y.setBusinessId(M.businessId),P(),B("New business created"),await e.reloadBoot(),e.rerender()})}})}async function Un(e,t){let n="fy",a="sales",i="2026-04-01",d=j();function o(b){n=b;const l=j();b==="month"?(i=`${l.slice(0,7)}-01`,d=l):b==="30d"?(i=wt(l,-30),d=l):(i="2026-04-01",d=l),c()}async function c(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${Q(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>t.back();try{const b=await w(`/api/dashboard?from=${encodeURIComponent(i)}&to=${encodeURIComponent(d)}`),l=b.kpis||{},p=b.trend||[];s(b,l,p)}catch(b){B(b.message)}}function m(b,l){const p=b.map(C=>Number(C[l]||0)),v=Math.max(1,...p),g=320,u=130,$=Math.max(12,Math.floor((g-24)/Math.max(1,b.length))-6),x=b.map((C,I)=>{const f=14+I*((g-28)/Math.max(1,b.length)),S=Math.max(3,Number(C[l]||0)/v*86),y=98-S,h=l==="sales"?"#f5c518":l==="purchases"?"#2563eb":l==="collections"?"#16a34a":"#ea580c";return`<rect x="${f.toFixed(1)}" y="${y.toFixed(1)}" width="${$}" height="${S.toFixed(1)}" rx="4" fill="${h}" />
              <text x="${(f+$/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${r((C.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${g} ${u}" style="width:100%;height:140px;display:block">${x}</svg>`}function s(b,l,p){const v=b.outstanding_receivables||[],g=b.outstanding_payables||[],u=p.reduce((I,f)=>I+Number(f.sales||0),0),$=p.reduce((I,f)=>I+Number(f.purchases||0),0),x=p.reduce((I,f)=>I+Number(f.collections||0),0),C=p.reduce((I,f)=>I+Number(f.expenses||0),0);e.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${z(i)} → ${z(d)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${k(l.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${k(l.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${k(l.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${k(l.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${ft(l.sales??u)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${ft(l.purchases??$)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${ft(l.collections??x)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${ft(l.expenses??C)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(I=>`<button type="button" class="filter-chip ${a===I?"active":""}" data-trend="${I}">${I[0].toUpperCase()+I.slice(1)}</button>`).join("")}
          </div>
          ${p.length?m(p,a):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${v.length})</h2>
          ${v.length?v.slice(0,6).map(I=>`
            <div class="list-row">
              <div><div class="fw-700">${r(I.customer_name||I.number)}</div><div class="text-xs muted">${r(I.number)} · Due ${z(I.due_date)}</div></div>
              <strong style="color:#16a34a">${k(I.balance??I.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${g.length})</h2>
          ${g.length?g.slice(0,6).map(I=>`
            <div class="list-row">
              <div><div class="fw-700">${r(I.supplier_name||I.number)}</div><div class="text-xs muted">${r(I.number)} · ${z(I.purchase_date)}</div></div>
              <strong style="color:#dc2626">${k(I.balance??I.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>t.back(),document.getElementById("dashRefreshBtn").onclick=c,e.querySelectorAll("[data-range]").forEach(I=>{I.onclick=()=>o(I.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(I=>{I.onclick=()=>{a=I.dataset.trend,s(b,l,p)}})}c()}async function Hn(e,t){let n="overview";async function a(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${Q(4)}</div>`;try{const[d,o,c,m]=await Promise.all([w("/api/payments"),w("/api/invoices"),w("/api/purchases"),w("/api/dashboard")]);i(d,o,c,m)}catch(d){B(d.message)}}function i(d,o,c,m){var R,O,N;const s=((R=t.boot)==null?void 0:R.business)||{},b=d.filter(_=>_.party_type==="customer"),l=d.filter(_=>_.party_type==="supplier"),p=o.filter(_=>Number(_.grand_total)>Number(_.paid_amount||0)&&_.status!=="Cancelled"),v=c.filter(_=>Number(_.grand_total)>Number(_.paid_amount||0)),g=b.reduce((_,U)=>_+Number(U.amount||0),0),u=l.reduce((_,U)=>_+Number(U.amount||0),0),$=Number(((O=m==null?void 0:m.kpis)==null?void 0:O.gst_payable)??((N=m==null?void 0:m.cards)==null?void 0:N.gstToPay)??0),x=[["Credit Card Bill...","Business Card Bill",H.wallet],["Mobile Prepaid","Prepaid Plans",H.billPhonePre],["Mobile Postpaid","Monthly Postpaid",H.billPhonePost],["FASTag","Fleet Tolls",H.truck],["Electricity","Office Power Utility",H.bulb],["Insurance (Health /...","Business & Health Cover",H.shield],["DTH","TV Services",H.dish],["Broadband Postpaid","Internet / Leased Line",H.router]];e.innerHTML=`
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
              <img src="${T.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${k($)}</div>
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
              ${x.map(([_,U,X])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${r(_)}" data-desc="${r(U)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${X}</svg>
                  </div>
                  <span class="tile-label">${r(_)}</span>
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
                <div><div style="font-size:11px;font-weight:800;color:#111827">${r(s.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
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
            <button type="button" class="filter-chip active" data-tab="history">History (${d.length})</button>
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${p.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${d.length?d.map(_=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${r(_.party_name||"-")} <span class="chip ${_.party_type==="customer"?"chip-paid":"chip-unpaid"}">${_.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${z(_.payment_date)} · ${r(_.payment_mode||_.mode||"Bank")} ${_.reference?`· Ref: ${r(_.reference)}`:""}</div>
                </div>
                <strong style="color:${_.party_type==="customer"?"#16a34a":"#dc2626"}">${k(_.amount)}</strong>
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
            ${p.length?p.map(_=>{const U=Number(_.grand_total)-Number(_.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${r(_.customer_name)}</div>
                    <div class="text-xs muted">${r(_.number)} · Total ${k(_.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${k(U)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${_.id}" data-cid="${_.customer_id}" data-due="${U}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${v.length})</h2>
            ${v.length?v.map(_=>{const U=Number(_.grand_total)-Number(_.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${r(_.supplier_name)}</div>
                    <div class="text-xs muted">${r(_.number)} · ${z(_.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${k(U)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${_.supplier_id}" data-due="${U}" data-id="${_.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>ut("customer",{},a,t);const C=document.getElementById("payProfileBtn");C&&(C.onclick=()=>t.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(_=>{_.onclick=()=>{n=_.dataset.tab,i(d,o,c,m)}});const I=document.getElementById("openPayHistoryTab");I&&(I.onclick=()=>{n="history",i(d,o,c,m)});const f=document.getElementById("actBizPayBtn");f&&(f.onclick=()=>ut("supplier",{},a,t));const S=document.getElementById("actCollectBtn");S&&(S.onclick=()=>ut("customer",{},a,t));const y=document.getElementById("actPayLinkBtn");y&&(y.onclick=()=>Gn(s,p));const h=document.getElementById("actTaxBtn");h&&(h.onclick=()=>t.navigate("gst-filing"));const E=document.getElementById("promoCreateInvBtn");E&&(E.onclick=()=>t.navigate("invoice-create"));const q=(_,U)=>{D({title:`${_} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${r(_)} (${r(U)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},A=document.getElementById("bbpsFeeInfoBtn");A&&(A.onclick=()=>q("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(_=>{_.onclick=()=>q(_.dataset.service,_.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(_=>{_.onclick=()=>ut("customer",{party_id:_.dataset.cid,document_id:_.dataset.id,amount:_.dataset.due},a,t)}),e.querySelectorAll(".pay-sup-btn").forEach(_=>{_.onclick=()=>ut("supplier",{party_id:_.dataset.sid,document_id:_.dataset.id,amount:_.dataset.due},a,t)})}a()}function ut(e,t={},n,a){var d,o;const i=e==="customer"?((d=a.boot)==null?void 0:d.customers)||[]:((o=a.boot)==null?void 0:o.suppliers)||[];D({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${e==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${i.map(c=>`<option value="${c.id}" ${String(c.id)===String(t.party_id||"")?"selected":""}>${r(c.name)}</option>`).join("")}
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
      </form>`,onOpen:()=>{const c=document.getElementById("nbRecordPayForm");c.onsubmit=async m=>{m.preventDefault();const s=Object.fromEntries(new FormData(c).entries());s.party_type=e,t.document_id&&(s.document_id=Number(t.document_id)),await w("/api/payments",{method:"POST",body:JSON.stringify(s)}),P(),B("Payment saved & synced"),n&&n()}}})}function Gn(e,t){const n=(e.upi_id||"").trim();D({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${r(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${t.map(a=>`<option value="${Number(a.grand_total)-Number(a.paid_amount||0)}" data-no="${r(a.number)}">${r(a.number)} · ${r(a.customer_name)} (${k(Number(a.grand_total)-Number(a.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const a=document.getElementById("closeUpiMissing");if(a){a.onclick=P;return}const i=document.getElementById("upiInvSel"),d=document.getElementById("upiAmtInput");i.onchange=()=>{i.value&&(d.value=Number(i.value).toFixed(2))};const o=()=>{const c=Number(d.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${c}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!d.value)return B("Enter amount");const c=o();Ut(`Hello, please pay ₹${d.value} to ${e.name} via UPI ID ${n}.
UPI Link: ${c}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!d.value)return B("Enter amount");ot(o())}}})}async function Wn(e,t){var o,c;const n=((o=t.boot)==null?void 0:o.business)||{},a=((c=t.boot)==null?void 0:c.current_user)||{},i=jt(n.logo_url),d=[["Invoices","invoice",T.invoices,""],["Quotations","quotation",T.quotation,""],["Purchases","purchase",T.purchases,""],["E-Invoices","einvoice",T.einvoice,"Setup"],["eWay Bills","ewaybill",T.eway,"Setup"],["Debit Note","debit-note",T.debitnote,""],["Credit Note","credit-note",T.creditnote,""],["Payment Receipts","payment-receipt",T.receipts,""],["Delivery Challan","delivery-challan",T.challan,""]];e.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${r(a.name||"Owner")} · ${r(a.role||"Owner")}</div>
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
          ${i?`<img src="${r(i)}" alt="${r(n.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${r(n.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${r(a.email||a.mobile||"Account")})</span></span><span>›</span></button>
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
          ${d.map(([m,s,b,l])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${s}" data-label="${r(m)}">
              ${l?`<span class="badge-new">${l}</span>`:""}
              ${Ht(b,r(m))}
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
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>Gt(t),document.getElementById("setCompanyBtn").onclick=()=>Gt(t),document.getElementById("editBizProfileBtn").onclick=()=>Zt(t),document.getElementById("addMoreBizBtn").onclick=()=>Zt(t,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const m=await ue();if(m)try{const s=await w("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:m.dataBase64,folder:"logos",filename:m.filename})});await w("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:s.url})}),B("Company logo updated & synced"),await t.reloadBoot(),t.rerender()}catch(s){B(s.message)}},document.getElementById("setProfileBtn").onclick=()=>D({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${r(a.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${r(a.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${r(a.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${r(a.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${r(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>Zt(t)}}),document.getElementById("setPasswordBtn").onclick=()=>Qn(),document.getElementById("setStaffBtn").onclick=()=>t.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>Vn(),document.getElementById("setPrefixBtn").onclick=()=>Jn(t),document.getElementById("setFyBtn").onclick=()=>Yn(),document.getElementById("setPrintBtn").onclick=()=>Zn(t),document.getElementById("setBankBtn").onclick=()=>Kn(t),document.getElementById("setSignBtn").onclick=()=>t.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>t.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>Xn(),document.getElementById("setRestoreBtn").onclick=()=>t.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>ea(t),document.getElementById("setServerBtn").onclick=()=>Fe(()=>t.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var m,s;B("Checking for latest updates..."),window.__nbOtaStatus=(b,l)=>{b==="up_to_date"?B(`Already on latest version (${l||se})`):b==="downloading"?B(`Downloading update v${l||""}...`):b==="native_apk_required"?B("New APK update available on website Settings"):b==="error"&&B(`Update check failed: ${l||"offline"}`)},(m=window.NestBooksNative)!=null&&m.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await t.reloadBoot(),(s=window.NestBooksNative)!=null&&s.checkOtaUpdate||B("Refreshed latest data"),t.rerender()}catch(b){B((b==null?void 0:b.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(m=>{m.onclick=()=>ta(m.dataset.key,m.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>D({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>D({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${r(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await Et({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await t.logout()}}function Zt(e,t=!1){var a;const n=((a=e.boot)==null?void 0:a.business)||{};D({title:t?"Additional Business Details":"Edit Company Profile",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Business Name</label><input class="input" name="name" value="${r(n.name||"")}" required></div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r(n.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${r(n.pan||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state">${Ct.map(i=>`<option ${i===n.state?"selected":""}>${r(i)}</option>`).join("")}</select></div>
          <div class="field"><label>Phone</label><input class="input" name="phone" value="${r(n.phone||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Email</label><input class="input" name="email" value="${r(n.email||"")}"></div>
          <div class="field"><label>Website</label><input class="input" name="website" value="${r(n.website||"")}"></div>
        </div>
        <div class="field"><label>Business Address</label><textarea class="textarea" name="address">${r(n.address||"")}</textarea></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${r(n.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const i=document.getElementById("editBizSheetForm");i.onsubmit=async d=>{d.preventDefault();const o={...n,...Object.fromEntries(new FormData(i).entries())};await w("/api/business",{method:"PUT",body:JSON.stringify(o)}),P(),B("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function Qn(){D({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async t=>{t.preventDefault();try{await w("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),P(),B("Password updated")}catch(n){B(n.message)}}}})}async function Vn(){const e=await w("/api/template-settings");let t="invoice";function n(){const a=e[t]||{},i=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];D({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${[["invoice","Invoice"],["quotation","Quotation"],["purchase","Purchase"]].map(([d,o])=>`<option value="${d}" ${t===d?"selected":""}>${o}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${i.map(([d,o])=>`<option value="${d}" ${(a.template_key||"classic")===d?"selected":""}>${r(o)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${r(a.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${r(a.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${a.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${a.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${a.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${a.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${a.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${r(a.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=o=>{t=o.target.value,n()};const d=document.getElementById("tplForm");d.onsubmit=async o=>{o.preventDefault();const c={doc_type:t,template_key:d.template_key.value,accent_color:d.accent_color.value,header_label:d.header_label.value,footer_note:d.footer_note.value,show_logo:d.show_logo.checked,show_hsn:d.show_hsn.checked,show_gst_breakup:d.show_gst_breakup.checked,show_bank_details:d.show_bank_details.checked,show_signature:d.show_signature.checked,show_terms:!0};await w("/api/template-settings",{method:"PUT",body:JSON.stringify(c)}),P(),B("Template saved & synced")}}})}n()}async function Jn(e){const t=await w("/api/prefix-settings");D({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([a,i,d])=>`<div class="field"><label>${r(i)}</label><input class="input" name="${a}" value="${r(t[a]??d)}" placeholder="${d}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const a=document.getElementById("pfxForm");a.onsubmit=async i=>{i.preventDefault(),await w("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(a).entries()))}),P(),B("Prefix settings synced"),await e.reloadBoot()}}})}async function Yn(){const e=await w("/api/sequence-reset"),t=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");D({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async a=>{a.preventDefault(),await w("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),P(),B("Sequence reset setting saved")}}})}async function Zn(e){const t=await w("/api/format-settings");D({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${t.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${t.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${t.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${t.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${t.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${t.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async a=>{a.preventDefault(),await w("/api/format-settings",{method:"PUT",body:JSON.stringify({...t,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),P(),B("Print format saved"),await e.reloadBoot()}}})}function Kn(e){var n;const t=((n=e.boot)==null?void 0:n.business)||{};D({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${r(t.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${r(t.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("bankSetForm");a.onsubmit=async i=>{i.preventDefault(),await w("/api/business",{method:"PUT",body:JSON.stringify({...t,...Object.fromEntries(new FormData(a).entries())})}),P(),B("Bank details synced"),await e.reloadBoot()}}})}async function Xn(){const e=await w("/api/auto-payment-reminder");D({title:"Auto Payment Reminders & Notifications",html:`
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
      </form>`,onOpen:()=>{const t=document.getElementById("remForm");t.onsubmit=async n=>{n.preventDefault(),await w("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:t.enabled.checked,send_whatsapp:t.send_whatsapp.checked,send_email:t.send_email.checked,on_due_date:t.on_due_date.checked,before_due_days:Number(t.before_due_days.value||3),after_due_days:Number(t.after_due_days.value||7),message_template:t.message_template.value})}),P(),B("Reminder settings saved")}}})}async function ta(e,t){const a=(await w("/api/document-settings"))[e]||{};D({title:`${t} Settings`,html:`
      <form id="singleDocSetForm">
        ${e==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${a.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${a.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${a.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${a.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${a.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${a.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${r(t)} Settings</button>
      </form>`,onOpen:()=>{const i=document.getElementById("singleDocSetForm");i.onsubmit=async d=>{d.preventDefault();const o={...a,cash_discount:i.cash_discount.checked,additional_charges:i.additional_charges.checked,round_off:i.round_off.checked,show_signature:i.show_signature.checked};i.receive_payment&&(o.receive_payment=i.receive_payment.checked),i.party_balance&&(o.party_balance=i.party_balance.checked),await w("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:o})}),P(),B(`${t} settings synced`)}}})}function ea(e){let t="customers";function n(){var d,o,c;const i=(t==="customers"?((d=e.boot)==null?void 0:d.customers)||[]:t==="suppliers"?((o=e.boot)==null?void 0:o.suppliers)||[]:((c=e.boot)==null?void 0:c.products)||[]).map(m=>`<option value="${m.id}">${r(m.name)}</option>`).join("");D({title:"Merge Duplicate Records",html:`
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
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(s=>{s.onclick=()=>{t=s.dataset.mt,n()}});const m=document.getElementById("mergeForm");m.onsubmit=async s=>{s.preventDefault();const b=Number(m.source_id.value),l=Number(m.target_id.value);if(!b||!l||b===l)return B("Select two different records to merge");await Et({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await w(`/api/${t}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:l,duplicate_id:b,primary_id:l})}),P(),B("Records merged & synced"),await e.reloadBoot())}}})}n()}const na=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],aa=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function me(e){D({title:"Talk To Our Expert",center:!0,html:`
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
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>ot(st.phoneHref),document.getElementById("supWaBtn").onclick=()=>ot(st.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>ot(`${st.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{P(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{P(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{P(),e.navigate("help-center")}}})}function ia(e,t){e.innerHTML=`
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
        ${aa.map(([n,a])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${r(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${r(a)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${na.map(([n,a])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${r(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${r(a)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>t.back(),document.getElementById("helpCallExpertBtn").onclick=()=>me(t),document.getElementById("hcPhone").onclick=()=>ot(st.phoneHref),document.getElementById("hcEmail").onclick=()=>ot(st.mailtoHref),document.getElementById("hcWa").onclick=()=>ot(st.whatsappUrl)}const Kt={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function Se(e="",t=""){if(t&&/^\d{2}/.test(t))return t.slice(0,2);const n=String(e||"").replace(/\s*\(New\)$/i,"").trim();return Kt[n]||Kt[Object.keys(Kt).find(a=>a.toLowerCase()===n.toLowerCase())]||"-"}function sa(e){const t=Math.round(Math.abs(Number(e||0)));if(t===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],a=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],i=l=>l<20?n[l]:`${a[Math.floor(l/10)]}${l%10?" "+n[l%10]:""}`,d=l=>{const p=Math.floor(l/100),v=l%100;return`${p?n[p]+" Hundred":""}${p&&v?" ":""}${v?i(v):""}`.trim()};let o=[];const c=Math.floor(t/1e7),m=Math.floor(t%1e7/1e5),s=Math.floor(t%1e5/1e3),b=t%1e3;return c&&o.push(`${i(c)} Crore`),m&&o.push(`${i(m)} Lakh`),s&&o.push(`${i(s)} Thousand`),b&&o.push(d(b)),`${o.join(" ")} Rupees Only`}function Xt(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function oa(e="",t=""){if(!e)return{holder:t||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof e=="object")return{holder:e.holder||t||"-",acc:e.account_no||e.acc||"-",ifsc:e.ifsc||"-",bank:e.bank_name||e.bank||"-",branch:e.branch||"-"};const n=String(e),a=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),i=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),d=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),o=n.match(/Branch[:\s-]*([^\n,|]+)/i),c=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:c?c[1].trim():t||"-",acc:a?a[1].trim():n.trim(),ifsc:i?i[1].trim():"-",bank:d?d[1].trim():"-",branch:o?o[1].trim():"-"}}function tt(e,t={},n="Tax Invoice",a=""){let i=a;if(!i)try{i=n==="Quotation"?localStorage.getItem("nb_quotation_template")||"Classic":localStorage.getItem("nb_invoice_template")||"Classic"}catch{i="Classic"}const d=String(i||"Classic").toLowerCase(),o=jt(t.logo_url),c=jt(e.signature_url||""),m=e.items||[],s=Number(e.igst_total||0)>0,b=m.reduce((_,U)=>_+Number(U.quantity||0),0),l=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),p=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:{},v=oa(p.bank||t.bank_details,t.name),g=t.state||"",u=e.place_of_supply||e.customer_state||g,$=Se(g,t.gstin),x=Se(u,e.customer_gstin),C=e.terms_conditions||t.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,I=String(C).split(/\r?\n/).filter(Boolean).map(_=>`<div>${r(_)}</div>`).join(""),f=Math.max(0,6-m.length),S=m.map((_,U)=>{const X=Number(_.quantity||0),at=Number(_.rate||0),rt=Number(_.gst_rate||0),et=Number(_.taxable_amount??X*at),G=Number(_.cgst??(s?0:et*rt/200)),W=Number(_.sgst??(s?0:et*rt/200)),V=Number(_.igst??(s?et*rt/100:0)),Z=Number(_.total??et+G+W+V);return`
      <tr>
        <td class="c">${U+1}</td>
        <td><strong>${r(_.product_name||_.description||"Item")}</strong>${_.description&&_.product_name?`<br><span class="muted">${r(_.description)}</span>`:""}</td>
        <td class="c">${r(_.hsn_sac||"-")}</td>
        <td class="r">${Xt(X)}</td>
        <td class="c">${r(_.unit||"PCS")}</td>
        <td class="r">${Xt(at)}</td>
        <td class="r">${k(et)}</td>
        ${s?`
          <td class="r">${rt.toFixed(2)}%</td>
          <td class="r">${k(V)}</td>
        `:`
          <td class="r">${(rt/2).toFixed(2)}%</td>
          <td class="r">${k(G)}</td>
          <td class="r">${(rt/2).toFixed(2)}%</td>
          <td class="r">${k(W)}</td>
        `}
        <td class="r"><strong>${k(Z)}</strong></td>
      </tr>`}).join("")+Array.from({length:f}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${s?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),y=d==="tally",h=d==="clean",E=d==="detailed"||d==="modern",q=d==="minimal",A=y?"#f8fafc":"#dbeafe",R=h||q?"#cbd5e1":"#1e293b",O=`
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; font-size: 11px; line-height: 1.35; }
    .sheet { border: ${h||q?"none":`1.5px solid ${R}`}; width: 100%; }
    .top-banner { display: flex; align-items: center; padding: 10px 12px; border-bottom: ${h?"2px solid #1e3a8a":`1.5px solid ${R}`}; gap: 12px; }
    .logo-wrap { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { flex: 1; text-align: ${h||E?"left":"center"}; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
    .title-strip { display: flex; align-items: stretch; border-bottom: 1.5px solid ${R}; background: ${A}; }
    .title-main { flex: 1; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; padding: 5px 8px; }
    .copy-box { width: 170px; border-left: 1px solid ${R}; background: ${y?"#fff":"#eff6ff"}; font-size: 9.5px; }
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
    .subhead { background: ${A}; font-weight: 800; text-align: ${h?"left":"center"}; padding: 4px 6px; border-bottom: 1px solid ${R}; font-size: 11px; }
    table.items { width: 100%; border-collapse: collapse; }
    table.items th { background: ${y?"#fff":"#dbeafe"}; border: ${h?"none":`1px solid ${R}`}; border-bottom: 1.5px solid ${h?"#1e3a8a":R}; padding: 4px 5px; font-size: 10px; text-align: center; }
    table.items td { border-left: ${h?"none":`1px solid ${R}`}; border-right: ${h?"none":`1px solid ${R}`}; ${h?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 5px; vertical-align: top; }
    ${E?"table.items td:nth-child(7), table.items th:nth-child(7) { background: #dbeafe; }":""}
    table.items tr.blank-row td { height: 18px; }
    table.items tfoot td { border-top: 1.5px solid ${R}; border-bottom: 1.5px solid ${R}; background: ${y||h?"#f8fafc":"#dbeafe"}; font-weight: 800; padding: 5px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 10px; }
    .bottom-grid { display: table; width: 100%; border-collapse: collapse; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${h?"none":`1.5px solid ${R}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .b-block { padding: 6px 8px; border-bottom: 1px solid ${R}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; padding: 3px 8px; border-bottom: 1px solid #cbd5e1; }
    .tot-line.hi { background: ${y?"#f8fafc":"#dbeafe"}; font-weight: 800; font-size: 12px; border-top: 1px solid ${R}; border-bottom: 1.5px solid ${R}; }
    .sign-box { padding: 8px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-cell { display: table-cell; border: 1px solid ${R}; padding: 3px 6px; font-size: 10px; }
  `;let N=`
    <div class="top-banner">
      ${o?`<div class="logo-wrap"><img src="${r(o)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${r(t.name||"Nest Books Business")}</div>
        <div><strong>${r(t.address||"")}</strong></div>
        <div><strong>${r(t.phone||"")}</strong></div>
        ${t.email?`<div><strong>${r(t.email)}</strong></div>`:""}
        ${t.gstin?`<div><strong>GSTIN : ${r(t.gstin)}</strong></div>`:""}
      </div>
      ${h?`<div style="text-align:right"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${r(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;return y?N=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.5px solid #1e293b;letter-spacing:0.5px">${r(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div class="biz-name">${r(t.name||"Nest Books Business")}</div>
          <div>${r(t.address||"")}</div>
          <div>${r(t.phone||"")}${t.email?` · ${r(t.email)}`:""}</div>
          ${t.gstin?`<div><strong>GSTIN: ${r(t.gstin)}</strong> &nbsp; State Code: ${r($)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${r(e.customer_name||"-")}</div>
            <div>${r(e.billing_address||e.customer_address||"-")}</div>
            <div>GSTIN: ${r(e.customer_gstin||"-")} · State: ${r(u||"-")} (${r(x)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${r(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${z(e.invoice_date||e.quotation_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br>${z(e.valid_until||e.due_date||e.invoice_date)}</div><div class="meta-cell"><strong>Place of Supply</strong><br>${r(u||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${r(p.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${r(p.vehicle_no||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${r(p.reverse_charge||"No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br>${z(p.supply_date||e.invoice_date||e.quotation_date)}</div></div>
          </div>
        </div>
      </div>`:E&&(N=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.5px solid #1e293b;background:#eff6ff">${r(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2" style="display:flex;gap:10px;align-items:center">
          ${o?`<div class="logo-wrap"><img src="${r(o)}" alt="Logo"></div>`:""}
          <div>
            <div class="biz-name">${r(t.name||"Nest Books Business")}</div>
            <div>${r(t.address||"")}</div>
            <div>${r(t.phone||"")} ${t.email?`· ${r(t.email)}`:""}</div>
            ${t.gstin?`<div><strong>GSTIN: ${r(t.gstin)}</strong> (Code: ${r($)})</div>`:""}
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice Number"}</strong><br>${r(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${z(e.invoice_date||e.quotation_date)}</div><div class="meta-cell"><strong>Due / Valid</strong><br>${z(e.valid_until||e.due_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Place of Supply</strong><br>${r(u||"-")}</div><div class="meta-cell"><strong>Supply Date</strong><br>${z(p.supply_date||e.invoice_date)}</div><div class="meta-cell"><strong>Rev. Charge</strong><br>${r(p.reverse_charge||"No")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${r(p.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${r(p.vehicle_no||"-")}</div><div class="meta-cell"><strong>State Code</strong><br>${r($)}</div></div>
          </div>
        </div>
      </div>`),`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${r(n)} - ${r(e.number||"")}</title>
<style>${O}</style>
</head>
<body>
  <div class="sheet">
    ${N}

    ${!y&&!h&&!E?`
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
        <div class="kv-row"><span class="kv-k">Reverse Charge</span><span class="kv-v">: ${r(p.reverse_charge||"No")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation No.":"Invoice No."}</span><span class="kv-v">: ${r(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${z(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${r(g||"-")} &nbsp; State Code : ${r($)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${n==="Quotation"?z(e.valid_until):r(p.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${r(p.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${z(p.supply_date||e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${r(u||"-")}</span></div>
      </div>
    </div>
    `:""}

    ${h?`
    <div style="display:table;width:100%;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 8px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div><strong>${r(e.customer_name||"-")}</strong></div>
        <div>${r(e.billing_address||e.customer_address||"-")}</div>
        <div>GSTIN: ${r(e.customer_gstin||"-")}</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div><strong>${r(e.customer_name||"-")}</strong></div>
        <div>${r(e.shipping_address||e.billing_address||e.customer_address||"-")}</div>
        <div>State: ${r(u||"-")} (${r(x)})</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div class="kv-row"><span class="kv-k" style="width:85px">Number</span><span class="kv-v">: ${r(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Date</span><span class="kv-v">: ${z(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Supply</span><span class="kv-v">: ${r(u||"-")}</span></div>
      </div>
    </div>
    `:y?"":`
    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${r(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${r(e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${r(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${r(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${r(u||"-")} &nbsp; State Code : ${r(x)}</span></div>
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${r(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${r(e.shipping_address||e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${r(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${r(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${r(u||"-")} &nbsp; State Code : ${r(x)}</span></div>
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
          ${s?'<th colspan="2">IGST</th>':'<th colspan="2">CGST</th><th colspan="2">SGST</th>'}
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          ${s?"<th>Rate</th><th>Amount</th>":"<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>"}
        </tr>
      </thead>
      <tbody>${S}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${Xt(b)}</td>
          <td colspan="2"></td>
          <td class="r">${k(e.taxable_total)}</td>
          ${s?`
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
          <div style="font-size:11.5px;font-weight:600">${r(sa(e.grand_total))}</div>
        </div>
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank Details</div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Account Holder Name</span><span class="kv-v">: ${r(v.holder)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Account Number</span><span class="kv-v">: ${r(v.acc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank IFSC Code</span><span class="kv-v">: ${r(v.ifsc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Name</span><span class="kv-v">: ${r(v.bank)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Branch Name</span><span class="kv-v">: ${r(v.branch)}</span></div>
        </div>
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:3px">Terms And Conditions</div>
          ${I}
          ${e.notes?`<div style="margin-top:4px"><strong>Note:</strong> ${r(e.notes)}</div>`:""}
        </div>
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${k(e.taxable_total)}</span></div>
        ${s?`
          <div class="tot-line"><span>Add : IGST</span><span>${k(e.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${k(e.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${k(e.sgst_total)}</span></div>
        `}
        ${Number(e.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${k(e.cash_discount)}</span></div>`:""}
        ${Number(e.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${k(e.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${k(l)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${k(e.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${k(e.grand_total)}</span></div>
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${r(t.name||"Nest Books")}</strong></div>
          <div>${c?`<img src="${r(c)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px">Authorised Signatory</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`}const Ft=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function Ie(e,t,n="all"){const a=`invoices:${n}`,i=t.getScreenState?t.getScreenState(a,{activeChip:"All",dateRange:"all",searchQ:""}):{};let d=i.activeChip||"All",o=i.dateRange||"all",c=i.searchQ||"",m=25;const s=()=>{var v;return(v=t.setScreenState)==null?void 0:v.call(t,a,{activeChip:d,dateRange:o,searchQ:c})};async function b(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${Q(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>t.back();try{const g=await w(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");p(g)}catch(v){B(v.message)}}function l(v){const g=String(v||"").toLowerCase();return g==="paid"?"ref-badge-status paid":g==="partial"?"ref-badge-status partial":g==="draft"||g==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function p(v){const g=v.filter(x=>{if(d==="E-Invoices"&&!String(x.invoice_type||"").toLowerCase().includes("e-invoice")&&!x.irn||d==="Export Invoices"&&!String(x.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(d)&&String(x.status)!==d||!Nt(x.invoice_date,o))return!1;if(c.trim()){const C=c.toLowerCase();return String(x.number||"").toLowerCase().includes(C)||String(x.customer_name||"").toLowerCase().includes(C)}return!0}),u=g.slice(0,m);if(n==="retail"&&!v.length){e.innerHTML=`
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
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(x=>`<button type="button" class="ref-chip ${d===x?"active":""}" data-ichip="${x}">${x}</button>`).join("")}
        </div>

        ${u.length?u.map(x=>{const C=Math.max(0,Number(x.grand_total)-Number(x.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${x.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${r(x.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(x.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${r(x.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${z(x.invoice_date)}</div>
              </div>
              <span class="${l(x.status)}">${r(x.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${x.id}" data-cid="${x.customer_id}" data-bal="${C}">
                <span>🧾</span>
                <span>${C<=0&&x.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${x.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${g.length>u.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${g.length-u.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=x=>{c=x.target.value,s(),p(v)},document.querySelectorAll("[data-ichip]").forEach(x=>{x.onclick=()=>{d=x.dataset.ichip,s(),p(v)}});const $=document.getElementById("loadMoreInvBtn");$&&($.onclick=()=>{m+=25,p(v)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{D({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Ft.map(x=>`<button type="button" class="filter-chip ${o===x.id?"active":""}" data-fdr="${x.id}">${x.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(x=>`<button type="button" class="filter-chip ${d===x?"active":""}" data-fst="${x}">${x}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(x=>{x.onclick=()=>{o=x.dataset.fdr,s(),P(),p(v)}}),document.querySelectorAll("[data-fst]").forEach(x=>{x.onclick=()=>{d=x.dataset.fst,s(),P(),p(v)}})}})},document.querySelectorAll(".ref-inv-card").forEach(x=>{x.onclick=C=>{C.target.closest(".inv-card-pay")||C.target.closest(".inv-card-more")||Wt(Number(x.dataset.id),t,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(x=>{x.onclick=C=>{C.stopPropagation();const I=Number(x.dataset.bal||0);if(I<=0){Wt(Number(x.dataset.id),t,{onDone:b});return}ut("customer",{party_id:Number(x.dataset.cid),document_id:Number(x.dataset.id),amount:I},b,t)}}),document.querySelectorAll(".inv-card-more").forEach(x=>{x.onclick=C=>{C.stopPropagation(),He(Number(x.dataset.id),b,t)}})}b()}async function Wt(e,t,{onDone:n}={}){var g;const a=document.getElementById("nbDraftOverlay");a&&a.remove();const i=await w(`/api/invoices/${e}`),d=((g=t.boot)==null?void 0:g.business)||{},o=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=tt(i,d,o);Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0));const m=document.createElement("div");m.id="nbDraftOverlay",m.className="ref-overlay-page",m.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${r(i.number)} (${r(i.status||"Draft")})</h1>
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
    </div>`,document.body.appendChild(m);const s=document.getElementById("draftPdfFrame");s.srcdoc=c;const b=()=>{m.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=b,document.getElementById("draftDoneBtn").onclick=b,document.getElementById("draftEditTopBtn").onclick=()=>{m.remove(),t.navigate("invoice-create",{editId:i.id})},document.getElementById("draftPrintBtn").onclick=()=>vt(c,i.number);const l=i.invoice_type==="Retail"?"retail_invoice":i.invoice_type==="Proforma"?"proforma_invoice":"invoice",p=$t(l,i.number,i.customer_name||d.name),v=Bt(i.customer_name||d.name,d.name);document.getElementById("draftSharePdfBtn").onclick=()=>nt({html:c,filename:p,title:`${o} ${i.number}`,text:v,phone:i.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>nt({html:c,filename:p,title:`${o} ${i.number}`,text:v,phone:i.customer_phone||"",preferWhatsApp:!0})}async function He(e,t,n){var m;const a=await w(`/api/invoices/${e}`),i=((m=n.boot)==null?void 0:m.business)||{},d=Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0)),o=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=a.payments||[];D({title:`${a.number} (${a.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${r(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${z(a.invoice_date)} · Due: ${z(a.due_date)} · ${r(a.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${k(a.grand_total)}</strong> · Paid: <strong>${k(a.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${k(d)}</strong></div>
      </div>

      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.slice(0,5).map(s=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${r(s.product_name||s.description||"Item")} × ${s.quantity} ${r(s.unit||"")}</span>
              <strong>${k(s.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${c.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${c.length})</div>
          ${c.map(s=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${z(s.payment_date)} · ${r(s.payment_mode||s.mode||"UPI")}</span>
              <strong style="color:#15803d">${k(s.amount)}</strong>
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
      ${a.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const s=tt(a,i,o),b=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",l=$t(b,a.number,a.customer_name||i.name),p=Bt(a.customer_name||i.name,i.name);document.getElementById("actInvPrint").onclick=()=>vt(s,a.number),document.getElementById("actInvShareFile").onclick=()=>nt({html:s,filename:l,title:`${o} ${a.number}`,text:p,phone:a.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{P(),n.navigate("invoice-create",{editId:a.id})},document.getElementById("actInvWa").onclick=()=>nt({html:s,filename:l,title:`${o} ${a.number}`,text:p,phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{qe({to:a.customer_email||"",subject:`${o} ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find ${o} ${a.number} (${z(a.invoice_date)}).
Grand Total: ${k(a.grand_total)}
Balance Due: ${k(d)}

Regards,
${i.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{P(),ut("customer",{party_id:a.customer_id,document_id:a.id,amount:d||a.grand_total},t,n)},document.getElementById("actInvDup").onclick=async()=>{const g=await w(`/api/invoices/${a.id}/duplicate`,{method:"POST",body:"{}"});P(),B(`Duplicated as ${g.number}`),t()};const v=document.getElementById("actInvCancel");v&&(v.onclick=async()=>{await Et({title:"Cancel Invoice",message:`Mark ${a.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await w(`/api/invoices/${a.id}/cancel`,{method:"POST",body:"{}"}),P(),B("Invoice cancelled"),t())}),document.getElementById("actInvDel").onclick=async()=>{await Et({title:"Delete Invoice",message:`Move ${a.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await w(`/api/invoices/${a.id}`,{method:"DELETE"}),P(),B("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function la(e,t){const n=t.getScreenState?t.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let a=n.qSearch||"",i=n.qStatus||"All",d=n.dateRange||"all",o=!!n.showFilters;const c=()=>{var l;return(l=t.setScreenState)==null?void 0:l.call(t,"quotations",{qSearch:a,qStatus:i,dateRange:d,showFilters:o})};async function m(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const l=await w("/api/quotations");b(l)}function s(l,p){const v=String(l||"Pending");return p==="All"?!0:p==="Pending"?v==="Pending"||v==="Draft"||v==="Sent":p==="Accepted"?v==="Accepted"||v==="Converted":p==="Cancelled"?v==="Cancelled"||v==="Rejected":v===p}function b(l){const p=l.filter($=>!(!s($.status,i)||!Nt($.quotation_date,d)||a&&!String(($.number||"")+($.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),v=!l.length&&!a&&i==="All"&&d==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${r(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${o?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map($=>`<button type="button" class="filter-chip ${d===$.id?"active":""}" data-qdr="${$.id}">${$.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map($=>`<button type="button" class="ref-chip ${i===$?"active":""}" data-qst="${$}">${$}</button>`).join("")}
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
                <div class="fw-700" style="font-size:15px;color:#111827">${r($.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r($.number)} · ${z($.quotation_date)}${$.valid_until?` · Valid till ${z($.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${k($.grand_total)}</div>
                <span class="${bt($.status)}" style="margin-top:4px;display:inline-block">${r($.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const g=()=>t.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=g;const u=document.getElementById("qEmptyCreateBtn");u&&(u.onclick=g),document.getElementById("qToggleFilterBtn").onclick=()=>{o=!o,c(),b(l)},document.getElementById("qSearchInp").oninput=$=>{a=$.target.value,c(),b(l)},document.querySelectorAll("[data-qdr]").forEach($=>{$.onclick=()=>{d=$.dataset.qdr,c(),b(l)}}),document.querySelectorAll("[data-qst]").forEach($=>{$.onclick=()=>{i=$.dataset.qst,c(),b(l)}}),document.querySelectorAll(".q-card").forEach($=>{$.onclick=()=>da(Number($.dataset.id),m,t)})}m()}async function ra(e,t,n={}){var p;const{onDone:a}=n,i=await w(`/api/quotations/${e}`),d=((p=t.boot)==null?void 0:p.business)||{},o=tt(i,d,"Quotation"),c=document.createElement("div");c.className="ref-overlay-page",c.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${r(i.number)}</h2>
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
    </div>`,document.body.appendChild(c);const m=document.getElementById("qDraftPdfFrame");m.srcdoc=o;const s=()=>{c.remove(),a&&a()};document.getElementById("qDraftCloseBtn").onclick=s,document.getElementById("qDraftDoneBtn").onclick=s,document.getElementById("qDraftEditTopBtn").onclick=()=>{c.remove(),t.navigate("quotation-create",{editId:i.id})},document.getElementById("qDraftPrintBtn").onclick=()=>vt(o,i.number);const b=$t("quotation",i.number,i.customer_name||d.name),l=Bt(i.customer_name||d.name,d.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>nt({html:o,filename:b,title:`Quotation ${i.number}`,text:l,phone:i.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>nt({html:o,filename:b,title:`Quotation ${i.number}`,text:l,phone:i.customer_phone||"",preferWhatsApp:!0})}async function da(e,t,n){var d;const a=await w(`/api/quotations/${e}`),i=((d=n.boot)==null?void 0:d.business)||{};D({title:`Quotation ${a.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${r(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${z(a.quotation_date)} · Valid: ${z(a.valid_until)} · Total: <strong>${k(a.grand_total)}</strong></div>
      </div>
      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.map(o=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${r(o.product_name||"Item")} × ${o.quantity}</span><strong>${k(o.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>vt(tt(a,i,"Quotation"),a.number);const o=document.getElementById("qConvertBtn");a.converted_invoice_id&&(o.disabled=!0),o.onclick=async()=>{const c=await w(`/api/quotations/${a.id}/convert`,{method:"POST",body:"{}"});P(),B(`Converted to Invoice ${c.number}`),await n.reloadBoot(),t()},document.getElementById("qWaBtn").onclick=()=>nt({html:tt(a,i,"Quotation"),filename:$t("quotation",a.number,a.customer_name||i.name),title:`Quotation ${a.number}`,text:Bt(a.customer_name||i.name,i.name),phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{qe({subject:`Quotation ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find Quotation ${a.number} for ${k(a.grand_total)}.

Regards,
${i.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{P(),n.navigate("quotation-create",{editId:a.id})},document.getElementById("qDelBtn").onclick=async()=>{await Et({title:"Delete Quotation",message:`Archive ${a.number}?`,confirmLabel:"Delete",danger:!0})&&(await w(`/api/quotations/${a.id}`,{method:"DELETE"}),P(),B("Quotation moved to Restore Deleted Docs"),t())}}})}async function ca(e,t){const n=t.getScreenState?t.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let a=n.q||"",i=n.dateRange||"all",d=!!n.showFilters;const o=()=>{var s;return(s=t.setScreenState)==null?void 0:s.call(t,"proforma",{q:a,dateRange:i,showFilters:d})};async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${Q(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const s=await w("/api/invoices?type=Proforma");m(s)}function m(s){const b=s.filter(g=>!(!Nt(g.invoice_date,i)||a&&!String((g.number||"")+(g.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),l=!s.length&&!a&&i==="all";e.innerHTML=`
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
            <input id="pfSearchInp" value="${r(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="pfFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${d?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(g=>`<button type="button" class="filter-chip ${i===g.id?"active":""}" data-pfdr="${g.id}">${g.label}</button>`).join("")}
          </div>
        `:""}

        ${l?`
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
                <div class="fw-700" style="font-size:15px;color:#111827">${r(g.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(g.number)} · ${z(g.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${k(g.grand_total)}</div>
                <span class="${bt(g.status)}" style="margin-top:4px;display:inline-block">${r(g.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const p=()=>t.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=p;const v=document.getElementById("pfEmptyCreateBtn");v&&(v.onclick=p),document.getElementById("pfFilterBtn").onclick=()=>{d=!d,o(),m(s)},document.getElementById("pfSearchInp").oninput=g=>{a=g.target.value,o(),m(s)},document.querySelectorAll("[data-pfdr]").forEach(g=>{g.onclick=()=>{i=g.dataset.pfdr,o(),m(s)}}),document.querySelectorAll(".pf-card").forEach(g=>{g.onclick=()=>He(Number(g.dataset.id),c,t)})}c()}async function pa(e,t,{moduleKey:n,title:a}){if(n==="proforma")return ca(e,t);let i="",d="all";async function o(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${r(a)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>t.back();const s=await w(`/api/module-records?module=${encodeURIComponent(n)}`);c(s)}function c(s){const b=s.filter(l=>!(!Nt(l.record_date,d)||i&&!String((l.title||"")+(l.party_name||"")+(l.doc_number||"")).toLowerCase().includes(i.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${r(a)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${r(i)}" placeholder="Search ${r(a)}...">
        <div class="filter-chips">
          ${Ft.map(l=>`<button type="button" class="filter-chip ${d===l.id?"active":""}" data-mdr="${l.id}">${l.label}</button>`).join("")}
        </div>
        ${b.length?b.map(l=>{var p;return`
          <div class="doc-card mod-rec-card" data-id="${l.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(l.title||l.doc_number||a)}</div><div class="text-xs muted">${r(l.party_name||((p=l.data)==null?void 0:p.party)||"-")} · ${z(l.record_date)}${l.doc_number?` · ${r(l.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(l.amount)}</div><span class="${bt(l.status)}">${r(l.status)}</span></div>
            </div>
            ${l.notes?`<div class="text-xs muted">${r(l.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${r(a)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>t.back(),document.getElementById("modSearchInp").oninput=l=>{i=l.target.value,c(s)},document.querySelectorAll("[data-mdr]").forEach(l=>{l.onclick=()=>{d=l.dataset.mdr,c(s)}}),document.getElementById("modAddBtn").onclick=()=>m(null),document.querySelectorAll(".mod-rec-card").forEach(l=>{l.onclick=()=>{const p=s.find(v=>String(v.id)===l.dataset.id);p&&m(p)}})}async function m(s){var u,$;const b=((u=t.boot)==null?void 0:u.business)||{},l=typeof(s==null?void 0:s.data)=="string"?(()=>{try{return JSON.parse(s.data)}catch{return{}}})():(s==null?void 0:s.data)||{};let p=[];try{p=await w("/api/invoices")}catch{}const v=(($=t.boot)==null?void 0:$.customers)||[],g=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${r(l.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${r(l.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${r(l.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(l.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${r(l.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${r(l.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${r(l.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${r(l.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${r(l.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${r(l.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${r(l.valid_until||wt(j(),15))}"></div>`:"";D({title:s?`Edit ${a}`:`New ${a}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${r((s==null?void 0:s.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${r((s==null?void 0:s.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${r((s==null?void 0:s.record_date)||j())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${r((s==null?void 0:s.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((s==null?void 0:s.amount)||0)}"></div>
          </div>
          ${g()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(x=>`<option ${((s==null?void 0:s.status)||"Active")===x?"selected":""}>${x}</option>`).join("")}</select></div>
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
        </form>`,onOpen:()=>{const x=document.getElementById("modCancelBtn");if(x&&(x.onclick=P),document.getElementById("modLinkCustBtn").onclick=()=>xt({title:"Pick Customer",items:v,labelFn:f=>f.name,subFn:f=>f.gstin||f.phone||f.state||"",onSelect:f=>{document.getElementById("modPartyInp").value=f.name}}),document.getElementById("modLinkInvBtn").onclick=()=>xt({title:"Link Existing Invoice",items:p,labelFn:f=>`${f.number} · ${f.customer_name||"Customer"}`,subFn:f=>`${z(f.invoice_date)} · ${k(f.grand_total)}`,onSelect:f=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${a} - ${f.number}`),document.getElementById("modPartyInp").value=f.customer_name||"",document.getElementById("modAmtInp").value=Number(f.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=f.number);const S=document.querySelector('#modRecForm input[name="linked_invoice"]');S&&(S.value=f.number)}}),s){document.getElementById("modPrintBtn").onclick=()=>{const S={number:s.doc_number||`${n.toUpperCase()}-${s.id}`,invoice_date:s.record_date,customer_name:s.party_name||"Party",taxable_total:s.amount,grand_total:s.amount,notes:s.notes,items:[{product_name:s.title||a,quantity:1,unit:"NOS",rate:s.amount,total:s.amount}]};vt(tt(S,b,a),S.number)},document.getElementById("modWaBtn").onclick=()=>{Ut(`${a}: ${s.title||s.doc_number}
Party: ${s.party_name||"-"}
Date: ${z(s.record_date)}
Amount: ${k(s.amount)}
- ${b.name||"Nest Books"}`)};const f=document.getElementById("modConvertProformaBtn");f&&(f.onclick=async()=>{var E,q;const S=v.find(A=>(A.name||"").toLowerCase()===(s.party_name||"").toLowerCase())||v[0],y=(q=(E=t.boot)==null?void 0:E.products)==null?void 0:q[0];if(!S||!y)return B("Ensure at least 1 customer and 1 product exist");const h=await w("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:S.id,invoice_type:"Tax",invoice_date:j(),notes:`Converted from Proforma ${s.doc_number||s.title}`,items:[{product_id:y.id,quantity:1,rate:Number(s.amount||y.sale_price||0),gst_rate:Number(y.gst_rate??18)}]})});await w(`/api/module-records/${s.id}`,{method:"PUT",body:JSON.stringify({...s,status:"Completed"})}),P(),B(`Converted to Tax Invoice ${h.number}`),o()})}const C=document.getElementById("modRecForm");C.onsubmit=async f=>{f.preventDefault();const S=Object.fromEntries(new FormData(C).entries()),y=["title","doc_number","record_date","party_name","amount","status","notes"],h={};Object.entries(S).forEach(([q,A])=>{y.includes(q)||(h[q]=A)});const E={module_key:n,title:S.title,doc_number:S.doc_number,record_date:S.record_date,party_name:S.party_name,amount:Number(S.amount||0),status:S.status,notes:S.notes,data:h};s?await w(`/api/module-records/${s.id}`,{method:"PUT",body:JSON.stringify(E)}):await w("/api/module-records",{method:"POST",body:JSON.stringify(E)}),P(),B(`${a} saved`),o()};const I=document.getElementById("modDelBtn");I&&(I.onclick=async()=>{await w(`/api/module-records/${s.id}`,{method:"DELETE"}),P(),B("Moved to Restore Deleted Docs"),o()})}})}o()}async function Ee(e,t,n="customer",a="Payment Receipts"){const i=n==="customer",d=i?"Payment Receipt":a,o=t.getScreenState?t.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let c=o.q||"",m=o.dateRange||"all",s=!!o.showFilters;const b=()=>{var v;return(v=t.setScreenState)==null?void 0:v.call(t,`pay:${n}`,{q:c,dateRange:m,showFilters:s})};async function l(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${r(d)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const v=await w(`/api/payments?party_type=${n}`);p(v)}function p(v){const g=v.filter(C=>!(!Nt(C.payment_date,m)||c&&!String((C.party_name||"")+(C.reference||"")+(C.payment_mode||C.mode||"")).toLowerCase().includes(c.toLowerCase()))),u=!v.length&&!c&&m==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${r(d)}</h1></div>
        <button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="paySearchInp" value="${r(c)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="payFilterToggleBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${s?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ft.map(C=>`<button type="button" class="filter-chip ${m===C.id?"active":""}" data-pdr="${C.id}">${C.label}</button>`).join("")}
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
            <div style="font-size:14px;color:#64748b;margin-top:4px">${i?"Create New Payment Receipt":"Record New Payment"}</div>
            <button type="button" class="btn btn-primary" id="payEmptyCreateBtn" style="margin-top:20px;padding:12px 26px;border-radius:999px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>+</span><span>${i?"Create New Receipt":"Create New Payment"}</span>
            </button>
          </div>
        `:g.length?g.map(C=>`
          <div class="ref-inv-card pay-row-card" data-id="${C.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(C.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${C.reference?`#${r(C.reference)} · `:""}${z(C.payment_date)} · ${r(C.payment_mode||C.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${i?"#16a34a":"#dc2626"}">${k(C.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const $=()=>i?t.navigate("receipt-create"):ut(n,{},l,t);document.getElementById("pAddBtn").onclick=$;const x=document.getElementById("payEmptyCreateBtn");x&&(x.onclick=$),document.getElementById("payFilterToggleBtn").onclick=()=>{s=!s,b(),p(v)},document.getElementById("paySearchInp").oninput=C=>{c=C.target.value,b(),p(v)},document.querySelectorAll("[data-pdr]").forEach(C=>{C.onclick=()=>{m=C.dataset.pdr,b(),p(v)}}),document.querySelectorAll(".pay-row-card").forEach(C=>{C.onclick=()=>{var E;const I=g.find(q=>String(q.id)===C.dataset.id);if(!I)return;const f=I.payment_mode||I.mode||"Cash",S=((E=t.boot)==null?void 0:E.business)||{},y={number:I.reference||`REC-${I.id}`,invoice_date:I.payment_date,customer_name:I.party_name,taxable_total:I.amount,grand_total:I.amount,items:[{product_name:`${i?"Payment Receipt":"Payment"} (${f})${I.reference?` · ${I.reference}`:""}`,quantity:1,unit:"NOS",rate:I.amount,total:I.amount}]},h=tt(y,S,d);D({title:`${i?"Payment Receipt":"Payment Voucher"} #${I.reference||I.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${r(I.party_name||"-")}</div>
              <div class="text-xs muted">${z(I.payment_date)} · Mode: ${r(f)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${k(I.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>vt(h,y.number),document.getElementById("pRecWaBtn").onclick=()=>nt({html:h,filename:$t("payment_receipt",y.number,I.party_name||S.name),title:`${d} ${y.number}`,text:Bt(I.party_name||S.name,S.name),preferWhatsApp:!0})}})}})}l()}async function ua(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>t.back();const a=await w("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(i.customer_name)}</div><div class="text-xs muted">${r(i.number)} · ${z(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(i.grand_total)}</div><span class="${bt(i.status)}">${r(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${i.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>t.back(),document.getElementById("soAddBtn").onclick=()=>ma(n,t),e.querySelectorAll(".so-conv").forEach(i=>{i.onclick=async()=>{await w(`/api/sales-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),B("Converted to Invoice"),await t.reloadBoot(),n()}}),e.querySelectorAll(".so-del").forEach(i=>{i.onclick=async()=>{await w(`/api/sales-orders/${i.dataset.id}`,{method:"DELETE"}),B("Moved to trash"),n()}})}n()}function ma(e,t){var o,c,m;const n=((o=t.boot)==null?void 0:o.customers)||[],a=((c=t.boot)==null?void 0:c.products)||[],i={customer_id:((m=n[0])==null?void 0:m.id)||"",order_date:j(),due_date:wt(j(),10),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].sale_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function d(){D({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(s=>`<option value="${s.id}" ${String(s.id)===String(i.customer_id)?"selected":""}>${r(s.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${i.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${i.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((s,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${r(s.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${b}" type="number" step="0.01" min="0.01" value="${s.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${s.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=s=>{i.customer_id=s.target.value},document.getElementById("soDate").onchange=s=>{i.order_date=s.target.value},document.getElementById("soDue").onchange=s=>{i.due_date=s.target.value},document.getElementById("soAddItemBtn").onclick=()=>xt({title:"Add Product",items:a,labelFn:s=>s.name,subFn:s=>`${k(s.sale_price||0)} · Stock ${Number(s.current_stock??0)}`,onSelect:s=>{i.items.push({product_id:s.id,product_name:s.name,quantity:1,rate:Number(s.sale_price||0),gst_rate:Number(s.gst_rate??18)}),d()}}),document.querySelectorAll(".so-rem").forEach(s=>{s.onclick=()=>{i.items.length>1&&(i.items.splice(Number(s.dataset.idx),1),d())}}),document.querySelectorAll(".so-qty").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].quantity=Number(s.value||1)}}),document.querySelectorAll(".so-rate").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].rate=Number(s.value||0)}}),document.getElementById("soForm").onsubmit=async s=>{s.preventDefault(),await w("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(i.customer_id),order_date:i.order_date,due_date:i.due_date,items:i.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),P(),B("Sales Order saved"),e()}}})}d()}function ba(e=""){const t=String(e||"").split(",").map(i=>i.trim()).filter(Boolean);let n="",a="";if(t.length&&/\b\d{6}\b/.test(t[t.length-1])){const i=t[t.length-1].match(/(\d{6})/);i&&(n=i[1])}return t.length>=2&&(a=t[t.length-1].replace(/[-\s]*\d{6}/,"").trim()||t[t.length-2]||""),{city:a,pincode:n}}async function va(e,t,n={}){var I;const a=((I=t.boot)==null?void 0:I.business)||{},i=n.editId||null,d=n.invoiceType||"Tax";let o=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,c=!1,m=!0,s=null;const b={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:j(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let l={invoice_type:d,retail_prefix:"",customer_id:"",number:"",invoice_date:j(),due_date:d==="Retail"?j():wt(j(),15),place_of_supply:a.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:d==="Retail"?"This is an electronically generated document.":a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:"",payment_status:d==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:d==="Retail"?"Cash":"UPI",extra:b,items:[]};function p(f){var y,h,E;const S=(((y=t.boot)==null?void 0:y.customers)||[]).find(q=>String(q.id)===String(f));S&&(l.customer_gstin=S.gstin||"",l.billing_address=S.billing_address||"",l.shipping_address=S.shipping_address||S.billing_address||"",l.place_of_supply=S.state||((E=(h=t.boot)==null?void 0:h.business)==null?void 0:E.state)||"Andhra Pradesh")}if(i)try{const f=await w(`/api/invoices/${i}`);l={...l,invoice_type:f.invoice_type||"Tax",customer_id:f.customer_id,number:f.number||"",invoice_date:f.invoice_date||j(),due_date:f.due_date||wt(j(),15),place_of_supply:f.place_of_supply||a.state||"Andhra Pradesh",billing_address:f.billing_address||f.customer_address||"",shipping_address:f.shipping_address||"",customer_gstin:f.customer_gstin||"",cash_discount:Number(f.cash_discount||0),additional_charges:Number(f.additional_charges||0),round_off_auto:Number(f.round_off||0)!==0,terms_conditions:f.terms_conditions||a.terms_conditions||l.terms_conditions,notes:f.notes||"",include_signature:f.include_signature!==0,attachment_url:f.attachment_url||"",payment_status:f.status||"Unpaid",items:(f.items||[]).map(S=>({product_id:S.product_id,name:S.product_name||"",hsn_sac:S.hsn_sac||"",quantity:Number(S.quantity||1),unit:S.unit||"PCS",rate:Number(S.rate||0),discount_rate:Number(S.discount_rate||0),gst_rate:Number(S.gst_rate||0)}))}}catch(f){B(f.message)}function v(){var X;const f=((X=t.boot)==null?void 0:X.business)||a,S=(l.place_of_supply||f.state)&&f.state&&l.place_of_supply!==f.state;let y=0,h=0,E=0,q=0,A=0,R=0;const O=l.items.map(at=>{const rt=Number(at.quantity||0),et=Number(at.rate||0),G=Number(at.discount_rate||0),W=Number(at.gst_rate||0),V=l.tax_inclusive&&W>0?et/(1+W/100):et,Z=rt*V,it=Z*(G/100),J=Math.max(0,Z-it),ct=J*(W/100),gt=S?ct:0,be=S?0:ct/2,ve=S?0:ct/2;return y+=Z,h+=it,E+=J,q+=be,A+=ve,R+=gt,{...at,effective_rate:Number(V.toFixed(4)),taxable_amount:J,cgst:be,sgst:ve,igst:gt,total:J+ct}}),N=E+q+A+R-Number(l.cash_discount||0)+Number(l.additional_charges||0),_=l.round_off_auto?Math.round(N)-N:0,U=Math.max(0,N+_);return{interState:S,subtotal:y,discountTotal:h,taxable:E,cgst:q,sgst:A,igst:R,roundOff:_,grand:U,computedItems:O}}function g(f){const S=l.items[f];S&&D({title:`Edit ${S.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${S.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${Jt.map(y=>`<option ${y===S.unit?"selected":""}>${y}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${S.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${S.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${Dt.map(y=>`<option value="${y}" ${Number(S.gst_rate)===y?"selected":""}>${y}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r(S.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=y=>{y.preventDefault();const h=Object.fromEntries(new FormData(y.target).entries());l.items[f]={...S,quantity:Number(h.quantity||1),unit:h.unit,rate:Number(h.rate||0),discount_rate:Number(h.discount_rate||0),gst_rate:Number(h.gst_rate||0),hsn_sac:h.hsn_sac},P(),u()}}})}function u(){var A,R;if(l.invoice_type==="Retail"){x();return}const f=((A=t.boot)==null?void 0:A.business)||{},S=((R=t.boot)==null?void 0:R.customers)||[],y=v(),h=S.find(O=>String(O.id)===String(l.customer_id)),E=l.invoice_type==="Retail"?"Retail Invoice":l.invoice_type==="Proforma"?"Proforma Invoice":l.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",q=l.invoice_type==="Proforma";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${i?q?"Edit Proforma Invoice":"Edit Invoice":q?"Create Proforma Invoice":"Create Invoice"}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      <div class="ref-type-bar">
        <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
          <span>${r(E)}</span>
          <span style="font-size:13px">▾</span>
        </button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">Invoice No: <strong style="color:#31398c">${r(l.number||"Auto")}</strong></div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${z(l.invoice_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </div>
        </button>

        <!-- Block 2: Firm / Company Details + Dispatch Address -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${r(f.name||"My Company")}</div>
              ${f.gstin?`<div class="text-xs muted">GSTIN: ${r(f.gstin)} · ${r(f.state||"")}</div>`:""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn-pill-indigo" id="invDispatchBtn">
              ${l.shipping_address?"✓ Dispatch Address":"+ Dispatch Address"}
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
                <strong style="font-size:15px;color:#111827">${r(h.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${h.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${r(h.gstin)}</div>`:""}
              ${l.billing_address?`<div class="text-xs muted" style="margin-top:2px">${r(l.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${r(l.place_of_supply)}</div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">+ Select Buyer</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${l.items.length?`(${l.items.length})`:""}</span>
            </div>
            ${l.items.length?`<label class="text-xs muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="invTaxIncChk" ${l.tax_inclusive?"checked":""}> Tax Incl.</label>`:""}
          </div>

          ${y.computedItems.map((O,N)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${r(O.name)}</strong>
                <strong style="font-size:14px;color:#111827">${k(O.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${O.quantity} ${r(O.unit)} × ${k(O.rate)} · GST ${O.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${N}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${N}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${i?"":`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(l.record_payment_amount||0)>0?`✓ Received ${k(l.record_payment_amount)} (${r(l.record_payment_mode)})`:"+ Receive Payment"}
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
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${l.extra.vehicle_no||l.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${l.extra.additional_fields.map((O,N)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${r(O.label)}:</strong> ${r(O.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${N}" style="color:#dc2626">✕</button>
                </div>
              `).join("")}
              <button type="button" id="optAddFieldBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:600;font-size:13px;padding-left:6px">
                <span style="background:#31398c;color:#fff;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:14px">+</span>
                <span>Add Fields</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📄</span><span style="font-size:15px">Other Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optOtherBtn">${l.cash_discount||l.additional_charges||l.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🏦</span><span style="font-size:15px">Bank Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${f.bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <button type="button" class="ref-terms-box" id="optTermsBoxBtn" style="width:100%;text-align:left">
                <span style="flex:1;white-space:pre-line">${r(l.terms_conditions.split(`
`).slice(0,2).join(`
`))}</span>
                <span>▾</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>✍</span><span style="font-size:15px">Signature and Stamp</span></div>
              <button type="button" class="btn-pill-indigo" id="optSigBtn">${l.include_signature?"Enabled":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <!-- Sticky Bottom Amount & Save Bar -->
      <div class="ref-sticky-footer">
        <button type="button" id="totBreakupBtn" style="width:100%;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;font-size:15px;color:#111827">
          <span>Total Invoice Amount</span>
          <span style="color:#16a34a">↙</span>
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(y.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${i?q?"Update Proforma Invoice":"Update Invoice":q?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,$()}function $(){document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("invGearBtn").onclick=()=>{var q;const y=v(),h=(((q=t.boot)==null?void 0:q.customers)||[]).find(A=>String(A.id)===String(l.customer_id)),E={number:l.number||"INV1",invoice_date:l.invoice_date,due_date:l.due_date,invoice_type:l.invoice_type,customer_name:(h==null?void 0:h.name)||"Sample Buyer",billing_address:l.billing_address||(h==null?void 0:h.billing_address)||"",customer_gstin:l.customer_gstin||(h==null?void 0:h.gstin)||"",customer_phone:(h==null?void 0:h.phone)||"",customer_state:l.place_of_supply,taxable_total:y.taxable,cgst_total:y.cgst,sgst_total:y.sgst,igst_total:y.igst,grand_total:y.grand,terms_conditions:l.terms_conditions,include_signature:l.include_signature?1:0,items:y.computedItems.map(A=>({product_name:A.name,hsn_sac:A.hsn_sac,quantity:A.quantity,unit:A.unit,rate:A.rate,discount_rate:A.discount_rate,gst_rate:A.gst_rate,total:A.total}))};ya(t,E,l,()=>u())},document.getElementById("invTypePickBtn").onclick=()=>{D({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(y=>{y.onclick=()=>{var h;if(l.invoice_type=y.dataset.picktype,l.invoice_type==="Retail"){const E=(((h=t.boot)==null?void 0:h.customers)||[]).find(q=>/cash|walk[-\s]?in/i.test(q.name||""));E&&!l.customer_id&&(l.customer_id=E.id,p(E.id)),l.payment_status="Paid"}P(),u()}})}})},document.getElementById("invMetaBlockBtn").onclick=()=>{D({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${r(l.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(y=>`<option ${l.payment_status===y?"selected":""}>${y}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${r(l.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${r(l.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${Ct.map(y=>`<option ${y===l.place_of_supply?"selected":""}>${r(y)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=y=>{y.preventDefault();const h=Object.fromEntries(new FormData(y.target).entries());l.number=h.number,l.payment_status=h.payment_status,l.invoice_date=h.invoice_date,l.due_date=h.due_date,l.place_of_supply=h.place_of_supply,P(),u()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>Pt(t,()=>u()),document.getElementById("invDispatchBtn").onclick=()=>{D({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${r(l.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${r(l.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=y=>{y.preventDefault(),l.billing_address=y.target.billing.value,l.shipping_address=y.target.shipping.value,P(),u()}}})},document.getElementById("selectBuyerBtn").onclick=()=>Qt(t,y=>{l.customer_id=y.id,p(y.id),u()}),document.getElementById("addItemOverlayBtn").onclick=()=>le(t,l.items,y=>{l.items=y,u()});const f=document.getElementById("invTaxIncChk");f&&(f.onchange=y=>{l.tax_inclusive=y.target.checked,u()}),document.querySelectorAll(".edit-line-btn").forEach(y=>{y.onclick=()=>g(Number(y.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(y=>{y.onclick=()=>{l.items.splice(Number(y.dataset.idx),1),u()}});const S=document.getElementById("recPaySheetBtn");S&&(S.onclick=()=>{const y=v().grand;D({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${r(l.record_payment_amount||(y?y.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(h=>`<option ${l.record_payment_mode===h?"selected":""}>${h}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=h=>{h.preventDefault();const E=Number(h.target.amount.value||0);l.record_payment_amount=E>0?String(E):"",l.record_payment_mode=h.target.mode.value,E>=y&&y>0?l.payment_status="Paid":E>0&&(l.payment_status="Partial"),P(),u()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{m=!m,u()},m&&(document.getElementById("optTransportBtn").onclick=()=>{D({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${r(l.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(l.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${r(l.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${l.extra.reverse_charge==="No"?"selected":""}>No</option><option ${l.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=y=>{y.preventDefault();const h=Object.fromEntries(new FormData(y.target).entries());l.extra={...l.extra,...h},P(),u()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{D({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=y=>{y.preventDefault(),l.extra.additional_fields.push({label:y.target.label.value,value:y.target.value.value}),P(),u()}}})},document.querySelectorAll(".rem-add-field").forEach(y=>{y.onclick=()=>{l.extra.additional_fields.splice(Number(y.dataset.i),1),u()}}),document.getElementById("optOtherBtn").onclick=()=>{D({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${l.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${l.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${l.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${r(l.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=y=>{y.preventDefault(),l.cash_discount=Number(y.target.cash_discount.value||0),l.additional_charges=Number(y.target.additional_charges.value||0),l.round_off_auto=y.target.round_off.checked,l.notes=y.target.notes.value,P(),u()}}})},document.getElementById("optBankBtn").onclick=()=>{var h;const y=((h=t.boot)==null?void 0:h.business)||{};D({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${r(y.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${r(y.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async E=>{E.preventDefault(),await w("/api/business",{method:"PUT",body:JSON.stringify({...y,bank_details:E.target.bank_details.value,upi_id:E.target.upi_id.value})}),await t.reloadBoot(),P(),B("Bank details saved"),u()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{D({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${r(l.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=y=>{y.preventDefault(),l.terms_conditions=y.target.terms.value,P(),u()}}})},document.getElementById("optSigBtn").onclick=()=>{D({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${l.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=y=>{l.include_signature=y.target.checked,u()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const y=v();D({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${k(y.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${k(y.taxable)}</strong></div>
          ${y.interState?`<div class="list-row"><span>IGST</span><strong>${k(y.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${k(y.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${k(y.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${k(y.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${k(y.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>C()}function x(){var R,O;const f=((R=t.boot)==null?void 0:R.business)||{},S=((O=t.boot)==null?void 0:O.customers)||[],y=v(),h=S.find(N=>String(N.id)===String(l.customer_id)),E=Number((y.cgst+y.sgst+y.igst).toFixed(2)),q=N=>Number(N||0).toFixed(2),A=N=>Number(N||0)%1===0?String(Number(N||0)):Number(N||0).toFixed(2);if(e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${s?"Retail Invoice":i?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
          ${s?"Update":i?"Save":"Create"}
        </button>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${r(l.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${r(l.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${r(l.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${s?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${r(f.name||"Flybirdmedia")}</div>
            ${f.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${r(f.address)}</div>`:""}
            ${f.state?`<div class="text-sm muted">${r(f.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${h?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${r(h.name)}</div>
                ${h.phone||h.email?`<div class="text-xs muted">${r(h.phone||h.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${l.items.map((N,_)=>{const U=Number(N.quantity||0)*Number(N.rate||0)*(1-Number(N.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${r(N.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${_}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${_}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${A(N.quantity)} x ${A(N.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${A(U)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${l.items.length>0||s?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${q(y.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${q(y.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${q(E)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${q(E)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${q(y.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${r(l.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${r(l.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${r(l.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${r(l.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${r(l.terms_conditions)}">
        </div>
      </div>

      ${s?`
        <div class="ret-bottom-bar5">
          <button type="button" class="ret-bar-item" id="retBarPreview"><span style="font-size:18px">📄</span><span>Preview</span></button>
          <button type="button" class="ret-bar-item" id="retBarSend"><span style="font-size:18px">✉️</span><span>Send</span></button>
          <button type="button" class="ret-bar-item" id="retBarShare"><span style="font-size:18px">🔗</span><span>Share</span></button>
          <button type="button" class="ret-bar-item" id="retBarDownload"><span style="font-size:18px">⬇️</span><span>Download</span></button>
          <button type="button" class="ret-bar-item" id="retBarPrint"><span style="font-size:18px">🖨</span><span>Print</span></button>
        </div>
      `:""}
    `,document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("retDateInp").onchange=N=>{l.invoice_date=N.target.value},document.getElementById("retPrefixInp").oninput=N=>{l.retail_prefix=N.target.value},document.getElementById("retNoInp").oninput=N=>{l.number=N.target.value},document.getElementById("retEditBizBtn").onclick=()=>Pt(t,()=>u()),document.getElementById("retAddBuyerBtn").onclick=()=>fa(t,N=>{l.customer_id=N.id,p(N.id),u()}),document.getElementById("retPickBuyerListBtn").onclick=()=>Qt(t,N=>{l.customer_id=N.id,p(N.id),u()}),document.getElementById("retAddProdBtn").onclick=()=>le(t,l.items,N=>{l.items=N,u()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(N=>{N.onclick=()=>g(Number(N.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(N=>{N.onclick=()=>{l.items.splice(Number(N.dataset.idx),1),u()}}),document.getElementById("retOptF1").oninput=N=>{l.extra.opt_f1=N.target.value},document.getElementById("retOptV1").oninput=N=>{l.extra.opt_v1=N.target.value},document.getElementById("retOptF2").oninput=N=>{l.extra.opt_f2=N.target.value},document.getElementById("retOptV2").oninput=N=>{l.extra.opt_v2=N.target.value},document.getElementById("retTermsInp").oninput=N=>{l.terms_conditions=N.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>C(),s){const N=s,_=tt(N,f,"Retail Invoice"),U=$t("retail_invoice",N.number,N.customer_name||f.name),X=Bt(N.customer_name||f.name,f.name);document.getElementById("retBarPreview").onclick=()=>Wt(N.id,t),document.getElementById("retBarSend").onclick=()=>nt({html:_,filename:U,title:`Retail Invoice ${N.number}`,text:X,phone:N.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>nt({html:_,filename:U,title:`Retail Invoice ${N.number}`,text:X,phone:N.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>nt({html:_,filename:U,title:`Retail Invoice ${N.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>vt(_,N.number)}}async function C(){var S,y;if(c)return;if(!l.customer_id&&l.invoice_type==="Retail"){const h=((S=t.boot)==null?void 0:S.customers)||[],E=h.find(q=>/cash|walk[-\s]?in/i.test(q.name||""))||h[0];E&&(l.customer_id=E.id)}if(!l.customer_id){B("Select a Buyer first");return}if(!l.items.length){B("Add at least one item");return}c=!0;const f=document.getElementById("saveInvoiceBtn");f&&(f.disabled=!0,f.textContent="Saving...");try{const h=v(),E=[l.extra.opt_f1&&l.extra.opt_v1?`${l.extra.opt_f1}: ${l.extra.opt_v1}`:"",l.extra.opt_f2&&l.extra.opt_v2?`${l.extra.opt_f2}: ${l.extra.opt_v2}`:""].filter(Boolean),q=[l.notes,l.extra.vehicle_no?`Vehicle: ${l.extra.vehicle_no}`:"",l.extra.challan_no?`Challan: ${l.extra.challan_no}`:"",...E,...l.extra.additional_fields.map(_=>`${_.label}: ${_.value}`)].filter(Boolean).join(" | ");let A=l.number.trim();A&&l.retail_prefix.trim()&&!A.startsWith(l.retail_prefix.trim())&&(A=`${l.retail_prefix.trim()}${A}`);const R={customer_id:Number(l.customer_id),number:A||void 0,invoice_date:l.invoice_date,due_date:l.due_date,place_of_supply:l.place_of_supply,invoice_type:l.invoice_type,billing_address:l.billing_address,shipping_address:l.shipping_address,customer_gstin:l.customer_gstin,cash_discount:Number(l.cash_discount||0),additional_charges:Number(l.additional_charges||0),round_off:Number(h.roundOff.toFixed(2)),terms_conditions:l.terms_conditions,notes:q,attachment_url:l.attachment_url||null,include_signature:l.include_signature?1:0,status:l.payment_status,client_request_id:o,record_payment_amount:l.record_payment_amount?Number(l.record_payment_amount):0,record_payment_mode:l.record_payment_mode,items:h.computedItems.map(_=>({product_id:Number(_.product_id),hsn_sac:_.hsn_sac,quantity:Number(_.quantity||1),unit:_.unit,rate:Number(_.effective_rate||0),discount_rate:Number(_.discount_rate||0),gst_rate:Number(_.gst_rate||0)}))},O=i||(s==null?void 0:s.id)||null;let N=O;if(O)await w(`/api/invoices/${O}`,{method:"PUT",body:JSON.stringify(R)}),B("Invoice updated");else{const _=await w("/api/invoices",{method:"POST",body:JSON.stringify(R)});N=_.id,_.number&&(l.number=_.number)}if(await t.reloadBoot(),l.invoice_type==="Retail"&&N)s=await w(`/api/invoices/${N}`),u(),ga(s,((y=t.boot)==null?void 0:y.business)||{});else if(N){B("Invoice saved — opening PDF Draft");const _=l.invoice_type==="Proforma"?"module-proforma":"invoices";await Wt(N,t,{onDone:()=>t.navigate(_)})}else t.navigate(l.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(h){B(h.message)}finally{c=!1,f&&(f.disabled=!1,f.textContent=l.invoice_type==="Retail"?s?"Update":i?"Save":"Create":i?"Update Invoice":"Save Invoice")}}u()}function ya(e,t,n,a){var m;const i=((m=e.boot)==null?void 0:m.business)||{};let d=localStorage.getItem("nb_invoice_template")||"Classic";const o=document.createElement("div");o.className="ref-overlay-page";function c(){const s=t.invoice_type==="Proforma"?"Proforma Invoice":t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",b=tt(t,i,s,d);o.innerHTML=`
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
      </div>`;const l=o.querySelector("#isPreviewScaler"),p=o.querySelector("#isPreviewFrame");if(p&&l){const v=l.clientWidth||window.innerWidth-40,g=Math.min(.48,v/794);p.style.transform=`scale(${g})`,l.style.height=`${Math.round(920*g)}px`,p.srcdoc=b}o.querySelector("#isBackBtn").onclick=()=>{o.remove(),a&&a()},o.querySelector("#isHelpBtn").onclick=()=>Tt(),o.querySelector("#isGetItBtn").onclick=()=>Pt(e,()=>c()),o.querySelector("#isCustomiseBtn").onclick=()=>{D({title:"Invoice Quick Settings",html:`
          <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" id="isRoundChk" ${n.round_off_auto?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Tax-Inclusive Pricing</span><label class="switch"><input type="checkbox" id="isTaxIncChk" ${n.tax_inclusive?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Include Signature on PDF</span><label class="switch"><input type="checkbox" id="isSigChk" ${n.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("isRoundChk").onchange=v=>{n.round_off_auto=v.target.checked,c()},document.getElementById("isTaxIncChk").onchange=v=>{n.tax_inclusive=v.target.checked,c()},document.getElementById("isSigChk").onchange=v=>{n.include_signature=v.target.checked,c()}}})},o.querySelectorAll(".is-tpl-card").forEach(v=>{v.onclick=()=>{d=v.dataset.tpl,localStorage.setItem("nb_invoice_template",d),B(`${d} Invoice template selected`),c()}})}document.body.appendChild(o),c()}function Pt(e,t){var m;const n={...((m=e.boot)==null?void 0:m.business)||{}},a=ba(n.address||"");let i=n.logo_url||"",d=[];const o=document.createElement("div");o.className="ref-overlay-page";function c(){const s=jt(i);o.innerHTML=`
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
        <div class="ref-outline-field"><label>City</label><input id="bzCity" value="${r(a.city||"")}" placeholder="Visakhapatnam"></div>
        <div class="ref-outline-field"><label>State</label>
          <select id="bzState">${Ct.map(b=>`<option ${b===(n.state||"Andhra Pradesh")?"selected":""}>${r(b)}</option>`).join("")}</select>
        </div>
        <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${r(a.pincode||"")}" placeholder="531011"></div>
        <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${r(n.pan||"")}"></div>
        <div class="ref-outline-field"><label>E-mail</label><input id="bzEmail" type="email" value="${r(n.email||"")}"></div>

        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${s?`<img src="${r(s)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${d.map((b,l)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${r(b.label)}:</strong> ${r(b.value)}</span><button type="button" data-re="${l}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>o.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const b=await ue();if(!b)return;i=(await w("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:b.dataBase64,folder:"logos",filename:b.filename})})).url,B("Logo uploaded"),c()},document.getElementById("bzAddFieldBtn").onclick=()=>{const b=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!b)return;const l=window.prompt(`Value for ${b}`)||"";d.push({label:b,value:l}),c()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const b=document.getElementById("bzAddr").value.trim(),l=document.getElementById("bzCity").value.trim(),p=document.getElementById("bzPin").value.trim();let v=b;l&&!b.toLowerCase().includes(l.toLowerCase())&&(v=[v,l].filter(Boolean).join(", ")),p&&!v.includes(p)&&(v=[v,p].filter(Boolean).join(" - ")),await w("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:v,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:i})}),await e.reloadBoot(),o.remove(),B("Business details saved"),t&&t()}}document.body.appendChild(o),c()}function Qt(e,t){let n="",a=!1,i="all",d=[];try{d=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{d=[]}const o=document.createElement("div");o.className="ref-overlay-page";function c(){var b;const m=((b=e.boot)==null?void 0:b.customers)||[],s=m.filter(l=>{if(a&&!d.includes(l.id)||i==="gst"&&!l.gstin||i==="unreg"&&l.gstin)return!1;if(n.trim()){const p=n.toLowerCase();return((l.name||"")+" "+(l.gstin||"")+" "+(l.phone||"")).toLowerCase().includes(p)}return!0});o.innerHTML=`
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
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${a?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${i==="gst"?"GST Only":i==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${s.length?s.map(l=>{const p=d.includes(l.id),v=[l.billing_address,l.city,l.state,l.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${l.id}">
            <div class="ref-party-card-head">
              <span>${r(l.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${l.id}" style="font-size:16px">${p?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${v?r(v):"<span>⭐ No address available</span>"}
              ${l.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${r(l.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>o.remove(),document.getElementById("plSearchInp").oninput=l=>{n=l.target.value,c()},document.getElementById("plFavBtn").onclick=()=>{a=!a,c()},document.getElementById("plViewBtn").onclick=()=>{i=i==="all"?"gst":i==="gst"?"unreg":"all",c()},document.getElementById("plImportBtn").onclick=()=>re(e,()=>c()),document.getElementById("plNewBtn").onclick=()=>re(e,l=>{var v;const p=(((v=e.boot)==null?void 0:v.customers)||[]).find(g=>String(g.id)===String(l));p?(o.remove(),t(p)):c()}),o.querySelectorAll(".pl-star-btn").forEach(l=>{l.onclick=p=>{p.stopPropagation();const v=Number(l.dataset.cid);d=d.includes(v)?d.filter(g=>g!==v):[...d,v],localStorage.setItem("nb_fav_parties",JSON.stringify(d)),c()}}),o.querySelectorAll(".ref-party-card").forEach(l=>{l.onclick=()=>{const p=m.find(v=>String(v.id)===l.dataset.cid);o.remove(),p&&t&&t(p)}})}document.body.appendChild(o),c()}function fa(e,t){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var m,s,b;const a=document.getElementById("rabName").value.trim();if(!a)return B("Enter Buyer Name");const i=document.getElementById("rabEmail").value.trim(),d=document.getElementById("rabPhone").value.trim(),o=await w("/api/customers",{method:"POST",body:JSON.stringify({name:a,email:i,phone:d,state:((s=(m=e.boot)==null?void 0:m.business)==null?void 0:s.state)||"Andhra Pradesh"})});await e.reloadBoot(),n.remove(),B("Buyer added");const c=(((b=e.boot)==null?void 0:b.customers)||[]).find(l=>String(l.id)===String(o.id))||{id:o.id,name:a,email:i,phone:d};t&&t(c)}}function ga(e,t={}){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>P(),document.getElementById("waOpenShareNowBtn").onclick=()=>{P();const n=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",a=e.invoice_type==="Retail"?"retail_invoice":"invoice",i=tt(e,t,n);nt({html:i,filename:$t(a,e.number,e.customer_name||t.name),title:`${n} ${e.number}`,text:Bt(e.customer_name||t.name,t.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function le(e,t,n,a={}){const i=a.defaultGstZero?0:null;let d="",o=!1,c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{c=[]}const m=t.map(l=>({...l})),s=document.createElement("div");s.className="ref-overlay-page";function b(){var g;const l=((g=e.boot)==null?void 0:g.products)||[],p=l.filter(u=>o&&!c.includes(u.id)?!1:d.trim()?((u.name||"")+" "+(u.hsn_sac||"")).toLowerCase().includes(d.toLowerCase()):!0),v=m.reduce((u,$)=>u+Number($.quantity||0)*Number($.rate||0)*(1+Number($.gst_rate||0)/100),0);s.innerHTML=`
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
          <input id="prlSearchInp" value="${r(d)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${o?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${p.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${p.length?p.map(u=>{const $=m.find(x=>String(x.product_id)===String(u.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${r(u.name)}</div>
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
      </div>`,document.getElementById("prlBackBtn").onclick=()=>s.remove(),document.getElementById("prlDoneBtn").onclick=()=>{s.remove(),n(m)},document.getElementById("prlSearchInp").oninput=u=>{d=u.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{o=!o,b()},document.getElementById("prlImportBtn").onclick=()=>Vt(e,()=>b()),document.getElementById("prlNewBtn").onclick=()=>Vt(e,u=>{m.push({product_id:u.id,name:u.name,hsn_sac:u.hsn_sac||"",quantity:1,unit:u.primary_unit||"PCS",rate:Number(u.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(u.gst_rate??18)}),b()}),s.querySelectorAll(".prl-add-btn").forEach(u=>{u.onclick=()=>{const $=l.find(x=>String(x.id)===u.dataset.pid);$&&(m.push({product_id:$.id,name:$.name,hsn_sac:$.hsn_sac||"",quantity:1,unit:$.primary_unit||"PCS",rate:Number($.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number($.gst_rate??18)}),b())}}),s.querySelectorAll(".prl-inc").forEach(u=>{u.onclick=()=>{const $=m.find(x=>String(x.product_id)===u.dataset.pid);$&&($.quantity=Number($.quantity||0)+1,b())}}),s.querySelectorAll(".prl-dec").forEach(u=>{u.onclick=()=>{const $=m.findIndex(x=>String(x.product_id)===u.dataset.pid);$!==-1&&(m[$].quantity>1?m[$].quantity-=1:m.splice($,1),b())}}),s.querySelectorAll(".prl-more-btn").forEach(u=>{u.onclick=()=>{const $=Number(u.dataset.pid);c=c.includes($)?c.filter(x=>x!==$):[...c,$],localStorage.setItem("nb_fav_products",JSON.stringify(c)),B(c.includes($)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(s),b()}function re(e,t){D({title:"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>Customer / Business Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Ct.map(n=>{var a,i;return`<option ${n===(((i=(a=e.boot)==null?void 0:a.business)==null?void 0:i.state)||"Andhra Pradesh")?"selected":""}>${r(n)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="billing_address" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Customer</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qcForm");n.onsubmit=async a=>{a.preventDefault();const i=await w("/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(n).entries()))});await e.reloadBoot(),P(),B("Customer added"),t&&t(i.id)}}})}function Vt(e,t){D({title:"Add New Product / Service",html:`
      <form id="qpForm">
        <div class="field"><label>Item Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Sale Price (₹)</label><input class="input" name="sale_price" type="number" step="0.01" required></div>
          <div class="field"><label>Purchase Price (₹)</label><input class="input" name="purchase_price" type="number" step="0.01" value="0"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${Dt.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${Jt.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Product</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm");n.onsubmit=async a=>{a.preventDefault();const i=Object.fromEntries(new FormData(n).entries()),d=await w("/api/products",{method:"POST",body:JSON.stringify(i)});await e.reloadBoot(),P(),B("Product added"),t&&t({id:d.id,...i})}}})}function ha(e=[]){const t=e.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((t.length?Math.max(...t):0)+1)}async function xa(e,t,n={}){var v,g;const a=((v=t.boot)==null?void 0:v.business)||{},i=n.editId||null;let d=null;if(i)try{d=await w(`/api/quotations/${i}`)}catch(u){B(u.message||"Could not load quotation")}let o=!0,c=!1;const s={prefix:"",number:(d==null?void 0:d.number)||ha(((g=t.boot)==null?void 0:g.quotations)||[]),quotation_date:(d==null?void 0:d.quotation_date)||j(),valid_until:(d==null?void 0:d.valid_until)||"",status:(d==null?void 0:d.status)||"Pending",customer_id:(d==null?void 0:d.customer_id)||"",place_of_supply:(d==null?void 0:d.customer_state)||a.state||"",notes:(d==null?void 0:d.notes)||"",terms_conditions:(d==null?void 0:d.terms_conditions)||a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(a.bank_name||a.upi_id),additional_fields:[],items:((d==null?void 0:d.items)||[]).map(u=>({product_id:u.product_id,name:u.product_name||u.name||"Item",hsn_sac:u.hsn_sac||"",quantity:Number(u.quantity||1),unit:u.unit||"PCS",rate:Number(u.rate||0),discount_rate:Number(u.discount_rate||0),gst_rate:Number(u.gst_rate??18)}))};function b(){var y,h;const u=(((y=t.boot)==null?void 0:y.customers)||[]).find(E=>String(E.id)===String(s.customer_id)),$=((h=t.boot)==null?void 0:h.business)||a,x=s.place_of_supply&&$.state&&s.place_of_supply!==$.state;let C=0,I=0;const f=s.items.map(E=>{const q=Number(E.quantity||0),A=Number(E.rate||0),R=Number(E.discount_rate||0),O=Math.max(0,q*A*(1-R/100)),N=O*(Number(E.gst_rate||0)/100);return C+=O,I+=N,{...E,taxable:C,gst:N,total:O+N,isInter:x}}),S=C+I;return{taxable:C,gstTotal:I,grand:S,computedItems:f,cust:u}}function l(){const{cust:u,taxable:$,gstTotal:x,grand:C}=b();return{number:s.number||"1",quotation_date:s.quotation_date,valid_until:s.valid_until,status:s.status,customer_name:(u==null?void 0:u.name)||"Sample Buyer",billing_address:(u==null?void 0:u.billing_address)||"",customer_gstin:(u==null?void 0:u.gstin)||"",customer_phone:(u==null?void 0:u.phone)||"",customer_state:s.place_of_supply||(u==null?void 0:u.state)||"",taxable_total:$,cgst_total:x/2,sgst_total:x/2,igst_total:0,grand_total:C,notes:s.notes,terms_conditions:s.terms_conditions,include_signature:s.include_signature?1:0,items:s.items.map(I=>({product_name:I.name,hsn_sac:I.hsn_sac,quantity:I.quantity,unit:I.unit,rate:I.rate,discount_rate:I.discount_rate,gst_rate:I.gst_rate,total:Number(I.quantity||0)*Number(I.rate||0)*(1-Number(I.discount_rate||0)/100)*(1+Number(I.gst_rate||0)/100)}))}}function p(){var I;const u=((I=t.boot)==null?void 0:I.business)||a,{grand:$,cust:x}=b();e.innerHTML=`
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
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${r((s.prefix||"")+(s.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${z(s.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${r(u.name||"Nest Books Business")}</div>
              ${u.gstin?`<div class="text-xs muted">GSTIN: ${r(u.gstin)} · ${r(u.state||"")}</div>`:""}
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
                <strong style="font-size:15px;color:#111827">${r(x.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${x.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${r(x.gstin)}</div>`:""}
              ${x.billing_address?`<div class="text-xs muted" style="margin-top:2px">${r(x.billing_address)}</div>`:""}
              ${x.phone?`<div class="text-xs muted" style="margin-top:2px">${r(x.phone)}</div>`:""}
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
          ${s.items.map((f,S)=>{const y=Number(f.quantity||0)*Number(f.rate||0)*(1-Number(f.discount_rate||0)/100)*(1+Number(f.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${S}" style="font-size:14px;color:#111827;cursor:pointer">${r(f.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${k(y)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${f.quantity} ${r(f.unit)} × ${k(f.rate)} · GST ${f.gst_rate}%${f.discount_rate?` · Disc ${f.discount_rate}%`:""}</span>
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
            <span>${o?"⌃":"⌄"}</span>
          </button>

          ${o?`
            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>🧾</span><span style="font-size:15px">Additional Fields</span></div>
              ${s.additional_fields.map((f,S)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${r(f.label)}:</strong> ${r(f.value)}</span>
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
                ${s.notes?`<div class="text-xs muted" style="margin-top:3px">${r(s.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${s.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${s.show_bank_details&&(u.bank_name||u.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${r(u.bank_name||"")}${u.upi_id?` · UPI: ${r(u.upi_id)}`:""}</div>`:""}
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
                <div class="text-xs muted" style="margin-top:2px">${s.include_signature?u.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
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
          <strong style="color:#15803d;font-size:16px">↙ ${k($)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${i?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>t.back(),document.getElementById("qSettingsGearBtn").onclick=()=>wa(t,l(),()=>p()),document.getElementById("qMetaRowBtn").onclick=()=>D({title:"Voucher Details",html:`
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
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=f=>{f.preventDefault(),s.prefix=document.getElementById("qmPrefix").value,s.number=document.getElementById("qmNum").value.trim()||s.number,s.quotation_date=document.getElementById("qmDate").value||s.quotation_date,s.valid_until=document.getElementById("qmValid").value||"",P(),p()}}}),document.getElementById("qBizRowBtn").onclick=()=>Pt(t,()=>p()),document.getElementById("qSelectBuyerBtn").onclick=()=>Qt(t,f=>{s.customer_id=f.id,s.place_of_supply=f.state||s.place_of_supply,p()});const C=document.getElementById("qClearBuyerBtn");C&&(C.onclick=()=>{s.customer_id="",p()}),document.getElementById("qAddItemBtn").onclick=()=>le(t,s.items,f=>{s.items=f,p()}),e.querySelectorAll(".q-rem-item").forEach(f=>{f.onclick=()=>{s.items.splice(Number(f.dataset.idx),1),p()}}),e.querySelectorAll(".q-edit-item").forEach(f=>{f.onclick=()=>{const S=Number(f.dataset.idx),y=s.items[S];D({title:`Edit ${y.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${y.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${y.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${y.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${Dt.map(h=>`<option value="${h}" ${Number(y.gst_rate)===h?"selected":""}>${h}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=h=>{h.preventDefault(),y.quantity=Number(document.getElementById("qiQty").value||1),y.rate=Number(document.getElementById("qiRate").value||0),y.discount_rate=Number(document.getElementById("qiDisc").value||0),y.gst_rate=Number(document.getElementById("qiGst").value||0),P(),p()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{o=!o,p()},o&&(document.getElementById("qAddFieldBtn").onclick=()=>D({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=f=>{f.preventDefault(),s.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),P(),p()}}}),e.querySelectorAll(".q-del-af").forEach(f=>{f.onclick=()=>{s.additional_fields.splice(Number(f.dataset.idx),1),p()}}),document.getElementById("qEditNotesBtn").onclick=()=>D({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${r(s.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=f=>{f.preventDefault(),s.notes=document.getElementById("qNoteText").value.trim(),P(),p()}}}),document.getElementById("qBankBtn").onclick=()=>D({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${r(u.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${r(u.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${r(u.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${r(u.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async f=>{f.preventDefault(),await w("/api/business",{method:"PUT",body:JSON.stringify({...u,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),s.show_bank_details=!0,await t.reloadBoot(),P(),B("Bank details saved"),p()}}}),document.getElementById("qTermsInp").oninput=f=>{s.terms_conditions=f.target.value},document.getElementById("qSignBtn").onclick=()=>D({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${s.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=f=>{s.include_signature=f.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const f=await ue();if(!f)return;const S=await w("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:f.dataBase64,folder:"signatures",filename:f.filename})});await w("/api/business",{method:"PUT",body:JSON.stringify({...u,signature_url:S.url})}),await t.reloadBoot(),B("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{P(),p()}}}),document.getElementById("qContactBtn").onclick=()=>D({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${r(s.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${r(s.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=f=>{f.preventDefault(),s.contact_person=document.getElementById("qCpName").value.trim(),s.contact_phone=document.getElementById("qCpPhone").value.trim(),P(),p()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(c)return;if(!s.customer_id)return B("Select a Buyer first");if(!s.items.length)return B("Add at least one item");c=!0;const f=document.getElementById("saveQuotationBtn");f&&(f.disabled=!0,f.textContent="Saving...");try{const S=[s.notes,s.contact_person?`Contact: ${s.contact_person}${s.contact_phone?` (${s.contact_phone})`:""}`:"",...s.additional_fields.map(q=>`${q.label}: ${q.value}`)].filter(Boolean).join(" | ");let y=s.number.trim();y&&s.prefix&&!y.startsWith(s.prefix)&&(y=`${s.prefix}${y}`);const h={customer_id:Number(s.customer_id),number:y||void 0,quotation_date:s.quotation_date,valid_until:s.valid_until||wt(s.quotation_date,15),place_of_supply:s.place_of_supply,status:s.status||"Pending",notes:S,terms_conditions:s.terms_conditions,items:s.items.map(q=>({product_id:Number(q.product_id),quantity:Number(q.quantity||1),unit:q.unit||"PCS",rate:Number(q.rate||0),discount_rate:Number(q.discount_rate||0),gst_rate:Number(q.gst_rate??18)}))};let E=i;i?(await w(`/api/quotations/${i}`,{method:"PUT",body:JSON.stringify(h)}),B("Quotation updated")):(E=(await w("/api/quotations",{method:"POST",body:JSON.stringify(h)})).id,B("Quotation saved — opening PDF Draft")),await t.reloadBoot(),await ra(E,t,{onDone:()=>t.navigate("quotations")})}catch(S){B(S.message||"Could not save quotation")}finally{c=!1,f&&(f.disabled=!1,f.textContent=i?"Update Quotation":"Save Quotation")}}}p()}function wa(e,t,n){var c;const a=((c=e.boot)==null?void 0:c.business)||{};let i=localStorage.getItem("nb_quotation_template")||"Classic";const d=document.createElement("div");d.className="ref-overlay-page";function o(){const m=tt(t,a,"Quotation",i);d.innerHTML=`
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
          ${["Classic","Modern","Minimal"].map(l=>`
            <button type="button" class="qs-tpl-card" data-tpl="${l}" style="text-align:center;background:#fff;border:2px solid ${i===l?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${i===l?"#31398c":"#334155"}">${l}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const s=d.querySelector("#qsPreviewScaler"),b=d.querySelector("#qsPreviewFrame");if(b&&s){const l=s.clientWidth||window.innerWidth-40,p=Math.min(.48,l/794);b.style.transform=`scale(${p})`,s.style.height=`${Math.round(920*p)}px`,b.srcdoc=m}d.querySelector("#qsBackBtn").onclick=()=>{d.remove(),n&&n()},d.querySelector("#qsHelpBtn").onclick=()=>{d.remove(),e.navigate("help-center")},d.querySelector("#qsGetItBtn").onclick=()=>Pt(e,()=>o()),d.querySelector("#qsCustomiseBtn").onclick=()=>Pt(e,()=>o()),d.querySelectorAll(".qs-tpl-card").forEach(l=>{l.onclick=()=>{i=l.dataset.tpl,localStorage.setItem("nb_quotation_template",i),B(`${i} Quotation template selected`),o()}})}document.body.appendChild(d),o()}function Ge(e={}){let t=[];try{t=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{t=[]}return!t.length&&(e.bank_name||e.bank_details||e.upi_id)&&t.push({id:"default_biz",bank_name:e.bank_name||"Primary Business Account",account_holder:e.name||"",account_no:e.bank_account||"",ifsc:e.ifsc||"",upi_id:e.upi_id||"",branch:""}),t}function $a(e,t){const n=Ge(t).filter(a=>a.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...e}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function Ba(e,t){var i;const n=((i=e.boot)==null?void 0:i.business)||{},a=document.createElement("div");a.className="ref-overlay-page",a.innerHTML=`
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
    </div>`,document.body.appendChild(a),a.querySelector("#abBackBtn").onclick=()=>a.remove(),a.querySelector("#abSaveBtn").onclick=async()=>{const d=a.querySelector("#abBankName").value.trim();if(!d)return B("Bank name is required");const o={ifsc:a.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:d,account_holder:a.querySelector("#abHolder").value.trim(),account_no:a.querySelector("#abAccNo").value.trim(),upi_id:a.querySelector("#abUpi").value.trim(),branch:a.querySelector("#abBranch").value.trim()};$a(o,n);try{const c=`Bank: ${o.bank_name}${o.account_no?` | A/C: ${o.account_no}`:""}${o.ifsc?` | IFSC: ${o.ifsc}`:""}`;await w("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:c,upi_id:o.upi_id||n.upi_id||""})}),await e.reloadBoot()}catch{}a.remove(),B("Bank account saved"),t&&t(o)}}async function _a(e,t){var b;const n=((b=t.boot)==null?void 0:b.business)||{};let a=[],i=[];try{const[l,p]=await Promise.all([w("/api/payments?party_type=customer"),w("/api/invoices")]);a=l||[],i=p||[]}catch{}const o={prefix:"",number:String((a.length||0)+1),payment_date:j(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let c=!1;function m(l){return l?i.filter(p=>String(p.customer_id)===String(l)&&p.status!=="Cancelled").reduce((p,v)=>p+Math.max(0,Number(v.grand_total||0)-Number(v.paid_amount||0)),0):0}function s(){var E,q;const l=((E=t.boot)==null?void 0:E.business)||n,v=(((q=t.boot)==null?void 0:q.customers)||[]).find(A=>String(A.id)===String(o.customer_id)),g=m(o.customer_id),u=Math.max(0,Number(o.amount||0)),$=Math.max(0,u-g),x=g-u,C=Ge(l),I=`${o.prefix||""}${o.number||"1"}`,f=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];e.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>Create Receipt</h1>
        </div>
        ${v&&u>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${r(I)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${z(o.payment_date)}</span>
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
              <div class="fw-700" style="font-size:16px;color:#111827">${r(v.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${k(g)}</strong>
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
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${r(o.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${f.map(([A,R])=>{const O=o.mode===A;return`
                <button type="button" class="rec-mode-pill" data-mode="${A}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${O?"#31398c":"#cbd5e1"};background:${O?"#eef2ff":"#fff"};color:#111827;font-weight:${O?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${R}</span><span>${A}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${C.map(A=>{const R=`${A.bank_name}${A.account_no?` (${A.account_no.slice(-4)})`:""}`;return`<option value="${r(R)}" ${o.account===R?"selected":""}>${r(R)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${u>0?`
            ${$>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${k($)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${k(u)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${o.notes?`📝 ${r(o.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${v||u>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${x<0?"#dc2626":"#15803d"}">${x<0?"↗":"↙"} ${k(Math.abs(x))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            Save Receipt
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>t.back(),document.getElementById("recPickBuyerBtn").onclick=()=>Qt(t,A=>{o.customer_id=A.id,s()}),document.getElementById("recMetaBtn").onclick=()=>D({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Receipt Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${o.prefix?"":"selected"}>Ex: REC</option>
              <option value="REC-" ${o.prefix==="REC-"?"selected":""}>REC-</option>
              <option value="PR-" ${o.prefix==="PR-"?"selected":""}>PR-</option>
            </select>
            <input class="input" id="rmNum" value="${r(o.number)}" required>
          </div>
          <div class="field">
            <label>Receipt Date</label>
            <input class="input" type="date" id="rmDate" value="${r(o.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=A=>{A.preventDefault(),o.prefix=document.getElementById("rmPrefix").value,o.number=document.getElementById("rmNum").value.trim()||o.number,o.payment_date=document.getElementById("rmDate").value||o.payment_date,P(),s()}}}),document.getElementById("recAmountInp").oninput=A=>{o.amount=A.target.value},document.getElementById("recAmountInp").onblur=()=>s(),e.querySelectorAll(".rec-mode-pill").forEach(A=>{A.onclick=()=>{o.mode=A.dataset.mode,s()}}),document.getElementById("recAccountSel").onchange=A=>{if(A.target.value==="__ADD_NEW__"){A.target.value=o.account,Ba(t,R=>{o.account=`${R.bank_name}${R.account_no?` (${R.account_no.slice(-4)})`:""}`,s()});return}o.account=A.target.value},document.getElementById("recAddNotesBtn").onclick=()=>D({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${r(o.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=A=>{A.preventDefault(),o.notes=document.getElementById("recNoteInp").value.trim(),P(),s()}}});const S=async()=>{var R;if(c)return;if(!o.customer_id)return B("Select a Buyer first");const A=Number(((R=document.getElementById("recAmountInp"))==null?void 0:R.value)||o.amount||0);if(!(A>0))return B("Enter Amount Collected");c=!0;try{const O=i.find(_=>String(_.customer_id)===String(o.customer_id)&&Number(_.grand_total||0)-Number(_.paid_amount||0)>0),N={party_type:"customer",party_id:Number(o.customer_id),amount:A,payment_date:o.payment_date,mode:o.mode,reference:`${o.prefix||""}${o.number||"1"}`,notes:[o.notes,o.account?`Account: ${o.account}`:""].filter(Boolean).join(" | "),document_id:O?Number(O.id):void 0};await w("/api/payments",{method:"POST",body:JSON.stringify(N)}),await t.reloadBoot(),B("Payment Receipt saved"),t.navigate("payment-receipts")}catch(O){B(O.message||"Could not save receipt")}finally{c=!1}},y=document.getElementById("recTopSaveBtn");y&&(y.onclick=S);const h=document.getElementById("recSaveBtn");h&&(h.onclick=S)}s()}const ka=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function Sa(e,t){let n="",a="All",i="all";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div><button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>t.back();const c=await w("/api/purchases");o(c)}function o(c){const m=c.filter(l=>!(a!=="All"&&String(l.status)!==a||!Nt(l.purchase_date,i)||n&&!String((l.number||"")+(l.supplier_name||"")+(l.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase()))),s=m.reduce((l,p)=>l+Number(p.grand_total||0),0),b=m.reduce((l,p)=>l+Number(p.paid_amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases (${m.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Purchases</span><span>Balance Payable</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${k(s)}</strong>
            <strong style="font-size:15px;color:#f87171">${k(Math.max(0,s-b))}</strong>
          </div>
        </section>
        <input class="input" id="purSearchInp" value="${r(n)}" placeholder="Search bill no. or supplier...">
        <div class="filter-chips">
          ${ka.map(l=>`<button type="button" class="filter-chip ${i===l.id?"active":""}" data-pudr="${l.id}">${l.label}</button>`).join("")}
        </div>
        <div class="filter-chips">
          ${["All","Unpaid","Partial","Paid"].map(l=>`<button type="button" class="filter-chip ${a===l?"active":""}" data-pust="${l}">${l}</button>`).join("")}
        </div>
        ${m.length?m.map(l=>`
          <div class="doc-card pur-row-card" data-id="${l.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(l.supplier_name)}</div><div class="text-xs muted">${r(l.number)}${l.supplier_invoice_number?` · Ref ${r(l.supplier_invoice_number)}`:""} · ${z(l.purchase_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(l.grand_total)}</div><span class="${bt(l.status)}">${r(l.status)}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>Paid: ${k(l.paid_amount||0)}</span>
              <span>Due: ${k(Math.max(0,Number(l.grand_total)-Number(l.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>t.back(),document.getElementById("purSearchInp").oninput=l=>{n=l.target.value,o(c)},document.querySelectorAll("[data-pudr]").forEach(l=>{l.onclick=()=>{i=l.dataset.pudr,o(c)}}),document.querySelectorAll("[data-pust]").forEach(l=>{l.onclick=()=>{a=l.dataset.pust,o(c)}}),document.getElementById("purAddBtn").onclick=()=>Ea(d,t),document.querySelectorAll(".pur-row-card").forEach(l=>{l.onclick=()=>{const p=m.find(v=>String(v.id)===l.dataset.id);p&&Ia(p,d,t)}})}d()}function Ia(e,t,n){const a=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));D({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${r(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${z(e.purchase_date)} · Vendor Ref: ${r(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${k(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${k(a)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${a<=0?"disabled":""}>${a<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{P(),ut("supplier",{party_id:e.supplier_id,document_id:e.id,amount:a||e.grand_total},t,n)},document.getElementById("purDetPrint").onclick=()=>{var d;const i={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};vt(tt(i,(d=n.boot)==null?void 0:d.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await Et({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await w(`/api/purchases/${e.id}`,{method:"DELETE"}),P(),B("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}function Ea(e,t){var c,m,s;const n=((c=t.boot)==null?void 0:c.suppliers)||[],a=((m=t.boot)==null?void 0:m.products)||[],i={supplier_id:((s=n[0])==null?void 0:s.id)||"",purchase_date:j(),supplier_invoice_number:"",notes:"",pay_now:"",payment_mode:"Bank Transfer",items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,unit:a[0].primary_unit||"PCS",rate:Number(a[0].purchase_price||a[0].sale_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function d(){return i.items.reduce((b,l)=>b+Number(l.quantity||0)*Number(l.rate||0)*(1+Number(l.gst_rate||0)/100),0)}function o(){D({title:"Record Purchase Invoice",html:!n.length||!a.length?`
        <p class="text-sm muted">Add a Vendor and Product in Masters first before recording a Purchase bill.</p>
      `:`
        <form id="purForm">
          <div class="flex-between" style="margin-bottom:4px">
            <label class="text-xs fw-700 muted">Supplier / Vendor</label>
            <button type="button" class="section-link" id="purPickSupBtn">Search</button>
          </div>
          <div class="field"><select class="select" id="purSupSel">${n.map(b=>`<option value="${b.id}" ${String(b.id)===String(i.supplier_id)?"selected":""}>${r(b.name)}</option>`).join("")}</select></div>
          <div class="row-2">
            <div class="field"><label>Purchase Date</label><input class="input" type="date" id="purDateInp" value="${i.purchase_date}" required></div>
            <div class="field"><label>Vendor Inv No.</label><input class="input" id="purRefInp" value="${r(i.supplier_invoice_number)}" placeholder="Supplier bill ref"></div>
          </div>

          <div class="flex-between" style="margin:6px 0">
            <strong class="text-sm">Purchase Items (${i.items.length})</strong>
            <button type="button" class="section-link" id="purAddItemBtn">+ Add Item</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((b,l)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <button type="button" class="text-xs fw-700 pur-pick-item" data-idx="${l}">${r(b.product_name)} ▾</button>
                  <button type="button" class="text-xs fw-700 pur-rem-item" data-idx="${l}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input pur-qty" data-idx="${l}" type="number" step="0.001" min="0.001" value="${b.quantity}"></div>
                  <div class="field" style="margin:0"><label>Unit</label><select class="select pur-unit" data-idx="${l}">${Jt.map(p=>`<option ${p===b.unit?"selected":""}>${p}</option>`).join("")}</select></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Buy Rate (₹)</label><input class="input pur-rate" data-idx="${l}" type="number" step="0.01" min="0" value="${b.rate}"></div>
                  <div class="field" style="margin:0"><label>GST %</label><select class="select pur-gst" data-idx="${l}">${Dt.map(p=>`<option value="${p}" ${Number(b.gst_rate)===p?"selected":""}>${p}%</option>`).join("")}</select></div>
                </div>
              </div>`).join("")}
          </div>

          <div class="row-2">
            <div class="field"><label>Pay Now (₹ Optional)</label><input class="input" type="number" step="0.01" min="0" id="purPayNow" value="${r(i.pay_now)}" placeholder="0.00"></div>
            <div class="field"><label>Payment Mode</label><select class="select" id="purPayMode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          </div>
          <div class="field"><label>Notes</label><input class="input" id="purNotesInp" value="${r(i.notes)}"></div>
          <div class="flex-between" style="margin-bottom:10px;padding:8px 12px;background:#171022;color:#fff;border-radius:10px">
            <span class="text-sm">Total Bill</span>
            <strong id="purTotalSpan" style="color:#f5c518">${k(d())}</strong>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Bill</button>
        </form>`,onOpen:()=>{const b=document.getElementById("purForm");if(!b)return;document.getElementById("purPickSupBtn").onclick=()=>xt({title:"Pick Supplier",items:n,labelFn:p=>p.name,subFn:p=>p.phone||p.state||"",onSelect:p=>{i.supplier_id=p.id,o()}}),document.getElementById("purSupSel").onchange=p=>{i.supplier_id=p.target.value},document.getElementById("purDateInp").onchange=p=>{i.purchase_date=p.target.value},document.getElementById("purRefInp").oninput=p=>{i.supplier_invoice_number=p.target.value},document.getElementById("purPayNow").oninput=p=>{i.pay_now=p.target.value},document.getElementById("purPayMode").onchange=p=>{i.payment_mode=p.target.value},document.getElementById("purNotesInp").oninput=p=>{i.notes=p.target.value},document.getElementById("purAddItemBtn").onclick=()=>xt({title:"Add Purchase Product",items:a,labelFn:p=>p.name,subFn:p=>`Buy: ${k(p.purchase_price||p.sale_price||0)} · Stock ${Number(p.current_stock??0)}`,onSelect:p=>{i.items.push({product_id:p.id,product_name:p.name,quantity:1,unit:p.primary_unit||"PCS",rate:Number(p.purchase_price||p.sale_price||100),gst_rate:Number(p.gst_rate??18)}),o()}}),document.querySelectorAll(".pur-pick-item").forEach(p=>{p.onclick=()=>{const v=Number(p.dataset.idx);xt({title:"Select Product",items:a,labelFn:g=>g.name,subFn:g=>`Buy: ${k(g.purchase_price||g.sale_price||0)}`,onSelect:g=>{i.items[v]={...i.items[v],product_id:g.id,product_name:g.name,unit:g.primary_unit||"PCS",rate:Number(g.purchase_price||g.sale_price||100),gst_rate:Number(g.gst_rate??18)},o()}})}}),document.querySelectorAll(".pur-rem-item").forEach(p=>{p.onclick=()=>{i.items.length>1&&(i.items.splice(Number(p.dataset.idx),1),o())}});const l=()=>{const p=document.getElementById("purTotalSpan");p&&(p.textContent=k(d()))};document.querySelectorAll(".pur-qty").forEach(p=>{p.oninput=()=>{i.items[Number(p.dataset.idx)].quantity=Number(p.value||0),l()}}),document.querySelectorAll(".pur-unit").forEach(p=>{p.onchange=()=>{i.items[Number(p.dataset.idx)].unit=p.value}}),document.querySelectorAll(".pur-rate").forEach(p=>{p.oninput=()=>{i.items[Number(p.dataset.idx)].rate=Number(p.value||0),l()}}),document.querySelectorAll(".pur-gst").forEach(p=>{p.onchange=()=>{i.items[Number(p.dataset.idx)].gst_rate=Number(p.value||0),l()}}),b.onsubmit=async p=>{p.preventDefault();const v=await w("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(i.supplier_id),supplier_invoice_number:i.supplier_invoice_number||void 0,purchase_date:i.purchase_date,notes:i.notes,items:i.items.map(u=>({product_id:Number(u.product_id),quantity:Number(u.quantity),unit:u.unit,rate:Number(u.rate),gst_rate:Number(u.gst_rate)}))})}),g=Number(i.pay_now||0);g>0&&(v!=null&&v.id)&&await w("/api/payments",{method:"POST",body:JSON.stringify({party_type:"supplier",party_id:Number(i.supplier_id),document_id:v.id,amount:g,payment_date:i.purchase_date,payment_mode:i.payment_mode,notes:`Paid with bill ${v.number||""}`})}),P(),B("Purchase saved & stock increased"),await t.reloadBoot(),e()}}})}o()}async function Pa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>t.back();const a=await w("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(i.supplier_name)}</div><div class="text-xs muted">${r(i.number)} · ${z(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(i.grand_total)}</div><span class="${bt(i.status)}">${r(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${i.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>t.back(),document.getElementById("poAddBtn").onclick=()=>Na(n,t),e.querySelectorAll(".po-conv").forEach(i=>{i.onclick=async()=>{await w(`/api/purchase-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),B("Converted to Purchase & stock increased"),await t.reloadBoot(),n()}}),e.querySelectorAll(".po-del").forEach(i=>{i.onclick=async()=>{await w(`/api/purchase-orders/${i.dataset.id}`,{method:"DELETE"}),B("Moved to trash"),n()}})}n()}function Na(e,t){var o,c,m;const n=((o=t.boot)==null?void 0:o.suppliers)||[],a=((c=t.boot)==null?void 0:c.products)||[],i={supplier_id:((m=n[0])==null?void 0:m.id)||"",order_date:j(),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].purchase_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function d(){D({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(s=>`<option value="${s.id}" ${String(s.id)===String(i.supplier_id)?"selected":""}>${r(s.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${i.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((s,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${r(s.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${b}" type="number" step="0.01" min="1" value="${s.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${s.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=s=>{i.supplier_id=s.target.value},document.getElementById("poDateInp").onchange=s=>{i.order_date=s.target.value},document.getElementById("poAddItemBtn").onclick=()=>xt({title:"Add PO Product",items:a,labelFn:s=>s.name,subFn:s=>`Buy: ${k(s.purchase_price||0)}`,onSelect:s=>{i.items.push({product_id:s.id,product_name:s.name,quantity:1,rate:Number(s.purchase_price||0),gst_rate:Number(s.gst_rate??18)}),d()}}),document.querySelectorAll(".po-rem").forEach(s=>{s.onclick=()=>{i.items.length>1&&(i.items.splice(Number(s.dataset.idx),1),d())}}),document.querySelectorAll(".po-qty").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].quantity=Number(s.value||1)}}),document.querySelectorAll(".po-rate").forEach(s=>{s.oninput=()=>{i.items[Number(s.dataset.idx)].rate=Number(s.value||0)}}),document.getElementById("poForm").onsubmit=async s=>{s.preventDefault(),await w("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(i.supplier_id),order_date:i.order_date,items:i.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),P(),B("Purchase Order saved"),e()}}})}d()}async function Ca(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${Q(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>t.back();const a=await w("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(i.supplier_name||"-")}</div><div class="text-xs muted">${r(i.voucher_number)} · ${z(i.refund_date)} · ${r(i.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${k(i.amount)}</div><span class="${bt(i.status)}">${r(i.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${r(i.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${i.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>t.back(),e.querySelectorAll(".vr-del-btn").forEach(i=>{i.onclick=async()=>{await w(`/api/vendor-refund-vouchers/${i.dataset.id}`,{method:"DELETE"}),B("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var d;const i=((d=t.boot)==null?void 0:d.suppliers)||[];D({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${i.map(o=>`<option value="${o.id}">${r(o.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${j()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async o=>{o.preventDefault();const c=Object.fromEntries(new FormData(o.target).entries()),m=i.find(s=>String(s.id)===String(c.supplier_id));await w("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...c,supplier_name:(m==null?void 0:m.name)||""})}),P(),B("Vendor refund saved"),n()}}})}}n()}async function Aa(e,t){let n="All",a=[];async function i(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>t.back();const[o,c]=await Promise.all([w("/api/expenses"),w("/api/expense-categories").catch(()=>[])]);a=(c||[]).map(m=>m.name),a.length||(a=["Office","Rent","Travel","Utilities","Salary","Freight","General"]),d(o)}function d(o){const c=o.filter(s=>n==="All"||s.category===n),m=c.reduce((s,b)=>s+Number(b.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${c.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${k(m)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All",...a].map(s=>`<button type="button" class="filter-chip ${n===s?"active":""}" data-ecat="${r(s)}">${r(s)}</button>`).join("")}
        </div>
        ${c.length?c.map(s=>`
          <div class="doc-card exp-row-card" data-id="${s.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(s.name||s.category)}</div><div class="text-xs muted">${r(s.category)} · ${z(s.expense_date)} ${s.vendor?`· ${r(s.vendor)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${k(s.amount)}</div><span class="${bt(s.status||"Paid")}">${r(s.status||"Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${r(s.payment_mode||"Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${s.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No expenses match filter.</div>'}
      </div>`,document.getElementById("expBackBtn").onclick=()=>t.back(),document.getElementById("expAddBtn").onclick=()=>Pe(null,a,i),document.querySelectorAll("[data-ecat]").forEach(s=>{s.onclick=()=>{n=s.dataset.ecat,d(o)}}),e.querySelectorAll(".exp-row-card").forEach(s=>{s.onclick=b=>{if(b.target.closest(".exp-del-btn"))return;const l=c.find(p=>String(p.id)===s.dataset.id);l&&Pe(l,a,i)}}),e.querySelectorAll(".exp-del-btn").forEach(s=>{s.onclick=async()=>{await w(`/api/expenses/${s.dataset.id}`,{method:"DELETE"}),B("Moved to Restore Deleted Docs"),i()}})}i()}function Pe(e,t,n){const a=[...new Set([...t||[],e==null?void 0:e.category].filter(Boolean))];D({title:e?"Edit Business Expense":"Add Business Expense",html:`
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" value="${r((e==null?void 0:e.name)||"")}" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category">${a.map(i=>`<option ${(e==null?void 0:e.category)===i?"selected":""}>${r(i)}</option>`).join("")}</select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" value="${e?Number(e.amount||0):""}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${r((e==null?void 0:e.expense_date)||j())}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode">${["UPI","Bank Transfer","Cash","Card"].map(i=>`<option ${(e==null?void 0:e.payment_mode)===i?"selected":""}>${i}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor" value="${r((e==null?void 0:e.vendor)||"")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${e?"Update Expense":"Save Expense"}</button>
      </form>`,onOpen:()=>{document.getElementById("expForm").onsubmit=async i=>{i.preventDefault();const d=JSON.stringify(Object.fromEntries(new FormData(i.target).entries()));e?await w(`/api/expenses/${e.id}`,{method:"PUT",body:d}):await w("/api/expenses",{method:"POST",body:d}),P(),B(e?"Expense updated":"Expense saved & synced"),n()}}})}async function Ta(e,t){let n="",a="items";async function i(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory &amp; Stock</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>t.back();const[o,c]=await Promise.all([w("/api/products").catch(()=>{var m;return((m=t.boot)==null?void 0:m.products)||[]}),w("/api/inventory").catch(()=>[])]);d(Array.isArray(o)?o:[],Array.isArray(c)?c:[])}function d(o,c){const m=o.filter(p=>Number(p.current_stock||0)<=Number(p.minimum_stock||0)).length,s=o.reduce((p,v)=>p+Math.max(0,Number(v.current_stock||0))*Number(v.purchase_price||v.sale_price||0),0),b=o.filter(p=>!(a==="low"&&Number(p.current_stock||0)>Number(p.minimum_stock||0)||n&&!String((p.name||"")+(p.sku||"")+(p.hsn_sac||"")).toLowerCase().includes(n.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="invtAddProdBtn">+ Item</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Stock Value</span><span>Low Stock Alerts</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${k(s)}</strong>
            <strong style="font-size:15px;color:${m?"#f87171":"#4ade80"}">${m} items</strong>
          </div>
        </section>

        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="items"?"active":""}" data-itab="items">All Items (${o.length})</button>
          <button type="button" class="filter-chip ${a==="low"?"active":""}" data-itab="low">Low Stock (${m})</button>
          <button type="button" class="filter-chip ${a==="moves"?"active":""}" data-itab="moves">Movements (${c.length})</button>
        </div>

        ${a!=="moves"?`
          <input class="input" id="invtSearch" value="${r(n)}" placeholder="Search item, SKU or HSN...">
          ${b.length?b.map(p=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(p.name)}</div><div class="text-xs muted">HSN: ${r(p.hsn_sac||"-")} · GST ${Number(p.gst_rate||0)}% · Sale ${k(p.sale_price||0)}</div></div>
                <div style="text-align:right">
                  <div class="fw-700" style="color:${Number(p.current_stock||0)<=Number(p.minimum_stock||0)?"#dc2626":"#16a34a"}">${Number(p.current_stock||0)} ${r(p.primary_unit||"PCS")}</div>
                  <button type="button" class="text-xs fw-700 adj-stock-btn" style="color:#2563eb" data-id="${p.id}" data-name="${r(p.name)}">Adjust Stock</button>
                </div>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No items match filter.</div>'}
        `:`
          ${c.length?c.slice(0,40).map(p=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(p.product_name||"Item")}</div><div class="text-xs muted">${r(p.transaction_type||"Adjustment")} · ${z(p.transaction_date)} ${p.reference_number?`· ${r(p.reference_number)}`:""}</div></div>
                <strong style="color:${Number(p.quantity_change)>=0?"#16a34a":"#dc2626"}">${Number(p.quantity_change)>=0?"+":""}${Number(p.quantity_change||0)}</strong>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No stock movements recorded yet.</div>'}
        `}
      </div>`,document.getElementById("invtBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-itab]").forEach(p=>{p.onclick=()=>{a=p.dataset.itab,d(o,c)}});const l=document.getElementById("invtSearch");l&&(l.oninput=p=>{n=p.target.value,d(o,c)}),document.getElementById("invtAddProdBtn").onclick=()=>Vt(t,i),e.querySelectorAll(".adj-stock-btn").forEach(p=>{p.onclick=()=>{D({title:`Adjust Stock — ${p.dataset.name}`,html:`<form id="adjForm">
            <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
            <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
          </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async v=>{v.preventDefault();const g=Object.fromEntries(new FormData(v.target).entries());await w("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(p.dataset.id),quantity_change:Number(g.qty),notes:g.reason})}),P(),B("Stock updated"),await t.reloadBoot(),i()}}})}})}i()}async function Da(e,t){var o;let n="customer";const a=()=>{var c,m;return n==="customer"?((c=t.boot)==null?void 0:c.customers)||[]:((m=t.boot)==null?void 0:m.suppliers)||[]};let i=((o=a()[0])==null?void 0:o.id)||"";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>t.back();const c=i?await w(`/api/ledger?party_type=${n}&party_id=${i}`).catch(()=>({entries:[]})):{entries:[]},m=c.entries||c.rows||(Array.isArray(c)?c:[]),s=a(),b=s.find(u=>String(u.id)===String(i)),l=m.reduce((u,$)=>u+Number($.debit_amount??$.debit??0),0),p=m.reduce((u,$)=>u+Number($.credit_amount??$.credit??0),0),v=c.closing_balance??(m.length?m[m.length-1].balance:0);e.innerHTML=`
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
          ${s.length?s.map(u=>`<option value="${u.id}" ${String(u.id)===String(i)?"selected":""}>${r(u.name)}</option>`).join(""):`<option value="">No ${n}s found</option>`}
        </select>

        ${m.length?`
          <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
            <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>Closing Bal</span></div>
            <div class="flex-between" style="margin-top:4px">
              <strong>${k(l)}</strong>
              <strong>${k(p)}</strong>
              <strong style="color:#f5c518">${k(v||0)}</strong>
            </div>
          </section>`:""}

        ${m.length?m.map(u=>{const $=Number(u.debit_amount??u.debit??0),x=Number(u.credit_amount??u.credit??0),C=u.transaction_type||u.particulars||u.description||u.type||"Entry",I=u.entry_date||u.date,f=u.voucher_no||u.ref||"";return`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(C)}</div><div class="text-xs muted">${z(I)} ${f?`· ${r(f)}`:""}</div></div>
              <div style="text-align:right">
                ${$?`<div class="text-xs" style="color:#16a34a">Dr ${k($)}</div>`:""}
                ${x?`<div class="text-xs" style="color:#dc2626">Cr ${k(x)}</div>`:""}
                ${u.balance!==void 0?`<div class="fw-700 text-xs">Bal ${k(u.balance)}</div>`:""}
              </div>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>'}
      </div>`,document.getElementById("ledBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-pt]").forEach(u=>{u.onclick=()=>{var $;n=u.dataset.pt,i=(($=a()[0])==null?void 0:$.id)||"",d()}}),document.getElementById("ledPartySel").onchange=u=>{i=u.target.value,d()};const g=document.getElementById("ledPrintBtn");g&&(g.onclick=()=>{var $;const u={number:`LEDGER-${i}`,invoice_date:j(),customer_name:(b==null?void 0:b.name)||"Party Ledger",taxable_total:v||0,grand_total:v||0,items:m.map(x=>({product_name:`${z(x.entry_date||x.date)} · ${x.transaction_type||x.particulars||"Entry"} (${x.voucher_no||x.ref||""})`,quantity:1,unit:"-",rate:Number(x.debit_amount??x.debit??0)||Number(x.credit_amount??x.credit??0),total:Number(x.balance??0)}))};vt(tt(u,($=t.boot)==null?void 0:$.business,"Party Ledger Statement"),`Ledger-${(b==null?void 0:b.name)||""}`)})}d()}async function qa(e,t){let n="customers",a="";async function i(){var c,m,s,b,l,p;const d=n==="customers"?((c=t.boot)==null?void 0:c.customers)||[]:n==="suppliers"?((m=t.boot)==null?void 0:m.suppliers)||[]:((s=t.boot)==null?void 0:s.products)||[],o=d.filter(v=>!a||String((v.name||"")+(v.phone||"")+(v.gstin||"")+(v.hsn_sac||"")).toLowerCase().includes(a.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=t.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((l=t.boot)==null?void 0:l.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((p=t.boot)==null?void 0:p.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${r(a)}" placeholder="Search ${n}...">
        ${o.length?o.map(v=>`
          <div class="doc-card mas-row-card" data-id="${v.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(v.name)}</div><div class="text-xs muted">${r(v.gstin||v.hsn_sac||v.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${k(v.sale_price)}</strong><div class="text-xs muted">Stock ${Number(v.current_stock??0)}</div></div>`:`<span class="text-xs muted">${r(v.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>t.back(),document.getElementById("masSearchInp").oninput=v=>{a=v.target.value,i()},e.querySelectorAll("[data-mtab]").forEach(v=>{v.onclick=()=>{n=v.dataset.mtab,a="",i()}}),e.querySelectorAll(".mas-row-card").forEach(v=>{v.onclick=()=>{const g=d.find(u=>String(u.id)===v.dataset.id);g&&Ne(n,g,t,i)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return re(t,i);if(n==="products")return Vt(t,i);Ne("suppliers",null,t,i)}}i()}function Ne(e,t,n,a){if(e==="products"){D({title:t?`Edit ${t.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${r((t==null?void 0:t.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((t==null?void 0:t.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((t==null?void 0:t.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${Dt.map(o=>`<option value="${o}" ${Number((t==null?void 0:t.gst_rate)??18)===o?"selected":""}>${o}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${Jt.map(o=>`<option ${(t==null?void 0:t.primary_unit)===o?"selected":""}>${o}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r((t==null?void 0:t.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const o=document.getElementById("masCanBtn");o&&(o.onclick=P);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await w(`/api/products/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),P(),B("Product deleted"),a()}),document.getElementById("masProdForm").onsubmit=async m=>{m.preventDefault();const s=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await w(`/api/products/${t.id}`,{method:"PUT",body:s}):await w("/api/products",{method:"POST",body:s}),await n.reloadBoot(),P(),B("Product saved"),a()}}});return}const i=e==="customers"?"/api/customers":"/api/suppliers",d=e==="customers"?"Customer":"Vendor";D({title:t?`Edit ${d}`:`Add New ${d}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${r((t==null?void 0:t.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${r((t==null?void 0:t.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((t==null?void 0:t.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${r((t==null?void 0:t.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Ct.map(o=>{var c,m;return`<option ${o===((t==null?void 0:t.state)||((m=(c=n.boot)==null?void 0:c.business)==null?void 0:m.state)||"Maharashtra")?"selected":""}>${r(o)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${r((t==null?void 0:t.billing_address)||"")}"></div>
      <div class="row-2">
        ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const o=document.getElementById("masCanBtn");o&&(o.onclick=P);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await w(`${i}/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),P(),B(`${d} deleted`),a()}),document.getElementById("masPartyForm").onsubmit=async m=>{m.preventDefault();const s=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await w(`${i}/${t.id}`,{method:"PUT",body:s}):await w(i,{method:"POST",body:s}),await n.reloadBoot(),P(),B(`${d} saved`),a()}}})}async function Fa(e,t){let n="sales";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>t.back();const i=await w(`/api/reports/${n}`);let d=[];if(n==="gst"&&i&&!Array.isArray(i)&&(i.outward||i.inward)){const c=i.outward||{},m=i.inward||{},s=Number(c.cgst||0)+Number(c.sgst||0)+Number(c.igst||0)+Number(c.cess||0),b=Number(m.cgst||0)+Number(m.sgst||0)+Number(m.igst||0)+Number(m.cess||0);d=[{label:"Outward CGST (Sales)",status:"GSTR-1",amount:Number(c.cgst||0)},{label:"Outward SGST (Sales)",status:"GSTR-1",amount:Number(c.sgst||0)},{label:"Outward IGST (Sales)",status:"GSTR-1",amount:Number(c.igst||0)},{label:"Inward CGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.cgst||0)},{label:"Inward SGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.sgst||0)},{label:"Inward IGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.igst||0)},{label:"Net GST Payable (Outward - Input)",status:"GSTR-3B",amount:Number((s-b).toFixed(2))}]}else d=Array.isArray(i)?i:i.rows||[];const o=n==="gst"&&d.length?Number(d[d.length-1].amount||0):d.reduce((c,m)=>c+Number(m.grand_total??m.amount??m.balance??m.stock_value??m.profit??0),0);e.innerHTML=`
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales","Sales"],["purchases","Purchases"],["gst","GST"],["stock","Stock"],["profit","Profit"],["outstanding","Outstanding"]].map(([c,m])=>`
            <button type="button" class="filter-chip ${n===c?"active":""}" data-rtype="${c}">${m}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${n.toUpperCase()} (${d.length} rows)</span><strong style="color:#f5c518">${k(o)}</strong></div>
        </section>
        ${d.length?d.slice(0,50).map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(c.name||c.number||c.customer_name||c.supplier_name||c.month||c.label||"Record")}</div><div class="text-xs muted">${r(c.invoice_date||c.purchase_date||c.status||c.hsn_sac||"")}</div></div>
              <strong>${k(c.grand_total??c.amount??c.balance??c.stock_value??c.profit??0)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No rows in this report.</div>'}
      </div>`,document.getElementById("repBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-rtype]").forEach(c=>{c.onclick=()=>{n=c.dataset.rtype,a()}})}a()}async function Ra(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back();const a=await w("/api/banking"),i=a.accounts||[],d=a.transactions||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${i.length})</h2>
          ${i.map(o=>`
            <div class="list-row">
              <div><div class="fw-700">${r(o.account_name||o.bank_name)}</div><div class="text-xs muted">${r(o.account_type||"Bank")} ${o.ifsc?`· ${r(o.ifsc)}`:""}</div></div>
              <strong>${k(o.current_balance??o.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${d.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${d.slice(0,20).map(o=>`
            <div class="list-row">
              <div><div class="fw-700">${r(o.party_name||o.description||o.txn_type)}</div><div class="text-xs muted">${z(o.txn_date)} · ${r(o.txn_type)}</div></div>
              <strong style="color:${o.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${k(o.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back(),document.getElementById("bnkAddBtn").onclick=()=>{D({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async o=>{o.preventDefault(),await w("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(o.target).entries()))}),P(),B("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!i.length)return B("Add an account first");D({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${i.map(o=>`<option value="${o.id}">${r(o.account_name||o.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${j()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async o=>{o.preventDefault(),await w("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(o.target).entries()))}),P(),B("Transaction saved"),n()}}})}}n()}async function Oa(e,t){let n="coa";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>t.back();const[d,o,c,m]=await Promise.all([w("/api/chart-of-accounts").catch(()=>[]),w("/api/journal-entries").catch(()=>[]),w("/api/accounting-reports").catch(()=>[]),w("/api/reports/profit").catch(()=>[])]);i(Array.isArray(d)?d:d.rows||[],Array.isArray(o)?o:o.rows||[],Array.isArray(c)?c:[],Array.isArray(m)?m:[])}function i(d,o,c,m){const s=u=>d.filter($=>String($.account_type||$.type||"").toLowerCase()===u).reduce(($,x)=>$+Number(x.closing_balance??x.balance??0),0),b=s("asset"),l=s("liability")+s("equity"),p=s("income"),v=s("expense"),g=m.reduce((u,$)=>u+Number($.profit||0),0)||p-v;e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${n==="journal"?"+ Journal":n==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="coa"?"active":""}" data-at="coa">Chart of Accounts (${d.length})</button>
          <button type="button" class="filter-chip ${n==="journal"?"active":""}" data-at="journal">Journal (${o.length})</button>
          <button type="button" class="filter-chip ${n==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${n==="coa"?d.length?d.slice(0,60).map(u=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${r(u.account_name||u.name)}</div><div class="text-xs muted">${r(u.account_group||u.type||"")} · ${r(u.account_type||"")}</div></div><strong>${k(u.closing_balance??u.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?o.length?o.slice(0,50).map(u=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${r(u.entry_name||u.journal_no||u.narration||"Journal")}</div><div class="text-xs muted">${r(u.journal_no||"")} · ${z(u.entry_date)}${u.debit_account_name?` · ${r(u.debit_account_name)} → ${r(u.credit_account_name||"")}`:""}</div></div><strong>${k(u.amount||u.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${k(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${k(l)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${k(p)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${k(v)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${g>=0?"#16a34a":"#dc2626"}">${k(g)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${c.length})</h2>
            ${c.length?c.map(u=>`
              <div class="list-row">
                <div><div class="fw-700">${r(u.report_name)}</div><div class="text-xs muted">${r(u.reference_no)} · ${r(u.date_range)}</div></div>
                <span class="chip chip-paid">${r(u.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-at]").forEach(u=>{u.onclick=()=>{n=u.dataset.at,i(d,o,c,m)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?D({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async u=>{u.preventDefault(),await w("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),P(),B("Account added"),a()}}}):n==="journal"?D({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${d.map(u=>`<option value="${u.id}">${r(u.account_name||u.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${d.map(u=>`<option value="${u.id}">${r(u.account_name||u.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${j()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async u=>{u.preventDefault(),await w("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),P(),B("Journal posted"),a()}}}):(await w("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${j()})`,date_range:`${j()} to ${j()}`,data:{assets:b,liabilities:l,income:p,expense:v,profitNet:g}})}),B("Accounting snapshot saved"),a())}}a()}async function La(e,t){var i;const n=((i=t.boot)==null?void 0:i.business)||{},a=await w("/api/digital-signature/profile").catch(()=>({}));e.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="dsBackBtn">←</button><h1>Digital Signature</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Authorised Signatory Profile</h2>
        <form id="dsForm">
          <div class="field"><label>Authorised Signatory Name</label><input class="input" name="signer_name" value="${r(a.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${r(a.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${a.id_type==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${a.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${a.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Certificate / Reference ID (Masked)</label><input class="input" name="masked_id" value="${r(a.masked_id||"")}" placeholder="e.g. XXXX-1234"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Signatory Profile</button>
        </form>
        <p class="text-xs muted" style="margin:10px 0 0;line-height:1.5">Authorised signatory details appear automatically in PDF invoice footers when signature is enabled.</p>
      </section>
    </div>`,document.getElementById("dsBackBtn").onclick=()=>t.back(),document.getElementById("dsForm").onsubmit=async d=>{d.preventDefault(),await w("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),B("Signatory profile saved")}}async function za(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const i=(await w("/api/staff")).rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${i.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${i.length?i.map(o=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(o.name)}</div><div class="text-xs muted">${r(o.mobile)} ${o.email?`· ${r(o.email)}`:""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${r(o.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${o.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${o.id}">Remove</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No staff members added yet.</div>'}
      </div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const d=(o=null)=>{D({title:o?`Edit ${o.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${r((o==null?void 0:o.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${r((o==null?void 0:o.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${r((o==null?void 0:o.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(c=>`<option ${((o==null?void 0:o.role)||"Staff")===c?"selected":""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>${o?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(c.target).entries());m.password||delete m.password,o?await w(`/api/staff/${o.id}`,{method:"PUT",body:JSON.stringify(m)}):await w("/api/staff",{method:"POST",body:JSON.stringify(m)}),P(),B("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>d(null),e.querySelectorAll(".stf-edit-btn").forEach(o=>{o.onclick=()=>{const c=i.find(m=>String(m.id)===o.dataset.id);c&&d(c)}}),e.querySelectorAll(".stf-del-btn").forEach(o=>{o.onclick=async()=>{await w(`/api/staff/${o.dataset.id}`,{method:"DELETE"}),B("Staff removed"),n()}})}n()}async function Ma(e,t){let n="records";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>t.back();const[d,o,c]=await Promise.all([w("/api/gst-filing/session").catch(()=>null),w("/api/gst-filing/records").catch(()=>[]),w("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);i(d,Array.isArray(o)?o:[],c)}function i(d,o,c){var s,b,l,p,v,g;const m=c.rows||[];e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${d!=null&&d.gstin?`GSTIN ${r(d.gstin)} · User: ${r(d.username)}`:"Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${d!=null&&d.connected?"Connected ✓":"Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${o.length})</button>
          <button type="button" class="filter-chip ${n==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${m.length})</button>
        </div>
        ${n==="records"?o.length?o.map(u=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(u.supplier_name||u.supplier_gstin)}</div><div class="text-xs muted">${r(u.return_type)} · ${r(u.invoice_number)} · ${z(u.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${k(u.taxable_amount??u.taxable_value??0)}</strong><div class="text-xs muted">Tax ${k(u.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${u.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((s=c.summary)==null?void 0:s.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=c.summary)==null?void 0:b.mismatch)??((l=c.summary)==null?void 0:l.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((p=c.summary)==null?void 0:p.missing)??(((v=c.summary)==null?void 0:v.missing_in_books)??0)+(((g=c.summary)==null?void 0:g.missing_in_portal)??0)}</strong></div>
          </section>
          ${m.slice(0,40).map(u=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(u.supplier_name||u.supplier_gstin||"-")}</div><div class="text-xs muted">${r(u.invoice_number)} · Portal ${k(u.portal_tax||0)} vs Books ${k(u.books_tax||0)}</div></div>
                <span class="${bt(u.status==="Matched"?"Paid":"Cancelled")}">${r(u.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-gt]").forEach(u=>{u.onclick=()=>{n=u.dataset.gt,i(d,o,c)}}),document.getElementById("gstConnBtn").onclick=()=>{var u,$;D({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((d==null?void 0:d.gstin)||(($=(u=t.boot)==null?void 0:u.business)==null?void 0:$.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${r((d==null?void 0:d.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async x=>{x.preventDefault(),await w("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(x.target).entries()),connected:!0})}),P(),B("GST session saved"),a()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{D({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${j().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${j()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async u=>{u.preventDefault(),await w("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),P(),B("Record added"),a()}}})},e.querySelectorAll(".gst-del-rec").forEach(u=>{u.onclick=async()=>{await w(`/api/gst-filing/records/${u.dataset.id}`,{method:"DELETE"}),B("Removed"),a()}})}a()}async function ja(e,t){const n=await w("/api/tax-settings");e.innerHTML=`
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
    </div>`,document.getElementById("taxBackBtn").onclick=()=>t.back(),document.getElementById("mobTaxForm").onsubmit=async a=>{a.preventDefault();const i=a.target;await w("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:i.gstin.value.trim(),pan:i.pan.value.trim(),tax_inclusive_default:i.tax_inclusive_default.checked?1:0,invoice_autosync:i.invoice_autosync.checked?1:0,terms_conditions:i.terms_conditions.value})}),B("Tax settings synced"),await t.reloadBoot()}}async function Ua(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const a=await w("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${a.length})</h1></div>
        ${a.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${a.length?a.map(d=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(d.doc_type)} · ${r(d.doc_number)}</div><div class="text-xs muted">${r(d.party_name||"-")} · Deleted ${z(d.deleted_date)}</div></div>
              <strong>${k(d.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${d.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${d.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const i=document.getElementById("resAllBtn");i&&(i.onclick=async()=>{await w("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:a.map(d=>d.id)})}),B("All documents restored"),await t.reloadBoot(),n()}),e.querySelectorAll(".res-ok-btn").forEach(d=>{d.onclick=async()=>{await w(`/api/deleted-documents/${d.dataset.id}/restore`,{method:"POST",body:"{}"}),B("Document restored & synced"),await t.reloadBoot(),n()}}),e.querySelectorAll(".res-perm-btn").forEach(d=>{d.onclick=async()=>{await w(`/api/deleted-documents/${d.dataset.id}`,{method:"DELETE"}),B("Removed permanently"),n()}})}n()}const We=document.getElementById("app"),te={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},_t=new Map;let kt=null,Ce=0;function Ha(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const t=e[e.length-1],n=t.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():t.remove(),!0}const F={boot:null,activeTab:"home",screen:"home",params:{},history:[]},L={get boot(){return F.boot},getScreenState(e,t={}){return _t.has(e)||_t.set(e,{...t}),_t.get(e)},setScreenState(e,t={}){const n=_t.get(e)||{};_t.set(e,{...n,...t})},navigate(e,t={}){if(!(F.screen===e&&JSON.stringify(F.params||{})===JSON.stringify(t||{}))){const a=window.scrollY||document.documentElement.scrollTop||0;F.history.push({tab:F.activeTab,screen:F.screen,params:F.params,scrollY:a}),F.history.length>50&&F.history.shift()}["home","pay","settings"].includes(e)&&(F.activeTab=e),F.screen=e,F.params=t,te[F.activeTab]={screen:e,params:t},kt=0,dt()},switchTab(e){if(e==="contact"){me(L);return}const t=te[e]||{screen:e,params:{}};if(e!==F.activeTab||t.screen!==F.screen){const n=window.scrollY||document.documentElement.scrollTop||0;F.history.push({tab:F.activeTab,screen:F.screen,params:F.params,scrollY:n}),F.history.length>50&&F.history.shift()}F.activeTab=e,F.screen=t.screen,F.params=t.params,kt=0,dt()},back(e={}){if(K){yt();return}if(document.getElementById("nbSheetBackdrop")){P();return}if(Ha())return;const t=F.history.pop();if(t){F.activeTab=t.tab,F.screen=t.screen,F.params=t.params||{},te[t.tab]={screen:t.screen,params:t.params||{}},kt=Number(t.scrollY||0),dt();return}if(F.screen!=="home"){F.activeTab="home",F.screen="home",F.params={},kt=0,dt();return}if(e.fromHardwareBack){const n=Date.now();n-Ce<2e3?ee.exitApp():(Ce=n,B("Press back again to exit"))}},rerender(){dt()},async reloadBoot(){F.boot=await w("/api/bootstrap")},openDrawer(){Ga()},async logout(){await w("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),M.token="",await Y.clearToken(),F.boot=null,F.history=[],_t.clear(),zt()}};function zt(){yt(),P(),Rn(We,{onLoginSuccess:async()=>{await L.reloadBoot(),F.activeTab="home",F.screen="home",F.history=[],dt()}})}let K=null;function yt(){K&&(K.remove(),K=null)}function Ga(){var n,a;yt();const e=((n=F.boot)==null?void 0:n.business)||{},t=((a=F.boot)==null?void 0:a.current_user)||{};K=document.createElement("div"),K.className="drawer-backdrop",K.innerHTML=`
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
    </aside>`,K.onclick=i=>{i.target===K&&yt()},document.body.appendChild(K),K.querySelectorAll("[data-dn]").forEach(i=>{i.onclick=()=>{yt(),L.navigate(i.dataset.dn)}}),K.querySelector("#drawerSwitchBiz").onclick=()=>{yt(),Gt(L)},K.querySelector("#drawerSupport").onclick=()=>{yt(),me(L)},K.querySelector("#drawerLogout").onclick=()=>{yt(),L.logout()}}function Lt(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const Ae={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function dt(){const e=F.screen==="invoice-create"||F.screen==="quotation-create"||F.screen==="receipt-create"||F.screen==="einvoice-setup"||F.screen==="eway-setup"||F.screen==="autosync-sync"||F.screen==="autosync-integration";We.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${M.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${F.activeTab==="home"?"active":""}" data-tab="home">${Lt(H.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${F.activeTab==="pay"?"active":""}" data-tab="pay">${Lt(H.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${F.activeTab==="settings"?"active":""}" data-tab="settings">${Lt(H.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Lt(H.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const t=document.getElementById("retryNetBtn");t&&(t.onclick=()=>L.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(o=>{o.onclick=()=>L.switchTab(o.dataset.tab)});const n=document.getElementById("screenContent"),a=F.screen,i=()=>a==="home"?ke(n,L):a==="all-modules"?jn(n,L):a==="dashboard"?Un(n,L):a==="pay"?Hn(n,L):a==="settings"?Wn(n,L):a==="help-center"?ia(n,L):a==="invoice-create"?va(n,L,F.params):a==="invoices"?Ie(n,L,"all"):a==="retail"?Ie(n,L,"retail"):a==="quotations"?la(n,L):a==="quotation-create"?xa(n,L,F.params):a==="einvoice-setup"?On(n,L):a==="eway-setup"?Ln(n,L):a==="autosync-sync"?zn(n,L):a==="autosync-integration"?Mn(n,L):a==="payment-receipts"?Ee(n,L,"customer","Payment Receipts"):a==="receipt-create"?_a(n,L):a==="payments-made"?Ee(n,L,"supplier","Payments Made"):a==="sales-orders"?ua(n,L):a==="purchases"?Sa(n,L):a==="purchase-orders"?Pa(n,L):a==="vendor-refund-vouchers"?Ca(n,L):a==="expenses"?Aa(n,L):a==="inventory"?Ta(n,L):a==="ledgers"?Da(n,L):a==="masters"?qa(n,L):a==="reports"?Fa(n,L):a==="banking"?Ra(n,L):a==="accounting"?Oa(n,L):a==="digital-signature"?La(n,L):a==="staff"?za(n,L):a==="gst-filing"?Ma(n,L):a==="tax-settings"?ja(n,L):a==="restore-deleted"?Ua(n,L):Ae[a]?pa(n,L,Ae[a]):ke(n,L),d=kt;kt=null,Promise.resolve(i()).then(()=>{d!==null&&(window.scrollTo(0,d),setTimeout(()=>window.scrollTo(0,d),120))}).catch(o=>{if(B((o==null?void 0:o.message)||"Failed to load screen"),!n)return;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${r((o==null?void 0:o.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${r(M.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const c=document.getElementById("errBackBtn"),m=document.getElementById("errBack2Btn"),s=document.getElementById("errRetryBtn");c&&(c.onclick=()=>L.back()),m&&(m.onclick=()=>L.back()),s&&(s.onclick=()=>dt())})}async function Wa(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function Qa(){await Wa(),await rn(),/^http:\/\/192\.168\.1\.16:4173$/i.test(M.serverUrl||"")&&(M.serverUrl="https://nstbooks.flybirdmedia.online",await Y.setServerUrl(M.serverUrl)),M.onUnauthorized=()=>{B("Session expired — sign in again"),zt()},M.onNetworkChange=()=>{F.boot&&dt()};try{await we.setStyle({style:ne.Light}),await we.setBackgroundColor({color:"#F5C518"})}catch{}try{ee.addListener("appStateChange",async({isActive:e})=>{if(e&&M.token&&F.boot)try{F.boot=await w("/api/bootstrap",{timeoutMs:8e3}),dt()}catch{}}),ee.addListener("backButton",()=>{L.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{he.hide().catch(()=>{})},350),M.token)try{F.boot=await w("/api/bootstrap",{timeoutMs:8e3}),dt()}catch(e){B((e==null?void 0:e.message)||"Please sign in"),zt()}else zt();try{await he.hide()}catch{}}Qa();export{Be as E,de as W,mt as _,sn as b};
