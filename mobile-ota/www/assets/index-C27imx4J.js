(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const d of a)if(d.type==="childList")for(const r of d.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const d={};return a.integrity&&(d.integrity=a.integrity),a.referrerPolicy&&(d.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?d.credentials="include":a.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(a){if(a.ep)return;a.ep=!0;const d=n(a);fetch(a.href,d)}})();const Ye="modulepreload",Ze=function(e,t){return new URL(e,t).href},ge={},ut=function(t,n,s){let a=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),m=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));a=Promise.allSettled(n.map(i=>{if(i=Ze(i,s),i in ge)return;ge[i]=!0;const b=i.endsWith(".css"),o=b?'[rel="stylesheet"]':"";if(!!s)for(let w=r.length-1;w>=0;w--){const u=r[w];if(u.href===i&&(!b||u.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${i}"]${o}`))return;const v=document.createElement("link");if(v.rel=b?"stylesheet":Ye,b||(v.as="script"),v.crossOrigin="",v.href=i,m&&v.setAttribute("nonce",m),document.head.appendChild(v),b)return new Promise((w,u)=>{v.addEventListener("load",w),v.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${i}`)))})}))}function d(r){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=r,window.dispatchEvent(c),!c.defaultPrevented)throw r}return a.then(r=>{for(const c of r||[])c.status==="rejected"&&d(c.reason);return t().catch(d)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Ke=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},s=(d,r)=>{n.platforms.set(d,r)},a=d=>{n.platforms.has(d)&&(n.currentPlatform=n.platforms.get(d))};return n.addPlatform=s,n.setPlatform=a,n},Xe=e=>e.CapacitorPlatforms=Ke(e),Fe=Xe(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Fe.addPlatform;Fe.setPlatform;var Et;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Et||(Et={}));class It extends Error{constructor(t,n,s){super(t),this.message=t,this.code=n,this.data=s}}const tn=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},en=e=>{var t,n,s,a,d;const r=e.CapacitorCustomPlatform||null,c=e.Capacitor||{},m=c.Plugins=c.Plugins||{},i=e.CapacitorPlatforms,b=()=>r!==null?r.name:tn(e),o=((t=i==null?void 0:i.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||b,p=()=>o()!=="web",v=((n=i==null?void 0:i.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||p,w=_=>{const E=y.get(_);return!!(E!=null&&E.platforms.has(o())||g(_))},u=((s=i==null?void 0:i.currentPlatform)===null||s===void 0?void 0:s.isPluginAvailable)||w,h=_=>{var E;return(E=c.PluginHeaders)===null||E===void 0?void 0:E.find(F=>F.name===_)},g=((a=i==null?void 0:i.currentPlatform)===null||a===void 0?void 0:a.getPluginHeader)||h,N=_=>e.console.error(_),x=(_,E,F)=>Promise.reject(`${F} does not have an implementation of "${E}".`),y=new Map,$=(_,E={})=>{const F=y.get(_);if(F)return console.warn(`Capacitor plugin "${_}" already registered. Cannot register plugins twice.`),F.proxy;const A=o(),M=g(_);let q;const C=async()=>(!q&&A in E?q=typeof E[A]=="function"?q=await E[A]():q=E[A]:r!==null&&!q&&"web"in E&&(q=typeof E.web=="function"?q=await E.web():q=E.web),q),I=(G,W)=>{var Y,K;if(M){const X=M==null?void 0:M.methods.find(J=>W===J.name);if(X)return X.rtype==="promise"?J=>c.nativePromise(_,W.toString(),J):(J,dt)=>c.nativeCallback(_,W.toString(),J,dt);if(G)return(Y=G[W])===null||Y===void 0?void 0:Y.bind(G)}else{if(G)return(K=G[W])===null||K===void 0?void 0:K.bind(G);throw new It(`"${_}" plugin is not implemented on ${A}`,Et.Unimplemented)}},H=G=>{let W;const Y=(...K)=>{const X=C().then(J=>{const dt=I(J,G);if(dt){const ft=dt(...K);return W=ft==null?void 0:ft.remove,ft}else throw new It(`"${_}.${G}()" is not implemented on ${A}`,Et.Unimplemented)});return G==="addListener"&&(X.remove=async()=>W()),X};return Y.toString=()=>`${G.toString()}() { [capacitor code] }`,Object.defineProperty(Y,"name",{value:G,writable:!1,configurable:!1}),Y},j=H("addListener"),nt=H("removeListener"),Bt=(G,W)=>{const Y=j({eventName:G},W),K=async()=>{const J=await Y;nt({eventName:G,callbackId:J},W)},X=new Promise(J=>Y.then(()=>J({remove:K})));return X.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await K()},X},rt=new Proxy({},{get(G,W){switch(W){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return M?Bt:j;case"removeListener":return nt;default:return H(W)}}});return m[_]=rt,y.set(_,{name:_,proxy:rt,platforms:new Set([...Object.keys(E),...M?[A]:[]])}),rt},f=((d=i==null?void 0:i.currentPlatform)===null||d===void 0?void 0:d.registerPlugin)||$;return c.convertFileSrc||(c.convertFileSrc=_=>_),c.getPlatform=o,c.handleError=N,c.isNativePlatform=v,c.isPluginAvailable=u,c.pluginMethodNoop=x,c.registerPlugin=f,c.Exception=It,c.DEBUG=!!c.DEBUG,c.isLoggingEnabled=!!c.isLoggingEnabled,c.platform=c.getPlatform(),c.isNative=c.isNativePlatform(),c},nn=e=>e.Capacitor=en(e),Ut=nn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),ot=Ut.registerPlugin;Ut.Plugins;class ce{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let s=!1;this.listeners[t]||(this.listeners[t]=[],s=!0),this.listeners[t].push(n);const d=this.windowListeners[t];d&&!d.registered&&this.addWindowListener(d),s&&this.sendRetainedArgumentsForEvent(t);const r=async()=>this.removeListener(t,n);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,s){const a=this.listeners[t];if(!a){if(s){let d=this.retainedEventArguments[t];d||(d=[]),d.push(n),this.retainedEventArguments[t]=d}return}a.forEach(d=>d(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:s=>{this.notifyListeners(n,s)}}}unimplemented(t="not implemented"){return new Ut.Exception(t,Et.Unimplemented)}unavailable(t="not available"){return new Ut.Exception(t,Et.Unavailable)}async removeListener(t,n){const s=this.listeners[t];if(!s)return;const a=s.indexOf(n);this.listeners[t].splice(a,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(s=>{this.notifyListeners(t,s)}))}}const he=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),xe=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class an extends ce{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(s=>{if(s.length<=0)return;let[a,d]=s.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=xe(a).trim(),d=xe(d).trim(),n[a]=d}),n}async setCookie(t){try{const n=he(t.key),s=he(t.value),a=`; expires=${(t.expires||"").replace("expires=","")}`,d=(t.path||"/").replace("path=",""),r=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${s||""}${a}; path=${d}; ${r};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}ot("CapacitorCookies",{web:()=>new an});const sn=async e=>new Promise((t,n)=>{const s=new FileReader;s.onload=()=>{const a=s.result;t(a.indexOf(",")>=0?a.split(",")[1]:a)},s.onerror=a=>n(a),s.readAsDataURL(e)}),on=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(a=>a.toLocaleLowerCase()).reduce((a,d,r)=>(a[d]=e[t[r]],a),{})},ln=(e,t=!0)=>e?Object.entries(e).reduce((s,a)=>{const[d,r]=a;let c,m;return Array.isArray(r)?(m="",r.forEach(i=>{c=t?encodeURIComponent(i):i,m+=`${d}=${c}&`}),m.slice(0,-1)):(c=t?encodeURIComponent(r):r,m=`${d}=${c}`),`${s}&${m}`},"").substr(1):null,rn=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),a=on(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(a.includes("application/x-www-form-urlencoded")){const d=new URLSearchParams;for(const[r,c]of Object.entries(e.data||{}))d.set(r,c);n.body=d.toString()}else if(a.includes("multipart/form-data")||e.data instanceof FormData){const d=new FormData;if(e.data instanceof FormData)e.data.forEach((c,m)=>{d.append(m,c)});else for(const c of Object.keys(e.data))d.append(c,e.data[c]);n.body=d;const r=new Headers(n.headers);r.delete("content-type"),n.headers=r}else(a.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class dn extends ce{async request(t){const n=rn(t,t.webFetchExtra),s=ln(t.params,t.shouldEncodeUrlParams),a=s?`${t.url}?${s}`:t.url,d=await fetch(a,n),r=d.headers.get("content-type")||"";let{responseType:c="text"}=d.ok?t:{};r.includes("application/json")&&(c="json");let m,i;switch(c){case"arraybuffer":case"blob":i=await d.blob(),m=await sn(i);break;case"json":m=await d.json();break;case"document":case"text":default:m=await d.text()}const b={};return d.headers.forEach((o,p)=>{b[p]=o}),{data:m,headers:b,status:d.status,url:d.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}ot("CapacitorHttp",{web:()=>new dn});const ne=ot("App",{web:()=>ut(()=>import("./web-oziiOYV5.js"),[],import.meta.url).then(e=>new e.AppWeb)}),we=ot("SplashScreen",{web:()=>ut(()=>import("./web-BLDHjuD2.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var ae;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ae||(ae={}));var _e;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(_e||(_e={}));const $e=ot("StatusBar"),Be=ot("Network",{web:()=>ut(()=>import("./web-DKiNjfa-.js"),[],import.meta.url).then(e=>new e.NetworkWeb)}),pe=ot("Preferences",{web:()=>ut(()=>import("./web-BETfO2qt.js"),[],import.meta.url).then(e=>new e.PreferencesWeb)});async function Ot(e,t){const n=t==null?"":String(t);try{await pe.set({key:e,value:n})}catch{localStorage.setItem(e,n)}}async function Lt(e,t=""){try{const{value:n}=await pe.get({key:e});return n??t}catch{return localStorage.getItem(e)??t}}async function cn(e){try{await pe.remove({key:e})}catch{localStorage.removeItem(e)}}function ue(){var e,t;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((t=(e=window.Capacitor)==null?void 0:e.isNativePlatform)!=null&&t.call(e))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const Z={getServerUrl:()=>Lt("nb_server_url",ue()),setServerUrl:e=>Ot("nb_server_url",String(e||"").trim().replace(/\/+$/,"")),getToken:()=>Lt("nb_auth_token",""),setToken:e=>Ot("nb_auth_token",e),clearToken:()=>cn("nb_auth_token"),getBusinessId:()=>Lt("nb_business_id",""),setBusinessId:e=>Ot("nb_business_id",e?String(e):""),getLastIdentifier:()=>Lt("nb_last_identifier",""),setLastIdentifier:e=>Ot("nb_last_identifier",e||"")},z={serverUrl:ue(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function pn(){z.serverUrl=await Z.getServerUrl(),z.token=await Z.getToken(),z.businessId=await Z.getBusinessId();try{const e=await Be.getStatus();z.online=!!e.connected,Be.addListener("networkStatusChange",t=>{z.online=!!t.connected,z.onNetworkChange&&z.onNetworkChange(z.online)})}catch{z.online=typeof navigator<"u"?navigator.onLine:!0}}function Ht(e){return e?/^https?:\/\/|^data:/i.test(e)?e:`${z.serverUrl}${e.startsWith("/")?"":"/"}${e}`:""}async function B(e,t={}){const n=z.serverUrl||ue(),s={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...t.headers||{}};z.token&&(s.Authorization=`Bearer ${z.token}`),z.businessId&&(s["X-Business-Id"]=String(z.businessId));const a=Number(t.timeoutMs||15e3),d=new AbortController,r=setTimeout(()=>d.abort(),a);let c;try{c=await fetch(`${n}${e}`,{cache:"no-store",...t,headers:s,signal:d.signal})}catch(i){throw(i==null?void 0:i.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(r)}const m=await c.json().catch(()=>({}));if(c.status===401&&!t.skipAuthRedirect)throw z.token="",await Z.clearToken(),z.onUnauthorized&&z.onUnauthorized(),new Error(m.error||"Session expired. Please sign in again.");if(!c.ok)throw new Error(m.error||`Request failed (${c.status})`);return m}async function un(e){const t=String(e||"").trim().replace(/\/+$/,""),n=new AbortController,s=setTimeout(()=>n.abort(),1e4);try{const a=await fetch(`${t}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}catch(a){throw(a==null?void 0:a.name)==="AbortError"?new Error("Connection timed out (10s)"):a}finally{clearTimeout(s)}}const mn=ot("Browser",{web:()=>ut(()=>import("./web-0IfdoXhr.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),bn=ot("Share",{web:()=>ut(()=>import("./web-DdVHjo-8.js"),[],import.meta.url).then(e=>new e.ShareWeb)});var se;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE"})(se||(se={}));var ke;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(ke||(ke={}));const vn=ot("Filesystem",{web:()=>ut(()=>import("./web-C_A5yZ4p.js"),[],import.meta.url).then(e=>new e.FilesystemWeb)});var gt;(function(e){e.Prompt="PROMPT",e.Camera="CAMERA",e.Photos="PHOTOS"})(gt||(gt={}));var At;(function(e){e.Rear="REAR",e.Front="FRONT"})(At||(At={}));var ie;(function(e){e.Uri="uri",e.Base64="base64",e.DataUrl="dataUrl"})(ie||(ie={}));class Re extends ce{async getPhoto(t){return new Promise(async(n,s)=>{if(t.webUseInput||t.source===gt.Photos)this.fileInputExperience(t,n,s);else if(t.source===gt.Prompt){let a=document.querySelector("pwa-action-sheet");a||(a=document.createElement("pwa-action-sheet"),document.body.appendChild(a)),a.header=t.promptLabelHeader||"Photo",a.cancelable=!1,a.options=[{title:t.promptLabelPhoto||"From Photos"},{title:t.promptLabelPicture||"Take Picture"}],a.addEventListener("onSelection",async d=>{d.detail===0?this.fileInputExperience(t,n,s):this.cameraExperience(t,n,s)})}else this.cameraExperience(t,n,s)})}async pickImages(t){return new Promise(async(n,s)=>{this.multipleFileInputExperience(n,s)})}async cameraExperience(t,n,s){if(customElements.get("pwa-camera-modal")){const a=document.createElement("pwa-camera-modal");a.facingMode=t.direction===At.Front?"user":"environment",document.body.appendChild(a);try{await a.componentOnReady(),a.addEventListener("onPhoto",async d=>{const r=d.detail;r===null?s(new It("User cancelled photos app")):r instanceof Error?s(r):n(await this._getCameraPhoto(r,t)),a.dismiss(),document.body.removeChild(a)}),a.present()}catch{this.fileInputExperience(t,n,s)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(t,n,s)}fileInputExperience(t,n,s){let a=document.querySelector("#_capacitor-camera-input");const d=()=>{var r;(r=a.parentNode)===null||r===void 0||r.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input",a.type="file",a.hidden=!0,document.body.appendChild(a),a.addEventListener("change",r=>{const c=a.files[0];let m="jpeg";if(c.type==="image/png"?m="png":c.type==="image/gif"&&(m="gif"),t.resultType==="dataUrl"||t.resultType==="base64"){const i=new FileReader;i.addEventListener("load",()=>{if(t.resultType==="dataUrl")n({dataUrl:i.result,format:m});else if(t.resultType==="base64"){const b=i.result.split(",")[1];n({base64String:b,format:m})}d()}),i.readAsDataURL(c)}else n({webPath:URL.createObjectURL(c),format:m}),d()}),a.addEventListener("cancel",r=>{s(new It("User cancelled photos app")),d()})),a.accept="image/*",a.capture=!0,t.source===gt.Photos||t.source===gt.Prompt?a.removeAttribute("capture"):t.direction===At.Front?a.capture="user":t.direction===At.Rear&&(a.capture="environment"),a.click()}multipleFileInputExperience(t,n){let s=document.querySelector("#_capacitor-camera-input-multiple");const a=()=>{var d;(d=s.parentNode)===null||d===void 0||d.removeChild(s)};s||(s=document.createElement("input"),s.id="_capacitor-camera-input-multiple",s.type="file",s.hidden=!0,s.multiple=!0,document.body.appendChild(s),s.addEventListener("change",d=>{const r=[];for(let c=0;c<s.files.length;c++){const m=s.files[c];let i="jpeg";m.type==="image/png"?i="png":m.type==="image/gif"&&(i="gif"),r.push({webPath:URL.createObjectURL(m),format:i})}t({photos:r}),a()}),s.addEventListener("cancel",d=>{n(new It("User cancelled photos app")),a()})),s.accept="image/*",s.click()}_getCameraPhoto(t,n){return new Promise((s,a)=>{const d=new FileReader,r=t.type.split("/")[1];n.resultType==="uri"?s({webPath:URL.createObjectURL(t),format:r,saved:!1}):(d.readAsDataURL(t),d.onloadend=()=>{const c=d.result;n.resultType==="dataUrl"?s({dataUrl:c,format:r,saved:!1}):s({base64String:c.split(",")[1],format:r,saved:!1})},d.onerror=c=>{a(c)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new Re;const yn=ot("Camera",{web:()=>new Re}),l=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),U=()=>new Date().toISOString().slice(0,10);function xt(e,t){const n=new Date(e||U());return n.setDate(n.getDate()+Number(t||0)),n.toISOString().slice(0,10)}function S(e,t="₹"){const n=Number(e||0),s=n<0?"-":"",a=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${s}${t}${a}`}function yt(e,t="₹"){const n=Number(e||0);return n===0?`${t}0`:S(n,t)}function L(e){if(!e)return"-";const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}-${t[2]}-${t[1]}`:String(e)}function mt(e){const t=String(e||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(t)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(t)?"chip chip-cancelled":["draft"].includes(t)?"chip chip-draft":"chip chip-unpaid"}let Se;function k(e){const t=document.getElementById("nbToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(Se),Se=setTimeout(()=>t.classList.remove("show"),2600))}function Q(e=3){return Array.from({length:e}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function D({title:e="",html:t="",center:n=!1,onOpen:s=null}){P();const a=document.createElement("div");a.id="nbSheetBackdrop",a.className=`sheet-backdrop ${n?"center":""}`,a.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${e?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${l(e)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${t}</div>
    </div>`,a.addEventListener("click",r=>{r.target===a&&P()}),document.body.appendChild(a);const d=document.getElementById("nbSheetCloseBtn");return d&&(d.onclick=P),s&&s(a),a}function P(){const e=document.getElementById("nbSheetBackdrop");e&&e.remove()}function Pt({title:e,message:t,confirmLabel:n="Confirm",danger:s=!1}){return new Promise(a=>{D({title:e,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${l(t)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${s?"btn-danger":"btn-dark"}" id="nbConfirmOk">${l(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{P(),a(!1)},document.getElementById("nbConfirmOk").onclick=()=>{P(),a(!0)}}})})}async function it(e){var t;if(e)try{if(/^(tel:|mailto:|upi:)/i.test(e)){if((t=window.NestBooksNative)!=null&&t.openExternal){window.NestBooksNative.openExternal(e);return}window.location.href=e;return}await mn.open({url:e})}catch{window.open(e,"_blank")}}function bt(e,t="Nest Books Document"){var s;if((s=window.NestBooksNative)!=null&&s.printHtml){window.NestBooksNative.printHtml(e,t);return}const n=window.open("","_blank");n?(n.document.write(e),n.document.close(),setTimeout(()=>n.print(),300)):k("Print preview opened")}function _t(e="invoice",t="",n=""){return`${([e,t,n].map(d=>String(d||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function $t(e="",t=""){const n=String(e||t||"Customer").trim(),s=String(t||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${s} - GST Invoice Manager.`}async function fn(e){var d;const[{jsPDF:t},n]=await Promise.all([ut(()=>import("./jspdf.es.min-BBAr9JHk.js").then(r=>r.j),[],import.meta.url),ut(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),s=n.default||n,a=document.createElement("iframe");a.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(a);try{await new Promise($=>{let f=!1;const _=()=>{f||(f=!0,$())};a.onload=_;const E=a.contentDocument;E&&(E.open(),E.write(e),E.close()),setTimeout(_,180)});const r=a.contentDocument,c=Array.from((r==null?void 0:r.images)||[]);c.length&&await Promise.race([Promise.all(c.map($=>$.complete?Promise.resolve():new Promise(f=>{$.onload=f,$.onerror=f}))),new Promise($=>setTimeout($,1500))]),await new Promise($=>setTimeout($,60));const m=(r==null?void 0:r.querySelector(".sheet"))||(r==null?void 0:r.body),i=Math.max((m==null?void 0:m.scrollHeight)||1123,((d=r==null?void 0:r.body)==null?void 0:d.scrollHeight)||1123);a.style.height=`${i+40}px`;const b=await s(m,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:i+40}),o=new t({orientation:"portrait",unit:"pt",format:"a4"}),p=o.internal.pageSize.getWidth(),v=o.internal.pageSize.getHeight(),w=16,u=p-w*2,h=v-w*2,g=Math.floor(b.width*h/u);let N=0,x=0;for(;N<b.height;){const $=Math.min(g,b.height-N),f=document.createElement("canvas");f.width=b.width,f.height=$;const _=f.getContext("2d");_.fillStyle="#ffffff",_.fillRect(0,0,f.width,f.height),_.drawImage(b,0,N,b.width,$,0,0,b.width,$),x>0&&o.addPage();const E=$*u/b.width;o.addImage(f.toDataURL("image/jpeg",.94),"JPEG",w,w,u,E,void 0,"FAST"),N+=$,x+=1}const y=o.output("datauristring");return String(y||"").split(",")[1]||""}finally{a.remove()}}async function at({html:e,filename:t="invoice.pdf",title:n="Invoice PDF",text:s="",phone:a="",preferWhatsApp:d=!1}){var r;try{k("Generating PDF...");const c=t.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),m=await fn(e);if(!m)throw new Error("Empty PDF output");if((r=window.NestBooksNative)!=null&&r.sharePdfBase64){window.NestBooksNative.sharePdfBase64(m,c,s||"",a||"",!!d);return}try{const i=await vn.writeFile({path:c,data:m,directory:se.Cache});await bn.share({title:n,text:s,url:i.uri,dialogTitle:d?"Send PDF via WhatsApp":n});return}catch{const i=atob(m),b=new Uint8Array(i.length);for(let w=0;w<i.length;w+=1)b[w]=i.charCodeAt(w);const o=new Blob([b],{type:"application/pdf"}),p=URL.createObjectURL(o),v=document.createElement("a");v.href=p,v.download=c,document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>URL.revokeObjectURL(p),5e3),d?Gt(s||n,a):k(`Saved ${c}`)}}catch(c){k((c==null?void 0:c.message)||"Could not create PDF, sharing text instead"),d&&Gt(s||n,a)}}function Gt(e,t=""){const n=String(t||"").replace(/\D/g,""),s=n.length===10?`91${n}`:n,a=s?`https://wa.me/${s}?text=${encodeURIComponent(e)}`:`https://wa.me/?text=${encodeURIComponent(e)}`;it(a)}function Oe({to:e="",subject:t="",body:n=""}){const s=`mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`;it(s)}async function me(){try{const e=await yn.getPhoto({quality:75,allowEditing:!1,resultType:ie.DataUrl,source:gt.Prompt});return{dataBase64:e.dataUrl,filename:`photo_${Date.now()}.${e.format||"jpeg"}`}}catch{return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var a;const n=(a=t.files)==null?void 0:a[0];if(!n)return e(null);const s=new FileReader;s.onload=()=>e({dataBase64:s.result,filename:n.name}),s.readAsDataURL(n)},t.click()})}}function Nt(e,t){if(!t||t==="all")return!0;if(!e)return!1;const n=String(e).slice(0,10),s=U();return t==="today"?n===s:t==="month"?n.slice(0,7)===s.slice(0,7):t==="30d"?n>=xt(s,-30):!0}function ht({title:e="Select",items:t=[],labelFn:n=r=>r.name||"",subFn:s=()=>"",placeholder:a="Type to search...",onSelect:d}){const r=document.getElementById("nbPickerBackdrop");r&&r.remove();const c=document.createElement("div");c.id="nbPickerBackdrop",c.className="sheet-backdrop",c.style.zIndex="10002",c.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${l(e)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${l(a)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(c);const m=()=>c.remove();c.addEventListener("click",p=>{p.target===c&&m()}),document.getElementById("nbPickerCloseBtn").onclick=m;const i=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function o(p=""){const v=p.trim().toLowerCase(),w=t.filter(u=>v?`${n(u)} ${s(u)}`.toLowerCase().includes(v):!0).slice(0,60);i.innerHTML=w.length?w.map((u,h)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${h}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${l(n(u))}</div>
          ${s(u)?`<div class="text-xs muted">${l(s(u))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',i.querySelectorAll(".nb-pick-item").forEach(u=>{u.onclick=()=>{const h=w[Number(u.dataset.idx)];m(),h&&d&&d(h)}})}b.oninput=p=>o(p.target.value),o(""),setTimeout(()=>b.focus(),50)}const gn=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,hn=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,xn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,wn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,_n=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,$n=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,Bn=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,kn=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Sn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,In=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,En=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,Pn=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,Nn=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,Cn=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,An=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Tn=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Dn=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,qn=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Fn=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Rn=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,On=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,T={invoices:gn,retail:hn,quotation:xn,einvoice:wn,eway:_n,autosync:$n,proforma:Bn,receipts:kn,debitnote:Sn,creditnote:In,challan:En,purchases:Pn,paymentsMade:Nn,digitalSign:Cn,inventory:An,ledgers:Tn,reports:Dn,expenses:qn,jobWork:Fn,payShop:Rn,payTax:On};function Wt(e,t){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${e}" alt="${t}"></div>`}function Kt(e,t){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${e}" alt="${t}"></div>`}function ct(e,t="#EFF6FF",n="#2563EB",s=""){return`<div class="tile-icon ${s}" style="background:${t};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>
  </div>`}const V={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',chart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',trashRestore:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'},oe="1.0.9",st={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Ln=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Ct=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],Zt=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],qt=[0,5,12,18,28];function zn(e,{onLoginSuccess:t}){let n="login";async function s(){const a=await Z.getLastIdentifier();e.innerHTML=`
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
            Nest Books Android App v${oe} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",s()},document.getElementById("tabRegBtn").onclick=()=>{n="register",s()},document.getElementById("serverCfgBtn").onclick=()=>Le(s);const d=document.getElementById("loginForm");d&&(d.onsubmit=async c=>{var i;c.preventDefault();const m=document.getElementById("loginSubmitBtn");m.disabled=!0,m.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(d).entries()),o=await B("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});z.token=o.token,z.businessId=String(((i=o.user)==null?void 0:i.business_id)||""),await Z.setToken(o.token),await Z.setBusinessId(z.businessId),await Z.setLastIdentifier(b.identifier),k(`Welcome, ${o.user.name}`),await t()}catch(b){k(b.message)}finally{m.disabled=!1,m.textContent="Sign In to Nest Books"}});const r=document.getElementById("registerForm");r&&(r.onsubmit=async c=>{var i;c.preventDefault();const m=document.getElementById("regSubmitBtn");m.disabled=!0,m.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(r).entries()),o=await B("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});z.token=o.token,z.businessId=String(((i=o.user)==null?void 0:i.business_id)||""),await Z.setToken(o.token),await Z.setBusinessId(z.businessId),await Z.setLastIdentifier(b.email||b.mobile),k("Account created"),await t()}catch(b){k(b.message)}finally{m.disabled=!1,m.textContent="Create Nest Books Account"}})}s()}function Le(e=null){D({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${l(z.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Ln.map(t=>`<button type="button" class="filter-chip srv-preset" data-url="${l(t.url)}">${l(t.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const t=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(s=>{s.onclick=()=>{t.value=s.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const s=await un(t.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${l(s.version||"1.0.0")})</span>`}catch(s){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${l(s.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const s=t.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(s))return k("Enter a valid http:// or https:// URL");z.serverUrl=s,await Z.setServerUrl(s),P(),k("Server URL saved"),e&&e()}}})}function Ft(e,t="einvoice"){var s,a;const n=((a=(s=e.boot)==null?void 0:s.business)==null?void 0:a.id)||"1";return t==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function ze(e){try{return!!localStorage.getItem(Ft(e,"einvoice"))}catch{return!1}}function Me(e){try{return!!localStorage.getItem(Ft(e,"eway"))}catch{return!1}}function Tt(){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{P(),it(st.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{P(),it(st.whatsappUrl)}}})}function je(e,{title:t,targetScreen:n}){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{P(),e.navigate(n)}}})}function Ue(e){je(e,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function He(e){je(e,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function le(e,t,n,s){return`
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
    </form>`}function Ge(e,t,n,s,a){document.getElementById("portalBackBtn").onclick=()=>t.back(),document.getElementById("portalHelpBtn").onclick=()=>Tt(),e.querySelectorAll(".p-call-help").forEach(d=>{d.onclick=()=>Tt()}),e.querySelectorAll(".p-toggle-pass").forEach(d=>{d.onclick=()=>{const r=d.parentElement.querySelector(".p-pass");r&&(r.type=r.type==="password"?"text":"password")}}),e.querySelectorAll(".portal-login-form").forEach(d=>{d.onsubmit=r=>{r.preventDefault();const c=d.querySelector(".p-gstin").value.trim().toUpperCase(),m=d.querySelector(".p-user").value.trim(),i=d.querySelector(".p-pass").value;if(c.length<15)return k("Enter a valid 15-character GSTIN");if(!m||!i)return k("Enter Username and Password");localStorage.setItem(Ft(t,n),JSON.stringify({gstin:c,username:m,linkedAt:new Date().toISOString()})),k(a),t.navigate(s)}})}function Mn(e,t){var a;const n=((a=t.boot)==null?void 0:a.business)||{};let s={};try{s=JSON.parse(localStorage.getItem(Ft(t,"einvoice"))||"{}")}catch{s={}}e.innerHTML=`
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
        ${le("einv","E-Invoice System Login",s.gstin||n.gstin||"",s.username||"")}
      </div>
    </div>`,Ge(e,t,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function jn(e,t){var d;const n=((d=t.boot)==null?void 0:d.business)||{};let s={};try{s=JSON.parse(localStorage.getItem(Ft(t,"eway"))||"{}")}catch{s={}}const a=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];e.innerHTML=`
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
        ${le("ewb1","E-way Bill System Login",s.gstin||n.gstin||"",s.username||"")}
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
          ${a.map(([r,c,m,i])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${i?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${i}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${m};display:grid;place-items:center;font-size:28px">${r}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${c}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${le("ewb2","E-way Bill System Login",s.gstin||n.gstin||"",s.username||"")}
      </div>
    </div>`,Ge(e,t,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function We(e=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${e?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${l(e)}</div>`:""}
      </div>
    </div>`}function Un(e,t){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];e.innerHTML=`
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
          ${We()}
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>t.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Tt(),document.getElementById("bcSetupNowBtn").onclick=()=>t.navigate("autosync-integration")}function Hn(e,t){var c,m;const n=((c=t.boot)==null?void 0:c.business)||{},s=((m=t.boot)==null?void 0:m.current_user)||{},a=n.phone||s.mobile||s.email||"Business Account";e.innerHTML=`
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
          ${We("For Business")}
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>t.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Tt(),document.getElementById("bcTermsLink").onclick=i=>{i.preventDefault(),i.stopPropagation(),D({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>P()}})};const d=document.getElementById("bcAgreeChk"),r=document.getElementById("bcProceedBtn");d.onchange=()=>{r.disabled=!d.checked,r.style.opacity=d.checked?"1":"0.55"},r.onclick=async()=>{if(d.checked){r.disabled=!0,r.textContent="Connecting...";try{await B("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await t.reloadBoot(),k("Bharat Connect Autosync enabled"),t.navigate("tax-settings")}catch(i){k(i.message||"Could not enable Autosync"),r.disabled=!1,r.textContent="Proceed"}}}}async function Ie(e,t){var c,m,i,b,o;const n=((c=t.boot)==null?void 0:c.business)||{},s=!!(n.gstin||"").trim(),a=[{label:"e-Invoice",screen:"module-einvoice",img:T.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:T.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:T.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:T.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:T.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:T.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:T.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:T.challan}],d=[{label:"Purchases",screen:"purchases",img:T.purchases},{label:"Payments Made",screen:"payments-made",img:T.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:T.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:T.inventory},{label:"Ledgers",screen:"ledgers",img:T.ledgers},{label:"Reports",screen:"reports",img:T.reports},{label:"Expenses",screen:"expenses",img:T.expenses},{label:"Job Work",screen:"module-job-work",img:T.jobWork,badge:"New"}];let r=null;try{r=await B("/api/dashboard")}catch{r=null}e.innerHTML=`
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${V.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${Kt(T.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${Kt(T.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${Kt(T.quotation,"Quotation")}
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
              ${Wt(p.img,l(p.label))}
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
              ${Wt(p.img,l(p.label))}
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
          <div class="kpi-pill"><span>You Will Receive</span><strong>${r?yt(((m=r.kpis)==null?void 0:m.receivables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>You Will Pay</span><strong>${r?yt(((i=r.kpis)==null?void 0:i.payables)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${r?yt(((b=r.kpis)==null?void 0:b.cash_bank)??0):"—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${r?yt(((o=r.kpis)==null?void 0:o.gst_payable)??0):"—"}</strong></div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:15px">Workspace &amp; Compliance</h2>
        </div>
        <div class="action-grid-3">
          <button type="button" class="action-tile" data-nav="banking">${ct(V.bank,"#EFF6FF","#1D4ED8")}<span class="tile-label">Banking</span></button>
          <button type="button" class="action-tile" data-nav="accounting">${ct(V.chart,"#F5F3FF","#6D28D9")}<span class="tile-label">Accounting</span></button>
          <button type="button" class="action-tile" data-nav="masters">${ct(V.users,"#ECFEFF","#0E7490")}<span class="tile-label">Masters</span></button>
          <button type="button" class="action-tile" data-nav="staff">${ct(V.users,"#FEF3C7","#B45309")}<span class="tile-label">Manage Staff</span></button>
          <button type="button" class="action-tile" data-nav="gst-filing">${ct(V.shield,"#ECFDF5","#059669")}<span class="tile-label">GST Filing</span></button>
          <button type="button" class="action-tile" data-nav="restore-deleted">${ct(V.trashRestore,"#FEF2F2","#DC2626")}<span class="tile-label">Restore Deleted</span></button>
        </div>
      </section>
    </div>

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${V.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `,document.getElementById("openDrawerBtn").onclick=()=>t.openDrawer(),document.getElementById("openCompanySwitchBtn").onclick=()=>Vt(t),document.getElementById("topCreateInvBtn").onclick=()=>t.navigate("invoice-create"),document.getElementById("fabCreateInvBtn").onclick=()=>t.navigate("invoice-create"),e.querySelectorAll("[data-nav]").forEach(p=>{p.onclick=()=>{const v=p.dataset.nav;if(v==="module-einvoice"&&!ze(t)){Ue(t);return}if(v==="module-eway-bill"&&!Me(t)){He(t);return}t.navigate(v)}})}function Gn(e,t){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",T.invoices],["Retail Invoices","retail",T.retail],["Quotations","quotations",T.quotation],["Proforma Invoices","module-proforma",T.proforma],["Delivery Challans","module-delivery-challans",T.challan],["Payment Receipts","payment-receipts",T.receipts],["Credit Notes","module-credit-notes",T.creditnote],["Sales Debit Notes","module-sales-debit-note",T.debitnote],["Sales Orders","sales-orders",T.invoices],["e-Invoice","module-einvoice",T.einvoice],["e-Way Bills","module-eway-bill",T.eway],["Export Invoices","module-export-invoice",T.proforma],["Recurring Invoices","module-recurring-invoices",T.autosync],["Refund Vouchers","module-refund-vouchers",T.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",T.purchases],["Purchase Orders","purchase-orders",T.purchases],["Debit Notes","module-debit-notes",T.debitnote],["Payments Made","payments-made",T.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",T.paymentsMade],["Expenses","expenses",T.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",T.reports],["Inventory & Stock","inventory",T.inventory],["Party Ledgers","ledgers",T.ledgers],["Masters (Party & Item)","masters",T.retail],["Banking & Cash","banking",T.expenses],["Accounting","accounting",T.ledgers],["Financial Reports","reports",T.reports],["Job Work","module-job-work",T.jobWork],["Digital Signature","digital-signature",T.digitalSign],["Manage Staff","staff",T.paymentsMade],["GST Filing","gst-filing",T.einvoice],["Restore Deleted Docs","restore-deleted",T.autosync]]}];e.innerHTML=`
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
                ${Wt(r,l(a))}
                <span class="tile-label">${l(a)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>t.back(),e.querySelectorAll("[data-nav]").forEach(s=>{s.onclick=()=>{const a=s.dataset.nav;if(a==="module-einvoice"&&!ze(t)){Ue(t);return}if(a==="module-eway-bill"&&!Me(t)){He(t);return}t.navigate(a)}})}function Vt(e){var s,a,d;const t=((s=e.boot)==null?void 0:s.businesses)||[],n=(d=(a=e.boot)==null?void 0:a.business)==null?void 0:d.id;D({title:"Switch or Add Business",html:`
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
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(c=>{c.onclick=async()=>{const m=Number(c.dataset.id);await B("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:m})}).catch(()=>{}),z.businessId=String(m),await Z.setBusinessId(z.businessId),P(),k("Switched active business"),await e.reloadBoot(),e.rerender()}});const r=document.getElementById("addCompanyForm");r&&(r.onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(r).entries()),i=await B("/api/businesses",{method:"POST",body:JSON.stringify(m)});z.businessId=String(i.id),await Z.setBusinessId(z.businessId),P(),k("New business created"),await e.reloadBoot(),e.rerender()})}})}async function Wn(e,t){let n="fy",s="sales",a="2026-04-01",d=U();function r(b){n=b;const o=U();b==="month"?(a=`${o.slice(0,7)}-01`,d=o):b==="30d"?(a=xt(o,-30),d=o):(a="2026-04-01",d=o),c()}async function c(){e.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${Q(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>t.back();try{const b=await B(`/api/dashboard?from=${encodeURIComponent(a)}&to=${encodeURIComponent(d)}`),o=b.kpis||{},p=b.trend||[];i(b,o,p)}catch(b){k(b.message)}}function m(b,o){const p=b.map(N=>Number(N[o]||0)),v=Math.max(1,...p),w=320,u=130,h=Math.max(12,Math.floor((w-24)/Math.max(1,b.length))-6),g=b.map((N,x)=>{const y=14+x*((w-28)/Math.max(1,b.length)),$=Math.max(3,Number(N[o]||0)/v*86),f=98-$,_=o==="sales"?"#f5c518":o==="purchases"?"#2563eb":o==="collections"?"#16a34a":"#ea580c";return`<rect x="${y.toFixed(1)}" y="${f.toFixed(1)}" width="${h}" height="${$.toFixed(1)}" rx="4" fill="${_}" />
              <text x="${(y+h/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${l((N.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${w} ${u}" style="width:100%;height:140px;display:block">${g}</svg>`}function i(b,o,p){const v=b.outstanding_receivables||[],w=b.outstanding_payables||[],u=p.reduce((x,y)=>x+Number(y.sales||0),0),h=p.reduce((x,y)=>x+Number(y.purchases||0),0),g=p.reduce((x,y)=>x+Number(y.collections||0),0),N=p.reduce((x,y)=>x+Number(y.expenses||0),0);e.innerHTML=`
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
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${S(o.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${S(o.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${S(o.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${S(o.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${yt(o.sales??u)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${yt(o.purchases??h)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${yt(o.collections??g)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${yt(o.expenses??N)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(x=>`<button type="button" class="filter-chip ${s===x?"active":""}" data-trend="${x}">${x[0].toUpperCase()+x.slice(1)}</button>`).join("")}
          </div>
          ${p.length?m(p,s):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${v.length})</h2>
          ${v.length?v.slice(0,6).map(x=>`
            <div class="list-row">
              <div><div class="fw-700">${l(x.customer_name||x.number)}</div><div class="text-xs muted">${l(x.number)} · Due ${L(x.due_date)}</div></div>
              <strong style="color:#16a34a">${S(x.balance??x.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${w.length})</h2>
          ${w.length?w.slice(0,6).map(x=>`
            <div class="list-row">
              <div><div class="fw-700">${l(x.supplier_name||x.number)}</div><div class="text-xs muted">${l(x.number)} · ${L(x.purchase_date)}</div></div>
              <strong style="color:#dc2626">${S(x.balance??x.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>t.back(),document.getElementById("dashRefreshBtn").onclick=c,e.querySelectorAll("[data-range]").forEach(x=>{x.onclick=()=>r(x.dataset.range)}),e.querySelectorAll("[data-trend]").forEach(x=>{x.onclick=()=>{s=x.dataset.trend,i(b,o,p)}})}c()}async function Vn(e,t){let n="overview";async function s(){e.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${Q(4)}</div>`;try{const[d,r,c,m]=await Promise.all([B("/api/payments"),B("/api/invoices"),B("/api/purchases"),B("/api/dashboard")]);a(d,r,c,m)}catch(d){k(d.message)}}function a(d,r,c,m){var M,q,C;const i=((M=t.boot)==null?void 0:M.business)||{},b=d.filter(I=>I.party_type==="customer"),o=d.filter(I=>I.party_type==="supplier"),p=r.filter(I=>Number(I.grand_total)>Number(I.paid_amount||0)&&I.status!=="Cancelled"),v=c.filter(I=>Number(I.grand_total)>Number(I.paid_amount||0)),w=b.reduce((I,H)=>I+Number(H.amount||0),0),u=o.reduce((I,H)=>I+Number(H.amount||0),0),h=Number(((q=m==null?void 0:m.kpis)==null?void 0:q.gst_payable)??((C=m==null?void 0:m.cards)==null?void 0:C.gstToPay)??0),g=[["Credit Card Bill...","Business Card Bill",V.wallet],["Mobile Prepaid","Prepaid Plans",V.billPhonePre],["Mobile Postpaid","Monthly Postpaid",V.billPhonePost],["FASTag","Fleet Tolls",V.truck],["Electricity","Office Power Utility",V.bulb],["Insurance (Health /...","Business & Health Cover",V.shield],["DTH","TV Services",V.dish],["Broadband Postpaid","Internet / Leased Line",V.router]];e.innerHTML=`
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
                <div class="text-xs muted" style="margin-top:4px">Paid: ${S(u)}</div>
              </div>
              <img src="${T.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${S(h)}</div>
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
              ${g.map(([I,H,j])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${l(I)}" data-desc="${l(H)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${j}</svg>
                  </div>
                  <span class="tile-label">${l(I)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${S(w)} · Due: ${p.length} invoices</div>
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
                <div><div style="font-size:11px;font-weight:800;color:#111827">${l(i.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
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
            ${d.length?d.map(I=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${l(I.party_name||"-")} <span class="chip ${I.party_type==="customer"?"chip-paid":"chip-unpaid"}">${I.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${L(I.payment_date)} · ${l(I.payment_mode||I.mode||"Bank")} ${I.reference?`· Ref: ${l(I.reference)}`:""}</div>
                </div>
                <strong style="color:${I.party_type==="customer"?"#16a34a":"#dc2626"}">${S(I.amount)}</strong>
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
            ${p.length?p.map(I=>{const H=Number(I.grand_total)-Number(I.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(I.customer_name)}</div>
                    <div class="text-xs muted">${l(I.number)} · Total ${S(I.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${S(H)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${I.id}" data-cid="${I.customer_id}" data-due="${H}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${v.length})</h2>
            ${v.length?v.map(I=>{const H=Number(I.grand_total)-Number(I.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${l(I.supplier_name)}</div>
                    <div class="text-xs muted">${l(I.number)} · ${L(I.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${S(H)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${I.supplier_id}" data-due="${H}" data-id="${I.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>pt("customer",{},s,t);const N=document.getElementById("payProfileBtn");N&&(N.onclick=()=>t.switchTab("settings")),e.querySelectorAll("[data-tab]").forEach(I=>{I.onclick=()=>{n=I.dataset.tab,a(d,r,c,m)}});const x=document.getElementById("openPayHistoryTab");x&&(x.onclick=()=>{n="history",a(d,r,c,m)});const y=document.getElementById("actBizPayBtn");y&&(y.onclick=()=>pt("supplier",{},s,t));const $=document.getElementById("actCollectBtn");$&&($.onclick=()=>pt("customer",{},s,t));const f=document.getElementById("actPayLinkBtn");f&&(f.onclick=()=>Qn(i,p));const _=document.getElementById("actTaxBtn");_&&(_.onclick=()=>t.navigate("gst-filing"));const E=document.getElementById("promoCreateInvBtn");E&&(E.onclick=()=>t.navigate("invoice-create"));const F=(I,H)=>{D({title:`${I} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${l(I)} (${l(H)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},A=document.getElementById("bbpsFeeInfoBtn");A&&(A.onclick=()=>F("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),e.querySelectorAll(".bbps-tile").forEach(I=>{I.onclick=()=>F(I.dataset.service,I.dataset.desc)}),e.querySelectorAll(".rec-inv-btn").forEach(I=>{I.onclick=()=>pt("customer",{party_id:I.dataset.cid,document_id:I.dataset.id,amount:I.dataset.due},s,t)}),e.querySelectorAll(".pay-sup-btn").forEach(I=>{I.onclick=()=>pt("supplier",{party_id:I.dataset.sid,document_id:I.dataset.id,amount:I.dataset.due},s,t)})}s()}function pt(e,t={},n,s){var d,r;const a=e==="customer"?((d=s.boot)==null?void 0:d.customers)||[]:((r=s.boot)==null?void 0:r.suppliers)||[];D({title:e==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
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
      </form>`,onOpen:()=>{const c=document.getElementById("nbRecordPayForm");c.onsubmit=async m=>{m.preventDefault();const i=Object.fromEntries(new FormData(c).entries());i.party_type=e,t.document_id&&(i.document_id=Number(t.document_id)),await B("/api/payments",{method:"POST",body:JSON.stringify(i)}),P(),k("Payment saved & synced"),n&&n()}}})}function Qn(e,t){const n=(e.upi_id||"").trim();D({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${l(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${t.map(s=>`<option value="${Number(s.grand_total)-Number(s.paid_amount||0)}" data-no="${l(s.number)}">${l(s.number)} · ${l(s.customer_name)} (${S(Number(s.grand_total)-Number(s.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const s=document.getElementById("closeUpiMissing");if(s){s.onclick=P;return}const a=document.getElementById("upiInvSel"),d=document.getElementById("upiAmtInput");a.onchange=()=>{a.value&&(d.value=Number(a.value).toFixed(2))};const r=()=>{const c=Number(d.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(e.name||"Nest Books")}&am=${c}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!d.value)return k("Enter amount");const c=r();Gt(`Hello, please pay ₹${d.value} to ${e.name} via UPI ID ${n}.
UPI Link: ${c}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!d.value)return k("Enter amount");it(r())}}})}async function Jn(e,t){var r,c;const n=((r=t.boot)==null?void 0:r.business)||{},s=((c=t.boot)==null?void 0:c.current_user)||{},a=Ht(n.logo_url),d=[["Invoices","invoice",T.invoices,""],["Quotations","quotation",T.quotation,""],["Purchases","purchase",T.purchases,""],["E-Invoices","einvoice",T.einvoice,"Setup"],["eWay Bills","ewaybill",T.eway,"Setup"],["Debit Note","debit-note",T.debitnote,""],["Credit Note","credit-note",T.creditnote,""],["Payment Receipts","payment-receipt",T.receipts,""],["Delivery Challan","delivery-challan",T.challan,""]];e.innerHTML=`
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
          ${d.map(([m,i,b,o])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${i}" data-label="${l(m)}">
              ${o?`<span class="badge-new">${o}</span>`:""}
              ${Wt(b,l(m))}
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
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${oe}</span></span><span class="chip chip-paid">Auto-Update</span></div>
        <button type="button" class="list-row" id="checkOtaUpdateBtn"><span class="list-row-left"><span class="row-icon">🔄</span><span>Check &amp; Refresh App Updates</span></span><span>›</span></button>
        <button type="button" class="btn btn-danger" style="width:100%;margin-top:10px" id="logoutAppBtn">Logout</button>
      </section>
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>Vt(t),document.getElementById("setCompanyBtn").onclick=()=>Vt(t),document.getElementById("editBizProfileBtn").onclick=()=>Xt(t),document.getElementById("addMoreBizBtn").onclick=()=>Xt(t,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const m=await me();if(m)try{const i=await B("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:m.dataBase64,folder:"logos",filename:m.filename})});await B("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:i.url})}),k("Company logo updated & synced"),await t.reloadBoot(),t.rerender()}catch(i){k(i.message)}},document.getElementById("setProfileBtn").onclick=()=>D({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${l(s.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${l(s.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${l(s.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${l(s.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${l(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>Xt(t)}}),document.getElementById("setPasswordBtn").onclick=()=>Yn(),document.getElementById("setStaffBtn").onclick=()=>t.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>Zn(),document.getElementById("setPrefixBtn").onclick=()=>Kn(t),document.getElementById("setFyBtn").onclick=()=>Xn(),document.getElementById("setPrintBtn").onclick=()=>ta(t),document.getElementById("setBankBtn").onclick=()=>ea(t),document.getElementById("setSignBtn").onclick=()=>t.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>t.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>na(),document.getElementById("setRestoreBtn").onclick=()=>t.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>sa(t),document.getElementById("setServerBtn").onclick=()=>Le(()=>t.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var m,i;k("Checking for latest updates..."),window.__nbOtaStatus=(b,o)=>{b==="up_to_date"?k(`Already on latest version (${o||oe})`):b==="downloading"?k(`Downloading update v${o||""}...`):b==="native_apk_required"?k("New APK update available on website Settings"):b==="error"&&k(`Update check failed: ${o||"offline"}`)},(m=window.NestBooksNative)!=null&&m.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await t.reloadBoot(),(i=window.NestBooksNative)!=null&&i.checkOtaUpdate||k("Refreshed latest data"),t.rerender()}catch(b){k((b==null?void 0:b.message)||"Refresh failed")}},e.querySelectorAll(".doc-setting-tile").forEach(m=>{m.onclick=()=>aa(m.dataset.key,m.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>D({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>D({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${l(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await Pt({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await t.logout()}}function Xt(e,t=!1){var s;const n=((s=e.boot)==null?void 0:s.business)||{};D({title:t?"Additional Business Details":"Edit Company Profile",html:`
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
      </form>`,onOpen:()=>{const a=document.getElementById("editBizSheetForm");a.onsubmit=async d=>{d.preventDefault();const r={...n,...Object.fromEntries(new FormData(a).entries())};await B("/api/business",{method:"PUT",body:JSON.stringify(r)}),P(),k("Company profile synced"),await e.reloadBoot(),e.rerender()}}})}function Yn(){D({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const e=document.getElementById("chgPwForm");e.onsubmit=async t=>{t.preventDefault();try{await B("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(e).entries()))}),P(),k("Password updated")}catch(n){k(n.message)}}}})}async function Zn(){const e=await B("/api/template-settings");let t="invoice";function n(){const s=e[t]||{},a=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];D({title:"Invoice & Document Template",html:`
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
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=r=>{t=r.target.value,n()};const d=document.getElementById("tplForm");d.onsubmit=async r=>{r.preventDefault();const c={doc_type:t,template_key:d.template_key.value,accent_color:d.accent_color.value,header_label:d.header_label.value,footer_note:d.footer_note.value,show_logo:d.show_logo.checked,show_hsn:d.show_hsn.checked,show_gst_breakup:d.show_gst_breakup.checked,show_bank_details:d.show_bank_details.checked,show_signature:d.show_signature.checked,show_terms:!0};await B("/api/template-settings",{method:"PUT",body:JSON.stringify(c)}),P(),k("Template saved & synced")}}})}n()}async function Kn(e){const t=await B("/api/prefix-settings");D({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([s,a,d])=>`<div class="field"><label>${l(a)}</label><input class="input" name="${s}" value="${l(t[s]??d)}" placeholder="${d}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const s=document.getElementById("pfxForm");s.onsubmit=async a=>{a.preventDefault(),await B("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(s).entries()))}),P(),k("Prefix settings synced"),await e.reloadBoot()}}})}async function Xn(){const e=await B("/api/sequence-reset"),t=String(e.financial_year||"2026-2027").replace(/^FY\s+/i,"");D({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async s=>{s.preventDefault(),await B("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),P(),k("Sequence reset setting saved")}}})}async function ta(e){const t=await B("/api/format-settings");D({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${t.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${t.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${t.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${t.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${t.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${t.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async s=>{s.preventDefault(),await B("/api/format-settings",{method:"PUT",body:JSON.stringify({...t,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),P(),k("Print format saved"),await e.reloadBoot()}}})}function ea(e){var n;const t=((n=e.boot)==null?void 0:n.business)||{};D({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${l(t.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${l(t.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const s=document.getElementById("bankSetForm");s.onsubmit=async a=>{a.preventDefault(),await B("/api/business",{method:"PUT",body:JSON.stringify({...t,...Object.fromEntries(new FormData(s).entries())})}),P(),k("Bank details synced"),await e.reloadBoot()}}})}async function na(){const e=await B("/api/auto-payment-reminder");D({title:"Auto Payment Reminders & Notifications",html:`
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
      </form>`,onOpen:()=>{const t=document.getElementById("remForm");t.onsubmit=async n=>{n.preventDefault(),await B("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:t.enabled.checked,send_whatsapp:t.send_whatsapp.checked,send_email:t.send_email.checked,on_due_date:t.on_due_date.checked,before_due_days:Number(t.before_due_days.value||3),after_due_days:Number(t.after_due_days.value||7),message_template:t.message_template.value})}),P(),k("Reminder settings saved")}}})}async function aa(e,t){const s=(await B("/api/document-settings"))[e]||{};D({title:`${t} Settings`,html:`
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
      </form>`,onOpen:()=>{const a=document.getElementById("singleDocSetForm");a.onsubmit=async d=>{d.preventDefault();const r={...s,cash_discount:a.cash_discount.checked,additional_charges:a.additional_charges.checked,round_off:a.round_off.checked,show_signature:a.show_signature.checked};a.receive_payment&&(r.receive_payment=a.receive_payment.checked),a.party_balance&&(r.party_balance=a.party_balance.checked),await B("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:e,settings:r})}),P(),k(`${t} settings synced`)}}})}function sa(e){let t="customers";function n(){var d,r,c;const a=(t==="customers"?((d=e.boot)==null?void 0:d.customers)||[]:t==="suppliers"?((r=e.boot)==null?void 0:r.suppliers)||[]:((c=e.boot)==null?void 0:c.products)||[]).map(m=>`<option value="${m.id}">${l(m.name)}</option>`).join("");D({title:"Merge Duplicate Records",html:`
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
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(i=>{i.onclick=()=>{t=i.dataset.mt,n()}});const m=document.getElementById("mergeForm");m.onsubmit=async i=>{i.preventDefault();const b=Number(m.source_id.value),o=Number(m.target_id.value);if(!b||!o||b===o)return k("Select two different records to merge");await Pt({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await B(`/api/${t}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:o,duplicate_id:b,primary_id:o})}),P(),k("Records merged & synced"),await e.reloadBoot())}}})}n()}const ia=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],oa=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function be(e){D({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ct(V.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${st.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ct(V.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${ct(V.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${st.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>it(st.phoneHref),document.getElementById("supWaBtn").onclick=()=>it(st.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>it(`${st.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{P(),e.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{P(),e.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{P(),e.navigate("help-center")}}})}function la(e,t){e.innerHTML=`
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
        ${oa.map(([n,s])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${l(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${l(s)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${ia.map(([n,s])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${l(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${l(s)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>t.back(),document.getElementById("helpCallExpertBtn").onclick=()=>be(t),document.getElementById("hcPhone").onclick=()=>it(st.phoneHref),document.getElementById("hcEmail").onclick=()=>it(st.mailtoHref),document.getElementById("hcWa").onclick=()=>it(st.whatsappUrl)}const te={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function Ee(e="",t=""){if(t&&/^\d{2}/.test(t))return t.slice(0,2);const n=String(e||"").replace(/\s*\(New\)$/i,"").trim();return te[n]||te[Object.keys(te).find(s=>s.toLowerCase()===n.toLowerCase())]||"-"}function ra(e){const t=Math.round(Math.abs(Number(e||0)));if(t===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],s=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],a=o=>o<20?n[o]:`${s[Math.floor(o/10)]}${o%10?" "+n[o%10]:""}`,d=o=>{const p=Math.floor(o/100),v=o%100;return`${p?n[p]+" Hundred":""}${p&&v?" ":""}${v?a(v):""}`.trim()};let r=[];const c=Math.floor(t/1e7),m=Math.floor(t%1e7/1e5),i=Math.floor(t%1e5/1e3),b=t%1e3;return c&&r.push(`${a(c)} Crore`),m&&r.push(`${a(m)} Lakh`),i&&r.push(`${a(i)} Thousand`),b&&r.push(d(b)),`${r.join(" ")} Rupees Only`}function zt(e){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(e||0))}function da(e="",t=""){if(!e)return{holder:t||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof e=="object")return{holder:e.holder||t||"-",acc:e.account_no||e.acc||"-",ifsc:e.ifsc||"-",bank:e.bank_name||e.bank||"-",branch:e.branch||"-"};const n=String(e),s=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),a=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),d=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),r=n.match(/Branch[:\s-]*([^\n,|]+)/i),c=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:c?c[1].trim():t||"-",acc:s?s[1].trim():n.trim(),ifsc:a?a[1].trim():"-",bank:d?d[1].trim():"-",branch:r?r[1].trim():"-"}}const re={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!0,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!0,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function ve(){try{const e=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...re,...e}}catch{return{...re}}}function Pe(e={}){const t={...ve(),...e};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(t))}catch{}return t}function ca(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...re}}function et(e,t={},n="Tax Invoice",s=""){var H;const a=ve();let d=s;if(!d)try{d=n==="Quotation"?localStorage.getItem("nb_quotation_template")||"Classic":localStorage.getItem("nb_invoice_template")||"Classic"}catch{d="Classic"}const r=String(d||"Classic").toLowerCase(),c=Ht(t.logo_url),m=Ht(e.signature_url||""),i=e.items||[],b=Number(e.igst_total||0)>0,o=i.reduce((j,nt)=>j+Number(nt.quantity||0),0),p=Number(e.cgst_total||0)+Number(e.sgst_total||0)+Number(e.igst_total||0),v=typeof e.extra_details=="object"&&e.extra_details?e.extra_details:{},w=da(v.bank||t.bank_details,t.name),u=t.state||"",h=e.place_of_supply||e.customer_state||u,g=Ee(u,t.gstin),N=Ee(h,e.customer_gstin),x=e.terms_conditions||t.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,y=String(x).split(/\r?\n/).filter(Boolean).map(j=>`<div>${l(j)}</div>`).join(""),$=Math.max(0,11-i.length),f=i.map((j,nt)=>{const Bt=Number(j.quantity||0),rt=Number(j.rate||0),G=Number(j.gst_rate||0),W=Number(j.taxable_amount??Bt*rt),Y=Number(j.cgst??(b?0:W*G/200)),K=Number(j.sgst??(b?0:W*G/200)),X=Number(j.igst??(b?W*G/100:0)),J=Number(j.total??W+Y+K+X);return`
      <tr>
        <td class="c">${nt+1}</td>
        <td><strong>${l(j.product_name||j.description||"Item")}</strong>${j.description&&j.product_name?`<br><span class="muted">${l(j.description)}</span>`:""}</td>
        <td class="c">${l(j.hsn_sac||"-")}</td>
        <td class="r">${zt(Bt)}</td>
        <td class="c">${l(j.unit||"PCS")}</td>
        <td class="r">${zt(rt)}</td>
        <td class="r">${S(W)}</td>
        ${b?`
          <td class="r">${G.toFixed(2)}%</td>
          <td class="r">${S(X)}</td>
        `:`
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${S(Y)}</td>
          <td class="r">${(G/2).toFixed(2)}%</td>
          <td class="r">${S(K)}</td>
        `}
        <td class="r"><strong>${S(J)}</strong></td>
      </tr>`}).join("")+Array.from({length:$}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${b?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),_=r==="tally",E=r==="clean",F=r==="detailed"||r==="modern",A=r==="minimal",M=_?"#f8fafc":"#dbeafe",q=E||A?"#cbd5e1":"#1e293b",C=`
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 14px; font-size: 11px; line-height: 1.35; }
    .sheet { border: ${E||A?"none":`1.5px solid ${q}`}; width: 100%; min-height: 1020px; display: flex; flex-direction: column; background: #fff; }
    .top-banner { display: flex; align-items: center; padding: 10px 12px; border-bottom: ${E?"2px solid #1e3a8a":`1.5px solid ${q}`}; gap: 12px; }
    .logo-wrap { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { flex: 1; text-align: ${E||F?"left":"center"}; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
    .title-strip { display: flex; align-items: stretch; border-bottom: 1.5px solid ${q}; background: ${M}; }
    .title-main { flex: 1; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; padding: 5px 8px; }
    .copy-box { width: 170px; border-left: 1px solid ${q}; background: ${_?"#fff":"#eff6ff"}; font-size: 9.5px; }
    .copy-row { display: flex; align-items: center; border-bottom: 1px solid #94a3b8; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 22px; text-align: center; font-weight: 700; border-right: 1px solid #94a3b8; padding: 2px 0; }
    .copy-lbl { padding: 2px 6px; }
    .grid-2 { display: table; width: 100%; border-collapse: collapse; border-bottom: 1.5px solid ${q}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 6px 8px; }
    .col-2 + .col-2 { border-left: 1.5px solid ${q}; }
    .kv-row { display: flex; margin-bottom: 2px; }
    .kv-k { width: 112px; color: #1e293b; }
    .kv-v { flex: 1; font-weight: 600; }
    .subhead { background: ${M}; font-weight: 800; text-align: ${E?"left":"center"}; padding: 4px 6px; border-bottom: 1px solid ${q}; font-size: 11px; }
    table.items { width: 100%; border-collapse: collapse; }
    table.items th { background: ${_?"#fff":"#dbeafe"}; border: ${E?"none":`1px solid ${q}`}; border-bottom: 1.5px solid ${E?"#1e3a8a":q}; padding: 4px 5px; font-size: 10px; text-align: center; }
    table.items td { border-left: ${E?"none":`1px solid ${q}`}; border-right: ${E?"none":`1px solid ${q}`}; ${E?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 5px; vertical-align: top; }
    ${F||!_&&!E?"table.items td:nth-child(7), table.items th:nth-child(7) { background: #dbeafe; }":""}
    table.items tr.blank-row td { height: 22px; }
    table.items tfoot td { border-top: 1.5px solid ${q}; border-bottom: 1.5px solid ${q}; background: ${_||E?"#f8fafc":"#dbeafe"}; font-weight: 800; padding: 5px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 10px; }
    .bottom-grid { display: table; width: 100%; border-collapse: collapse; margin-top: auto; border-top: 1.5px solid ${q}; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${E?"none":`1.5px solid ${q}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .b-block { padding: 6px 8px; border-bottom: 1px solid ${q}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; padding: 3px 8px; border-bottom: 1px solid #cbd5e1; }
    .tot-line.hi { background: ${_?"#f8fafc":"#dbeafe"}; font-weight: 800; font-size: 12px; border-top: 1px solid ${q}; border-bottom: 1.5px solid ${q}; }
    .sign-box { padding: 8px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-cell { display: table-cell; border: 1px solid ${q}; padding: 3px 6px; font-size: 10px; }
  `;let I=`
    <div class="top-banner">
      ${c?`<div class="logo-wrap"><img src="${l(c)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${l(t.name||"Nest Books Business")}</div>
        <div><strong>${l(t.address||"")}</strong></div>
        <div><strong>${l(t.phone||"")}</strong></div>
        ${t.email?`<div><strong>${l(t.email)}</strong></div>`:""}
        ${t.gstin?`<div><strong>GSTIN : ${l(t.gstin)}</strong></div>`:""}
      </div>
      ${E?`<div style="text-align:right"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${l(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;return _?I=`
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
            <div>GSTIN: ${l(e.customer_gstin||"-")} · State: ${l(h||"-")} (${l(N)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div style="display:table;width:100%;border-collapse:collapse">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${l(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${L(e.invoice_date||e.quotation_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br>${L(e.valid_until||e.due_date||e.invoice_date)}</div><div class="meta-cell"><strong>Place of Supply</strong><br>${l(h||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${l(v.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${l(v.vehicle_no||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${l(v.reverse_charge||"No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br>${L(v.supply_date||e.invoice_date||e.quotation_date)}</div></div>
          </div>
        </div>
      </div>`:F&&(I=`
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
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice Number"}</strong><br>${l(e.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br>${L(e.invoice_date||e.quotation_date)}</div><div class="meta-cell"><strong>Due / Valid</strong><br>${L(e.valid_until||e.due_date)}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Place of Supply</strong><br>${l(h||"-")}</div><div class="meta-cell"><strong>Supply Date</strong><br>${L(v.supply_date||e.invoice_date)}</div><div class="meta-cell"><strong>Rev. Charge</strong><br>${l(v.reverse_charge||"No")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${l(v.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${l(v.vehicle_no||"-")}</div><div class="meta-cell"><strong>State Code</strong><br>${l(g)}</div></div>
          </div>
        </div>
      </div>
      <div style="padding:5px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
        <strong>Dispatch From (Consignor):</strong> ${l(t.name||"-")} · ${l(t.address||"-")} · State: ${l(u||"-")} (Code: ${l(g)})
      </div>`),`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${l(n)} - ${l(e.number||"")}</title>
<style>${C}</style>
</head>
<body>
  <div class="sheet" style="position:relative">
    ${a.show_watermark&&a.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${l(a.watermark)}</div>`:""}
    ${a.show_business_slogan&&a.business_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:3px 6px;border-bottom:1px solid #e2e8f0">▲ ${l(a.business_slogan)}</div>`:""}
    ${a.show_header?I:""}

    ${!_&&!E&&!F?`
    <div class="title-strip">
      <div class="title-main">${l(n.toUpperCase())}</div>
      ${a.show_copy_box?`
      <div class="copy-box">
        <div class="copy-row"><div class="copy-chk">✓</div><div class="copy-lbl">Original for Recipient</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Duplicate for Transporter</div></div>
        <div class="copy-row"><div class="copy-chk"></div><div class="copy-lbl">Triplicate for Supplier</div></div>
      </div>`:""}
    </div>

    <div class="grid-2">
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">Reverse Charge</span><span class="kv-v">: ${l(v.reverse_charge||"No")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation No.":"Invoice No."}</span><span class="kv-v">: ${l(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Quotation Date":"Invoice Date"}</span><span class="kv-v">: ${L(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">State</span><span class="kv-v">: ${l(u||"-")} &nbsp; State Code : ${l(g)}</span></div>
      </div>
      <div class="col-2">
        <div class="kv-row"><span class="kv-k">${n==="Quotation"?"Valid Until":"Challan No."}</span><span class="kv-v">: ${n==="Quotation"?L(e.valid_until):l(v.challan_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Vehicle No.</span><span class="kv-v">: ${l(v.vehicle_no||"-")}</span></div>
        <div class="kv-row"><span class="kv-k">Date of Supply</span><span class="kv-v">: ${L(v.supply_date||e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k">Place of Supply</span><span class="kv-v">: ${l(h||"-")}</span></div>
      </div>
    </div>
    <div style="padding:4px 8px;border-bottom:1.5px solid #1e293b;font-size:10px;background:#f8fafc">
      <strong>Dispatch From (Consignor):</strong> ${l(t.name||"-")} · ${l(t.address||"-")} · State: ${l(u||"-")} (Code: ${l(g)})
    </div>
    `:""}

    ${E?`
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
        <div>State: ${l(h||"-")} (${l(N)})</div>
      </div>
      <div style="display:table-cell;width:33%;padding:6px 8px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div class="kv-row"><span class="kv-k" style="width:85px">Number</span><span class="kv-v">: ${l(e.number||"-")}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Date</span><span class="kv-v">: ${L(e.invoice_date||e.quotation_date)}</span></div>
        <div class="kv-row"><span class="kv-k" style="width:85px">Supply</span><span class="kv-v">: ${l(h||"-")}</span></div>
      </div>
    </div>
    `:_?"":`
    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${l(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${l(e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${l(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${l(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${l(h||"-")} &nbsp; State Code : ${l(N)}</span></div>
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:6px 8px">
          <div class="kv-row"><span class="kv-k" style="width:65px">Name</span><span class="kv-v">: ${l(e.customer_name||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">Address</span><span class="kv-v">: ${l(e.shipping_address||e.billing_address||e.customer_address||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">GSTIN</span><span class="kv-v">: ${l(e.customer_gstin||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">MOBILE</span><span class="kv-v">: ${l(e.customer_phone||"-")}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:65px">State</span><span class="kv-v">: ${l(h||"-")} &nbsp; State Code : ${l(N)}</span></div>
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
      <tbody>${f}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r">${zt(o)}</td>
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

    ${_?`
    <table class="items" style="margin-top:4px;border-top:1.5px solid #1e293b">
      <thead>
        <tr>
          <th>HSN/SAC</th><th>QTY</th><th>Taxable Value</th><th>CGST + SGST / IGST</th><th>Total Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c">${l(((H=i[0])==null?void 0:H.hsn_sac)||"-")}</td>
          <td class="r">${zt(o)}</td>
          <td class="r">${S(e.taxable_total)}</td>
          <td class="r">${b?`IGST ${S(e.igst_total)}`:`CGST ${S(e.cgst_total)} + SGST ${S(e.sgst_total)}`}</td>
          <td class="r"><strong>${S(p)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11.5px;font-weight:600">${l(ra(e.grand_total))}</div>
        </div>
        ${a.show_bank_upi?`
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank &amp; Payment Details</div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Account Holder Name</span><span class="kv-v">: ${l(w.holder)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Account Number</span><span class="kv-v">: ${l(w.acc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank IFSC Code</span><span class="kv-v">: ${l(w.ifsc)}</span></div>
          <div class="kv-row"><span class="kv-k" style="width:130px">Bank Name</span><span class="kv-v">: ${l(w.bank)}</span></div>
          ${t.upi_id?`<div class="kv-row"><span class="kv-k" style="width:130px">UPI ID</span><span class="kv-v">: ${l(t.upi_id)}</span></div>`:""}
        </div>`:""}
        ${a.show_terms?`
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:3px">Terms And Conditions</div>
          ${y}
          ${e.notes?`<div style="margin-top:4px"><strong>Note:</strong> ${l(e.notes)}</div>`:""}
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
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${S(p)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${S(e.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${S(e.grand_total)}</span></div>
        ${a.show_signature?`
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${l(t.name||"Nest Books")}</strong></div>
          <div>${m?`<img src="${l(m)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px">Authorised Signatory${a.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
        </div>`:""}
      </div>
    </div>
    ${a.show_bottom_slogan&&a.bottom_slogan?`<div style="text-align:center;font-size:9px;color:#475569;padding:4px;border-top:1px solid #cbd5e1">${l(a.bottom_slogan)} · Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}const Rt=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function Ne(e,t,n="all"){const s=`invoices:${n}`,a=t.getScreenState?t.getScreenState(s,{activeChip:"All",dateRange:"all",searchQ:""}):{};let d=a.activeChip||"All",r=a.dateRange||"all",c=a.searchQ||"",m=25;const i=()=>{var v;return(v=t.setScreenState)==null?void 0:v.call(t,s,{activeChip:d,dateRange:r,searchQ:c})};async function b(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${Q(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>t.back();try{const w=await B(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");p(w)}catch(v){k(v.message)}}function o(v){const w=String(v||"").toLowerCase();return w==="paid"?"ref-badge-status paid":w==="partial"?"ref-badge-status partial":w==="draft"||w==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function p(v){const w=v.filter(g=>{if(d==="E-Invoices"&&!String(g.invoice_type||"").toLowerCase().includes("e-invoice")&&!g.irn||d==="Export Invoices"&&!String(g.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(d)&&String(g.status)!==d||!Nt(g.invoice_date,r))return!1;if(c.trim()){const N=c.toLowerCase();return String(g.number||"").toLowerCase().includes(N)||String(g.customer_name||"").toLowerCase().includes(N)}return!0}),u=w.slice(0,m);if(n==="retail"&&!v.length){e.innerHTML=`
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
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(g=>`<button type="button" class="ref-chip ${d===g?"active":""}" data-ichip="${g}">${g}</button>`).join("")}
        </div>

        ${u.length?u.map(g=>{const N=Math.max(0,Number(g.grand_total)-Number(g.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${g.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${l(g.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(g.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${l(g.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${L(g.invoice_date)}</div>
              </div>
              <span class="${o(g.status)}">${l(g.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${g.id}" data-cid="${g.customer_id}" data-bal="${N}">
                <span>🧾</span>
                <span>${N<=0&&g.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${g.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${w.length>u.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${w.length-u.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>t.back(),document.getElementById("invListCreateBtn").onclick=()=>t.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=g=>{c=g.target.value,i(),p(v)},document.querySelectorAll("[data-ichip]").forEach(g=>{g.onclick=()=>{d=g.dataset.ichip,i(),p(v)}});const h=document.getElementById("loadMoreInvBtn");h&&(h.onclick=()=>{m+=25,p(v)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{D({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Rt.map(g=>`<button type="button" class="filter-chip ${r===g.id?"active":""}" data-fdr="${g.id}">${g.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(g=>`<button type="button" class="filter-chip ${d===g?"active":""}" data-fst="${g}">${g}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(g=>{g.onclick=()=>{r=g.dataset.fdr,i(),P(),p(v)}}),document.querySelectorAll("[data-fst]").forEach(g=>{g.onclick=()=>{d=g.dataset.fst,i(),P(),p(v)}})}})},document.querySelectorAll(".ref-inv-card").forEach(g=>{g.onclick=N=>{N.target.closest(".inv-card-pay")||N.target.closest(".inv-card-more")||Qt(Number(g.dataset.id),t,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(g=>{g.onclick=N=>{N.stopPropagation();const x=Number(g.dataset.bal||0);if(x<=0){Qt(Number(g.dataset.id),t,{onDone:b});return}pt("customer",{party_id:Number(g.dataset.cid),document_id:Number(g.dataset.id),amount:x},b,t)}}),document.querySelectorAll(".inv-card-more").forEach(g=>{g.onclick=N=>{N.stopPropagation(),Ve(Number(g.dataset.id),b,t)}})}b()}async function Qt(e,t,{onDone:n}={}){var w;const s=document.getElementById("nbDraftOverlay");s&&s.remove();const a=await B(`/api/invoices/${e}`),d=((w=t.boot)==null?void 0:w.business)||{},r=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=et(a,d,r);Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0));const m=document.createElement("div");m.id="nbDraftOverlay",m.className="ref-overlay-page",m.innerHTML=`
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
    </div>`,document.body.appendChild(m);const i=document.getElementById("draftPdfFrame");i.srcdoc=c;const b=()=>{m.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=b,document.getElementById("draftDoneBtn").onclick=b,document.getElementById("draftEditTopBtn").onclick=()=>{m.remove(),t.navigate("invoice-create",{editId:a.id})},document.getElementById("draftPrintBtn").onclick=()=>bt(c,a.number);const o=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",p=_t(o,a.number,a.customer_name||d.name),v=$t(a.customer_name||d.name,d.name);document.getElementById("draftSharePdfBtn").onclick=()=>at({html:c,filename:p,title:`${r} ${a.number}`,text:v,phone:a.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>at({html:c,filename:p,title:`${r} ${a.number}`,text:v,phone:a.customer_phone||"",preferWhatsApp:!0})}async function Ve(e,t,n){var m;const s=await B(`/api/invoices/${e}`),a=((m=n.boot)==null?void 0:m.business)||{},d=Math.max(0,Number(s.grand_total)-Number(s.paid_amount||0)),r=s.invoice_type==="Retail"?"Retail Invoice":s.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",c=s.payments||[];D({title:`${s.number} (${s.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${l(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${L(s.invoice_date)} · Due: ${L(s.due_date)} · ${l(s.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${S(s.grand_total)}</strong> · Paid: <strong>${S(s.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${S(d)}</strong></div>
      </div>

      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.slice(0,5).map(i=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${l(i.product_name||i.description||"Item")} × ${i.quantity} ${l(i.unit||"")}</span>
              <strong>${S(i.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${c.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${c.length})</div>
          ${c.map(i=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${L(i.payment_date)} · ${l(i.payment_mode||i.mode||"UPI")}</span>
              <strong style="color:#15803d">${S(i.amount)}</strong>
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
      ${s.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const i=et(s,a,r),b=s.invoice_type==="Retail"?"retail_invoice":s.invoice_type==="Proforma"?"proforma_invoice":"invoice",o=_t(b,s.number,s.customer_name||a.name),p=$t(s.customer_name||a.name,a.name);document.getElementById("actInvPrint").onclick=()=>bt(i,s.number),document.getElementById("actInvShareFile").onclick=()=>at({html:i,filename:o,title:`${r} ${s.number}`,text:p,phone:s.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{P(),n.navigate("invoice-create",{editId:s.id})},document.getElementById("actInvWa").onclick=()=>at({html:i,filename:o,title:`${r} ${s.number}`,text:p,phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{Oe({to:s.customer_email||"",subject:`${r} ${s.number} - ${a.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find ${r} ${s.number} (${L(s.invoice_date)}).
Grand Total: ${S(s.grand_total)}
Balance Due: ${S(d)}

Regards,
${a.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{P(),pt("customer",{party_id:s.customer_id,document_id:s.id,amount:d||s.grand_total},t,n)},document.getElementById("actInvDup").onclick=async()=>{const w=await B(`/api/invoices/${s.id}/duplicate`,{method:"POST",body:"{}"});P(),k(`Duplicated as ${w.number}`),t()};const v=document.getElementById("actInvCancel");v&&(v.onclick=async()=>{await Pt({title:"Cancel Invoice",message:`Mark ${s.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await B(`/api/invoices/${s.id}/cancel`,{method:"POST",body:"{}"}),P(),k("Invoice cancelled"),t())}),document.getElementById("actInvDel").onclick=async()=>{await Pt({title:"Delete Invoice",message:`Move ${s.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await B(`/api/invoices/${s.id}`,{method:"DELETE"}),P(),k("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}async function pa(e,t){const n=t.getScreenState?t.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let s=n.qSearch||"",a=n.qStatus||"All",d=n.dateRange||"all",r=!!n.showFilters;const c=()=>{var o;return(o=t.setScreenState)==null?void 0:o.call(t,"quotations",{qSearch:s,qStatus:a,dateRange:d,showFilters:r})};async function m(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const o=await B("/api/quotations");b(o)}function i(o,p){const v=String(o||"Pending");return p==="All"?!0:p==="Pending"?v==="Pending"||v==="Draft"||v==="Sent":p==="Accepted"?v==="Accepted"||v==="Converted":p==="Cancelled"?v==="Cancelled"||v==="Rejected":v===p}function b(o){const p=o.filter(h=>!(!i(h.status,a)||!Nt(h.quotation_date,d)||s&&!String((h.number||"")+(h.customer_name||"")).toLowerCase().includes(s.toLowerCase()))),v=!o.length&&!s&&a==="All"&&d==="all";e.innerHTML=`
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
            ${Rt.map(h=>`<button type="button" class="filter-chip ${d===h.id?"active":""}" data-qdr="${h.id}">${h.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(h=>`<button type="button" class="ref-chip ${a===h?"active":""}" data-qst="${h}">${h}</button>`).join("")}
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
        `:p.length?p.map(h=>`
          <div class="ref-inv-card q-card" data-id="${h.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(h.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(h.number)} · ${L(h.quotation_date)}${h.valid_until?` · Valid till ${L(h.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${S(h.grand_total)}</div>
                <span class="${mt(h.status)}" style="margin-top:4px;display:inline-block">${l(h.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>t.back();const w=()=>t.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=w;const u=document.getElementById("qEmptyCreateBtn");u&&(u.onclick=w),document.getElementById("qToggleFilterBtn").onclick=()=>{r=!r,c(),b(o)},document.getElementById("qSearchInp").oninput=h=>{s=h.target.value,c(),b(o)},document.querySelectorAll("[data-qdr]").forEach(h=>{h.onclick=()=>{d=h.dataset.qdr,c(),b(o)}}),document.querySelectorAll("[data-qst]").forEach(h=>{h.onclick=()=>{a=h.dataset.qst,c(),b(o)}}),document.querySelectorAll(".q-card").forEach(h=>{h.onclick=()=>ma(Number(h.dataset.id),m,t)})}m()}async function ua(e,t,n={}){var p;const{onDone:s}=n,a=await B(`/api/quotations/${e}`),d=((p=t.boot)==null?void 0:p.business)||{},r=et(a,d,"Quotation"),c=document.createElement("div");c.className="ref-overlay-page",c.innerHTML=`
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
    </div>`,document.body.appendChild(c);const m=document.getElementById("qDraftPdfFrame");m.srcdoc=r;const i=()=>{c.remove(),s&&s()};document.getElementById("qDraftCloseBtn").onclick=i,document.getElementById("qDraftDoneBtn").onclick=i,document.getElementById("qDraftEditTopBtn").onclick=()=>{c.remove(),t.navigate("quotation-create",{editId:a.id})},document.getElementById("qDraftPrintBtn").onclick=()=>bt(r,a.number);const b=_t("quotation",a.number,a.customer_name||d.name),o=$t(a.customer_name||d.name,d.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>at({html:r,filename:b,title:`Quotation ${a.number}`,text:o,phone:a.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>at({html:r,filename:b,title:`Quotation ${a.number}`,text:o,phone:a.customer_phone||"",preferWhatsApp:!0})}async function ma(e,t,n){var d;const s=await B(`/api/quotations/${e}`),a=((d=n.boot)==null?void 0:d.business)||{};D({title:`Quotation ${s.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${l(s.customer_name)}</div>
        <div class="text-xs muted">Date: ${L(s.quotation_date)} · Valid: ${L(s.valid_until)} · Total: <strong>${S(s.grand_total)}</strong></div>
      </div>
      ${(s.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${s.items.length})</div>
          ${s.items.map(r=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${l(r.product_name||"Item")} × ${r.quantity}</span><strong>${S(r.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>bt(et(s,a,"Quotation"),s.number);const r=document.getElementById("qConvertBtn");s.converted_invoice_id&&(r.disabled=!0),r.onclick=async()=>{const c=await B(`/api/quotations/${s.id}/convert`,{method:"POST",body:"{}"});P(),k(`Converted to Invoice ${c.number}`),await n.reloadBoot(),t()},document.getElementById("qWaBtn").onclick=()=>at({html:et(s,a,"Quotation"),filename:_t("quotation",s.number,s.customer_name||a.name),title:`Quotation ${s.number}`,text:$t(s.customer_name||a.name,a.name),phone:s.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{Oe({subject:`Quotation ${s.number} - ${a.name||"Nest Books"}`,body:`Dear ${s.customer_name},

Please find Quotation ${s.number} for ${S(s.grand_total)}.

Regards,
${a.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{P(),n.navigate("quotation-create",{editId:s.id})},document.getElementById("qDelBtn").onclick=async()=>{await Pt({title:"Delete Quotation",message:`Archive ${s.number}?`,confirmLabel:"Delete",danger:!0})&&(await B(`/api/quotations/${s.id}`,{method:"DELETE"}),P(),k("Quotation moved to Restore Deleted Docs"),t())}}})}async function ba(e,t){const n=t.getScreenState?t.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let s=n.q||"",a=n.dateRange||"all",d=!!n.showFilters;const r=()=>{var i;return(i=t.setScreenState)==null?void 0:i.call(t,"proforma",{q:s,dateRange:a,showFilters:d})};async function c(){e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${Q(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const i=await B("/api/invoices?type=Proforma");m(i)}function m(i){const b=i.filter(w=>!(!Nt(w.invoice_date,a)||s&&!String((w.number||"")+(w.customer_name||"")).toLowerCase().includes(s.toLowerCase()))),o=!i.length&&!s&&a==="all";e.innerHTML=`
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
            ${Rt.map(w=>`<button type="button" class="filter-chip ${a===w.id?"active":""}" data-pfdr="${w.id}">${w.label}</button>`).join("")}
          </div>
        `:""}

        ${o?`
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
        `:b.length?b.map(w=>`
          <div class="ref-inv-card pf-card" data-id="${w.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(w.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${l(w.number)} · ${L(w.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${S(w.grand_total)}</div>
                <span class="${mt(w.status)}" style="margin-top:4px;display:inline-block">${l(w.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>t.back();const p=()=>t.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=p;const v=document.getElementById("pfEmptyCreateBtn");v&&(v.onclick=p),document.getElementById("pfFilterBtn").onclick=()=>{d=!d,r(),m(i)},document.getElementById("pfSearchInp").oninput=w=>{s=w.target.value,r(),m(i)},document.querySelectorAll("[data-pfdr]").forEach(w=>{w.onclick=()=>{a=w.dataset.pfdr,r(),m(i)}}),document.querySelectorAll(".pf-card").forEach(w=>{w.onclick=()=>Ve(Number(w.dataset.id),c,t)})}c()}async function va(e,t,{moduleKey:n,title:s}){if(n==="proforma")return ba(e,t);let a="",d="all";async function r(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(s)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>t.back();const i=await B(`/api/module-records?module=${encodeURIComponent(n)}`);c(i)}function c(i){const b=i.filter(o=>!(!Nt(o.record_date,d)||a&&!String((o.title||"")+(o.party_name||"")+(o.doc_number||"")).toLowerCase().includes(a.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${l(s)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${l(a)}" placeholder="Search ${l(s)}...">
        <div class="filter-chips">
          ${Rt.map(o=>`<button type="button" class="filter-chip ${d===o.id?"active":""}" data-mdr="${o.id}">${o.label}</button>`).join("")}
        </div>
        ${b.length?b.map(o=>{var p;return`
          <div class="doc-card mod-rec-card" data-id="${o.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(o.title||o.doc_number||s)}</div><div class="text-xs muted">${l(o.party_name||((p=o.data)==null?void 0:p.party)||"-")} · ${L(o.record_date)}${o.doc_number?` · ${l(o.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(o.amount)}</div><span class="${mt(o.status)}">${l(o.status)}</span></div>
            </div>
            ${o.notes?`<div class="text-xs muted">${l(o.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${l(s)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>t.back(),document.getElementById("modSearchInp").oninput=o=>{a=o.target.value,c(i)},document.querySelectorAll("[data-mdr]").forEach(o=>{o.onclick=()=>{d=o.dataset.mdr,c(i)}}),document.getElementById("modAddBtn").onclick=()=>m(null),document.querySelectorAll(".mod-rec-card").forEach(o=>{o.onclick=()=>{const p=i.find(v=>String(v.id)===o.dataset.id);p&&m(p)}})}async function m(i){var u,h;const b=((u=t.boot)==null?void 0:u.business)||{},o=typeof(i==null?void 0:i.data)=="string"?(()=>{try{return JSON.parse(i.data)}catch{return{}}})():(i==null?void 0:i.data)||{};let p=[];try{p=await B("/api/invoices")}catch{}const v=((h=t.boot)==null?void 0:h.customers)||[],w=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${l(o.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${l(o.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${l(o.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${l(o.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${l(o.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${l(o.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${l(o.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${l(o.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${l(o.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${l(o.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${l(o.valid_until||xt(U(),15))}"></div>`:"";D({title:i?`Edit ${s}`:`New ${s}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${l((i==null?void 0:i.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${l((i==null?void 0:i.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${l((i==null?void 0:i.record_date)||U())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${l((i==null?void 0:i.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((i==null?void 0:i.amount)||0)}"></div>
          </div>
          ${w()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(g=>`<option ${((i==null?void 0:i.status)||"Active")===g?"selected":""}>${g}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${l((i==null?void 0:i.notes)||"")}</textarea></div>
          ${i?`
            <div class="row-2" style="margin-bottom:8px">
              <button type="button" class="btn btn-outline btn-sm" id="modPrintBtn">Preview / PDF</button>
              <button type="button" class="btn btn-outline btn-sm" id="modWaBtn">WhatsApp</button>
            </div>
            ${n==="proforma-invoices"?'<button type="button" class="btn btn-dark btn-sm" style="width:100%;margin-bottom:8px" id="modConvertProformaBtn">Convert to Tax Invoice</button>':""}
          `:""}
          <div class="row-2">
            ${i?'<button type="button" class="btn btn-danger" id="modDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="modCancelBtn">Cancel</button>'}
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>`,onOpen:()=>{const g=document.getElementById("modCancelBtn");if(g&&(g.onclick=P),document.getElementById("modLinkCustBtn").onclick=()=>ht({title:"Pick Customer",items:v,labelFn:y=>y.name,subFn:y=>y.gstin||y.phone||y.state||"",onSelect:y=>{document.getElementById("modPartyInp").value=y.name}}),document.getElementById("modLinkInvBtn").onclick=()=>ht({title:"Link Existing Invoice",items:p,labelFn:y=>`${y.number} · ${y.customer_name||"Customer"}`,subFn:y=>`${L(y.invoice_date)} · ${S(y.grand_total)}`,onSelect:y=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${s} - ${y.number}`),document.getElementById("modPartyInp").value=y.customer_name||"",document.getElementById("modAmtInp").value=Number(y.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=y.number);const $=document.querySelector('#modRecForm input[name="linked_invoice"]');$&&($.value=y.number)}}),i){document.getElementById("modPrintBtn").onclick=()=>{const $={number:i.doc_number||`${n.toUpperCase()}-${i.id}`,invoice_date:i.record_date,customer_name:i.party_name||"Party",taxable_total:i.amount,grand_total:i.amount,notes:i.notes,items:[{product_name:i.title||s,quantity:1,unit:"NOS",rate:i.amount,total:i.amount}]};bt(et($,b,s),$.number)},document.getElementById("modWaBtn").onclick=()=>{Gt(`${s}: ${i.title||i.doc_number}
Party: ${i.party_name||"-"}
Date: ${L(i.record_date)}
Amount: ${S(i.amount)}
- ${b.name||"Nest Books"}`)};const y=document.getElementById("modConvertProformaBtn");y&&(y.onclick=async()=>{var E,F;const $=v.find(A=>(A.name||"").toLowerCase()===(i.party_name||"").toLowerCase())||v[0],f=(F=(E=t.boot)==null?void 0:E.products)==null?void 0:F[0];if(!$||!f)return k("Ensure at least 1 customer and 1 product exist");const _=await B("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:$.id,invoice_type:"Tax",invoice_date:U(),notes:`Converted from Proforma ${i.doc_number||i.title}`,items:[{product_id:f.id,quantity:1,rate:Number(i.amount||f.sale_price||0),gst_rate:Number(f.gst_rate??18)}]})});await B(`/api/module-records/${i.id}`,{method:"PUT",body:JSON.stringify({...i,status:"Completed"})}),P(),k(`Converted to Tax Invoice ${_.number}`),r()})}const N=document.getElementById("modRecForm");N.onsubmit=async y=>{y.preventDefault();const $=Object.fromEntries(new FormData(N).entries()),f=["title","doc_number","record_date","party_name","amount","status","notes"],_={};Object.entries($).forEach(([F,A])=>{f.includes(F)||(_[F]=A)});const E={module_key:n,title:$.title,doc_number:$.doc_number,record_date:$.record_date,party_name:$.party_name,amount:Number($.amount||0),status:$.status,notes:$.notes,data:_};i?await B(`/api/module-records/${i.id}`,{method:"PUT",body:JSON.stringify(E)}):await B("/api/module-records",{method:"POST",body:JSON.stringify(E)}),P(),k(`${s} saved`),r()};const x=document.getElementById("modDelBtn");x&&(x.onclick=async()=>{await B(`/api/module-records/${i.id}`,{method:"DELETE"}),P(),k("Moved to Restore Deleted Docs"),r()})}})}r()}async function Ce(e,t,n="customer",s="Payment Receipts"){const a=n==="customer",d=a?"Payment Receipt":s,r=t.getScreenState?t.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let c=r.q||"",m=r.dateRange||"all",i=!!r.showFilters;const b=()=>{var v;return(v=t.setScreenState)==null?void 0:v.call(t,`pay:${n}`,{q:c,dateRange:m,showFilters:i})};async function o(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(d)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const v=await B(`/api/payments?party_type=${n}`);p(v)}function p(v){const w=v.filter(N=>!(!Nt(N.payment_date,m)||c&&!String((N.party_name||"")+(N.reference||"")+(N.payment_mode||N.mode||"")).toLowerCase().includes(c.toLowerCase()))),u=!v.length&&!c&&m==="all";e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${l(d)}</h1></div>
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

        ${i?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Rt.map(N=>`<button type="button" class="filter-chip ${m===N.id?"active":""}" data-pdr="${N.id}">${N.label}</button>`).join("")}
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
            <div style="font-size:14px;color:#64748b;margin-top:4px">${a?"Create New Payment Receipt":"Record New Payment"}</div>
            <button type="button" class="btn btn-primary" id="payEmptyCreateBtn" style="margin-top:20px;padding:12px 26px;border-radius:999px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>+</span><span>${a?"Create New Receipt":"Create New Payment"}</span>
            </button>
          </div>
        `:w.length?w.map(N=>`
          <div class="ref-inv-card pay-row-card" data-id="${N.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${l(N.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${N.reference?`#${l(N.reference)} · `:""}${L(N.payment_date)} · ${l(N.payment_mode||N.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${a?"#16a34a":"#dc2626"}">${S(N.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>t.back();const h=()=>a?t.navigate("receipt-create"):pt(n,{},o,t);document.getElementById("pAddBtn").onclick=h;const g=document.getElementById("payEmptyCreateBtn");g&&(g.onclick=h),document.getElementById("payFilterToggleBtn").onclick=()=>{i=!i,b(),p(v)},document.getElementById("paySearchInp").oninput=N=>{c=N.target.value,b(),p(v)},document.querySelectorAll("[data-pdr]").forEach(N=>{N.onclick=()=>{m=N.dataset.pdr,b(),p(v)}}),document.querySelectorAll(".pay-row-card").forEach(N=>{N.onclick=()=>{var E;const x=w.find(F=>String(F.id)===N.dataset.id);if(!x)return;const y=x.payment_mode||x.mode||"Cash",$=((E=t.boot)==null?void 0:E.business)||{},f={number:x.reference||`REC-${x.id}`,invoice_date:x.payment_date,customer_name:x.party_name,taxable_total:x.amount,grand_total:x.amount,items:[{product_name:`${a?"Payment Receipt":"Payment"} (${y})${x.reference?` · ${x.reference}`:""}`,quantity:1,unit:"NOS",rate:x.amount,total:x.amount}]},_=et(f,$,d);D({title:`${a?"Payment Receipt":"Payment Voucher"} #${x.reference||x.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${l(x.party_name||"-")}</div>
              <div class="text-xs muted">${L(x.payment_date)} · Mode: ${l(y)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${S(x.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>bt(_,f.number),document.getElementById("pRecWaBtn").onclick=()=>at({html:_,filename:_t("payment_receipt",f.number,x.party_name||$.name),title:`${d} ${f.number}`,text:$t(x.party_name||$.name,$.name),preferWhatsApp:!0})}})}})}o()}async function ya(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>t.back();const s=await B("/api/sales-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(a.customer_name)}</div><div class="text-xs muted">${l(a.number)} · ${L(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(a.grand_total)}</div><span class="${mt(a.status)}">${l(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${a.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>t.back(),document.getElementById("soAddBtn").onclick=()=>fa(n,t),e.querySelectorAll(".so-conv").forEach(a=>{a.onclick=async()=>{await B(`/api/sales-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),k("Converted to Invoice"),await t.reloadBoot(),n()}}),e.querySelectorAll(".so-del").forEach(a=>{a.onclick=async()=>{await B(`/api/sales-orders/${a.dataset.id}`,{method:"DELETE"}),k("Moved to trash"),n()}})}n()}function fa(e,t){var r,c,m;const n=((r=t.boot)==null?void 0:r.customers)||[],s=((c=t.boot)==null?void 0:c.products)||[],a={customer_id:((m=n[0])==null?void 0:m.id)||"",order_date:U(),due_date:xt(U(),10),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].sale_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function d(){D({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(i=>`<option value="${i.id}" ${String(i.id)===String(a.customer_id)?"selected":""}>${l(i.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${a.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${a.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((i,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${l(i.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${b}" type="number" step="0.01" min="0.01" value="${i.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${i.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=i=>{a.customer_id=i.target.value},document.getElementById("soDate").onchange=i=>{a.order_date=i.target.value},document.getElementById("soDue").onchange=i=>{a.due_date=i.target.value},document.getElementById("soAddItemBtn").onclick=()=>ht({title:"Add Product",items:s,labelFn:i=>i.name,subFn:i=>`${S(i.sale_price||0)} · Stock ${Number(i.current_stock??0)}`,onSelect:i=>{a.items.push({product_id:i.id,product_name:i.name,quantity:1,rate:Number(i.sale_price||0),gst_rate:Number(i.gst_rate??18)}),d()}}),document.querySelectorAll(".so-rem").forEach(i=>{i.onclick=()=>{a.items.length>1&&(a.items.splice(Number(i.dataset.idx),1),d())}}),document.querySelectorAll(".so-qty").forEach(i=>{i.oninput=()=>{a.items[Number(i.dataset.idx)].quantity=Number(i.value||1)}}),document.querySelectorAll(".so-rate").forEach(i=>{i.oninput=()=>{a.items[Number(i.dataset.idx)].rate=Number(i.value||0)}}),document.getElementById("soForm").onsubmit=async i=>{i.preventDefault(),await B("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(a.customer_id),order_date:a.order_date,due_date:a.due_date,items:a.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),P(),k("Sales Order saved"),e()}}})}d()}function ga(e=""){const t=String(e||"").split(",").map(a=>a.trim()).filter(Boolean);let n="",s="";if(t.length&&/\b\d{6}\b/.test(t[t.length-1])){const a=t[t.length-1].match(/(\d{6})/);a&&(n=a[1])}return t.length>=2&&(s=t[t.length-1].replace(/[-\s]*\d{6}/,"").trim()||t[t.length-2]||""),{city:s,pincode:n}}async function ha(e,t,n={}){var x;const s=((x=t.boot)==null?void 0:x.business)||{},a=n.editId||null,d=n.invoiceType||"Tax";let r=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,c=!1,m=!0,i=null;const b={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:U(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let o={invoice_type:d,retail_prefix:"",customer_id:"",number:"",invoice_date:U(),due_date:d==="Retail"?U():xt(U(),15),place_of_supply:s.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:d==="Retail"?"This is an electronically generated document.":s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:"",payment_status:d==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:d==="Retail"?"Cash":"UPI",extra:b,items:[]};function p(y){var f,_,E;const $=(((f=t.boot)==null?void 0:f.customers)||[]).find(F=>String(F.id)===String(y));$&&(o.customer_gstin=$.gstin||"",o.billing_address=$.billing_address||"",o.shipping_address=$.shipping_address||$.billing_address||"",o.place_of_supply=$.state||((E=(_=t.boot)==null?void 0:_.business)==null?void 0:E.state)||"Andhra Pradesh")}if(a)try{const y=await B(`/api/invoices/${a}`);o={...o,invoice_type:y.invoice_type||"Tax",customer_id:y.customer_id,number:y.number||"",invoice_date:y.invoice_date||U(),due_date:y.due_date||xt(U(),15),place_of_supply:y.place_of_supply||s.state||"Andhra Pradesh",billing_address:y.billing_address||y.customer_address||"",shipping_address:y.shipping_address||"",customer_gstin:y.customer_gstin||"",cash_discount:Number(y.cash_discount||0),additional_charges:Number(y.additional_charges||0),round_off_auto:Number(y.round_off||0)!==0,terms_conditions:y.terms_conditions||s.terms_conditions||o.terms_conditions,notes:y.notes||"",include_signature:y.include_signature!==0,attachment_url:y.attachment_url||"",payment_status:y.status||"Unpaid",items:(y.items||[]).map($=>({product_id:$.product_id,name:$.product_name||"",hsn_sac:$.hsn_sac||"",quantity:Number($.quantity||1),unit:$.unit||"PCS",rate:Number($.rate||0),discount_rate:Number($.discount_rate||0),gst_rate:Number($.gst_rate||0)}))}}catch(y){k(y.message)}function v(){var j;const y=((j=t.boot)==null?void 0:j.business)||s,$=(o.place_of_supply||y.state)&&y.state&&o.place_of_supply!==y.state;let f=0,_=0,E=0,F=0,A=0,M=0;const q=o.items.map(nt=>{const Bt=Number(nt.quantity||0),rt=Number(nt.rate||0),G=Number(nt.discount_rate||0),W=Number(nt.gst_rate||0),Y=o.tax_inclusive&&W>0?rt/(1+W/100):rt,K=Bt*Y,X=K*(G/100),J=Math.max(0,K-X),dt=J*(W/100),ft=$?dt:0,ye=$?0:dt/2,fe=$?0:dt/2;return f+=K,_+=X,E+=J,F+=ye,A+=fe,M+=ft,{...nt,effective_rate:Number(Y.toFixed(4)),taxable_amount:J,cgst:ye,sgst:fe,igst:ft,total:J+dt}}),C=E+F+A+M-Number(o.cash_discount||0)+Number(o.additional_charges||0),I=o.round_off_auto?Math.round(C)-C:0,H=Math.max(0,C+I);return{interState:$,subtotal:f,discountTotal:_,taxable:E,cgst:F,sgst:A,igst:M,roundOff:I,grand:H,computedItems:q}}function w(y){const $=o.items[y];$&&D({title:`Edit ${$.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${$.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${Zt.map(f=>`<option ${f===$.unit?"selected":""}>${f}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${$.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${$.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${qt.map(f=>`<option value="${f}" ${Number($.gst_rate)===f?"selected":""}>${f}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l($.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=f=>{f.preventDefault();const _=Object.fromEntries(new FormData(f.target).entries());o.items[y]={...$,quantity:Number(_.quantity||1),unit:_.unit,rate:Number(_.rate||0),discount_rate:Number(_.discount_rate||0),gst_rate:Number(_.gst_rate||0),hsn_sac:_.hsn_sac},P(),u()}}})}function u(){var A,M;if(o.invoice_type==="Retail"){g();return}const y=((A=t.boot)==null?void 0:A.business)||{},$=((M=t.boot)==null?void 0:M.customers)||[],f=v(),_=$.find(q=>String(q.id)===String(o.customer_id)),E=o.invoice_type==="Retail"?"Retail Invoice":o.invoice_type==="Proforma"?"Proforma Invoice":o.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",F=o.invoice_type==="Proforma";e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${a?F?"Edit Proforma Invoice":"Edit Invoice":F?"Create Proforma Invoice":"Create Invoice"}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      <div class="ref-type-bar">
        <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
          <span>${l(E)}</span>
          <span style="font-size:13px">▾</span>
        </button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">Invoice No: <strong style="color:#31398c">${l(o.number||"Auto")}</strong></div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${L(o.invoice_date)}</span>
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
              ${o.shipping_address?"✓ Dispatch Address":"+ Dispatch Address"}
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
                <strong style="font-size:15px;color:#111827">${l(_.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${_.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${l(_.gstin)}</div>`:""}
              ${o.billing_address?`<div class="text-xs muted" style="margin-top:2px">${l(o.billing_address)}</div>`:""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${l(o.place_of_supply)}</div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">+ Select Buyer</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${o.items.length?`(${o.items.length})`:""}</span>
            </div>
            ${o.items.length?`<label class="text-xs muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="invTaxIncChk" ${o.tax_inclusive?"checked":""}> Tax Incl.</label>`:""}
          </div>

          ${f.computedItems.map((q,C)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${l(q.name)}</strong>
                <strong style="font-size:14px;color:#111827">${S(q.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${q.quantity} ${l(q.unit)} × ${S(q.rate)} · GST ${q.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${C}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${C}" style="color:#dc2626">Remove</button>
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
              ${Number(o.record_payment_amount||0)>0?`✓ Received ${S(o.record_payment_amount)} (${l(o.record_payment_mode)})`:"+ Receive Payment"}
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
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${o.extra.vehicle_no||o.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${o.extra.additional_fields.map((q,C)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${l(q.label)}:</strong> ${l(q.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${C}" style="color:#dc2626">✕</button>
                </div>
              `).join("")}
              <button type="button" id="optAddFieldBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:600;font-size:13px;padding-left:6px">
                <span style="background:#31398c;color:#fff;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:14px">+</span>
                <span>Add Fields</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📄</span><span style="font-size:15px">Other Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optOtherBtn">${o.cash_discount||o.additional_charges||o.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🏦</span><span style="font-size:15px">Bank Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${y.bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <button type="button" class="ref-terms-box" id="optTermsBoxBtn" style="width:100%;text-align:left">
                <span style="flex:1;white-space:pre-line">${l(o.terms_conditions.split(`
`).slice(0,2).join(`
`))}</span>
                <span>▾</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>✍</span><span style="font-size:15px">Signature and Stamp</span></div>
              <button type="button" class="btn-pill-indigo" id="optSigBtn">${o.include_signature?"Enabled":"+ Add"}</button>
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
          ${a?F?"Update Proforma Invoice":"Update Invoice":F?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,h()}function h(){document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("invGearBtn").onclick=()=>{var F;const f=v(),_=(((F=t.boot)==null?void 0:F.customers)||[]).find(A=>String(A.id)===String(o.customer_id)),E={number:o.number||"INV1",invoice_date:o.invoice_date,due_date:o.due_date,invoice_type:o.invoice_type,customer_name:(_==null?void 0:_.name)||"Sample Buyer",billing_address:o.billing_address||(_==null?void 0:_.billing_address)||"",customer_gstin:o.customer_gstin||(_==null?void 0:_.gstin)||"",customer_phone:(_==null?void 0:_.phone)||"",customer_state:o.place_of_supply,taxable_total:f.taxable,cgst_total:f.cgst,sgst_total:f.sgst,igst_total:f.igst,grand_total:f.grand,terms_conditions:o.terms_conditions,include_signature:o.include_signature?1:0,items:f.computedItems.map(A=>({product_name:A.name,hsn_sac:A.hsn_sac,quantity:A.quantity,unit:A.unit,rate:A.rate,discount_rate:A.discount_rate,gst_rate:A.gst_rate,total:A.total}))};xa(t,E,o,()=>u())},document.getElementById("invTypePickBtn").onclick=()=>{D({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(f=>{f.onclick=()=>{var _;if(o.invoice_type=f.dataset.picktype,o.invoice_type==="Retail"){const E=(((_=t.boot)==null?void 0:_.customers)||[]).find(F=>/cash|walk[-\s]?in/i.test(F.name||""));E&&!o.customer_id&&(o.customer_id=E.id,p(E.id)),o.payment_status="Paid"}P(),u()}})}})},document.getElementById("invMetaBlockBtn").onclick=()=>{D({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${l(o.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(f=>`<option ${o.payment_status===f?"selected":""}>${f}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${l(o.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${l(o.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${Ct.map(f=>`<option ${f===o.place_of_supply?"selected":""}>${l(f)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=f=>{f.preventDefault();const _=Object.fromEntries(new FormData(f.target).entries());o.number=_.number,o.payment_status=_.payment_status,o.invoice_date=_.invoice_date,o.due_date=_.due_date,o.place_of_supply=_.place_of_supply,P(),u()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>wt(t,()=>u()),document.getElementById("invDispatchBtn").onclick=()=>{D({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${l(o.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${l(o.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=f=>{f.preventDefault(),o.billing_address=f.target.billing.value,o.shipping_address=f.target.shipping.value,P(),u()}}})},document.getElementById("selectBuyerBtn").onclick=()=>Dt(t,f=>{o.customer_id=f.id,p(f.id),u()}),document.getElementById("addItemOverlayBtn").onclick=()=>Jt(t,o.items,f=>{o.items=f,u()});const y=document.getElementById("invTaxIncChk");y&&(y.onchange=f=>{o.tax_inclusive=f.target.checked,u()}),document.querySelectorAll(".edit-line-btn").forEach(f=>{f.onclick=()=>w(Number(f.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(f=>{f.onclick=()=>{o.items.splice(Number(f.dataset.idx),1),u()}});const $=document.getElementById("recPaySheetBtn");$&&($.onclick=()=>{const f=v().grand;D({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${l(o.record_payment_amount||(f?f.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(_=>`<option ${o.record_payment_mode===_?"selected":""}>${_}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=_=>{_.preventDefault();const E=Number(_.target.amount.value||0);o.record_payment_amount=E>0?String(E):"",o.record_payment_mode=_.target.mode.value,E>=f&&f>0?o.payment_status="Paid":E>0&&(o.payment_status="Partial"),P(),u()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{m=!m,u()},m&&(document.getElementById("optTransportBtn").onclick=()=>{D({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${l(o.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${l(o.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${l(o.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${o.extra.reverse_charge==="No"?"selected":""}>No</option><option ${o.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=f=>{f.preventDefault();const _=Object.fromEntries(new FormData(f.target).entries());o.extra={...o.extra,..._},P(),u()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{D({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=f=>{f.preventDefault(),o.extra.additional_fields.push({label:f.target.label.value,value:f.target.value.value}),P(),u()}}})},document.querySelectorAll(".rem-add-field").forEach(f=>{f.onclick=()=>{o.extra.additional_fields.splice(Number(f.dataset.i),1),u()}}),document.getElementById("optOtherBtn").onclick=()=>{D({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${o.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${o.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${o.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${l(o.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=f=>{f.preventDefault(),o.cash_discount=Number(f.target.cash_discount.value||0),o.additional_charges=Number(f.target.additional_charges.value||0),o.round_off_auto=f.target.round_off.checked,o.notes=f.target.notes.value,P(),u()}}})},document.getElementById("optBankBtn").onclick=()=>{var _;const f=((_=t.boot)==null?void 0:_.business)||{};D({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${l(f.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${l(f.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async E=>{E.preventDefault(),await B("/api/business",{method:"PUT",body:JSON.stringify({...f,bank_details:E.target.bank_details.value,upi_id:E.target.upi_id.value})}),await t.reloadBoot(),P(),k("Bank details saved"),u()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{D({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${l(o.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=f=>{f.preventDefault(),o.terms_conditions=f.target.terms.value,P(),u()}}})},document.getElementById("optSigBtn").onclick=()=>{D({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${o.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=f=>{o.include_signature=f.target.checked,u()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const f=v();D({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${S(f.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${S(f.taxable)}</strong></div>
          ${f.interState?`<div class="list-row"><span>IGST</span><strong>${S(f.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${S(f.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${S(f.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${S(f.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${S(f.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>N()}function g(){var M,q;const y=((M=t.boot)==null?void 0:M.business)||{},$=((q=t.boot)==null?void 0:q.customers)||[],f=v(),_=$.find(C=>String(C.id)===String(o.customer_id)),E=Number((f.cgst+f.sgst+f.igst).toFixed(2)),F=C=>Number(C||0).toFixed(2),A=C=>Number(C||0)%1===0?String(Number(C||0)):Number(C||0).toFixed(2);if(e.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${i?"Retail Invoice":a?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
          ${i?"Update":a?"Save":"Create"}
        </button>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${l(o.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${l(o.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${l(o.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${i?"86px":"24px"}">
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
        ${o.items.map((C,I)=>{const H=Number(C.quantity||0)*Number(C.rate||0)*(1-Number(C.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${l(C.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${I}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${I}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${A(C.quantity)} x ${A(C.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${A(H)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${o.items.length>0||i?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${F(f.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${F(f.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${F(E)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${F(E)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${F(f.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${l(o.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${l(o.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${l(o.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${l(o.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${l(o.terms_conditions)}">
        </div>
      </div>

      ${i?`
        <div class="ret-bottom-bar5">
          <button type="button" class="ret-bar-item" id="retBarPreview"><span style="font-size:18px">📄</span><span>Preview</span></button>
          <button type="button" class="ret-bar-item" id="retBarSend"><span style="font-size:18px">✉️</span><span>Send</span></button>
          <button type="button" class="ret-bar-item" id="retBarShare"><span style="font-size:18px">🔗</span><span>Share</span></button>
          <button type="button" class="ret-bar-item" id="retBarDownload"><span style="font-size:18px">⬇️</span><span>Download</span></button>
          <button type="button" class="ret-bar-item" id="retBarPrint"><span style="font-size:18px">🖨</span><span>Print</span></button>
        </div>
      `:""}
    `,document.getElementById("invFormBackBtn").onclick=()=>t.back(),document.getElementById("retDateInp").onchange=C=>{o.invoice_date=C.target.value},document.getElementById("retPrefixInp").oninput=C=>{o.retail_prefix=C.target.value},document.getElementById("retNoInp").oninput=C=>{o.number=C.target.value},document.getElementById("retEditBizBtn").onclick=()=>wt(t,()=>u()),document.getElementById("retAddBuyerBtn").onclick=()=>wa(t,C=>{o.customer_id=C.id,p(C.id),u()}),document.getElementById("retPickBuyerListBtn").onclick=()=>Dt(t,C=>{o.customer_id=C.id,p(C.id),u()}),document.getElementById("retAddProdBtn").onclick=()=>Jt(t,o.items,C=>{o.items=C,u()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(C=>{C.onclick=()=>w(Number(C.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(C=>{C.onclick=()=>{o.items.splice(Number(C.dataset.idx),1),u()}}),document.getElementById("retOptF1").oninput=C=>{o.extra.opt_f1=C.target.value},document.getElementById("retOptV1").oninput=C=>{o.extra.opt_v1=C.target.value},document.getElementById("retOptF2").oninput=C=>{o.extra.opt_f2=C.target.value},document.getElementById("retOptV2").oninput=C=>{o.extra.opt_v2=C.target.value},document.getElementById("retTermsInp").oninput=C=>{o.terms_conditions=C.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>N(),i){const C=i,I=et(C,y,"Retail Invoice"),H=_t("retail_invoice",C.number,C.customer_name||y.name),j=$t(C.customer_name||y.name,y.name);document.getElementById("retBarPreview").onclick=()=>Qt(C.id,t),document.getElementById("retBarSend").onclick=()=>at({html:I,filename:H,title:`Retail Invoice ${C.number}`,text:j,phone:C.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>at({html:I,filename:H,title:`Retail Invoice ${C.number}`,text:j,phone:C.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>at({html:I,filename:H,title:`Retail Invoice ${C.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>bt(I,C.number)}}async function N(){var $,f;if(c)return;if(!o.customer_id&&o.invoice_type==="Retail"){const _=(($=t.boot)==null?void 0:$.customers)||[],E=_.find(F=>/cash|walk[-\s]?in/i.test(F.name||""))||_[0];E&&(o.customer_id=E.id)}if(!o.customer_id){k("Select a Buyer first");return}if(!o.items.length){k("Add at least one item");return}c=!0;const y=document.getElementById("saveInvoiceBtn");y&&(y.disabled=!0,y.textContent="Saving...");try{const _=v(),E=[o.extra.opt_f1&&o.extra.opt_v1?`${o.extra.opt_f1}: ${o.extra.opt_v1}`:"",o.extra.opt_f2&&o.extra.opt_v2?`${o.extra.opt_f2}: ${o.extra.opt_v2}`:""].filter(Boolean),F=[o.notes,o.extra.vehicle_no?`Vehicle: ${o.extra.vehicle_no}`:"",o.extra.challan_no?`Challan: ${o.extra.challan_no}`:"",...E,...o.extra.additional_fields.map(I=>`${I.label}: ${I.value}`)].filter(Boolean).join(" | ");let A=o.number.trim();A&&o.retail_prefix.trim()&&!A.startsWith(o.retail_prefix.trim())&&(A=`${o.retail_prefix.trim()}${A}`);const M={customer_id:Number(o.customer_id),number:A||void 0,invoice_date:o.invoice_date,due_date:o.due_date,place_of_supply:o.place_of_supply,invoice_type:o.invoice_type,billing_address:o.billing_address,shipping_address:o.shipping_address,customer_gstin:o.customer_gstin,cash_discount:Number(o.cash_discount||0),additional_charges:Number(o.additional_charges||0),round_off:Number(_.roundOff.toFixed(2)),terms_conditions:o.terms_conditions,notes:F,attachment_url:o.attachment_url||null,include_signature:o.include_signature?1:0,status:o.payment_status,client_request_id:r,record_payment_amount:o.record_payment_amount?Number(o.record_payment_amount):0,record_payment_mode:o.record_payment_mode,items:_.computedItems.map(I=>({product_id:Number(I.product_id),hsn_sac:I.hsn_sac,quantity:Number(I.quantity||1),unit:I.unit,rate:Number(I.effective_rate||0),discount_rate:Number(I.discount_rate||0),gst_rate:Number(I.gst_rate||0)}))},q=a||(i==null?void 0:i.id)||null;let C=q;if(q)await B(`/api/invoices/${q}`,{method:"PUT",body:JSON.stringify(M)}),k("Invoice updated");else{const I=await B("/api/invoices",{method:"POST",body:JSON.stringify(M)});C=I.id,I.number&&(o.number=I.number)}if(await t.reloadBoot(),o.invoice_type==="Retail"&&C)i=await B(`/api/invoices/${C}`),u(),_a(i,((f=t.boot)==null?void 0:f.business)||{});else if(C){k("Invoice saved — opening PDF Draft");const I=o.invoice_type==="Proforma"?"module-proforma":"invoices";await Qt(C,t,{onDone:()=>t.navigate(I)})}else t.navigate(o.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(_){k(_.message)}finally{c=!1,y&&(y.disabled=!1,y.textContent=o.invoice_type==="Retail"?i?"Update":a?"Save":"Create":a?"Update Invoice":"Save Invoice")}}u()}function xa(e,t,n,s){var b;const a=((b=e.boot)==null?void 0:b.business)||{};let d=localStorage.getItem("nb_invoice_template")||"Classic";const r={optional:!0,primary:!0,doc:!0,pdf:!0},c=document.createElement("div");c.className="ref-overlay-page";function m(o,p){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${o}" ${p?"checked":""}><span class="slider"></span></label>`}function i(){const o=ve(),p=t.invoice_type==="Proforma"?"Proforma Invoice":t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",v=(t.items||[]).length>0,w={...t,number:t.number||"INV-1",customer_name:v?t.customer_name:"Sample Buyer Enterprises",billing_address:v?t.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:v?t.customer_gstin:"37AABCU9603R1ZM",taxable_total:v?t.taxable_total:2375,cgst_total:v?t.cgst_total:213.75,sgst_total:v?t.sgst_total:213.75,grand_total:v?t.grand_total:2802.5,include_signature:o.show_signature?1:0,items:v?t.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},u=et(w,a,p,d);c.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Invoice Settings</h2>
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
            <strong style="font-size:16px;color:#1e293b">Invoice PDF</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${[["Classic","#dbeafe","1px solid #1e293b","TAX INVOICE"],["Tally","#fff","1px solid #111827","TALLY GRID"],["Clean","#fff","none","CLEAN"],["Detailed","#dbeafe","1px solid #1e3a8a","DETAILED"]].map(([x,y,$,f])=>`
              <button type="button" class="is-tpl-card" data-tpl="${x}" style="text-align:center;background:#fff;border:2px solid ${d===x?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${y};padding:3px 4px;border-bottom:${$==="none"?"1.5px solid #1e3a8a":$}">${f}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${$==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${x==="Tally"||x==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${x==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${d===x?"#31398c":"#334155"}">${x}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- 3 Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px">
          ${[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]].map(([x,y,$])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${x}</span>
                ${m($,o[$])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${y}</div>
            </div>
          `).join("")}
        </div>

        <!-- Optional Details -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="optional" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Optional Details</span><span>${r.optional?"⌃":"⌄"}</span>
          </button>
          ${r.optional?`
            <div style="margin-top:10px">
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([x,y,$])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${x}</span><span>${y}</span></span>
                  ${m($,o[$])}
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
            <span>Primary Details</span><span>${r.primary?"⌃":"⌄"}</span>
          </button>
          ${r.primary?`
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
            <span>Document Settings</span><span>${r.doc?"⌃":"⌄"}</span>
          </button>
          ${r.doc?`
            <div style="margin-top:8px">
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([x,y])=>`
                <div class="list-row" style="padding:10px 0"><span>${x}</span>${m(y,o[y])}</div>
              `).join("")}
              <button type="button" class="list-row is-prim-row" data-act="prefix" style="padding:10px 0"><span>Prefix Management</span><span>›</span></button>
              <div class="list-row" style="padding:10px 0"><span>Notes</span>${m("doc_notes",o.doc_notes)}</div>
              <div class="list-row" style="padding:10px 0;border-bottom:none"><span>Receiver Signature</span>${m("receiver_signature",o.receiver_signature)}</div>
            </div>
          `:""}
        </div>

        <!-- PDF Settings -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="pdf" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>PDF Settings</span><span>${r.pdf?"⌃":"⌄"}</span>
          </button>
          ${r.pdf?`
            <div style="margin-top:8px">
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([x,y,$])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${x}</span>
                    ${$?`<button type="button" class="is-edit-pdf-txt" data-ek="${$}" data-lbl="${x}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${m(y,o[y])}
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
      </div>`;const h=c.querySelector("#isPreviewScaler"),g=c.querySelector("#isPreviewFrame");if(g&&h){const x=h.clientWidth||window.innerWidth-40,y=Math.min(.48,x/794);g.style.transform=`scale(${y})`,h.style.height=`${Math.round(1070*y)}px`,g.onload=()=>{var $,f;try{const _=(f=($=g.contentDocument)==null?void 0:$.body)==null?void 0:f.scrollHeight;_&&(g.style.height=`${_+20}px`,h.style.height=`${Math.round((_+16)*y)}px`)}catch{}},g.srcdoc=u}c.querySelector("#isBackBtn").onclick=()=>{c.remove(),s&&s()},c.querySelector("#isHelpBtn").onclick=()=>Tt(),c.querySelector("#isGetItBtn").onclick=()=>wt(e,()=>i()),c.querySelectorAll(".is-tpl-card").forEach(x=>{x.onclick=()=>{d=x.dataset.tpl,localStorage.setItem("nb_invoice_template",d),k(`${d} Invoice template selected`),i()}}),c.querySelectorAll(".is-sec-toggle").forEach(x=>{x.onclick=()=>{r[x.dataset.sec]=!r[x.dataset.sec],i()}}),c.querySelectorAll(".is-cfg-chk").forEach(x=>{x.onchange=y=>{const $=x.dataset.cfg,f=y.target.checked;Pe({[$]:f}),$==="doc_round_off"&&(n.round_off_auto=f),$==="doc_tax_inclusive"&&(n.tax_inclusive=f),$==="show_signature"&&(n.include_signature=f),i()}});const N=c.querySelector("#isAddFieldsBtn");N&&(N.onclick=()=>{const x=window.prompt("Custom Field Name (e.g. PO Number)");if(!x)return;const y=window.prompt(`Default value for ${x}:`)||"";n.extra.additional_fields.push({label:x.trim(),value:y.trim()}),k(`Added field ${x}`)}),c.querySelectorAll(".is-prim-row").forEach(x=>{x.onclick=()=>{const y=x.dataset.act;if(y==="company")return wt(e,()=>i());if(y==="party")return Dt(e,()=>i());if(y==="items")return Jt(e,n.items,$=>{n.items=$,i()});k("Configured in Invoice Form")}}),c.querySelectorAll(".is-edit-pdf-txt").forEach(x=>{x.onclick=()=>{const y=x.dataset.ek,$=o[y]||"",f=window.prompt(`Edit ${x.dataset.lbl}`,$);f!==null&&(Pe({[y]:f.trim()}),i())}}),c.querySelector("#isRenameLabelsBtn").onclick=()=>k("Custom labels follow active template"),c.querySelector("#isResetDefaultBtn").onclick=()=>{ca(),d="Classic",localStorage.setItem("nb_invoice_template","Classic"),k("Invoice settings reset to default"),i()}}document.body.appendChild(c),i()}function wt(e,t){var m;const n={...((m=e.boot)==null?void 0:m.business)||{}},s=ga(n.address||"");let a=n.logo_url||"",d=[];const r=document.createElement("div");r.className="ref-overlay-page";function c(){const i=Ht(a);r.innerHTML=`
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
            ${i?`<img src="${l(i)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${d.map((b,o)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${l(b.label)}:</strong> ${l(b.value)}</span><button type="button" data-re="${o}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>r.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const b=await me();if(!b)return;a=(await B("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:b.dataBase64,folder:"logos",filename:b.filename})})).url,k("Logo uploaded"),c()},document.getElementById("bzAddFieldBtn").onclick=()=>{const b=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!b)return;const o=window.prompt(`Value for ${b}`)||"";d.push({label:b,value:o}),c()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const b=document.getElementById("bzAddr").value.trim(),o=document.getElementById("bzCity").value.trim(),p=document.getElementById("bzPin").value.trim();let v=b;o&&!b.toLowerCase().includes(o.toLowerCase())&&(v=[v,o].filter(Boolean).join(", ")),p&&!v.includes(p)&&(v=[v,p].filter(Boolean).join(" - ")),await B("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:v,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:a})}),await e.reloadBoot(),r.remove(),k("Business details saved"),t&&t()}}document.body.appendChild(r),c()}function Dt(e,t){let n="",s=!1,a="all",d=[];try{d=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{d=[]}const r=document.createElement("div");r.className="ref-overlay-page";function c(){var b;const m=((b=e.boot)==null?void 0:b.customers)||[],i=m.filter(o=>{if(s&&!d.includes(o.id)||a==="gst"&&!o.gstin||a==="unreg"&&o.gstin)return!1;if(n.trim()){const p=n.toLowerCase();return((o.name||"")+" "+(o.gstin||"")+" "+(o.phone||"")).toLowerCase().includes(p)}return!0});r.innerHTML=`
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

        ${i.length?i.map(o=>{const p=d.includes(o.id),v=[o.billing_address,o.city,o.state,o.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${o.id}">
            <div class="ref-party-card-head">
              <span>${l(o.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${o.id}" style="font-size:16px">${p?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${v?l(v):"<span>⭐ No address available</span>"}
              ${o.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${l(o.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>r.remove(),document.getElementById("plSearchInp").oninput=o=>{n=o.target.value,c()},document.getElementById("plFavBtn").onclick=()=>{s=!s,c()},document.getElementById("plViewBtn").onclick=()=>{a=a==="all"?"gst":a==="gst"?"unreg":"all",c()},document.getElementById("plImportBtn").onclick=()=>de(e,()=>c()),document.getElementById("plNewBtn").onclick=()=>de(e,o=>{var v;const p=(((v=e.boot)==null?void 0:v.customers)||[]).find(w=>String(w.id)===String(o));p?(r.remove(),t(p)):c()}),r.querySelectorAll(".pl-star-btn").forEach(o=>{o.onclick=p=>{p.stopPropagation();const v=Number(o.dataset.cid);d=d.includes(v)?d.filter(w=>w!==v):[...d,v],localStorage.setItem("nb_fav_parties",JSON.stringify(d)),c()}}),r.querySelectorAll(".ref-party-card").forEach(o=>{o.onclick=()=>{const p=m.find(v=>String(v.id)===o.dataset.cid);r.remove(),p&&t&&t(p)}})}document.body.appendChild(r),c()}function wa(e,t){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var m,i,b;const s=document.getElementById("rabName").value.trim();if(!s)return k("Enter Buyer Name");const a=document.getElementById("rabEmail").value.trim(),d=document.getElementById("rabPhone").value.trim(),r=await B("/api/customers",{method:"POST",body:JSON.stringify({name:s,email:a,phone:d,state:((i=(m=e.boot)==null?void 0:m.business)==null?void 0:i.state)||"Andhra Pradesh"})});await e.reloadBoot(),n.remove(),k("Buyer added");const c=(((b=e.boot)==null?void 0:b.customers)||[]).find(o=>String(o.id)===String(r.id))||{id:r.id,name:s,email:a,phone:d};t&&t(c)}}function _a(e,t={}){D({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>P(),document.getElementById("waOpenShareNowBtn").onclick=()=>{P();const n=e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",s=e.invoice_type==="Retail"?"retail_invoice":"invoice",a=et(e,t,n);at({html:a,filename:_t(s,e.number,e.customer_name||t.name),title:`${n} ${e.number}`,text:$t(e.customer_name||t.name,t.name),phone:e.customer_phone||"",preferWhatsApp:!0})}}})}function Jt(e,t,n,s={}){const a=s.defaultGstZero?0:null;let d="",r=!1,c=[];try{c=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{c=[]}const m=t.map(o=>({...o})),i=document.createElement("div");i.className="ref-overlay-page";function b(){var w;const o=((w=e.boot)==null?void 0:w.products)||[],p=o.filter(u=>r&&!c.includes(u.id)?!1:d.trim()?((u.name||"")+" "+(u.hsn_sac||"")).toLowerCase().includes(d.toLowerCase()):!0),v=m.reduce((u,h)=>u+Number(h.quantity||0)*Number(h.rate||0)*(1+Number(h.gst_rate||0)/100),0);i.innerHTML=`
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
          ${p.length?p.map(u=>{const h=m.find(g=>String(g.product_id)===String(u.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${l(u.name)}</div>
                <div class="text-xs muted">Rate: ${S(u.sale_price||0)} · GST ${Number(u.gst_rate??18)}% · Stock ${Number(u.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${h?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${u.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${h.quantity}</strong>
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
          Done (${m.length} ${m.length===1?"Item":"Items"} · ${S(v)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>i.remove(),document.getElementById("prlDoneBtn").onclick=()=>{i.remove(),n(m)},document.getElementById("prlSearchInp").oninput=u=>{d=u.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{r=!r,b()},document.getElementById("prlImportBtn").onclick=()=>Yt(e,()=>b()),document.getElementById("prlNewBtn").onclick=()=>Yt(e,u=>{m.push({product_id:u.id,name:u.name,hsn_sac:u.hsn_sac||"",quantity:1,unit:u.primary_unit||"PCS",rate:Number(u.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number(u.gst_rate??18)}),b()}),i.querySelectorAll(".prl-add-btn").forEach(u=>{u.onclick=()=>{const h=o.find(g=>String(g.id)===u.dataset.pid);h&&(m.push({product_id:h.id,name:h.name,hsn_sac:h.hsn_sac||"",quantity:1,unit:h.primary_unit||"PCS",rate:Number(h.sale_price||0),discount_rate:0,gst_rate:a!==null?a:Number(h.gst_rate??18)}),b())}}),i.querySelectorAll(".prl-inc").forEach(u=>{u.onclick=()=>{const h=m.find(g=>String(g.product_id)===u.dataset.pid);h&&(h.quantity=Number(h.quantity||0)+1,b())}}),i.querySelectorAll(".prl-dec").forEach(u=>{u.onclick=()=>{const h=m.findIndex(g=>String(g.product_id)===u.dataset.pid);h!==-1&&(m[h].quantity>1?m[h].quantity-=1:m.splice(h,1),b())}}),i.querySelectorAll(".prl-more-btn").forEach(u=>{u.onclick=()=>{const h=Number(u.dataset.pid);c=c.includes(h)?c.filter(g=>g!==h):[...c,h],localStorage.setItem("nb_fav_products",JSON.stringify(c)),k(c.includes(h)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(i),b()}function de(e,t){D({title:"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>Customer / Business Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Ct.map(n=>{var s,a;return`<option ${n===(((a=(s=e.boot)==null?void 0:s.business)==null?void 0:a.state)||"Andhra Pradesh")?"selected":""}>${l(n)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="billing_address" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Customer</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qcForm");n.onsubmit=async s=>{s.preventDefault();const a=await B("/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(n).entries()))});await e.reloadBoot(),P(),k("Customer added"),t&&t(a.id)}}})}function Yt(e,t){D({title:"Add New Product / Service",html:`
      <form id="qpForm">
        <div class="field"><label>Item Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Sale Price (₹)</label><input class="input" name="sale_price" type="number" step="0.01" required></div>
          <div class="field"><label>Purchase Price (₹)</label><input class="input" name="purchase_price" type="number" step="0.01" value="0"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${qt.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${Zt.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Product</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm");n.onsubmit=async s=>{s.preventDefault();const a=Object.fromEntries(new FormData(n).entries()),d=await B("/api/products",{method:"POST",body:JSON.stringify(a)});await e.reloadBoot(),P(),k("Product added"),t&&t({id:d.id,...a})}}})}function $a(e=[]){const t=e.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((t.length?Math.max(...t):0)+1)}async function Ba(e,t,n={}){var v,w;const s=((v=t.boot)==null?void 0:v.business)||{},a=n.editId||null;let d=null;if(a)try{d=await B(`/api/quotations/${a}`)}catch(u){k(u.message||"Could not load quotation")}let r=!0,c=!1;const i={prefix:"",number:(d==null?void 0:d.number)||$a(((w=t.boot)==null?void 0:w.quotations)||[]),quotation_date:(d==null?void 0:d.quotation_date)||U(),valid_until:(d==null?void 0:d.valid_until)||"",status:(d==null?void 0:d.status)||"Pending",customer_id:(d==null?void 0:d.customer_id)||"",place_of_supply:(d==null?void 0:d.customer_state)||s.state||"",notes:(d==null?void 0:d.notes)||"",terms_conditions:(d==null?void 0:d.terms_conditions)||s.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(s.bank_name||s.upi_id),additional_fields:[],items:((d==null?void 0:d.items)||[]).map(u=>({product_id:u.product_id,name:u.product_name||u.name||"Item",hsn_sac:u.hsn_sac||"",quantity:Number(u.quantity||1),unit:u.unit||"PCS",rate:Number(u.rate||0),discount_rate:Number(u.discount_rate||0),gst_rate:Number(u.gst_rate??18)}))};function b(){var f,_;const u=(((f=t.boot)==null?void 0:f.customers)||[]).find(E=>String(E.id)===String(i.customer_id)),h=((_=t.boot)==null?void 0:_.business)||s,g=i.place_of_supply&&h.state&&i.place_of_supply!==h.state;let N=0,x=0;const y=i.items.map(E=>{const F=Number(E.quantity||0),A=Number(E.rate||0),M=Number(E.discount_rate||0),q=Math.max(0,F*A*(1-M/100)),C=q*(Number(E.gst_rate||0)/100);return N+=q,x+=C,{...E,taxable:N,gst:C,total:q+C,isInter:g}}),$=N+x;return{taxable:N,gstTotal:x,grand:$,computedItems:y,cust:u}}function o(){const{cust:u,taxable:h,gstTotal:g,grand:N}=b();return{number:i.number||"1",quotation_date:i.quotation_date,valid_until:i.valid_until,status:i.status,customer_name:(u==null?void 0:u.name)||"Sample Buyer",billing_address:(u==null?void 0:u.billing_address)||"",customer_gstin:(u==null?void 0:u.gstin)||"",customer_phone:(u==null?void 0:u.phone)||"",customer_state:i.place_of_supply||(u==null?void 0:u.state)||"",taxable_total:h,cgst_total:g/2,sgst_total:g/2,igst_total:0,grand_total:N,notes:i.notes,terms_conditions:i.terms_conditions,include_signature:i.include_signature?1:0,items:i.items.map(x=>({product_name:x.name,hsn_sac:x.hsn_sac,quantity:x.quantity,unit:x.unit,rate:x.rate,discount_rate:x.discount_rate,gst_rate:x.gst_rate,total:Number(x.quantity||0)*Number(x.rate||0)*(1-Number(x.discount_rate||0)/100)*(1+Number(x.gst_rate||0)/100)}))}}function p(){var x;const u=((x=t.boot)==null?void 0:x.business)||s,{grand:h,cust:g}=b();e.innerHTML=`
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
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${l((i.prefix||"")+(i.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${L(i.quotation_date)}</span>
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
              <span>📦</span><span>Items / Services ${i.items.length?`(${i.items.length})`:""}</span>
            </div>
          </div>
          ${i.items.map((y,$)=>{const f=Number(y.quantity||0)*Number(y.rate||0)*(1-Number(y.discount_rate||0)/100)*(1+Number(y.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${$}" style="font-size:14px;color:#111827;cursor:pointer">${l(y.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${S(f)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${y.quantity} ${l(y.unit)} × ${S(y.rate)} · GST ${y.gst_rate}%${y.discount_rate?` · Disc ${y.discount_rate}%`:""}</span>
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
              ${i.additional_fields.map((y,$)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${l(y.label)}:</strong> ${l(y.value)}</span>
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
                ${i.notes?`<div class="text-xs muted" style="margin-top:3px">${l(i.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${i.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${i.show_bank_details&&(u.bank_name||u.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${l(u.bank_name||"")}${u.upi_id?` · UPI: ${l(u.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${i.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${l(i.terms_conditions)}</textarea>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">✍</span><span style="font-size:15px">Signature and Stamp</span></div>
                <div class="text-xs muted" style="margin-top:2px">${i.include_signature?u.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
              </div>
              <button type="button" class="btn-pill-indigo" id="qSignBtn">${i.include_signature?"Change":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">👤</span><span style="font-size:15px">Contact Person</span></div>
                ${i.contact_person?`<div class="text-xs muted" style="margin-top:3px">${l(i.contact_person)}${i.contact_phone?` (${l(i.contact_phone)})`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${i.contact_person?"Edit":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${S(h)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${a?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>t.back(),document.getElementById("qSettingsGearBtn").onclick=()=>ka(t,o(),()=>p()),document.getElementById("qMetaRowBtn").onclick=()=>D({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${i.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${i.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${i.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${i.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${l(i.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${l(i.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${l(i.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=y=>{y.preventDefault(),i.prefix=document.getElementById("qmPrefix").value,i.number=document.getElementById("qmNum").value.trim()||i.number,i.quotation_date=document.getElementById("qmDate").value||i.quotation_date,i.valid_until=document.getElementById("qmValid").value||"",P(),p()}}}),document.getElementById("qBizRowBtn").onclick=()=>wt(t,()=>p()),document.getElementById("qSelectBuyerBtn").onclick=()=>Dt(t,y=>{i.customer_id=y.id,i.place_of_supply=y.state||i.place_of_supply,p()});const N=document.getElementById("qClearBuyerBtn");N&&(N.onclick=()=>{i.customer_id="",p()}),document.getElementById("qAddItemBtn").onclick=()=>Jt(t,i.items,y=>{i.items=y,p()}),e.querySelectorAll(".q-rem-item").forEach(y=>{y.onclick=()=>{i.items.splice(Number(y.dataset.idx),1),p()}}),e.querySelectorAll(".q-edit-item").forEach(y=>{y.onclick=()=>{const $=Number(y.dataset.idx),f=i.items[$];D({title:`Edit ${f.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${f.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${f.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${f.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${qt.map(_=>`<option value="${_}" ${Number(f.gst_rate)===_?"selected":""}>${_}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=_=>{_.preventDefault(),f.quantity=Number(document.getElementById("qiQty").value||1),f.rate=Number(document.getElementById("qiRate").value||0),f.discount_rate=Number(document.getElementById("qiDisc").value||0),f.gst_rate=Number(document.getElementById("qiGst").value||0),P(),p()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{r=!r,p()},r&&(document.getElementById("qAddFieldBtn").onclick=()=>D({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=y=>{y.preventDefault(),i.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),P(),p()}}}),e.querySelectorAll(".q-del-af").forEach(y=>{y.onclick=()=>{i.additional_fields.splice(Number(y.dataset.idx),1),p()}}),document.getElementById("qEditNotesBtn").onclick=()=>D({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${l(i.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=y=>{y.preventDefault(),i.notes=document.getElementById("qNoteText").value.trim(),P(),p()}}}),document.getElementById("qBankBtn").onclick=()=>D({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${l(u.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${l(u.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${l(u.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${l(u.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async y=>{y.preventDefault(),await B("/api/business",{method:"PUT",body:JSON.stringify({...u,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),i.show_bank_details=!0,await t.reloadBoot(),P(),k("Bank details saved"),p()}}}),document.getElementById("qTermsInp").oninput=y=>{i.terms_conditions=y.target.value},document.getElementById("qSignBtn").onclick=()=>D({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${i.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=y=>{i.include_signature=y.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const y=await me();if(!y)return;const $=await B("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:y.dataBase64,folder:"signatures",filename:y.filename})});await B("/api/business",{method:"PUT",body:JSON.stringify({...u,signature_url:$.url})}),await t.reloadBoot(),k("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{P(),p()}}}),document.getElementById("qContactBtn").onclick=()=>D({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${l(i.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${l(i.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=y=>{y.preventDefault(),i.contact_person=document.getElementById("qCpName").value.trim(),i.contact_phone=document.getElementById("qCpPhone").value.trim(),P(),p()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(c)return;if(!i.customer_id)return k("Select a Buyer first");if(!i.items.length)return k("Add at least one item");c=!0;const y=document.getElementById("saveQuotationBtn");y&&(y.disabled=!0,y.textContent="Saving...");try{const $=[i.notes,i.contact_person?`Contact: ${i.contact_person}${i.contact_phone?` (${i.contact_phone})`:""}`:"",...i.additional_fields.map(F=>`${F.label}: ${F.value}`)].filter(Boolean).join(" | ");let f=i.number.trim();f&&i.prefix&&!f.startsWith(i.prefix)&&(f=`${i.prefix}${f}`);const _={customer_id:Number(i.customer_id),number:f||void 0,quotation_date:i.quotation_date,valid_until:i.valid_until||xt(i.quotation_date,15),place_of_supply:i.place_of_supply,status:i.status||"Pending",notes:$,terms_conditions:i.terms_conditions,items:i.items.map(F=>({product_id:Number(F.product_id),quantity:Number(F.quantity||1),unit:F.unit||"PCS",rate:Number(F.rate||0),discount_rate:Number(F.discount_rate||0),gst_rate:Number(F.gst_rate??18)}))};let E=a;a?(await B(`/api/quotations/${a}`,{method:"PUT",body:JSON.stringify(_)}),k("Quotation updated")):(E=(await B("/api/quotations",{method:"POST",body:JSON.stringify(_)})).id,k("Quotation saved — opening PDF Draft")),await t.reloadBoot(),await ua(E,t,{onDone:()=>t.navigate("quotations")})}catch($){k($.message||"Could not save quotation")}finally{c=!1,y&&(y.disabled=!1,y.textContent=a?"Update Quotation":"Save Quotation")}}}p()}function ka(e,t,n){var c;const s=((c=e.boot)==null?void 0:c.business)||{};let a=localStorage.getItem("nb_quotation_template")||"Classic";const d=document.createElement("div");d.className="ref-overlay-page";function r(){const m=et(t,s,"Quotation",a);d.innerHTML=`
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
          ${["Classic","Modern","Minimal"].map(o=>`
            <button type="button" class="qs-tpl-card" data-tpl="${o}" style="text-align:center;background:#fff;border:2px solid ${a===o?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${a===o?"#31398c":"#334155"}">${o}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const i=d.querySelector("#qsPreviewScaler"),b=d.querySelector("#qsPreviewFrame");if(b&&i){const o=i.clientWidth||window.innerWidth-40,p=Math.min(.48,o/794);b.style.transform=`scale(${p})`,i.style.height=`${Math.round(920*p)}px`,b.srcdoc=m}d.querySelector("#qsBackBtn").onclick=()=>{d.remove(),n&&n()},d.querySelector("#qsHelpBtn").onclick=()=>{d.remove(),e.navigate("help-center")},d.querySelector("#qsGetItBtn").onclick=()=>wt(e,()=>r()),d.querySelector("#qsCustomiseBtn").onclick=()=>wt(e,()=>r()),d.querySelectorAll(".qs-tpl-card").forEach(o=>{o.onclick=()=>{a=o.dataset.tpl,localStorage.setItem("nb_quotation_template",a),k(`${a} Quotation template selected`),r()}})}document.body.appendChild(d),r()}function Qe(e={}){let t=[];try{t=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{t=[]}return!t.length&&(e.bank_name||e.bank_details||e.upi_id)&&t.push({id:"default_biz",bank_name:e.bank_name||"Primary Business Account",account_holder:e.name||"",account_no:e.bank_account||"",ifsc:e.ifsc||"",upi_id:e.upi_id||"",branch:""}),t}function Sa(e,t){const n=Qe(t).filter(s=>s.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...e}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function Ia(e,t){var a;const n=((a=e.boot)==null?void 0:a.business)||{},s=document.createElement("div");s.className="ref-overlay-page",s.innerHTML=`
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
    </div>`,document.body.appendChild(s),s.querySelector("#abBackBtn").onclick=()=>s.remove(),s.querySelector("#abSaveBtn").onclick=async()=>{const d=s.querySelector("#abBankName").value.trim();if(!d)return k("Bank name is required");const r={ifsc:s.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:d,account_holder:s.querySelector("#abHolder").value.trim(),account_no:s.querySelector("#abAccNo").value.trim(),upi_id:s.querySelector("#abUpi").value.trim(),branch:s.querySelector("#abBranch").value.trim()};Sa(r,n);try{const c=`Bank: ${r.bank_name}${r.account_no?` | A/C: ${r.account_no}`:""}${r.ifsc?` | IFSC: ${r.ifsc}`:""}`;await B("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:c,upi_id:r.upi_id||n.upi_id||""})}),await e.reloadBoot()}catch{}s.remove(),k("Bank account saved"),t&&t(r)}}async function Ea(e,t){var b;const n=((b=t.boot)==null?void 0:b.business)||{};let s=[],a=[];try{const[o,p]=await Promise.all([B("/api/payments?party_type=customer"),B("/api/invoices")]);s=o||[],a=p||[]}catch{}const r={prefix:"",number:String((s.length||0)+1),payment_date:U(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let c=!1;function m(o){return o?a.filter(p=>String(p.customer_id)===String(o)&&p.status!=="Cancelled").reduce((p,v)=>p+Math.max(0,Number(v.grand_total||0)-Number(v.paid_amount||0)),0):0}function i(){var E,F;const o=((E=t.boot)==null?void 0:E.business)||n,v=(((F=t.boot)==null?void 0:F.customers)||[]).find(A=>String(A.id)===String(r.customer_id)),w=m(r.customer_id),u=Math.max(0,Number(r.amount||0)),h=Math.max(0,u-w),g=w-u,N=Qe(o),x=`${r.prefix||""}${r.number||"1"}`,y=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];e.innerHTML=`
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
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${l(x)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${L(r.payment_date)}</span>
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
              <div class="fw-700" style="font-size:16px;color:#111827">${l(v.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${S(w)}</strong>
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
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${l(r.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${y.map(([A,M])=>{const q=r.mode===A;return`
                <button type="button" class="rec-mode-pill" data-mode="${A}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${q?"#31398c":"#cbd5e1"};background:${q?"#eef2ff":"#fff"};color:#111827;font-weight:${q?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${M}</span><span>${A}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${N.map(A=>{const M=`${A.bank_name}${A.account_no?` (${A.account_no.slice(-4)})`:""}`;return`<option value="${l(M)}" ${r.account===M?"selected":""}>${l(M)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${u>0?`
            ${h>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${S(h)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${S(u)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${r.notes?`📝 ${l(r.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${v||u>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${g<0?"#dc2626":"#15803d"}">${g<0?"↗":"↙"} ${S(Math.abs(g))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            Save Receipt
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>t.back(),document.getElementById("recPickBuyerBtn").onclick=()=>Dt(t,A=>{r.customer_id=A.id,i()}),document.getElementById("recMetaBtn").onclick=()=>D({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Receipt Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${r.prefix?"":"selected"}>Ex: REC</option>
              <option value="REC-" ${r.prefix==="REC-"?"selected":""}>REC-</option>
              <option value="PR-" ${r.prefix==="PR-"?"selected":""}>PR-</option>
            </select>
            <input class="input" id="rmNum" value="${l(r.number)}" required>
          </div>
          <div class="field">
            <label>Receipt Date</label>
            <input class="input" type="date" id="rmDate" value="${l(r.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=A=>{A.preventDefault(),r.prefix=document.getElementById("rmPrefix").value,r.number=document.getElementById("rmNum").value.trim()||r.number,r.payment_date=document.getElementById("rmDate").value||r.payment_date,P(),i()}}}),document.getElementById("recAmountInp").oninput=A=>{r.amount=A.target.value},document.getElementById("recAmountInp").onblur=()=>i(),e.querySelectorAll(".rec-mode-pill").forEach(A=>{A.onclick=()=>{r.mode=A.dataset.mode,i()}}),document.getElementById("recAccountSel").onchange=A=>{if(A.target.value==="__ADD_NEW__"){A.target.value=r.account,Ia(t,M=>{r.account=`${M.bank_name}${M.account_no?` (${M.account_no.slice(-4)})`:""}`,i()});return}r.account=A.target.value},document.getElementById("recAddNotesBtn").onclick=()=>D({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${l(r.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=A=>{A.preventDefault(),r.notes=document.getElementById("recNoteInp").value.trim(),P(),i()}}});const $=async()=>{var M;if(c)return;if(!r.customer_id)return k("Select a Buyer first");const A=Number(((M=document.getElementById("recAmountInp"))==null?void 0:M.value)||r.amount||0);if(!(A>0))return k("Enter Amount Collected");c=!0;try{const q=a.find(I=>String(I.customer_id)===String(r.customer_id)&&Number(I.grand_total||0)-Number(I.paid_amount||0)>0),C={party_type:"customer",party_id:Number(r.customer_id),amount:A,payment_date:r.payment_date,mode:r.mode,reference:`${r.prefix||""}${r.number||"1"}`,notes:[r.notes,r.account?`Account: ${r.account}`:""].filter(Boolean).join(" | "),document_id:q?Number(q.id):void 0};await B("/api/payments",{method:"POST",body:JSON.stringify(C)}),await t.reloadBoot(),k("Payment Receipt saved"),t.navigate("payment-receipts")}catch(q){k(q.message||"Could not save receipt")}finally{c=!1}},f=document.getElementById("recTopSaveBtn");f&&(f.onclick=$);const _=document.getElementById("recSaveBtn");_&&(_.onclick=$)}i()}const Pa=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function Na(e,t){let n="",s="All",a="all";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div><button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>t.back();const c=await B("/api/purchases");r(c)}function r(c){const m=c.filter(o=>!(s!=="All"&&String(o.status)!==s||!Nt(o.purchase_date,a)||n&&!String((o.number||"")+(o.supplier_name||"")+(o.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase()))),i=m.reduce((o,p)=>o+Number(p.grand_total||0),0),b=m.reduce((o,p)=>o+Number(p.paid_amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases (${m.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Purchases</span><span>Balance Payable</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${S(i)}</strong>
            <strong style="font-size:15px;color:#f87171">${S(Math.max(0,i-b))}</strong>
          </div>
        </section>
        <input class="input" id="purSearchInp" value="${l(n)}" placeholder="Search bill no. or supplier...">
        <div class="filter-chips">
          ${Pa.map(o=>`<button type="button" class="filter-chip ${a===o.id?"active":""}" data-pudr="${o.id}">${o.label}</button>`).join("")}
        </div>
        <div class="filter-chips">
          ${["All","Unpaid","Partial","Paid"].map(o=>`<button type="button" class="filter-chip ${s===o?"active":""}" data-pust="${o}">${o}</button>`).join("")}
        </div>
        ${m.length?m.map(o=>`
          <div class="doc-card pur-row-card" data-id="${o.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(o.supplier_name)}</div><div class="text-xs muted">${l(o.number)}${o.supplier_invoice_number?` · Ref ${l(o.supplier_invoice_number)}`:""} · ${L(o.purchase_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(o.grand_total)}</div><span class="${mt(o.status)}">${l(o.status)}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>Paid: ${S(o.paid_amount||0)}</span>
              <span>Due: ${S(Math.max(0,Number(o.grand_total)-Number(o.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>t.back(),document.getElementById("purSearchInp").oninput=o=>{n=o.target.value,r(c)},document.querySelectorAll("[data-pudr]").forEach(o=>{o.onclick=()=>{a=o.dataset.pudr,r(c)}}),document.querySelectorAll("[data-pust]").forEach(o=>{o.onclick=()=>{s=o.dataset.pust,r(c)}}),document.getElementById("purAddBtn").onclick=()=>Aa(d,t),document.querySelectorAll(".pur-row-card").forEach(o=>{o.onclick=()=>{const p=m.find(v=>String(v.id)===o.dataset.id);p&&Ca(p,d,t)}})}d()}function Ca(e,t,n){const s=Math.max(0,Number(e.grand_total)-Number(e.paid_amount||0));D({title:`Purchase ${e.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${l(e.supplier_name)}</div>
        <div class="text-xs muted">Date: ${L(e.purchase_date)} · Vendor Ref: ${l(e.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${S(e.grand_total)}</strong> · Due: <strong style="color:#dc2626">${S(s)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${s<=0?"disabled":""}>${s<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{P(),pt("supplier",{party_id:e.supplier_id,document_id:e.id,amount:s||e.grand_total},t,n)},document.getElementById("purDetPrint").onclick=()=>{var d;const a={number:e.number,invoice_date:e.purchase_date,customer_name:e.supplier_name,taxable_total:e.taxable_total||e.grand_total,cgst_total:e.cgst_total||0,sgst_total:e.sgst_total||0,igst_total:e.igst_total||0,grand_total:e.grand_total,notes:e.notes,items:[{product_name:`Purchase Bill (${e.supplier_invoice_number||e.number})`,quantity:1,unit:"NOS",rate:e.taxable_total||e.grand_total,total:e.grand_total}]};bt(et(a,(d=n.boot)==null?void 0:d.business,"Purchase Invoice"),e.number)},document.getElementById("purDetDel").onclick=async()=>{await Pt({title:"Delete Purchase",message:`Archive ${e.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await B(`/api/purchases/${e.id}`,{method:"DELETE"}),P(),k("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),t())}}})}function Aa(e,t){var c,m,i;const n=((c=t.boot)==null?void 0:c.suppliers)||[],s=((m=t.boot)==null?void 0:m.products)||[],a={supplier_id:((i=n[0])==null?void 0:i.id)||"",purchase_date:U(),supplier_invoice_number:"",notes:"",pay_now:"",payment_mode:"Bank Transfer",items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,unit:s[0].primary_unit||"PCS",rate:Number(s[0].purchase_price||s[0].sale_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function d(){return a.items.reduce((b,o)=>b+Number(o.quantity||0)*Number(o.rate||0)*(1+Number(o.gst_rate||0)/100),0)}function r(){D({title:"Record Purchase Invoice",html:!n.length||!s.length?`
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
            ${a.items.map((b,o)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <button type="button" class="text-xs fw-700 pur-pick-item" data-idx="${o}">${l(b.product_name)} ▾</button>
                  <button type="button" class="text-xs fw-700 pur-rem-item" data-idx="${o}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input pur-qty" data-idx="${o}" type="number" step="0.001" min="0.001" value="${b.quantity}"></div>
                  <div class="field" style="margin:0"><label>Unit</label><select class="select pur-unit" data-idx="${o}">${Zt.map(p=>`<option ${p===b.unit?"selected":""}>${p}</option>`).join("")}</select></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Buy Rate (₹)</label><input class="input pur-rate" data-idx="${o}" type="number" step="0.01" min="0" value="${b.rate}"></div>
                  <div class="field" style="margin:0"><label>GST %</label><select class="select pur-gst" data-idx="${o}">${qt.map(p=>`<option value="${p}" ${Number(b.gst_rate)===p?"selected":""}>${p}%</option>`).join("")}</select></div>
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
            <strong id="purTotalSpan" style="color:#f5c518">${S(d())}</strong>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Bill</button>
        </form>`,onOpen:()=>{const b=document.getElementById("purForm");if(!b)return;document.getElementById("purPickSupBtn").onclick=()=>ht({title:"Pick Supplier",items:n,labelFn:p=>p.name,subFn:p=>p.phone||p.state||"",onSelect:p=>{a.supplier_id=p.id,r()}}),document.getElementById("purSupSel").onchange=p=>{a.supplier_id=p.target.value},document.getElementById("purDateInp").onchange=p=>{a.purchase_date=p.target.value},document.getElementById("purRefInp").oninput=p=>{a.supplier_invoice_number=p.target.value},document.getElementById("purPayNow").oninput=p=>{a.pay_now=p.target.value},document.getElementById("purPayMode").onchange=p=>{a.payment_mode=p.target.value},document.getElementById("purNotesInp").oninput=p=>{a.notes=p.target.value},document.getElementById("purAddItemBtn").onclick=()=>ht({title:"Add Purchase Product",items:s,labelFn:p=>p.name,subFn:p=>`Buy: ${S(p.purchase_price||p.sale_price||0)} · Stock ${Number(p.current_stock??0)}`,onSelect:p=>{a.items.push({product_id:p.id,product_name:p.name,quantity:1,unit:p.primary_unit||"PCS",rate:Number(p.purchase_price||p.sale_price||100),gst_rate:Number(p.gst_rate??18)}),r()}}),document.querySelectorAll(".pur-pick-item").forEach(p=>{p.onclick=()=>{const v=Number(p.dataset.idx);ht({title:"Select Product",items:s,labelFn:w=>w.name,subFn:w=>`Buy: ${S(w.purchase_price||w.sale_price||0)}`,onSelect:w=>{a.items[v]={...a.items[v],product_id:w.id,product_name:w.name,unit:w.primary_unit||"PCS",rate:Number(w.purchase_price||w.sale_price||100),gst_rate:Number(w.gst_rate??18)},r()}})}}),document.querySelectorAll(".pur-rem-item").forEach(p=>{p.onclick=()=>{a.items.length>1&&(a.items.splice(Number(p.dataset.idx),1),r())}});const o=()=>{const p=document.getElementById("purTotalSpan");p&&(p.textContent=S(d()))};document.querySelectorAll(".pur-qty").forEach(p=>{p.oninput=()=>{a.items[Number(p.dataset.idx)].quantity=Number(p.value||0),o()}}),document.querySelectorAll(".pur-unit").forEach(p=>{p.onchange=()=>{a.items[Number(p.dataset.idx)].unit=p.value}}),document.querySelectorAll(".pur-rate").forEach(p=>{p.oninput=()=>{a.items[Number(p.dataset.idx)].rate=Number(p.value||0),o()}}),document.querySelectorAll(".pur-gst").forEach(p=>{p.onchange=()=>{a.items[Number(p.dataset.idx)].gst_rate=Number(p.value||0),o()}}),b.onsubmit=async p=>{p.preventDefault();const v=await B("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(a.supplier_id),supplier_invoice_number:a.supplier_invoice_number||void 0,purchase_date:a.purchase_date,notes:a.notes,items:a.items.map(u=>({product_id:Number(u.product_id),quantity:Number(u.quantity),unit:u.unit,rate:Number(u.rate),gst_rate:Number(u.gst_rate)}))})}),w=Number(a.pay_now||0);w>0&&(v!=null&&v.id)&&await B("/api/payments",{method:"POST",body:JSON.stringify({party_type:"supplier",party_id:Number(a.supplier_id),document_id:v.id,amount:w,payment_date:a.purchase_date,payment_mode:a.payment_mode,notes:`Paid with bill ${v.number||""}`})}),P(),k("Purchase saved & stock increased"),await t.reloadBoot(),e()}}})}r()}async function Ta(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>t.back();const s=await B("/api/purchase-orders");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(a.supplier_name)}</div><div class="text-xs muted">${l(a.number)} · ${L(a.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(a.grand_total)}</div><span class="${mt(a.status)}">${l(a.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${a.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${a.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${a.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>t.back(),document.getElementById("poAddBtn").onclick=()=>Da(n,t),e.querySelectorAll(".po-conv").forEach(a=>{a.onclick=async()=>{await B(`/api/purchase-orders/${a.dataset.id}/convert`,{method:"POST",body:"{}"}),k("Converted to Purchase & stock increased"),await t.reloadBoot(),n()}}),e.querySelectorAll(".po-del").forEach(a=>{a.onclick=async()=>{await B(`/api/purchase-orders/${a.dataset.id}`,{method:"DELETE"}),k("Moved to trash"),n()}})}n()}function Da(e,t){var r,c,m;const n=((r=t.boot)==null?void 0:r.suppliers)||[],s=((c=t.boot)==null?void 0:c.products)||[],a={supplier_id:((m=n[0])==null?void 0:m.id)||"",order_date:U(),items:s[0]?[{product_id:s[0].id,product_name:s[0].name,quantity:1,rate:Number(s[0].purchase_price||100),gst_rate:Number(s[0].gst_rate??18)}]:[]};function d(){D({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(i=>`<option value="${i.id}" ${String(i.id)===String(a.supplier_id)?"selected":""}>${l(i.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${a.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${a.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${a.items.map((i,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${l(i.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${b}" type="number" step="0.01" min="1" value="${i.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${i.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=i=>{a.supplier_id=i.target.value},document.getElementById("poDateInp").onchange=i=>{a.order_date=i.target.value},document.getElementById("poAddItemBtn").onclick=()=>ht({title:"Add PO Product",items:s,labelFn:i=>i.name,subFn:i=>`Buy: ${S(i.purchase_price||0)}`,onSelect:i=>{a.items.push({product_id:i.id,product_name:i.name,quantity:1,rate:Number(i.purchase_price||0),gst_rate:Number(i.gst_rate??18)}),d()}}),document.querySelectorAll(".po-rem").forEach(i=>{i.onclick=()=>{a.items.length>1&&(a.items.splice(Number(i.dataset.idx),1),d())}}),document.querySelectorAll(".po-qty").forEach(i=>{i.oninput=()=>{a.items[Number(i.dataset.idx)].quantity=Number(i.value||1)}}),document.querySelectorAll(".po-rate").forEach(i=>{i.oninput=()=>{a.items[Number(i.dataset.idx)].rate=Number(i.value||0)}}),document.getElementById("poForm").onsubmit=async i=>{i.preventDefault(),await B("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(a.supplier_id),order_date:a.order_date,items:a.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),P(),k("Purchase Order saved"),e()}}})}d()}async function qa(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${Q(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>t.back();const s=await B("/api/vendor-refund-vouchers");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(a=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(a.supplier_name||"-")}</div><div class="text-xs muted">${l(a.voucher_number)} · ${L(a.refund_date)} · ${l(a.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${S(a.amount)}</div><span class="${mt(a.status)}">${l(a.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${l(a.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${a.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>t.back(),e.querySelectorAll(".vr-del-btn").forEach(a=>{a.onclick=async()=>{await B(`/api/vendor-refund-vouchers/${a.dataset.id}`,{method:"DELETE"}),k("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var d;const a=((d=t.boot)==null?void 0:d.suppliers)||[];D({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${a.map(r=>`<option value="${r.id}">${l(r.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${U()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async r=>{r.preventDefault();const c=Object.fromEntries(new FormData(r.target).entries()),m=a.find(i=>String(i.id)===String(c.supplier_id));await B("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...c,supplier_name:(m==null?void 0:m.name)||""})}),P(),k("Vendor refund saved"),n()}}})}}n()}async function Fa(e,t){let n="All",s=[];async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>t.back();const[r,c]=await Promise.all([B("/api/expenses"),B("/api/expense-categories").catch(()=>[])]);s=(c||[]).map(m=>m.name),s.length||(s=["Office","Rent","Travel","Utilities","Salary","Freight","General"]),d(r)}function d(r){const c=r.filter(i=>n==="All"||i.category===n),m=c.reduce((i,b)=>i+Number(b.amount||0),0);e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${c.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${S(m)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All",...s].map(i=>`<button type="button" class="filter-chip ${n===i?"active":""}" data-ecat="${l(i)}">${l(i)}</button>`).join("")}
        </div>
        ${c.length?c.map(i=>`
          <div class="doc-card exp-row-card" data-id="${i.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(i.name||i.category)}</div><div class="text-xs muted">${l(i.category)} · ${L(i.expense_date)} ${i.vendor?`· ${l(i.vendor)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${S(i.amount)}</div><span class="${mt(i.status||"Paid")}">${l(i.status||"Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${l(i.payment_mode||"Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No expenses match filter.</div>'}
      </div>`,document.getElementById("expBackBtn").onclick=()=>t.back(),document.getElementById("expAddBtn").onclick=()=>Ae(null,s,a),document.querySelectorAll("[data-ecat]").forEach(i=>{i.onclick=()=>{n=i.dataset.ecat,d(r)}}),e.querySelectorAll(".exp-row-card").forEach(i=>{i.onclick=b=>{if(b.target.closest(".exp-del-btn"))return;const o=c.find(p=>String(p.id)===i.dataset.id);o&&Ae(o,s,a)}}),e.querySelectorAll(".exp-del-btn").forEach(i=>{i.onclick=async()=>{await B(`/api/expenses/${i.dataset.id}`,{method:"DELETE"}),k("Moved to Restore Deleted Docs"),a()}})}a()}function Ae(e,t,n){const s=[...new Set([...t||[],e==null?void 0:e.category].filter(Boolean))];D({title:e?"Edit Business Expense":"Add Business Expense",html:`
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
      </form>`,onOpen:()=>{document.getElementById("expForm").onsubmit=async a=>{a.preventDefault();const d=JSON.stringify(Object.fromEntries(new FormData(a.target).entries()));e?await B(`/api/expenses/${e.id}`,{method:"PUT",body:d}):await B("/api/expenses",{method:"POST",body:d}),P(),k(e?"Expense updated":"Expense saved & synced"),n()}}})}async function Ra(e,t){let n="",s="items";async function a(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory &amp; Stock</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>t.back();const[r,c]=await Promise.all([B("/api/products").catch(()=>{var m;return((m=t.boot)==null?void 0:m.products)||[]}),B("/api/inventory").catch(()=>[])]);d(Array.isArray(r)?r:[],Array.isArray(c)?c:[])}function d(r,c){const m=r.filter(p=>Number(p.current_stock||0)<=Number(p.minimum_stock||0)).length,i=r.reduce((p,v)=>p+Math.max(0,Number(v.current_stock||0))*Number(v.purchase_price||v.sale_price||0),0),b=r.filter(p=>!(s==="low"&&Number(p.current_stock||0)>Number(p.minimum_stock||0)||n&&!String((p.name||"")+(p.sku||"")+(p.hsn_sac||"")).toLowerCase().includes(n.toLowerCase())));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory (${r.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="invtAddProdBtn">+ Item</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Stock Value</span><span>Low Stock Alerts</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${S(i)}</strong>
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
                <div><div class="fw-700">${l(p.name)}</div><div class="text-xs muted">HSN: ${l(p.hsn_sac||"-")} · GST ${Number(p.gst_rate||0)}% · Sale ${S(p.sale_price||0)}</div></div>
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
                <div><div class="fw-700">${l(p.product_name||"Item")}</div><div class="text-xs muted">${l(p.transaction_type||"Adjustment")} · ${L(p.transaction_date)} ${p.reference_number?`· ${l(p.reference_number)}`:""}</div></div>
                <strong style="color:${Number(p.quantity_change)>=0?"#16a34a":"#dc2626"}">${Number(p.quantity_change)>=0?"+":""}${Number(p.quantity_change||0)}</strong>
              </div>
            </div>
          `).join(""):'<div class="section-card muted" style="text-align:center">No stock movements recorded yet.</div>'}
        `}
      </div>`,document.getElementById("invtBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-itab]").forEach(p=>{p.onclick=()=>{s=p.dataset.itab,d(r,c)}});const o=document.getElementById("invtSearch");o&&(o.oninput=p=>{n=p.target.value,d(r,c)}),document.getElementById("invtAddProdBtn").onclick=()=>Yt(t,a),e.querySelectorAll(".adj-stock-btn").forEach(p=>{p.onclick=()=>{D({title:`Adjust Stock — ${p.dataset.name}`,html:`<form id="adjForm">
            <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
            <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
          </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async v=>{v.preventDefault();const w=Object.fromEntries(new FormData(v.target).entries());await B("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(p.dataset.id),quantity_change:Number(w.qty),notes:w.reason})}),P(),k("Stock updated"),await t.reloadBoot(),a()}}})}})}a()}async function Oa(e,t){var r;let n="customer";const s=()=>{var c,m;return n==="customer"?((c=t.boot)==null?void 0:c.customers)||[]:((m=t.boot)==null?void 0:m.suppliers)||[]};let a=((r=s()[0])==null?void 0:r.id)||"";async function d(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>t.back();const c=a?await B(`/api/ledger?party_type=${n}&party_id=${a}`).catch(()=>({entries:[]})):{entries:[]},m=c.entries||c.rows||(Array.isArray(c)?c:[]),i=s(),b=i.find(u=>String(u.id)===String(a)),o=m.reduce((u,h)=>u+Number(h.debit_amount??h.debit??0),0),p=m.reduce((u,h)=>u+Number(h.credit_amount??h.credit??0),0),v=c.closing_balance??(m.length?m[m.length-1].balance:0);e.innerHTML=`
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
          ${i.length?i.map(u=>`<option value="${u.id}" ${String(u.id)===String(a)?"selected":""}>${l(u.name)}</option>`).join(""):`<option value="">No ${n}s found</option>`}
        </select>

        ${m.length?`
          <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
            <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>Closing Bal</span></div>
            <div class="flex-between" style="margin-top:4px">
              <strong>${S(o)}</strong>
              <strong>${S(p)}</strong>
              <strong style="color:#f5c518">${S(v||0)}</strong>
            </div>
          </section>`:""}

        ${m.length?m.map(u=>{const h=Number(u.debit_amount??u.debit??0),g=Number(u.credit_amount??u.credit??0),N=u.transaction_type||u.particulars||u.description||u.type||"Entry",x=u.entry_date||u.date,y=u.voucher_no||u.ref||"";return`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(N)}</div><div class="text-xs muted">${L(x)} ${y?`· ${l(y)}`:""}</div></div>
              <div style="text-align:right">
                ${h?`<div class="text-xs" style="color:#16a34a">Dr ${S(h)}</div>`:""}
                ${g?`<div class="text-xs" style="color:#dc2626">Cr ${S(g)}</div>`:""}
                ${u.balance!==void 0?`<div class="fw-700 text-xs">Bal ${S(u.balance)}</div>`:""}
              </div>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>'}
      </div>`,document.getElementById("ledBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-pt]").forEach(u=>{u.onclick=()=>{var h;n=u.dataset.pt,a=((h=s()[0])==null?void 0:h.id)||"",d()}}),document.getElementById("ledPartySel").onchange=u=>{a=u.target.value,d()};const w=document.getElementById("ledPrintBtn");w&&(w.onclick=()=>{var h;const u={number:`LEDGER-${a}`,invoice_date:U(),customer_name:(b==null?void 0:b.name)||"Party Ledger",taxable_total:v||0,grand_total:v||0,items:m.map(g=>({product_name:`${L(g.entry_date||g.date)} · ${g.transaction_type||g.particulars||"Entry"} (${g.voucher_no||g.ref||""})`,quantity:1,unit:"-",rate:Number(g.debit_amount??g.debit??0)||Number(g.credit_amount??g.credit??0),total:Number(g.balance??0)}))};bt(et(u,(h=t.boot)==null?void 0:h.business,"Party Ledger Statement"),`Ledger-${(b==null?void 0:b.name)||""}`)})}d()}async function La(e,t){let n="customers",s="";async function a(){var c,m,i,b,o,p;const d=n==="customers"?((c=t.boot)==null?void 0:c.customers)||[]:n==="suppliers"?((m=t.boot)==null?void 0:m.suppliers)||[]:((i=t.boot)==null?void 0:i.products)||[],r=d.filter(v=>!s||String((v.name||"")+(v.phone||"")+(v.gstin||"")+(v.hsn_sac||"")).toLowerCase().includes(s.toLowerCase()));e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=t.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((o=t.boot)==null?void 0:o.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((p=t.boot)==null?void 0:p.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${l(s)}" placeholder="Search ${n}...">
        ${r.length?r.map(v=>`
          <div class="doc-card mas-row-card" data-id="${v.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(v.name)}</div><div class="text-xs muted">${l(v.gstin||v.hsn_sac||v.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${S(v.sale_price)}</strong><div class="text-xs muted">Stock ${Number(v.current_stock??0)}</div></div>`:`<span class="text-xs muted">${l(v.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>t.back(),document.getElementById("masSearchInp").oninput=v=>{s=v.target.value,a()},e.querySelectorAll("[data-mtab]").forEach(v=>{v.onclick=()=>{n=v.dataset.mtab,s="",a()}}),e.querySelectorAll(".mas-row-card").forEach(v=>{v.onclick=()=>{const w=d.find(u=>String(u.id)===v.dataset.id);w&&Te(n,w,t,a)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return de(t,a);if(n==="products")return Yt(t,a);Te("suppliers",null,t,a)}}a()}function Te(e,t,n,s){if(e==="products"){D({title:t?`Edit ${t.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${l((t==null?void 0:t.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((t==null?void 0:t.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((t==null?void 0:t.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${qt.map(r=>`<option value="${r}" ${Number((t==null?void 0:t.gst_rate)??18)===r?"selected":""}>${r}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${Zt.map(r=>`<option ${(t==null?void 0:t.primary_unit)===r?"selected":""}>${r}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${l((t==null?void 0:t.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=P);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await B(`/api/products/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),P(),k("Product deleted"),s()}),document.getElementById("masProdForm").onsubmit=async m=>{m.preventDefault();const i=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await B(`/api/products/${t.id}`,{method:"PUT",body:i}):await B("/api/products",{method:"POST",body:i}),await n.reloadBoot(),P(),k("Product saved"),s()}}});return}const a=e==="customers"?"/api/customers":"/api/suppliers",d=e==="customers"?"Customer":"Vendor";D({title:t?`Edit ${d}`:`Add New ${d}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${l((t==null?void 0:t.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${l((t==null?void 0:t.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((t==null?void 0:t.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${l((t==null?void 0:t.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Ct.map(r=>{var c,m;return`<option ${r===((t==null?void 0:t.state)||((m=(c=n.boot)==null?void 0:c.business)==null?void 0:m.state)||"Maharashtra")?"selected":""}>${l(r)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${l((t==null?void 0:t.billing_address)||"")}"></div>
      <div class="row-2">
        ${t?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=P);const c=document.getElementById("masDelBtn");c&&(c.onclick=async()=>{await B(`${a}/${t.id}`,{method:"DELETE"}),await n.reloadBoot(),P(),k(`${d} deleted`),s()}),document.getElementById("masPartyForm").onsubmit=async m=>{m.preventDefault();const i=JSON.stringify(Object.fromEntries(new FormData(m.target).entries()));t?await B(`${a}/${t.id}`,{method:"PUT",body:i}):await B(a,{method:"POST",body:i}),await n.reloadBoot(),P(),k(`${d} saved`),s()}}})}async function za(e,t){let n="sales";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>t.back();const a=await B(`/api/reports/${n}`);let d=[];if(n==="gst"&&a&&!Array.isArray(a)&&(a.outward||a.inward)){const c=a.outward||{},m=a.inward||{},i=Number(c.cgst||0)+Number(c.sgst||0)+Number(c.igst||0)+Number(c.cess||0),b=Number(m.cgst||0)+Number(m.sgst||0)+Number(m.igst||0)+Number(m.cess||0);d=[{label:"Outward CGST (Sales)",status:"GSTR-1",amount:Number(c.cgst||0)},{label:"Outward SGST (Sales)",status:"GSTR-1",amount:Number(c.sgst||0)},{label:"Outward IGST (Sales)",status:"GSTR-1",amount:Number(c.igst||0)},{label:"Inward CGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.cgst||0)},{label:"Inward SGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.sgst||0)},{label:"Inward IGST (Purchases)",status:"GSTR-2B ITC",amount:Number(m.igst||0)},{label:"Net GST Payable (Outward - Input)",status:"GSTR-3B",amount:Number((i-b).toFixed(2))}]}else d=Array.isArray(a)?a:a.rows||[];const r=n==="gst"&&d.length?Number(d[d.length-1].amount||0):d.reduce((c,m)=>c+Number(m.grand_total??m.amount??m.balance??m.stock_value??m.profit??0),0);e.innerHTML=`
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales","Sales"],["purchases","Purchases"],["gst","GST"],["stock","Stock"],["profit","Profit"],["outstanding","Outstanding"]].map(([c,m])=>`
            <button type="button" class="filter-chip ${n===c?"active":""}" data-rtype="${c}">${m}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${n.toUpperCase()} (${d.length} rows)</span><strong style="color:#f5c518">${S(r)}</strong></div>
        </section>
        ${d.length?d.slice(0,50).map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(c.name||c.number||c.customer_name||c.supplier_name||c.month||c.label||"Record")}</div><div class="text-xs muted">${l(c.invoice_date||c.purchase_date||c.status||c.hsn_sac||"")}</div></div>
              <strong>${S(c.grand_total??c.amount??c.balance??c.stock_value??c.profit??0)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No rows in this report.</div>'}
      </div>`,document.getElementById("repBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-rtype]").forEach(c=>{c.onclick=()=>{n=c.dataset.rtype,s()}})}s()}async function Ma(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back();const s=await B("/api/banking"),a=s.accounts||[],d=s.transactions||[];e.innerHTML=`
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
              <strong>${S(r.current_balance??r.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${d.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${d.slice(0,20).map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${l(r.party_name||r.description||r.txn_type)}</div><div class="text-xs muted">${L(r.txn_date)} · ${l(r.txn_type)}</div></div>
              <strong style="color:${r.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${S(r.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>t.back(),document.getElementById("bnkAddBtn").onclick=()=>{D({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async r=>{r.preventDefault(),await B("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),P(),k("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!a.length)return k("Add an account first");D({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${a.map(r=>`<option value="${r.id}">${l(r.account_name||r.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${U()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async r=>{r.preventDefault(),await B("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),P(),k("Transaction saved"),n()}}})}}n()}async function ja(e,t){let n="coa";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>t.back();const[d,r,c,m]=await Promise.all([B("/api/chart-of-accounts").catch(()=>[]),B("/api/journal-entries").catch(()=>[]),B("/api/accounting-reports").catch(()=>[]),B("/api/reports/profit").catch(()=>[])]);a(Array.isArray(d)?d:d.rows||[],Array.isArray(r)?r:r.rows||[],Array.isArray(c)?c:[],Array.isArray(m)?m:[])}function a(d,r,c,m){const i=u=>d.filter(h=>String(h.account_type||h.type||"").toLowerCase()===u).reduce((h,g)=>h+Number(g.closing_balance??g.balance??0),0),b=i("asset"),o=i("liability")+i("equity"),p=i("income"),v=i("expense"),w=m.reduce((u,h)=>u+Number(h.profit||0),0)||p-v;e.innerHTML=`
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
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(u.account_name||u.name)}</div><div class="text-xs muted">${l(u.account_group||u.type||"")} · ${l(u.account_type||"")}</div></div><strong>${S(u.closing_balance??u.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?r.length?r.slice(0,50).map(u=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${l(u.entry_name||u.journal_no||u.narration||"Journal")}</div><div class="text-xs muted">${l(u.journal_no||"")} · ${L(u.entry_date)}${u.debit_account_name?` · ${l(u.debit_account_name)} → ${l(u.credit_account_name||"")}`:""}</div></div><strong>${S(u.amount||u.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${S(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${S(o)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${S(p)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${S(v)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${w>=0?"#16a34a":"#dc2626"}">${S(w)}</strong></div>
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
      </div>`,document.getElementById("accBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-at]").forEach(u=>{u.onclick=()=>{n=u.dataset.at,a(d,r,c,m)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?D({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async u=>{u.preventDefault(),await B("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),P(),k("Account added"),s()}}}):n==="journal"?D({title:"Post Journal Entry",html:`<form id="jvAddForm">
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
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async u=>{u.preventDefault(),await B("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),P(),k("Journal posted"),s()}}}):(await B("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${U()})`,date_range:`${U()} to ${U()}`,data:{assets:b,liabilities:o,income:p,expense:v,profitNet:w}})}),k("Accounting snapshot saved"),s())}}s()}async function Ua(e,t){var a;const n=((a=t.boot)==null?void 0:a.business)||{},s=await B("/api/digital-signature/profile").catch(()=>({}));e.innerHTML=`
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
    </div>`,document.getElementById("dsBackBtn").onclick=()=>t.back(),document.getElementById("dsForm").onsubmit=async d=>{d.preventDefault(),await B("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(d.target).entries()))}),k("Signatory profile saved")}}async function Ha(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${Q(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const a=(await B("/api/staff")).rows||[];e.innerHTML=`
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
      </div>`,document.getElementById("stfBackBtn").onclick=()=>t.back();const d=(r=null)=>{D({title:r?`Edit ${r.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${l((r==null?void 0:r.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${l((r==null?void 0:r.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${l((r==null?void 0:r.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(c=>`<option ${((r==null?void 0:r.role)||"Staff")===c?"selected":""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>${r?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(c.target).entries());m.password||delete m.password,r?await B(`/api/staff/${r.id}`,{method:"PUT",body:JSON.stringify(m)}):await B("/api/staff",{method:"POST",body:JSON.stringify(m)}),P(),k("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>d(null),e.querySelectorAll(".stf-edit-btn").forEach(r=>{r.onclick=()=>{const c=a.find(m=>String(m.id)===r.dataset.id);c&&d(c)}}),e.querySelectorAll(".stf-del-btn").forEach(r=>{r.onclick=async()=>{await B(`/api/staff/${r.dataset.id}`,{method:"DELETE"}),k("Staff removed"),n()}})}n()}async function Ga(e,t){let n="records";async function s(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>t.back();const[d,r,c]=await Promise.all([B("/api/gst-filing/session").catch(()=>null),B("/api/gst-filing/records").catch(()=>[]),B("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);a(d,Array.isArray(r)?r:[],c)}function a(d,r,c){var i,b,o,p,v,w;const m=c.rows||[];e.innerHTML=`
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
              <div><div class="fw-700">${l(u.supplier_name||u.supplier_gstin)}</div><div class="text-xs muted">${l(u.return_type)} · ${l(u.invoice_number)} · ${L(u.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${S(u.taxable_amount??u.taxable_value??0)}</strong><div class="text-xs muted">Tax ${S(u.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${u.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((i=c.summary)==null?void 0:i.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=c.summary)==null?void 0:b.mismatch)??((o=c.summary)==null?void 0:o.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((p=c.summary)==null?void 0:p.missing)??(((v=c.summary)==null?void 0:v.missing_in_books)??0)+(((w=c.summary)==null?void 0:w.missing_in_portal)??0)}</strong></div>
          </section>
          ${m.slice(0,40).map(u=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${l(u.supplier_name||u.supplier_gstin||"-")}</div><div class="text-xs muted">${l(u.invoice_number)} · Portal ${S(u.portal_tax||0)} vs Books ${S(u.books_tax||0)}</div></div>
                <span class="${mt(u.status==="Matched"?"Paid":"Cancelled")}">${l(u.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>t.back(),e.querySelectorAll("[data-gt]").forEach(u=>{u.onclick=()=>{n=u.dataset.gt,a(d,r,c)}}),document.getElementById("gstConnBtn").onclick=()=>{var u,h;D({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${l((d==null?void 0:d.gstin)||((h=(u=t.boot)==null?void 0:u.business)==null?void 0:h.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${l((d==null?void 0:d.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async g=>{g.preventDefault(),await B("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(g.target).entries()),connected:!0})}),P(),k("GST session saved"),s()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{D({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${U().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${U()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async u=>{u.preventDefault(),await B("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(u.target).entries()))}),P(),k("Record added"),s()}}})},e.querySelectorAll(".gst-del-rec").forEach(u=>{u.onclick=async()=>{await B(`/api/gst-filing/records/${u.dataset.id}`,{method:"DELETE"}),k("Removed"),s()}})}s()}async function Wa(e,t){const n=await B("/api/tax-settings");e.innerHTML=`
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
    </div>`,document.getElementById("taxBackBtn").onclick=()=>t.back(),document.getElementById("mobTaxForm").onsubmit=async s=>{s.preventDefault();const a=s.target;await B("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:a.gstin.value.trim(),pan:a.pan.value.trim(),tax_inclusive_default:a.tax_inclusive_default.checked?1:0,invoice_autosync:a.invoice_autosync.checked?1:0,terms_conditions:a.terms_conditions.value})}),k("Tax settings synced"),await t.reloadBoot()}}async function Va(e,t){async function n(){e.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${Q(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const s=await B("/api/deleted-documents");e.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${s.length})</h1></div>
        ${s.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${s.length?s.map(d=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${l(d.doc_type)} · ${l(d.doc_number)}</div><div class="text-xs muted">${l(d.party_name||"-")} · Deleted ${L(d.deleted_date)}</div></div>
              <strong>${S(d.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${d.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${d.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>t.back();const a=document.getElementById("resAllBtn");a&&(a.onclick=async()=>{await B("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:s.map(d=>d.id)})}),k("All documents restored"),await t.reloadBoot(),n()}),e.querySelectorAll(".res-ok-btn").forEach(d=>{d.onclick=async()=>{await B(`/api/deleted-documents/${d.dataset.id}/restore`,{method:"POST",body:"{}"}),k("Document restored & synced"),await t.reloadBoot(),n()}}),e.querySelectorAll(".res-perm-btn").forEach(d=>{d.onclick=async()=>{await B(`/api/deleted-documents/${d.dataset.id}`,{method:"DELETE"}),k("Removed permanently"),n()}})}n()}const Je=document.getElementById("app"),ee={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},kt=new Map;let St=null,De=0;function Qa(){const e=document.querySelectorAll(".ref-overlay-page");if(!e.length)return!1;const t=e[e.length-1],n=t.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():t.remove(),!0}const R={boot:null,activeTab:"home",screen:"home",params:{},history:[]},O={get boot(){return R.boot},getScreenState(e,t={}){return kt.has(e)||kt.set(e,{...t}),kt.get(e)},setScreenState(e,t={}){const n=kt.get(e)||{};kt.set(e,{...n,...t})},navigate(e,t={}){if(!(R.screen===e&&JSON.stringify(R.params||{})===JSON.stringify(t||{}))){const s=window.scrollY||document.documentElement.scrollTop||0;R.history.push({tab:R.activeTab,screen:R.screen,params:R.params,scrollY:s}),R.history.length>50&&R.history.shift()}["home","pay","settings"].includes(e)&&(R.activeTab=e),R.screen=e,R.params=t,ee[R.activeTab]={screen:e,params:t},St=0,lt()},switchTab(e){if(e==="contact"){be(O);return}const t=ee[e]||{screen:e,params:{}};if(e!==R.activeTab||t.screen!==R.screen){const n=window.scrollY||document.documentElement.scrollTop||0;R.history.push({tab:R.activeTab,screen:R.screen,params:R.params,scrollY:n}),R.history.length>50&&R.history.shift()}R.activeTab=e,R.screen=t.screen,R.params=t.params,St=0,lt()},back(e={}){if(tt){vt();return}if(document.getElementById("nbSheetBackdrop")){P();return}if(Qa())return;const t=R.history.pop();if(t){R.activeTab=t.tab,R.screen=t.screen,R.params=t.params||{},ee[t.tab]={screen:t.screen,params:t.params||{}},St=Number(t.scrollY||0),lt();return}if(R.screen!=="home"){R.activeTab="home",R.screen="home",R.params={},St=0,lt();return}if(e.fromHardwareBack){const n=Date.now();n-De<2e3?ne.exitApp():(De=n,k("Press back again to exit"))}},rerender(){lt()},async reloadBoot(){R.boot=await B("/api/bootstrap")},openDrawer(){Ja()},async logout(){await B("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),z.token="",await Z.clearToken(),R.boot=null,R.history=[],kt.clear(),jt()}};function jt(){vt(),P(),zn(Je,{onLoginSuccess:async()=>{await O.reloadBoot(),R.activeTab="home",R.screen="home",R.history=[],lt()}})}let tt=null;function vt(){tt&&(tt.remove(),tt=null)}function Ja(){var n,s;vt();const e=((n=R.boot)==null?void 0:n.business)||{},t=((s=R.boot)==null?void 0:s.current_user)||{};tt=document.createElement("div"),tt.className="drawer-backdrop",tt.innerHTML=`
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
    </aside>`,tt.onclick=a=>{a.target===tt&&vt()},document.body.appendChild(tt),tt.querySelectorAll("[data-dn]").forEach(a=>{a.onclick=()=>{vt(),O.navigate(a.dataset.dn)}}),tt.querySelector("#drawerSwitchBiz").onclick=()=>{vt(),Vt(O)},tt.querySelector("#drawerSupport").onclick=()=>{vt(),be(O)},tt.querySelector("#drawerLogout").onclick=()=>{vt(),O.logout()}}function Mt(e){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}const qe={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function lt(){const e=R.screen==="invoice-create"||R.screen==="quotation-create"||R.screen==="receipt-create"||R.screen==="einvoice-setup"||R.screen==="eway-setup"||R.screen==="autosync-sync"||R.screen==="autosync-integration";Je.innerHTML=`
    <div class="app-shell ${e?"no-nav":""}">
      ${z.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${e?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${R.activeTab==="home"?"active":""}" data-tab="home">${Mt(V.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${R.activeTab==="pay"?"active":""}" data-tab="pay">${Mt(V.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${R.activeTab==="settings"?"active":""}" data-tab="settings">${Mt(V.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Mt(V.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const t=document.getElementById("retryNetBtn");t&&(t.onclick=()=>O.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(r=>{r.onclick=()=>O.switchTab(r.dataset.tab)});const n=document.getElementById("screenContent"),s=R.screen,a=()=>s==="home"?Ie(n,O):s==="all-modules"?Gn(n,O):s==="dashboard"?Wn(n,O):s==="pay"?Vn(n,O):s==="settings"?Jn(n,O):s==="help-center"?la(n,O):s==="invoice-create"?ha(n,O,R.params):s==="invoices"?Ne(n,O,"all"):s==="retail"?Ne(n,O,"retail"):s==="quotations"?pa(n,O):s==="quotation-create"?Ba(n,O,R.params):s==="einvoice-setup"?Mn(n,O):s==="eway-setup"?jn(n,O):s==="autosync-sync"?Un(n,O):s==="autosync-integration"?Hn(n,O):s==="payment-receipts"?Ce(n,O,"customer","Payment Receipts"):s==="receipt-create"?Ea(n,O):s==="payments-made"?Ce(n,O,"supplier","Payments Made"):s==="sales-orders"?ya(n,O):s==="purchases"?Na(n,O):s==="purchase-orders"?Ta(n,O):s==="vendor-refund-vouchers"?qa(n,O):s==="expenses"?Fa(n,O):s==="inventory"?Ra(n,O):s==="ledgers"?Oa(n,O):s==="masters"?La(n,O):s==="reports"?za(n,O):s==="banking"?Ma(n,O):s==="accounting"?ja(n,O):s==="digital-signature"?Ua(n,O):s==="staff"?Ha(n,O):s==="gst-filing"?Ga(n,O):s==="tax-settings"?Wa(n,O):s==="restore-deleted"?Va(n,O):qe[s]?va(n,O,qe[s]):Ie(n,O),d=St;St=null,Promise.resolve(a()).then(()=>{d!==null&&(window.scrollTo(0,d),setTimeout(()=>window.scrollTo(0,d),120))}).catch(r=>{if(k((r==null?void 0:r.message)||"Failed to load screen"),!n)return;n.innerHTML=`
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
      </div>`;const c=document.getElementById("errBackBtn"),m=document.getElementById("errBack2Btn"),i=document.getElementById("errRetryBtn");c&&(c.onclick=()=>O.back()),m&&(m.onclick=()=>O.back()),i&&(i.onclick=()=>lt())})}async function Ya(){if(!document.getElementById("nbToast")){const e=document.createElement("div");e.id="nbToast",e.className="toast",document.body.appendChild(e)}}async function Za(){await Ya(),await pn(),/^http:\/\/192\.168\.1\.16:4173$/i.test(z.serverUrl||"")&&(z.serverUrl="https://nstbooks.flybirdmedia.online",await Z.setServerUrl(z.serverUrl)),z.onUnauthorized=()=>{k("Session expired — sign in again"),jt()},z.onNetworkChange=()=>{R.boot&&lt()};try{await $e.setStyle({style:ae.Light}),await $e.setBackgroundColor({color:"#F5C518"})}catch{}try{ne.addListener("appStateChange",async({isActive:e})=>{if(e&&z.token&&R.boot)try{R.boot=await B("/api/bootstrap",{timeoutMs:8e3}),lt()}catch{}}),ne.addListener("backButton",()=>{O.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{we.hide().catch(()=>{})},350),z.token)try{R.boot=await B("/api/bootstrap",{timeoutMs:8e3}),lt()}catch(e){k((e==null?void 0:e.message)||"Please sign in"),jt()}else jt();try{await we.hide()}catch{}}Za();export{ke as E,ce as W,ut as _,rn as b};
