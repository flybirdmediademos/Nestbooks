(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const r of l.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(i){if(i.ep)return;i.ep=!0;const l=n(i);fetch(i.href,l)}})();const _n="modulepreload",kn=function(t,e){return new URL(t,e).href},zt={},ge=function(e,n,a){let i=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),c=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));i=Promise.allSettled(n.map(o=>{if(o=kn(o,a),o in zt)return;zt[o]=!0;const b=o.endsWith(".css"),p=b?'[rel="stylesheet"]':"";if(!!a)for(let y=r.length-1;y>=0;y--){const m=r[y];if(m.href===o&&(!b||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${o}"]${p}`))return;const v=document.createElement("link");if(v.rel=b?"stylesheet":_n,b||(v.as="script"),v.crossOrigin="",v.href=o,c&&v.setAttribute("nonce",c),document.head.appendChild(v),b)return new Promise((y,m)=>{v.addEventListener("load",y),v.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${o}`)))})}))}function l(r){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=r,window.dispatchEvent(u),!u.defaultPrevented)throw r}return i.then(r=>{for(const u of r||[])u.status==="rejected"&&l(u.reason);return e().catch(l)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Bn=t=>{const e=new Map;e.set("web",{name:"web"});const n=t.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},a=(l,r)=>{n.platforms.set(l,r)},i=l=>{n.platforms.has(l)&&(n.currentPlatform=n.platforms.get(l))};return n.addPlatform=a,n.setPlatform=i,n},Sn=t=>t.CapacitorPlatforms=Bn(t),sn=Sn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});sn.addPlatform;sn.setPlatform;var De;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(De||(De={}));class Te extends Error{constructor(e,n,a){super(e),this.message=e,this.code=n,this.data=a}}const En=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},In=t=>{var e,n,a,i,l;const r=t.CapacitorCustomPlatform||null,u=t.Capacitor||{},c=u.Plugins=u.Plugins||{},o=t.CapacitorPlatforms,b=()=>r!==null?r.name:En(t),p=((e=o==null?void 0:o.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||b,d=()=>p()!=="web",v=((n=o==null?void 0:o.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||d,y=x=>{const P=k.get(x);return!!(P!=null&&P.platforms.has(p())||g(x))},m=((a=o==null?void 0:o.currentPlatform)===null||a===void 0?void 0:a.isPluginAvailable)||y,f=x=>{var P;return(P=u.PluginHeaders)===null||P===void 0?void 0:P.find(h=>h.name===x)},g=((i=o==null?void 0:o.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||f,I=x=>t.console.error(x),S=(x,P,h)=>Promise.reject(`${h} does not have an implementation of "${P}".`),k=new Map,w=(x,P={})=>{const h=k.get(x);if(h)return console.warn(`Capacitor plugin "${x}" already registered. Cannot register plugins twice.`),h.proxy;const N=p(),_=g(x);let B;const z=async()=>(!B&&N in P?B=typeof P[N]=="function"?B=await P[N]():B=P[N]:r!==null&&!B&&"web"in P&&(B=typeof P.web=="function"?B=await P.web():B=P.web),B),$=(Y,U)=>{var j,ee;if(_){const H=_==null?void 0:_.methods.find(Q=>U===Q.name);if(H)return H.rtype==="promise"?Q=>u.nativePromise(x,U.toString(),Q):(Q,ae)=>u.nativeCallback(x,U.toString(),Q,ae);if(Y)return(j=Y[U])===null||j===void 0?void 0:j.bind(Y)}else{if(Y)return(ee=Y[U])===null||ee===void 0?void 0:ee.bind(Y);throw new Te(`"${x}" plugin is not implemented on ${N}`,De.Unimplemented)}},q=Y=>{let U;const j=(...ee)=>{const H=z().then(Q=>{const ae=$(Q,Y);if(ae){const re=ae(...ee);return U=re==null?void 0:re.remove,re}else throw new Te(`"${x}.${Y}()" is not implemented on ${N}`,De.Unimplemented)});return Y==="addListener"&&(H.remove=async()=>U()),H};return j.toString=()=>`${Y.toString()}() { [capacitor code] }`,Object.defineProperty(j,"name",{value:Y,writable:!1,configurable:!1}),j},O=q("addListener"),K=q("removeListener"),G=(Y,U)=>{const j=O({eventName:Y},U),ee=async()=>{const Q=await j;K({eventName:Y,callbackId:Q},U)},H=new Promise(Q=>j.then(()=>Q({remove:ee})));return H.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await ee()},H},te=new Proxy({},{get(Y,U){switch(U){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return _?G:O;case"removeListener":return K;default:return q(U)}}});return c[x]=te,k.set(x,{name:x,proxy:te,platforms:new Set([...Object.keys(P),..._?[N]:[]])}),te},E=((l=o==null?void 0:o.currentPlatform)===null||l===void 0?void 0:l.registerPlugin)||w;return u.convertFileSrc||(u.convertFileSrc=x=>x),u.getPlatform=p,u.handleError=I,u.isNativePlatform=v,u.isPluginAvailable=m,u.pluginMethodNoop=S,u.registerPlugin=E,u.Exception=Te,u.DEBUG=!!u.DEBUG,u.isLoggingEnabled=!!u.isLoggingEnabled,u.platform=u.getPlatform(),u.isNative=u.isNativePlatform(),u},Pn=t=>t.Capacitor=In(t),Xe=Pn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),fe=Xe.registerPlugin;Xe.Plugins;class St{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,n){let a=!1;this.listeners[e]||(this.listeners[e]=[],a=!0),this.listeners[e].push(n);const l=this.windowListeners[e];l&&!l.registered&&this.addWindowListener(l),a&&this.sendRetainedArgumentsForEvent(e);const r=async()=>this.removeListener(e,n);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,a){const i=this.listeners[e];if(!i){if(a){let l=this.retainedEventArguments[e];l||(l=[]),l.push(n),this.retainedEventArguments[e]=l}return}i.forEach(l=>l(n))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:a=>{this.notifyListeners(n,a)}}}unimplemented(e="not implemented"){return new Xe.Exception(e,De.Unimplemented)}unavailable(e="not available"){return new Xe.Exception(e,De.Unavailable)}async removeListener(e,n){const a=this.listeners[e];if(!a)return;const i=a.indexOf(n);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(a=>{this.notifyListeners(e,a)}))}}const qt=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ft=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Nn extends St{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(a=>{if(a.length<=0)return;let[i,l]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Ft(i).trim(),l=Ft(l).trim(),n[i]=l}),n}async setCookie(e){try{const n=qt(e.key),a=qt(e.value),i=`; expires=${(e.expires||"").replace("expires=","")}`,l=(e.path||"/").replace("path=",""),r=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${a||""}${i}; path=${l}; ${r};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}fe("CapacitorCookies",{web:()=>new Nn});const Cn=async t=>new Promise((e,n)=>{const a=new FileReader;a.onload=()=>{const i=a.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},a.onerror=i=>n(i),a.readAsDataURL(t)}),An=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(i=>i.toLocaleLowerCase()).reduce((i,l,r)=>(i[l]=t[e[r]],i),{})},Tn=(t,e=!0)=>t?Object.entries(t).reduce((a,i)=>{const[l,r]=i;let u,c;return Array.isArray(r)?(c="",r.forEach(o=>{u=e?encodeURIComponent(o):o,c+=`${l}=${u}&`}),c.slice(0,-1)):(u=e?encodeURIComponent(r):r,c=`${l}=${u}`),`${a}&${c}`},"").substr(1):null,Dn=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),i=An(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(i.includes("application/x-www-form-urlencoded")){const l=new URLSearchParams;for(const[r,u]of Object.entries(t.data||{}))l.set(r,u);n.body=l.toString()}else if(i.includes("multipart/form-data")||t.data instanceof FormData){const l=new FormData;if(t.data instanceof FormData)t.data.forEach((u,c)=>{l.append(c,u)});else for(const u of Object.keys(t.data))l.append(u,t.data[u]);n.body=l;const r=new Headers(n.headers);r.delete("content-type"),n.headers=r}else(i.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class zn extends St{async request(e){const n=Dn(e,e.webFetchExtra),a=Tn(e.params,e.shouldEncodeUrlParams),i=a?`${e.url}?${a}`:e.url,l=await fetch(i,n),r=l.headers.get("content-type")||"";let{responseType:u="text"}=l.ok?e:{};r.includes("application/json")&&(u="json");let c,o;switch(u){case"arraybuffer":case"blob":o=await l.blob(),c=await Cn(o);break;case"json":c=await l.json();break;case"document":case"text":default:c=await l.text()}const b={};return l.headers.forEach((p,d)=>{b[d]=p}),{data:c,headers:b,status:l.status,url:l.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}fe("CapacitorHttp",{web:()=>new zn});const ht=fe("App",{web:()=>ge(()=>import("./web-mbs_WAi0.js"),[],import.meta.url).then(t=>new t.AppWeb)}),Lt=fe("SplashScreen",{web:()=>ge(()=>import("./web-7mxZ9FDC.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var xt;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(xt||(xt={}));var Rt;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(Rt||(Rt={}));const Ot=fe("StatusBar"),jt=fe("Network",{web:()=>ge(()=>import("./web-aLhcpwLO.js"),[],import.meta.url).then(t=>new t.NetworkWeb)}),Et=fe("Preferences",{web:()=>ge(()=>import("./web-CgNkTdPz.js"),[],import.meta.url).then(t=>new t.PreferencesWeb)});async function Je(t,e){const n=e==null?"":String(e);try{await Et.set({key:t,value:n})}catch{localStorage.setItem(t,n)}}async function Ve(t,e=""){try{const{value:n}=await Et.get({key:t});return n??e}catch{return localStorage.getItem(t)??e}}async function qn(t){try{await Et.remove({key:t})}catch{localStorage.removeItem(t)}}function It(){var t,e;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((e=(t=window.Capacitor)==null?void 0:t.isNativePlatform)!=null&&e.call(t))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const ie={getServerUrl:()=>Ve("nb_server_url",It()),setServerUrl:t=>Je("nb_server_url",String(t||"").trim().replace(/\/+$/,"")),getToken:()=>Ve("nb_auth_token",""),setToken:t=>Je("nb_auth_token",t),clearToken:()=>qn("nb_auth_token"),getBusinessId:()=>Ve("nb_business_id",""),setBusinessId:t=>Je("nb_business_id",t?String(t):""),getLastIdentifier:()=>Ve("nb_last_identifier",""),setLastIdentifier:t=>Je("nb_last_identifier",t||"")},V={serverUrl:It(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function Fn(){V.serverUrl=await ie.getServerUrl(),V.token=await ie.getToken(),V.businessId=await ie.getBusinessId();try{const t=await jt.getStatus();V.online=!!t.connected,jt.addListener("networkStatusChange",e=>{V.online=!!e.connected,V.onNetworkChange&&V.onNetworkChange(V.online)})}catch{V.online=typeof navigator<"u"?navigator.onLine:!0}}function ze(t){return t?/^https?:\/\/|^data:/i.test(t)?t:`${V.serverUrl}${t.startsWith("/")?"":"/"}${t}`:""}async function A(t,e={}){const n=V.serverUrl||It(),a={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...e.headers||{}};V.token&&(a.Authorization=`Bearer ${V.token}`),V.businessId&&(a["X-Business-Id"]=String(V.businessId));const i=Number(e.timeoutMs||15e3),l=new AbortController,r=setTimeout(()=>l.abort(),i);let u;try{u=await fetch(`${n}${t}`,{cache:"no-store",...e,headers:a,signal:l.signal})}catch(o){throw(o==null?void 0:o.name)==="AbortError"?new Error(`Server timed out (${n}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${n}). Check internet or Server URL.`)}finally{clearTimeout(r)}const c=await u.json().catch(()=>({}));if(u.status===401&&!e.skipAuthRedirect)throw V.token="",await ie.clearToken(),V.onUnauthorized&&V.onUnauthorized(),new Error(c.error||"Session expired. Please sign in again.");if(!u.ok)throw new Error(c.error||`Request failed (${u.status})`);return c}async function Ln(t){const e=String(t||"").trim().replace(/\/+$/,""),n=new AbortController,a=setTimeout(()=>n.abort(),1e4);try{const i=await fetch(`${e}/api/health`,{headers:{"X-Client-Platform":"android"},signal:n.signal});if(!i.ok)throw new Error(`HTTP ${i.status}`);return i.json()}catch(i){throw(i==null?void 0:i.name)==="AbortError"?new Error("Connection timed out (10s)"):i}finally{clearTimeout(a)}}const et="1.0.11",me={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},Rn=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Fe=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Chandigarh","Puducherry"],rt=["PCS","NOS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],Me=[0,5,12,18,28],On=fe("Browser",{web:()=>ge(()=>import("./web-DbVxbtF7.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),jn=fe("Share",{web:()=>ge(()=>import("./web-UG8lwroL.js"),[],import.meta.url).then(t=>new t.ShareWeb)});var wt;(function(t){t.Documents="DOCUMENTS",t.Data="DATA",t.Library="LIBRARY",t.Cache="CACHE",t.External="EXTERNAL",t.ExternalStorage="EXTERNAL_STORAGE"})(wt||(wt={}));var Mt;(function(t){t.UTF8="utf8",t.ASCII="ascii",t.UTF16="utf16"})(Mt||(Mt={}));const Mn=fe("Filesystem",{web:()=>ge(()=>import("./web-C1SY3IIk.js"),[],import.meta.url).then(t=>new t.FilesystemWeb)});var ke;(function(t){t.Prompt="PROMPT",t.Camera="CAMERA",t.Photos="PHOTOS"})(ke||(ke={}));var Le;(function(t){t.Rear="REAR",t.Front="FRONT"})(Le||(Le={}));var $t;(function(t){t.Uri="uri",t.Base64="base64",t.DataUrl="dataUrl"})($t||($t={}));class ln extends St{async getPhoto(e){return new Promise(async(n,a)=>{if(e.webUseInput||e.source===ke.Photos)this.fileInputExperience(e,n,a);else if(e.source===ke.Prompt){let i=document.querySelector("pwa-action-sheet");i||(i=document.createElement("pwa-action-sheet"),document.body.appendChild(i)),i.header=e.promptLabelHeader||"Photo",i.cancelable=!1,i.options=[{title:e.promptLabelPhoto||"From Photos"},{title:e.promptLabelPicture||"Take Picture"}],i.addEventListener("onSelection",async l=>{l.detail===0?this.fileInputExperience(e,n,a):this.cameraExperience(e,n,a)})}else this.cameraExperience(e,n,a)})}async pickImages(e){return new Promise(async(n,a)=>{this.multipleFileInputExperience(n,a)})}async cameraExperience(e,n,a){if(customElements.get("pwa-camera-modal")){const i=document.createElement("pwa-camera-modal");i.facingMode=e.direction===Le.Front?"user":"environment",document.body.appendChild(i);try{await i.componentOnReady(),i.addEventListener("onPhoto",async l=>{const r=l.detail;r===null?a(new Te("User cancelled photos app")):r instanceof Error?a(r):n(await this._getCameraPhoto(r,e)),i.dismiss(),document.body.removeChild(i)}),i.present()}catch{this.fileInputExperience(e,n,a)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(e,n,a)}fileInputExperience(e,n,a){let i=document.querySelector("#_capacitor-camera-input");const l=()=>{var r;(r=i.parentNode)===null||r===void 0||r.removeChild(i)};i||(i=document.createElement("input"),i.id="_capacitor-camera-input",i.type="file",i.hidden=!0,document.body.appendChild(i),i.addEventListener("change",r=>{const u=i.files[0];let c="jpeg";if(u.type==="image/png"?c="png":u.type==="image/gif"&&(c="gif"),e.resultType==="dataUrl"||e.resultType==="base64"){const o=new FileReader;o.addEventListener("load",()=>{if(e.resultType==="dataUrl")n({dataUrl:o.result,format:c});else if(e.resultType==="base64"){const b=o.result.split(",")[1];n({base64String:b,format:c})}l()}),o.readAsDataURL(u)}else n({webPath:URL.createObjectURL(u),format:c}),l()}),i.addEventListener("cancel",r=>{a(new Te("User cancelled photos app")),l()})),i.accept="image/*",i.capture=!0,e.source===ke.Photos||e.source===ke.Prompt?i.removeAttribute("capture"):e.direction===Le.Front?i.capture="user":e.direction===Le.Rear&&(i.capture="environment"),i.click()}multipleFileInputExperience(e,n){let a=document.querySelector("#_capacitor-camera-input-multiple");const i=()=>{var l;(l=a.parentNode)===null||l===void 0||l.removeChild(a)};a||(a=document.createElement("input"),a.id="_capacitor-camera-input-multiple",a.type="file",a.hidden=!0,a.multiple=!0,document.body.appendChild(a),a.addEventListener("change",l=>{const r=[];for(let u=0;u<a.files.length;u++){const c=a.files[u];let o="jpeg";c.type==="image/png"?o="png":c.type==="image/gif"&&(o="gif"),r.push({webPath:URL.createObjectURL(c),format:o})}e({photos:r}),i()}),a.addEventListener("cancel",l=>{n(new Te("User cancelled photos app")),i()})),a.accept="image/*",a.click()}_getCameraPhoto(e,n){return new Promise((a,i)=>{const l=new FileReader,r=e.type.split("/")[1];n.resultType==="uri"?a({webPath:URL.createObjectURL(e),format:r,saved:!1}):(l.readAsDataURL(e),l.onloadend=()=>{const u=l.result;n.resultType==="dataUrl"?a({dataUrl:u,format:r,saved:!1}):a({base64String:u.split(",")[1],format:r,saved:!1})},l.onerror=u=>{i(u)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new ln;const Un=fe("Camera",{web:()=>new ln}),s=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),J=()=>new Date().toISOString().slice(0,10);function Be(t,e){const n=new Date(t||J());return n.setDate(n.getDate()+Number(e||0)),n.toISOString().slice(0,10)}function T(t,e="₹"){const n=Number(t||0),a=n<0?"-":"",i=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n));return`${a}${e}${i}`}function Qe(t,e="₹"){const n=Number(t||0);return n===0?`${e}0`:T(n,e)}function M(t){if(!t)return"-";const e=String(t).match(/^(\d{4})-(\d{2})-(\d{2})/);return e?`${e[3]}-${e[2]}-${e[1]}`:String(t)}function ye(t){const e=String(t||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(e)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(e)?"chip chip-cancelled":["draft"].includes(e)?"chip chip-draft":"chip chip-unpaid"}let Ut;function C(t){const e=document.getElementById("nbToast");e&&(e.textContent=t,e.classList.add("show"),clearTimeout(Ut),Ut=setTimeout(()=>e.classList.remove("show"),2600))}function Z(t=3){return Array.from({length:t}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function F({title:t="",html:e="",center:n=!1,onOpen:a=null}){D();const i=document.createElement("div");i.id="nbSheetBackdrop",i.className=`sheet-backdrop ${n?"center":""}`,i.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${n?"":'<div class="sheet-handle"></div>'}
      ${t?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${s(t)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${e}</div>
    </div>`,i.addEventListener("click",r=>{r.target===i&&D()}),document.body.appendChild(i);const l=document.getElementById("nbSheetCloseBtn");return l&&(l.onclick=D),a&&a(i),i}function D(){const t=document.getElementById("nbSheetBackdrop");t&&t.remove()}function Se({title:t,message:e,confirmLabel:n="Confirm",danger:a=!1}){return new Promise(i=>{F({title:t,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${s(e)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${a?"btn-danger":"btn-dark"}" id="nbConfirmOk">${s(n)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{D(),i(!1)},document.getElementById("nbConfirmOk").onclick=()=>{D(),i(!0)}}})})}async function be(t){var e;if(t)try{if(/^(tel:|mailto:|upi:|whatsapp:)/i.test(t)||/^https?:\/\/wa\.me\//i.test(t)){if((e=window.NestBooksNative)!=null&&e.openExternal){window.NestBooksNative.openExternal(t);return}if(!/^https?:/i.test(t)){window.location.href=t;return}}await On.open({url:t})}catch{window.open(t,"_blank")}}function pe(t,e="Nest Books Document"){var a;if((a=window.NestBooksNative)!=null&&a.printHtml){window.NestBooksNative.printHtml(t,e);return}const n=window.open("","_blank");n?(n.document.write(t),n.document.close(),setTimeout(()=>n.print(),300)):C("Print preview opened")}function he(t="invoice",e="",n=""){return`${([t,e,n].map(l=>String(l||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function xe(t="",e=""){const n=String(t||e||"Customer").trim(),a=String(e||"Nest Books").trim();return`Hello ${n},

Here's the recent document you created with ${a} - GST Invoice Manager.`}async function Hn(t){var l;const[{jsPDF:e},n]=await Promise.all([ge(()=>import("./jspdf.es.min-XD6syNLR.js").then(r=>r.j),[],import.meta.url),ge(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),a=n.default||n,i=document.createElement("iframe");i.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(i);try{await new Promise(S=>{let k=!1;const w=()=>{k||(k=!0,S())};i.onload=w;const E=i.contentDocument;E&&(E.open(),E.write(t),E.close()),setTimeout(w,180)});const r=i.contentDocument,u=Array.from((r==null?void 0:r.images)||[]);u.length&&await Promise.race([Promise.all(u.map(S=>S.complete?Promise.resolve():new Promise(k=>{S.onload=k,S.onerror=k}))),new Promise(S=>setTimeout(S,1500))]),await new Promise(S=>setTimeout(S,60));const c=(r==null?void 0:r.querySelector(".sheet"))||(r==null?void 0:r.body),o=Math.max((c==null?void 0:c.scrollHeight)||1123,((l=r==null?void 0:r.body)==null?void 0:l.scrollHeight)||1123);i.style.height=`${o+40}px`;const b=await a(c,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:o+40}),p=new e({orientation:"portrait",unit:"pt",format:"a4"}),d=p.internal.pageSize.getWidth(),v=p.internal.pageSize.getHeight(),y=16,m=d-y*2,f=v-y*2,g=Math.floor(b.width*f/m);if(b.height<=Math.round(g*1.06)){const S=Math.min(1,g/b.height),k=m*S,w=b.height*m/b.width*S,E=y+(m-k)/2;p.addImage(b.toDataURL("image/jpeg",.94),"JPEG",E,y,k,w,void 0,"FAST")}else{let S=0,k=0;const w=Math.round(b.width*.03);for(;S<b.height;){const E=b.height-S;if(k>0&&E<=w)break;const x=Math.min(g,E),P=document.createElement("canvas");P.width=b.width,P.height=x;const h=P.getContext("2d");h.fillStyle="#ffffff",h.fillRect(0,0,P.width,P.height),h.drawImage(b,0,S,b.width,x,0,0,b.width,x),k>0&&p.addPage();const N=x*m/b.width;p.addImage(P.toDataURL("image/jpeg",.94),"JPEG",y,y,m,N,void 0,"FAST"),S+=x,k+=1}}const I=p.output("datauristring");return String(I||"").split(",")[1]||""}finally{i.remove()}}function Ue(t,e,{showZoomToggle:n=!0,compact:a=!1,onHeightChange:i=null}={}){if(!t)return()=>{};const l=794;let r=!1,u=1100;t.innerHTML=`
    ${n?`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;padding:0 2px">
        <span style="font-size:11.5px;font-weight:600;color:#475569">A4 Print Preview</span>
        <div style="display:inline-flex;background:#cbd5e1;border-radius:999px;padding:2px;gap:2px">
          <button type="button" data-pzoom="fit" style="border:0;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;background:#171022;color:#fff">Fit Page</button>
          <button type="button" data-pzoom="full" style="border:0;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;background:transparent;color:#334155">100% Zoom</button>
        </div>
      </div>
    `:""}
    <div data-pdf-scroll style="width:100%;max-width:100%;min-width:0;box-sizing:border-box;${a?"overflow:hidden;":"flex:1;min-height:0;overflow:auto;"}">
      <div data-pdf-paper style="position:relative;width:100%;margin:${r?"0":"0 auto"};background:#fff;border-radius:${a?"4px":"6px"};box-shadow:${a?"none":"0 4px 16px rgba(15,23,42,0.14)"};overflow:hidden;">
        <iframe data-pdf-frame title="Document PDF Preview" scrolling="no" style="position:absolute;top:0;left:0;width:${l}px;height:${u}px;border:0;background:#fff;transform-origin:top left;pointer-events:none;"></iframe>
      </div>
    </div>`;const c=t.querySelector("[data-pdf-scroll]"),o=t.querySelector("[data-pdf-paper]"),b=t.querySelector("[data-pdf-frame]"),p=t.querySelector('[data-pzoom="fit"]'),d=t.querySelector('[data-pzoom="full"]');function v(){if(!o||!b||!t.isConnected)return;const f=(c==null?void 0:c.clientWidth)||t.clientWidth||(window.innerWidth||360)-24,g=Math.max(240,(window.innerWidth||f)-16),I=Math.max(240,a?f:Math.min(f,g)),S=r?1:Math.min(a?.48:1.05,I/l),k=Math.round(l*S),w=Math.round(u*S);b.style.height=`${u}px`,b.style.transform=`scale(${S})`,o.style.width=`${k}px`,o.style.height=`${w}px`,o.style.margin=k<=I?"0 auto":"0",p&&d&&(p.style.background=r?"transparent":"#171022",p.style.color=r?"#334155":"#fff",d.style.background=r?"#171022":"transparent",d.style.color=r?"#fff":"#334155"),i&&i(w)}b.onload=()=>{var f,g;try{const I=b.contentDocument,S=I==null?void 0:I.querySelector(".sheet");u=Math.max(980,Number(((f=I==null?void 0:I.documentElement)==null?void 0:f.scrollHeight)||0),Number(((g=I==null?void 0:I.body)==null?void 0:g.scrollHeight)||0),Number((S==null?void 0:S.scrollHeight)||0))+10}catch{}v()},p&&d&&(p.onclick=()=>{r=!1,v()},d.onclick=()=>{r=!0,v()}),b.srcdoc=e,v();const y=requestAnimationFrame(()=>v()),m=()=>v();return window.addEventListener("resize",m),()=>{cancelAnimationFrame(y),window.removeEventListener("resize",m)}}async function le({html:t,filename:e="invoice.pdf",title:n="Invoice PDF",text:a="",phone:i="",preferWhatsApp:l=!1}){var r,u,c,o;try{C("Generating PDF...");const b=e.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),p=await Hn(t);if(!p)throw new Error("Empty PDF output");if(Number(((u=(r=window.NestBooksNative)==null?void 0:r.getBridgeVersion)==null?void 0:u.call(r))||0)>=2&&((c=window.NestBooksNative)!=null&&c.sharePdfBase64)){window.NestBooksNative.sharePdfBase64(p,b,a||"",i||"",!!l);return}try{const v=await Mn.writeFile({path:b,data:p,directory:wt.Cache});await jn.share({title:n,text:a,url:v.uri,dialogTitle:l?"Send PDF via WhatsApp":n});return}catch(v){if(/cancel/i.test(String((v==null?void 0:v.message)||"")))return;if((o=window.NestBooksNative)!=null&&o.sharePdfBase64){window.NestBooksNative.sharePdfBase64(p,b,a||"","",!1);return}const y=atob(p),m=new Uint8Array(y.length);for(let S=0;S<y.length;S+=1)m[S]=y.charCodeAt(S);const f=new Blob([m],{type:"application/pdf"}),g=URL.createObjectURL(f),I=document.createElement("a");I.href=g,I.download=b,document.body.appendChild(I),I.click(),I.remove(),setTimeout(()=>URL.revokeObjectURL(g),5e3),l?tt(a||n,i):C(`Saved ${b}`)}}catch(b){C((b==null?void 0:b.message)||"Could not create PDF, sharing text instead"),l&&tt(a||n,i)}}function tt(t,e=""){const n=String(e||"").replace(/\D/g,""),a=n.length===10?`91${n}`:n,i=a?`https://wa.me/${a}?text=${encodeURIComponent(t)}`:`https://wa.me/?text=${encodeURIComponent(t)}`;be(i)}function rn({to:t="",subject:e="",body:n=""}){const a=`mailto:${encodeURIComponent(t)}?subject=${encodeURIComponent(e)}&body=${encodeURIComponent(n)}`;be(a)}async function Ie(){try{const t=await Un.getPhoto({quality:75,allowEditing:!1,resultType:$t.DataUrl,source:ke.Prompt});return{dataBase64:t.dataUrl,filename:`photo_${Date.now()}.${t.format||"jpeg"}`}}catch{return new Promise(t=>{const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var i;const n=(i=e.files)==null?void 0:i[0];if(!n)return t(null);const a=new FileReader;a.onload=()=>t({dataBase64:a.result,filename:n.name}),a.readAsDataURL(n)},e.click()})}}function $e(t,e){if(!e||e==="all")return!0;if(!t)return!1;const n=String(t).slice(0,10),a=J();return e==="today"?n===a:e==="month"?n.slice(0,7)===a.slice(0,7):e==="30d"?n>=Be(a,-30):!0}function nt({title:t="Select",items:e=[],labelFn:n=r=>r.name||"",subFn:a=()=>"",placeholder:i="Type to search...",onSelect:l}){const r=document.getElementById("nbPickerBackdrop");r&&r.remove();const u=document.createElement("div");u.id="nbPickerBackdrop",u.className="sheet-backdrop",u.style.zIndex="10002",u.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${s(t)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${s(i)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(u);const c=()=>u.remove();u.addEventListener("click",d=>{d.target===u&&c()}),document.getElementById("nbPickerCloseBtn").onclick=c;const o=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function p(d=""){const v=d.trim().toLowerCase(),y=e.filter(m=>v?`${n(m)} ${a(m)}`.toLowerCase().includes(v):!0).slice(0,60);o.innerHTML=y.length?y.map((m,f)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${f}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${s(n(m))}</div>
          ${a(m)?`<div class="text-xs muted">${s(a(m))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',o.querySelectorAll(".nb-pick-item").forEach(m=>{m.onclick=()=>{const f=y[Number(m.dataset.idx)];c(),f&&l&&l(f)}})}b.oninput=d=>p(d.target.value),p(""),setTimeout(()=>b.focus(),50)}const Wn=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,Gn=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,Jn=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,Vn=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,Qn=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,Yn=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,Zn=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,Kn=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Xn=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,ea=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,ta=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,na=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,aa=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,ia=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,oa=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,sa=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,la=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,ra=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,da=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,ca=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,pa=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,L={invoices:Wn,retail:Gn,quotation:Jn,einvoice:Vn,eway:Qn,autosync:Yn,proforma:Zn,receipts:Kn,debitnote:Xn,creditnote:ea,challan:ta,purchases:na,paymentsMade:aa,digitalSign:ia,inventory:oa,ledgers:sa,reports:la,expenses:ra,jobWork:da,payShop:ca,payTax:pa};function at(t,e){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${t}" alt="${e}"></div>`}function ut(t,e){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${t}" alt="${e}"></div>`}function mt(t,e="#EFF6FF",n="#2563EB",a=""){return`<div class="tile-icon ${a}" style="background:${e};color:${n}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t}</svg>
  </div>`}const ne={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'};function ua(t,{onLoginSuccess:e}){let n="login";async function a(){const i=await ie.getLastIdentifier();t.innerHTML=`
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
            Free Invoice by Nest Books v${et} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{n="login",a()},document.getElementById("tabRegBtn").onclick=()=>{n="register",a()},document.getElementById("serverCfgBtn").onclick=()=>dn(a);const l=document.getElementById("loginForm");l&&(l.onsubmit=async u=>{var o;u.preventDefault();const c=document.getElementById("loginSubmitBtn");c.disabled=!0,c.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(l).entries()),p=await A("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});V.token=p.token,V.businessId=String(((o=p.user)==null?void 0:o.business_id)||""),await ie.setToken(p.token),await ie.setBusinessId(V.businessId),await ie.setLastIdentifier(b.identifier),C(`Welcome, ${p.user.name}`),await e()}catch(b){C(b.message)}finally{c.disabled=!1,c.textContent="Sign In to Nest Books"}});const r=document.getElementById("registerForm");r&&(r.onsubmit=async u=>{var o;u.preventDefault();const c=document.getElementById("regSubmitBtn");c.disabled=!0,c.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(r).entries()),p=await A("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});V.token=p.token,V.businessId=String(((o=p.user)==null?void 0:o.business_id)||""),await ie.setToken(p.token),await ie.setBusinessId(V.businessId),await ie.setLastIdentifier(b.email||b.mobile),C("Account created"),await e()}catch(b){C(b.message)}finally{c.disabled=!1,c.textContent="Create Nest Books Account"}})}a()}function dn(t=null){F({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${s(V.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${Rn.map(e=>`<button type="button" class="filter-chip srv-preset" data-url="${s(e.url)}">${s(e.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const e=document.getElementById("srvUrlInput"),n=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(a=>{a.onclick=()=>{e.value=a.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{n.textContent="Testing...";try{const a=await Ln(e.value);n.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${s(a.version||"1.0.0")})</span>`}catch(a){n.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${s(a.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const a=e.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(a))return C("Enter a valid http:// or https:// URL");V.serverUrl=a,await ie.setServerUrl(a),D(),C("Server URL saved"),t&&t()}}})}function He(t,e="einvoice"){var a,i;const n=((i=(a=t.boot)==null?void 0:a.business)==null?void 0:i.id)||"1";return e==="eway"?`nb_eway_linked_${n}`:`nb_einvoice_linked_${n}`}function cn(t){try{return!!localStorage.getItem(He(t,"einvoice"))}catch{return!1}}function pn(t){try{return!!localStorage.getItem(He(t,"eway"))}catch{return!1}}function Oe(){F({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{D(),be(me.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{D(),be(me.whatsappUrl)}}})}function un(t,{title:e,targetScreen:n}){F({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${e}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${L.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${L.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{D(),t.navigate(n)}}})}function mn(t){un(t,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function bn(t){un(t,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function _t(t,e,n,a){return`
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
    </form>`}function fn(t,e,n,a,i){document.getElementById("portalBackBtn").onclick=()=>e.back(),document.getElementById("portalHelpBtn").onclick=()=>Oe(),t.querySelectorAll(".p-call-help").forEach(l=>{l.onclick=()=>Oe()}),t.querySelectorAll(".p-toggle-pass").forEach(l=>{l.onclick=()=>{const r=l.parentElement.querySelector(".p-pass");r&&(r.type=r.type==="password"?"text":"password")}}),t.querySelectorAll(".portal-login-form").forEach(l=>{l.onsubmit=r=>{r.preventDefault();const u=l.querySelector(".p-gstin").value.trim().toUpperCase(),c=l.querySelector(".p-user").value.trim(),o=l.querySelector(".p-pass").value;if(u.length<15)return C("Enter a valid 15-character GSTIN");if(!c||!o)return C("Enter Username and Password");localStorage.setItem(He(e,n),JSON.stringify({gstin:u,username:c,linkedAt:new Date().toISOString()})),C(i),e.navigate(a)}})}function ma(t,e){var i;const n=((i=e.boot)==null?void 0:i.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(He(e,"einvoice"))||"{}")}catch{a={}}t.innerHTML=`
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
        ${_t("einv","E-Invoice System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,fn(t,e,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function ba(t,e){var l;const n=((l=e.boot)==null?void 0:l.business)||{};let a={};try{a=JSON.parse(localStorage.getItem(He(e,"eway"))||"{}")}catch{a={}}const i=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];t.innerHTML=`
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
        ${_t("ewb1","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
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
        ${_t("ewb2","E-way Bill System Login",a.gstin||n.gstin||"",a.username||"")}
      </div>
    </div>`,fn(t,e,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function yn(t=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${t?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${s(t)}</div>`:""}
      </div>
    </div>`}function fa(t,e){const n=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];t.innerHTML=`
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
          ${yn()}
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>e.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>Oe(),document.getElementById("bcSetupNowBtn").onclick=()=>e.navigate("autosync-integration")}function ya(t,e){var u,c;const n=((u=e.boot)==null?void 0:u.business)||{},a=((c=e.boot)==null?void 0:c.current_user)||{},i=n.phone||a.mobile||a.email||"Business Account";t.innerHTML=`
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
          ${yn("For Business")}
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>e.back(),document.getElementById("bcIntHelpBtn").onclick=()=>Oe(),document.getElementById("bcTermsLink").onclick=o=>{o.preventDefault(),o.stopPropagation(),F({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>D()}})};const l=document.getElementById("bcAgreeChk"),r=document.getElementById("bcProceedBtn");l.onchange=()=>{r.disabled=!l.checked,r.style.opacity=l.checked?"1":"0.55"},r.onclick=async()=>{if(l.checked){r.disabled=!0,r.textContent="Connecting...";try{await A("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await e.reloadBoot(),C("Bharat Connect Autosync enabled"),e.navigate("tax-settings")}catch(o){C(o.message||"Could not enable Autosync"),r.disabled=!1,r.textContent="Proceed"}}}}async function Ht(t,e){var u;const n=((u=e.boot)==null?void 0:u.business)||{},a=!!(n.gstin||"").trim(),i=[{label:"e-Invoice",screen:"module-einvoice",img:L.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:L.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:L.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:L.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:L.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:L.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:L.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:L.challan}],l=[{label:"Purchases",screen:"purchases",img:L.purchases},{label:"Payments Made",screen:"payments-made",img:L.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:L.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:L.inventory},{label:"Ledgers",screen:"ledgers",img:L.ledgers},{label:"Reports",screen:"reports",img:L.reports},{label:"Expenses",screen:"expenses",img:L.expenses},{label:"Job Work",screen:"module-job-work",img:L.jobWork,badge:"New"}];t.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${s(!n.name||n.name==="Nest Books"?"Free Invoice by Nest Books":n.name)}</span>
          </div>
          <div class="gst-status-pill ${a?"reg":"unreg"}">
            ${a?`GST · ${s(n.gstin)}`:"Unregistered"}
          </div>
        </button>

        <button type="button" class="header-create-link" id="topCreateInvBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ne.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${ut(L.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${ut(L.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${ut(L.quotation,"Quotation")}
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
              ${at(c.img,s(c.label))}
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
              ${at(c.img,s(c.label))}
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
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ne.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `;const r=(c,o)=>{const b=t.querySelector(`#${c}`)||document.getElementById(c);b&&(b.onclick=o)};r("openDrawerBtn",()=>e.openDrawer()),r("openCompanySwitchBtn",()=>it(e)),r("topCreateInvBtn",()=>e.navigate("invoice-create")),r("fabCreateInvBtn",()=>e.navigate("invoice-create")),r("homeApplyLoanBtn",()=>F({title:"Nest Books Capital",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Apply for working capital, salary advance, or small business loans with 100% digital verification.</p>
      <form id="loanReqForm">
        <div class="field"><label>Required Loan Amount (₹)</label><input class="input" type="number" name="amount" placeholder="e.g. 200000" required></div>
        <div class="field"><label>Business Contact Number</label><input class="input" type="tel" name="phone" value="${s(n.phone||"")}" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Request Callback</button>
      </form>`,onOpen:()=>{const c=document.getElementById("loanReqForm");c&&(c.onsubmit=o=>{o.preventDefault(),D(),C("Loan callback request submitted")})}})),t.querySelectorAll("[data-nav]").forEach(c=>{c.onclick=()=>{const o=c.dataset.nav;if(o==="module-einvoice"&&!cn(e)){mn(e);return}if(o==="module-eway-bill"&&!pn(e)){bn(e);return}e.navigate(o)}})}function va(t,e){const n=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",L.invoices],["Retail Invoices","retail",L.retail],["Quotations","quotations",L.quotation],["Proforma Invoices","module-proforma",L.proforma],["Delivery Challans","module-delivery-challans",L.challan],["Payment Receipts","payment-receipts",L.receipts],["Credit Notes","module-credit-notes",L.creditnote],["Sales Debit Notes","module-sales-debit-note",L.debitnote],["Sales Orders","sales-orders",L.invoices],["e-Invoice","module-einvoice",L.einvoice],["e-Way Bills","module-eway-bill",L.eway],["Export Invoices","module-export-invoice",L.proforma],["Recurring Invoices","module-recurring-invoices",L.autosync],["Refund Vouchers","module-refund-vouchers",L.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",L.purchases],["Purchase Orders","purchase-orders",L.purchases],["Debit Notes","module-debit-notes",L.debitnote],["Payments Made","payments-made",L.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",L.paymentsMade],["Expenses","expenses",L.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",L.reports],["Inventory & Stock","inventory",L.inventory],["Party Ledgers","ledgers",L.ledgers],["Masters (Party & Item)","masters",L.retail],["Banking & Cash","banking",L.expenses],["Accounting","accounting",L.ledgers],["Financial Reports","reports",L.reports],["Job Work","module-job-work",L.jobWork],["Digital Signature","digital-signature",L.digitalSign],["Manage Staff","staff",L.paymentsMade],["GST Filing","gst-filing",L.einvoice],["Restore Deleted Docs","restore-deleted",L.autosync]]}];t.innerHTML=`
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
                ${at(r,s(i))}
                <span class="tile-label">${s(i)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>e.back(),t.querySelectorAll("[data-nav]").forEach(a=>{a.onclick=()=>{const i=a.dataset.nav;if(i==="module-einvoice"&&!cn(e)){mn(e);return}if(i==="module-eway-bill"&&!pn(e)){bn(e);return}e.navigate(i)}})}function it(t){var a,i,l;const e=((a=t.boot)==null?void 0:a.businesses)||[],n=(l=(i=t.boot)==null?void 0:i.business)==null?void 0:l.id;F({title:"Switch or Add Business",html:`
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
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(u=>{u.onclick=async()=>{const c=Number(u.dataset.id);await A("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:c})}).catch(()=>{}),V.businessId=String(c),await ie.setBusinessId(V.businessId),D(),C("Switched active business"),await t.reloadBoot(),t.rerender()}});const r=document.getElementById("addCompanyForm");r&&(r.onsubmit=async u=>{u.preventDefault();const c=Object.fromEntries(new FormData(r).entries()),o=await A("/api/businesses",{method:"POST",body:JSON.stringify(c)});V.businessId=String(o.id),await ie.setBusinessId(V.businessId),D(),C("New business created"),await t.reloadBoot(),t.rerender()})}})}async function ga(t,e){let n="fy",a="sales",i="2026-04-01",l=J();function r(b){n=b;const p=J();b==="month"?(i=`${p.slice(0,7)}-01`,l=p):b==="30d"?(i=Be(p,-30),l=p):(i="2026-04-01",l=p),u()}async function u(){t.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${Z(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>e.back();try{const b=await A(`/api/dashboard?from=${encodeURIComponent(i)}&to=${encodeURIComponent(l)}`),p=b.kpis||{},d=b.trend||[];o(b,p,d)}catch(b){C(b.message)}}function c(b,p){const d=b.map(I=>Number(I[p]||0)),v=Math.max(1,...d),y=320,m=130,f=Math.max(12,Math.floor((y-24)/Math.max(1,b.length))-6),g=b.map((I,S)=>{const k=14+S*((y-28)/Math.max(1,b.length)),w=Math.max(3,Number(I[p]||0)/v*86),E=98-w,x=p==="sales"?"#f5c518":p==="purchases"?"#2563eb":p==="collections"?"#16a34a":"#ea580c";return`<rect x="${k.toFixed(1)}" y="${E.toFixed(1)}" width="${f}" height="${w.toFixed(1)}" rx="4" fill="${x}" />
              <text x="${(k+f/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${s((I.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${y} ${m}" style="width:100%;height:140px;display:block">${g}</svg>`}function o(b,p,d){const v=b.outstanding_receivables||[],y=b.outstanding_payables||[],m=d.reduce((S,k)=>S+Number(k.sales||0),0),f=d.reduce((S,k)=>S+Number(k.purchases||0),0),g=d.reduce((S,k)=>S+Number(k.collections||0),0),I=d.reduce((S,k)=>S+Number(k.expenses||0),0);t.innerHTML=`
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
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${M(i)} → ${M(l)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${T(p.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${T(p.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${T(p.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${T(p.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${Qe(p.sales??m)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${Qe(p.purchases??f)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${Qe(p.collections??g)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${Qe(p.expenses??I)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(S=>`<button type="button" class="filter-chip ${a===S?"active":""}" data-trend="${S}">${S[0].toUpperCase()+S.slice(1)}</button>`).join("")}
          </div>
          ${d.length?c(d,a):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${v.length})</h2>
          ${v.length?v.slice(0,6).map(S=>`
            <div class="list-row">
              <div><div class="fw-700">${s(S.customer_name||S.number)}</div><div class="text-xs muted">${s(S.number)} · Due ${M(S.due_date)}</div></div>
              <strong style="color:#16a34a">${T(S.balance??S.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${y.length})</h2>
          ${y.length?y.slice(0,6).map(S=>`
            <div class="list-row">
              <div><div class="fw-700">${s(S.supplier_name||S.number)}</div><div class="text-xs muted">${s(S.number)} · ${M(S.purchase_date)}</div></div>
              <strong style="color:#dc2626">${T(S.balance??S.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>e.back(),document.getElementById("dashRefreshBtn").onclick=u,t.querySelectorAll("[data-range]").forEach(S=>{S.onclick=()=>r(S.dataset.range)}),t.querySelectorAll("[data-trend]").forEach(S=>{S.onclick=()=>{a=S.dataset.trend,o(b,p,d)}})}u()}async function ha(t,e){let n="overview";async function a(){t.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${Z(4)}</div>`;try{const[l,r,u,c]=await Promise.all([A("/api/payments"),A("/api/invoices"),A("/api/purchases"),A("/api/dashboard")]);i(l,r,u,c)}catch(l){C(l.message)}}function i(l,r,u,c){var _,B,z;const o=((_=e.boot)==null?void 0:_.business)||{},b=l.filter($=>$.party_type==="customer"),p=l.filter($=>$.party_type==="supplier"),d=r.filter($=>Number($.grand_total)>Number($.paid_amount||0)&&$.status!=="Cancelled"),v=u.filter($=>Number($.grand_total)>Number($.paid_amount||0)),y=b.reduce(($,q)=>$+Number(q.amount||0),0),m=p.reduce(($,q)=>$+Number(q.amount||0),0),f=Number(((B=c==null?void 0:c.kpis)==null?void 0:B.gst_payable)??((z=c==null?void 0:c.cards)==null?void 0:z.gstToPay)??0),g=[["Credit Card Bill...","Business Card Bill",ne.wallet],["Mobile Prepaid","Prepaid Plans",ne.billPhonePre],["Mobile Postpaid","Monthly Postpaid",ne.billPhonePost],["FASTag","Fleet Tolls",ne.truck],["Electricity","Office Power Utility",ne.bulb],["Insurance (Health /...","Business & Health Cover",ne.shield],["DTH","TV Services",ne.dish],["Broadband Postpaid","Internet / Leased Line",ne.router]];t.innerHTML=`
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
                <div class="text-xs muted" style="margin-top:4px">Paid: ${T(m)}</div>
              </div>
              <img src="${L.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${T(f)}</div>
              </div>
              <img src="${L.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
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
              ${g.map(([$,q,O])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${s($)}" data-desc="${s(q)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${O}</svg>
                  </div>
                  <span class="tile-label">${s($)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${T(y)} · Due: ${d.length} invoices</div>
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
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${L.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${L.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${L.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${L.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${L.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${L.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${L.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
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
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${d.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${l.length?l.map($=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${s($.party_name||"-")} <span class="chip ${$.party_type==="customer"?"chip-paid":"chip-unpaid"}">${$.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${M($.payment_date)} · ${s($.payment_mode||$.mode||"Bank")} ${$.reference?`· Ref: ${s($.reference)}`:""}</div>
                </div>
                <strong style="color:${$.party_type==="customer"?"#16a34a":"#dc2626"}">${T($.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${n==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${l.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${d.length+v.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${d.length})</h2>
            ${d.length?d.map($=>{const q=Number($.grand_total)-Number($.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${s($.customer_name)}</div>
                    <div class="text-xs muted">${s($.number)} · Total ${T($.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${T(q)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${$.id}" data-cid="${$.customer_id}" data-due="${q}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${v.length})</h2>
            ${v.length?v.map($=>{const q=Number($.grand_total)-Number($.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${s($.supplier_name)}</div>
                    <div class="text-xs muted">${s($.number)} · ${M($.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${T(q)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${$.supplier_id}" data-due="${q}" data-id="${$.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>we("customer",{},a,e);const I=document.getElementById("payProfileBtn");I&&(I.onclick=()=>e.switchTab("settings")),t.querySelectorAll("[data-tab]").forEach($=>{$.onclick=()=>{n=$.dataset.tab,i(l,r,u,c)}});const S=document.getElementById("openPayHistoryTab");S&&(S.onclick=()=>{n="history",i(l,r,u,c)});const k=document.getElementById("actBizPayBtn");k&&(k.onclick=()=>we("supplier",{},a,e));const w=document.getElementById("actCollectBtn");w&&(w.onclick=()=>we("customer",{},a,e));const E=document.getElementById("actPayLinkBtn");E&&(E.onclick=()=>xa(o,d));const x=document.getElementById("actTaxBtn");x&&(x.onclick=()=>e.navigate("gst-filing"));const P=document.getElementById("promoCreateInvBtn");P&&(P.onclick=()=>e.navigate("invoice-create"));const h=($,q)=>{F({title:`${$} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${s($)} (${s(q)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},N=document.getElementById("bbpsFeeInfoBtn");N&&(N.onclick=()=>h("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),t.querySelectorAll(".bbps-tile").forEach($=>{$.onclick=()=>h($.dataset.service,$.dataset.desc)}),t.querySelectorAll(".rec-inv-btn").forEach($=>{$.onclick=()=>we("customer",{party_id:$.dataset.cid,document_id:$.dataset.id,amount:$.dataset.due},a,e)}),t.querySelectorAll(".pay-sup-btn").forEach($=>{$.onclick=()=>we("supplier",{party_id:$.dataset.sid,document_id:$.dataset.id,amount:$.dataset.due},a,e)})}a()}function we(t,e={},n,a){var l,r;const i=t==="customer"?((l=a.boot)==null?void 0:l.customers)||[]:((r=a.boot)==null?void 0:r.suppliers)||[];F({title:t==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${t==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${i.map(u=>`<option value="${u.id}" ${String(u.id)===String(e.party_id||"")?"selected":""}>${s(u.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${s(e.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${J()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const u=document.getElementById("nbRecordPayForm");u.onsubmit=async c=>{c.preventDefault();const o=Object.fromEntries(new FormData(u).entries());o.party_type=t,e.document_id&&(o.document_id=Number(e.document_id)),await A("/api/payments",{method:"POST",body:JSON.stringify(o)}),D(),C("Payment saved & synced"),n&&n()}}})}function xa(t,e){const n=(t.upi_id||"").trim();F({title:"Share UPI Payment Request",html:n?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${s(n)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${e.map(a=>`<option value="${Number(a.grand_total)-Number(a.paid_amount||0)}" data-no="${s(a.number)}">${s(a.number)} · ${s(a.customer_name)} (${T(Number(a.grand_total)-Number(a.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const a=document.getElementById("closeUpiMissing");if(a){a.onclick=D;return}const i=document.getElementById("upiInvSel"),l=document.getElementById("upiAmtInput");i.onchange=()=>{i.value&&(l.value=Number(i.value).toFixed(2))};const r=()=>{const u=Number(l.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(n)}&pn=${encodeURIComponent(t.name||"Nest Books")}&am=${u}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!l.value)return C("Enter amount");const u=r();tt(`Hello, please pay ₹${l.value} to ${t.name} via UPI ID ${n}.
UPI Link: ${u}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!l.value)return C("Enter amount");be(r())}}})}async function wa(t,e){var r,u;const n=((r=e.boot)==null?void 0:r.business)||{},a=((u=e.boot)==null?void 0:u.current_user)||{},i=ze(n.logo_url),l=[["Invoices","invoice",L.invoices,""],["Quotations","quotation",L.quotation,""],["Purchases","purchase",L.purchases,""],["E-Invoices","einvoice",L.einvoice,"Setup"],["eWay Bills","ewaybill",L.eway,"Setup"],["Debit Note","debit-note",L.debitnote,""],["Credit Note","credit-note",L.creditnote,""],["Payment Receipts","payment-receipt",L.receipts,""],["Delivery Challan","delivery-challan",L.challan,""]];t.innerHTML=`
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
          ${l.map(([c,o,b,p])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${o}" data-label="${s(c)}">
              ${p?`<span class="badge-new">${p}</span>`:""}
              ${at(b,s(c))}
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
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${et}</span></span><span class="chip chip-paid">Auto-Update</span></div>
        <button type="button" class="list-row" id="checkOtaUpdateBtn"><span class="list-row-left"><span class="row-icon">🔄</span><span>Check &amp; Refresh App Updates</span></span><span>›</span></button>
        <button type="button" class="btn btn-danger" style="width:100%;margin-top:10px" id="logoutAppBtn">Logout</button>
      </section>
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>it(e),document.getElementById("setCompanyBtn").onclick=()=>it(e),document.getElementById("editBizProfileBtn").onclick=()=>bt(e),document.getElementById("addMoreBizBtn").onclick=()=>bt(e,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const c=await Ie();if(c)try{const o=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:c.dataBase64,folder:"logos",filename:c.filename})});await A("/api/business",{method:"PUT",body:JSON.stringify({...n,logo_url:o.url})}),C("Company logo updated & synced"),await e.reloadBoot(),e.rerender()}catch(o){C(o.message)}},document.getElementById("setProfileBtn").onclick=()=>F({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${s(a.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${s(a.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${s(a.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${s(a.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${s(n.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>bt(e)}}),document.getElementById("setPasswordBtn").onclick=()=>$a(),document.getElementById("setStaffBtn").onclick=()=>e.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>_a(),document.getElementById("setPrefixBtn").onclick=()=>ka(e),document.getElementById("setFyBtn").onclick=()=>Ba(),document.getElementById("setPrintBtn").onclick=()=>Sa(e),document.getElementById("setBankBtn").onclick=()=>Ea(e),document.getElementById("setSignBtn").onclick=()=>e.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>e.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>Ia(),document.getElementById("setRestoreBtn").onclick=()=>e.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>Na(e),document.getElementById("setServerBtn").onclick=()=>dn(()=>e.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var c,o;C("Checking for latest updates..."),window.__nbOtaStatus=(b,p)=>{b==="up_to_date"?C(`Already on latest version (${p||et})`):b==="downloading"?C(`Downloading update v${p||""}...`):b==="native_apk_required"?C("New APK update available on website Settings"):b==="error"&&C(`Update check failed: ${p||"offline"}`)},(c=window.NestBooksNative)!=null&&c.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await e.reloadBoot(),(o=window.NestBooksNative)!=null&&o.checkOtaUpdate||C("Refreshed latest data"),e.rerender()}catch(b){C((b==null?void 0:b.message)||"Refresh failed")}},t.querySelectorAll(".doc-setting-tile").forEach(c=>{c.onclick=()=>Pa(c.dataset.key,c.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>F({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>F({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${s(n.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await Se({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await e.logout()}}function bt(t,e=!1){var a;const n=((a=t.boot)==null?void 0:a.business)||{};F({title:e?"Additional Business Details":"Edit Company Profile",html:`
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
      </form>`,onOpen:()=>{const i=document.getElementById("editBizSheetForm");i.onsubmit=async l=>{l.preventDefault();const r={...n,...Object.fromEntries(new FormData(i).entries())};await A("/api/business",{method:"PUT",body:JSON.stringify(r)}),D(),C("Company profile synced"),await t.reloadBoot(),t.rerender()}}})}function $a(){F({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const t=document.getElementById("chgPwForm");t.onsubmit=async e=>{e.preventDefault();try{await A("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(t).entries()))}),D(),C("Password updated")}catch(n){C(n.message)}}}})}async function _a(){const t=await A("/api/template-settings");let e="invoice";function n(){const a=t[e]||{},i=[["classic","Classic Standard"],["modern","Modern Clean"],["latest","Latest Executive"]];F({title:"Invoice & Document Template",html:`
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
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=r=>{e=r.target.value,n()};const l=document.getElementById("tplForm");l.onsubmit=async r=>{r.preventDefault();const u={doc_type:e,template_key:l.template_key.value,accent_color:l.accent_color.value,header_label:l.header_label.value,footer_note:l.footer_note.value,show_logo:l.show_logo.checked,show_hsn:l.show_hsn.checked,show_gst_breakup:l.show_gst_breakup.checked,show_bank_details:l.show_bank_details.checked,show_signature:l.show_signature.checked,show_terms:!0};await A("/api/template-settings",{method:"PUT",body:JSON.stringify(u)}),D(),C("Template saved & synced")}}})}n()}async function ka(t){const e=await A("/api/prefix-settings");F({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([a,i,l])=>`<div class="field"><label>${s(i)}</label><input class="input" name="${a}" value="${s(e[a]??l)}" placeholder="${l}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const a=document.getElementById("pfxForm");a.onsubmit=async i=>{i.preventDefault(),await A("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(a).entries()))}),D(),C("Prefix settings synced"),await t.reloadBoot()}}})}async function Ba(){const t=await A("/api/sequence-reset"),e=String(t.financial_year||"2026-2027").replace(/^FY\s+/i,"");F({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const n=document.getElementById("seqResetForm");n.onsubmit=async a=>{a.preventDefault(),await A("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:n.financial_year.value,reset_counters:n.reset_counters.checked})}),D(),C("Sequence reset setting saved")}}})}async function Sa(t){const e=await A("/api/format-settings");F({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(n=>`<option ${e.currency_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${e.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${e.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(n=>`<option ${e.date_format===n?"selected":""}>${n}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${e.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${e.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const n=document.getElementById("fmtForm");n.onsubmit=async a=>{a.preventDefault(),await A("/api/format-settings",{method:"PUT",body:JSON.stringify({...e,currency_format:n.currency_format.value,comma_format:n.comma_format.value,date_format:n.date_format.value,show_bank:n.show_bank.checked?1:0,show_signature:n.show_signature.checked?1:0})}),D(),C("Print format saved"),await t.reloadBoot()}}})}function Ea(t){var n;const e=((n=t.boot)==null?void 0:n.business)||{};F({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${s(e.upi_id||"")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${s(e.bank_details||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("bankSetForm");a.onsubmit=async i=>{i.preventDefault(),await A("/api/business",{method:"PUT",body:JSON.stringify({...e,...Object.fromEntries(new FormData(a).entries())})}),D(),C("Bank details synced"),await t.reloadBoot()}}})}async function Ia(){const t=await A("/api/auto-payment-reminder");F({title:"Auto Payment Reminders & Notifications",html:`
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
      </form>`,onOpen:()=>{const e=document.getElementById("remForm");e.onsubmit=async n=>{n.preventDefault(),await A("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:e.enabled.checked,send_whatsapp:e.send_whatsapp.checked,send_email:e.send_email.checked,on_due_date:e.on_due_date.checked,before_due_days:Number(e.before_due_days.value||3),after_due_days:Number(e.after_due_days.value||7),message_template:e.message_template.value})}),D(),C("Reminder settings saved")}}})}async function Pa(t,e){const a=(await A("/api/document-settings"))[t]||{};F({title:`${e} Settings`,html:`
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
      </form>`,onOpen:()=>{const i=document.getElementById("singleDocSetForm");i.onsubmit=async l=>{l.preventDefault();const r={...a,cash_discount:i.cash_discount.checked,additional_charges:i.additional_charges.checked,round_off:i.round_off.checked,show_signature:i.show_signature.checked};i.receive_payment&&(r.receive_payment=i.receive_payment.checked),i.party_balance&&(r.party_balance=i.party_balance.checked),await A("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:t,settings:r})}),D(),C(`${e} settings synced`)}}})}function Na(t){let e="customers";function n(){var l,r,u;const i=(e==="customers"?((l=t.boot)==null?void 0:l.customers)||[]:e==="suppliers"?((r=t.boot)==null?void 0:r.suppliers)||[]:((u=t.boot)==null?void 0:u.products)||[]).map(c=>`<option value="${c.id}">${s(c.name)}</option>`).join("");F({title:"Merge Duplicate Records",html:`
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
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(o=>{o.onclick=()=>{e=o.dataset.mt,n()}});const c=document.getElementById("mergeForm");c.onsubmit=async o=>{o.preventDefault();const b=Number(c.source_id.value),p=Number(c.target_id.value);if(!b||!p||b===p)return C("Select two different records to merge");await Se({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await A(`/api/${e}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:p,duplicate_id:b,primary_id:p})}),D(),C("Records merged & synced"),await t.reloadBoot())}}})}n()}const Ca=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],Aa=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function Pt(t){F({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${mt(ne.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${me.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${mt(ne.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${mt(ne.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${me.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>be(me.phoneHref),document.getElementById("supWaBtn").onclick=()=>be(me.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>be(`${me.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{D(),t.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{D(),t.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{D(),t.navigate("help-center")}}})}function Ta(t,e){t.innerHTML=`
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
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${me.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${Aa.map(([n,a])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${s(n)}</div>
            <div class="text-xs muted" style="line-height:1.5">${s(a)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${Ca.map(([n,a])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${s(n)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${s(a)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>e.back(),document.getElementById("helpCallExpertBtn").onclick=()=>Pt(e),document.getElementById("hcPhone").onclick=()=>be(me.phoneHref),document.getElementById("hcEmail").onclick=()=>be(me.mailtoHref),document.getElementById("hcWa").onclick=()=>be(me.whatsappUrl)}const ft={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24",Maharashtra:"27",Karnataka:"29",Goa:"30",Kerala:"32","Tamil Nadu":"33",Puducherry:"34",Telangana:"36","Andhra Pradesh":"37"};function Wt(t="",e=""){if(e&&/^\d{2}/.test(e))return e.slice(0,2);const n=String(t||"").replace(/\s*\(New\)$/i,"").trim();return ft[n]||ft[Object.keys(ft).find(a=>a.toLowerCase()===n.toLowerCase())]||"-"}function Da(t){const e=Math.round(Math.abs(Number(t||0)));if(e===0)return"Zero Rupees Only";const n=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],a=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],i=p=>p<20?n[p]:`${a[Math.floor(p/10)]}${p%10?" "+n[p%10]:""}`,l=p=>{const d=Math.floor(p/100),v=p%100;return`${d?n[d]+" Hundred":""}${d&&v?" ":""}${v?i(v):""}`.trim()};let r=[];const u=Math.floor(e/1e7),c=Math.floor(e%1e7/1e5),o=Math.floor(e%1e5/1e3),b=e%1e3;return u&&r.push(`${i(u)} Crore`),c&&r.push(`${i(c)} Lakh`),o&&r.push(`${i(o)} Thousand`),b&&r.push(l(b)),`${r.join(" ")} Rupees Only`}function Ne(t){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(t||0))}function yt(t){const e=Number(t||0);return Number.isInteger(e)?`${e}%`:`${Number(e.toFixed(2))}%`}function Gt(t=""){return String(t||"").replace(/\s+/g," ").replace(/^((?:m\/s\.?\s*){2,})/i,"M/S. ").trim()}function vt(t=""){return String(t||"").replace(/,{2,}/g,", ").replace(/\s*,\s*/g,", ").replace(/\s+/g," ").replace(/^,\s*|,\s*$/g,"").trim()}function za(t="",e=""){if(!t)return{holder:e||"-",acc:"-",ifsc:"-",bank:"-",branch:"-"};if(typeof t=="object")return{holder:t.holder||e||"-",acc:t.account_no||t.acc||"-",ifsc:t.ifsc||"-",bank:t.bank_name||t.bank||"-",branch:t.branch||"-"};const n=String(t),a=n.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i),i=n.match(/IFSC[:\s-]*([A-Z0-9]{11})/i),l=n.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i),r=n.match(/Branch[:\s-]*([^\n,|]+)/i),u=n.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);return{holder:u?u[1].trim():e||"-",acc:a?a[1].trim():n.trim(),ifsc:i?i[1].trim():"-",bank:l?l[1].trim():"-",branch:r?r[1].trim():"-"}}const kt={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!0,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!0,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function Nt(){try{const t=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...kt,...t}}catch{return{...kt}}}function Jt(t={}){const e={...Nt(),...t};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(e))}catch{}return e}function qa(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...kt}}function oe(t,e={},n="Tax Invoice",a=""){var ee;const i=Nt();let l=a;if(!l)try{if(n==="Credit Note"||n==="Sales Return")l=localStorage.getItem("nb_cn_template")||"Classic";else if(n==="Purchase Invoice"||n==="Bill Of Supply")l=localStorage.getItem("nb_pur_template")||"Classic";else{const H=n==="Quotation"?"nb_quotation_template":n==="Debit Note"||n==="Purchase Return"?"nb_dn_template":n==="Delivery Challan"||n==="Inward Delivery Challan"?"nb_dc_template":"nb_invoice_template";l=localStorage.getItem(H)||localStorage.getItem("nb_invoice_template")||"Classic"}}catch{l="Classic"}const r=String(l||"Classic").toLowerCase(),u=ze(e.logo_url),c=ze(t.signature_url||""),o=t.items||[],b=Number(t.igst_total||0)>0,p=o.reduce((H,Q)=>H+Number(Q.quantity||0),0),d=Number(t.cgst_total||0)+Number(t.sgst_total||0)+Number(t.igst_total||0),v=typeof t.extra_details=="object"&&t.extra_details?t.extra_details:{},y=za(v.bank||e.bank_details,e.name),m=e.state||"",f=t.place_of_supply||t.customer_state||m,g=Wt(m,e.gstin),I=Wt(f,t.customer_gstin),S=Gt(e.name||"Nest Books Business"),k=vt(e.address||""),w=Gt(t.customer_name||"-"),E=vt(t.billing_address||t.customer_address||"")||"-",x=vt(t.shipping_address||t.billing_address||t.customer_address||"")||"-",P=t.terms_conditions||e.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,h=String(P).split(/\r?\n/).filter(Boolean).map(H=>`<div>${s(H)}</div>`).join(""),N=Math.max(0,7-o.length),_=o.map((H,Q)=>{const ae=Number(H.quantity||0),re=Number(H.rate||0),ce=Number(H.gst_rate||0),ue=Number(H.taxable_amount??ae*re),_e=Number(H.cgst??(b?0:ue*ce/200)),We=Number(H.sgst??(b?0:ue*ce/200)),Ge=Number(H.igst??(b?ue*ce/100:0)),dt=Number(H.total??ue+_e+We+Ge);return`
      <tr>
        <td class="c">${Q+1}</td>
        <td class="prod-cell"><strong>${s(H.product_name||H.description||"Item")}</strong>${H.description&&H.product_name?`<br><span class="muted">${s(H.description)}</span>`:""}</td>
        <td class="c">${s(H.hsn_sac||"-")}</td>
        <td class="r num">${Ne(ae)}</td>
        <td class="c">${s(H.unit||"PCS")}</td>
        <td class="r num">${Ne(re)}</td>
        <td class="r num">${T(ue)}</td>
        ${b?`
          <td class="c num">${yt(ce)}</td>
          <td class="r num">${T(Ge)}</td>
        `:`
          <td class="c num">${yt(ce/2)}</td>
          <td class="r num">${T(_e)}</td>
          <td class="c num">${yt(ce/2)}</td>
          <td class="r num">${T(We)}</td>
        `}
        <td class="r num"><strong>${T(dt)}</strong></td>
      </tr>`}).join("")+Array.from({length:N}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${b?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),B=r==="tally",z=r==="clean",$=r==="detailed"||r==="modern",q=r==="minimal";if((n==="Delivery Challan"||n==="Inward Delivery Challan")&&!B&&!z&&!$&&!q){const H=de=>new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(de||0)),Q=o.map((de,wn)=>{const At=Number(de.quantity||0),Tt=Number(de.rate||0),Dt=Number(de.taxable_amount??At*Tt),$n=Number(de.total??Dt);return`
        <tr>
          <td class="c">${wn+1}</td>
          <td><strong>${s(de.product_name||de.description||"Item")}</strong>${de.description&&de.product_name?`<br><span class="muted">${s(de.description)}</span>`:""}</td>
          <td class="c">${Ne(At)}</td>
          <td class="c">${s(de.unit||"")}</td>
          <td class="r">${H(Tt)}</td>
          <td class="r">${H(Dt)}</td>
          <td class="r"><strong>${H($n)}</strong></td>
        </tr>`}).join(""),ae=Math.max(0,14-o.length),re=Array.from({length:ae}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),ce=i.show_business_slogan?i.business_slogan||"Thank you for doing business with us":"",ue=i.show_bottom_slogan?i.bottom_slogan||"Thank you for your business":"",_e=n.toUpperCase(),We=n==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",Ge=n==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",dt=t.terms_conditions||e.terms_conditions||"1. This is an electronically generated document. 2. All disputes are subject to buyer city jurisdiction.",xn=String(dt).split(/\r?\n/).filter(Boolean).map(de=>`<div>${s(de)}</div>`).join(""),ct=Number(t.taxable_total??t.grand_total??0),pt=Number(t.grand_total??ct);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${s(n)} - ${s(t.number||"")}</title>
      <style>
        @page { size: A4 portrait; margin: 8mm; }
        * { box-sizing: border-box; }
        html, body { background: #fff; margin: 0; padding: 0; width: 100%; }
        body { font-family: Arial, Helvetica, sans-serif; color: #111827; padding: 14px 16px; font-size: 11px; line-height: 1.38; }
        .slogan-top { text-align: center; font-size: 10px; font-style: italic; color: #374151; margin-bottom: 6px; }
        .sheet { border: 1.5px solid #111827; width: 100%; max-width: 762px; min-width: 720px; min-height: 980px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; }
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
        .wm-layer { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; overflow: hidden; }
        .wm-text { transform: rotate(-38deg); font-size: 30px; font-weight: 700; color: rgba(107, 114, 128, 0.25); letter-spacing: 1px; user-select: none; }
        table.dc-items { width: 100%; border-collapse: collapse; table-layout: fixed; position: relative; z-index: 1; flex: 1; }
        table.dc-items th { border-bottom: 1px solid #111827; border-right: 1px solid #d1d5db; padding: 6px 6px; font-size: 11px; font-weight: 700; text-align: center; background: #fff; }
        table.dc-items th:last-child { border-right: none; }
        table.dc-items td { border-right: 1px solid #d1d5db; padding: 5px 6px; vertical-align: top; font-size: 11px; font-variant-numeric: tabular-nums; word-break: break-word; }
        table.dc-items td:last-child { border-right: none; }
        table.dc-items tr.blank-row td { height: 22px; }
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
        .footer-note { text-align: center; font-size: 10px; font-style: italic; color: #374151; margin-top: 8px; }
        .made-pill { margin: 8px auto 0; display: table; background: #f3f4f6; border-radius: 8px; padding: 5px 12px; font-size: 10px; color: #374151; }
      </style>
    </head><body>
      ${ce?`<div class="slogan-top">${s(ce)}</div>`:""}
      <div class="sheet">
        <div class="hdr">
          <div class="hdr-name">${s(S)}</div>
          <div class="hdr-sub">${s(k||m||"")}</div>
          <div class="hdr-contact">${e.phone?`Mobile: ${s(e.phone)}`:""}${e.email?` &nbsp;|&nbsp; Email: ${s(e.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${s(_e)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${We}</span><strong>${s(t.number||"1")}</strong></div>
          <div class="meta-row"><span>${Ge}</span><strong style="white-space:nowrap">${M(t.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${s(m||"-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${s(w==="-"?"Cash Sale":w)}</div>
          ${E!=="-"?`<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${s(E)}</div>`:""}
          <span class="state-pill">State Code : ${s(I||"None")}</span>
        </div>
        <div class="items-wrap">
          <div class="wm-layer"><div class="wm-text">${s(S)}</div></div>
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
              ${Q}
              ${re}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2" class="r">Total Quantity</td>
                <td class="c">${Ne(p)}</td>
                <td></td>
                <td></td>
                <td class="r">${ct.toFixed(2)}</td>
                <td class="r">${H(pt)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${s(numberToWords(pt))} /-</div>
            </div>
            ${i.show_terms?`
              <div class="terms-box">
                <div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>
                ${xn}
              </div>
            `:""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${H(ct)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${H(pt)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${s(S)}</div>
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
      ${ue?`<div class="footer-note">${s(ue)}</div>`:""}
      <div class="made-pill">Document Made From &nbsp;<strong>Nest Books</strong></div>
    </body></html>`}const K=B?"#f8fafc":"#dbeafe",G=z||q?"#cbd5e1":"#1e293b",te=b?`<colgroup>
        <col style="width:4%">
        <col style="width:28%">
        <col style="width:9%">
        <col style="width:5.5%">
        <col style="width:5.5%">
        <col style="width:9%">
        <col style="width:11.5%">
        <col style="width:6%">
        <col style="width:10.5%">
        <col style="width:11%">
      </colgroup>`:`<colgroup>
        <col style="width:4%">
        <col style="width:23.5%">
        <col style="width:8.5%">
        <col style="width:5%">
        <col style="width:5%">
        <col style="width:8.5%">
        <col style="width:10%">
        <col style="width:5%">
        <col style="width:8%">
        <col style="width:5%">
        <col style="width:8%">
        <col style="width:9.5%">
      </colgroup>`,Y=`
    @page { size: A4 portrait; margin: 8mm; }
    * { box-sizing: border-box; }
    html, body { background: #fff; margin: 0; padding: 0; width: 100%; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; padding: 14px; font-size: 10.5px; line-height: 1.38; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .sheet { border: ${z||q?"1px solid #e2e8f0":`1.5px solid ${G}`}; width: 100%; min-width: 730px; max-width: 766px; min-height: 1020px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; position: relative; }
    @media print {
      body { padding: 0; }
      .sheet { min-width: 0; max-width: none; min-height: auto; }
      tr { page-break-inside: avoid; break-inside: avoid; }
    }
    .nowrap { white-space: nowrap; }
    .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .top-banner { display: grid; grid-template-columns: ${u&&!z?"74px 1fr 74px":z?u?"74px 1fr auto":"1fr auto":"1fr"}; align-items: center; padding: 11px 14px; border-bottom: ${z?"2px solid #1e3a8a":`1.5px solid ${G}`}; gap: 12px; }
    .logo-wrap { width: 70px; height: 70px; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 68px; height: 68px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { text-align: ${z||$?"left":"center"}; min-width: 0; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 3px; letter-spacing: 0.2px; }
    .biz-addr { font-size: 10.5px; color: #334155; max-width: 540px; margin: ${z||$?"0 0 4px":"0 auto 4px"}; word-break: break-word; }
    .biz-contact { display: flex; flex-wrap: wrap; justify-content: ${z||$?"flex-start":"center"}; gap: 3px 12px; font-size: 10.2px; color: #1e293b; }
    .title-strip { display: grid; grid-template-columns: ${i.show_copy_box?"184px 1fr 184px":"1fr"}; align-items: stretch; border-bottom: 1.5px solid ${G}; background: ${K}; }
    .title-main { display: flex; align-items: center; justify-content: center; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.7px; padding: 6px 8px; color: #0f172a; }
    .copy-box { width: 184px; border-left: 1px solid ${G}; background: ${B?"#fff":"#eff6ff"}; font-size: 9.5px; display: flex; flex-direction: column; justify-content: center; }
    .copy-row { display: flex; align-items: center; border-bottom: 1px solid #cbd5e1; padding: 3px 7px; gap: 6px; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 12px; height: 12px; border: 1px solid #475569; border-radius: 2px; display: inline-flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 800; background: #fff; flex-shrink: 0; line-height: 1; }
    .copy-chk.on { background: #1e293b; color: #fff; border-color: #1e293b; }
    .copy-lbl { font-weight: 600; color: #1e293b; white-space: nowrap; }
    .grid-2 { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-bottom: 1.5px solid ${G}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 7px 10px; }
    .col-2 + .col-2 { border-left: 1.5px solid ${G}; }
    .kv-row { display: flex; align-items: flex-start; margin-bottom: 3px; line-height: 1.38; }
    .kv-row:last-child { margin-bottom: 0; }
    .kv-k { width: 96px; flex-shrink: 0; white-space: nowrap; color: #334155; font-weight: 500; }
    .kv-k.narrow { width: 58px; }
    .kv-k.bank { width: 124px; }
    .kv-sep { width: 10px; flex-shrink: 0; text-align: center; font-weight: 600; color: #334155; }
    .kv-v { flex: 1; min-width: 0; font-weight: 600; color: #0f172a; word-break: break-word; overflow-wrap: anywhere; }
    .state-row { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 2px 10px; }
    .subhead { background: ${K}; font-weight: 800; text-align: ${z?"left":"center"}; padding: 5px 8px; border-bottom: 1px solid ${G}; font-size: 10.5px; color: #0f172a; }
    .dispatch-bar { padding: 5px 10px; border-bottom: 1.5px solid ${G}; font-size: 10px; background: #f8fafc; line-height: 1.4; color: #1e293b; word-break: break-word; }
    table.items { width: 100%; table-layout: fixed; border-collapse: collapse; }
    table.items th { background: ${B?"#f8fafc":"#dbeafe"}; border: ${z?"none":`1px solid ${G}`}; border-bottom: 1.5px solid ${z?"#1e3a8a":G}; padding: 5px 4px; font-size: 9.5px; font-weight: 800; text-align: center; color: #0f172a; line-height: 1.25; }
    table.items td { border-left: ${z?"none":`1px solid ${G}`}; border-right: ${z?"none":`1px solid ${G}`}; ${z?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 4px; vertical-align: top; font-size: 9.8px; color: #0f172a; }
    table.items td.prod-cell { word-break: break-word; overflow-wrap: anywhere; }
    ${$||!B&&!z?"table.items td:nth-child(7), table.items th:nth-child(7) { background: #eff6ff; }":""}
    table.items tr.blank-row td { height: 21px; }
    table.items tfoot td { border-top: 1.5px solid ${G}; border-bottom: 1.5px solid ${G}; background: ${B||z?"#f8fafc":"#dbeafe"}; font-weight: 800; padding: 5px 4px; font-size: 9.8px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 9.5px; }
    .bottom-grid { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; margin-top: auto; border-top: 1.5px solid ${G}; }
    .b-left { display: table-cell; width: 57%; vertical-align: top; border-right: ${z?"none":`1.5px solid ${G}`}; }
    .b-right { display: table-cell; width: 43%; vertical-align: top; }
    .b-block { padding: 7px 10px; border-bottom: 1px solid ${G}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; align-items: center; padding: 4px 10px; border-bottom: 1px solid #cbd5e1; gap: 8px; font-size: 10.2px; }
    .tot-line span:last-child { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
    .tot-line.hi { background: ${B?"#f8fafc":"#dbeafe"}; font-weight: 800; font-size: 11px; border-top: 1px solid ${G}; border-bottom: 1.5px solid ${G}; }
    .sign-box { padding: 8px 10px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-tbl { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .meta-cell { display: table-cell; width: 50%; border: 1px solid ${G}; padding: 4px 6px; font-size: 9.8px; vertical-align: top; word-break: break-word; }
  `;let U=`
    <div class="top-banner">
      ${u?`<div class="logo-wrap"><img src="${s(u)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${s(S)}</div>
        ${k?`<div class="biz-addr">${s(k)}</div>`:""}
        <div class="biz-contact">
          ${e.phone?`<span><strong>Mobile:</strong> ${s(e.phone)}</span>`:""}
          ${e.email?`<span><strong>Email:</strong> ${s(e.email)}</span>`:""}
          ${e.gstin?`<span><strong>GSTIN:</strong> ${s(e.gstin)}</span>`:""}
        </div>
      </div>
      ${u&&!z?"<div></div>":""}
      ${z?`<div style="text-align:right;white-space:nowrap"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${s(n.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;B?U=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.5px solid #1e293b;letter-spacing:0.6px">${s(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div class="biz-name" style="font-size:15px">${s(S)}</div>
          ${k?`<div style="font-size:10px;color:#334155;margin-bottom:2px">${s(k)}</div>`:""}
          <div style="font-size:10px">${e.phone?`Mobile: ${s(e.phone)}`:""}${e.email?` · ${s(e.email)}`:""}</div>
          ${e.gstin?`<div style="font-size:10px;margin-top:2px"><strong>GSTIN: ${s(e.gstin)}</strong> · State Code: ${s(g)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${s(w)}</div>
            <div style="font-size:10px;color:#334155">${s(E)}</div>
            <div style="font-size:10px;margin-top:2px">GSTIN: ${s(t.customer_gstin||"-")} · State: ${s(f||"-")} (${s(I)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${s(t.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br><span class="nowrap">${M(t.invoice_date||t.quotation_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${n==="Quotation"?"Valid Until":"Due Date"}</strong><br><span class="nowrap">${M(t.valid_until||t.due_date||t.invoice_date)}</span></div><div class="meta-cell"><strong>Place of Supply</strong><br>${s(f||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${s(v.challan_no||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${s(v.vehicle_no||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${s(v.reverse_charge||"No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br><span class="nowrap">${M(v.supply_date||t.invoice_date||t.quotation_date)}</span></div></div>
          </div>
        </div>
      </div>`:$&&(U=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.5px solid #1e293b;background:#eff6ff;letter-spacing:0.6px">${s(n.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div style="display:flex;gap:10px;align-items:center">
            ${u?`<div class="logo-wrap" style="flex-shrink:0"><img src="${s(u)}" alt="Logo"></div>`:""}
            <div style="min-width:0;flex:1">
              <div class="biz-name" style="font-size:15px">${s(S)}</div>
              ${k?`<div style="font-size:10px;color:#334155">${s(k)}</div>`:""}
              <div style="font-size:10px">${e.phone?`Mobile: ${s(e.phone)}`:""}${e.email?` · ${s(e.email)}`:""}</div>
              ${e.gstin?`<div style="font-size:10px"><strong>GSTIN: ${s(e.gstin)}</strong> (Code: ${s(g)})</div>`:""}
            </div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>${n==="Quotation"?"Quotation No":"Invoice No."}</strong><br>${s(t.number||"-")}</div><div class="meta-cell" style="width:33%"><strong>Date</strong><br><span class="nowrap">${M(t.invoice_date||t.quotation_date)}</span></div><div class="meta-cell" style="width:33%"><strong>Due / Valid</strong><br><span class="nowrap">${M(t.valid_until||t.due_date||t.invoice_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Place of Supply</strong><br>${s(f||"-")}</div><div class="meta-cell" style="width:33%"><strong>Supply Date</strong><br><span class="nowrap">${M(v.supply_date||t.invoice_date)}</span></div><div class="meta-cell" style="width:33%"><strong>Rev. Charge</strong><br>${s(v.reverse_charge||"No")}</div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Challan No</strong><br>${s(v.challan_no||"-")}</div><div class="meta-cell" style="width:33%"><strong>Vehicle No</strong><br>${s(v.vehicle_no||"-")}</div><div class="meta-cell" style="width:33%"><strong>State Code</strong><br>${s(g)}</div></div>
          </div>
        </div>
      </div>
      <div class="dispatch-bar">
        <strong>Dispatch From (Consignor):</strong> ${s(S)} &middot; ${s(k||"-")} &middot; State: ${s(m||"-")} (Code: ${s(g)})
      </div>`);const j=(H,Q,ae="")=>`
    <div class="kv-row">
      <span class="kv-k ${ae}">${H}</span>
      <span class="kv-sep">:</span>
      <span class="kv-v">${Q}</span>
    </div>`;return`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${s(n)} - ${s(t.number||"")}</title>
<style>${Y}</style>
</head>
<body>
  <div class="sheet">
    ${i.show_watermark&&i.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${s(i.watermark)}</div>`:""}
    ${i.show_business_slogan&&i.business_slogan?`<div style="text-align:center;font-size:9.5px;color:#475569;padding:4px 8px;border-bottom:1px solid #e2e8f0">▲ ${s(i.business_slogan)}</div>`:""}
    ${i.show_header?U:""}

    ${!B&&!z&&!$?`
    <div class="title-strip">
      ${i.show_copy_box?"<div></div>":""}
      <div class="title-main">${s(n.toUpperCase())}</div>
      ${i.show_copy_box?`
      <div class="copy-box">
        <div class="copy-row"><span class="copy-chk on">✓</span><span class="copy-lbl">Original for Recipient</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Duplicate for Transporter</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Triplicate for Supplier</span></div>
      </div>`:""}
    </div>

    <div class="grid-2">
      <div class="col-2">
        ${j("Reverse Charge",s(v.reverse_charge||"No"))}
        ${j(n==="Quotation"?"Quotation No.":"Invoice No.",s(t.number||"-"))}
        ${j(n==="Quotation"?"Quotation Date":"Invoice Date",`<span class="nowrap">${M(t.invoice_date||t.quotation_date)}</span>`)}
        ${j("State",`<span class="state-row"><span>${s(m||"-")}</span><span class="nowrap" style="font-size:10px;color:#334155"><strong>State Code:</strong> ${s(g)}</span></span>`)}
      </div>
      <div class="col-2">
        ${j(n==="Quotation"?"Valid Until":"Challan No.",n==="Quotation"?`<span class="nowrap">${M(t.valid_until)}</span>`:s(v.challan_no||"-"))}
        ${j("Vehicle No.",s(v.vehicle_no||"-"))}
        ${j("Date of Supply",`<span class="nowrap">${M(v.supply_date||t.invoice_date||t.quotation_date)}</span>`)}
        ${j("Place of Supply",s(f||"-"))}
      </div>
    </div>
    <div class="dispatch-bar">
      <strong>Dispatch From (Consignor):</strong> ${s(S)} &middot; ${s(k||"-")} &middot; State: ${s(m||"-")} (Code: ${s(g)})
    </div>
    `:""}

    ${z?`
    <div style="display:table;width:100%;table-layout:fixed;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div style="word-break:break-word"><strong>${s(w)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${s(E)}</div>
        <div style="font-size:10px;margin-top:2px">GSTIN: ${s(t.customer_gstin||"-")}</div>
      </div>
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div style="word-break:break-word"><strong>${s(w)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${s(x)}</div>
        <div style="font-size:10px;margin-top:2px">State: ${s(f||"-")} (${s(I)})</div>
      </div>
      <div style="display:table-cell;width:32%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        ${j("Number",s(t.number||"-"),"narrow")}
        ${j("Date",`<span class="nowrap">${M(t.invoice_date||t.quotation_date)}</span>`,"narrow")}
        ${j("Supply",s(f||"-"),"narrow")}
      </div>
    </div>
    `:B?"":`
    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${n==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div style="padding:7px 10px">
          ${j("Name",s(w),"narrow")}
          ${j("Address",s(E),"narrow")}
          ${j("GSTIN",s(t.customer_gstin||"-"),"narrow")}
          ${j("Mobile",s(t.customer_phone||"-"),"narrow")}
          ${j("State",`<span class="state-row"><span>${s(f||"-")}</span><span class="nowrap" style="font-size:10px;color:#334155"><strong>State Code:</strong> ${s(I)}</span></span>`,"narrow")}
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:7px 10px">
          ${j("Name",s(w),"narrow")}
          ${j("Address",s(x),"narrow")}
          ${j("GSTIN",s(t.customer_gstin||"-"),"narrow")}
          ${j("Mobile",s(t.customer_phone||"-"),"narrow")}
          ${j("State",`<span class="state-row"><span>${s(f||"-")}</span><span class="nowrap" style="font-size:10px;color:#334155"><strong>State Code:</strong> ${s(I)}</span></span>`,"narrow")}
        </div>
      </div>
    </div>
    `}

    <table class="items">
      ${te}
      <thead>
        <tr>
          <th rowspan="2">Sr.<br>No.</th>
          <th rowspan="2">Name of Product</th>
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
      <tbody>${_}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r num">${Ne(p)}</td>
          <td colspan="2"></td>
          <td class="r num">${T(t.taxable_total)}</td>
          ${b?`
            <td></td><td class="r num">${T(t.igst_total)}</td>
          `:`
            <td></td><td class="r num">${T(t.cgst_total)}</td>
            <td></td><td class="r num">${T(t.sgst_total)}</td>
          `}
          <td class="r num">${T(t.grand_total)}</td>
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
          <td class="c">${s(((ee=o[0])==null?void 0:ee.hsn_sac)||"-")}</td>
          <td class="r num">${Ne(p)}</td>
          <td class="r num">${T(t.taxable_total)}</td>
          <td class="r num">${b?`IGST ${T(t.igst_total)}`:`CGST ${T(t.cgst_total)} + SGST ${T(t.sgst_total)}`}</td>
          <td class="r num"><strong>${T(d)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11px;font-weight:700">${s(Da(t.grand_total))}</div>
        </div>
        ${i.show_bank_upi?`
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:5px">Bank &amp; Payment Details</div>
          ${j("Account Holder Name",s(y.holder),"bank")}
          ${j("Bank Account Number",s(y.acc),"bank")}
          ${j("Bank IFSC Code",s(y.ifsc),"bank")}
          ${j("Bank Name",s(y.bank),"bank")}
          ${e.upi_id?j("UPI ID",s(e.upi_id),"bank"):""}
        </div>`:""}
        ${i.show_terms?`
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:4px">Terms And Conditions</div>
          <div style="font-size:10px;color:#334155;line-height:1.45">${h}</div>
          ${t.notes?`<div style="margin-top:4px;font-size:10px"><strong>Note:</strong> ${s(t.notes)}</div>`:""}
        </div>`:""}
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${T(t.taxable_total)}</span></div>
        ${b?`
          <div class="tot-line"><span>Add : IGST</span><span>${T(t.igst_total)}</span></div>
        `:`
          <div class="tot-line"><span>Add : CGST</span><span>${T(t.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${T(t.sgst_total)}</span></div>
        `}
        ${Number(t.cash_discount||0)?`<div class="tot-line"><span>Less : Cash Discount</span><span>-${T(t.cash_discount)}</span></div>`:""}
        ${Number(t.additional_charges||0)?`<div class="tot-line"><span>Add : Other Charges</span><span>${T(t.additional_charges)}</span></div>`:""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${T(d)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${T(t.round_off||0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${T(t.grand_total)}</span></div>
        ${i.show_signature?`
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${s(S)}</strong></div>
          <div>${c?`<img src="${s(c)}" alt="Sign" style="max-height:42px;object-fit:contain">`:'<div style="height:28px"></div>'}</div>
          <div style="font-size:10px;border-top:1px solid #cbd5e1;padding-top:4px">Authorised Signatory${i.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
        </div>`:""}
      </div>
    </div>
    ${i.show_bottom_slogan&&i.bottom_slogan?`<div style="text-align:center;font-size:9.5px;color:#475569;padding:5px 8px;border-top:1px solid #cbd5e1">${s(i.bottom_slogan)} &middot; Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}const Pe=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function Vt(t,e,n="all"){const a=`invoices:${n}`,i=e.getScreenState?e.getScreenState(a,{activeChip:"All",dateRange:"all",searchQ:""}):{};let l=i.activeChip||"All",r=i.dateRange||"all",u=i.searchQ||"",c=25;const o=()=>{var v;return(v=e.setScreenState)==null?void 0:v.call(e,a,{activeChip:l,dateRange:r,searchQ:u})};async function b(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${n==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${Z(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>e.back();try{const y=await A(n==="retail"?"/api/invoices?type=Retail":"/api/invoices");d(y)}catch(v){C(v.message)}}function p(v){const y=String(v||"").toLowerCase();return y==="paid"?"ref-badge-status paid":y==="partial"?"ref-badge-status partial":y==="draft"||y==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function d(v){const y=v.filter(g=>{if(l==="E-Invoices"&&!String(g.invoice_type||"").toLowerCase().includes("e-invoice")&&!g.irn||l==="Export Invoices"&&!String(g.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(l)&&String(g.status)!==l||!$e(g.invoice_date,r))return!1;if(u.trim()){const I=u.toLowerCase();return String(g.number||"").toLowerCase().includes(I)||String(g.customer_name||"").toLowerCase().includes(I)}return!0}),m=y.slice(0,c);if(n==="retail"&&!v.length){t.innerHTML=`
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
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(g=>`<button type="button" class="ref-chip ${l===g?"active":""}" data-ichip="${g}">${g}</button>`).join("")}
        </div>

        ${m.length?m.map(g=>{const I=Math.max(0,Number(g.grand_total)-Number(g.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${g.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${s(g.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(g.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${s(g.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${M(g.invoice_date)}</div>
              </div>
              <span class="${p(g.status)}">${s(g.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${g.id}" data-cid="${g.customer_id}" data-bal="${I}">
                <span>🧾</span>
                <span>${I<=0&&g.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${g.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${y.length>m.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${y.length-m.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>e.back(),document.getElementById("invListCreateBtn").onclick=()=>e.navigate("invoice-create",{invoiceType:n==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=g=>{u=g.target.value,o(),d(v)},document.querySelectorAll("[data-ichip]").forEach(g=>{g.onclick=()=>{l=g.dataset.ichip,o(),d(v)}});const f=document.getElementById("loadMoreInvBtn");f&&(f.onclick=()=>{c+=25,d(v)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{F({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Pe.map(g=>`<button type="button" class="filter-chip ${r===g.id?"active":""}" data-fdr="${g.id}">${g.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(g=>`<button type="button" class="filter-chip ${l===g?"active":""}" data-fst="${g}">${g}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(g=>{g.onclick=()=>{r=g.dataset.fdr,o(),D(),d(v)}}),document.querySelectorAll("[data-fst]").forEach(g=>{g.onclick=()=>{l=g.dataset.fst,o(),D(),d(v)}})}})},document.querySelectorAll(".ref-inv-card").forEach(g=>{g.onclick=I=>{I.target.closest(".inv-card-pay")||I.target.closest(".inv-card-more")||ot(Number(g.dataset.id),e,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(g=>{g.onclick=I=>{I.stopPropagation();const S=Number(g.dataset.bal||0);if(S<=0){ot(Number(g.dataset.id),e,{onDone:b});return}we("customer",{party_id:Number(g.dataset.cid),document_id:Number(g.dataset.id),amount:S},b,e)}}),document.querySelectorAll(".inv-card-more").forEach(g=>{g.onclick=I=>{I.stopPropagation(),vn(Number(g.dataset.id),b,e)}})}b()}async function ot(t,e,{onDone:n}={}){var y;const a=document.getElementById("nbDraftOverlay");a&&a.remove();const i=await A(`/api/invoices/${t}`),l=((y=e.boot)==null?void 0:y.business)||{},r=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",u=oe(i,l,r);Math.max(0,Number(i.grand_total)-Number(i.paid_amount||0));const c=document.createElement("div");c.id="nbDraftOverlay",c.className="ref-overlay-page",c.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",c.innerHTML=`
    <div class="sub-header yellow-top" style="flex-shrink:0">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${s(i.number)} (${s(i.status||"Draft")})</h1>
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
    </div>`,document.body.appendChild(c);const o=Ue(document.getElementById("draftPdfViewport"),u),b=()=>{o(),c.remove(),n&&n()};document.getElementById("draftCloseBtn").onclick=b,document.getElementById("draftDoneBtn").onclick=b,document.getElementById("draftEditTopBtn").onclick=()=>{o(),c.remove(),e.navigate("invoice-create",{editId:i.id})},document.getElementById("draftPrintBtn").onclick=()=>pe(u,i.number);const p=i.invoice_type==="Retail"?"retail_invoice":i.invoice_type==="Proforma"?"proforma_invoice":"invoice",d=he(p,i.number,i.customer_name||l.name),v=xe(i.customer_name||l.name,l.name);document.getElementById("draftSharePdfBtn").onclick=()=>le({html:u,filename:d,title:`${r} ${i.number}`,text:v,phone:i.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>le({html:u,filename:d,title:`${r} ${i.number}`,text:v,phone:i.customer_phone||"",preferWhatsApp:!0})}async function vn(t,e,n){var c;const a=await A(`/api/invoices/${t}`),i=((c=n.boot)==null?void 0:c.business)||{},l=Math.max(0,Number(a.grand_total)-Number(a.paid_amount||0)),r=a.invoice_type==="Retail"?"Retail Invoice":a.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",u=a.payments||[];F({title:`${a.number} (${a.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${s(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${M(a.invoice_date)} · Due: ${M(a.due_date)} · ${s(a.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${T(a.grand_total)}</strong> · Paid: <strong>${T(a.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${T(l)}</strong></div>
      </div>

      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.slice(0,5).map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${s(o.product_name||o.description||"Item")} × ${o.quantity} ${s(o.unit||"")}</span>
              <strong>${T(o.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${u.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${u.length})</div>
          ${u.map(o=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${M(o.payment_date)} · ${s(o.payment_mode||o.mode||"UPI")}</span>
              <strong style="color:#15803d">${T(o.amount)}</strong>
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
      ${a.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const o=oe(a,i,r),b=a.invoice_type==="Retail"?"retail_invoice":a.invoice_type==="Proforma"?"proforma_invoice":"invoice",p=he(b,a.number,a.customer_name||i.name),d=xe(a.customer_name||i.name,i.name);document.getElementById("actInvPrint").onclick=()=>pe(o,a.number),document.getElementById("actInvShareFile").onclick=()=>le({html:o,filename:p,title:`${r} ${a.number}`,text:d,phone:a.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{D(),n.navigate("invoice-create",{editId:a.id})},document.getElementById("actInvWa").onclick=()=>le({html:o,filename:p,title:`${r} ${a.number}`,text:d,phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{rn({to:a.customer_email||"",subject:`${r} ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find ${r} ${a.number} (${M(a.invoice_date)}).
Grand Total: ${T(a.grand_total)}
Balance Due: ${T(l)}

Regards,
${i.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{D(),we("customer",{party_id:a.customer_id,document_id:a.id,amount:l||a.grand_total},e,n)},document.getElementById("actInvDup").onclick=async()=>{const y=await A(`/api/invoices/${a.id}/duplicate`,{method:"POST",body:"{}"});D(),C(`Duplicated as ${y.number}`),e()};const v=document.getElementById("actInvCancel");v&&(v.onclick=async()=>{await Se({title:"Cancel Invoice",message:`Mark ${a.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await A(`/api/invoices/${a.id}/cancel`,{method:"POST",body:"{}"}),D(),C("Invoice cancelled"),e())}),document.getElementById("actInvDel").onclick=async()=>{await Se({title:"Delete Invoice",message:`Move ${a.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/invoices/${a.id}`,{method:"DELETE"}),D(),C("Invoice moved to Restore Deleted Docs"),await n.reloadBoot(),e())}}})}async function Fa(t,e){const n=e.getScreenState?e.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let a=n.qSearch||"",i=n.qStatus||"All",l=n.dateRange||"all",r=!!n.showFilters;const u=()=>{var p;return(p=e.setScreenState)==null?void 0:p.call(e,"quotations",{qSearch:a,qStatus:i,dateRange:l,showFilters:r})};async function c(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${Z(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const p=await A("/api/quotations");b(p)}function o(p,d){const v=String(p||"Pending");return d==="All"?!0:d==="Pending"?v==="Pending"||v==="Draft"||v==="Sent":d==="Accepted"?v==="Accepted"||v==="Converted":d==="Cancelled"?v==="Cancelled"||v==="Rejected":v===d}function b(p){const d=p.filter(f=>!(!o(f.status,i)||!$e(f.quotation_date,l)||a&&!String((f.number||"")+(f.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),v=!p.length&&!a&&i==="All"&&l==="all";t.innerHTML=`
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
            ${Pe.map(f=>`<button type="button" class="filter-chip ${l===f.id?"active":""}" data-qdr="${f.id}">${f.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(f=>`<button type="button" class="ref-chip ${i===f?"active":""}" data-qst="${f}">${f}</button>`).join("")}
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
        `:d.length?d.map(f=>`
          <div class="ref-inv-card q-card" data-id="${f.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(f.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${s(f.number)} · ${M(f.quotation_date)}${f.valid_until?` · Valid till ${M(f.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${T(f.grand_total)}</div>
                <span class="${ye(f.status)}" style="margin-top:4px;display:inline-block">${s(f.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const y=()=>e.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=y;const m=document.getElementById("qEmptyCreateBtn");m&&(m.onclick=y),document.getElementById("qToggleFilterBtn").onclick=()=>{r=!r,u(),b(p)},document.getElementById("qSearchInp").oninput=f=>{a=f.target.value,u(),b(p)},document.querySelectorAll("[data-qdr]").forEach(f=>{f.onclick=()=>{l=f.dataset.qdr,u(),b(p)}}),document.querySelectorAll("[data-qst]").forEach(f=>{f.onclick=()=>{i=f.dataset.qst,u(),b(p)}}),document.querySelectorAll(".q-card").forEach(f=>{f.onclick=()=>Ra(Number(f.dataset.id),c,e)})}c()}async function La(t,e,n={}){var d;const{onDone:a}=n,i=await A(`/api/quotations/${t}`),l=((d=e.boot)==null?void 0:d.business)||{},r=oe(i,l,"Quotation"),u=document.createElement("div");u.className="ref-overlay-page",u.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",u.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${s(i.number)}</h2>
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
    </div>`,document.body.appendChild(u);const c=Ue(document.getElementById("qDraftPdfViewport"),r),o=()=>{c(),u.remove(),a&&a()};document.getElementById("qDraftCloseBtn").onclick=o,document.getElementById("qDraftDoneBtn").onclick=o,document.getElementById("qDraftEditTopBtn").onclick=()=>{c(),u.remove(),e.navigate("quotation-create",{editId:i.id})},document.getElementById("qDraftPrintBtn").onclick=()=>pe(r,i.number);const b=he("quotation",i.number,i.customer_name||l.name),p=xe(i.customer_name||l.name,l.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>le({html:r,filename:b,title:`Quotation ${i.number}`,text:p,phone:i.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>le({html:r,filename:b,title:`Quotation ${i.number}`,text:p,phone:i.customer_phone||"",preferWhatsApp:!0})}async function Ra(t,e,n){var l;const a=await A(`/api/quotations/${t}`),i=((l=n.boot)==null?void 0:l.business)||{};F({title:`Quotation ${a.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${s(a.customer_name)}</div>
        <div class="text-xs muted">Date: ${M(a.quotation_date)} · Valid: ${M(a.valid_until)} · Total: <strong>${T(a.grand_total)}</strong></div>
      </div>
      ${(a.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${a.items.length})</div>
          ${a.items.map(r=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${s(r.product_name||"Item")} × ${r.quantity}</span><strong>${T(r.total)}</strong></div>`).join("")}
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>pe(oe(a,i,"Quotation"),a.number);const r=document.getElementById("qConvertBtn");a.converted_invoice_id&&(r.disabled=!0),r.onclick=async()=>{const u=await A(`/api/quotations/${a.id}/convert`,{method:"POST",body:"{}"});D(),C(`Converted to Invoice ${u.number}`),await n.reloadBoot(),e()},document.getElementById("qWaBtn").onclick=()=>le({html:oe(a,i,"Quotation"),filename:he("quotation",a.number,a.customer_name||i.name),title:`Quotation ${a.number}`,text:xe(a.customer_name||i.name,i.name),phone:a.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{rn({subject:`Quotation ${a.number} - ${i.name||"Nest Books"}`,body:`Dear ${a.customer_name},

Please find Quotation ${a.number} for ${T(a.grand_total)}.

Regards,
${i.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{D(),n.navigate("quotation-create",{editId:a.id})},document.getElementById("qDelBtn").onclick=async()=>{await Se({title:"Delete Quotation",message:`Archive ${a.number}?`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/quotations/${a.id}`,{method:"DELETE"}),D(),C("Quotation moved to Restore Deleted Docs"),e())}}})}async function Oa(t,e){const n=e.getScreenState?e.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let a=n.q||"",i=n.dateRange||"all",l=!!n.showFilters;const r=()=>{var o;return(o=e.setScreenState)==null?void 0:o.call(e,"proforma",{q:a,dateRange:i,showFilters:l})};async function u(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${Z(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const o=await A("/api/invoices?type=Proforma");c(o)}function c(o){const b=o.filter(y=>!(!$e(y.invoice_date,i)||a&&!String((y.number||"")+(y.customer_name||"")).toLowerCase().includes(a.toLowerCase()))),p=!o.length&&!a&&i==="all";t.innerHTML=`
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
            ${Pe.map(y=>`<button type="button" class="filter-chip ${i===y.id?"active":""}" data-pfdr="${y.id}">${y.label}</button>`).join("")}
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
        `:b.length?b.map(y=>`
          <div class="ref-inv-card pf-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(y.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${s(y.number)} · ${M(y.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${T(y.grand_total)}</div>
                <span class="${ye(y.status)}" style="margin-top:4px;display:inline-block">${s(y.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const d=()=>e.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=d;const v=document.getElementById("pfEmptyCreateBtn");v&&(v.onclick=d),document.getElementById("pfFilterBtn").onclick=()=>{l=!l,r(),c(o)},document.getElementById("pfSearchInp").oninput=y=>{a=y.target.value,r(),c(o)},document.querySelectorAll("[data-pfdr]").forEach(y=>{y.onclick=()=>{i=y.dataset.pfdr,r(),c(o)}}),document.querySelectorAll(".pf-card").forEach(y=>{y.onclick=()=>vn(Number(y.dataset.id),u,e)})}u()}const st={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"},"job-work":{moduleKey:"job-work",title:"Job Work",searchPlaceholder:"Search Job Work",subTabs:["Job Work","Job Work Return"],subMatch:{"Job Work":"Job Work","Job Work Return":"Job Work Return"},emptyHeading:"No Job Work created yet",emptyStyle:"challan",ctaLabel:"Create Job Work",invoiceType:"JobWork",defaultSubType:"Job Work",pdfPrefix:"job_work",defaultDocPrefix:"JW"}};async function ja(t,e,n){const a=e.getScreenState?e.getScreenState(n.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let i=a.q||"",l=a.subType||"All",r=a.dateRange||"all",u=!!a.showFilters;const c=()=>{var p;return(p=e.setScreenState)==null?void 0:p.call(e,n.moduleKey,{q:i,subType:l,dateRange:r,showFilters:u})};async function o(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${s(n.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${Z(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const p=await A(`/api/module-records?module=${encodeURIComponent(n.moduleKey)}`);b(p)}function b(p){const d=p.filter(f=>{const I=(typeof f.data=="string"?(()=>{try{return JSON.parse(f.data)}catch{return{}}})():f.data||{}).sub_type||n.defaultSubType;return!(l!=="All"&&n.subMatch[l]&&I!==n.subMatch[l]||!$e(f.record_date,r)||i&&!String((f.doc_number||"")+(f.party_name||"")+(f.title||"")).toLowerCase().includes(i.toLowerCase()))}),v=!p.length&&!i&&l==="All"&&r==="all";t.innerHTML=`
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
            ${Pe.map(f=>`<button type="button" class="filter-chip ${r===f.id?"active":""}" data-dndr="${f.id}">${f.label}</button>`).join("")}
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
                <div class="text-xs muted" style="margin-top:3px">#${s(f.doc_number||`${n.defaultDocPrefix}-${f.id}`)} · ${M(f.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${T(f.amount)}</div>
                <span class="${ye(f.status)}" style="margin-top:4px;display:inline-block">${s(f.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${s(n.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const y=()=>e.navigate("invoice-create",{invoiceType:n.invoiceType});document.getElementById("dnCreateTopBtn").onclick=y;const m=document.getElementById("dnEmptyCreateBtn");m&&(m.onclick=y),document.getElementById("dnFilterBtn").onclick=()=>{u=!u,c(),b(p)},document.getElementById("dnSearchInp").oninput=f=>{i=f.target.value,c(),b(p)},document.querySelectorAll("[data-dndr]").forEach(f=>{f.onclick=()=>{r=f.dataset.dndr,c(),b(p)}}),document.querySelectorAll("[data-dnst]").forEach(f=>{f.onclick=()=>{l=f.dataset.dnst,c(),b(p)}}),document.querySelectorAll(".dn-card").forEach(f=>{f.onclick=()=>{const g=p.find(I=>String(I.id)===f.dataset.id);g&&Ct(g,e,{moduleKey:n.moduleKey,onDone:o})}})}o()}function Ct(t,e,n={}){var g;const{onDone:a}=n,i=n.moduleKey||t.module_key||"debit-notes",l=st[i]||st["debit-notes"],r=((g=e.boot)==null?void 0:g.business)||{},u=typeof t.data=="string"?(()=>{try{return JSON.parse(t.data)}catch{return{}}})():t.data||{},c=u.sub_type||l.defaultSubType,o=Array.isArray(u.items)&&u.items.length?u.items:[{product_name:t.title||c,quantity:1,unit:"NOS",rate:t.amount,total:t.amount}],b={number:t.doc_number||`${l.defaultDocPrefix}-${t.id}`,invoice_date:t.record_date,customer_name:t.party_name||"Party",billing_address:u.billing_address||"",customer_gstin:u.customer_gstin||"",customer_phone:u.customer_phone||"",taxable_total:u.taxable_total??t.amount,cgst_total:u.cgst_total||0,sgst_total:u.sgst_total||0,igst_total:u.igst_total||0,grand_total:t.amount,notes:t.notes||"",terms_conditions:u.terms_conditions||"",items:o},p=oe(b,r,c),d=document.createElement("div");d.className="ref-overlay-page",d.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",d.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="dnDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">${s(c)} ${s(b.number)}</h2>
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
    </div>`,document.body.appendChild(d);const v=Ue(d.querySelector("#dnDraftViewport"),p),y=()=>{v(),d.remove(),a&&a()};d.querySelector("#dnDraftCloseBtn").onclick=y,d.querySelector("#dnDraftDoneBtn").onclick=y,d.querySelector("#dnDraftEditBtn").onclick=()=>{v(),d.remove(),e.navigate("invoice-create",{invoiceType:l.invoiceType,editModuleId:t.id})},d.querySelector("#dnDraftPrintBtn").onclick=()=>pe(p,b.number);const m=he(l.pdfPrefix,b.number,b.customer_name||r.name),f=xe(b.customer_name||r.name,r.name);d.querySelector("#dnDraftShareBtn").onclick=()=>le({html:p,filename:m,title:`${c} ${b.number}`,text:f,phone:b.customer_phone||""}),d.querySelector("#dnDraftWaBtn").onclick=()=>le({html:p,filename:m,title:`${c} ${b.number}`,text:f,phone:b.customer_phone||"",preferWhatsApp:!0})}function Ma(t,e){let n="sort",a={...t};const i=document.createElement("div");i.className="ref-overlay-page";const l=[["sort","Sort by"],["date","Date"],["ret","Job Work Return Status"],["eway","E-Waybill Status"],["amt","Job Work Amount"]];function r(){let u="";const c=(p,d,v)=>`
      <button type="button" class="jwf-opt" data-v="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${v===p?"#f5c518":"transparent"};background:${v===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${v===p?"600":"400"};color:#111827">
        <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${v===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${v===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
        <span>${d}</span>
      </button>`;n==="sort"?u=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([p,d])=>c(p,d,a.sortBy)).join(""):n==="date"?u=Pe.map(p=>c(p.id,p.label,a.dateRange)).join(""):n==="ret"?u=["All","Pending","Returned"].map(p=>c(p,p,a.retStatus)).join(""):n==="eway"?u=["All","Generated","Not Generated"].map(p=>c(p,p,a.ewayStatus)).join(""):u=`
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
      </div>`,i.querySelector("#jwfCloseBtn").onclick=()=>i.remove(),i.querySelectorAll(".jwf-cat").forEach(p=>{p.onclick=()=>{n=p.dataset.cat,r()}}),i.querySelectorAll(".jwf-opt").forEach(p=>{p.onclick=()=>{const d=p.dataset.v;n==="sort"?a.sortBy=d:n==="date"?a.dateRange=d:n==="ret"?a.retStatus=d:n==="eway"&&(a.ewayStatus=d),r()}});const o=i.querySelector("#jwfMin");o&&(o.oninput=p=>{a.minAmt=p.target.value});const b=i.querySelector("#jwfMax");b&&(b.oninput=p=>{a.maxAmt=p.target.value}),i.querySelector("#jwfClearBtn").onclick=()=>{a={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""},i.remove(),e(a)},i.querySelector("#jwfApplyBtn").onclick=()=>{i.remove(),e(a)}}document.body.appendChild(i),r()}async function Ua(t,e){let n="Job Work",a="",i={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""};async function l(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div></div><div class="page-body">${Z(3)}</div>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const u=await A("/api/module-records?module=job-work").catch(()=>[]);r(Array.isArray(u)?u:[])}function r(u){let c=u.filter(y=>!(((typeof y.data=="string"?(()=>{try{return JSON.parse(y.data)}catch{return{}}})():y.data||{}).sub_type||"Job Work")!==n||!$e(y.record_date,i.dateRange)||i.minAmt!==""&&Number(y.amount||0)<Number(i.minAmt)||i.maxAmt!==""&&Number(y.amount||0)>Number(i.maxAmt)||a&&!String((y.doc_number||"")+(y.party_name||"")+(y.title||"")).toLowerCase().includes(a.toLowerCase())));c=[...c].sort((y,m)=>i.sortBy==="oldest"?Number(y.id)-Number(m.id):i.sortBy==="high"?Number(m.amount||0)-Number(y.amount||0):i.sortBy==="low"?Number(y.amount||0)-Number(m.amount||0):Number(m.id)-Number(y.id));const o=!c.length&&!a&&i.dateRange==="all",b=n==="Job Work Return"?"No Job Work Return created yet":"No Job Work created yet",p=n==="Job Work Return"?"Create Job Work Return":"Create Job Work";t.innerHTML=`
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
          ${["Job Work","Job Work Return"].map(y=>`
            <button type="button" class="jw-tab-btn" data-jtab="${y}" style="padding:11px 8px;border-radius:999px;font-size:14.5px;font-weight:500;background:${n===y?"#31398c":"#e2e8f0"};color:${n===y?"#fff":"#111827"}">${y}</button>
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
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${b}</div>
            <button type="button" class="btn btn-primary" id="jwEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${p}</span>
            </button>
          </div>
        `:c.length?c.map(y=>`
          <div class="ref-inv-card jw-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(y.party_name||y.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${s(y.doc_number||`JW-${y.id}`)} · ${M(y.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${T(y.amount)}</div>
                <span class="${ye(y.status)}" style="margin-top:4px;display:inline-block">${s(y.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${s(n)} match current filter.</div>`}
      </div>

      <button type="button" id="jwBottomFabBtn" style="position:fixed;left:50%;transform:translateX(-50%);bottom:18px;background:#f5d04c;color:#111827;padding:13px 26px;border-radius:999px;font-size:15px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,0.22);display:inline-flex;align-items:center;gap:8px;white-space:nowrap;z-index:20">
        <span style="font-size:18px">+</span><span>${p}</span>
      </button>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const d=()=>e.navigate("invoice-create",{invoiceType:"JobWork",subType:n}),v=document.getElementById("jwEmptyCreateBtn");v&&(v.onclick=d),document.getElementById("jwBottomFabBtn").onclick=d,document.getElementById("jwSearchInp").oninput=y=>{a=y.target.value,r(u)},document.getElementById("jwFilterBtn").onclick=()=>{Ma(i,y=>{i=y,r(u)})},t.querySelectorAll(".jw-tab-btn").forEach(y=>{y.onclick=()=>{n=y.dataset.jtab,r(u)}}),t.querySelectorAll(".jw-card").forEach(y=>{y.onclick=()=>{const m=u.find(f=>String(f.id)===y.dataset.id);m&&Ct(m,e,{moduleKey:"job-work",onDone:l})}})}l()}async function Ha(t,e,{moduleKey:n,title:a}){if(n==="proforma")return Oa(t,e);if(n==="job-work")return Ua(t,e);if(st[n])return ja(t,e,st[n]);let i="",l="all";async function r(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${s(a)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${Z(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>e.back();const o=await A(`/api/module-records?module=${encodeURIComponent(n)}`);u(o)}function u(o){const b=o.filter(p=>!(!$e(p.record_date,l)||i&&!String((p.title||"")+(p.party_name||"")+(p.doc_number||"")).toLowerCase().includes(i.toLowerCase())));t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${s(a)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${s(i)}" placeholder="Search ${s(a)}...">
        <div class="filter-chips">
          ${Pe.map(p=>`<button type="button" class="filter-chip ${l===p.id?"active":""}" data-mdr="${p.id}">${p.label}</button>`).join("")}
        </div>
        ${b.length?b.map(p=>{var d;return`
          <div class="doc-card mod-rec-card" data-id="${p.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(p.title||p.doc_number||a)}</div><div class="text-xs muted">${s(p.party_name||((d=p.data)==null?void 0:d.party)||"-")} · ${M(p.record_date)}${p.doc_number?` · ${s(p.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${T(p.amount)}</div><span class="${ye(p.status)}">${s(p.status)}</span></div>
            </div>
            ${p.notes?`<div class="text-xs muted">${s(p.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${s(a)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>e.back(),document.getElementById("modSearchInp").oninput=p=>{i=p.target.value,u(o)},document.querySelectorAll("[data-mdr]").forEach(p=>{p.onclick=()=>{l=p.dataset.mdr,u(o)}}),document.getElementById("modAddBtn").onclick=()=>c(null),document.querySelectorAll(".mod-rec-card").forEach(p=>{p.onclick=()=>{const d=o.find(v=>String(v.id)===p.dataset.id);d&&c(d)}})}async function c(o){var m,f;const b=((m=e.boot)==null?void 0:m.business)||{},p=typeof(o==null?void 0:o.data)=="string"?(()=>{try{return JSON.parse(o.data)}catch{return{}}})():(o==null?void 0:o.data)||{};let d=[];try{d=await A("/api/invoices")}catch{}const v=((f=e.boot)==null?void 0:f.customers)||[],y=()=>n==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${s(p.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${s(p.ack_no||"")}"></div></div>`:n==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${s(p.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${s(p.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${s(p.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${s(p.distance_km||"")}"></div></div>`:n==="debit-notes"||n==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${s(p.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${s(p.reason||"Sales/Purchase Return")}"></div></div>`:n==="delivery-challans"||n==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${s(p.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${s(p.purpose||(n==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:n==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${s(p.valid_until||Be(J(),15))}"></div>`:"";F({title:o?`Edit ${a}`:`New ${a}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${s((o==null?void 0:o.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${s((o==null?void 0:o.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${s((o==null?void 0:o.record_date)||J())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${s((o==null?void 0:o.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((o==null?void 0:o.amount)||0)}"></div>
          </div>
          ${y()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(g=>`<option ${((o==null?void 0:o.status)||"Active")===g?"selected":""}>${g}</option>`).join("")}</select></div>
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
        </form>`,onOpen:()=>{const g=document.getElementById("modCancelBtn");if(g&&(g.onclick=D),document.getElementById("modLinkCustBtn").onclick=()=>nt({title:"Pick Customer",items:v,labelFn:k=>k.name,subFn:k=>k.gstin||k.phone||k.state||"",onSelect:k=>{document.getElementById("modPartyInp").value=k.name}}),document.getElementById("modLinkInvBtn").onclick=()=>nt({title:"Link Existing Invoice",items:d,labelFn:k=>`${k.number} · ${k.customer_name||"Customer"}`,subFn:k=>`${M(k.invoice_date)} · ${T(k.grand_total)}`,onSelect:k=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${a} - ${k.number}`),document.getElementById("modPartyInp").value=k.customer_name||"",document.getElementById("modAmtInp").value=Number(k.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=k.number);const w=document.querySelector('#modRecForm input[name="linked_invoice"]');w&&(w.value=k.number)}}),o){document.getElementById("modPrintBtn").onclick=()=>{const w={number:o.doc_number||`${n.toUpperCase()}-${o.id}`,invoice_date:o.record_date,customer_name:o.party_name||"Party",taxable_total:o.amount,grand_total:o.amount,notes:o.notes,items:[{product_name:o.title||a,quantity:1,unit:"NOS",rate:o.amount,total:o.amount}]};pe(oe(w,b,a),w.number)},document.getElementById("modWaBtn").onclick=()=>{tt(`${a}: ${o.title||o.doc_number}
Party: ${o.party_name||"-"}
Date: ${M(o.record_date)}
Amount: ${T(o.amount)}
- ${b.name||"Nest Books"}`)};const k=document.getElementById("modConvertProformaBtn");k&&(k.onclick=async()=>{var P,h;const w=v.find(N=>(N.name||"").toLowerCase()===(o.party_name||"").toLowerCase())||v[0],E=(h=(P=e.boot)==null?void 0:P.products)==null?void 0:h[0];if(!w||!E)return C("Ensure at least 1 customer and 1 product exist");const x=await A("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:w.id,invoice_type:"Tax",invoice_date:J(),notes:`Converted from Proforma ${o.doc_number||o.title}`,items:[{product_id:E.id,quantity:1,rate:Number(o.amount||E.sale_price||0),gst_rate:Number(E.gst_rate??18)}]})});await A(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify({...o,status:"Completed"})}),D(),C(`Converted to Tax Invoice ${x.number}`),r()})}const I=document.getElementById("modRecForm");I.onsubmit=async k=>{k.preventDefault();const w=Object.fromEntries(new FormData(I).entries()),E=["title","doc_number","record_date","party_name","amount","status","notes"],x={};Object.entries(w).forEach(([h,N])=>{E.includes(h)||(x[h]=N)});const P={module_key:n,title:w.title,doc_number:w.doc_number,record_date:w.record_date,party_name:w.party_name,amount:Number(w.amount||0),status:w.status,notes:w.notes,data:x};o?await A(`/api/module-records/${o.id}`,{method:"PUT",body:JSON.stringify(P)}):await A("/api/module-records",{method:"POST",body:JSON.stringify(P)}),D(),C(`${a} saved`),r()};const S=document.getElementById("modDelBtn");S&&(S.onclick=async()=>{await A(`/api/module-records/${o.id}`,{method:"DELETE"}),D(),C("Moved to Restore Deleted Docs"),r()})}})}r()}async function Qt(t,e,n="customer",a="Payment Receipts"){const i=n==="customer",l=i?"Payment Receipt":"Payment Made",r=e.getScreenState?e.getScreenState(`pay:${n}`,{q:"",dateRange:"all",showFilters:!1}):{};let u=r.q||"",c=r.dateRange||"all",o=!!r.showFilters;const b=()=>{var v;return(v=e.setScreenState)==null?void 0:v.call(e,`pay:${n}`,{q:u,dateRange:c,showFilters:o})};async function p(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${s(l)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${Z(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const v=await A(`/api/payments?party_type=${n}`);d(v)}function d(v){const y=v.filter(I=>!(!$e(I.payment_date,c)||u&&!String((I.party_name||"")+(I.reference||"")+(I.payment_mode||I.mode||"")).toLowerCase().includes(u.toLowerCase()))),m=!v.length&&!u&&c==="all";t.innerHTML=`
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
            ${Pe.map(I=>`<button type="button" class="filter-chip ${c===I.id?"active":""}" data-pdr="${I.id}">${I.label}</button>`).join("")}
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
        `:y.length?y.map(I=>`
          <div class="ref-inv-card pay-row-card" data-id="${I.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(I.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${I.reference?`#${s(I.reference)} · `:""}${M(I.payment_date)} · ${s(I.payment_mode||I.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${i?"#16a34a":"#dc2626"}">${T(I.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const f=()=>e.navigate(i?"receipt-create":"payment-made-create");document.getElementById("pAddBtn").onclick=f;const g=document.getElementById("payEmptyCreateBtn");g&&(g.onclick=f),document.getElementById("payFilterToggleBtn").onclick=()=>{o=!o,b(),d(v)},document.getElementById("paySearchInp").oninput=I=>{u=I.target.value,b(),d(v)},document.querySelectorAll("[data-pdr]").forEach(I=>{I.onclick=()=>{c=I.dataset.pdr,b(),d(v)}}),document.querySelectorAll(".pay-row-card").forEach(I=>{I.onclick=()=>{var P;const S=y.find(h=>String(h.id)===I.dataset.id);if(!S)return;const k=S.payment_mode||S.mode||"Cash",w=((P=e.boot)==null?void 0:P.business)||{},E={number:S.reference||`REC-${S.id}`,invoice_date:S.payment_date,customer_name:S.party_name,taxable_total:S.amount,grand_total:S.amount,items:[{product_name:`${i?"Payment Receipt":"Payment"} (${k})${S.reference?` · ${S.reference}`:""}`,quantity:1,unit:"NOS",rate:S.amount,total:S.amount}]},x=oe(E,w,l);F({title:`${i?"Payment Receipt":"Payment Voucher"} #${S.reference||S.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${s(S.party_name||"-")}</div>
              <div class="text-xs muted">${M(S.payment_date)} · Mode: ${s(k)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${T(S.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>pe(x,E.number),document.getElementById("pRecWaBtn").onclick=()=>le({html:x,filename:he("payment_receipt",E.number,S.party_name||w.name),title:`${l} ${E.number}`,text:xe(S.party_name||w.name,w.name),preferWhatsApp:!0})}})}})}p()}async function Wa(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${Z(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>e.back();const a=await A("/api/sales-orders");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(i.customer_name)}</div><div class="text-xs muted">${s(i.number)} · ${M(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${T(i.grand_total)}</div><span class="${ye(i.status)}">${s(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${i.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>e.back(),document.getElementById("soAddBtn").onclick=()=>Ga(n,e),t.querySelectorAll(".so-conv").forEach(i=>{i.onclick=async()=>{await A(`/api/sales-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),C("Converted to Invoice"),await e.reloadBoot(),n()}}),t.querySelectorAll(".so-del").forEach(i=>{i.onclick=async()=>{await A(`/api/sales-orders/${i.dataset.id}`,{method:"DELETE"}),C("Moved to trash"),n()}})}n()}function Ga(t,e){var r,u,c;const n=((r=e.boot)==null?void 0:r.customers)||[],a=((u=e.boot)==null?void 0:u.products)||[],i={customer_id:((c=n[0])==null?void 0:c.id)||"",order_date:J(),due_date:Be(J(),10),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].sale_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function l(){F({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(i.customer_id)?"selected":""}>${s(o.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${i.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${i.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((o,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${s(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${b}" type="number" step="0.01" min="0.01" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=o=>{i.customer_id=o.target.value},document.getElementById("soDate").onchange=o=>{i.order_date=o.target.value},document.getElementById("soDue").onchange=o=>{i.due_date=o.target.value},document.getElementById("soAddItemBtn").onclick=()=>nt({title:"Add Product",items:a,labelFn:o=>o.name,subFn:o=>`${T(o.sale_price||0)} · Stock ${Number(o.current_stock??0)}`,onSelect:o=>{i.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.sale_price||0),gst_rate:Number(o.gst_rate??18)}),l()}}),document.querySelectorAll(".so-rem").forEach(o=>{o.onclick=()=>{i.items.length>1&&(i.items.splice(Number(o.dataset.idx),1),l())}}),document.querySelectorAll(".so-qty").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".so-rate").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("soForm").onsubmit=async o=>{o.preventDefault(),await A("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(i.customer_id),order_date:i.order_date,due_date:i.due_date,items:i.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),D(),C("Sales Order saved"),t()}}})}l()}function Ja(t=""){const e=String(t||"").split(",").map(i=>i.trim()).filter(Boolean);let n="",a="";if(e.length&&/\b\d{6}\b/.test(e[e.length-1])){const i=e[e.length-1].match(/(\d{6})/);i&&(n=i[1])}return e.length>=2&&(a=e[e.length-1].replace(/[-\s]*\d{6}/,"").trim()||e[e.length-2]||""),{city:a,pincode:n}}async function Va(t,e,n={}){var k;const a=((k=e.boot)==null?void 0:k.business)||{},i=n.editId||null,l=n.editModuleId||null,r=n.invoiceType||"Tax";let u=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,c=!1,o=!0,b=null;const p={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:J(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let d={invoice_type:r,sub_type:n.subType||(r==="JobWork"?"Job Work":r==="PurchaseInvoice"?"Purchase Invoice":r==="DeliveryChallan"?"Delivery Challan":r==="CreditNote"?"Credit Note":r==="DebitNote"?"Debit Note":""),retail_prefix:"",customer_id:"",number:"",invoice_date:J(),due_date:r==="Retail"?J():Be(J(),15),place_of_supply:a.state||"Andhra Pradesh",billing_address:"",shipping_address:"",customer_gstin:"",tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:r==="Retail"?"This is an electronically generated document.":a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:n.attachmentUrl||"",payment_status:r==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:r==="Retail"?"Cash":"UPI",extra:p,items:[]};function v(w){var P,h,N,_;const x=(d.invoice_type==="PurchaseInvoice"?((P=e.boot)==null?void 0:P.suppliers)||[]:((h=e.boot)==null?void 0:h.customers)||[]).find(B=>String(B.id)===String(w));x&&(d.customer_gstin=x.gstin||"",d.billing_address=x.billing_address||x.address||"",d.shipping_address=x.shipping_address||x.billing_address||x.address||"",d.place_of_supply=x.state||((_=(N=e.boot)==null?void 0:N.business)==null?void 0:_.state)||"Andhra Pradesh")}if(i)try{const w=await A(`/api/invoices/${i}`);d={...d,invoice_type:w.invoice_type||"Tax",customer_id:w.customer_id,number:w.number||"",invoice_date:w.invoice_date||J(),due_date:w.due_date||Be(J(),15),place_of_supply:w.place_of_supply||a.state||"Andhra Pradesh",billing_address:w.billing_address||w.customer_address||"",shipping_address:w.shipping_address||"",customer_gstin:w.customer_gstin||"",cash_discount:Number(w.cash_discount||0),additional_charges:Number(w.additional_charges||0),round_off_auto:Number(w.round_off||0)!==0,terms_conditions:w.terms_conditions||a.terms_conditions||d.terms_conditions,notes:w.notes||"",include_signature:w.include_signature!==0,attachment_url:w.attachment_url||"",payment_status:w.status||"Unpaid",items:(w.items||[]).map(E=>({product_id:E.product_id,name:E.product_name||"",hsn_sac:E.hsn_sac||"",quantity:Number(E.quantity||1),unit:E.unit||"PCS",rate:Number(E.rate||0),discount_rate:Number(E.discount_rate||0),gst_rate:Number(E.gst_rate||0)}))}}catch(w){C(w.message)}else if(l)try{const x=(await A(`/api/module-records?module=${encodeURIComponent(r==="JobWork"?"job-work":r==="DeliveryChallan"?"delivery-challans":r==="CreditNote"?"credit-notes":"debit-notes")}`)).find(P=>String(P.id)===String(l));if(x){const P=typeof x.data=="string"?(()=>{try{return JSON.parse(x.data)}catch{return{}}})():x.data||{};d={...d,sub_type:P.sub_type||d.sub_type,customer_id:P.customer_id||"",number:x.doc_number||"",invoice_date:x.record_date||J(),billing_address:P.billing_address||"",customer_gstin:P.customer_gstin||"",notes:x.notes||"",terms_conditions:P.terms_conditions||d.terms_conditions,items:Array.isArray(P.items)?P.items.map(h=>({product_id:h.product_id,name:h.product_name||h.name||"Item",hsn_sac:h.hsn_sac||"",quantity:Number(h.quantity||1),unit:h.unit||"PCS",rate:Number(h.rate||0),discount_rate:Number(h.discount_rate||0),gst_rate:Number(h.gst_rate||0)})):[]}}}catch(w){C(w.message)}function y(){var K;const w=((K=e.boot)==null?void 0:K.business)||a,E=(d.place_of_supply||w.state)&&w.state&&d.place_of_supply!==w.state;let x=0,P=0,h=0,N=0,_=0,B=0;const z=d.items.map(G=>{const te=Number(G.quantity||0),Y=Number(G.rate||0),U=Number(G.discount_rate||0),j=Number(G.gst_rate||0),ee=d.tax_inclusive&&j>0?Y/(1+j/100):Y,H=te*ee,Q=H*(U/100),ae=Math.max(0,H-Q),re=ae*(j/100),ce=E?re:0,ue=E?0:re/2,_e=E?0:re/2;return x+=H,P+=Q,h+=ae,N+=ue,_+=_e,B+=ce,{...G,effective_rate:Number(ee.toFixed(4)),taxable_amount:ae,cgst:ue,sgst:_e,igst:ce,total:ae+re}}),$=h+N+_+B-Number(d.cash_discount||0)+Number(d.additional_charges||0),q=d.round_off_auto?Math.round($)-$:0,O=Math.max(0,$+q);return{interState:E,subtotal:x,discountTotal:P,taxable:h,cgst:N,sgst:_,igst:B,roundOff:q,grand:O,computedItems:z}}function m(w){const E=d.items[w];E&&F({title:`Edit ${E.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${E.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${rt.map(x=>`<option ${x===E.unit?"selected":""}>${x}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${E.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${E.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${Me.map(x=>`<option value="${x}" ${Number(E.gst_rate)===x?"selected":""}>${x}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${s(E.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=x=>{x.preventDefault();const P=Object.fromEntries(new FormData(x.target).entries());d.items[w]={...E,quantity:Number(P.quantity||1),unit:P.unit,rate:Number(P.rate||0),discount_rate:Number(P.discount_rate||0),gst_rate:Number(P.gst_rate||0),hsn_sac:P.hsn_sac},D(),f()}}})}function f(){var G,te,Y;if(d.invoice_type==="Retail"){I();return}const w=((G=e.boot)==null?void 0:G.business)||{},E=d.invoice_type==="PurchaseInvoice"?((te=e.boot)==null?void 0:te.suppliers)||[]:((Y=e.boot)==null?void 0:Y.customers)||[],x=y(),P=E.find(U=>String(U.id)===String(d.customer_id)),h=d.invoice_type==="Retail"?"Retail Invoice":d.invoice_type==="Proforma"?"Proforma Invoice":d.invoice_type==="DebitNote"?"Debit Note":d.invoice_type==="CreditNote"?d.sub_type||"Credit Note":d.invoice_type==="DeliveryChallan"?d.sub_type||"Delivery Challan":d.invoice_type==="PurchaseInvoice"?d.sub_type||"Purchase Invoice":d.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",N=d.invoice_type==="Proforma",_=d.invoice_type==="DebitNote",B=d.invoice_type==="CreditNote",z=d.invoice_type==="DeliveryChallan",$=d.invoice_type==="JobWork",q=d.invoice_type==="PurchaseInvoice",O=_||B||z||$,K=i||l?$?`Edit ${d.sub_type||"Job Work"}`:q?"Edit Purchase Invoice":z?`Edit ${d.sub_type||"Delivery Challan"}`:B?"Edit Credit Note":_?"Edit Debit Note":N?"Edit Proforma Invoice":"Edit Invoice":$?`Create ${d.sub_type||"Job Work"}`:q?"Create Purchase Invoice":z?`Create ${d.sub_type||"Delivery Challan"}`:B?"Create Credit Note":_?"Create Debit Note":N?"Create Proforma Invoice":"Create Invoice";t.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${s(K)}</h1>
        </div>
        ${$?"":'<button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>'}
      </div>

      ${B?`
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note","Sales Return"].map(U=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${U}" ${(d.sub_type||"Credit Note")===U?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${U}</span>
            </label>
          `).join("")}
        </div>
      `:z?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan","Inward Delivery Challan"].map(U=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${U}" ${(d.sub_type||"Delivery Challan")===U?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${U}</span>
            </label>
          `).join("")}
        </div>
      `:q?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:24px;overflow-x:auto">
          ${["Purchase Invoice","Bill Of Supply"].map(U=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="purSubType" value="${U}" ${(d.sub_type||"Purchase Invoice")===U?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${U}</span>
            </label>
          `).join("")}
        </div>
      `:$?"":`
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${s(h)}</span>
            <span style="font-size:13px">▾</span>
          </button>
        </div>
      `}

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice / Voucher No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">${O||q?`<strong style="color:#31398c">${s(d.number||"1")}</strong>`:`Invoice No: <strong style="color:#31398c">${s(d.number||"Auto")}</strong>`}</div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${M(d.invoice_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </div>
        </button>

        <!-- Block 2: Firm / Company Details + Dispatch Address -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${s(w.name||"My Company")}</div>
              ${w.gstin?`<div class="text-xs muted">GSTIN: ${s(w.gstin)} · ${s(w.state||"")}</div>`:""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn-pill-indigo" id="invDispatchBtn">
              ${d.shipping_address?B||q?"✓ Shipping Address":"✓ Dispatch Address":B||q?"+ Shipping Address":"+ Dispatch Address"}
            </button>
          </div>
        </div>

        <!-- Block 3: Buyer / Seller Details -->
        <div class="ref-block">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
            <span>👤</span><span>${q?"Seller Details":"Buyer Details"}</span>
          </div>
          ${P?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${s(P.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${P.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${s(P.gstin)}</div>`:""}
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

          ${x.computedItems.map((U,j)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${s(U.name)}</strong>
                <strong style="font-size:14px;color:#111827">${T(U.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${U.quantity} ${s(U.unit)} × ${T(U.rate)} · GST ${U.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${j}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${j}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${!i&&!O&&!q?`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(d.record_payment_amount||0)>0?`✓ Received ${T(d.record_payment_amount)} (${s(d.record_payment_mode)})`:"+ Receive Payment"}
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

            ${z||q||$?`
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
              ${d.extra.additional_fields.map((U,j)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${s(U.label)}:</strong> ${s(U.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${j}" style="color:#dc2626">✕</button>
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
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${w.bank_details?"Edit":"+ Add"}</button>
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
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(x.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${i||l?q?"Update Purchase Invoice":O?"Update":N?"Update Proforma Invoice":"Update Invoice":q?"Save Purchase Invoice":O?"Save":N?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,g()}function g(){document.getElementById("invFormBackBtn").onclick=()=>e.back();const w=document.getElementById("invGearBtn");w&&(w.onclick=()=>{var $;const _=y(),B=((($=e.boot)==null?void 0:$.customers)||[]).find(q=>String(q.id)===String(d.customer_id)),z={number:d.number||"INV1",invoice_date:d.invoice_date,due_date:d.due_date,invoice_type:d.invoice_type,customer_name:(B==null?void 0:B.name)||"Sample Buyer",billing_address:d.billing_address||(B==null?void 0:B.billing_address)||"",customer_gstin:d.customer_gstin||(B==null?void 0:B.gstin)||"",customer_phone:(B==null?void 0:B.phone)||"",customer_state:d.place_of_supply,taxable_total:_.taxable,cgst_total:_.cgst,sgst_total:_.sgst,igst_total:_.igst,grand_total:_.grand,terms_conditions:d.terms_conditions,include_signature:d.include_signature?1:0,items:_.computedItems.map(q=>({product_name:q.name,hsn_sac:q.hsn_sac,quantity:q.quantity,unit:q.unit,rate:q.rate,discount_rate:q.discount_rate,gst_rate:q.gst_rate,total:q.total}))};Qa(e,z,d,()=>f())}),document.querySelectorAll('input[name="cnSubType"]').forEach(_=>{_.onchange=()=>{_.checked&&(d.sub_type=_.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach(_=>{_.onchange=()=>{_.checked&&(d.sub_type=_.value,f())}}),document.querySelectorAll('input[name="purSubType"]').forEach(_=>{_.onchange=()=>{_.checked&&(d.sub_type=_.value)}});const E=document.getElementById("optAttachDocBtn");E&&(E.onclick=async()=>{const _=await Ie();if(!_)return;const B=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:_.dataBase64,folder:"purchases",filename:_.filename})});d.attachment_url=B.url,C("Purchase document attached"),f()});const x=document.getElementById("optNotesBtn");x&&(x.onclick=()=>{F({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${s(d.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=_=>{_.preventDefault(),d.notes=_.target.notes.value.trim(),D(),f()}}})});const P=document.getElementById("invTypePickBtn");P&&(P.onclick=()=>{F({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(_=>{_.onclick=()=>{var B;if(d.invoice_type=_.dataset.picktype,d.invoice_type==="Retail"){const z=(((B=e.boot)==null?void 0:B.customers)||[]).find($=>/cash|walk[-\s]?in/i.test($.name||""));z&&!d.customer_id&&(d.customer_id=z.id,v(z.id)),d.payment_status="Paid"}D(),f()}})}})}),document.getElementById("invMetaBlockBtn").onclick=()=>{F({title:"Invoice Number & Date",html:`
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${s(d.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid","Paid","Partial","Draft"].map(_=>`<option ${d.payment_status===_?"selected":""}>${_}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${s(d.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${s(d.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${Fe.map(_=>`<option ${_===d.place_of_supply?"selected":""}>${s(_)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,onOpen:()=>{document.getElementById("metaSheetForm").onsubmit=_=>{_.preventDefault();const B=Object.fromEntries(new FormData(_.target).entries());d.number=B.number,d.payment_status=B.payment_status,d.invoice_date=B.invoice_date,d.due_date=B.due_date,d.place_of_supply=B.place_of_supply,D(),f()}}})},document.getElementById("invEditBizRowBtn").onclick=()=>Ee(e,()=>f()),document.getElementById("invDispatchBtn").onclick=()=>{F({title:"Dispatch / Shipping Address",html:`
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${s(d.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${s(d.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,onOpen:()=>{document.getElementById("dispForm").onsubmit=_=>{_.preventDefault(),d.billing_address=_.target.billing.value,d.shipping_address=_.target.shipping.value,D(),f()}}})},document.getElementById("selectBuyerBtn").onclick=()=>qe(e,_=>{d.customer_id=_.id,v(_.id),f()},{mode:d.invoice_type==="PurchaseInvoice"?"seller":"buyer"}),document.getElementById("addItemOverlayBtn").onclick=()=>je(e,d.items,_=>{d.items=_,f()});const h=document.getElementById("invTaxIncChk");h&&(h.onchange=_=>{d.tax_inclusive=_.target.checked,f()}),document.querySelectorAll(".edit-line-btn").forEach(_=>{_.onclick=()=>m(Number(_.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(_=>{_.onclick=()=>{d.items.splice(Number(_.dataset.idx),1),f()}});const N=document.getElementById("recPaySheetBtn");N&&(N.onclick=()=>{const _=y().grand;F({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${s(d.record_payment_amount||(_?_.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(B=>`<option ${d.record_payment_mode===B?"selected":""}>${B}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=B=>{B.preventDefault();const z=Number(B.target.amount.value||0);d.record_payment_amount=z>0?String(z):"",d.record_payment_mode=B.target.mode.value,z>=_&&_>0?d.payment_status="Paid":z>0&&(d.payment_status="Partial"),D(),f()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{o=!o,f()},o&&(document.getElementById("optTransportBtn").onclick=()=>{F({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${s(d.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${s(d.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${s(d.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${d.extra.reverse_charge==="No"?"selected":""}>No</option><option ${d.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=_=>{_.preventDefault();const B=Object.fromEntries(new FormData(_.target).entries());d.extra={...d.extra,...B},D(),f()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{F({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=_=>{_.preventDefault(),d.extra.additional_fields.push({label:_.target.label.value,value:_.target.value.value}),D(),f()}}})},document.querySelectorAll(".rem-add-field").forEach(_=>{_.onclick=()=>{d.extra.additional_fields.splice(Number(_.dataset.i),1),f()}}),document.getElementById("optOtherBtn").onclick=()=>{F({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${d.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${d.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${d.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${s(d.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=_=>{_.preventDefault(),d.cash_discount=Number(_.target.cash_discount.value||0),d.additional_charges=Number(_.target.additional_charges.value||0),d.round_off_auto=_.target.round_off.checked,d.notes=_.target.notes.value,D(),f()}}})},document.getElementById("optBankBtn").onclick=()=>{var B;const _=((B=e.boot)==null?void 0:B.business)||{};F({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${s(_.bank_details||"")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${s(_.upi_id||"")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async z=>{z.preventDefault(),await A("/api/business",{method:"PUT",body:JSON.stringify({..._,bank_details:z.target.bank_details.value,upi_id:z.target.upi_id.value})}),await e.reloadBoot(),D(),C("Bank details saved"),f()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{F({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${s(d.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=_=>{_.preventDefault(),d.terms_conditions=_.target.terms.value,D(),f()}}})},document.getElementById("optSigBtn").onclick=()=>{F({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${d.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=_=>{d.include_signature=_.target.checked,f()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const _=y();F({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${T(_.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${T(_.taxable)}</strong></div>
          ${_.interState?`<div class="list-row"><span>IGST</span><strong>${T(_.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${T(_.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${T(_.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${T(_.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${T(_.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>S()}function I(){var B,z;const w=((B=e.boot)==null?void 0:B.business)||{},E=((z=e.boot)==null?void 0:z.customers)||[],x=y(),P=E.find($=>String($.id)===String(d.customer_id)),h=Number((x.cgst+x.sgst+x.igst).toFixed(2)),N=$=>Number($||0).toFixed(2),_=$=>Number($||0)%1===0?String(Number($||0)):Number($||0).toFixed(2);if(t.innerHTML=`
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

      <div style="background:#fff;padding-bottom:${b?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${s(w.name||"Flybirdmedia")}</div>
            ${w.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${s(w.address)}</div>`:""}
            ${w.state?`<div class="text-sm muted">${s(w.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${P?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${s(P.name)}</div>
                ${P.phone||P.email?`<div class="text-xs muted">${s(P.phone||P.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${d.items.map(($,q)=>{const O=Number($.quantity||0)*Number($.rate||0)*(1-Number($.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${s($.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${q}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${q}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${_($.quantity)} x ${_($.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${_(O)}</strong>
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
            <strong style="color:#111827">${N(x.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${N(x.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${N(h)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${N(h)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${N(x.grand)}</span></div>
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

      ${b?`
        <div class="ret-bottom-bar5">
          <button type="button" class="ret-bar-item" id="retBarPreview"><span style="font-size:18px">📄</span><span>Preview</span></button>
          <button type="button" class="ret-bar-item" id="retBarSend"><span style="font-size:18px">✉️</span><span>Send</span></button>
          <button type="button" class="ret-bar-item" id="retBarShare"><span style="font-size:18px">🔗</span><span>Share</span></button>
          <button type="button" class="ret-bar-item" id="retBarDownload"><span style="font-size:18px">⬇️</span><span>Download</span></button>
          <button type="button" class="ret-bar-item" id="retBarPrint"><span style="font-size:18px">🖨</span><span>Print</span></button>
        </div>
      `:""}
    `,document.getElementById("invFormBackBtn").onclick=()=>e.back(),document.getElementById("retDateInp").onchange=$=>{d.invoice_date=$.target.value},document.getElementById("retPrefixInp").oninput=$=>{d.retail_prefix=$.target.value},document.getElementById("retNoInp").oninput=$=>{d.number=$.target.value},document.getElementById("retEditBizBtn").onclick=()=>Ee(e,()=>f()),document.getElementById("retAddBuyerBtn").onclick=()=>Ya(e,$=>{d.customer_id=$.id,v($.id),f()}),document.getElementById("retPickBuyerListBtn").onclick=()=>qe(e,$=>{d.customer_id=$.id,v($.id),f()}),document.getElementById("retAddProdBtn").onclick=()=>je(e,d.items,$=>{d.items=$,f()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach($=>{$.onclick=()=>m(Number($.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach($=>{$.onclick=()=>{d.items.splice(Number($.dataset.idx),1),f()}}),document.getElementById("retOptF1").oninput=$=>{d.extra.opt_f1=$.target.value},document.getElementById("retOptV1").oninput=$=>{d.extra.opt_v1=$.target.value},document.getElementById("retOptF2").oninput=$=>{d.extra.opt_f2=$.target.value},document.getElementById("retOptV2").oninput=$=>{d.extra.opt_v2=$.target.value},document.getElementById("retTermsInp").oninput=$=>{d.terms_conditions=$.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>S(),b){const $=b,q=oe($,w,"Retail Invoice"),O=he("retail_invoice",$.number,$.customer_name||w.name),K=xe($.customer_name||w.name,w.name);document.getElementById("retBarPreview").onclick=()=>ot($.id,e),document.getElementById("retBarSend").onclick=()=>le({html:q,filename:O,title:`Retail Invoice ${$.number}`,text:K,phone:$.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>le({html:q,filename:O,title:`Retail Invoice ${$.number}`,text:K,phone:$.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>le({html:q,filename:O,title:`Retail Invoice ${$.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>pe(q,$.number)}}async function S(){var E,x,P;if(c)return;if(!d.customer_id&&d.invoice_type==="Retail"){const h=((E=e.boot)==null?void 0:E.customers)||[],N=h.find(_=>/cash|walk[-\s]?in/i.test(_.name||""))||h[0];N&&(d.customer_id=N.id)}if(!d.customer_id){C("Select a Buyer first");return}if(!d.items.length){C("Add at least one item");return}c=!0;const w=document.getElementById("saveInvoiceBtn");w&&(w.disabled=!0,w.textContent="Saving...");try{const h=y(),N=[d.extra.opt_f1&&d.extra.opt_v1?`${d.extra.opt_f1}: ${d.extra.opt_v1}`:"",d.extra.opt_f2&&d.extra.opt_v2?`${d.extra.opt_f2}: ${d.extra.opt_v2}`:""].filter(Boolean),_=[d.notes,d.extra.vehicle_no?`Vehicle: ${d.extra.vehicle_no}`:"",d.extra.challan_no?`Challan: ${d.extra.challan_no}`:"",...N,...d.extra.additional_fields.map(O=>`${O.label}: ${O.value}`)].filter(Boolean).join(" | ");let B=d.number.trim();B&&d.retail_prefix.trim()&&!B.startsWith(d.retail_prefix.trim())&&(B=`${d.retail_prefix.trim()}${B}`);const z={customer_id:Number(d.customer_id),number:B||void 0,invoice_date:d.invoice_date,due_date:d.due_date,place_of_supply:d.place_of_supply,invoice_type:d.invoice_type,billing_address:d.billing_address,shipping_address:d.shipping_address,customer_gstin:d.customer_gstin,cash_discount:Number(d.cash_discount||0),additional_charges:Number(d.additional_charges||0),round_off:Number(h.roundOff.toFixed(2)),terms_conditions:d.terms_conditions,notes:_,attachment_url:d.attachment_url||null,include_signature:d.include_signature?1:0,status:d.payment_status,client_request_id:u,record_payment_amount:d.record_payment_amount?Number(d.record_payment_amount):0,record_payment_mode:d.record_payment_mode,items:h.computedItems.map(O=>({product_id:Number(O.product_id),hsn_sac:O.hsn_sac,quantity:Number(O.quantity||1),unit:O.unit,rate:Number(O.effective_rate||0),discount_rate:Number(O.discount_rate||0),gst_rate:Number(O.gst_rate||0)}))};if(d.invoice_type==="PurchaseInvoice"){await A("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(d.customer_id),supplier_invoice_number:z.number||void 0,purchase_date:d.invoice_date,notes:_,attachment_url:d.attachment_url||null,items:h.computedItems.map(O=>({product_id:Number(O.product_id),quantity:Number(O.quantity||1),unit:O.unit,rate:Number(O.effective_rate||0),gst_rate:Number(O.gst_rate||0)}))})}),await e.reloadBoot(),C("Purchase Invoice saved & stock increased"),e.navigate("purchases");return}if(d.invoice_type==="DebitNote"||d.invoice_type==="CreditNote"||d.invoice_type==="DeliveryChallan"||d.invoice_type==="JobWork"){const O=d.invoice_type==="CreditNote",K=d.invoice_type==="DeliveryChallan",G=d.invoice_type==="JobWork",te=G?"job-work":K?"delivery-challans":O?"credit-notes":"debit-notes",Y=G?d.sub_type||"Job Work":K?d.sub_type||"Delivery Challan":O?d.sub_type||"Credit Note":d.sub_type||"Debit Note",U=G?"JW":K?"DC":O?"CN":"DN",j=(((x=e.boot)==null?void 0:x.customers)||[]).find(Q=>String(Q.id)===String(d.customer_id)),ee={module_key:te,doc_number:z.number||`${U}-${Date.now().toString().slice(-4)}`,title:`${Y} - ${(j==null?void 0:j.name)||"Party"}`,party_name:(j==null?void 0:j.name)||"Party",record_date:d.invoice_date,amount:Number(h.grand.toFixed(2)),status:"Active",notes:_,data:{sub_type:Y,customer_id:Number(d.customer_id),customer_gstin:d.customer_gstin||(j==null?void 0:j.gstin)||"",customer_phone:(j==null?void 0:j.phone)||"",billing_address:d.billing_address,taxable_total:Number(h.taxable.toFixed(2)),cgst_total:Number(h.cgst.toFixed(2)),sgst_total:Number(h.sgst.toFixed(2)),igst_total:Number(h.igst.toFixed(2)),terms_conditions:d.terms_conditions,items:h.computedItems.map(Q=>({product_id:Q.product_id,product_name:Q.name,hsn_sac:Q.hsn_sac,quantity:Q.quantity,unit:Q.unit,rate:Q.rate,discount_rate:Q.discount_rate,gst_rate:Q.gst_rate,total:Q.total}))}};let H;l?(H=await A(`/api/module-records/${l}`,{method:"PUT",body:JSON.stringify(ee)}),H={id:l,...ee,...H},C(`${Y} updated`)):(H={id:(await A("/api/module-records",{method:"POST",body:JSON.stringify(ee)})).id,...ee},C(`${Y} saved — opening PDF Draft`)),await Ct(H,e,{moduleKey:te,onDone:()=>e.navigate(`module-${te}`)});return}const $=i||(b==null?void 0:b.id)||null;let q=$;if($)await A(`/api/invoices/${$}`,{method:"PUT",body:JSON.stringify(z)}),C("Invoice updated");else{const O=await A("/api/invoices",{method:"POST",body:JSON.stringify(z)});q=O.id,O.number&&(d.number=O.number)}if(await e.reloadBoot(),d.invoice_type==="Retail"&&q)b=await A(`/api/invoices/${q}`),f(),Za(b,((P=e.boot)==null?void 0:P.business)||{});else if(q){C("Invoice saved — opening PDF Draft");const O=d.invoice_type==="Proforma"?"module-proforma":"invoices";await ot(q,e,{onDone:()=>e.navigate(O)})}else e.navigate(d.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(h){C(h.message)}finally{c=!1,w&&(w.disabled=!1,w.textContent=d.invoice_type==="Retail"?b?"Update":i?"Save":"Create":i?"Update Invoice":"Save Invoice")}}f()}function Qa(t,e,n,a){var m;const i=((m=t.boot)==null?void 0:m.business)||{},l=e.invoice_type==="DebitNote",r=e.invoice_type==="CreditNote",u=e.invoice_type==="DeliveryChallan",c=e.invoice_type==="PurchaseInvoice",o=c?"nb_pur_template":u?"nb_dc_template":r?"nb_cn_template":l?"nb_dn_template":"nb_invoice_template";let b=r||c?"Classic":localStorage.getItem(o)||localStorage.getItem("nb_invoice_template")||"Classic";const p={optional:!0,primary:!0,doc:!0,pdf:!0},d=document.createElement("div");d.className="ref-overlay-page";function v(f,g){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${f}" ${g?"checked":""}><span class="slider"></span></label>`}function y(){const f=Nt(),g=c?(n==null?void 0:n.sub_type)||"Purchase Invoice":u?(n==null?void 0:n.sub_type)||"Delivery Challan":r?(n==null?void 0:n.sub_type)||"Credit Note":l?"Debit Note":e.invoice_type==="Proforma"?"Proforma Invoice":e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",I=(e.items||[]).length>0,S={...e,number:e.number||"INV-1",customer_name:I?e.customer_name:"Sample Buyer Enterprises",billing_address:I?e.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:I?e.customer_gstin:"37AABCU9603R1ZM",taxable_total:I?e.taxable_total:2375,cgst_total:I?e.cgst_total:213.75,sgst_total:I?e.sgst_total:213.75,grand_total:I?e.grand_total:2802.5,include_signature:f.show_signature?1:0,items:I?e.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},k=oe(S,i,g,b);d.innerHTML=`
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
          <div id="isPreviewScaler" style="width:100%;overflow:hidden;background:#fff"></div>
        </div>

        <div style="background:#fff;border-radius:12px;padding:14px 12px;margin-bottom:12px">
          <div class="flex-between" style="margin-bottom:12px">
            <span style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:700;font-size:15px"><span>🎨</span><span>Customise</span></span>
            <strong style="font-size:16px;color:#1e293b">${c?"Purchase PDF":u?"Delivery Challan PDF":r?"Credit Note PDF":l?"Debit Note PDF":"Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${(r||c?[["Classic","#dbeafe","1px solid #1e293b",c?"PURCHASE INVOICE":"CREDIT NOTE"]]:[["Classic","#dbeafe","1px solid #1e293b","TAX INVOICE"],["Tally","#fff","1px solid #111827","TALLY GRID"],["Clean","#fff","none","CLEAN"],["Detailed","#dbeafe","1px solid #1e3a8a","DETAILED"]]).map(([x,P,h,N])=>`
              <button type="button" class="is-tpl-card" data-tpl="${x}" style="text-align:center;background:#fff;border:2px solid ${b===x?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${P};padding:3px 4px;border-bottom:${h==="none"?"1.5px solid #1e3a8a":h}">${N}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${h==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${x==="Tally"||x==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${x==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${b===x?"#31398c":"#334155"}">${x}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${r?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(r?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([x,P,h])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${x}</span>
                ${v(h,f[h])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${P}</div>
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
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([x,P,h])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${x}</span><span>${P}</span></span>
                  ${v(h,f[h])}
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
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([x,P])=>`
                <div class="list-row" style="padding:10px 0"><span>${x}</span>${v(P,f[P])}</div>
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
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([x,P,h])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${x}</span>
                    ${h?`<button type="button" class="is-edit-pdf-txt" data-ek="${h}" data-lbl="${x}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${v(P,f[P])}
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
      </div>`;const w=d.querySelector("#isPreviewScaler");w&&(d._cleanupPreview&&d._cleanupPreview(),d._cleanupPreview=Ue(w,k,{showZoomToggle:!1,compact:!0})),d.querySelector("#isBackBtn").onclick=()=>{d._cleanupPreview&&d._cleanupPreview(),d.remove(),a&&a()},d.querySelector("#isHelpBtn").onclick=()=>Oe(),d.querySelector("#isGetItBtn").onclick=()=>Ee(t,()=>y()),d.querySelectorAll(".is-tpl-card").forEach(x=>{x.onclick=()=>{b=x.dataset.tpl,localStorage.setItem(o,b),C(`${b} template selected`),y()}}),d.querySelectorAll(".is-sec-toggle").forEach(x=>{x.onclick=()=>{p[x.dataset.sec]=!p[x.dataset.sec],y()}}),d.querySelectorAll(".is-cfg-chk").forEach(x=>{x.onchange=P=>{const h=x.dataset.cfg,N=P.target.checked;Jt({[h]:N}),h==="doc_round_off"&&(n.round_off_auto=N),h==="doc_tax_inclusive"&&(n.tax_inclusive=N),h==="show_signature"&&(n.include_signature=N),y()}});const E=d.querySelector("#isAddFieldsBtn");E&&(E.onclick=()=>{const x=window.prompt("Custom Field Name (e.g. PO Number)");if(!x)return;const P=window.prompt(`Default value for ${x}:`)||"";n.extra.additional_fields.push({label:x.trim(),value:P.trim()}),C(`Added field ${x}`)}),d.querySelectorAll(".is-prim-row").forEach(x=>{x.onclick=()=>{const P=x.dataset.act;if(P==="company")return Ee(t,()=>y());if(P==="party")return qe(t,()=>y());if(P==="items")return je(t,n.items,h=>{n.items=h,y()});C("Configured in Invoice Form")}}),d.querySelectorAll(".is-edit-pdf-txt").forEach(x=>{x.onclick=()=>{const P=x.dataset.ek,h=f[P]||"",N=window.prompt(`Edit ${x.dataset.lbl}`,h);N!==null&&(Jt({[P]:N.trim()}),y())}}),d.querySelector("#isRenameLabelsBtn").onclick=()=>C("Custom labels follow active template"),d.querySelector("#isResetDefaultBtn").onclick=()=>{qa(),b="Classic",localStorage.setItem("nb_invoice_template","Classic"),C("Invoice settings reset to default"),y()}}document.body.appendChild(d),y()}function Ee(t,e){var c;const n={...((c=t.boot)==null?void 0:c.business)||{}},a=Ja(n.address||"");let i=n.logo_url||"",l=[];const r=document.createElement("div");r.className="ref-overlay-page";function u(){const o=ze(i);r.innerHTML=`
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
          <select id="bzState">${Fe.map(b=>`<option ${b===(n.state||"Andhra Pradesh")?"selected":""}>${s(b)}</option>`).join("")}</select>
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
          ${l.map((b,p)=>`<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${s(b.label)}:</strong> ${s(b.value)}</span><button type="button" data-re="${p}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>r.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const b=await Ie();if(!b)return;i=(await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:b.dataBase64,folder:"logos",filename:b.filename})})).url,C("Logo uploaded"),u()},document.getElementById("bzAddFieldBtn").onclick=()=>{const b=window.prompt("Field Name (e.g. MSME / Udyam No)");if(!b)return;const p=window.prompt(`Value for ${b}`)||"";l.push({label:b,value:p}),u()},document.getElementById("bizOvSaveBtn").onclick=async()=>{const b=document.getElementById("bzAddr").value.trim(),p=document.getElementById("bzCity").value.trim(),d=document.getElementById("bzPin").value.trim();let v=b;p&&!b.toLowerCase().includes(p.toLowerCase())&&(v=[v,p].filter(Boolean).join(", ")),d&&!v.includes(d)&&(v=[v,d].filter(Boolean).join(" - ")),await A("/api/business",{method:"PUT",body:JSON.stringify({...n,gstin:document.getElementById("bzGstin").value.trim(),name:document.getElementById("bzName").value.trim()||n.name,phone:document.getElementById("bzPhone").value.trim(),address:v,state:document.getElementById("bzState").value,pan:document.getElementById("bzPan").value.trim(),email:document.getElementById("bzEmail").value.trim(),logo_url:i})}),await t.reloadBoot(),r.remove(),C("Business details saved"),e&&e()}}document.body.appendChild(r),u()}function qe(t,e,n={}){const a=n.mode==="seller";let i="",l=!1,r="all",u=[];try{u=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{u=[]}const c=document.createElement("div");c.className="ref-overlay-page";function o(){var d,v;const b=a?((d=t.boot)==null?void 0:d.suppliers)||[]:((v=t.boot)==null?void 0:v.customers)||[],p=b.filter(y=>{if(l&&!u.includes(y.id)||r==="gst"&&!y.gstin||r==="unreg"&&y.gstin)return!1;if(i.trim()){const m=i.toLowerCase();return((y.name||"")+" "+(y.gstin||"")+" "+(y.phone||"")).toLowerCase().includes(m)}return!0});c.innerHTML=`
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

        ${p.length?p.map(y=>{const m=u.includes(y.id),f=[y.billing_address,y.city,y.state,y.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${y.id}">
            <div class="ref-party-card-head">
              <span>${s(y.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${y.id}" style="font-size:16px">${m?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${f?s(f):"<span>⭐ No address available</span>"}
              ${y.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${s(y.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>c.remove(),document.getElementById("plSearchInp").oninput=y=>{i=y.target.value,o()},document.getElementById("plFavBtn").onclick=()=>{l=!l,o()},document.getElementById("plViewBtn").onclick=()=>{r=r==="all"?"gst":r==="gst"?"unreg":"all",o()},document.getElementById("plImportBtn").onclick=()=>lt(t,()=>o(),{mode:n.mode}),document.getElementById("plNewBtn").onclick=()=>lt(t,y=>{var g,I;const f=(a?((g=t.boot)==null?void 0:g.suppliers)||[]:((I=t.boot)==null?void 0:I.customers)||[]).find(S=>String(S.id)===String(y));f?(c.remove(),e(f)):o()},{mode:n.mode}),c.querySelectorAll(".pl-star-btn").forEach(y=>{y.onclick=m=>{m.stopPropagation();const f=Number(y.dataset.cid);u=u.includes(f)?u.filter(g=>g!==f):[...u,f],localStorage.setItem("nb_fav_parties",JSON.stringify(u)),o()}}),c.querySelectorAll(".ref-party-card").forEach(y=>{y.onclick=()=>{const m=b.find(f=>String(f.id)===y.dataset.cid);c.remove(),m&&e&&e(m)}})}document.body.appendChild(c),o()}function Ya(t,e){const n=document.createElement("div");n.className="ref-overlay-page",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),document.getElementById("rabCloseBtn").onclick=()=>n.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var c,o,b;const a=document.getElementById("rabName").value.trim();if(!a)return C("Enter Buyer Name");const i=document.getElementById("rabEmail").value.trim(),l=document.getElementById("rabPhone").value.trim(),r=await A("/api/customers",{method:"POST",body:JSON.stringify({name:a,email:i,phone:l,state:((o=(c=t.boot)==null?void 0:c.business)==null?void 0:o.state)||"Andhra Pradesh"})});await t.reloadBoot(),n.remove(),C("Buyer added");const u=(((b=t.boot)==null?void 0:b.customers)||[]).find(p=>String(p.id)===String(r.id))||{id:r.id,name:a,email:i,phone:l};e&&e(u)}}function Za(t,e={}){F({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>D(),document.getElementById("waOpenShareNowBtn").onclick=()=>{D();const n=t.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",a=t.invoice_type==="Retail"?"retail_invoice":"invoice",i=oe(t,e,n);le({html:i,filename:he(a,t.number,t.customer_name||e.name),title:`${n} ${t.number}`,text:xe(t.customer_name||e.name,e.name),phone:t.customer_phone||"",preferWhatsApp:!0})}}})}function je(t,e,n,a={}){const i=a.defaultGstZero?0:null;let l="",r=!1,u=[];try{u=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{u=[]}const c=e.map(p=>({...p})),o=document.createElement("div");o.className="ref-overlay-page";function b(){var y;const p=((y=t.boot)==null?void 0:y.products)||[],d=p.filter(m=>r&&!u.includes(m.id)?!1:l.trim()?((m.name||"")+" "+(m.hsn_sac||"")).toLowerCase().includes(l.toLowerCase()):!0),v=c.reduce((m,f)=>m+Number(f.quantity||0)*Number(f.rate||0)*(1+Number(f.gst_rate||0)/100),0);o.innerHTML=`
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
          ${d.length?d.map(m=>{const f=c.find(g=>String(g.product_id)===String(m.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${s(m.name)}</div>
                <div class="text-xs muted">Rate: ${T(m.sale_price||0)} · GST ${Number(m.gst_rate??18)}% · Stock ${Number(m.current_stock??0)}</div>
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
          Done (${c.length} ${c.length===1?"Item":"Items"} · ${T(v)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>o.remove(),document.getElementById("prlDoneBtn").onclick=()=>{o.remove(),n(c)},document.getElementById("prlSearchInp").oninput=m=>{l=m.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{r=!r,b()},document.getElementById("prlImportBtn").onclick=()=>Bt(t,()=>b()),document.getElementById("prlNewBtn").onclick=()=>Bt(t,m=>{c.push({product_id:m.id,name:m.name,hsn_sac:m.hsn_sac||"",quantity:1,unit:m.primary_unit||"PCS",rate:Number(m.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(m.gst_rate??18)}),b()}),o.querySelectorAll(".prl-add-btn").forEach(m=>{m.onclick=()=>{const f=p.find(g=>String(g.id)===m.dataset.pid);f&&(c.push({product_id:f.id,name:f.name,hsn_sac:f.hsn_sac||"",quantity:1,unit:f.primary_unit||"PCS",rate:Number(f.sale_price||0),discount_rate:0,gst_rate:i!==null?i:Number(f.gst_rate??18)}),b())}}),o.querySelectorAll(".prl-inc").forEach(m=>{m.onclick=()=>{const f=c.find(g=>String(g.product_id)===m.dataset.pid);f&&(f.quantity=Number(f.quantity||0)+1,b())}}),o.querySelectorAll(".prl-dec").forEach(m=>{m.onclick=()=>{const f=c.findIndex(g=>String(g.product_id)===m.dataset.pid);f!==-1&&(c[f].quantity>1?c[f].quantity-=1:c.splice(f,1),b())}}),o.querySelectorAll(".prl-more-btn").forEach(m=>{m.onclick=()=>{const f=Number(m.dataset.pid);u=u.includes(f)?u.filter(g=>g!==f):[...u,f],localStorage.setItem("nb_fav_products",JSON.stringify(u)),C(u.includes(f)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(o),b()}function lt(t,e,n={}){const a=n.mode==="seller";F({title:a?"Add New Seller":"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>${a?"Seller / Business Name":"Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Fe.map(i=>{var l,r;return`<option ${i===(((r=(l=t.boot)==null?void 0:l.business)==null?void 0:r.state)||"Andhra Pradesh")?"selected":""}>${s(i)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${a?"address":"billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${a?"Save Seller":"Save Customer"}</button>
      </form>`,onOpen:()=>{const i=document.getElementById("qcForm");i.onsubmit=async l=>{l.preventDefault();const u=await A(a?"/api/suppliers":"/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i).entries()))});await t.reloadBoot(),D(),C(a?"Seller added":"Customer added"),e&&e(u.id)}}})}function Bt(t,e){F({title:"Add Product",html:`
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
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${Me.map(n=>`<option value="${n}" ${n===18?"selected":""}>${n}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${rt.map(n=>`<option>${n}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const n=document.getElementById("qpForm"),a=document.getElementById("qpCodeLbl"),i=n.querySelector('input[name="hsn_sac"]');n.querySelectorAll('input[name="item_kind"]').forEach(l=>{l.onchange=()=>{if(l.checked){const r=l.value==="Service";a&&(a.textContent=r?"SAC":"HSN"),i&&(i.placeholder=r?"SAC code":"HSN code")}}}),n.onsubmit=async l=>{l.preventDefault();const r=Object.fromEntries(new FormData(n).entries());delete r.item_kind;const u=await A("/api/products",{method:"POST",body:JSON.stringify(r)});await t.reloadBoot(),D(),C("Product added"),e&&e({id:u.id,...r})}}})}function Ka(t=[]){const e=t.map(n=>Number(String(n.number||"").replace(/\D+/g,""))).filter(n=>Number.isFinite(n)&&n>0);return String((e.length?Math.max(...e):0)+1)}async function Xa(t,e,n={}){var v,y;const a=((v=e.boot)==null?void 0:v.business)||{},i=n.editId||null;let l=null;if(i)try{l=await A(`/api/quotations/${i}`)}catch(m){C(m.message||"Could not load quotation")}let r=!0,u=!1;const o={prefix:"",number:(l==null?void 0:l.number)||Ka(((y=e.boot)==null?void 0:y.quotations)||[]),quotation_date:(l==null?void 0:l.quotation_date)||J(),valid_until:(l==null?void 0:l.valid_until)||"",status:(l==null?void 0:l.status)||"Pending",customer_id:(l==null?void 0:l.customer_id)||"",place_of_supply:(l==null?void 0:l.customer_state)||a.state||"",notes:(l==null?void 0:l.notes)||"",terms_conditions:(l==null?void 0:l.terms_conditions)||a.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(a.bank_name||a.upi_id),additional_fields:[],items:((l==null?void 0:l.items)||[]).map(m=>({product_id:m.product_id,name:m.product_name||m.name||"Item",hsn_sac:m.hsn_sac||"",quantity:Number(m.quantity||1),unit:m.unit||"PCS",rate:Number(m.rate||0),discount_rate:Number(m.discount_rate||0),gst_rate:Number(m.gst_rate??18)}))};function b(){var E,x;const m=(((E=e.boot)==null?void 0:E.customers)||[]).find(P=>String(P.id)===String(o.customer_id)),f=((x=e.boot)==null?void 0:x.business)||a,g=o.place_of_supply&&f.state&&o.place_of_supply!==f.state;let I=0,S=0;const k=o.items.map(P=>{const h=Number(P.quantity||0),N=Number(P.rate||0),_=Number(P.discount_rate||0),B=Math.max(0,h*N*(1-_/100)),z=B*(Number(P.gst_rate||0)/100);return I+=B,S+=z,{...P,taxable:I,gst:z,total:B+z,isInter:g}}),w=I+S;return{taxable:I,gstTotal:S,grand:w,computedItems:k,cust:m}}function p(){const{cust:m,taxable:f,gstTotal:g,grand:I}=b();return{number:o.number||"1",quotation_date:o.quotation_date,valid_until:o.valid_until,status:o.status,customer_name:(m==null?void 0:m.name)||"Sample Buyer",billing_address:(m==null?void 0:m.billing_address)||"",customer_gstin:(m==null?void 0:m.gstin)||"",customer_phone:(m==null?void 0:m.phone)||"",customer_state:o.place_of_supply||(m==null?void 0:m.state)||"",taxable_total:f,cgst_total:g/2,sgst_total:g/2,igst_total:0,grand_total:I,notes:o.notes,terms_conditions:o.terms_conditions,include_signature:o.include_signature?1:0,items:o.items.map(S=>({product_name:S.name,hsn_sac:S.hsn_sac,quantity:S.quantity,unit:S.unit,rate:S.rate,discount_rate:S.discount_rate,gst_rate:S.gst_rate,total:Number(S.quantity||0)*Number(S.rate||0)*(1-Number(S.discount_rate||0)/100)*(1+Number(S.gst_rate||0)/100)}))}}function d(){var S;const m=((S=e.boot)==null?void 0:S.business)||a,{grand:f,cust:g}=b();t.innerHTML=`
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
                <span>📅</span><span>${M(o.quotation_date)}</span>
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
            ${g?'<button type="button" class="section-link" id="qClearBuyerBtn">Clear</button>':""}
          </div>
          ${g?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${s(g.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${g.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${s(g.gstin)}</div>`:""}
              ${g.billing_address?`<div class="text-xs muted" style="margin-top:2px">${s(g.billing_address)}</div>`:""}
              ${g.phone?`<div class="text-xs muted" style="margin-top:2px">${s(g.phone)}</div>`:""}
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
          ${o.items.map((k,w)=>{const E=Number(k.quantity||0)*Number(k.rate||0)*(1-Number(k.discount_rate||0)/100)*(1+Number(k.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${w}" style="font-size:14px;color:#111827;cursor:pointer">${s(k.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${T(E)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${k.quantity} ${s(k.unit)} × ${T(k.rate)} · GST ${k.gst_rate}%${k.discount_rate?` · Disc ${k.discount_rate}%`:""}</span>
                  <div style="display:flex;gap:10px">
                    <button type="button" class="fw-700 q-edit-item" data-idx="${w}" style="color:#31398c">Edit</button>
                    <button type="button" class="fw-700 q-rem-item" data-idx="${w}" style="color:#dc2626">Remove</button>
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
              ${o.additional_fields.map((k,w)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${s(k.label)}:</strong> ${s(k.value)}</span>
                  <button type="button" class="q-del-af" data-idx="${w}" style="color:#dc2626;font-weight:700">✕</button>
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
          <strong style="color:#15803d;font-size:16px">↙ ${T(f)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${i?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>e.back(),document.getElementById("qSettingsGearBtn").onclick=()=>ei(e,p(),()=>d()),document.getElementById("qMetaRowBtn").onclick=()=>F({title:"Voucher Details",html:`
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
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=k=>{k.preventDefault(),o.prefix=document.getElementById("qmPrefix").value,o.number=document.getElementById("qmNum").value.trim()||o.number,o.quotation_date=document.getElementById("qmDate").value||o.quotation_date,o.valid_until=document.getElementById("qmValid").value||"",D(),d()}}}),document.getElementById("qBizRowBtn").onclick=()=>Ee(e,()=>d()),document.getElementById("qSelectBuyerBtn").onclick=()=>qe(e,k=>{o.customer_id=k.id,o.place_of_supply=k.state||o.place_of_supply,d()});const I=document.getElementById("qClearBuyerBtn");I&&(I.onclick=()=>{o.customer_id="",d()}),document.getElementById("qAddItemBtn").onclick=()=>je(e,o.items,k=>{o.items=k,d()}),t.querySelectorAll(".q-rem-item").forEach(k=>{k.onclick=()=>{o.items.splice(Number(k.dataset.idx),1),d()}}),t.querySelectorAll(".q-edit-item").forEach(k=>{k.onclick=()=>{const w=Number(k.dataset.idx),E=o.items[w];F({title:`Edit ${E.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${E.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${E.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${E.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${Me.map(x=>`<option value="${x}" ${Number(E.gst_rate)===x?"selected":""}>${x}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=x=>{x.preventDefault(),E.quantity=Number(document.getElementById("qiQty").value||1),E.rate=Number(document.getElementById("qiRate").value||0),E.discount_rate=Number(document.getElementById("qiDisc").value||0),E.gst_rate=Number(document.getElementById("qiGst").value||0),D(),d()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{r=!r,d()},r&&(document.getElementById("qAddFieldBtn").onclick=()=>F({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=k=>{k.preventDefault(),o.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),D(),d()}}}),t.querySelectorAll(".q-del-af").forEach(k=>{k.onclick=()=>{o.additional_fields.splice(Number(k.dataset.idx),1),d()}}),document.getElementById("qEditNotesBtn").onclick=()=>F({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${s(o.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=k=>{k.preventDefault(),o.notes=document.getElementById("qNoteText").value.trim(),D(),d()}}}),document.getElementById("qBankBtn").onclick=()=>F({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${s(m.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${s(m.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${s(m.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${s(m.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async k=>{k.preventDefault(),await A("/api/business",{method:"PUT",body:JSON.stringify({...m,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),o.show_bank_details=!0,await e.reloadBoot(),D(),C("Bank details saved"),d()}}}),document.getElementById("qTermsInp").oninput=k=>{o.terms_conditions=k.target.value},document.getElementById("qSignBtn").onclick=()=>F({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${o.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=k=>{o.include_signature=k.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const k=await Ie();if(!k)return;const w=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:k.dataBase64,folder:"signatures",filename:k.filename})});await A("/api/business",{method:"PUT",body:JSON.stringify({...m,signature_url:w.url})}),await e.reloadBoot(),C("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{D(),d()}}}),document.getElementById("qContactBtn").onclick=()=>F({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${s(o.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${s(o.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=k=>{k.preventDefault(),o.contact_person=document.getElementById("qCpName").value.trim(),o.contact_phone=document.getElementById("qCpPhone").value.trim(),D(),d()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(u)return;if(!o.customer_id)return C("Select a Buyer first");if(!o.items.length)return C("Add at least one item");u=!0;const k=document.getElementById("saveQuotationBtn");k&&(k.disabled=!0,k.textContent="Saving...");try{const w=[o.notes,o.contact_person?`Contact: ${o.contact_person}${o.contact_phone?` (${o.contact_phone})`:""}`:"",...o.additional_fields.map(h=>`${h.label}: ${h.value}`)].filter(Boolean).join(" | ");let E=o.number.trim();E&&o.prefix&&!E.startsWith(o.prefix)&&(E=`${o.prefix}${E}`);const x={customer_id:Number(o.customer_id),number:E||void 0,quotation_date:o.quotation_date,valid_until:o.valid_until||Be(o.quotation_date,15),place_of_supply:o.place_of_supply,status:o.status||"Pending",notes:w,terms_conditions:o.terms_conditions,items:o.items.map(h=>({product_id:Number(h.product_id),quantity:Number(h.quantity||1),unit:h.unit||"PCS",rate:Number(h.rate||0),discount_rate:Number(h.discount_rate||0),gst_rate:Number(h.gst_rate??18)}))};let P=i;i?(await A(`/api/quotations/${i}`,{method:"PUT",body:JSON.stringify(x)}),C("Quotation updated")):(P=(await A("/api/quotations",{method:"POST",body:JSON.stringify(x)})).id,C("Quotation saved — opening PDF Draft")),await e.reloadBoot(),await La(P,e,{onDone:()=>e.navigate("quotations")})}catch(w){C(w.message||"Could not save quotation")}finally{u=!1,k&&(k.disabled=!1,k.textContent=i?"Update Quotation":"Save Quotation")}}}d()}function ei(t,e,n){var u;const a=((u=t.boot)==null?void 0:u.business)||{};let i=localStorage.getItem("nb_quotation_template")||"Classic";const l=document.createElement("div");l.className="ref-overlay-page";function r(){const c=oe(e,a,"Quotation",i);l.innerHTML=`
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
      </div>`;const o=l.querySelector("#qsPreviewScaler");o&&(l._cleanupPreview&&l._cleanupPreview(),l._cleanupPreview=Ue(o,c,{showZoomToggle:!1,compact:!0})),l.querySelector("#qsBackBtn").onclick=()=>{l._cleanupPreview&&l._cleanupPreview(),l.remove(),n&&n()},l.querySelector("#qsHelpBtn").onclick=()=>{l.remove(),t.navigate("help-center")},l.querySelector("#qsGetItBtn").onclick=()=>Ee(t,()=>r()),l.querySelector("#qsCustomiseBtn").onclick=()=>Ee(t,()=>r()),l.querySelectorAll(".qs-tpl-card").forEach(b=>{b.onclick=()=>{i=b.dataset.tpl,localStorage.setItem("nb_quotation_template",i),C(`${i} Quotation template selected`),r()}})}document.body.appendChild(l),r()}function gn(t={}){let e=[];try{e=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{e=[]}return!e.length&&(t.bank_name||t.bank_details||t.upi_id)&&e.push({id:"default_biz",bank_name:t.bank_name||"Primary Business Account",account_holder:t.name||"",account_no:t.bank_account||"",ifsc:t.ifsc||"",upi_id:t.upi_id||"",branch:""}),e}function ti(t,e){const n=gn(e).filter(a=>a.id!=="default_biz");return n.unshift({id:`acc_${Date.now()}`,...t}),localStorage.setItem("nb_bank_accounts",JSON.stringify(n)),n}function ni(t,e){var i;const n=((i=t.boot)==null?void 0:i.business)||{},a=document.createElement("div");a.className="ref-overlay-page",a.innerHTML=`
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
    </div>`,document.body.appendChild(a),a.querySelector("#abBackBtn").onclick=()=>a.remove(),a.querySelector("#abSaveBtn").onclick=async()=>{const l=a.querySelector("#abBankName").value.trim();if(!l)return C("Bank name is required");const r={ifsc:a.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:l,account_holder:a.querySelector("#abHolder").value.trim(),account_no:a.querySelector("#abAccNo").value.trim(),upi_id:a.querySelector("#abUpi").value.trim(),branch:a.querySelector("#abBranch").value.trim()};ti(r,n);try{const u=`Bank: ${r.bank_name}${r.account_no?` | A/C: ${r.account_no}`:""}${r.ifsc?` | IFSC: ${r.ifsc}`:""}`;await A("/api/business",{method:"PUT",body:JSON.stringify({...n,bank_details:u,upi_id:r.upi_id||n.upi_id||""})}),await t.reloadBoot()}catch{}a.remove(),C("Bank account saved"),e&&e(r)}}async function Yt(t,e,n={}){var v;const a=n.partyType||"customer",i=a==="supplier",l=((v=e.boot)==null?void 0:v.business)||{};let r=[],u=[];try{const[y,m]=await Promise.all([A(`/api/payments?party_type=${a}`),A(i?"/api/purchases":"/api/invoices")]);r=y||[],u=m||[]}catch{}const o={prefix:"",number:String((r.length||0)+1),payment_date:J(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let b=!1;function p(y){return y?u.filter(m=>String(i?m.supplier_id:m.customer_id)===String(y)&&m.status!=="Cancelled").reduce((m,f)=>m+Math.max(0,Number(f.grand_total||0)-Number(f.paid_amount||0)),0):0}function d(){var _,B,z;const y=((_=e.boot)==null?void 0:_.business)||l,f=(i?((B=e.boot)==null?void 0:B.suppliers)||[]:((z=e.boot)==null?void 0:z.customers)||[]).find($=>String($.id)===String(o.customer_id)),g=p(o.customer_id),I=Math.max(0,Number(o.amount||0)),S=Math.max(0,I-g),k=g-I,w=gn(y),E=`${o.prefix||""}${o.number||"1"}`,x=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];t.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>${i?"Create Payment Made":"Create Receipt"}</h1>
        </div>
        ${f&&I>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${s(E)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${M(o.payment_date)}</span>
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
                Party Balance: <strong style="color:#15803d">↙ ${T(g)}</strong>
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
            ${x.map(([$,q])=>{const O=o.mode===$;return`
                <button type="button" class="rec-mode-pill" data-mode="${$}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${O?"#31398c":"#cbd5e1"};background:${O?"#eef2ff":"#fff"};color:#111827;font-weight:${O?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${q}</span><span>${$}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${w.map($=>{const q=`${$.bank_name}${$.account_no?` (${$.account_no.slice(-4)})`:""}`;return`<option value="${s(q)}" ${o.account===q?"selected":""}>${s(q)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${I>0?`
            ${S>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${T(S)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${T(I)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${o.notes?`📝 ${s(o.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${f||I>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${k<0?"#dc2626":"#15803d"}">${k<0?"↗":"↙"} ${T(Math.abs(k))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${i?"Save Payment Made":"Save Receipt"}
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>e.back(),document.getElementById("recPickBuyerBtn").onclick=()=>qe(e,$=>{o.customer_id=$.id,d()},{mode:i?"seller":"buyer"}),document.getElementById("recMetaBtn").onclick=()=>F({title:"Voucher Details",html:`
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
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=$=>{$.preventDefault(),o.prefix=document.getElementById("rmPrefix").value,o.number=document.getElementById("rmNum").value.trim()||o.number,o.payment_date=document.getElementById("rmDate").value||o.payment_date,D(),d()}}}),document.getElementById("recAmountInp").oninput=$=>{o.amount=$.target.value},document.getElementById("recAmountInp").onblur=()=>d(),t.querySelectorAll(".rec-mode-pill").forEach($=>{$.onclick=()=>{o.mode=$.dataset.mode,d()}}),document.getElementById("recAccountSel").onchange=$=>{if($.target.value==="__ADD_NEW__"){$.target.value=o.account,ni(e,q=>{o.account=`${q.bank_name}${q.account_no?` (${q.account_no.slice(-4)})`:""}`,d()});return}o.account=$.target.value},document.getElementById("recAddNotesBtn").onclick=()=>F({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${s(o.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=$=>{$.preventDefault(),o.notes=document.getElementById("recNoteInp").value.trim(),D(),d()}}});const P=async()=>{var q;if(b)return;if(!o.customer_id)return C(i?"Select a Seller first":"Select a Buyer first");const $=Number(((q=document.getElementById("recAmountInp"))==null?void 0:q.value)||o.amount||0);if(!($>0))return C("Enter Amount");b=!0;try{const O=u.find(G=>String(i?G.supplier_id:G.customer_id)===String(o.customer_id)&&Number(G.grand_total||0)-Number(G.paid_amount||0)>0),K={party_type:a,party_id:Number(o.customer_id),amount:$,payment_date:o.payment_date,mode:o.mode,reference:`${o.prefix||""}${o.number||"1"}`,notes:[o.notes,o.account?`Account: ${o.account}`:""].filter(Boolean).join(" | "),document_id:O?Number(O.id):void 0};await A("/api/payments",{method:"POST",body:JSON.stringify(K)}),await e.reloadBoot(),C(i?"Payment Made saved":"Payment Receipt saved"),e.navigate(i?"payments-made":"payment-receipts")}catch(O){C(O.message||"Could not save receipt")}finally{b=!1}},h=document.getElementById("recTopSaveBtn");h&&(h.onclick=P);const N=document.getElementById("recSaveBtn");N&&(N.onclick=P)}d()}const ai=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];function ii(t){var a;(a=document.getElementById("purCreatePickerBd"))==null||a.remove();const e=Math.max(0,Number(localStorage.getItem("nb_ai_scans_left")??10)),n=document.createElement("div");n.id="purCreatePickerBd",n.className="sheet-backdrop center",n.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px",n.innerHTML=`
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
    </div>`,document.body.appendChild(n),n.onclick=i=>{i.target===n&&n.remove()},n.querySelector("#purPickNewBtn").onclick=()=>{n.remove(),t.navigate("invoice-create",{invoiceType:"PurchaseInvoice"})},n.querySelector("#purPickScanBtn").onclick=async()=>{const i=await Ie();if(i)try{const l=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:i.dataBase64,folder:"purchases",filename:i.filename})});localStorage.setItem("nb_ai_scans_left",String(Math.max(0,e-1))),n.remove(),C("Purchase bill attached — review & save"),t.navigate("invoice-create",{invoiceType:"PurchaseInvoice",attachmentUrl:l.url})}catch(l){C(l.message)}}}function oi(t,e){let n="sort",a={...t};const i=document.createElement("div");i.className="ref-overlay-page";function l(){const r=[["sort","Sort by"],["date","Date"],["pay","Payment Status"],["doc","Document Status"]];let u="";n==="sort"?u=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([c,o])=>`
        <button type="button" class="sf-opt-btn ${a.sortBy===c?"active":""}" data-sfval="${c}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${a.sortBy===c?"#f5c518":"transparent"};background:${a.sortBy===c?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${a.sortBy===c?"600":"400"};color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${a.sortBy===c?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${a.sortBy===c?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${o}</span>
        </button>`).join(""):n==="date"?u=ai.map(c=>`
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
      </div>`,i.querySelector("#sfCloseBtn").onclick=()=>i.remove(),i.querySelectorAll(".sf-cat-btn").forEach(c=>{c.onclick=()=>{n=c.dataset.cat,l()}}),i.querySelectorAll(".sf-opt-btn").forEach(c=>{c.onclick=()=>{const o=c.dataset.sfval;n==="sort"?a.sortBy=o:n==="date"?a.dateRange=o:n==="pay"?a.st=o:a.docTab=o,l()}}),i.querySelector("#sfClearBtn").onclick=()=>{a={sortBy:"latest",dateRange:"all",st:"All",docTab:"Created"},i.remove(),e(a)},i.querySelector("#sfApplyBtn").onclick=()=>{i.remove(),e(a)}}document.body.appendChild(i),l()}async function si(t,e){let n="",a="All",i="all",l="latest",r="Created";async function u(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${Z(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>e.back();const o=await A("/api/purchases");c(o)}function c(o){let b=o.filter(y=>!(a!=="All"&&String(y.status)!==a||!$e(y.purchase_date,i)||n&&!String((y.number||"")+(y.supplier_name||"")+(y.supplier_invoice_number||"")).toLowerCase().includes(n.toLowerCase())));b=[...b].sort((y,m)=>l==="oldest"?Number(y.id)-Number(m.id):l==="high"?Number(m.grand_total||0)-Number(y.grand_total||0):l==="low"?Number(y.grand_total||0)-Number(m.grand_total||0):Number(m.id)-Number(y.id));const p=!o.length&&!n&&a==="All"&&i==="all";t.innerHTML=`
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
        `:b.length?b.map(y=>`
          <div class="ref-inv-card pur-row-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${s(y.supplier_name||"Seller")}</div>
                <div class="text-xs muted" style="margin-top:3px">${s(y.number)}${y.supplier_invoice_number?` · Ref ${s(y.supplier_invoice_number)}`:""} · ${M(y.purchase_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${T(y.grand_total)}</div>
                <span class="${ye(y.status)}" style="margin-top:4px;display:inline-block">${s(y.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${T(y.paid_amount||0)}</span>
              <span>Due: ${T(Math.max(0,Number(y.grand_total)-Number(y.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>e.back(),document.getElementById("purSearchInp").oninput=y=>{n=y.target.value,c(o)},document.getElementById("purFilterBtn").onclick=()=>{oi({sortBy:l,dateRange:i,st:a,docTab:r},y=>{l=y.sortBy,i=y.dateRange,a=y.st,r=y.docTab,c(o)})};const d=()=>ii(e);document.getElementById("purAddBtn").onclick=d;const v=document.getElementById("purEmptyCreateBtn");v&&(v.onclick=d),document.querySelectorAll(".pur-row-card").forEach(y=>{y.onclick=()=>{const m=b.find(f=>String(f.id)===y.dataset.id);m&&li(m,u,e)}})}u()}function li(t,e,n){const a=Math.max(0,Number(t.grand_total)-Number(t.paid_amount||0));F({title:`Purchase ${t.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${s(t.supplier_name)}</div>
        <div class="text-xs muted">Date: ${M(t.purchase_date)} · Vendor Ref: ${s(t.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${T(t.grand_total)}</strong> · Due: <strong style="color:#dc2626">${T(a)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${a<=0?"disabled":""}>${a<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{D(),we("supplier",{party_id:t.supplier_id,document_id:t.id,amount:a||t.grand_total},e,n)},document.getElementById("purDetPrint").onclick=()=>{var l;const i={number:t.number,invoice_date:t.purchase_date,customer_name:t.supplier_name,taxable_total:t.taxable_total||t.grand_total,cgst_total:t.cgst_total||0,sgst_total:t.sgst_total||0,igst_total:t.igst_total||0,grand_total:t.grand_total,notes:t.notes,items:[{product_name:`Purchase Bill (${t.supplier_invoice_number||t.number})`,quantity:1,unit:"NOS",rate:t.taxable_total||t.grand_total,total:t.grand_total}]};pe(oe(i,(l=n.boot)==null?void 0:l.business,"Purchase Invoice"),t.number)},document.getElementById("purDetDel").onclick=async()=>{await Se({title:"Delete Purchase",message:`Archive ${t.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/purchases/${t.id}`,{method:"DELETE"}),D(),C("Purchase moved to Restore Deleted Docs"),await n.reloadBoot(),e())}}})}async function ri(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${Z(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>e.back();const a=await A("/api/purchase-orders");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(i.supplier_name)}</div><div class="text-xs muted">${s(i.number)} · ${M(i.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${T(i.grand_total)}</div><span class="${ye(i.status)}">${s(i.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${i.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${i.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${i.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>e.back(),document.getElementById("poAddBtn").onclick=()=>di(n,e),t.querySelectorAll(".po-conv").forEach(i=>{i.onclick=async()=>{await A(`/api/purchase-orders/${i.dataset.id}/convert`,{method:"POST",body:"{}"}),C("Converted to Purchase & stock increased"),await e.reloadBoot(),n()}}),t.querySelectorAll(".po-del").forEach(i=>{i.onclick=async()=>{await A(`/api/purchase-orders/${i.dataset.id}`,{method:"DELETE"}),C("Moved to trash"),n()}})}n()}function di(t,e){var r,u,c;const n=((r=e.boot)==null?void 0:r.suppliers)||[],a=((u=e.boot)==null?void 0:u.products)||[],i={supplier_id:((c=n[0])==null?void 0:c.id)||"",order_date:J(),items:a[0]?[{product_id:a[0].id,product_name:a[0].name,quantity:1,rate:Number(a[0].purchase_price||100),gst_rate:Number(a[0].gst_rate??18)}]:[]};function l(){F({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${n.map(o=>`<option value="${o.id}" ${String(o.id)===String(i.supplier_id)?"selected":""}>${s(o.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${i.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${i.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${i.items.map((o,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${s(o.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${b}" type="number" step="0.01" min="1" value="${o.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${o.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=o=>{i.supplier_id=o.target.value},document.getElementById("poDateInp").onchange=o=>{i.order_date=o.target.value},document.getElementById("poAddItemBtn").onclick=()=>nt({title:"Add PO Product",items:a,labelFn:o=>o.name,subFn:o=>`Buy: ${T(o.purchase_price||0)}`,onSelect:o=>{i.items.push({product_id:o.id,product_name:o.name,quantity:1,rate:Number(o.purchase_price||0),gst_rate:Number(o.gst_rate??18)}),l()}}),document.querySelectorAll(".po-rem").forEach(o=>{o.onclick=()=>{i.items.length>1&&(i.items.splice(Number(o.dataset.idx),1),l())}}),document.querySelectorAll(".po-qty").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].quantity=Number(o.value||1)}}),document.querySelectorAll(".po-rate").forEach(o=>{o.oninput=()=>{i.items[Number(o.dataset.idx)].rate=Number(o.value||0)}}),document.getElementById("poForm").onsubmit=async o=>{o.preventDefault(),await A("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(i.supplier_id),order_date:i.order_date,items:i.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),D(),C("Purchase Order saved"),t()}}})}l()}async function ci(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${Z(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>e.back();const a=await A("/api/vendor-refund-vouchers");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${a.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${a.length?a.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(i.supplier_name||"-")}</div><div class="text-xs muted">${s(i.voucher_number)} · ${M(i.refund_date)} · ${s(i.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${T(i.amount)}</div><span class="${ye(i.status)}">${s(i.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${s(i.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${i.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>e.back(),t.querySelectorAll(".vr-del-btn").forEach(i=>{i.onclick=async()=>{await A(`/api/vendor-refund-vouchers/${i.dataset.id}`,{method:"DELETE"}),C("Deleted"),n()}}),document.getElementById("vrAddBtn").onclick=()=>{var l;const i=((l=e.boot)==null?void 0:l.suppliers)||[];F({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${i.map(r=>`<option value="${r.id}">${s(r.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${J()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async r=>{r.preventDefault();const u=Object.fromEntries(new FormData(r.target).entries()),c=i.find(o=>String(o.id)===String(u.supplier_id));await A("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...u,supplier_name:(c==null?void 0:c.name)||""})}),D(),C("Vendor refund saved"),n()}}})}}n()}async function pi(t,e){let n="",a="all",i={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},l=[];async function r(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${Z(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const[b,p]=await Promise.all([A("/api/expenses").catch(()=>[]),A("/api/expense-categories").catch(()=>[])]);l=(p||[]).map(d=>d.name),l.length||(l=["Office","Rent","Travel","Utilities","Salary","Freight","Marketing","Software","General"]),o(Array.isArray(b)?b:[])}function u(b){let p={...i};const d=document.createElement("div");d.className="ref-overlay-page";function v(m,f,g,I){const S=I===f;return`<button type="button" class="ef-pill" data-grp="${m}" data-val="${s(f)}" style="padding:8px 16px;border-radius:999px;font-size:14px;font-weight:${S?"600":"500"};background:${S?"#31398c":"#e2e8f0"};color:${S?"#fff":"#111827"}">${s(g)}</button>`}function y(){d.innerHTML=`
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
        </div>`,d.querySelectorAll(".ef-pill").forEach(m=>{m.onclick=()=>{const f=m.dataset.grp,g=m.dataset.val;f==="sortBy"?p.sortBy=g:p[f]=p[f]===g?"":g,y()}}),d.querySelector("#efCatSel").onchange=m=>{p.category=m.target.value},d.querySelector("#efFrom").onchange=m=>{p.from=m.target.value},d.querySelector("#efTo").onchange=m=>{p.to=m.target.value},d.querySelector("#efMin").oninput=m=>{p.minAmt=m.target.value},d.querySelector("#efMax").oninput=m=>{p.maxAmt=m.target.value},d.querySelector("#efClearBtn").onclick=()=>{i={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},d.remove(),o(b)},d.querySelector("#efApplyBtn").onclick=()=>{i=p,d.remove(),o(b)}}document.body.appendChild(d),y()}function c(b){const p=/\[GST\]/i.test(b.notes||"")||Number(b.gst_amount||0)>0;return`
      <div class="ref-inv-card exp-row-card" data-id="${b.id}">
        <div class="flex-between" style="align-items:flex-start">
          <div>
            <div class="fw-700" style="font-size:15px;color:#111827">${s(b.name||b.category||"Expense")}</div>
            <div class="text-xs muted" style="margin-top:3px">${s(b.category||"General")} · ${M(b.expense_date)}${b.vendor?` · ${s(b.vendor)}`:""}</div>
          </div>
          <div style="text-align:right">
            <div class="fw-700" style="font-size:15px;color:#ea580c">${T(b.amount)}</div>
            <span class="${ye(b.status||"Paid")}" style="margin-top:4px;display:inline-block">${s(b.status||"Paid")}</span>
          </div>
        </div>
        <div class="flex-between text-xs muted" style="margin-top:6px">
          <span>${p?"GST Expense":"Non-GST"} · ${s(b.payment_mode||"Cash")}</span>
          <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${b.id}">Delete</button>
        </div>
      </div>`}function o(b){let p=b.filter(f=>{const g=/\[GST\]/i.test(f.notes||"")||Number(f.gst_amount||0)>0;return!(i.category!=="All"&&f.category!==i.category||i.payStatus&&String(f.status||"Paid")!==i.payStatus||i.expType==="gst"&&!g||i.expType==="non_gst"&&g||i.from&&String(f.expense_date||"").slice(0,10)<i.from||i.to&&String(f.expense_date||"").slice(0,10)>i.to||i.minAmt!==""&&Number(f.amount||0)<Number(i.minAmt)||i.maxAmt!==""&&Number(f.amount||0)>Number(i.maxAmt)||n&&!((f.name||"")+" "+(f.category||"")+" "+(f.vendor||"")).toLowerCase().includes(n.toLowerCase()))});p=[...p].sort((f,g)=>i.sortBy==="oldest"?Number(f.id)-Number(g.id):i.sortBy==="high"?Number(g.amount||0)-Number(f.amount||0):i.sortBy==="low"?Number(f.amount||0)-Number(g.amount||0):Number(g.id)-Number(f.id));const d=!b.length&&!n&&i.category==="All"&&!i.payStatus&&!i.expType;let v="";if(d)v=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:86px 20px 24px;text-align:center">
          <div style="width:112px;height:112px;border-radius:50%;background:#1e6fb8;display:flex;align-items:center;justify-content:center;font-size:48px;color:#fff;box-shadow:0 8px 20px rgba(30,111,184,0.22)">👛</div>
          <div style="font-size:21px;font-weight:500;color:#475569;margin-top:18px">No expenses yet</div>
          <div style="font-size:13.5px;color:#64748b;margin-top:8px;max-width:270px;line-height:1.45">Record what your business spends and it will show up here.</div>
          <button type="button" class="btn btn-primary" id="expEmptyCreateBtn" style="margin-top:22px;padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
            <span>📝</span><span>Create Expense</span>
          </button>
        </div>`;else if(!p.length)v='<div class="section-card muted" style="text-align:center">No expenses match filter.</div>';else if(a==="category"||a==="vendor"){const f={};p.forEach(g=>{const I=a==="category"?g.category||"General":g.vendor||"Direct / No Seller";f[I]||(f[I]=[]),f[I].push(g)}),v=Object.entries(f).map(([g,I])=>`
        <div style="margin-top:10px">
          <div style="background:#eef2ff;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#31398c;display:flex;justify-content:space-between;margin-bottom:6px">
            <span>${s(g)}</span><span>${T(I.reduce((S,k)=>S+Number(k.amount||0),0))}</span>
          </div>
          ${I.map(c).join("")}
        </div>`).join("")}else v=p.map(c).join("");t.innerHTML=`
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
          ${[["all","All Expenses"],["category","Category Wise"],["vendor","Vendor Wise"]].map(([f,g])=>`
            <button type="button" class="ref-chip ${a===f?"active":""}" data-etab="${f}">${g}</button>
          `).join("")}
        </div>

        ${v}
      </div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const y=()=>Zt(null,l,b.length+1,r,e);document.getElementById("expAddBtn").onclick=y;const m=document.getElementById("expEmptyCreateBtn");m&&(m.onclick=y),document.getElementById("expSearchInp").oninput=f=>{n=f.target.value,o(b)},document.getElementById("expFilterBtn").onclick=()=>u(b),t.querySelectorAll("[data-etab]").forEach(f=>{f.onclick=()=>{a=f.dataset.etab,o(b)}}),t.querySelectorAll(".exp-row-card").forEach(f=>{f.onclick=g=>{if(g.target.closest(".exp-del-btn"))return;const I=p.find(S=>String(S.id)===f.dataset.id);I&&Zt(I,l,b.length+1,r,e)}}),t.querySelectorAll(".exp-del-btn").forEach(f=>{f.onclick=async()=>{await A(`/api/expenses/${f.dataset.id}`,{method:"DELETE"}),C("Moved to Restore Deleted Docs"),r()}})}r()}function Zt(t,e,n,a,i){var d;let l=t&&/\[GST\]/i.test(t.notes||"")?"gst":"non_gst",r=!0;const u=(()=>{try{return JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{return[]}})(),c={voucher_no:t?`EXP${t.id}`:`EXP${n||1}`,expense_date:(t==null?void 0:t.expense_date)||J(),invoice_date:(t==null?void 0:t.expense_date)||J(),invoice_no:"",category:(t==null?void 0:t.category)||"",vendor:(t==null?void 0:t.vendor)||"",amount:t?String(t.amount||""):"",mark_paid:((t==null?void 0:t.status)||"Paid")==="Paid",payment_mode:(t==null?void 0:t.payment_mode)||"Cash",account:((d=u[0])==null?void 0:d.name)||"",payment_date:J(),items:[],add_charges:0,tds_tcs:0,discount:0,notes:((t==null?void 0:t.notes)||"").replace(/^\[GST\]\s*/i,""),attachment_url:""},o=document.createElement("div");o.className="ref-overlay-page";function b(){const v=c.items.reduce((y,m)=>y+Number(m.quantity||1)*Number(m.rate||0)*(1-Number(m.discount_rate||0)/100)*(1+Number(m.gst_rate||0)/100),0);return Math.max(0,v+Number(c.add_charges||0)-Number(c.tds_tcs||0)-Number(c.discount||0))}function p(){const v=[...new Set([...e||[],c.category].filter(Boolean))],y=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]],m=l==="gst"&&c.items.length?b():Number(c.amount||0);o.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ceBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${t?"Edit Expense":"Create Expense"}</h2>
        </div>
      </div>

      <div style="flex:1;overflow:auto;padding-top:56px;padding-bottom:84px;background:#f1f3f6">
        <div style="background:#f5c518;padding:6px 16px 12px;display:flex;align-items:center;gap:24px">
          ${[["non_gst","Non GST Expense"],["gst","GST Expense"]].map(([B,z])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;font-weight:500;color:#111827;cursor:pointer">
              <input type="radio" name="ceType" value="${B}" ${l===B?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${z}</span>
            </label>`).join("")}
        </div>

        <div class="ref-block">
          <button type="button" class="flex-between" id="ceMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:15px;font-weight:700;color:#31398c">${s(c.voucher_no)}</div>
              <div class="text-xs muted" style="margin-top:4px">📅 ${M(c.expense_date)}</div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>

          <div style="font-size:14px;font-weight:500;color:#475569;margin-top:6px">Category</div>
          <select class="select" id="ceCatSel" style="height:46px;border-radius:8px">
            <option value="">Select Category</option>
            ${v.map(B=>`<option value="${s(B)}" ${c.category===B?"selected":""}>${s(B)}</option>`).join("")}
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
            ${c.items.map(B=>`
              <div class="flex-between" style="padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;font-size:13px">
                <span><strong>${s(B.name)}</strong> (${B.quantity} ${s(B.unit)})</span>
                <strong>${T(Number(B.quantity||1)*Number(B.rate||0)*(1+Number(B.gst_rate||0)/100))}</strong>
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
              ${y.map(([B,z])=>{const $=c.payment_mode===B;return`<button type="button" class="ce-mode-pill" data-mode="${B}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${$?"#31398c":"#cbd5e1"};background:${$?"#eef2ff":"#fff"};font-weight:${$?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0"><span>${z}</span><span>${B}</span></button>`}).join("")}
            </div>
            <select class="select" id="ceAccSel" style="height:48px;border-radius:8px">
              <option value="">Account</option>
              ${u.map(B=>`<option value="${s(B.name)}" ${c.account===B.name?"selected":""}>${s(B.name)}</option>`).join("")}
            </select>
            ${l==="gst"?`<div class="field" style="margin:0"><label>Payment Date</label><input class="input" type="date" id="cePayDate" value="${s(c.payment_date)}"></div>`:""}
          `:""}
        </div>

        ${l==="gst"?`
          <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
            <button type="button" class="btn-soft-yellow" id="ceAddChgBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.add_charges?`Charges: ${T(c.add_charges)}`:"+ Add Additional Charges"}</button>
            <button type="button" class="btn-soft-yellow" id="ceTdsBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.tds_tcs?`TDS/TCS: ${T(c.tds_tcs)}`:"+ Add TDS / TCS"}</button>
            <button type="button" class="btn-soft-yellow" id="ceDiscBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${c.discount?`Discount: ${T(c.discount)}`:"+ Add Expense Level Discount"}</button>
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
          ${t?"Update Expense":`Save Expense${m>0?` (${T(m)})`:""}`}
        </button>
      </div>`,o.querySelector("#ceBackBtn").onclick=()=>o.remove(),o.querySelectorAll('input[name="ceType"]').forEach(B=>{B.onchange=()=>{B.checked&&(l=B.value,p())}}),o.querySelector("#ceCatSel").onchange=B=>{c.category=B.target.value},o.querySelector("#ceMetaBtn").onclick=()=>F({title:"Expense Voucher & Date",html:`<form id="ceMForm"><div class="row-2"><div class="field"><label>Voucher No</label><input class="input" name="v" value="${s(c.voucher_no)}"></div><div class="field"><label>Date</label><input class="input" type="date" name="d" value="${s(c.expense_date)}"></div></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("ceMForm").onsubmit=B=>{B.preventDefault(),c.voucher_no=B.target.v.value.trim()||c.voucher_no,c.expense_date=B.target.d.value||c.expense_date,D(),p()}}}),o.querySelector("#ceSellerBtn").onclick=()=>qe(i,B=>{c.vendor=B.name,p()},{mode:"seller"});const f=o.querySelector("#ceAddItemBtn");f&&(f.onclick=()=>je(i,c.items,B=>{c.items=B,p()}));const g=o.querySelector("#ceAmtInp");g&&(g.oninput=B=>{c.amount=B.target.value}),o.querySelector("#cePaidChk").onchange=B=>{c.mark_paid=B.target.checked,p()},o.querySelectorAll(".ce-mode-pill").forEach(B=>{B.onclick=()=>{c.payment_mode=B.dataset.mode,p()}});const I=o.querySelector("#ceAccSel");I&&(I.onchange=B=>{c.account=B.target.value});const S=o.querySelector("#ceInvDate");S&&(S.onchange=B=>{c.invoice_date=B.target.value});const k=o.querySelector("#ceInvNo");k&&(k.oninput=B=>{c.invoice_no=B.target.value});const w=o.querySelector("#cePayDate");w&&(w.onchange=B=>{c.payment_date=B.target.value});const E=(B,z)=>{const $=window.prompt(B,String(c[z]||0));$!==null&&(c[z]=Number($||0),p())},x=o.querySelector("#ceAddChgBtn");x&&(x.onclick=()=>E("Additional Charges (₹)","add_charges"));const P=o.querySelector("#ceTdsBtn");P&&(P.onclick=()=>E("TDS / TCS Amount (₹)","tds_tcs"));const h=o.querySelector("#ceDiscBtn");h&&(h.onclick=()=>E("Expense Level Discount (₹)","discount")),o.querySelector("#ceOptToggle").onclick=()=>{r=!r,p()};const N=o.querySelector("#ceNotesBtn");N&&(N.onclick=()=>{const B=window.prompt("Notes / Remarks",c.notes);B!==null&&(c.notes=B,p())});const _=o.querySelector("#ceAttachBtn");_&&(_.onclick=async()=>{const B=await Ie();if(!B)return;const z=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:B.dataBase64,folder:"expenses",filename:B.filename})});c.attachment_url=z.url,C("Expense document attached"),p()}),o.querySelector("#ceSaveBtn").onclick=async()=>{var q;const B=l==="gst"&&c.items.length?b():Number(((q=o.querySelector("#ceAmtInp"))==null?void 0:q.value)||c.amount||0);if(!(B>0))return C("Enter Expense Amount");const z=c.category||"General",$={name:(t==null?void 0:t.name)||`${z}${c.vendor?` - ${c.vendor}`:""}`,category:z,amount:Number(B.toFixed(2)),expense_date:c.expense_date,payment_mode:c.payment_mode,vendor:c.vendor,status:c.mark_paid?"Paid":"Unpaid",notes:`${l==="gst"?"[GST] ":""}${c.notes||""}`.trim()};t?await A(`/api/expenses/${t.id}`,{method:"PUT",body:JSON.stringify($)}):await A("/api/expenses",{method:"POST",body:JSON.stringify($)}),o.remove(),C(t?"Expense updated":"Expense saved"),a()}}document.body.appendChild(o),p()}const Kt={stock_tax:"exclusive",stock_calc:"purchase",price_mode:"last",track_from:"invoice",wholesale_price:!0,scan_barcode:!1,secondary_units:!1,item_description:!0,mrp:!0,cess:!0,show_category:!0,module_type:"latest"};function hn(){try{return{...Kt,...JSON.parse(localStorage.getItem("nb_inventory_settings")||"{}")}}catch{return{...Kt}}}function ui(t){let e=hn();const n=document.createElement("div");n.className="ref-overlay-page";function a(r,u,c,o=""){const b=e[r]===u;return`
      <label style="display:flex;align-items:flex-start;gap:12px;padding:8px 0;cursor:pointer">
        <input type="radio" name="is_${r}" value="${u}" ${b?"checked":""} style="width:18px;height:18px;margin-top:2px;accent-color:#111827;flex-shrink:0">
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
    </div>`,document.body.appendChild(n),n.querySelector("#invSetBackBtn").onclick=()=>n.remove();const l=()=>{["stock_tax","stock_calc","price_mode","track_from","module_type"].forEach(r=>{const u=n.querySelector(`input[name="is_${r}"]:checked`);u&&(e[r]=u.value)}),n.querySelectorAll(".inv-set-chk").forEach(r=>{e[r.dataset.key]=r.checked}),localStorage.setItem("nb_inventory_settings",JSON.stringify(e)),C("Inventory Settings saved"),n.remove(),t&&t()};n.querySelector("#invSetTopSaveBtn").onclick=l,n.querySelector("#invSetFootSaveBtn").onclick=l}function Xt(t,e,n){let a="basic",i=e!=null&&e.hsn_sac&&String(e.hsn_sac).startsWith("99")?"Service":"Product";const l={name:(e==null?void 0:e.name)||"",description:(e==null?void 0:e.description)||"",hsn_sac:(e==null?void 0:e.hsn_sac)||"",sale_price:(e==null?void 0:e.sale_price)??"",primary_unit:(e==null?void 0:e.primary_unit)||"PCS",discount_rate:(e==null?void 0:e.discount_rate)??0,discount_type:"Percent",tax_inclusive:!1,gst_rate:(e==null?void 0:e.gst_rate)??18,cess_rate:(e==null?void 0:e.cess_rate)??0,purchase_price:(e==null?void 0:e.purchase_price)??0,purchase_tax_mode:"Exclusive GST",wholesale_price:(e==null?void 0:e.wholesale_price)??0,min_wholesale_qty:(e==null?void 0:e.min_wholesale_qty)??0,maintain_stock:Number((e==null?void 0:e.current_stock)||0)>0,opening_stock:(e==null?void 0:e.current_stock)??0,category:(e==null?void 0:e.category)||"",secondary_unit:!1,image_url:(e==null?void 0:e.image_url)||""},r=document.createElement("div");r.className="ref-overlay-page";function u(){const o=Number(l.sale_price||0),b=Number(l.discount_rate||0),p=l.discount_type==="Percent"?o*b/100:b,d=Math.max(0,o-p),v=Number(l.gst_rate||0),y=Number(l.cess_rate||0),m=l.tax_inclusive&&v>0?d/(1+v/100):d,f=m*(1+(v+y)/100);return{sp:o,taxable:m,total:f}}function c(){const o=u();if(r.innerHTML=`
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
                ${rt.map(p=>`<option ${p===l.primary_unit?"selected":""}>${p}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total</span><span>${T(o.sp)}</span>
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
            <span>Taxable amount</span><span>${T(o.taxable)}</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
            <span style="font-size:14px;color:${l.tax_inclusive?"#31398c":"#64748b"};font-weight:${l.tax_inclusive?"700":"400"}">Tax Inclusive</span>
            <label class="switch"><input type="checkbox" id="ipTaxInc" ${l.tax_inclusive?"":"checked"}><span class="slider"></span></label>
            <span style="font-size:14px;color:${l.tax_inclusive?"#64748b":"#31398c"};font-weight:${l.tax_inclusive?"400":"700"}">Tax Exclusive</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;padding:12px 16px;align-items:center">
            <div style="font-size:14.5px;font-weight:600;color:#111827">GST (%)</div>
            <select id="ipGst" style="width:100%;border:0;outline:none;font-size:14.5px;background:transparent">
              ${Me.map(p=>`<option value="${p}" ${Number(l.gst_rate)===p?"selected":""}>${p===0?"Not Applicable / 0%":`${p}%`}</option>`).join("")}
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
            <span>Total Amount</span><span>${T(o.total)}</span>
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
      </div>`,r.querySelector("#ipBackBtn").onclick=()=>r.remove(),r.querySelectorAll('input[name="ipKind"]').forEach(p=>{p.onchange=()=>{p.checked&&(i=p.value,c())}}),r.querySelectorAll(".ip-tab-btn").forEach(p=>{p.onclick=()=>{a=p.dataset.tab,c()}}),a==="basic")r.querySelector("#ipName").oninput=p=>{l.name=p.target.value},r.querySelector("#ipDesc").oninput=p=>{l.description=p.target.value},r.querySelector("#ipHsn").oninput=p=>{l.hsn_sac=p.target.value},r.querySelector("#ipSale").oninput=p=>{l.sale_price=p.target.value},r.querySelector("#ipSale").onblur=()=>c(),r.querySelector("#ipUnit").onchange=p=>{l.primary_unit=p.target.value},r.querySelector("#ipDisc").oninput=p=>{l.discount_rate=p.target.value},r.querySelector("#ipDisc").onblur=()=>c(),r.querySelector("#ipDiscType").onchange=p=>{l.discount_type=p.target.value,c()},r.querySelector("#ipTaxInc").onchange=p=>{l.tax_inclusive=!p.target.checked,c()},r.querySelector("#ipGst").onchange=p=>{l.gst_rate=p.target.value,c()},r.querySelector("#ipCess").oninput=p=>{l.cess_rate=p.target.value},r.querySelector("#ipCess").onblur=()=>c();else{r.querySelector("#ipPurch").oninput=d=>{l.purchase_price=d.target.value},r.querySelector("#ipPurchMode").onchange=d=>{l.purchase_tax_mode=d.target.value},r.querySelector("#ipWhole").oninput=d=>{l.wholesale_price=d.target.value},r.querySelector("#ipMinWhole").oninput=d=>{l.min_wholesale_qty=d.target.value},r.querySelector("#ipMaintStk").onchange=d=>{l.maintain_stock=d.target.checked,c()};const p=r.querySelector("#ipOpenStk");p&&(p.oninput=d=>{l.opening_stock=d.target.value}),r.querySelector("#ipCat").oninput=d=>{l.category=d.target.value},r.querySelector("#ipSecUnit").onchange=d=>{l.secondary_unit=d.target.checked},r.querySelector("#ipPhotoBtn").onclick=async()=>{const d=await Ie();if(!d)return;const v=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:d.dataBase64,folder:"products",filename:d.filename})});l.image_url=v.url,C("Product photo uploaded"),c()}}const b=async()=>{if(!String(l.name||"").trim())return C("Enter Item Name");const p={name:l.name.trim(),description:l.description,hsn_sac:l.hsn_sac,sale_price:Number(l.sale_price||0),purchase_price:Number(l.purchase_price||0),primary_unit:l.primary_unit||"PCS",gst_rate:Number(l.gst_rate||0),opening_stock:l.maintain_stock?Number(l.opening_stock||0):0,category:l.category||""};e?(await A(`/api/products/${e.id}`,{method:"PUT",body:JSON.stringify(p)}),C("Product updated")):(await A("/api/products",{method:"POST",body:JSON.stringify(p)}),C("Product added")),await t.reloadBoot(),r.remove(),n&&n()};r.querySelector("#ipTopSaveBtn").onclick=b,r.querySelector("#ipFootSaveBtn").onclick=b}document.body.appendChild(r),c()}async function mi(t,e){let n="",a="all",i="az",l="all";async function r(){t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body">${Z(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>e.back();const p=await A("/api/products").catch(()=>{var d;return((d=e.boot)==null?void 0:d.products)||[]});b(Array.isArray(p)?p:[])}function u(p){let d=i,v=l;F({title:"",html:`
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
              <input type="radio" name="isfStock" value="${y}" ${v===y?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${m}</span>
            </label>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" id="isfApplyBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>`,onOpen:()=>{document.querySelectorAll('input[name="isfSort"]').forEach(y=>{y.onchange=()=>{y.checked&&(d=y.value)}}),document.querySelectorAll('input[name="isfStock"]').forEach(y=>{y.onchange=()=>{y.checked&&(v=y.value)}}),document.getElementById("isfClearBtn").onclick=()=>{i="az",l="all",D(),b(p)},document.getElementById("isfApplyBtn").onclick=()=>{i=d,l=v,D(),b(p)}}})}function c(p,d){const v=Math.max(0,Number(p.current_stock||0)),y=d.stock_calc==="sale"?Number(p.sale_price||0):Number(p.purchase_price||0),m=d.stock_tax==="inclusive"?1+Number(p.gst_rate||0)/100:1;return v*y*m}function o(p,d){const v=Number(p.current_stock||0),y=c(p,d);return`
      <div style="padding:14px 4px;border-bottom:1px solid #e2e8f0">
        <div class="flex-between" style="margin-bottom:10px">
          <div style="font-size:16px;font-weight:500;color:#1e293b">${s(p.name)}</div>
          <button type="button" class="invt-more-btn" data-id="${p.id}" style="background:#f1f5f9;border-radius:8px;padding:4px 10px;font-size:16px;color:#334155">•••</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px">
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Qty</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${v.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Value</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${y===0?"0":y.toFixed(1)}</div>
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
      </div>`}function b(p){const d=hn();let v=p.filter(m=>{const f=Number(m.current_stock||0);return!(l==="in"&&f<=0||l==="out"&&f>0||n&&!String((m.name||"")+(m.sku||"")+(m.hsn_sac||"")+(m.category||"")).toLowerCase().includes(n.toLowerCase()))});v=[...v].sort((m,f)=>i==="za"?String(f.name||"").localeCompare(String(m.name||"")):i==="qty_asc"?Number(m.current_stock||0)-Number(f.current_stock||0):i==="qty_desc"?Number(f.current_stock||0)-Number(m.current_stock||0):String(m.name||"").localeCompare(String(f.name||"")));let y="";if(!v.length)y='<div class="section-card muted" style="text-align:center;margin-top:16px">No products found. Tap <strong>+</strong> to add an item.</div>';else if(a==="category"){const m={};v.forEach(f=>{const g=(f.category||"").trim()||"Uncategorized";m[g]||(m[g]=[]),m[g].push(f)}),y=Object.entries(m).map(([f,g])=>`
        <div style="margin-top:12px">
          <div style="background:#f1f5f9;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;display:flex;justify-content:space-between">
            <span>${s(f)}</span><span>${g.length}</span>
          </div>
          ${g.map(I=>o(I,d)).join("")}
        </div>`).join("")}else y=v.map(m=>o(m,d)).join("");t.innerHTML=`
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

        ${y}
      </div>
      <button type="button" id="invtFabBtn" style="position:fixed;right:20px;bottom:76px;width:54px;height:54px;border-radius:50%;background:#f5d04c;color:#111827;font-size:28px;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;z-index:20" aria-label="Add Product">+</button>`,document.getElementById("invtBackBtn").onclick=()=>e.back(),document.getElementById("invtGearBtn").onclick=()=>ui(()=>b(p)),document.getElementById("invtFilterBtn").onclick=()=>u(p),document.getElementById("invtSearch").oninput=m=>{n=m.target.value,b(p)},t.querySelectorAll(".invt-seg-btn").forEach(m=>{m.onclick=()=>{a=m.dataset.vtab,b(p)}}),document.getElementById("invtFabBtn").onclick=()=>Xt(e,null,r),t.querySelectorAll(".invt-more-btn").forEach(m=>{m.onclick=()=>{const f=p.find(g=>String(g.id)===m.dataset.id);f&&F({title:f.name,html:`
            <div style="display:flex;flex-direction:column;gap:8px">
              <button type="button" class="btn btn-outline" id="pmEditBtn">Edit Product</button>
              <button type="button" class="btn btn-outline" id="pmAdjBtn">Adjust Stock</button>
              <button type="button" class="btn btn-danger" id="pmDelBtn">Delete Product</button>
            </div>`,onOpen:()=>{document.getElementById("pmEditBtn").onclick=()=>{D(),Xt(e,f,r)},document.getElementById("pmAdjBtn").onclick=()=>{D(),F({title:`Adjust Stock — ${f.name}`,html:`<form id="adjForm">
                  <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
                  <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
                  <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
                </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async g=>{g.preventDefault();const I=Object.fromEntries(new FormData(g.target).entries());await A("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(f.id),quantity_change:Number(I.qty),notes:I.reason})}),D(),C("Stock updated"),await e.reloadBoot(),r()}}})},document.getElementById("pmDelBtn").onclick=async()=>{await Se({title:"Delete Product",message:`Delete ${f.name}?`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/products/${f.id}`,{method:"DELETE"}),D(),C("Product deleted"),await e.reloadBoot(),r())}}})}})}r()}function Ye(t){let e=[];try{e=JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{e=[]}if(!Array.isArray(e)||!e.length){e=[{id:"cash_default",name:"Cash",type:"CASH",group:"cash_bank",balance:0}];try{JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]").forEach((a,i)=>{e.push({id:`bank_${i}_${a.account_no||i}`,name:a.bank_name||"Bank Account",type:a.account_no?`A/C ••••${String(a.account_no).slice(-4)}`:"BANK",group:"cash_bank",balance:0})})}catch{}t!=null&&t.bank_details&&e.length===1&&e.push({id:"bank_biz",name:String(t.bank_details).split(`
`)[0].slice(0,28)||"Bank Account",type:"BANK",group:"cash_bank",balance:0}),localStorage.setItem("nb_ledger_accounts",JSON.stringify(e))}return e}function en(t){localStorage.setItem("nb_ledger_accounts",JSON.stringify(t))}async function bi(t,e){let n="parties",a="debtors",i="cash_bank",l="",r=[],u=[],c=Number(localStorage.getItem("nb_ledger_vseq")||"1");async function o(){const[g,I]=await Promise.all([A("/api/invoices").catch(()=>[]),A("/api/purchases").catch(()=>[])]);r=Array.isArray(g)?g:[],u=Array.isArray(I)?I:[]}function b(){var k,w;const g=(((k=e.boot)==null?void 0:k.customers)||[]).map(E=>{const x=r.filter(P=>String(P.customer_id)===String(E.id)&&P.status!=="Cancelled").reduce((P,h)=>P+Math.max(0,Number(h.grand_total||0)-Number(h.paid_amount||0)),0);return{id:E.id,partyType:"customer",name:E.name,roleLabel:"Receivable",balance:x}}),I=(((w=e.boot)==null?void 0:w.suppliers)||[]).map(E=>{const x=u.filter(P=>String(P.supplier_id)===String(E.id)&&P.status!=="Cancelled").reduce((P,h)=>P+Math.max(0,Number(h.grand_total||0)-Number(h.paid_amount||0)),0);return{id:E.id,partyType:"supplier",name:E.name,roleLabel:"Payable",balance:x}});return(a==="debtors"?g:a==="creditors"?I:[...g,...I]).filter(E=>!l||String(E.name||"").toLowerCase().includes(l.toLowerCase()))}function p(g){const I=document.createElement("div");I.className="ref-overlay-page",I.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="pldBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">${s(g.name)}</h2>
        </div>
        <button type="button" id="pldPrintBtn" class="btn btn-sm btn-dark">Print</button>
      </div>
      <div id="pldBody" class="ref-overlay-body" style="padding:68px 14px 24px">${Z(2)}</div>`,document.body.appendChild(I),I.querySelector("#pldBackBtn").onclick=()=>I.remove(),A(`/api/ledger?party_type=${g.partyType}&party_id=${g.id}`).catch(()=>({entries:[]})).then(S=>{const k=S.entries||S.rows||(Array.isArray(S)?S:[]),w=k.reduce((h,N)=>h+Number(N.debit_amount??N.debit??0),0),E=k.reduce((h,N)=>h+Number(N.credit_amount??N.credit??0),0),x=S.closing_balance??g.balance??0,P=I.querySelector("#pldBody");P.innerHTML=`
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px;margin-bottom:12px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>${g.roleLabel}</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong>${T(w)}</strong>
            <strong>${T(E)}</strong>
            <strong style="color:#f5c518">${T(x)}</strong>
          </div>
        </section>
        ${k.length?k.map(h=>{const N=Number(h.debit_amount??h.debit??0),_=Number(h.credit_amount??h.credit??0);return`
            <div class="doc-card" style="margin-bottom:8px">
              <div class="doc-card-top">
                <div><div class="fw-700">${s(h.transaction_type||h.particulars||"Entry")}</div><div class="text-xs muted">${M(h.entry_date||h.date)} ${h.voucher_no?`· ${s(h.voucher_no)}`:""}</div></div>
                <div style="text-align:right">
                  ${N?`<div class="text-xs" style="color:#16a34a">Dr ${T(N)}</div>`:""}
                  ${_?`<div class="text-xs" style="color:#dc2626">Cr ${T(_)}</div>`:""}
                  ${h.balance!==void 0?`<div class="fw-700 text-xs">Bal ${T(h.balance)}</div>`:""}
                </div>
              </div>
            </div>`}).join(""):`<div class="section-card muted" style="text-align:center">No ledger entries yet for ${s(g.name)}.</div>`}`,I.querySelector("#pldPrintBtn").onclick=()=>{var N;const h={number:`LEDGER-${g.id}`,invoice_date:J(),customer_name:g.name,taxable_total:x,grand_total:x,items:k.length?k.map(_=>({product_name:`${M(_.entry_date||_.date)} · ${_.transaction_type||_.particulars||"Entry"}`,quantity:1,unit:"-",rate:Number(_.debit_amount??_.debit??0)||Number(_.credit_amount??_.credit??0),total:Number(_.balance??0)})):[{product_name:`${g.roleLabel} Balance`,quantity:1,unit:"-",rate:x,total:x}]};pe(oe(h,(N=e.boot)==null?void 0:N.business,"Party Ledger Statement"),`Ledger-${g.name}`)}})}function d(g){var P;const I=Ye((P=e.boot)==null?void 0:P.business),S=g==="add"?"Add Money":g==="withdraw"?"Withdraw Money":"Contra Entry (Bank/Cash Transfer)",k=g==="add"?"Add Money":g==="withdraw"?"Withdraw Money":"Transfer",w=g==="add"?"₹↙":g==="withdraw"?"₹↗":"⇄",E=String(c),x=document.createElement("div");x.className="ref-overlay-page",x.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" id="atCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:18px;font-weight:500">${S}</h2>
        </div>
      </div>
      <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#f1f3f6">
        <div style="background:#fff;border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;margin-bottom:12px">
          <div><div style="font-size:12px;color:#64748b">Voucher Number</div><div style="font-size:15px;font-weight:600;margin-top:4px">${E}</div></div>
          <div style="text-align:right"><div style="font-size:12px;color:#64748b">Date</div><div style="font-size:15px;font-weight:600;margin-top:4px">📅 ${M(J())}</div></div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:14px;margin-bottom:12px">
          <div class="ref-outline-field">
            <label>${g==="add"?"Add Money In":g==="withdraw"?"Withdraw Money From":"Transfer Money from"}</label>
            <select id="atAccFrom"><option value="">Select Account</option>${I.map(h=>`<option value="${h.id}">${s(h.name)} (${T(h.balance)})</option>`).join("")}</select>
          </div>
          ${g==="contra"?`
            <div class="ref-outline-field">
              <label>Transfer Money to</label>
              <select id="atAccTo"><option value="">Select Account</option>${I.map(h=>`<option value="${h.id}">${s(h.name)} (${T(h.balance)})</option>`).join("")}</select>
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
          <span>${w}</span><span>${k}</span>
        </button>
      </div>`,document.body.appendChild(x),x.querySelector("#atCloseBtn").onclick=()=>x.remove(),x.querySelector("#atSaveBtn").onclick=()=>{var $;const h=x.querySelector("#atAccFrom").value,N=g==="contra"?x.querySelector("#atAccTo").value:"",_=Number(x.querySelector("#atAmt").value||0);if(!h)return C("Select an account");if(g==="contra"&&(!N||N===h))return C("Select a different destination account");if(!(_>0))return C("Enter valid amount");const B=Ye(($=e.boot)==null?void 0:$.business),z=B.find(q=>q.id===h);if(z){if(g==="add")z.balance=Number(z.balance||0)+_;else if(g==="withdraw")z.balance=Number(z.balance||0)-_;else{const q=B.find(O=>O.id===N);if(!q)return;z.balance=Number(z.balance||0)-_,q.balance=Number(q.balance||0)+_}en(B),c+=1,localStorage.setItem("nb_ledger_vseq",String(c)),x.remove(),C(`${k} recorded`),f()}}}function v(){F({title:"",html:`
        <div style="text-align:center;font-size:15px;color:#475569;margin-bottom:14px">Select the Account Type you want to add</div>
        <button type="button" id="addBankAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;margin-bottom:10px">
          <span>🏛</span><span>Add Bank Account</span>
        </button>
        <button type="button" id="addCashAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500">
          <span>💵</span><span>Add Cash Account</span>
        </button>`,onOpen:()=>{const g=I=>{F({title:I==="bank"?"Add Bank Account":"Add Cash Account",html:`<form id="newAccForm">
              <div class="field"><label>${I==="bank"?"Bank Name":"Cash Account Name"}</label><input class="input" name="name" required placeholder="${I==="bank"?"e.g. HDFC Bank":"e.g. Petty Cash"}"></div>
              ${I==="bank"?'<div class="field"><label>Account Number</label><input class="input" name="acc_no" placeholder="Optional"></div>':""}
              <div class="field"><label>Opening Balance (₹)</label><input class="input" name="balance" type="number" step="0.01" value="0"></div>
              <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
            </form>`,onOpen:()=>{document.getElementById("newAccForm").onsubmit=S=>{var E;S.preventDefault();const k=Object.fromEntries(new FormData(S.target).entries()),w=Ye((E=e.boot)==null?void 0:E.business);w.push({id:`${I}_${Date.now()}`,name:k.name.trim(),type:I==="bank"?k.acc_no?`A/C ••••${k.acc_no.slice(-4)}`:"BANK":"CASH",group:i,balance:Number(k.balance||0)}),en(w),D(),C("Account added"),f()}}})};document.getElementById("addBankAccOptBtn").onclick=()=>{D(),g("bank")},document.getElementById("addCashAccOptBtn").onclick=()=>{D(),g("cash")}}})}function y(g,I,S=""){var E;const k=b().filter(x=>I||x.balance!==0);if(g==="csv"){const x=["Party Name,Type,Balance",...k.map(N=>`"${String(N.name).replace(/"/g,'""')}",${N.roleLabel},${N.balance.toFixed(2)}`)].join(`
`),P=new Blob([x],{type:"text/csv;charset=utf-8;"}),h=document.createElement("a");h.href=URL.createObjectURL(P),h.download=`nestbooks_ledger_${J()}.csv`,h.click(),C(S?`CSV ready for ${S}`:"Ledger CSV downloaded");return}const w={number:`LEDGER-${J()}`,invoice_date:J(),customer_name:S?`Ledger Report (${S})`:"Party Ledger Summary",taxable_total:k.reduce((x,P)=>x+P.balance,0),grand_total:k.reduce((x,P)=>x+P.balance,0),items:k.length?k.map(x=>({product_name:`${x.name} (${x.roleLabel})`,quantity:1,unit:"-",rate:x.balance,total:x.balance})):[{product_name:"No parties",quantity:1,unit:"-",rate:0,total:0}]};pe(oe(w,(E=e.boot)==null?void 0:E.business,"Ledger Summary"),`Ledger_${J()}`)}function m(g){let I="pdf";F({title:"",html:`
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
        <button type="button" class="btn btn-primary" id="ldGoBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">${g==="send"?"Send":"Download"}</button>`,onOpen:()=>{document.getElementById("ldShCloseBtn").onclick=()=>D(),document.querySelectorAll(".ld-fmt-card").forEach(S=>{S.onclick=()=>{I=S.dataset.fmt,document.querySelectorAll(".ld-fmt-card").forEach(k=>{const w=k.dataset.fmt===I;k.style.border=w?"1.5px solid #31398c":"1px solid #e2e8f0";const E=k.querySelector(".ld-fmt-dot");E.style.borderColor=w?"#31398c":"#94a3b8",E.innerHTML=w?'<span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span>':""})}}),document.getElementById("ldGoBtn").onclick=()=>{var w,E;const S=((E=(w=document.getElementById("ldRecEmail"))==null?void 0:w.value)==null?void 0:E.trim())||"",k=document.getElementById("ldZeroChk")?document.getElementById("ldZeroChk").checked:!0;D(),y(I,k,S)}}})}function f(){var P;const g=b(),I=Ye((P=e.boot)==null?void 0:P.business).filter(h=>h.group===i&&(!l||String(h.name).toLowerCase().includes(l.toLowerCase())));t.innerHTML=`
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
            ${[["debtors","Debtors"],["creditors","Creditors"],["both","Both"]].map(([h,N])=>`
              <button type="button" class="led-psub-btn" data-psub="${h}" style="padding:12px 6px;font-size:14.5px;font-weight:${a===h?"700":"500"};color:${a===h?"#111827":"#64748b"};border-bottom:${a===h?"3px solid #eab308":"3px solid transparent"}">${N}</button>
            `).join("")}
          </div>
          ${g.length?g.map(h=>`
            <button type="button" class="led-party-row" data-id="${h.id}" data-ptype="${h.partyType}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff;text-align:left">
              <div style="font-size:15px;font-weight:500;color:#111827">${s(h.name)}</div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">${h.roleLabel}</div>
                <div style="font-size:14.5px;font-weight:600;color:${h.roleLabel==="Receivable"?"#22c55e":"#dc2626"};margin-top:2px">${T(h.balance)}</div>
              </div>
            </button>
          `).join(""):`
            <div style="padding:120px 16px;text-align:center;color:#475569;font-size:15px">
              ${a==="creditors"?"No Creditors created":a==="debtors"?"No Debtors created":"No Parties created"}
            </div>
          `}
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["cash_bank","Cash And Bank"],["other","Other Accounts"]].map(([h,N])=>`
              <button type="button" class="led-asub-btn" data-asub="${h}" style="padding:12px 6px;font-size:14.5px;font-weight:${i===h?"700":"500"};color:${i===h?"#111827":"#64748b"};border-bottom:${i===h?"3px solid #eab308":"3px solid transparent"}">${N}</button>
            `).join("")}
          </div>
          ${I.length?I.map(h=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff">
              <div>
                <div style="font-size:15.5px;font-weight:500;color:#111827">${s(h.name)}</div>
                <div style="font-size:12px;color:#22c55e;font-weight:600;margin-top:3px">${s(h.type)}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">Balance</div>
                <div style="font-size:15px;font-weight:600;color:#111827;margin-top:2px">${T(h.balance)}</div>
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
      `}`,document.getElementById("ledBackBtn").onclick=()=>e.back(),document.getElementById("ledMenuBtn").onclick=()=>{F({title:"Ledger Options",html:`
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn btn-outline" id="ledOptSendBtn">Send Ledger</button>
            <button type="button" class="btn btn-outline" id="ledOptDownBtn">Download Ledger</button>
          </div>`,onOpen:()=>{document.getElementById("ledOptSendBtn").onclick=()=>{D(),m("send")},document.getElementById("ledOptDownBtn").onclick=()=>{D(),m("download")}}})},document.getElementById("ledSearchInp").oninput=h=>{l=h.target.value,f()},t.querySelectorAll(".led-main-tab").forEach(h=>{h.onclick=()=>{n=h.dataset.mtab,f()}}),t.querySelectorAll(".led-psub-btn").forEach(h=>{h.onclick=()=>{a=h.dataset.psub,f()}}),t.querySelectorAll(".led-asub-btn").forEach(h=>{h.onclick=()=>{i=h.dataset.asub,f()}}),t.querySelectorAll(".led-party-row").forEach(h=>{h.onclick=()=>{const N=g.find(_=>String(_.id)===h.dataset.id&&_.partyType===h.dataset.ptype);N&&p(N)}});const S=document.getElementById("ledAddPartyFab");S&&(S.onclick=()=>lt(e,()=>f(),{mode:a==="creditors"?"seller":"buyer"}));const k=document.getElementById("ledAddMoneyBtn");k&&(k.onclick=()=>d("add"));const w=document.getElementById("ledWithMoneyBtn");w&&(w.onclick=()=>d("withdraw"));const E=document.getElementById("ledContraBtn");E&&(E.onclick=()=>d("contra"));const x=document.getElementById("ledAddAccBtn");x&&(x.onclick=v)}t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div></div><div class="page-body">${Z(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>e.back(),await o(),f()}async function fi(t,e){let n="customers",a="";async function i(){var u,c,o,b,p,d;const l=n==="customers"?((u=e.boot)==null?void 0:u.customers)||[]:n==="suppliers"?((c=e.boot)==null?void 0:c.suppliers)||[]:((o=e.boot)==null?void 0:o.products)||[],r=l.filter(v=>!a||String((v.name||"")+(v.phone||"")+(v.gstin||"")+(v.hsn_sac||"")).toLowerCase().includes(a.toLowerCase()));t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${n==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=e.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((p=e.boot)==null?void 0:p.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${n==="products"?"active":""}" data-mtab="products">Products (${(((d=e.boot)==null?void 0:d.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${s(a)}" placeholder="Search ${n}...">
        ${r.length?r.map(v=>`
          <div class="doc-card mas-row-card" data-id="${v.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(v.name)}</div><div class="text-xs muted">${s(v.gstin||v.hsn_sac||v.state||"-")}</div></div>
              ${n==="products"?`<div style="text-align:right"><strong>${T(v.sale_price)}</strong><div class="text-xs muted">Stock ${Number(v.current_stock??0)}</div></div>`:`<span class="text-xs muted">${s(v.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${n} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>e.back(),document.getElementById("masSearchInp").oninput=v=>{a=v.target.value,i()},t.querySelectorAll("[data-mtab]").forEach(v=>{v.onclick=()=>{n=v.dataset.mtab,a="",i()}}),t.querySelectorAll(".mas-row-card").forEach(v=>{v.onclick=()=>{const y=l.find(m=>String(m.id)===v.dataset.id);y&&tn(n,y,e,i)}}),document.getElementById("masAddBtn").onclick=()=>{if(n==="customers")return lt(e,i);if(n==="products")return Bt(e,i);tn("suppliers",null,e,i)}}i()}function tn(t,e,n,a){if(t==="products"){F({title:e?`Edit ${e.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${s((e==null?void 0:e.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((e==null?void 0:e.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((e==null?void 0:e.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${Me.map(r=>`<option value="${r}" ${Number((e==null?void 0:e.gst_rate)??18)===r?"selected":""}>${r}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${rt.map(r=>`<option ${(e==null?void 0:e.primary_unit)===r?"selected":""}>${r}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${s((e==null?void 0:e.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=D);const u=document.getElementById("masDelBtn");u&&(u.onclick=async()=>{await A(`/api/products/${e.id}`,{method:"DELETE"}),await n.reloadBoot(),D(),C("Product deleted"),a()}),document.getElementById("masProdForm").onsubmit=async c=>{c.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(c.target).entries()));e?await A(`/api/products/${e.id}`,{method:"PUT",body:o}):await A("/api/products",{method:"POST",body:o}),await n.reloadBoot(),D(),C("Product saved"),a()}}});return}const i=t==="customers"?"/api/customers":"/api/suppliers",l=t==="customers"?"Customer":"Vendor";F({title:e?`Edit ${l}`:`Add New ${l}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${s((e==null?void 0:e.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${s((e==null?void 0:e.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${s((e==null?void 0:e.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${s((e==null?void 0:e.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Fe.map(r=>{var u,c;return`<option ${r===((e==null?void 0:e.state)||((c=(u=n.boot)==null?void 0:u.business)==null?void 0:c.state)||"Maharashtra")?"selected":""}>${s(r)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${s((e==null?void 0:e.billing_address)||"")}"></div>
      <div class="row-2">
        ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const r=document.getElementById("masCanBtn");r&&(r.onclick=D);const u=document.getElementById("masDelBtn");u&&(u.onclick=async()=>{await A(`${i}/${e.id}`,{method:"DELETE"}),await n.reloadBoot(),D(),C(`${l} deleted`),a()}),document.getElementById("masPartyForm").onsubmit=async c=>{c.preventDefault();const o=JSON.stringify(Object.fromEntries(new FormData(c.target).entries()));e?await A(`${i}/${e.id}`,{method:"PUT",body:o}):await A(i,{method:"POST",body:o}),await n.reloadBoot(),D(),C(`${l} saved`),a()}}})}const nn=[{id:"party_sales",title:"Party Wise",sub:"(Sales)",header:"Party Report",colLabel:"Party Name",icon:"🧑‍💼",bg:"#645f59"},{id:"prod_sales",title:"Product Wise",sub:"(Sales)",header:"Product Sales Report",colLabel:"Product Name",icon:"📋",bg:"#78716c"},{id:"party_purch",title:"Party Wise",sub:"(Purchase)",header:"Party Purchase Report",colLabel:"Party Name",icon:"🏪",bg:"#64748b"},{id:"prod_purch",title:"Product Wise",sub:"(Purchase)",header:"Product Purchase Report",colLabel:"Product Name",icon:"📦",bg:"#a16207"},{id:"gst_sales",title:"GST Sales Report",sub:"",header:"GST Sales Report",colLabel:"Invoice / Party",icon:"📈",bg:"#78716c"},{id:"gst_purch",title:"Gst Purchase Report",sub:"",header:"GST Purchase Report",colLabel:"Purchase / Party",icon:"📊",bg:"#64748b"},{id:"gstr1",title:"GSTR-1",sub:"",header:"GSTR-1 Report",colLabel:"Section",icon:"🟢",bg:"#15803d"},{id:"gstr2",title:"GSTR-2",sub:"",header:"GSTR-2 Report",colLabel:"Section",icon:"🔵",bg:"#1e3a8a"},{id:"gstr3b",title:"GSTR-3B",sub:"(Coming Soon)",header:"GSTR-3B Summary",colLabel:"Particulars",icon:"📋",bg:"#a16207",soon:!0},{id:"gstr_filing",title:"GSTR Filing Report",sub:"",header:"GSTR Filing Report",colLabel:"Particulars",icon:"📑",bg:"#a16207",badge:"BETA"},{id:"dc_report",title:"Delivery Challan Report",sub:"",header:"Delivery Challan Report",colLabel:"Party / Challan",icon:"🚚",bg:"#475569"},{id:"hsn_sales",title:"HSN Wise Sales Report",sub:"",header:"HSN Wise Sales Report",colLabel:"HSN / SAC",icon:"🏷",bg:"#1d4ed8"},{id:"bulk_export",title:"Bulk Export",sub:"",header:"Bulk Export",colLabel:"Document",icon:"📤",bg:"#5b21b6"},{id:"inv_details",title:"Invoice Details Report",sub:"",header:"Invoice Details Report",colLabel:"Invoice",icon:"🧾",bg:"#0d9488"},{id:"party_inv_det",title:"Partywise Invoice Details",sub:"",header:"Partywise Invoice Details",colLabel:"Party / Invoice",icon:"👤",bg:"#78716c"},{id:"purch_details",title:"Purchase Details Report",sub:"",header:"Purchase Details Report",colLabel:"Purchase",icon:"📥",bg:"#fef2f2"},{id:"dc_details",title:"Delivery Challan Details Report",sub:"",header:"Delivery Challan Details",colLabel:"Challan",icon:"📦",bg:"#f3f4f6"},{id:"cur_stock",title:"Current Stock Report",sub:"",header:"Current Stock Report",colLabel:"Item Name",icon:"📋",bg:"#fef9c3"},{id:"tds_pay",title:"TDS Summary Payable",sub:"",header:"TDS Summary Payable",colLabel:"Party / Bill",icon:"💹",bg:"#e0f2fe"},{id:"tds_rec",title:"TDS Summary Receivable",sub:"",header:"TDS Summary Receivable",colLabel:"Party / Invoice",icon:"💹",bg:"#e0f2fe"},{id:"gst_tds",title:"GST TDS Report",sub:"",header:"GST TDS Report",colLabel:"Party / Doc",icon:"🧾",bg:"#e0f2fe",full:!0}];async function yi(t,e){let n=null,a="grid",i="";const l=new Date;let u=new Date(l.getFullYear(),l.getMonth()-1,l.getDate()).toISOString().slice(0,10),c=J(),o=[],b=[],p=[],d=[],v=null;async function y(){const[w,E,x,P,h]=await Promise.all([A("/api/invoices").catch(()=>[]),A("/api/purchases").catch(()=>[]),A("/api/module-records?module=delivery-challans").catch(()=>[]),A("/api/products").catch(()=>{var N;return((N=e.boot)==null?void 0:N.products)||[]}),A("/api/reports/gst").catch(()=>null)]);o=Array.isArray(w)?w:[],b=Array.isArray(E)?E:[],p=Array.isArray(x)?x:[],d=Array.isArray(P)?P:[],v=h}function m(w){if(!w)return!0;const E=String(w).slice(0,10);return!(u&&E<u||c&&E>c)}function f(w){const E=o.filter(N=>N.status!=="Cancelled"&&m(N.invoice_date)),x=b.filter(N=>N.status!=="Cancelled"&&m(N.purchase_date)),P=p.filter(N=>m(N.record_date));let h=[];if(w.id==="party_sales"||w.id==="party_inv_det"){const N={};E.forEach(_=>{const B=_.customer_name||"Cash Sale";N[B]=(N[B]||0)+Number(_.grand_total||0)}),h=Object.entries(N).map(([_,B])=>({label:_,amount:B}))}else if(w.id==="party_purch"){const N={};x.forEach(_=>{const B=_.supplier_name||"Supplier";N[B]=(N[B]||0)+Number(_.grand_total||0)}),h=Object.entries(N).map(([_,B])=>({label:_,amount:B}))}else if(w.id==="prod_sales"||w.id==="hsn_sales"){const N={};E.forEach(_=>{const B=_.number||_.customer_name||"Sale";N[B]=(N[B]||0)+Number(_.grand_total||0)}),h=Object.entries(N).map(([_,B])=>({label:_,amount:B}))}else if(w.id==="prod_purch"||w.id==="purch_details"||w.id==="gst_purch")h=x.map(N=>({label:`${N.supplier_name||"Supplier"} (${N.number||""})`,amount:Number(N.grand_total||0)}));else if(w.id==="dc_report"||w.id==="dc_details")h=P.map(N=>({label:`${N.party_name||"Party"} (#${N.doc_number||N.id})`,amount:Number(N.amount||0)}));else if(w.id==="cur_stock")h=d.map(N=>({label:`${N.name} (${Number(N.current_stock||0)} ${N.primary_unit||"PCS"})`,amount:Math.max(0,Number(N.current_stock||0))*Number(N.purchase_price||N.sale_price||0)}));else if(w.id==="gstr1"||w.id==="gstr2"||w.id==="gstr3b"||w.id==="gstr_filing"){const N=(v==null?void 0:v.outward)||{},_=(v==null?void 0:v.inward)||{},B=Number(N.cgst||0)+Number(N.sgst||0)+Number(N.igst||0),z=Number(_.cgst||0)+Number(_.sgst||0)+Number(_.igst||0);h=[{label:"Outward CGST (Sales)",amount:Number(N.cgst||0)},{label:"Outward SGST (Sales)",amount:Number(N.sgst||0)},{label:"Outward IGST (Sales)",amount:Number(N.igst||0)},{label:"Inward CGST (Purchases)",amount:Number(_.cgst||0)},{label:"Inward SGST (Purchases)",amount:Number(_.sgst||0)},{label:"Inward IGST (Purchases)",amount:Number(_.igst||0)},{label:"Net GST Payable",amount:Number((B-z).toFixed(2))}]}else w.id==="tds_pay"||w.id==="tds_rec"||w.id==="gst_tds"?h=(w.id==="tds_pay"?x:E).map(_=>({label:_.customer_name||_.supplier_name||_.number||"Doc",amount:Number((Number(_.taxable_total||_.grand_total||0)*.02).toFixed(2))})):h=E.map(N=>({label:`${N.customer_name||"Party"} (${N.number||""})`,amount:Number(N.grand_total||0)}));return h.filter(N=>!i||String(N.label).toLowerCase().includes(i.toLowerCase()))}function g(){try{return JSON.parse(localStorage.getItem("nb_prev_reports")||"[]")}catch{return[]}}function I(w){const E=g();E.unshift(w),localStorage.setItem("nb_prev_reports",JSON.stringify(E.slice(0,30)))}function S(w,E,x,P){var z,$,q,O,K;const h=f(w),N=h.reduce((G,te)=>G+Number(te.amount||0),0);if(I({id:Date.now(),title:w.header,datePreset:E,fmt:x,count:h.length,total:N,createdAt:J()}),x==="excel"){const G=[`"${w.colLabel}","Amount"`,...h.map(U=>`"${String(U.label).replace(/"/g,'""')}",${Number(U.amount||0).toFixed(1)}`)].join(`
`),te=new Blob([G],{type:"text/csv;charset=utf-8;"}),Y=document.createElement("a");Y.href=URL.createObjectURL(te),Y.download=`${w.id}_${J()}.csv`,Y.click(),C("Excel / CSV Report downloaded");return}const _={number:`${w.id.toUpperCase()}-${J()}`,invoice_date:J(),customer_name:`${w.header} (${E})`,taxable_total:N,grand_total:N,items:h.length?h.map(G=>({product_name:G.label,quantity:1,unit:"-",rate:G.amount,total:G.amount})):[{product_name:"No entries",quantity:1,unit:"-",rate:0,total:0}]},B=oe(_,(z=e.boot)==null?void 0:z.business,w.header);P?le({html:B,filename:he("report",w.id,((q=($=e.boot)==null?void 0:$.business)==null?void 0:q.name)||"NestBooks"),title:w.header,text:xe(w.header,((K=(O=e.boot)==null?void 0:O.business)==null?void 0:K.name)||"Nest Books"),preferWhatsApp:!0}):pe(B,w.header)}function k(){const w=g();if(a==="previous"){t.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Previous Reports</h1></div>
        </div>
        <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px)">
          ${w.length?w.map(E=>`
            <div class="ref-inv-card" style="margin-bottom:10px">
              <div class="flex-between">
                <div>
                  <div class="fw-700" style="font-size:15px">${s(E.title)}</div>
                  <div class="text-xs muted" style="margin-top:3px">${s(E.datePreset)} · ${s(String(E.fmt).toUpperCase())} · ${M(E.createdAt)}</div>
                </div>
                <div style="text-align:right">
                  <div class="fw-700">${T(E.total)}</div>
                  <div class="text-xs muted">${E.count} rows</div>
                </div>
              </div>
            </div>`).join(""):'<div style="padding:120px 16px;text-align:center;color:#64748b;font-size:16px">No reports</div>'}
        </div>`,document.getElementById("repBackBtn").onclick=()=>{a="grid",k()};return}if(a==="generate"&&n){let E="pdf",x="Previous Financial Year",P=!1;t.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${s(n.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:16px">
          <h2 style="margin:0 0 14px;font-size:20px;font-weight:700;color:#111827">Generate Report</h2>
          <div class="ref-outline-field" style="background:#fff;margin-bottom:16px">
            <label>Date Range</label>
            <select id="repDatePreset">
              ${["This Month","Last 30 Days","Current Financial Year","Previous Financial Year","All Time"].map(h=>`<option ${h===x?"selected":""}>${h}</option>`).join("")}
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
            ${w.length?w.slice(0,5).map(h=>`
              <div style="background:#fff;border-radius:10px;padding:12px;margin-bottom:8px;border:1px solid #e2e8f0;display:flex;justify-content:space-between">
                <div><div class="fw-700 text-sm">${s(h.title)}</div><div class="text-xs muted">${s(h.datePreset)} · ${s(String(h.fmt).toUpperCase())}</div></div>
                <div class="fw-700 text-sm">${T(h.total)}</div>
              </div>`).join(""):'<div style="padding:70px 16px;text-align:center;color:#64748b;font-size:15px">No reports</div>'}
          </div>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{a="detail",k()},document.getElementById("repDatePreset").onchange=h=>{x=h.target.value},document.getElementById("repWaChk").onchange=h=>{P=h.target.checked},t.querySelectorAll(".rep-fmt-btn").forEach(h=>{h.onclick=()=>{E=h.dataset.fmt,t.querySelectorAll(".rep-fmt-btn").forEach(N=>{const _=N.dataset.fmt===E;N.style.background=_?"#fde68a":"#fff",N.style.border=_?"1.5px solid #eab308":"1px solid #e2e8f0";const B=N.querySelector(".rep-fmt-dot");B.style.borderColor=_?"#111827":"#64748b",B.innerHTML=_?'<span style="width:8px;height:8px;border-radius:50%;background:#111827"></span>':""})}}),document.getElementById("repGetReportBtn").onclick=()=>{S(n,x,E,P),k()};return}if(a==="detail"&&n){const E=f(n);t.innerHTML=`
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
            ${E.length?E.map(x=>`
              <div style="background:#fff;border-radius:10px;padding:16px 14px;box-shadow:0 2px 6px rgba(0,0,0,0.05);display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div style="font-size:15px;font-weight:500;color:#111827">${s(x.label)}</div>
                <div style="font-size:15px;font-weight:500;color:#111827;white-space:nowrap">${Number(x.amount||0).toFixed(1)}</div>
              </div>
            `).join(""):'<div class="section-card muted" style="text-align:center">No records in selected date range.</div>'}
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="repGenBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:8px">Generate Report</button>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{a="grid",n=null,i="",k()},document.getElementById("repFromInp").onchange=x=>{u=x.target.value,k()},document.getElementById("repToInp").onchange=x=>{c=x.target.value,k()},document.getElementById("repDetSearch").oninput=x=>{i=x.target.value,k()},document.getElementById("repGenBtn").onclick=()=>{a="generate",k()};return}t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div>
        <button type="button" id="repPrevTopBtn" style="font-size:13.5px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>🕒</span><span>Previous Reports</span></button>
      </div>
      <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:14px 12px 28px">
        <div style="text-align:center;color:#31398c;font-size:15px;font-weight:500;margin-bottom:14px">Please select the report type</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          ${nn.map(E=>`
            <button type="button" class="rep-grid-card" data-rid="${E.id}" style="position:relative;${E.full?"grid-column:1 / -1;max-width:52%;margin:0 auto;width:100%;":""}background:#fff;border-radius:10px;padding:16px 10px;box-shadow:0 2px 8px rgba(15,23,42,0.08);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">
              ${E.badge?`<span style="position:absolute;top:8px;right:8px;background:#ef4444;color:#fff;font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px">${E.badge}</span>`:""}
              <div style="width:52px;height:52px;border-radius:50%;background:${E.bg};display:flex;align-items:center;justify-content:center;font-size:24px">${E.icon}</div>
              <div style="font-size:15px;font-weight:500;color:#1e293b;line-height:1.25">${s(E.title)}</div>
              ${E.sub?`<div style="font-size:13px;color:#475569;margin-top:-4px">${s(E.sub)}</div>`:""}
            </button>
          `).join("")}
        </div>
      </div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),document.getElementById("repPrevTopBtn").onclick=()=>{a="previous",k()},t.querySelectorAll(".rep-grid-card").forEach(E=>{E.onclick=()=>{const x=nn.find(P=>P.id===E.dataset.rid);if(x){if(x.soon)return C("GSTR-3B report coming soon");n=x,i="",a="detail",k()}}})}t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${Z(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),await y(),k()}async function vi(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${Z(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back();const a=await A("/api/banking"),i=a.accounts||[],l=a.transactions||[];t.innerHTML=`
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
              <strong>${T(r.current_balance??r.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${l.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${l.slice(0,20).map(r=>`
            <div class="list-row">
              <div><div class="fw-700">${s(r.party_name||r.description||r.txn_type)}</div><div class="text-xs muted">${M(r.txn_date)} · ${s(r.txn_type)}</div></div>
              <strong style="color:${r.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${T(r.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back(),document.getElementById("bnkAddBtn").onclick=()=>{F({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async r=>{r.preventDefault(),await A("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),D(),C("Account saved"),n()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!i.length)return C("Add an account first");F({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${i.map(r=>`<option value="${r.id}">${s(r.account_name||r.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${J()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async r=>{r.preventDefault(),await A("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(r.target).entries()))}),D(),C("Transaction saved"),n()}}})}}n()}async function gi(t,e){let n="coa";async function a(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${Z(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>e.back();const[l,r,u,c]=await Promise.all([A("/api/chart-of-accounts").catch(()=>[]),A("/api/journal-entries").catch(()=>[]),A("/api/accounting-reports").catch(()=>[]),A("/api/reports/profit").catch(()=>[])]);i(Array.isArray(l)?l:l.rows||[],Array.isArray(r)?r:r.rows||[],Array.isArray(u)?u:[],Array.isArray(c)?c:[])}function i(l,r,u,c){const o=m=>l.filter(f=>String(f.account_type||f.type||"").toLowerCase()===m).reduce((f,g)=>f+Number(g.closing_balance??g.balance??0),0),b=o("asset"),p=o("liability")+o("equity"),d=o("income"),v=o("expense"),y=c.reduce((m,f)=>m+Number(f.profit||0),0)||d-v;t.innerHTML=`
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
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${s(m.account_name||m.name)}</div><div class="text-xs muted">${s(m.account_group||m.type||"")} · ${s(m.account_type||"")}</div></div><strong>${T(m.closing_balance??m.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${n==="journal"?r.length?r.slice(0,50).map(m=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${s(m.entry_name||m.journal_no||m.narration||"Journal")}</div><div class="text-xs muted">${s(m.journal_no||"")} · ${M(m.entry_date)}${m.debit_account_name?` · ${s(m.debit_account_name)} → ${s(m.credit_account_name||"")}`:""}</div></div><strong>${T(m.amount||m.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${n==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${T(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${T(p)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${T(d)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${T(v)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${y>=0?"#16a34a":"#dc2626"}">${T(y)}</strong></div>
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
      </div>`,document.getElementById("accBackBtn").onclick=()=>e.back(),t.querySelectorAll("[data-at]").forEach(m=>{m.onclick=()=>{n=m.dataset.at,i(l,r,u,c)}}),document.getElementById("accTopAddBtn").onclick=async()=>{n==="coa"?F({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async m=>{m.preventDefault(),await A("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),D(),C("Account added"),a()}}}):n==="journal"?F({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${l.map(m=>`<option value="${m.id}">${s(m.account_name||m.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${l.map(m=>`<option value="${m.id}">${s(m.account_name||m.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${J()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async m=>{m.preventDefault(),await A("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),D(),C("Journal posted"),a()}}}):(await A("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${J()})`,date_range:`${J()} to ${J()}`,data:{assets:b,liabilities:p,income:d,expense:v,profitNet:y}})}),C("Accounting snapshot saved"),a())}}a()}async function hi(t,e){var u;const n=((u=e.boot)==null?void 0:u.business)||{};let a=await A("/api/digital-signature/profile").catch(()=>({})),i="intro";function l(){F({title:"Perform Digital Signature",html:`
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${s(a.signer_name||n.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${s(a.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(a.id_type||"Aadhaar eSign")==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${a.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${a.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${s(a.masked_id||"************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,onOpen:()=>{document.getElementById("dsVerifyForm").onsubmit=async c=>{c.preventDefault();const o=Object.fromEntries(new FormData(c.target).entries());await A("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(o)}),a={...a,...o},D(),C("Digital Signature verified & saved"),i="intro",r()}}})}function r(){const c=a.signer_name||n.name||"Nest Books User",o=a.masked_id||"************ 1234",b=new Date().toString().replace(/\s*\(.*\)$/,"");if(i==="verify"){t.innerHTML=`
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
        </div>`,document.getElementById("dsVerBackBtn").onclick=()=>{i="intro",r()},document.getElementById("dsVerHelpBtn").onclick=()=>{F({title:"Digital Signature Help",html:'<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>'})},document.getElementById("dsPerformBtn").onclick=l;return}t.innerHTML=`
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
                  <div>Date : ${s(a.signer_name?b:"Fri Jul 23 11:45:30 IST 2025")}</div>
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
      </div>`,document.getElementById("dsBackBtn").onclick=()=>e.back(),document.getElementById("dsSetupStartBtn").onclick=()=>{i="verify",r()}}r()}async function xi(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${Z(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const i=(await A("/api/staff")).rows||[];t.innerHTML=`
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
      </div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const l=(r=null)=>{F({title:r?`Edit ${r.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${s((r==null?void 0:r.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${s((r==null?void 0:r.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${s((r==null?void 0:r.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(u=>`<option ${((r==null?void 0:r.role)||"Staff")===u?"selected":""}>${u}</option>`).join("")}</select></div>
          <div class="field"><label>${r?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async u=>{u.preventDefault();const c=Object.fromEntries(new FormData(u.target).entries());c.password||delete c.password,r?await A(`/api/staff/${r.id}`,{method:"PUT",body:JSON.stringify(c)}):await A("/api/staff",{method:"POST",body:JSON.stringify(c)}),D(),C("Staff saved"),n()}}})};document.getElementById("stfAddBtn").onclick=()=>l(null),t.querySelectorAll(".stf-edit-btn").forEach(r=>{r.onclick=()=>{const u=i.find(c=>String(c.id)===r.dataset.id);u&&l(u)}}),t.querySelectorAll(".stf-del-btn").forEach(r=>{r.onclick=async()=>{await A(`/api/staff/${r.dataset.id}`,{method:"DELETE"}),C("Staff removed"),n()}})}n()}async function wi(t,e){let n="records";async function a(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${Z(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>e.back();const[l,r,u]=await Promise.all([A("/api/gst-filing/session").catch(()=>null),A("/api/gst-filing/records").catch(()=>[]),A("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);i(l,Array.isArray(r)?r:[],u)}function i(l,r,u){var o,b,p,d,v,y;const c=u.rows||[];t.innerHTML=`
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
              <div><div class="fw-700">${s(m.supplier_name||m.supplier_gstin)}</div><div class="text-xs muted">${s(m.return_type)} · ${s(m.invoice_number)} · ${M(m.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${T(m.taxable_amount??m.taxable_value??0)}</strong><div class="text-xs muted">Tax ${T(m.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${m.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((o=u.summary)==null?void 0:o.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=u.summary)==null?void 0:b.mismatch)??((p=u.summary)==null?void 0:p.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((d=u.summary)==null?void 0:d.missing)??(((v=u.summary)==null?void 0:v.missing_in_books)??0)+(((y=u.summary)==null?void 0:y.missing_in_portal)??0)}</strong></div>
          </section>
          ${c.slice(0,40).map(m=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${s(m.supplier_name||m.supplier_gstin||"-")}</div><div class="text-xs muted">${s(m.invoice_number)} · Portal ${T(m.portal_tax||0)} vs Books ${T(m.books_tax||0)}</div></div>
                <span class="${ye(m.status==="Matched"?"Paid":"Cancelled")}">${s(m.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>e.back(),t.querySelectorAll("[data-gt]").forEach(m=>{m.onclick=()=>{n=m.dataset.gt,i(l,r,u)}}),document.getElementById("gstConnBtn").onclick=()=>{var m,f;F({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${s((l==null?void 0:l.gstin)||((f=(m=e.boot)==null?void 0:m.business)==null?void 0:f.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${s((l==null?void 0:l.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async g=>{g.preventDefault(),await A("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(g.target).entries()),connected:!0})}),D(),C("GST session saved"),a()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{F({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${J().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${J()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async m=>{m.preventDefault(),await A("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(m.target).entries()))}),D(),C("Record added"),a()}}})},t.querySelectorAll(".gst-del-rec").forEach(m=>{m.onclick=async()=>{await A(`/api/gst-filing/records/${m.dataset.id}`,{method:"DELETE"}),C("Removed"),a()}})}a()}async function $i(t,e){const n=await A("/api/tax-settings");t.innerHTML=`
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
    </div>`,document.getElementById("taxBackBtn").onclick=()=>e.back(),document.getElementById("mobTaxForm").onsubmit=async a=>{a.preventDefault();const i=a.target;await A("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:i.gstin.value.trim(),pan:i.pan.value.trim(),tax_inclusive_default:i.tax_inclusive_default.checked?1:0,invoice_autosync:i.invoice_autosync.checked?1:0,terms_conditions:i.terms_conditions.value})}),C("Tax settings synced"),await e.reloadBoot()}}async function _i(t,e){async function n(){t.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${Z(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const a=await A("/api/deleted-documents");t.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${a.length})</h1></div>
        ${a.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${a.length?a.map(l=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${s(l.doc_type)} · ${s(l.doc_number)}</div><div class="text-xs muted">${s(l.party_name||"-")} · Deleted ${M(l.deleted_date)}</div></div>
              <strong>${T(l.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${l.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${l.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const i=document.getElementById("resAllBtn");i&&(i.onclick=async()=>{await A("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:a.map(l=>l.id)})}),C("All documents restored"),await e.reloadBoot(),n()}),t.querySelectorAll(".res-ok-btn").forEach(l=>{l.onclick=async()=>{await A(`/api/deleted-documents/${l.dataset.id}/restore`,{method:"POST",body:"{}"}),C("Document restored & synced"),await e.reloadBoot(),n()}}),t.querySelectorAll(".res-perm-btn").forEach(l=>{l.onclick=async()=>{await A(`/api/deleted-documents/${l.dataset.id}`,{method:"DELETE"}),C("Removed permanently"),n()}})}n()}const Re=document.getElementById("app"),gt={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},Ce=new Map;let Ae=null,an=0;function ki(){const t=document.querySelectorAll(".ref-overlay-page");if(!t.length)return!1;const e=t[t.length-1],n=e.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return n?n.click():e.remove(),!0}const R={boot:null,activeTab:"home",screen:"home",params:{},history:[]},W={get boot(){return R.boot},getScreenState(t,e={}){return Ce.has(t)||Ce.set(t,{...e}),Ce.get(t)},setScreenState(t,e={}){const n=Ce.get(t)||{};Ce.set(t,{...n,...e})},navigate(t,e={}){if(!(R.screen===t&&JSON.stringify(R.params||{})===JSON.stringify(e||{}))){const a=window.scrollY||document.documentElement.scrollTop||0;R.history.push({tab:R.activeTab,screen:R.screen,params:R.params,scrollY:a}),R.history.length>50&&R.history.shift()}["home","pay","settings"].includes(t)&&(R.activeTab=t),R.screen=t,R.params=e,gt[R.activeTab]={screen:t,params:e},Ae=0,ve()},switchTab(t){if(t==="contact"){Pt(W);return}const e=gt[t]||{screen:t,params:{}};if(t!==R.activeTab||e.screen!==R.screen){const n=window.scrollY||document.documentElement.scrollTop||0;R.history.push({tab:R.activeTab,screen:R.screen,params:R.params,scrollY:n}),R.history.length>50&&R.history.shift()}R.activeTab=t,R.screen=e.screen,R.params=e.params,Ae=0,ve()},back(t={}){if(X){se();return}if(document.getElementById("nbSheetBackdrop")){D();return}if(ki())return;const e=R.history.pop();if(e){R.activeTab=e.tab,R.screen=e.screen,R.params=e.params||{},gt[e.tab]={screen:e.screen,params:e.params||{}},Ae=Number(e.scrollY||0),ve();return}if(R.screen!=="home"){R.activeTab="home",R.screen="home",R.params={},Ae=0,ve();return}if(t.fromHardwareBack){const n=Date.now();n-an<2e3?ht.exitApp():(an=n,C("Press back again to exit"))}},rerender(){ve()},async reloadBoot(){R.boot=await A("/api/bootstrap")},openDrawer(){Bi()},async logout(){await A("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),V.token="",await ie.clearToken(),R.boot=null,R.history=[],Ce.clear(),Ke()}};function Ke(){se(),D(),ua(Re,{onLoginSuccess:async()=>{await W.reloadBoot(),R.activeTab="home",R.screen="home",R.history=[],ve()}})}let X=null;function se(){X&&(X.remove(),X=null)}function Bi(){var u,c;se();const t=((u=R.boot)==null?void 0:u.business)||{},e=((c=R.boot)==null?void 0:c.current_user)||{},n=t.phone||e.mobile||e.phone||"",a="width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 18px;background:#fff;color:#334155;font-size:15px;font-weight:400;text-align:left;border:0",i=o=>`<div style="padding:14px 18px 6px;font-size:13px;font-weight:500;letter-spacing:0.6px;color:#64748b">${o}</div>`,l='<div style="height:1px;background:#e5e7eb;margin:6px 0"></div>',r=(o,b,p,d="")=>`
    <button type="button" ${o} style="${a}">
      <span style="display:inline-flex;align-items:center;gap:16px">
        <span style="width:22px;text-align:center;font-size:17px;color:#334155">${b}</span>
        <span>${p}</span>
      </span>
      ${d}
    </button>`;X=document.createElement("div"),X.className="drawer-backdrop",X.innerHTML=`
    <aside class="drawer-panel" style="background:#fff;color:#111827;width:78%;max-width:312px;padding:0 0 24px;overflow-y:auto;box-shadow:4px 0 24px rgba(0,0,0,0.18)">
      <button type="button" id="drawerSwitchBiz" style="width:100%;padding:22px 16px 18px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="width:54px;height:54px;border-radius:50%;background:#e6c23a;border:1.5px solid #475569;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">🧾</div>
          <div>
            ${n?`<div style="font-size:15px;font-weight:500;color:#1e293b">${s(n)}</div>`:""}
            <div style="font-size:15px;font-weight:500;color:#475569;margin-top:2px">${s(!t.name||t.name==="Nest Books"?"Free Invoice by Nest Books":t.name)}</div>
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
    </aside>`,X.onclick=o=>{o.target===X&&se()},document.body.appendChild(X),X.querySelectorAll("[data-dn]").forEach(o=>{o.onclick=()=>{se(),W.navigate(o.dataset.dn)}}),X.querySelector("#drawerSwitchBiz").onclick=()=>{se(),it(W)},X.querySelector("#drStickersBtn").onclick=()=>{se(),C("Business WhatsApp Stickers ready in Share")},X.querySelector("#drReferBtn").onclick=()=>{se(),openSheet({title:"Refer & Earn",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Invite fellow business owners to Nest Books and earn promo credits on every signup.</p>
        <button type="button" class="btn btn-primary" style="width:100%" onclick="navigator.clipboard?.writeText('https://nestbooks.in');document.querySelector('.sheet-backdrop')?.remove()">Copy Referral Link</button>`})},X.querySelector("#drTutorialBtn").onclick=()=>{se(),Pt(W)},X.querySelector("#drLangBtn").onclick=()=>{se(),openSheet({title:"Select Language",html:["English","తెలుగు (Telugu)","हिन्दी (Hindi)","தமிழ் (Tamil)"].map(o=>`
        <button type="button" class="btn btn-outline dr-lang-opt" data-lang="${o}" style="width:100%;margin-bottom:8px">${o}</button>`).join(""),onOpen:()=>{document.querySelectorAll(".dr-lang-opt").forEach(o=>{o.onclick=()=>{D(),C(`Language set to ${o.dataset.lang}`)}})}})},X.querySelector("#drWebBtn").onclick=()=>{se(),window.open("https://nestbooks.in","_blank")},X.querySelector("#drRateBtn").onclick=()=>{se(),C("Thank you for rating Free Invoice by Nest Books!")},X.querySelector("#drUpdateBtn").onclick=()=>{se(),C(`Free Invoice by Nest Books is up to date (v${et})`)},X.querySelector("#drawerLogout").onclick=()=>{se(),W.logout()},X.querySelector("#drawerLogoutAll").onclick=()=>{se(),W.logout()}}function Ze(t){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`}const on={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function ve(){const t=R.screen==="invoice-create"||R.screen==="quotation-create"||R.screen==="receipt-create"||R.screen==="payment-made-create"||R.screen==="digital-signature"||R.screen==="ledgers"||R.screen==="reports"||R.screen==="module-job-work"||R.screen==="einvoice-setup"||R.screen==="eway-setup"||R.screen==="autosync-sync"||R.screen==="autosync-integration";Re.innerHTML=`
    <div class="app-shell ${t?"no-nav":""}">
      ${V.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${t?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${R.activeTab==="home"?"active":""}" data-tab="home">${Ze(ne.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${R.activeTab==="pay"?"active":""}" data-tab="pay">${Ze(ne.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${R.activeTab==="settings"?"active":""}" data-tab="settings">${Ze(ne.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${Ze(ne.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const e=document.getElementById("retryNetBtn");e&&(e.onclick=()=>W.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(r=>{r.onclick=()=>W.switchTab(r.dataset.tab)});const n=document.getElementById("screenContent"),a=R.screen,i=()=>a==="home"?Ht(n,W):a==="all-modules"?va(n,W):a==="dashboard"?ga(n,W):a==="pay"?ha(n,W):a==="settings"?wa(n,W):a==="help-center"?Ta(n,W):a==="invoice-create"?Va(n,W,R.params):a==="invoices"?Vt(n,W,"all"):a==="retail"?Vt(n,W,"retail"):a==="quotations"?Fa(n,W):a==="quotation-create"?Xa(n,W,R.params):a==="einvoice-setup"?ma(n,W):a==="eway-setup"?ba(n,W):a==="autosync-sync"?fa(n,W):a==="autosync-integration"?ya(n,W):a==="payment-receipts"?Qt(n,W,"customer","Payment Receipts"):a==="receipt-create"?Yt(n,W):a==="payment-made-create"?Yt(n,W,{partyType:"supplier"}):a==="payments-made"?Qt(n,W,"supplier","Payment Made"):a==="sales-orders"?Wa(n,W):a==="purchases"?si(n,W):a==="purchase-orders"?ri(n,W):a==="vendor-refund-vouchers"?ci(n,W):a==="expenses"?pi(n,W):a==="inventory"?mi(n,W):a==="ledgers"?bi(n,W):a==="masters"?fi(n,W):a==="reports"?yi(n,W):a==="banking"?vi(n,W):a==="accounting"?gi(n,W):a==="digital-signature"?hi(n,W):a==="staff"?xi(n,W):a==="gst-filing"?wi(n,W):a==="tax-settings"?$i(n,W):a==="restore-deleted"?_i(n,W):on[a]?Ha(n,W,on[a]):Ht(n,W),l=Ae;Ae=null,Promise.resolve(i()).then(()=>{l!==null&&(window.scrollTo(0,l),setTimeout(()=>window.scrollTo(0,l),120))}).catch(r=>{if(C((r==null?void 0:r.message)||"Failed to load screen"),!n)return;n.innerHTML=`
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
      </div>`;const u=document.getElementById("errBackBtn"),c=document.getElementById("errBack2Btn"),o=document.getElementById("errRetryBtn");u&&(u.onclick=()=>W.back()),c&&(c.onclick=()=>W.back()),o&&(o.onclick=()=>ve())})}async function Si(){if(!document.getElementById("nbToast")){const t=document.createElement("div");t.id="nbToast",t.className="toast",document.body.appendChild(t)}}async function Ei(){Re&&!Re.innerHTML.trim()&&(Re.innerHTML='<div style="min-height:100vh;background:#171022;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center"><div style="width:68px;height:68px;border-radius:18px;background:#f5c518;color:#171022;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:26px;margin-bottom:14px">NB</div><div style="font-size:20px;font-weight:800">Free Invoice by Nest Books</div><div style="font-size:12.5px;color:#f5c518;margin-top:4px;font-weight:600">GST Invoice Manager</div></div>'),await Si(),await Fn(),/^http:\/\/192\.168\.1\.16:4173$/i.test(V.serverUrl||"")&&(V.serverUrl="https://nstbooks.flybirdmedia.online",await ie.setServerUrl(V.serverUrl)),V.onUnauthorized=()=>{C("Session expired — sign in again"),Ke()},V.onNetworkChange=()=>{R.boot&&ve()};try{await Ot.setStyle({style:xt.Light}),await Ot.setBackgroundColor({color:"#F5C518"})}catch{}try{ht.addListener("appStateChange",async({isActive:t})=>{if(t&&V.token&&R.boot)try{R.boot=await A("/api/bootstrap",{timeoutMs:8e3}),ve()}catch{}}),ht.addListener("backButton",()=>{W.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{Lt.hide().catch(()=>{})},350),V.token)try{R.boot=await A("/api/bootstrap",{timeoutMs:8e3}),ve()}catch(t){C((t==null?void 0:t.message)||"Please sign in"),Ke()}else Ke();try{await Lt.hide()}catch{}}Ei();export{Mt as E,St as W,ge as _,Dn as b};
