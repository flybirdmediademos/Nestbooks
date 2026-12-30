(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const d of s)if(d.type==="childList")for(const c of d.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function a(s){const d={};return s.integrity&&(d.integrity=s.integrity),s.referrerPolicy&&(d.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?d.credentials="include":s.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function o(s){if(s.ep)return;s.ep=!0;const d=a(s);fetch(s.href,d)}})();const Wn="modulepreload",Vn=function(n,e){return new URL(n,e).href},sn={},Ie=function(e,a,o){let s=Promise.resolve();if(a&&a.length>0){const c=document.getElementsByTagName("link"),m=document.querySelector("meta[property=csp-nonce]"),p=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));s=Promise.allSettled(a.map(l=>{if(l=Vn(l,o),l in sn)return;sn[l]=!0;const b=l.endsWith(".css"),u=b?'[rel="stylesheet"]':"";if(!!o)for(let f=c.length-1;f>=0;f--){const i=c[f];if(i.href===l&&(!b||i.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const g=document.createElement("link");if(g.rel=b?"stylesheet":Wn,b||(g.as="script"),g.crossOrigin="",g.href=l,p&&g.setAttribute("nonce",p),document.head.appendChild(g),b)return new Promise((f,i)=>{g.addEventListener("load",f),g.addEventListener("error",()=>i(new Error(`Unable to preload CSS for ${l}`)))})}))}function d(c){const m=new Event("vite:preloadError",{cancelable:!0});if(m.payload=c,window.dispatchEvent(m),!m.defaultPrevented)throw c}return s.then(c=>{for(const m of c||[])m.status==="rejected"&&d(m.reason);return e().catch(d)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Jn=n=>{const e=new Map;e.set("web",{name:"web"});const a=n.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},o=(d,c)=>{a.platforms.set(d,c)},s=d=>{a.platforms.has(d)&&(a.currentPlatform=a.platforms.get(d))};return a.addPlatform=o,a.setPlatform=s,a},Qn=n=>n.CapacitorPlatforms=Jn(n),Nn=Qn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Nn.addPlatform;Nn.setPlatform;var Ye;(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(Ye||(Ye={}));class Qe extends Error{constructor(e,a,o){super(e),this.message=e,this.code=a,this.data=o}}const Yn=n=>{var e,a;return n!=null&&n.androidBridge?"android":!((a=(e=n==null?void 0:n.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||a===void 0)&&a.bridge?"ios":"web"},Zn=n=>{var e,a,o,s,d;const c=n.CapacitorCustomPlatform||null,m=n.Capacitor||{},p=m.Plugins=m.Plugins||{},l=n.CapacitorPlatforms,b=()=>c!==null?c.name:Yn(n),u=((e=l==null?void 0:l.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||b,v=()=>u()!=="web",g=((a=l==null?void 0:l.currentPlatform)===null||a===void 0?void 0:a.isNativePlatform)||v,f=E=>{const x=$.get(E);return!!(x!=null&&x.platforms.has(u())||h(E))},i=((o=l==null?void 0:l.currentPlatform)===null||o===void 0?void 0:o.isPluginAvailable)||f,y=E=>{var x;return(x=m.PluginHeaders)===null||x===void 0?void 0:x.find(w=>w.name===E)},h=((s=l==null?void 0:l.currentPlatform)===null||s===void 0?void 0:s.getPluginHeader)||y,S=E=>n.console.error(E),_=(E,x,w)=>Promise.reject(`${w} does not have an implementation of "${x}".`),$=new Map,D=(E,x={})=>{const w=$.get(E);if(w)return console.warn(`Capacitor plugin "${E}" already registered. Cannot register plugins twice.`),w.proxy;const k=u(),z=h(E);let P;const L=async()=>(!P&&k in x?P=typeof x[k]=="function"?P=await x[k]():P=x[k]:c!==null&&!P&&"web"in x&&(P=typeof x.web=="function"?P=await x.web():P=x.web),P),N=(W,J)=>{var V,X;if(z){const U=z==null?void 0:z.methods.find(te=>J===te.name);if(U)return U.rtype==="promise"?te=>m.nativePromise(E,J.toString(),te):(te,fe)=>m.nativeCallback(E,J.toString(),te,fe);if(W)return(V=W[J])===null||V===void 0?void 0:V.bind(W)}else{if(W)return(X=W[J])===null||X===void 0?void 0:X.bind(W);throw new Qe(`"${E}" plugin is not implemented on ${k}`,Ye.Unimplemented)}},O=W=>{let J;const V=(...X)=>{const U=L().then(te=>{const fe=N(te,W);if(fe){const de=fe(...X);return J=de==null?void 0:de.remove,de}else throw new Qe(`"${E}.${W}()" is not implemented on ${k}`,Ye.Unimplemented)});return W==="addListener"&&(U.remove=async()=>J()),U};return V.toString=()=>`${W.toString()}() { [capacitor code] }`,Object.defineProperty(V,"name",{value:W,writable:!1,configurable:!1}),V},G=O("addListener"),I=O("removeListener"),B=(W,J)=>{const V=G({eventName:W},J),X=async()=>{const te=await V;I({eventName:W,callbackId:te},J)},U=new Promise(te=>V.then(()=>te({remove:X})));return U.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await X()},U},j=new Proxy({},{get(W,J){switch(J){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return z?B:G;case"removeListener":return I;default:return O(J)}}});return p[E]=j,$.set(E,{name:E,proxy:j,platforms:new Set([...Object.keys(x),...z?[k]:[]])}),j},T=((d=l==null?void 0:l.currentPlatform)===null||d===void 0?void 0:d.registerPlugin)||D;return m.convertFileSrc||(m.convertFileSrc=E=>E),m.getPlatform=u,m.handleError=S,m.isNativePlatform=g,m.isPluginAvailable=i,m.pluginMethodNoop=_,m.registerPlugin=T,m.Exception=Qe,m.DEBUG=!!m.DEBUG,m.isLoggingEnabled=!!m.isLoggingEnabled,m.platform=m.getPlatform(),m.isNative=m.isNativePlatform(),m},Kn=n=>n.Capacitor=Zn(n),bt=Kn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),_e=bt.registerPlugin;bt.Plugins;class jt{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,a){let o=!1;this.listeners[e]||(this.listeners[e]=[],o=!0),this.listeners[e].push(a);const d=this.windowListeners[e];d&&!d.registered&&this.addWindowListener(d),o&&this.sendRetainedArgumentsForEvent(e);const c=async()=>this.removeListener(e,a);return Promise.resolve({remove:c})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,a,o){const s=this.listeners[e];if(!s){if(o){let d=this.retainedEventArguments[e];d||(d=[]),d.push(a),this.retainedEventArguments[e]=d}return}s.forEach(d=>d(a))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,a){this.windowListeners[a]={registered:!1,windowEventName:e,pluginEventName:a,handler:o=>{this.notifyListeners(a,o)}}}unimplemented(e="not implemented"){return new bt.Exception(e,Ye.Unimplemented)}unavailable(e="not available"){return new bt.Exception(e,Ye.Unavailable)}async removeListener(e,a){const o=this.listeners[e];if(!o)return;const s=o.indexOf(a);this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const a=this.retainedEventArguments[e];a&&(delete this.retainedEventArguments[e],a.forEach(o=>{this.notifyListeners(e,o)}))}}const ln=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),rn=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Xn extends jt{async getCookies(){const e=document.cookie,a={};return e.split(";").forEach(o=>{if(o.length<=0)return;let[s,d]=o.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=rn(s).trim(),d=rn(d).trim(),a[s]=d}),a}async setCookie(e){try{const a=ln(e.key),o=ln(e.value),s=`; expires=${(e.expires||"").replace("expires=","")}`,d=(e.path||"/").replace("path=",""),c=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${a}=${o||""}${s}; path=${d}; ${c};`}catch(a){return Promise.reject(a)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(a){return Promise.reject(a)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const a of e)document.cookie=a.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}_e("CapacitorCookies",{web:()=>new Xn});const ea=async n=>new Promise((e,a)=>{const o=new FileReader;o.onload=()=>{const s=o.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},o.onerror=s=>a(s),o.readAsDataURL(n)}),ta=(n={})=>{const e=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,d,c)=>(s[d]=n[e[c]],s),{})},na=(n,e=!0)=>n?Object.entries(n).reduce((o,s)=>{const[d,c]=s;let m,p;return Array.isArray(c)?(p="",c.forEach(l=>{m=e?encodeURIComponent(l):l,p+=`${d}=${m}&`}),p.slice(0,-1)):(m=e?encodeURIComponent(c):c,p=`${d}=${m}`),`${o}&${p}`},"").substr(1):null,aa=(n,e={})=>{const a=Object.assign({method:n.method||"GET",headers:n.headers},e),s=ta(n.headers)["content-type"]||"";if(typeof n.data=="string")a.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){const d=new URLSearchParams;for(const[c,m]of Object.entries(n.data||{}))d.set(c,m);a.body=d.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){const d=new FormData;if(n.data instanceof FormData)n.data.forEach((m,p)=>{d.append(p,m)});else for(const m of Object.keys(n.data))d.append(m,n.data[m]);a.body=d;const c=new Headers(a.headers);c.delete("content-type"),a.headers=c}else(s.includes("application/json")||typeof n.data=="object")&&(a.body=JSON.stringify(n.data));return a};class ia extends jt{async request(e){const a=aa(e,e.webFetchExtra),o=na(e.params,e.shouldEncodeUrlParams),s=o?`${e.url}?${o}`:e.url,d=await fetch(s,a),c=d.headers.get("content-type")||"";let{responseType:m="text"}=d.ok?e:{};c.includes("application/json")&&(m="json");let p,l;switch(m){case"arraybuffer":case"blob":l=await d.blob(),p=await ea(l);break;case"json":p=await d.json();break;case"document":case"text":default:p=await d.text()}const b={};return d.headers.forEach((u,v)=>{b[v]=u}),{data:p,headers:b,status:d.status,url:d.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}_e("CapacitorHttp",{web:()=>new ia});const Tt=_e("App",{web:()=>Ie(()=>import("./web-B_v06mij.js"),[],import.meta.url).then(n=>new n.AppWeb)}),dn=_e("SplashScreen",{web:()=>Ie(()=>import("./web--T62x-8l.js"),[],import.meta.url).then(n=>new n.SplashScreenWeb)});var Dt;(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Dt||(Dt={}));var cn;(function(n){n.None="NONE",n.Slide="SLIDE",n.Fade="FADE"})(cn||(cn={}));const pn=_e("StatusBar"),un=_e("Network",{web:()=>Ie(()=>import("./web-Dze8IeZ4.js"),[],import.meta.url).then(n=>new n.NetworkWeb)}),Mt=_e("Preferences",{web:()=>Ie(()=>import("./web-B_v5jRkI.js"),[],import.meta.url).then(n=>new n.PreferencesWeb)});async function lt(n,e){const a=e==null?"":String(e);try{await Mt.set({key:n,value:a})}catch{localStorage.setItem(n,a)}}async function rt(n,e=""){try{const{value:a}=await Mt.get({key:n});return a??e}catch{return localStorage.getItem(n)??e}}async function oa(n){try{await Mt.remove({key:n})}catch{localStorage.removeItem(n)}}function Ut(){var n,e;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((e=(n=window.Capacitor)==null?void 0:n.isNativePlatform)!=null&&e.call(n))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const pe={getServerUrl:()=>rt("nb_server_url",Ut()),setServerUrl:n=>lt("nb_server_url",String(n||"").trim().replace(/\/+$/,"")),getToken:()=>rt("nb_auth_token",""),setToken:n=>lt("nb_auth_token",n),clearToken:()=>oa("nb_auth_token"),getBusinessId:()=>rt("nb_business_id",""),setBusinessId:n=>lt("nb_business_id",n?String(n):""),getLastIdentifier:()=>rt("nb_last_identifier",""),setLastIdentifier:n=>lt("nb_last_identifier",n||"")},ee={serverUrl:Ut(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function sa(){ee.serverUrl=await pe.getServerUrl(),ee.token=await pe.getToken(),ee.businessId=await pe.getBusinessId();try{const n=await un.getStatus();ee.online=!!n.connected,un.addListener("networkStatusChange",e=>{ee.online=!!e.connected,ee.onNetworkChange&&ee.onNetworkChange(ee.online)})}catch{ee.online=typeof navigator<"u"?navigator.onLine:!0}}function Le(n){return n?/^https?:\/\/|^data:/i.test(n)?n:`${ee.serverUrl}${n.startsWith("/")?"":"/"}${n}`:""}async function A(n,e={}){const a=ee.serverUrl||Ut(),o={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...e.headers||{}};ee.token&&(o.Authorization=`Bearer ${ee.token}`),ee.businessId&&(o["X-Business-Id"]=String(ee.businessId));const s=Number(e.timeoutMs||15e3),d=new AbortController,c=setTimeout(()=>d.abort(),s);let m;try{m=await fetch(`${a}${n}`,{cache:"no-store",...e,headers:o,signal:d.signal})}catch(l){throw(l==null?void 0:l.name)==="AbortError"?new Error(`Server timed out (${a}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${a}). Check internet or Server URL.`)}finally{clearTimeout(c)}const p=await m.json().catch(()=>({}));if(m.status===401&&!e.skipAuthRedirect)throw ee.token="",await pe.clearToken(),ee.onUnauthorized&&ee.onUnauthorized(),new Error(p.error||"Session expired. Please sign in again.");if(!m.ok)throw new Error(p.error||`Request failed (${m.status})`);return p}async function la(n){const e=String(n||"").trim().replace(/\/+$/,""),a=new AbortController,o=setTimeout(()=>a.abort(),1e4);try{const s=await fetch(`${e}/api/health`,{headers:{"X-Client-Platform":"android"},signal:a.signal});if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.json()}catch(s){throw(s==null?void 0:s.name)==="AbortError"?new Error("Connection timed out (10s)"):s}finally{clearTimeout(o)}}const ft="1.0.13",xe={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},ra=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],Se=["Andhra Pradesh","Andhra Pradesh (New)","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Lakshadweep","Puducherry"],kt=["PCS","NOS","BLOCKS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],at=[0,5,12,18,28],da=_e("Browser",{web:()=>Ie(()=>import("./web-CLSCZpUP.js"),[],import.meta.url).then(n=>new n.BrowserWeb)}),ca=_e("Share",{web:()=>Ie(()=>import("./web-BgUlHztH.js"),[],import.meta.url).then(n=>new n.ShareWeb)});var zt;(function(n){n.Documents="DOCUMENTS",n.Data="DATA",n.Library="LIBRARY",n.Cache="CACHE",n.External="EXTERNAL",n.ExternalStorage="EXTERNAL_STORAGE"})(zt||(zt={}));var mn;(function(n){n.UTF8="utf8",n.ASCII="ascii",n.UTF16="utf16"})(mn||(mn={}));const pa=_e("Filesystem",{web:()=>Ie(()=>import("./web-COHjVRwJ.js"),[],import.meta.url).then(n=>new n.FilesystemWeb)});var Fe;(function(n){n.Prompt="PROMPT",n.Camera="CAMERA",n.Photos="PHOTOS"})(Fe||(Fe={}));var Xe;(function(n){n.Rear="REAR",n.Front="FRONT"})(Xe||(Xe={}));var qt;(function(n){n.Uri="uri",n.Base64="base64",n.DataUrl="dataUrl"})(qt||(qt={}));class Cn extends jt{async getPhoto(e){return new Promise(async(a,o)=>{if(e.webUseInput||e.source===Fe.Photos)this.fileInputExperience(e,a,o);else if(e.source===Fe.Prompt){let s=document.querySelector("pwa-action-sheet");s||(s=document.createElement("pwa-action-sheet"),document.body.appendChild(s)),s.header=e.promptLabelHeader||"Photo",s.cancelable=!1,s.options=[{title:e.promptLabelPhoto||"From Photos"},{title:e.promptLabelPicture||"Take Picture"}],s.addEventListener("onSelection",async d=>{d.detail===0?this.fileInputExperience(e,a,o):this.cameraExperience(e,a,o)})}else this.cameraExperience(e,a,o)})}async pickImages(e){return new Promise(async(a,o)=>{this.multipleFileInputExperience(a,o)})}async cameraExperience(e,a,o){if(customElements.get("pwa-camera-modal")){const s=document.createElement("pwa-camera-modal");s.facingMode=e.direction===Xe.Front?"user":"environment",document.body.appendChild(s);try{await s.componentOnReady(),s.addEventListener("onPhoto",async d=>{const c=d.detail;c===null?o(new Qe("User cancelled photos app")):c instanceof Error?o(c):a(await this._getCameraPhoto(c,e)),s.dismiss(),document.body.removeChild(s)}),s.present()}catch{this.fileInputExperience(e,a,o)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(e,a,o)}fileInputExperience(e,a,o){let s=document.querySelector("#_capacitor-camera-input");const d=()=>{var c;(c=s.parentNode)===null||c===void 0||c.removeChild(s)};s||(s=document.createElement("input"),s.id="_capacitor-camera-input",s.type="file",s.hidden=!0,document.body.appendChild(s),s.addEventListener("change",c=>{const m=s.files[0];let p="jpeg";if(m.type==="image/png"?p="png":m.type==="image/gif"&&(p="gif"),e.resultType==="dataUrl"||e.resultType==="base64"){const l=new FileReader;l.addEventListener("load",()=>{if(e.resultType==="dataUrl")a({dataUrl:l.result,format:p});else if(e.resultType==="base64"){const b=l.result.split(",")[1];a({base64String:b,format:p})}d()}),l.readAsDataURL(m)}else a({webPath:URL.createObjectURL(m),format:p}),d()}),s.addEventListener("cancel",c=>{o(new Qe("User cancelled photos app")),d()})),s.accept="image/*",s.capture=!0,e.source===Fe.Photos||e.source===Fe.Prompt?s.removeAttribute("capture"):e.direction===Xe.Front?s.capture="user":e.direction===Xe.Rear&&(s.capture="environment"),s.click()}multipleFileInputExperience(e,a){let o=document.querySelector("#_capacitor-camera-input-multiple");const s=()=>{var d;(d=o.parentNode)===null||d===void 0||d.removeChild(o)};o||(o=document.createElement("input"),o.id="_capacitor-camera-input-multiple",o.type="file",o.hidden=!0,o.multiple=!0,document.body.appendChild(o),o.addEventListener("change",d=>{const c=[];for(let m=0;m<o.files.length;m++){const p=o.files[m];let l="jpeg";p.type==="image/png"?l="png":p.type==="image/gif"&&(l="gif"),c.push({webPath:URL.createObjectURL(p),format:l})}e({photos:c}),s()}),o.addEventListener("cancel",d=>{a(new Qe("User cancelled photos app")),s()})),o.accept="image/*",o.click()}_getCameraPhoto(e,a){return new Promise((o,s)=>{const d=new FileReader,c=e.type.split("/")[1];a.resultType==="uri"?o({webPath:URL.createObjectURL(e),format:c,saved:!1}):(d.readAsDataURL(e),d.onloadend=()=>{const m=d.result;a.resultType==="dataUrl"?o({dataUrl:m,format:c,saved:!1}):o({base64String:m.split(",")[1],format:c,saved:!1})},d.onerror=m=>{s(m)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new Cn;const ua=_e("Camera",{web:()=>new Cn}),r=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Z=()=>new Date().toISOString().slice(0,10);function Re(n,e){const a=new Date(n||Z());return a.setDate(a.getDate()+Number(e||0)),a.toISOString().slice(0,10)}function q(n,e="₹"){const a=Number(n||0),o=a<0?"-":"",s=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(a));return`${o}${e}${s}`}function dt(n,e="₹"){const a=Number(n||0);return a===0?`${e}0`:q(a,e)}function Q(n){if(!n)return"-";const e=String(n).match(/^(\d{4})-(\d{2})-(\d{2})/);return e?`${e[3]}-${e[2]}-${e[1]}`:String(n)}function ke(n){const e=String(n||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(e)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(e)?"chip chip-cancelled":["draft"].includes(e)?"chip chip-draft":"chip chip-unpaid"}let bn;function C(n){const e=document.getElementById("nbToast");e&&(e.textContent=n,e.classList.add("show"),clearTimeout(bn),bn=setTimeout(()=>e.classList.remove("show"),2600))}function ie(n=3){return Array.from({length:n}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function R({title:n="",html:e="",center:a=!1,onOpen:o=null}){F();const s=document.createElement("div");s.id="nbSheetBackdrop",s.className=`sheet-backdrop ${a?"center":""}`,s.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${a?"":'<div class="sheet-handle"></div>'}
      ${n?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${r(n)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${e}</div>
    </div>`,s.addEventListener("click",c=>{c.target===s&&F()}),document.body.appendChild(s);const d=document.getElementById("nbSheetCloseBtn");return d&&(d.onclick=F),o&&o(s),s}function F(){const n=document.getElementById("nbSheetBackdrop");n&&n.remove()}function Oe({title:n,message:e,confirmLabel:a="Confirm",danger:o=!1}){return new Promise(s=>{R({title:n,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${r(e)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${o?"btn-danger":"btn-dark"}" id="nbConfirmOk">${r(a)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{F(),s(!1)},document.getElementById("nbConfirmOk").onclick=()=>{F(),s(!0)}}})})}async function we(n){var e;if(n)try{if(/^(tel:|mailto:|upi:|whatsapp:)/i.test(n)||/^https?:\/\/wa\.me\//i.test(n)){if((e=window.NestBooksNative)!=null&&e.openExternal){window.NestBooksNative.openExternal(n);return}if(!/^https?:/i.test(n)){window.location.href=n;return}}await da.open({url:n})}catch{window.open(n,"_blank")}}function ge(n,e="Nest Books Document"){var o;if((o=window.NestBooksNative)!=null&&o.printHtml){window.NestBooksNative.printHtml(n,e);return}const a=window.open("","_blank");a?(a.document.write(n),a.document.close(),setTimeout(()=>a.print(),300)):C("Print preview opened")}function Ee(n="invoice",e="",a=""){return`${([n,e,a].map(d=>String(d||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function Ne(n="",e=""){const a=String(n||e||"Customer").trim(),o=String(e||"Nest Books").trim();return`Hello ${a},

Here's the recent document you created with ${o} - GST Invoice Manager.`}async function ma(n){var d;const[{jsPDF:e},a]=await Promise.all([Ie(()=>import("./jspdf.es.min-BaaN122D.js").then(c=>c.j),[],import.meta.url),Ie(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),o=a.default||a,s=document.createElement("iframe");s.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(s);try{await new Promise(_=>{let $=!1;const D=()=>{$||($=!0,_())};s.onload=D;const T=s.contentDocument;T&&(T.open(),T.write(n),T.close()),setTimeout(D,180)});const c=s.contentDocument,m=Array.from((c==null?void 0:c.images)||[]);m.length&&await Promise.race([Promise.all(m.map(_=>_.complete?Promise.resolve():new Promise($=>{_.onload=$,_.onerror=$}))),new Promise(_=>setTimeout(_,1500))]),await new Promise(_=>setTimeout(_,60));const p=(c==null?void 0:c.querySelector(".sheet"))||(c==null?void 0:c.body),l=Math.max((p==null?void 0:p.scrollHeight)||1123,((d=c==null?void 0:c.body)==null?void 0:d.scrollHeight)||1123);s.style.height=`${l+40}px`;const b=await o(p,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:l+40}),u=new e({orientation:"portrait",unit:"pt",format:"a4"}),v=u.internal.pageSize.getWidth(),g=u.internal.pageSize.getHeight(),f=16,i=v-f*2,y=g-f*2,h=Math.floor(b.width*y/i);if(b.height<=Math.round(h*1.06)){const _=Math.min(1,h/b.height),$=i*_,D=b.height*i/b.width*_,T=f+(i-$)/2;u.addImage(b.toDataURL("image/jpeg",.94),"JPEG",T,f,$,D,void 0,"FAST")}else{let _=0,$=0;const D=Math.round(b.width*.03);for(;_<b.height;){const T=b.height-_;if($>0&&T<=D)break;const E=Math.min(h,T),x=document.createElement("canvas");x.width=b.width,x.height=E;const w=x.getContext("2d");w.fillStyle="#ffffff",w.fillRect(0,0,x.width,x.height),w.drawImage(b,0,_,b.width,E,0,0,b.width,E),$>0&&u.addPage();const k=E*i/b.width;u.addImage(x.toDataURL("image/jpeg",.94),"JPEG",f,f,i,k,void 0,"FAST"),_+=E,$+=1}}const S=u.output("datauristring");return String(S||"").split(",")[1]||""}finally{s.remove()}}function De(n,e,{showZoomToggle:a=!0,compact:o=!1,onHeightChange:s=null}={}){if(!n)return()=>{};const d=794;let c=!1,m=1100;n.innerHTML=`
    ${a?`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;padding:0 2px">
        <span style="font-size:11.5px;font-weight:600;color:#475569">A4 Print Preview</span>
        <div style="display:inline-flex;background:#cbd5e1;border-radius:999px;padding:2px;gap:2px">
          <button type="button" data-pzoom="fit" style="border:0;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;background:#171022;color:#fff">Fit Page</button>
          <button type="button" data-pzoom="full" style="border:0;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;background:transparent;color:#334155">100% Zoom</button>
        </div>
      </div>
    `:""}
    <div data-pdf-scroll style="width:100%;max-width:100%;min-width:0;box-sizing:border-box;${o?"overflow:hidden;":"flex:1;min-height:0;overflow:auto;"}">
      <div data-pdf-paper style="position:relative;width:100%;margin:${c?"0":"0 auto"};background:#fff;border-radius:${o?"4px":"6px"};box-shadow:${o?"none":"0 4px 16px rgba(15,23,42,0.14)"};overflow:hidden;">
        <iframe data-pdf-frame title="Document PDF Preview" scrolling="no" style="position:absolute;top:0;left:0;width:${d}px;height:${m}px;border:0;background:#fff;transform-origin:top left;pointer-events:none;"></iframe>
      </div>
    </div>`;const p=n.querySelector("[data-pdf-scroll]"),l=n.querySelector("[data-pdf-paper]"),b=n.querySelector("[data-pdf-frame]"),u=n.querySelector('[data-pzoom="fit"]'),v=n.querySelector('[data-pzoom="full"]');function g(){if(!l||!b||!n.isConnected)return;const y=(p==null?void 0:p.clientWidth)||n.clientWidth||(window.innerWidth||360)-24,h=Math.max(240,(window.innerWidth||y)-16),S=Math.max(240,o?y:Math.min(y,h)),_=c?1:Math.min(o?.48:1.05,S/d),$=Math.round(d*_),D=Math.round(m*_);b.style.height=`${m}px`,b.style.transform=`scale(${_})`,l.style.width=`${$}px`,l.style.height=`${D}px`,l.style.margin=$<=S?"0 auto":"0",u&&v&&(u.style.background=c?"transparent":"#171022",u.style.color=c?"#334155":"#fff",v.style.background=c?"#171022":"transparent",v.style.color=c?"#fff":"#334155"),s&&s(D)}b.onload=()=>{var y,h;try{const S=b.contentDocument,_=S==null?void 0:S.querySelector(".sheet");m=Math.max(980,Number(((y=S==null?void 0:S.documentElement)==null?void 0:y.scrollHeight)||0),Number(((h=S==null?void 0:S.body)==null?void 0:h.scrollHeight)||0),Number((_==null?void 0:_.scrollHeight)||0))+10}catch{}g()},u&&v&&(u.onclick=()=>{c=!1,g()},v.onclick=()=>{c=!0,g()}),b.srcdoc=e,g();const f=requestAnimationFrame(()=>g()),i=()=>g();return window.addEventListener("resize",i),()=>{cancelAnimationFrame(f),window.removeEventListener("resize",i)}}async function be({html:n,filename:e="invoice.pdf",title:a="Invoice PDF",text:o="",phone:s="",preferWhatsApp:d=!1}){var c,m,p,l;try{C("Generating PDF...");const b=e.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),u=await ma(n);if(!u)throw new Error("Empty PDF output");if(Number(((m=(c=window.NestBooksNative)==null?void 0:c.getBridgeVersion)==null?void 0:m.call(c))||0)>=2&&((p=window.NestBooksNative)!=null&&p.sharePdfBase64)){window.NestBooksNative.sharePdfBase64(u,b,o||"",s||"",!!d);return}try{const g=await pa.writeFile({path:b,data:u,directory:zt.Cache});await ca.share({title:a,text:o,url:g.uri,dialogTitle:d?"Send PDF via WhatsApp":a});return}catch(g){if(/cancel/i.test(String((g==null?void 0:g.message)||"")))return;if((l=window.NestBooksNative)!=null&&l.sharePdfBase64){window.NestBooksNative.sharePdfBase64(u,b,o||"","",!1);return}const f=atob(u),i=new Uint8Array(f.length);for(let _=0;_<f.length;_+=1)i[_]=f.charCodeAt(_);const y=new Blob([i],{type:"application/pdf"}),h=URL.createObjectURL(y),S=document.createElement("a");S.href=h,S.download=b,document.body.appendChild(S),S.click(),S.remove(),setTimeout(()=>URL.revokeObjectURL(h),5e3),d?yt(o||a,s):C(`Saved ${b}`)}}catch(b){C((b==null?void 0:b.message)||"Could not create PDF, sharing text instead"),d&&yt(o||a,s)}}function yt(n,e=""){const a=String(e||"").replace(/\D/g,""),o=a.length===10?`91${a}`:a,s=o?`https://wa.me/${o}?text=${encodeURIComponent(n)}`:`https://wa.me/?text=${encodeURIComponent(n)}`;we(s)}function Pn({to:n="",subject:e="",body:a=""}){const o=`mailto:${encodeURIComponent(n)}?subject=${encodeURIComponent(e)}&body=${encodeURIComponent(a)}`;we(o)}async function Me(){try{const n=await ua.getPhoto({quality:75,allowEditing:!1,resultType:qt.DataUrl,source:Fe.Prompt});return{dataBase64:n.dataUrl,filename:`photo_${Date.now()}.${n.format||"jpeg"}`}}catch{return new Promise(n=>{const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var s;const a=(s=e.files)==null?void 0:s[0];if(!a)return n(null);const o=new FileReader;o.onload=()=>n({dataBase64:o.result,filename:a.name}),o.readAsDataURL(a)},e.click()})}}function ze(n,e){if(!e||e==="all")return!0;if(!n)return!1;const a=String(n).slice(0,10),o=Z();return e==="today"?a===o:e==="month"?a.slice(0,7)===o.slice(0,7):e==="30d"?a>=Re(o,-30):!0}function vt({title:n="Select",items:e=[],labelFn:a=c=>c.name||"",subFn:o=()=>"",placeholder:s="Type to search...",onSelect:d}){const c=document.getElementById("nbPickerBackdrop");c&&c.remove();const m=document.createElement("div");m.id="nbPickerBackdrop",m.className="sheet-backdrop",m.style.zIndex="10002",m.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${r(n)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${r(s)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`,document.body.appendChild(m);const p=()=>m.remove();m.addEventListener("click",v=>{v.target===m&&p()}),document.getElementById("nbPickerCloseBtn").onclick=p;const l=document.getElementById("nbPickerList"),b=document.getElementById("nbPickerQuery");function u(v=""){const g=v.trim().toLowerCase(),f=e.filter(i=>g?`${a(i)} ${o(i)}`.toLowerCase().includes(g):!0).slice(0,60);l.innerHTML=f.length?f.map((i,y)=>`
        <button type="button" class="doc-card nb-pick-item" data-idx="${y}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${r(a(i))}</div>
          ${o(i)?`<div class="text-xs muted">${r(o(i))}</div>`:""}
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',l.querySelectorAll(".nb-pick-item").forEach(i=>{i.onclick=()=>{const y=f[Number(i.dataset.idx)];p(),y&&d&&d(y)}})}b.oninput=v=>u(v.target.value),u(""),setTimeout(()=>b.focus(),50)}const ba=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,fa=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,ya=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,va=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,ga=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,ha=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,xa=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,wa=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,_a=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,ka=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,$a=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,Ba=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,Sa=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,Ia=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,Ea=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Na=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Ca=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,Pa=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Aa=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Ta=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,Da=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,M={invoices:ba,retail:fa,quotation:ya,einvoice:va,eway:ga,autosync:ha,proforma:xa,receipts:wa,debitnote:_a,creditnote:ka,challan:$a,purchases:Ba,paymentsMade:Sa,digitalSign:Ia,inventory:Ea,ledgers:Na,reports:Ca,expenses:Pa,jobWork:Aa,payShop:Ta,payTax:Da};function gt(n,e){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${n}" alt="${e}"></div>`}function It(n,e){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${n}" alt="${e}"></div>`}function Et(n,e="#EFF6FF",a="#2563EB",o=""){return`<div class="tile-icon ${o}" style="background:${e};color:${a}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${n}</svg>
  </div>`}const ce={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'};function za(n,{onLoginSuccess:e}){let a="login";async function o(){const s=await pe.getLastIdentifier();n.innerHTML=`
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
                <button type="button" class="filter-chip ${a==="login"?"active":""}" id="tabLoginBtn">Sign In</button>
                <button type="button" class="filter-chip ${a==="register"?"active":""}" id="tabRegBtn">Create Account</button>
              </div>
              <button type="button" id="serverCfgBtn" class="text-xs fw-700" style="color:#2563eb;padding:6px 8px">⚙ Server</button>
            </div>

            ${a==="login"?`
              <form id="loginForm">
                <div class="field">
                  <label>Email or Mobile</label>
                  <input class="input" name="identifier" value="${r(s||"admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${r(ee.serverUrl)}</strong><br>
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
            Free Invoice by Nest Books v${ft} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{a="login",o()},document.getElementById("tabRegBtn").onclick=()=>{a="register",o()},document.getElementById("serverCfgBtn").onclick=()=>An(o);const d=document.getElementById("loginForm");d&&(d.onsubmit=async m=>{var l;m.preventDefault();const p=document.getElementById("loginSubmitBtn");p.disabled=!0,p.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(d).entries()),u=await A("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});ee.token=u.token,ee.businessId=String(((l=u.user)==null?void 0:l.business_id)||""),await pe.setToken(u.token),await pe.setBusinessId(ee.businessId),await pe.setLastIdentifier(b.identifier),C(`Welcome, ${u.user.name}`),await e()}catch(b){C(b.message)}finally{p.disabled=!1,p.textContent="Sign In to Nest Books"}});const c=document.getElementById("registerForm");c&&(c.onsubmit=async m=>{var l;m.preventDefault();const p=document.getElementById("regSubmitBtn");p.disabled=!0,p.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(c).entries()),u=await A("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});ee.token=u.token,ee.businessId=String(((l=u.user)==null?void 0:l.business_id)||""),await pe.setToken(u.token),await pe.setBusinessId(ee.businessId),await pe.setLastIdentifier(b.email||b.mobile),C("Account created"),await e()}catch(b){C(b.message)}finally{p.disabled=!1,p.textContent="Create Nest Books Account"}})}o()}function An(n=null){R({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${r(ee.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${ra.map(e=>`<button type="button" class="filter-chip srv-preset" data-url="${r(e.url)}">${r(e.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const e=document.getElementById("srvUrlInput"),a=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(o=>{o.onclick=()=>{e.value=o.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{a.textContent="Testing...";try{const o=await la(e.value);a.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${r(o.version||"1.0.0")})</span>`}catch(o){a.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${r(o.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const o=e.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(o))return C("Enter a valid http:// or https:// URL");ee.serverUrl=o,await pe.setServerUrl(o),F(),C("Server URL saved"),n&&n()}}})}function it(n,e="einvoice"){var o,s;const a=((s=(o=n.boot)==null?void 0:o.business)==null?void 0:s.id)||"1";return e==="eway"?`nb_eway_linked_${a}`:`nb_einvoice_linked_${a}`}function Tn(n){try{return!!localStorage.getItem(it(n,"einvoice"))}catch{return!1}}function Dn(n){try{return!!localStorage.getItem(it(n,"eway"))}catch{return!1}}function tt(){R({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{F(),we(xe.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{F(),we(xe.whatsappUrl)}}})}function zn(n,{title:e,targetScreen:a}){R({html:`
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${e}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${M.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${M.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{F(),n.navigate(a)}}})}function qn(n){zn(n,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Fn(n){zn(n,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function Ft(n,e,a,o){return`
    <form class="portal-login-form" data-suffix="${n}" style="width:100%;max-width:400px;background:#fff;border-radius:18px;padding:22px 18px 20px;box-shadow:0 10px 28px rgba(0,0,0,0.12);text-align:center;margin:0 auto">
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
        <input class="input p-gstin" value="${r(a)}" placeholder="GSTIN" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
      </div>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-user" value="${r(o)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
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
    </form>`}function Ln(n,e,a,o,s){document.getElementById("portalBackBtn").onclick=()=>e.back(),document.getElementById("portalHelpBtn").onclick=()=>tt(),n.querySelectorAll(".p-call-help").forEach(d=>{d.onclick=()=>tt()}),n.querySelectorAll(".p-toggle-pass").forEach(d=>{d.onclick=()=>{const c=d.parentElement.querySelector(".p-pass");c&&(c.type=c.type==="password"?"text":"password")}}),n.querySelectorAll(".portal-login-form").forEach(d=>{d.onsubmit=c=>{c.preventDefault();const m=d.querySelector(".p-gstin").value.trim().toUpperCase(),p=d.querySelector(".p-user").value.trim(),l=d.querySelector(".p-pass").value;if(m.length<15)return C("Enter a valid 15-character GSTIN");if(!p||!l)return C("Enter Username and Password");localStorage.setItem(it(e,a),JSON.stringify({gstin:m,username:p,linkedAt:new Date().toISOString()})),C(s),e.navigate(o)}})}function qa(n,e){var s;const a=((s=e.boot)==null?void 0:s.business)||{};let o={};try{o=JSON.parse(localStorage.getItem(it(e,"einvoice"))||"{}")}catch{o={}}n.innerHTML=`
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
        ${Ft("einv","E-Invoice System Login",o.gstin||a.gstin||"",o.username||"")}
      </div>
    </div>`,Ln(n,e,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function Fa(n,e){var d;const a=((d=e.boot)==null?void 0:d.business)||{};let o={};try{o=JSON.parse(localStorage.getItem(it(e,"eway"))||"{}")}catch{o={}}const s=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];n.innerHTML=`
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
        ${Ft("ewb1","E-way Bill System Login",o.gstin||a.gstin||"",o.username||"")}
      </div>

      <div style="padding:22px 18px 14px;text-align:center">
        <h2 style="margin:0 0 10px;font-size:23px;font-weight:700;color:#1e293b;border-bottom:1.5px solid #cbd5e1;padding-bottom:8px;display:inline-block">
          Demo E-Waybill
        </h2>
        <div style="font-size:15px;color:#475569;margin-bottom:12px">Authentic Portal E-Waybill</div>
        <div style="background:#fff;border:6px solid #e2e8f0;border-radius:14px;padding:12px;text-align:left;font-size:10px;color:#1e293b;box-shadow:0 4px 16px rgba(0,0,0,0.06);max-width:340px;margin:0 auto">
          <div class="flex-between" style="border-bottom:1px solid #cbd5e1;padding-bottom:6px;margin-bottom:6px">
            <div>
              <div style="font-weight:800">${r(a.gstin||"22AQRPA5730G1Z4")}</div>
              <div style="font-weight:700">${r(a.name||"NEST BOOKS ENTERPRISES")}</div>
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
          ${s.map(([c,m,p,l])=>`
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${l?`<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${l}</div>`:`<div style="width:54px;height:54px;border-radius:14px;background:${p};display:grid;place-items:center;font-size:28px">${c}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${m}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${Ft("ewb2","E-way Bill System Login",o.gstin||a.gstin||"",o.username||"")}
      </div>
    </div>`,Ln(n,e,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function Rn(n=""){return`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${n?`<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${r(n)}</div>`:""}
      </div>
    </div>`}function La(n,e){const a=[["✈","One-Click Invoice Sync","Share Invoices Instantly With Businesses On The Bharat Connect Network"],["🔄","Real-Time Status Updates","Track Delivery, Views, And Payment Status Automatically"],["🛡","Secure GST-Based Exchange","Verified GST Network Ensures Authentic Transactions"]];n.innerHTML=`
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
          ${Rn()}
          <h2 style="margin:6px 0 6px;font-size:18px;font-weight:700;color:#111827">Bharat Connect Sync</h2>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            Send Invoices Instantly and Sync Real-Time Status Updates
          </p>

          <div style="display:flex;flex-direction:column;gap:18px">
            ${a.map(([o,s,d])=>`
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${o}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${s}</div>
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>e.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>tt(),document.getElementById("bcSetupNowBtn").onclick=()=>e.navigate("autosync-integration")}function Ra(n,e){var m,p;const a=((m=e.boot)==null?void 0:m.business)||{},o=((p=e.boot)==null?void 0:p.current_user)||{},s=a.phone||o.mobile||o.email||"Business Account";n.innerHTML=`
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
          ${Rn("For Business")}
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
              ${r((a.name||"NB").slice(0,2).toUpperCase())}
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:#111827">${r(s)}</div>
              <div class="text-sm muted">${r(a.name||"Nest Books Business")}</div>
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>e.back(),document.getElementById("bcIntHelpBtn").onclick=()=>tt(),document.getElementById("bcTermsLink").onclick=l=>{l.preventDefault(),l.stopPropagation(),R({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>F()}})};const d=document.getElementById("bcAgreeChk"),c=document.getElementById("bcProceedBtn");d.onchange=()=>{c.disabled=!d.checked,c.style.opacity=d.checked?"1":"0.55"},c.onclick=async()=>{if(d.checked){c.disabled=!0,c.textContent="Connecting...";try{await A("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await e.reloadBoot(),C("Bharat Connect Autosync enabled"),e.navigate("tax-settings")}catch(l){C(l.message||"Could not enable Autosync"),c.disabled=!1,c.textContent="Proceed"}}}}async function fn(n,e){var m;const a=((m=e.boot)==null?void 0:m.business)||{},o=!!(a.gstin||"").trim(),s=[{label:"e-Invoice",screen:"module-einvoice",img:M.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:M.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:M.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:M.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:M.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:M.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:M.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:M.challan}],d=[{label:"Purchases",screen:"purchases",img:M.purchases},{label:"Payments Made",screen:"payments-made",img:M.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:M.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:M.inventory},{label:"Ledgers",screen:"ledgers",img:M.ledgers},{label:"Reports",screen:"reports",img:M.reports},{label:"Expenses",screen:"expenses",img:M.expenses},{label:"Job Work",screen:"module-job-work",img:M.jobWork,badge:"New"}];n.innerHTML=`
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${r(!a.name||a.name==="Nest Books"?"Free Invoice by Nest Books":a.name)}</span>
          </div>
          <div class="gst-status-pill ${o?"reg":"unreg"}">
            ${o?`GST · ${r(a.gstin)}`:"Unregistered"}
          </div>
        </button>

        <button type="button" class="header-create-link" id="topCreateInvBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ce.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${It(M.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${It(M.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${It(M.quotation,"Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${s.map(p=>`
            <button type="button" class="action-tile" data-nav="${p.screen}">
              ${p.badge?`<span class="badge-new">${p.badge}</span>`:""}
              ${gt(p.img,r(p.label))}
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
              ${gt(p.img,r(p.label))}
              <span class="tile-label">${r(p.label)}</span>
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
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ce.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `;const c=(p,l)=>{const b=n.querySelector(`#${p}`)||document.getElementById(p);b&&(b.onclick=l)};c("openDrawerBtn",()=>e.openDrawer()),c("openCompanySwitchBtn",()=>ht(e)),c("topCreateInvBtn",()=>e.navigate("invoice-create")),c("fabCreateInvBtn",()=>e.navigate("invoice-create")),c("homeApplyLoanBtn",()=>R({title:"Nest Books Capital",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Apply for working capital, salary advance, or small business loans with 100% digital verification.</p>
      <form id="loanReqForm">
        <div class="field"><label>Required Loan Amount (₹)</label><input class="input" type="number" name="amount" placeholder="e.g. 200000" required></div>
        <div class="field"><label>Business Contact Number</label><input class="input" type="tel" name="phone" value="${r(a.phone||"")}" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Request Callback</button>
      </form>`,onOpen:()=>{const p=document.getElementById("loanReqForm");p&&(p.onsubmit=l=>{l.preventDefault(),F(),C("Loan callback request submitted")})}})),n.querySelectorAll("[data-nav]").forEach(p=>{p.onclick=()=>{const l=p.dataset.nav;if(l==="module-einvoice"&&!Tn(e)){qn(e);return}if(l==="module-eway-bill"&&!Dn(e)){Fn(e);return}e.navigate(l)}})}function Oa(n,e){const a=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",M.invoices],["Retail Invoices","retail",M.retail],["Quotations","quotations",M.quotation],["Proforma Invoices","module-proforma",M.proforma],["Delivery Challans","module-delivery-challans",M.challan],["Payment Receipts","payment-receipts",M.receipts],["Credit Notes","module-credit-notes",M.creditnote],["Sales Debit Notes","module-sales-debit-note",M.debitnote],["Sales Orders","sales-orders",M.invoices],["e-Invoice","module-einvoice",M.einvoice],["e-Way Bills","module-eway-bill",M.eway],["Export Invoices","module-export-invoice",M.proforma],["Recurring Invoices","module-recurring-invoices",M.autosync],["Refund Vouchers","module-refund-vouchers",M.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",M.purchases],["Purchase Orders","purchase-orders",M.purchases],["Debit Notes","module-debit-notes",M.debitnote],["Payments Made","payments-made",M.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",M.paymentsMade],["Expenses","expenses",M.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",M.reports],["Inventory & Stock","inventory",M.inventory],["Party Ledgers","ledgers",M.ledgers],["Masters (Party & Item)","masters",M.retail],["Banking & Cash","banking",M.expenses],["Accounting","accounting",M.ledgers],["Financial Reports","reports",M.reports],["Job Work","module-job-work",M.jobWork],["Digital Signature","digital-signature",M.digitalSign],["Manage Staff","staff",M.paymentsMade],["GST Filing","gst-filing",M.einvoice],["Restore Deleted Docs","restore-deleted",M.autosync]]}];n.innerHTML=`
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${a.map(o=>`
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${r(o.title)}</h2>
          <div class="action-grid-3">
            ${o.items.map(([s,d,c])=>`
              <button type="button" class="action-tile" data-nav="${d}">
                ${gt(c,r(s))}
                <span class="tile-label">${r(s)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `,document.getElementById("backAllModBtn").onclick=()=>e.back(),n.querySelectorAll("[data-nav]").forEach(o=>{o.onclick=()=>{const s=o.dataset.nav;if(s==="module-einvoice"&&!Tn(e)){qn(e);return}if(s==="module-eway-bill"&&!Dn(e)){Fn(e);return}e.navigate(s)}})}function ht(n){var o,s,d;const e=((o=n.boot)==null?void 0:o.businesses)||[],a=(d=(s=n.boot)==null?void 0:s.business)==null?void 0:d.id;R({title:"Switch or Add Business",html:`
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${e.map(c=>`
          <button type="button" class="doc-card switch-biz-row" data-id="${c.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${c.id===a?"#171022":"#e5e7eb"}">
            <div>
              <div class="fw-700">${r(c.name)}</div>
              <div class="text-xs muted">${r(c.state||"India")} · ${c.gstin?r(c.gstin):"Unregistered"}</div>
            </div>
            ${c.id===a?'<span class="chip chip-paid">Active</span>':'<span class="text-xs fw-700" style="color:#2563eb">Select</span>'}
          </button>
        `).join("")}
      </div>
      <details>
        <summary style="font-weight:700;color:#2563eb;cursor:pointer;padding:6px 0">+ Create New Company</summary>
        <form id="addCompanyForm" style="margin-top:10px">
          <div class="field"><label>Business Name</label><input class="input" name="name" required></div>
          <div class="row-2">
            <div class="field"><label>State</label><select class="select" name="state">${Se.map(c=>`<option ${c==="Maharashtra"?"selected":""}>${r(c)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(m=>{m.onclick=async()=>{const p=Number(m.dataset.id);await A("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:p})}).catch(()=>{}),ee.businessId=String(p),await pe.setBusinessId(ee.businessId),F(),C("Switched active business"),await n.reloadBoot(),n.rerender()}});const c=document.getElementById("addCompanyForm");c&&(c.onsubmit=async m=>{m.preventDefault();const p=Object.fromEntries(new FormData(c).entries()),l=await A("/api/businesses",{method:"POST",body:JSON.stringify(p)});ee.businessId=String(l.id),await pe.setBusinessId(ee.businessId),F(),C("New business created"),await n.reloadBoot(),n.rerender()})}})}async function ja(n,e){let a="fy",o="sales",s="2026-04-01",d=Z();function c(b){a=b;const u=Z();b==="month"?(s=`${u.slice(0,7)}-01`,d=u):b==="30d"?(s=Re(u,-30),d=u):(s="2026-04-01",d=u),m()}async function m(){n.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${ie(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>e.back();try{const b=await A(`/api/dashboard?from=${encodeURIComponent(s)}&to=${encodeURIComponent(d)}`),u=b.kpis||{},v=b.trend||[];l(b,u,v)}catch(b){C(b.message)}}function p(b,u){const v=b.map(S=>Number(S[u]||0)),g=Math.max(1,...v),f=320,i=130,y=Math.max(12,Math.floor((f-24)/Math.max(1,b.length))-6),h=b.map((S,_)=>{const $=14+_*((f-28)/Math.max(1,b.length)),D=Math.max(3,Number(S[u]||0)/g*86),T=98-D,E=u==="sales"?"#f5c518":u==="purchases"?"#2563eb":u==="collections"?"#16a34a":"#ea580c";return`<rect x="${$.toFixed(1)}" y="${T.toFixed(1)}" width="${y}" height="${D.toFixed(1)}" rx="4" fill="${E}" />
              <text x="${($+y/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${r((S.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${f} ${i}" style="width:100%;height:140px;display:block">${h}</svg>`}function l(b,u,v){const g=b.outstanding_receivables||[],f=b.outstanding_payables||[],i=v.reduce((_,$)=>_+Number($.sales||0),0),y=v.reduce((_,$)=>_+Number($.purchases||0),0),h=v.reduce((_,$)=>_+Number($.collections||0),0),S=v.reduce((_,$)=>_+Number($.expenses||0),0);n.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>

      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="fy"?"active":""}" data-range="fy">Current FY</button>
          <button type="button" class="filter-chip ${a==="month"?"active":""}" data-range="month">This Month</button>
          <button type="button" class="filter-chip ${a==="30d"?"active":""}" data-range="30d">Last 30 Days</button>
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${Q(s)} → ${Q(d)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${q(u.receivables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${q(u.payables??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${q(u.cash_bank??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${q(u.gst_payable??0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${dt(u.sales??i)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${dt(u.purchases??y)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${dt(u.collections??h)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${dt(u.expenses??S)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(_=>`<button type="button" class="filter-chip ${o===_?"active":""}" data-trend="${_}">${_[0].toUpperCase()+_.slice(1)}</button>`).join("")}
          </div>
          ${v.length?p(v,o):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${g.length})</h2>
          ${g.length?g.slice(0,6).map(_=>`
            <div class="list-row">
              <div><div class="fw-700">${r(_.customer_name||_.number)}</div><div class="text-xs muted">${r(_.number)} · Due ${Q(_.due_date)}</div></div>
              <strong style="color:#16a34a">${q(_.balance??_.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${f.length})</h2>
          ${f.length?f.slice(0,6).map(_=>`
            <div class="list-row">
              <div><div class="fw-700">${r(_.supplier_name||_.number)}</div><div class="text-xs muted">${r(_.number)} · ${Q(_.purchase_date)}</div></div>
              <strong style="color:#dc2626">${q(_.balance??_.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>e.back(),document.getElementById("dashRefreshBtn").onclick=m,n.querySelectorAll("[data-range]").forEach(_=>{_.onclick=()=>c(_.dataset.range)}),n.querySelectorAll("[data-trend]").forEach(_=>{_.onclick=()=>{o=_.dataset.trend,l(b,u,v)}})}m()}async function Ma(n,e){let a="overview";async function o(){n.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${ie(4)}</div>`;try{const[d,c,m,p]=await Promise.all([A("/api/payments"),A("/api/invoices"),A("/api/purchases"),A("/api/dashboard")]);s(d,c,m,p)}catch(d){C(d.message)}}function s(d,c,m,p){var z,P,L;const l=((z=e.boot)==null?void 0:z.business)||{},b=d.filter(N=>N.party_type==="customer"),u=d.filter(N=>N.party_type==="supplier"),v=c.filter(N=>Number(N.grand_total)>Number(N.paid_amount||0)&&N.status!=="Cancelled"),g=m.filter(N=>Number(N.grand_total)>Number(N.paid_amount||0)),f=b.reduce((N,O)=>N+Number(O.amount||0),0),i=u.reduce((N,O)=>N+Number(O.amount||0),0),y=Number(((P=p==null?void 0:p.kpis)==null?void 0:P.gst_payable)??((L=p==null?void 0:p.cards)==null?void 0:L.gstToPay)??0),h=[["Credit Card Bill...","Business Card Bill",ce.wallet],["Mobile Prepaid","Prepaid Plans",ce.billPhonePre],["Mobile Postpaid","Monthly Postpaid",ce.billPhonePost],["FASTag","Fleet Tolls",ce.truck],["Electricity","Office Power Utility",ce.bulb],["Insurance (Health /...","Business & Health Cover",ce.shield],["DTH","TV Services",ce.dish],["Broadband Postpaid","Internet / Leased Line",ce.router]];n.innerHTML=`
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
        ${a==="overview"?`
          <div class="row-2">
            <button type="button" class="pay-feature-card" id="actBizPayBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Business<br>Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">Paid: ${q(i)}</div>
              </div>
              <img src="${M.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${q(y)}</div>
              </div>
              <img src="${M.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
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
              ${h.map(([N,O,G])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${r(N)}" data-desc="${r(O)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${G}</svg>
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
                <div class="text-xs muted">Received: ${q(f)} · Due: ${v.length} invoices</div>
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
                <div><div style="font-size:11px;font-weight:800;color:#111827">${r(l.name||"Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
                <span style="background:#f5c518;color:#111827;font-size:8px;font-weight:800;padding:3px 6px;border-radius:4px">+ Create</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${M.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${M.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${M.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${M.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${M.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${M.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${M.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
              </div>
            </div>
            <div style="font-size:17px;font-weight:800;color:#111827">Create an Invoice in 5 sec using</div>
            <div style="font-size:24px;font-weight:900;color:#78350f;margin:2px 0 12px">Nest Books</div>
            <button type="button" class="btn btn-dark" style="width:100%" id="promoCreateInvBtn">+ Create Invoice Now</button>
          </section>
        `:""}

        ${a==="history"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip active" data-tab="history">History (${d.length})</button>
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${v.length+g.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${d.length?d.map(N=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${r(N.party_name||"-")} <span class="chip ${N.party_type==="customer"?"chip-paid":"chip-unpaid"}">${N.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${Q(N.payment_date)} · ${r(N.payment_mode||N.mode||"Bank")} ${N.reference?`· Ref: ${r(N.reference)}`:""}</div>
                </div>
                <strong style="color:${N.party_type==="customer"?"#16a34a":"#dc2626"}">${q(N.amount)}</strong>
              </div>
            `).join(""):'<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>'}
          </section>
        `:""}

        ${a==="outstanding"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${d.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${v.length+g.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${v.length})</h2>
            ${v.length?v.map(N=>{const O=Number(N.grand_total)-Number(N.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${r(N.customer_name)}</div>
                    <div class="text-xs muted">${r(N.number)} · Total ${q(N.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${q(O)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${N.id}" data-cid="${N.customer_id}" data-due="${O}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${g.length})</h2>
            ${g.length?g.map(N=>{const O=Number(N.grand_total)-Number(N.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${r(N.supplier_name)}</div>
                    <div class="text-xs muted">${r(N.number)} · ${Q(N.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${q(O)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${N.supplier_id}" data-due="${O}" data-id="${N.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>Ae("customer",{},o,e);const S=document.getElementById("payProfileBtn");S&&(S.onclick=()=>e.switchTab("settings")),n.querySelectorAll("[data-tab]").forEach(N=>{N.onclick=()=>{a=N.dataset.tab,s(d,c,m,p)}});const _=document.getElementById("openPayHistoryTab");_&&(_.onclick=()=>{a="history",s(d,c,m,p)});const $=document.getElementById("actBizPayBtn");$&&($.onclick=()=>Ae("supplier",{},o,e));const D=document.getElementById("actCollectBtn");D&&(D.onclick=()=>Ae("customer",{},o,e));const T=document.getElementById("actPayLinkBtn");T&&(T.onclick=()=>Ua(l,v));const E=document.getElementById("actTaxBtn");E&&(E.onclick=()=>e.navigate("gst-filing"));const x=document.getElementById("promoCreateInvBtn");x&&(x.onclick=()=>e.navigate("invoice-create"));const w=(N,O)=>{R({title:`${N} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${r(N)} (${r(O)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},k=document.getElementById("bbpsFeeInfoBtn");k&&(k.onclick=()=>w("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),n.querySelectorAll(".bbps-tile").forEach(N=>{N.onclick=()=>w(N.dataset.service,N.dataset.desc)}),n.querySelectorAll(".rec-inv-btn").forEach(N=>{N.onclick=()=>Ae("customer",{party_id:N.dataset.cid,document_id:N.dataset.id,amount:N.dataset.due},o,e)}),n.querySelectorAll(".pay-sup-btn").forEach(N=>{N.onclick=()=>Ae("supplier",{party_id:N.dataset.sid,document_id:N.dataset.id,amount:N.dataset.due},o,e)})}o()}function Ae(n,e={},a,o){var d,c;const s=n==="customer"?((d=o.boot)==null?void 0:d.customers)||[]:((c=o.boot)==null?void 0:c.suppliers)||[];R({title:n==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${n==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${s.map(m=>`<option value="${m.id}" ${String(m.id)===String(e.party_id||"")?"selected":""}>${r(m.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${r(e.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${Z()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const m=document.getElementById("nbRecordPayForm");m.onsubmit=async p=>{p.preventDefault();const l=Object.fromEntries(new FormData(m).entries());l.party_type=n,e.document_id&&(l.document_id=Number(e.document_id)),await A("/api/payments",{method:"POST",body:JSON.stringify(l)}),F(),C("Payment saved & synced"),a&&a()}}})}function Ua(n,e){const a=(n.upi_id||"").trim();R({title:"Share UPI Payment Request",html:a?`
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${r(a)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${e.map(o=>`<option value="${Number(o.grand_total)-Number(o.paid_amount||0)}" data-no="${r(o.number)}">${r(o.number)} · ${r(o.customer_name)} (${q(Number(o.grand_total)-Number(o.paid_amount||0))})</option>`).join("")}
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
    `,onOpen:()=>{const o=document.getElementById("closeUpiMissing");if(o){o.onclick=F;return}const s=document.getElementById("upiInvSel"),d=document.getElementById("upiAmtInput");s.onchange=()=>{s.value&&(d.value=Number(s.value).toFixed(2))};const c=()=>{const m=Number(d.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(a)}&pn=${encodeURIComponent(n.name||"Nest Books")}&am=${m}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!d.value)return C("Enter amount");const m=c();yt(`Hello, please pay ₹${d.value} to ${n.name} via UPI ID ${a}.
UPI Link: ${m}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!d.value)return C("Enter amount");we(c())}}})}const ct={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24","Dadra and Nagar Haveli and Daman and Diu":"26",Maharashtra:"27",Karnataka:"29",Goa:"30",Lakshadweep:"31",Kerala:"32","Tamil Nadu":"33",Puducherry:"34","Andaman and Nicobar Islands":"35",Telangana:"36","Andhra Pradesh":"37","Andhra Pradesh (New)":"37",Ladakh:"38"};function ae(n="",e=""){const a=String(e||"").trim().toUpperCase();if(/^\d{2}[A-Z0-9]{13}$/i.test(a)||/^\d{2}[A-Z]{5}/.test(a))return a.slice(0,2);const o=String(n||"").trim();if(!o)return"";if(ct[o])return ct[o];const s=o.replace(/\s*\(New\)$/i,"").trim(),d=Object.keys(ct).find(c=>c.toLowerCase()===o.toLowerCase()||c.toLowerCase()===s.toLowerCase());return d?ct[d]:""}function Ha(n=""){const e=String(n||"").trim().toUpperCase();return!e||/^(URP|UNREGISTERED)$/i.test(e)?!0:/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(e)}function Ga(n=""){const e=String(n||"").trim();return e?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e):!0}function Wa(n=""){const e=String(n||"").replace(/\D/g,"");return e?e.length>=9&&e.length<=15:!0}function Va(n=""){const e=String(n||"").trim();return e?/^\d{6}$/.test(e):!0}function Ht(n=""){const e=String(n||"").trim().toUpperCase();return e?/^[A-Z]{4}0[A-Z0-9]{6}$/.test(e):!0}function On(n={}){const e=[];return String(n.name||"").trim()||e.push("Company Name is required"),Ga(n.email)||e.push("Enter a valid Email address"),Wa(n.phone)||e.push("Enter a valid Mobile Number"),Va(n.pincode)||e.push("Pincode must be 6 digits"),Ha(n.gstin)||e.push("GSTIN format looks invalid (15 characters, e.g. 37EHFPK1342K1Z9)"),Ht(n.bank_ifsc)||e.push("IFSC format looks invalid (11 characters, e.g. UTIB0004121)"),e}function Gt({bank_account_holder:n="",bank_account_number:e="",bank_ifsc:a="",bank_name:o="",bank_branch:s=""}={}){const d=[];return n&&d.push(`Holder: ${n.trim()}`),e&&d.push(`Account: ${e.trim()}`),a&&d.push(`IFSC: ${a.trim().toUpperCase()}`),o&&d.push(`Bank: ${o.trim()}`),s&&d.push(`Branch: ${s.trim()}`),d.join(`
`)}function Te(n={}){const e=n.bank_details||n.bank||"",a=typeof e=="object"?"":String(e||""),o=s=>{const d=a.match(s);return d?d[1].trim():""};return{bank_account_holder:n.bank_account_holder||(typeof e=="object"?e.holder||"":o(/(?:Account\s*)?Holder(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||n.name||"",bank_account_number:n.bank_account_number||(typeof e=="object"?e.account_no||e.acc||"":o(/(?:Bank\s*)?(?:A\/C|Account(?:\s*No\.?| Number)?|Acc)[:\s-]+([A-Z0-9]+)/i))||"",bank_ifsc:n.bank_ifsc||(typeof e=="object"?e.ifsc||"":o(/(?:Bank\s*)?IFSC(?:\s*Code)?[:\s-]+([A-Z0-9]{11})/i))||"",bank_name:n.bank_name||(typeof e=="object"?e.bank_name||e.bank||"":o(/Bank(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||"",bank_branch:n.bank_branch||(typeof e=="object"?e.branch||"":o(/(?:Bank\s*)?Branch(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||""}}function yn(n){const e=Math.round(Math.abs(Number(n||0)));if(e===0)return"Zero Rupees Only";const a=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],o=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],s=u=>u<20?a[u]:`${o[Math.floor(u/10)]}${u%10?" "+a[u%10]:""}`,d=u=>{const v=Math.floor(u/100),g=u%100;return`${v?a[v]+" Hundred":""}${v&&g?" ":""}${g?s(g):""}`.trim()};let c=[];const m=Math.floor(e/1e7),p=Math.floor(e%1e7/1e5),l=Math.floor(e%1e5/1e3),b=e%1e3;return m&&c.push(`${s(m)} Crore`),p&&c.push(`${s(p)} Lakh`),l&&c.push(`${s(l)} Thousand`),b&&c.push(d(b)),`${c.join(" ")} Rupees Only`}function Ke(n){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(n||0))}function ve(n){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n||0))}function Ja(n){const e=Number(n||0),a=Math.round(e*100)%10!==0;return new Intl.NumberFormat("en-IN",{minimumFractionDigits:a?2:1,maximumFractionDigits:2}).format(e)}function Nt(n=""){return String(n||"").replace(/\s+/g," ").replace(/^((?:m\/s\.?\s*){2,})/i,"M/S. ").trim()}function Lt(n=""){return String(n||"").replace(/,{2,}/g,", ").replace(/\s*,\s*/g,", ").replace(/\s+/g," ").replace(/^,\s*/g,"").trim()}function Qa(n="",e="",a="",o=""){const s=Lt(n),d=s.toLowerCase(),c=[];return e&&!d.includes(String(e).trim().toLowerCase())&&c.push(String(e).trim()),a&&!d.includes(String(a).replace(/\s*\(New\)$/i,"").trim().toLowerCase())&&c.push(String(a).trim()),o&&!d.includes(String(o).trim())&&c.push(String(o).trim()),[s.replace(/,\s*$/,""),...c].filter(Boolean).join(", ")}function Ya(n={},e={},a={}){const s=(n.bank_account_holder||n.bank_account_number||n.bank_ifsc||n.bank_name||n.bank_branch?Te({...e,...n}):null)||Te(a.bank?{...e,bank_details:a.bank}:e);return{holder:s.bank_account_holder||e.name||"-",acc:s.bank_account_number||"-",ifsc:s.bank_ifsc||"-",bank:s.bank_name||"-",branch:s.bank_branch||"-"}}const Rt={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!1,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!1,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function Wt(){try{const n=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...Rt,...n}}catch{return{...Rt}}}function vn(n={}){const e={...Wt(),...n};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(e))}catch{}return e}const $t=[{key:"Classic",label:"Classic (Ref)",hdrBg:"#dbeafe",boxBdr:"1px solid #1e293b",previewLbl:"TAX INVOICE"},{key:"Clean",label:"Clean",hdrBg:"#fff",boxBdr:"none",previewLbl:"CLEAN"},{key:"Tally",label:"Tally",hdrBg:"#fff",boxBdr:"1px solid #111827",previewLbl:"TALLY GRID"},{key:"Detailed",label:"Detailed",hdrBg:"#dbeafe",boxBdr:"1px solid #1e3a8a",previewLbl:"DETAILED"}];function Vt(n=""){const e=String(n||"").trim().toLowerCase();return e==="clean"||e==="modern"?"Clean":e==="tally"||e==="latest"?"Tally":e==="detailed"?"Detailed":e==="minimal"?"Minimal":"Classic"}function Jt(n="Tax Invoice"){const e=String(n||"").toLowerCase();return e.includes("credit note")||e.includes("sales return")?"nb_cn_template":e.includes("purchase invoice")||e.includes("bill of supply")?"nb_pur_template":e.includes("quotation")?"nb_quotation_template":e.includes("debit note")||e.includes("purchase return")?"nb_dn_template":e.includes("challan")?"nb_dc_template":"nb_invoice_template"}function jn(){try{localStorage.getItem("nb_v13_tpl_init")||(localStorage.setItem("nb_invoice_template","Classic"),localStorage.setItem("nb_v13_tpl_init","1"))}catch{}}function ot(n="Tax Invoice"){jn();try{const e=Jt(n),a=localStorage.getItem(e)||localStorage.getItem("nb_invoice_template")||"Classic";return Vt(a)}catch{return"Classic"}}function Bt(n="Tax Invoice",e="Classic"){jn();const a=Vt(e);try{const o=Jt(n);localStorage.setItem(o,a),o==="nb_invoice_template"&&localStorage.setItem("nb_invoice_template",a)}catch{}return a}function Za(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...Rt}}function re(n,e={},a="Tax Invoice",o=""){var tn;const s=Wt(),c=(o?Vt(o):ot(a)).toLowerCase(),m=Le(e.logo_url),p=Le(n.signature_url||""),l=n.items||[],b=Number(n.igst_total||0)>0,u=l.reduce((ne,Be)=>ne+Number(Be.quantity||0),0),v=Number(n.cgst_total||0)+Number(n.sgst_total||0)+Number(n.igst_total||0),g=typeof n.extra_details=="object"&&n.extra_details?n.extra_details:(()=>{try{return typeof n.extra_details=="string"&&n.extra_details?JSON.parse(n.extra_details):{}}catch{return{}}})(),f=Ya(n,e,g),i=n.seller_state||e.state||"",y=n.seller_state_code||e.state_code||ae(i,e.gstin)||"-",h=n.billing_state||n.place_of_supply||n.customer_state||i||"",S=n.billing_state_code||n.place_of_supply_code||ae(h,n.customer_gstin)||"-",_=n.same_as_billing!==void 0?Number(n.same_as_billing)!==0:!0,$=Nt(!_&&n.consignee_name?n.consignee_name:n.customer_name||"-"),D=!_&&n.consignee_gstin!==void 0?n.consignee_gstin||"":n.customer_gstin||"",T=!_&&n.consignee_state?n.consignee_state:h,E=!_&&n.consignee_state_code?n.consignee_state_code:ae(T,D)||S,x=n.reverse_charge??g.reverse_charge??"No",w=n.challan_no??g.challan_no??"",k=n.vehicle_no??g.vehicle_no??"",z=n.supply_date||g.supply_date||n.invoice_date||n.quotation_date||"",P=n.place_of_supply||"",L=Nt(e.name||"Nest Books Business"),N=Qa(e.address||"",e.city||"",e.state||"",e.pincode||""),O=Nt(n.customer_name||"-"),G=Lt(n.billing_address||n.customer_address||"")||"-",I=_?G:Lt(n.shipping_address||n.customer_shipping_address||n.billing_address||n.customer_address||"")||"-",B=n.terms_conditions||e.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,j=String(B).split(/\r?\n/).filter(Boolean).map(ne=>`<div>${r(ne)}</div>`).join(""),W=Math.max(0,8-l.length),J=l.map((ne,Be)=>{const Ce=Number(ne.quantity||0),st=Number(ne.rate||0),Pe=Number(ne.gst_rate||0),qe=Number(ne.taxable_amount??Ce*st),Ge=Number(ne.cgst??(b?0:qe*Pe/200)),We=Number(ne.sgst??(b?0:qe*Pe/200)),ue=Number(ne.igst??(b?qe*Pe/100:0)),St=Number(ne.total??qe+Ge+We+ue);return`
      <tr>
        <td class="c">${Be+1}</td>
        <td class="prod-cell">${r(ne.product_name||ne.description||"Item")}${ne.description&&ne.product_name&&ne.description!==ne.product_name?`<br><span class="muted">${r(ne.description)}</span>`:""}</td>
        <td class="c">${r(ne.hsn_sac||"-")}</td>
        <td class="r num">${Ke(Ce)}</td>
        <td class="c">${r(ne.unit||"PCS")}</td>
        <td class="r num">${Ja(st)}</td>
        <td class="r num">${ve(qe)}</td>
        ${b?`
          <td class="c num">${Pe.toFixed(2)}%</td>
          <td class="r num">${ve(ue)}</td>
        `:`
          <td class="c num">${(Pe/2).toFixed(2)}%</td>
          <td class="r num">${ve(Ge)}</td>
          <td class="c num">${(Pe/2).toFixed(2)}%</td>
          <td class="r num">${ve(We)}</td>
        `}
        <td class="r num"><strong>${ve(St)}</strong></td>
      </tr>`}).join("")+Array.from({length:W}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${b?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),V=c==="tally",X=c==="clean",U=c==="detailed",te=c==="minimal";if((a==="Delivery Challan"||a==="Inward Delivery Challan")&&!V&&!X&&!U&&!te){const ne=l.map((ue,St)=>{const nn=Number(ue.quantity||0),an=Number(ue.rate||0),on=Number(ue.taxable_amount??nn*an),Gn=Number(ue.total??on);return`
        <tr>
          <td class="c">${St+1}</td>
          <td><strong>${r(ue.product_name||ue.description||"Item")}</strong>${ue.description&&ue.product_name&&ue.description!==ue.product_name?`<br><span class="muted">${r(ue.description)}</span>`:""}</td>
          <td class="c">${Ke(nn)}</td>
          <td class="c">${r(ue.unit||"")}</td>
          <td class="r">${ve(an)}</td>
          <td class="r">${ve(on)}</td>
          <td class="r"><strong>${ve(Gn)}</strong></td>
        </tr>`}).join(""),Be=Math.max(0,12-l.length),Ce=Array.from({length:Be}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),st=a.toUpperCase(),Pe=a==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",qe=a==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",Ge=Number(n.taxable_total??n.grand_total??0),We=Number(n.grand_total??Ge);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${r(a)} - ${r(n.number||"")}</title>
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
          <div class="hdr-sub">${r(N||i||"")}</div>
          <div class="hdr-contact">${e.phone?`Mobile: ${r(e.phone)}`:""}${e.email?` &nbsp;|&nbsp; Email: ${r(e.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${r(st)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${Pe}</span><strong>${r(n.number||"1")}</strong></div>
          <div class="meta-row"><span>${qe}</span><strong style="white-space:nowrap">${Q(n.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${r(i||"-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${r(O==="-"?"Cash Sale":O)}</div>
          ${G!=="-"?`<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${r(G)}</div>`:""}
          <span class="state-pill">State Code : ${r(S)}</span>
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
            <tbody>${ne}${Ce}</tbody>
            <tfoot>
              <tr>
                <td colspan="2" class="r">Total Quantity</td>
                <td class="c">${Ke(u)}</td>
                <td></td><td></td>
                <td class="r">${ve(Ge)}</td>
                <td class="r">${ve(We)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${r(yn(We))}</div>
            </div>
            ${s.show_terms?`<div class="terms-box"><div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>${j}</div>`:""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${ve(Ge)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${ve(We)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${r(L)}</div>
              </div>
              ${s.show_signature&&n.include_signature!==0&&p?`<img src="${r(p)}" alt="Signature" style="max-height:42px;margin:4px auto">`:'<div style="height:36px"></div>'}
              <div><div class="sig-line"></div><div>Authorised Signatory</div></div>
            </div>
          </div>
        </div>
      </div>
    </body></html>`}const de=V?"#f8fafc":"#cfe2f3",K=X||te?"#cbd5e1":"#111827",he=b?`<colgroup>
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
      </colgroup>`,ye=`
    @page { size: A4 portrait; margin: 8mm; }
    * { box-sizing: border-box; }
    html, body { background: #fff; margin: 0; padding: 0; width: 100%; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; padding: 14px; font-size: 10.5px; line-height: 1.38; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .sheet { border: ${X||te?"1px solid #cbd5e1":`1.2px solid ${K}`}; width: 100%; min-width: 730px; max-width: 766px; min-height: 1020px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; position: relative; }
    @media print {
      body { padding: 0; }
      .sheet { min-width: 0; max-width: none; min-height: auto; }
      tr { page-break-inside: avoid; break-inside: avoid; }
    }
    .nowrap { white-space: nowrap; }
    .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .top-banner { display: grid; grid-template-columns: ${m&&!X?"104px 1fr":X?m?"84px 1fr auto":"1fr auto":"1fr"}; align-items: center; padding: 10px 14px 9px; border-bottom: ${X?"2px solid #1e3a8a":`1.2px solid ${K}`}; gap: 10px; }
    .logo-wrap { width: 92px; height: 92px; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 88px; height: 88px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { text-align: ${X||U?"left":"center"}; min-width: 0; }
    .biz-name { font-size: 17px; font-weight: 800; color: #000; margin-bottom: 3px; letter-spacing: 0.2px; }
    .biz-line { font-size: 10.5px; font-weight: 700; color: #111827; line-height: 1.42; word-break: break-word; }
    .title-strip { position: relative; display: flex; align-items: center; justify-content: center; min-height: 46px; border-bottom: 1.2px solid ${K}; background: ${de}; }
    .title-main { font-size: 15px; font-weight: 800; letter-spacing: 0.6px; padding: 10px 8px; color: #000; text-align: center; }
    .copy-box { position: absolute; right: 0; top: 0; bottom: 0; width: 156px; border-left: 1.2px solid ${K}; background: ${V?"#fff":"#f4f8fc"}; font-size: 9px; display: flex; flex-direction: column; }
    .copy-row { flex: 1; display: flex; align-items: stretch; border-bottom: 1px solid ${K}; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 18px; border-right: 1px solid ${K}; display: inline-flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 800; color: #111827; flex-shrink: 0; }
    .copy-lbl { padding: 1px 6px; display: flex; align-items: center; font-weight: 500; color: #111827; white-space: nowrap; }
    .grid-2 { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-bottom: 1.2px solid ${K}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 0; position: relative; }
    .col-2 + .col-2 { border-left: 1.2px solid ${K}; }
    .col-pad { padding: 6px 8px; }
    .kv-row { display: flex; align-items: flex-start; margin-bottom: 3px; line-height: 1.38; font-size: 10.2px; }
    .kv-row:last-child { margin-bottom: 0; }
    .kv-k { width: 104px; flex-shrink: 0; white-space: nowrap; color: #111827; font-weight: 500; }
    .kv-k.narrow { width: 58px; }
    .kv-sep { width: 10px; flex-shrink: 0; text-align: center; font-weight: 600; color: #111827; }
    .kv-v { flex: 1; min-width: 0; font-weight: 600; color: #0f172a; word-break: break-word; overflow-wrap: anywhere; }
    .state-split { display: flex; align-items: stretch; justify-content: space-between; margin: 2px -8px -6px 0; min-height: 28px; }
    .state-main { flex: 1; display: flex; align-items: flex-start; padding-right: 6px; min-width: 0; font-size: 10.2px; }
    .state-code-box { width: 88px; flex-shrink: 0; border-top: 1px solid ${K}; border-left: 1px solid ${K}; padding: 2px 6px; font-size: 9.8px; display: flex; align-items: center; justify-content: space-between; gap: 4px; background: #fff; }
    .state-code-lbl { line-height: 1.1; color: #111827; font-weight: 500; }
    .state-code-val { font-weight: 700; white-space: nowrap; color: #000; }
    .subhead { background: ${de}; font-weight: 800; text-align: ${X?"left":"center"}; padding: 4px 8px; border-bottom: 1.2px solid ${K}; font-size: 10.5px; color: #000; }
    table.items { width: 100%; table-layout: fixed; border-collapse: collapse; flex: 1; }
    table.items th { background: ${V?"#f8fafc":de}; border: ${X?"none":`1px solid ${K}`}; border-bottom: 1.2px solid ${X?"#1e3a8a":K}; padding: 4px 3px; font-size: 9.5px; font-weight: 800; text-align: center; color: #000; line-height: 1.25; }
    table.items td { border-left: ${X?"none":`1px solid ${K}`}; border-right: ${X?"none":`1px solid ${K}`}; ${X?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 4px; vertical-align: top; font-size: 10px; color: #0f172a; }
    table.items td.prod-cell { word-break: break-word; overflow-wrap: anywhere; }
    ${U||!V&&!X?`table.items td:nth-child(7), table.items th:nth-child(7) { background: ${de}; }`:""}
    table.items tr.blank-row td { height: 24px; }
    table.items tfoot td { border-top: 1.2px solid ${K}; border-bottom: 1.2px solid ${K}; background: #f8fafc; font-weight: 800; padding: 5px 4px; font-size: 10px; color: #000; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 9.3px; }
    .bottom-wrap { margin-top: auto; border-top: 1.2px solid ${K}; }
    .mid-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${X?"none":`1.2px solid ${K}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .words-blk { padding: 7px 10px; border-bottom: 1.2px solid ${K}; text-align: center; }
    .bank-blk { padding: 6px 10px; }
    .bank-row { display: flex; justify-content: space-between; align-items: baseline; font-size: 10px; line-height: 1.48; gap: 10px; }
    .bank-k { color: #111827; font-weight: 500; white-space: nowrap; }
    .bank-v { font-weight: 600; color: #000; text-align: right; word-break: break-word; }
    .tot-line { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px; border-bottom: 1px solid ${K}; font-size: 10.2px; }
    .tot-line:last-child { border-bottom: none; }
    .tot-line.hi { background: ${V?"#f8fafc":de}; font-weight: 800; font-size: 10.5px; color: #000; }
    .tot-k { flex: 1; color: #0f172a; }
    .tot-sep { width: 12px; text-align: center; font-weight: 700; }
    .tot-v { min-width: 82px; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 700; }
    .footer-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-top: 1.2px solid ${K}; }
    .terms-cell { display: table-cell; width: 58%; vertical-align: top; border-right: ${X?"none":`1.2px solid ${K}`}; padding: 7px 10px; min-height: 108px; }
    .sign-cell { display: table-cell; width: 42%; vertical-align: top; padding: 7px 10px; text-align: center; }
    .sign-inner { min-height: 98px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-tbl { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .meta-cell { display: table-cell; width: 50%; border: 1px solid ${K}; padding: 4px 6px; font-size: 9.8px; vertical-align: top; word-break: break-word; }
  `;let se=`
    <div class="top-banner">
      ${m?`<div class="logo-wrap"><img src="${r(m)}" alt="Logo"></div>`:""}
      <div class="biz-center">
        <div class="biz-name">${r(L)}</div>
        ${N?`<div class="biz-line">${r(N)},</div>`:""}
        ${e.phone?`<div class="biz-line">${r(e.phone)},</div>`:""}
        ${e.email?`<div class="biz-line">${r(e.email)}</div>`:""}
        ${e.gstin?`<div class="biz-line">GSTIN : ${r(e.gstin)}</div>`:""}
      </div>
      ${X?`<div style="text-align:right;white-space:nowrap"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${r(a.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;V?se=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.2px solid ${K};letter-spacing:0.6px">${r(a.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2 col-pad">
          <div class="biz-name" style="font-size:15px">${r(L)}</div>
          ${N?`<div style="font-size:10px;color:#334155;margin-bottom:2px">${r(N)}</div>`:""}
          <div style="font-size:10px">${e.phone?r(e.phone):""}${e.email?` · ${r(e.email)}`:""}</div>
          ${e.gstin?`<div style="font-size:10px;margin-top:2px"><strong>GSTIN: ${r(e.gstin)}</strong> · State Code: ${r(y)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${r(O)}</div>
            <div style="font-size:10px;color:#334155">${r(G)}</div>
            <div style="font-size:10px;margin-top:2px">GSTIN: ${r(n.customer_gstin||"-")} · State: ${r(h||"-")} (${r(S)})</div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell"><strong>${a==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${r(n.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br><span class="nowrap">${Q(n.invoice_date||n.quotation_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${a==="Quotation"?"Valid Until":"Due Date"}</strong><br><span class="nowrap">${Q(n.valid_until||n.due_date||n.invoice_date)}</span></div><div class="meta-cell"><strong>Place of Supply</strong><br>${r(P||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${r(w||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${r(k||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${r(x)}</div><div class="meta-cell"><strong>Date of Supply</strong><br><span class="nowrap">${Q(z)}</span></div></div>
          </div>
        </div>
      </div>`:U&&(se=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.2px solid ${K};background:${de};letter-spacing:0.6px">${r(a.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2 col-pad">
          <div style="display:flex;gap:10px;align-items:center">
            ${m?`<div class="logo-wrap" style="flex-shrink:0;width:72px;height:72px"><img src="${r(m)}" alt="Logo" style="width:68px;height:68px"></div>`:""}
            <div style="min-width:0;flex:1">
              <div class="biz-name" style="font-size:15px">${r(L)}</div>
              ${N?`<div style="font-size:10px;color:#334155">${r(N)}</div>`:""}
              <div style="font-size:10px">${e.phone?r(e.phone):""}${e.email?` · ${r(e.email)}`:""}</div>
              ${e.gstin?`<div style="font-size:10px"><strong>GSTIN: ${r(e.gstin)}</strong> (Code: ${r(y)})</div>`:""}
            </div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>${a==="Quotation"?"Quotation No":"Invoice No."}</strong><br>${r(n.number||"-")}</div><div class="meta-cell" style="width:33%"><strong>Date</strong><br><span class="nowrap">${Q(n.invoice_date||n.quotation_date)}</span></div><div class="meta-cell" style="width:33%"><strong>Due / Valid</strong><br><span class="nowrap">${Q(n.valid_until||n.due_date||n.invoice_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Place of Supply</strong><br>${r(P||"-")}</div><div class="meta-cell" style="width:33%"><strong>Supply Date</strong><br><span class="nowrap">${Q(z)}</span></div><div class="meta-cell" style="width:33%"><strong>Rev. Charge</strong><br>${r(x)}</div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Challan No</strong><br>${r(w||"-")}</div><div class="meta-cell" style="width:33%"><strong>Vehicle No</strong><br>${r(k||"-")}</div><div class="meta-cell" style="width:33%"><strong>State Code</strong><br>${r(y)}</div></div>
          </div>
        </div>
      </div>`);const le=(ne,Be,Ce="")=>`
    <div class="kv-row">
      <span class="kv-k ${Ce}">${ne}</span>
      <span class="kv-sep">:</span>
      <span class="kv-v">${Be}</span>
    </div>`,He=(ne,Be,Ce)=>`
    <div class="state-split">
      <div class="state-main">
        <span class="kv-k ${ne}">State</span>
        <span class="kv-sep">:</span>
        <span class="kv-v">${r(Be||"-")}</span>
      </div>
      <div class="state-code-box">
        <span class="state-code-lbl">State<br>Code</span>
        <span class="state-code-val">: ${r(Ce||"-")}</span>
      </div>
    </div>`,Kt=Number(n.cash_discount||0),Xt=Number(n.additional_charges||0),en=Number(n.round_off||0);return`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${r(a)} - ${r(n.number||"")}</title>
<style>${ye}</style>
</head>
<body>
  <div class="sheet">
    ${s.show_watermark&&s.watermark?`<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${r(s.watermark)}</div>`:""}
    ${s.show_business_slogan&&s.business_slogan?`<div style="text-align:center;font-size:9.5px;color:#475569;padding:4px 8px;border-bottom:1px solid #e2e8f0">▲ ${r(s.business_slogan)}</div>`:""}
    ${s.show_header?se:""}

    ${!V&&!X&&!U?`
    <div class="title-strip">
      <div class="title-main">${r(a.toUpperCase())}</div>
      ${s.show_copy_box?`
      <div class="copy-box">
        <div class="copy-row"><span class="copy-chk">✓</span><span class="copy-lbl">Original for Recipient</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Duplicate for Transporter</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Triplicate for Supplier</span></div>
      </div>`:""}
    </div>

    <div class="grid-2">
      <div class="col-2 col-pad">
        ${le("Reverse Charge",r(x))}
        ${le(a==="Quotation"?"Quotation No.":"Invoice No.",r(n.number||"-"))}
        ${le(a==="Quotation"?"Quotation Date":"Invoice Date",`<span class="nowrap">${Q(n.invoice_date||n.quotation_date)}</span>`)}
        ${He("",i,y)}
      </div>
      <div class="col-2 col-pad">
        ${le(a==="Quotation"?"Valid Until":"Challan No.",a==="Quotation"?`<span class="nowrap">${Q(n.valid_until)}</span>`:r(w))}
        ${le("Vehicle No.",r(k))}
        ${le("Date of Supply",`<span class="nowrap">${Q(z)}</span>`)}
        ${le("Place of Supply",r(P))}
      </div>
    </div>
    `:""}

    ${X?`
    <div style="display:table;width:100%;table-layout:fixed;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div style="word-break:break-word"><strong>${r(O)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${r(G)}</div>
        <div style="font-size:10px;margin-top:2px">GSTIN: ${r(n.customer_gstin||"-")}</div>
        <div style="font-size:10px;margin-top:2px">State: ${r(h||"-")} (${r(S)})</div>
      </div>
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div style="word-break:break-word"><strong>${r($)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${r(I)}</div>
        <div style="font-size:10px;margin-top:2px">State: ${r(T||"-")} (${r(E)})</div>
      </div>
      <div style="display:table-cell;width:32%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        ${le("Number",r(n.number||"-"),"narrow")}
        ${le("Date",`<span class="nowrap">${Q(n.invoice_date||n.quotation_date)}</span>`,"narrow")}
        ${le("Supply",r(P||"-"),"narrow")}
      </div>
    </div>
    `:V?"":`
    <div class="grid-2">
      <div class="col-2">
        <div class="subhead">Details of Receiver | ${a==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div class="col-pad">
          ${le("Name",r(O),"narrow")}
          ${le("Address",r(G),"narrow")}
          ${le("GSTIN",r(n.customer_gstin||"-"),"narrow")}
          ${He("narrow",h,S)}
        </div>
      </div>
      <div class="col-2">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div class="col-pad">
          ${le("Name",r($),"narrow")}
          ${le("Address",r(I),"narrow")}
          ${le("GSTIN",r(D||"-"),"narrow")}
          ${He("narrow",T,E)}
        </div>
      </div>
    </div>
    `}

    <table class="items">
      ${he}
      <thead>
        <tr>
          <th rowspan="2">Sr.<br>No.</th>
          <th rowspan="2">Name of product</th>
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
      <tbody>${J}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r num">${Ke(u)}</td>
          <td colspan="2"></td>
          <td class="r num">${q(n.taxable_total)}</td>
          ${b?`
            <td></td><td class="r num">${q(n.igst_total)}</td>
          `:`
            <td></td><td class="r num">${q(n.cgst_total)}</td>
            <td></td><td class="r num">${q(n.sgst_total)}</td>
          `}
          <td class="r num">${q(n.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    ${V?`
    <table class="items" style="margin-top:4px;border-top:1.2px solid ${K};flex:0">
      <thead>
        <tr>
          <th>HSN/SAC</th><th>QTY</th><th>Taxable Value</th><th>CGST + SGST / IGST</th><th>Total Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c">${r(((tn=l[0])==null?void 0:tn.hsn_sac)||"-")}</td>
          <td class="r num">${Ke(u)}</td>
          <td class="r num">${q(n.taxable_total)}</td>
          <td class="r num">${b?`IGST ${q(n.igst_total)}`:`CGST ${q(n.cgst_total)} + SGST ${q(n.sgst_total)}`}</td>
          <td class="r num"><strong>${q(v)}</strong></td>
        </tr>
      </tbody>
    </table>
    `:""}

    <div class="bottom-wrap">
      <div class="mid-split">
        <div class="b-left">
          <div class="words-blk">
            <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
            <div style="font-size:11px;font-weight:500">${r(yn(n.grand_total))}</div>
          </div>
          ${s.show_bank_upi?`
          <div class="bank-blk">
            <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank Details</div>
            <div class="bank-row"><span class="bank-k">Account Holder Name :</span><span class="bank-v">${r(f.holder)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Account Number :</span><span class="bank-v">${r(f.acc)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank IFSC Code :</span><span class="bank-v">${r(f.ifsc)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Name :</span><span class="bank-v">${r(f.bank)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Branch Name :</span><span class="bank-v">${r(f.branch)}</span></div>
            ${e.upi_id?`<div class="bank-row"><span class="bank-k">UPI ID :</span><span class="bank-v">${r(e.upi_id)}</span></div>`:""}
          </div>`:""}
        </div>

        <div class="b-right">
          <div class="tot-line hi"><span class="tot-k">Total Amount Before Tax</span><span class="tot-sep">:</span><span class="tot-v">${q(n.taxable_total)}</span></div>
          ${b?`
            <div class="tot-line"><span class="tot-k">Add : IGST</span><span class="tot-sep">:</span><span class="tot-v">${q(n.igst_total)}</span></div>
          `:`
            <div class="tot-line"><span class="tot-k">Add : CGST</span><span class="tot-sep">:</span><span class="tot-v">${q(n.cgst_total)}</span></div>
            <div class="tot-line"><span class="tot-k">Add : SGST</span><span class="tot-sep">:</span><span class="tot-v">${q(n.sgst_total)}</span></div>
          `}
          ${Kt?`<div class="tot-line"><span class="tot-k">Less : Cash Discount</span><span class="tot-sep">:</span><span class="tot-v">-${q(Kt)}</span></div>`:""}
          ${Xt?`<div class="tot-line"><span class="tot-k">Add : Other Charges</span><span class="tot-sep">:</span><span class="tot-v">${q(Xt)}</span></div>`:""}
          <div class="tot-line hi"><span class="tot-k">Tax Amount : GST</span><span class="tot-sep">:</span><span class="tot-v">${q(v)}</span></div>
          ${en?`<div class="tot-line"><span class="tot-k">Round Off Value</span><span class="tot-sep">:</span><span class="tot-v">${q(en)}</span></div>`:""}
          <div class="tot-line hi"><span class="tot-k">Amount With Tax</span><span class="tot-sep">:</span><span class="tot-v">${q(n.grand_total)}</span></div>
        </div>
      </div>

      <div class="footer-split">
        <div class="terms-cell">
          ${s.show_terms?`
            <div style="font-weight:800;margin-bottom:4px">Terms And Conditions</div>
            <div style="font-size:10px;color:#111827;line-height:1.45">${j}</div>
            ${n.notes?`<div style="margin-top:4px;font-size:10px"><strong>Note:</strong> ${r(n.notes)}</div>`:""}
          `:""}
        </div>
        <div class="sign-cell">
          ${s.show_signature?`
          <div class="sign-inner">
            <div style="font-size:10px;font-weight:700">Certified that the particular given above are true and correct<br><span style="font-size:11.5px;font-weight:800">For, ${r(L)}</span></div>
            <div>${p?`<img src="${r(p)}" alt="Sign" style="max-height:46px;object-fit:contain">`:'<div style="height:36px"></div>'}</div>
            <div style="font-size:10px">Authorised Signatory${s.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
          </div>`:""}
        </div>
      </div>
    </div>
    ${s.show_bottom_slogan&&s.bottom_slogan?`<div style="text-align:center;font-size:9.5px;color:#475569;padding:5px 8px;border-top:1px solid #cbd5e1">${r(s.bottom_slogan)} &middot; Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}async function Ka(n,e){var c,m;const a=((c=e.boot)==null?void 0:c.business)||{},o=((m=e.boot)==null?void 0:m.current_user)||{},s=Le(a.logo_url),d=[["Invoices","invoice",M.invoices,""],["Quotations","quotation",M.quotation,""],["Purchases","purchase",M.purchases,""],["E-Invoices","einvoice",M.einvoice,"Setup"],["eWay Bills","ewaybill",M.eway,"Setup"],["Debit Note","debit-note",M.debitnote,""],["Credit Note","credit-note",M.creditnote,""],["Payment Receipts","payment-receipt",M.receipts,""],["Delivery Challan","delivery-challan",M.challan,""]];n.innerHTML=`
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${r(o.name||"Owner")} · ${r(o.role||"Owner")}</div>
        </div>
        <button type="button" class="btn btn-sm" style="background:#171022;color:#fff" id="switchCompSettingsBtn">Switch Company</button>
      </div>
    </div>

    <div class="settings-float-card">
      <div class="company-profile-top" style="justify-content:space-between">
        <div style="flex:1;min-width:0">
          <div style="font-size:17px;font-weight:800">${r(a.name||"My Company")}</div>
          <div class="text-xs muted">${a.gstin?`GSTIN: ${r(a.gstin)}`:"GST Unregistered"}</div>
          <div class="text-xs muted">${r(a.phone||"")} ${a.email?`· ${r(a.email)}`:""}</div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" style="background:#fef3c7;color:#92400e;min-height:30px;padding:4px 10px" id="addMoreBizBtn">+ Add More Details</button>
            <button type="button" class="btn btn-primary btn-sm" style="min-height:30px;padding:4px 10px" id="editBizProfileBtn">Edit Profile</button>
          </div>
        </div>
        <button type="button" class="company-logo-box" style="border-radius:50%;width:68px;height:68px" id="uploadLogoBtn">
          ${s?`<img src="${r(s)}" alt="${r(a.name||"Logo")}">`:'<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>'}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${r(a.address||"No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${r(o.email||o.mobile||"Account")})</span></span><span>›</span></button>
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
          ${d.map(([p,l,b,u])=>`
            <button type="button" class="action-tile doc-setting-tile" data-key="${l}" data-label="${r(p)}">
              ${u?`<span class="badge-new">${u}</span>`:""}
              ${gt(b,r(p))}
              <span class="tile-label">${r(p)}</span>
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
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${ft}</span></span><span class="chip chip-paid">Auto-Update</span></div>
        <button type="button" class="list-row" id="checkOtaUpdateBtn"><span class="list-row-left"><span class="row-icon">🔄</span><span>Check &amp; Refresh App Updates</span></span><span>›</span></button>
        <button type="button" class="btn btn-danger" style="width:100%;margin-top:10px" id="logoutAppBtn">Logout</button>
      </section>
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>ht(e),document.getElementById("setCompanyBtn").onclick=()=>ht(e),document.getElementById("editBizProfileBtn").onclick=()=>Ct(e),document.getElementById("addMoreBizBtn").onclick=()=>Ct(e,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const p=await Me();if(p)try{const l=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:p.dataBase64,folder:"logos",filename:p.filename})});await A("/api/business",{method:"PUT",body:JSON.stringify({...a,logo_url:l.url})}),C("Company logo updated & synced"),await e.reloadBoot(),e.rerender()}catch(l){C(l.message)}},document.getElementById("setProfileBtn").onclick=()=>R({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${r(o.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${r(o.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${r(o.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${r(o.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${r(a.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>Ct(e)}}),document.getElementById("setPasswordBtn").onclick=()=>Xa(),document.getElementById("setStaffBtn").onclick=()=>e.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>ei(),document.getElementById("setPrefixBtn").onclick=()=>ti(e),document.getElementById("setFyBtn").onclick=()=>ni(),document.getElementById("setPrintBtn").onclick=()=>ai(e),document.getElementById("setBankBtn").onclick=()=>ii(e),document.getElementById("setSignBtn").onclick=()=>e.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>e.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>oi(),document.getElementById("setRestoreBtn").onclick=()=>e.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>li(e),document.getElementById("setServerBtn").onclick=()=>An(()=>e.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var p,l;C("Checking for latest updates..."),window.__nbOtaStatus=(b,u)=>{b==="up_to_date"?C(`Already on latest version (${u||ft})`):b==="downloading"?C(`Downloading update v${u||""}...`):b==="native_apk_required"?C("New APK update available on website Settings"):b==="error"&&C(`Update check failed: ${u||"offline"}`)},(p=window.NestBooksNative)!=null&&p.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await e.reloadBoot(),(l=window.NestBooksNative)!=null&&l.checkOtaUpdate||C("Refreshed latest data"),e.rerender()}catch(b){C((b==null?void 0:b.message)||"Refresh failed")}},n.querySelectorAll(".doc-setting-tile").forEach(p=>{p.onclick=()=>si(p.dataset.key,p.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>R({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>R({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${r(a.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await Oe({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await e.logout()}}function Ct(n,e=!1){var d;const a=((d=n.boot)==null?void 0:d.business)||{},o=a.state||"Andhra Pradesh (New)",s=a.state_code||ae(o,a.gstin||"")||"37";R({title:e?"Additional Business Details":"Company Settings",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Company Name *</label><input class="input" name="name" value="${r(a.name||"")}" required></div>
        <div class="field"><label>Address</label><textarea class="textarea" name="address" style="min-height:56px">${r(a.address||"")}</textarea></div>
        <div class="row-2">
          <div class="field"><label>City / District</label><input class="input" name="city" value="${r(a.city||"")}" placeholder="Anakapalli"></div>
          <div class="field"><label>Pincode</label><input class="input" name="pincode" value="${r(a.pincode||"")}" placeholder="531033" maxlength="6"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state" id="setBizState">${Se.map(c=>`<option value="${r(c)}" ${c===o?"selected":""}>${r(c)}</option>`).join("")}</select></div>
          <div class="field"><label>State Code</label><input class="input" name="state_code" id="setBizStateCode" value="${r(s)}" placeholder="37" maxlength="4"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mobile Number</label><input class="input" type="tel" name="phone" value="${r(a.phone||"")}"></div>
          <div class="field"><label>Email Address</label><input class="input" type="email" name="email" value="${r(a.email||"")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" id="setBizGstin" value="${r(a.gstin||"")}" placeholder="37EHFPK1342K1Z9" style="text-transform:uppercase"></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${r(a.pan||"")}" style="text-transform:uppercase"></div>
        </div>
        <div class="field"><label>Website</label><input class="input" name="website" value="${r(a.website||"")}"></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${r(a.terms_conditions||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,onOpen:()=>{const c=document.getElementById("editBizSheetForm"),m=document.getElementById("setBizState"),p=document.getElementById("setBizStateCode"),l=document.getElementById("setBizGstin");m.onchange=()=>{const b=ae(m.value,l.value);b&&(p.value=b)},l.oninput=()=>{const b=ae("",l.value);b&&(p.value=b)},c.onsubmit=async b=>{b.preventDefault();const u=Object.fromEntries(new FormData(c).entries()),v={...a,...u,gstin:(u.gstin||"").trim().toUpperCase(),pan:(u.pan||"").trim().toUpperCase(),state_code:(u.state_code||"").trim()||ae(u.state,u.gstin)},g=On(v);if(g.length){C(g[0]);return}await A("/api/business",{method:"PUT",body:JSON.stringify(v)}),F(),C("Company profile synced"),await n.reloadBoot(),n.rerender()}}})}function Xa(){R({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const n=document.getElementById("chgPwForm");n.onsubmit=async e=>{e.preventDefault();try{await A("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(n).entries()))}),F(),C("Password updated")}catch(a){C(a.message)}}}})}async function ei(){const n=await A("/api/template-settings");let e="invoice";const a=[["invoice","Invoices (Tax / Retail / Proforma)"],["quotation","Quotation"],["purchase","Purchase Invoice"],["debit-note","Debit Note"],["credit-note","Credit Note"],["delivery-challan","Delivery Challan"]];function o(){const s=e==="quotation"?"quotation":e==="purchase"?"purchase":"invoice",d=n[s]||{},c=e==="quotation"?"Quotation":e==="purchase"?"Purchase Invoice":e==="debit-note"?"Debit Note":e==="credit-note"?"Credit Note":e==="delivery-challan"?"Delivery Challan":"Tax Invoice",m=ot(c),p=$t.map(l=>[l.key,l.key==="Classic"?"Classic (Reference PDF Layout)":l.key==="Clean"?"Clean (Minimal Split Header)":l.key==="Tally"?"Tally (Compact Accounting Grid)":"Detailed (Blue Box Header)"]);R({title:"Invoice & Document Template",html:`
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${a.map(([l,b])=>`<option value="${l}" ${e===l?"selected":""}>${r(b)}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${p.map(([l,b])=>`<option value="${l}" ${m===l?"selected":""}>${r(b)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${r(d.accent_color||"#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${r(d.header_label||"")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${d.show_logo!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${d.show_hsn!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${d.show_gst_breakup!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${d.show_bank_details!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${d.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${r(d.footer_note||"")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=b=>{e=b.target.value,o()};const l=document.getElementById("tplForm");l.onsubmit=async b=>{b.preventDefault();const u=l.template_key.value;Bt(c,u),e==="invoice"&&localStorage.setItem(Jt("Tax Invoice"),u);const v={doc_type:s,template_key:u.toLowerCase(),accent_color:l.accent_color.value,header_label:l.header_label.value,footer_note:l.footer_note.value,show_logo:l.show_logo.checked,show_hsn:l.show_hsn.checked,show_gst_breakup:l.show_gst_breakup.checked,show_bank_details:l.show_bank_details.checked,show_signature:l.show_signature.checked,show_terms:!0};await A("/api/template-settings",{method:"PUT",body:JSON.stringify(v)}),F(),C(`${u} template saved & synced`)}}})}o()}async function ti(n){const e=await A("/api/prefix-settings");R({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([o,s,d])=>`<div class="field"><label>${r(s)}</label><input class="input" name="${o}" value="${r(e[o]??d)}" placeholder="${d}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const o=document.getElementById("pfxForm");o.onsubmit=async s=>{s.preventDefault(),await A("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(o).entries()))}),F(),C("Prefix settings synced"),await n.reloadBoot()}}})}async function ni(){const n=await A("/api/sequence-reset"),e=String(n.financial_year||"2026-2027").replace(/^FY\s+/i,"");R({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const a=document.getElementById("seqResetForm");a.onsubmit=async o=>{o.preventDefault(),await A("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:a.financial_year.value,reset_counters:a.reset_counters.checked})}),F(),C("Sequence reset setting saved")}}})}async function ai(n){const e=await A("/api/format-settings");R({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(a=>`<option ${e.currency_format===a?"selected":""}>${a}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${e.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${e.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(a=>`<option ${e.date_format===a?"selected":""}>${a}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${e.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${e.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("fmtForm");a.onsubmit=async o=>{o.preventDefault(),await A("/api/format-settings",{method:"PUT",body:JSON.stringify({...e,currency_format:a.currency_format.value,comma_format:a.comma_format.value,date_format:a.date_format.value,show_bank:a.show_bank.checked?1:0,show_signature:a.show_signature.checked?1:0})}),F(),C("Print format saved"),await n.reloadBoot()}}})}function ii(n){var o;const e=((o=n.boot)==null?void 0:o.business)||{},a=Te(e);R({title:"Bank Details & UPI Payment Settings",html:`
      <form id="bankSetForm">
        <div class="field"><label>Account Holder Name</label><input class="input" name="bank_account_holder" value="${r(a.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
        <div class="row-2">
          <div class="field"><label>Account Number</label><input class="input" name="bank_account_number" value="${r(a.bank_account_number)}" placeholder="922020039990790"></div>
          <div class="field"><label>IFSC Code</label><input class="input" name="bank_ifsc" value="${r(a.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Bank Name</label><input class="input" name="bank_name" value="${r(a.bank_name)}" placeholder="Axis Bank"></div>
          <div class="field"><label>Bank Branch Name</label><input class="input" name="bank_branch" value="${r(a.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
        </div>
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${r(e.upi_id||"")}" placeholder="business@okaxis"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,onOpen:()=>{const s=document.getElementById("bankSetForm");s.onsubmit=async d=>{d.preventDefault();const c=Object.fromEntries(new FormData(s).entries()),m=(c.bank_ifsc||"").trim().toUpperCase();if(m&&!Ht(m)){C("Invalid IFSC Code (format: e.g. UTIB0001888)");return}const p={bank_account_holder:(c.bank_account_holder||"").trim(),bank_account_number:(c.bank_account_number||"").trim(),bank_ifsc:m,bank_name:(c.bank_name||"").trim(),bank_branch:(c.bank_branch||"").trim(),upi_id:(c.upi_id||"").trim()};await A("/api/business",{method:"PUT",body:JSON.stringify({...e,...p,bank_details:Gt(p)})}),F(),C("Bank details synced"),await n.reloadBoot()}}})}async function oi(){const n=await A("/api/auto-payment-reminder");R({title:"Auto Payment Reminders & Notifications",html:`
      <form id="remForm">
        <div class="list-row">
          <div><div class="fw-700">Enable Auto Payment Reminders</div><div class="text-xs muted">Remind buyers about pending invoices around due date</div></div>
          <label class="switch"><input type="checkbox" name="enabled" ${Number(n.enabled)?"checked":""}><span class="slider"></span></label>
        </div>
        <div class="row-2" style="margin-top:12px">
          <div class="field"><label>Remind Before Due (Days)</label><input class="input" type="number" name="before_due_days" value="${r(n.before_due_days??3)}"></div>
          <div class="field"><label>Follow-up Overdue (Days)</label><input class="input" type="number" name="after_due_days" value="${r(n.after_due_days??7)}"></div>
        </div>
        <div class="list-row"><span>Remind on WhatsApp</span><label class="switch"><input type="checkbox" name="send_whatsapp" ${Number(n.send_whatsapp??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Email</span><label class="switch"><input type="checkbox" name="send_email" ${Number(n.send_email??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Due Date</span><label class="switch"><input type="checkbox" name="on_due_date" ${Number(n.on_due_date??1)?"checked":""}><span class="slider"></span></label></div>
        <div class="field" style="margin-top:10px"><label>Message Template</label><textarea class="textarea" name="message_template">${r(n.message_template||"")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Reminder Settings</button>
      </form>`,onOpen:()=>{const e=document.getElementById("remForm");e.onsubmit=async a=>{a.preventDefault(),await A("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:e.enabled.checked,send_whatsapp:e.send_whatsapp.checked,send_email:e.send_email.checked,on_due_date:e.on_due_date.checked,before_due_days:Number(e.before_due_days.value||3),after_due_days:Number(e.after_due_days.value||7),message_template:e.message_template.value})}),F(),C("Reminder settings saved")}}})}async function si(n,e){const o=(await A("/api/document-settings"))[n]||{};R({title:`${e} Settings`,html:`
      <form id="singleDocSetForm">
        ${n==="invoice"?`
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${o.receive_payment!==!1?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${o.party_balance!==!1?"checked":""}><span class="slider"></span></label></div>
        `:""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${o.cash_discount?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${o.additional_charges!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${o.round_off!==!1?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${o.show_signature!==!1?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${r(e)} Settings</button>
      </form>`,onOpen:()=>{const s=document.getElementById("singleDocSetForm");s.onsubmit=async d=>{d.preventDefault();const c={...o,cash_discount:s.cash_discount.checked,additional_charges:s.additional_charges.checked,round_off:s.round_off.checked,show_signature:s.show_signature.checked};s.receive_payment&&(c.receive_payment=s.receive_payment.checked),s.party_balance&&(c.party_balance=s.party_balance.checked),await A("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:n,settings:c})}),F(),C(`${e} settings synced`)}}})}function li(n){let e="customers";function a(){var d,c,m;const s=(e==="customers"?((d=n.boot)==null?void 0:d.customers)||[]:e==="suppliers"?((c=n.boot)==null?void 0:c.suppliers)||[]:((m=n.boot)==null?void 0:m.products)||[]).map(p=>`<option value="${p.id}">${r(p.name)}</option>`).join("");R({title:"Merge Duplicate Records",html:`
        <div class="filter-chips" style="margin-bottom:12px">
          <button type="button" class="filter-chip ${e==="customers"?"active":""}" data-mt="customers">Buyers</button>
          <button type="button" class="filter-chip ${e==="suppliers"?"active":""}" data-mt="suppliers">Sellers</button>
          <button type="button" class="filter-chip ${e==="products"?"active":""}" data-mt="products">Products</button>
        </div>
        <form id="mergeForm">
          <div class="field"><label>Duplicate Record (Will be Merged &amp; Removed)</label><select class="select" name="source_id" required>${s}</select></div>
          <div class="field"><label>Primary Record (Keep &amp; Transfer Transactions)</label><select class="select" name="target_id" required>${s}</select></div>
          <p class="text-xs muted">All existing invoices/purchases linked to the duplicate record will be reassigned cleanly to the primary record.</p>
          <button type="submit" class="btn btn-danger" style="width:100%">Confirm &amp; Merge</button>
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(l=>{l.onclick=()=>{e=l.dataset.mt,a()}});const p=document.getElementById("mergeForm");p.onsubmit=async l=>{l.preventDefault();const b=Number(p.source_id.value),u=Number(p.target_id.value);if(!b||!u||b===u)return C("Select two different records to merge");await Oe({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await A(`/api/${e}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:u,duplicate_id:b,primary_id:u})}),F(),C("Records merged & synced"),await n.reloadBoot())}}})}a()}const ri=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],di=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function Qt(n){R({title:"Talk To Our Expert",center:!0,html:`
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${Et(ce.phone,"#EFF6FF","#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${xe.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${Et(ce.quote,"#ECFDF5","#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${Et(ce.mail,"#FEFCE8","#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${xe.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>we(xe.phoneHref),document.getElementById("supWaBtn").onclick=()=>we(xe.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>we(`${xe.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{F(),n.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{F(),n.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{F(),n.navigate("help-center")}}})}function ci(n,e){n.innerHTML=`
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
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${xe.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${di.map(([a,o])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${r(a)}</div>
            <div class="text-xs muted" style="line-height:1.5">${r(o)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${ri.map(([a,o])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${r(a)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${r(o)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>e.back(),document.getElementById("helpCallExpertBtn").onclick=()=>Qt(e),document.getElementById("hcPhone").onclick=()=>we(xe.phoneHref),document.getElementById("hcEmail").onclick=()=>we(xe.mailtoHref),document.getElementById("hcWa").onclick=()=>we(xe.whatsappUrl)}function pi(n){return`
    <div style="flex-shrink:0;background:#fff;border-bottom:1px solid #e2e8f0;padding:7px 12px;display:flex;align-items:center;gap:6px;overflow-x:auto">
      <span style="font-size:11.5px;font-weight:700;color:#475569;white-space:nowrap">Template:</span>
      ${$t.map(e=>{const a=n===e.key;return`<button type="button" class="draft-tpl-pill" data-tpl="${e.key}" style="border:1.5px solid ${a?"#31398c":"#cbd5e1"};background:${a?"#31398c":"#fff"};color:${a?"#fff":"#334155"};border-radius:999px;padding:4px 10px;font-size:11.5px;font-weight:700;white-space:nowrap;cursor:pointer">${e.label}</button>`}).join("")}
    </div>`}function Yt(n,e,a,o){if(!n)return;const s=()=>{const d=ot(e);n.innerHTML=pi(d),n.querySelectorAll(".draft-tpl-pill").forEach(c=>{c.onclick=()=>{const m=Bt(e,c.dataset.tpl);a&&A("/api/template-settings",{method:"PUT",body:JSON.stringify({doc_type:a,template_key:m.toLowerCase()})}).catch(()=>{}),s(),C(`${m==="Classic"?"Classic (Reference)":m} template applied`),o(m)}})};s()}const Ue=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function gn(n,e,a="all"){const o=`invoices:${a}`,s=e.getScreenState?e.getScreenState(o,{activeChip:"All",dateRange:"all",searchQ:""}):{};let d=s.activeChip||"All",c=s.dateRange||"all",m=s.searchQ||"",p=25;const l=()=>{var g;return(g=e.setScreenState)==null?void 0:g.call(e,o,{activeChip:d,dateRange:c,searchQ:m})};async function b(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${a==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${ie(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>e.back();try{const f=await A(a==="retail"?"/api/invoices?type=Retail":"/api/invoices");v(f)}catch(g){C(g.message)}}function u(g){const f=String(g||"").toLowerCase();return f==="paid"?"ref-badge-status paid":f==="partial"?"ref-badge-status partial":f==="draft"||f==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function v(g){const f=g.filter(h=>{if(d==="E-Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("e-invoice")&&!h.irn||d==="Export Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(d)&&String(h.status)!==d||!ze(h.invoice_date,c))return!1;if(m.trim()){const S=m.toLowerCase();return String(h.number||"").toLowerCase().includes(S)||String(h.customer_name||"").toLowerCase().includes(S)}return!0}),i=f.slice(0,p);if(a==="retail"&&!g.length){n.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left">
            <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
            <h1>Retail Invoices</h1>
          </div>
          <button type="button" style="color:#111827;font-size:15px;font-weight:500" id="invListCreateBtn">Create New</button>
        </div>
        <div class="ret-empty-state" id="retEmptyTapArea">
          <div><strong id="retTapHereBtn" style="color:#111827;cursor:pointer">Tap here</strong> to create your<br>first Retail Invoice<br>or<br>Use <strong style="color:#111827">Create New</strong> button in<br>the top</div>
        </div>`,document.getElementById("invListBackBtn").onclick=()=>e.back(),document.getElementById("invListCreateBtn").onclick=()=>e.navigate("invoice-create",{invoiceType:"Retail"}),document.getElementById("retTapHereBtn").onclick=()=>e.navigate("invoice-create",{invoiceType:"Retail"}),document.getElementById("retEmptyTapArea").onclick=()=>e.navigate("invoice-create",{invoiceType:"Retail"});return}n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${a==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:14px;font-weight:700" id="invListCreateBtn">${a==="retail"?"Create New":"📝 Create New"}</button>
      </div>

      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span style="color:#94a3b8;font-size:16px">🔍</span>
            <input id="invSearchInput" value="${r(m)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invFilterSlidersBtn" aria-label="Filters">🎛</button>
        </div>

        <div class="ref-chip-row">
          ${["All","E-Invoices","Export Invoices","Unpaid","Paid","Partial","Draft"].map(h=>`<button type="button" class="ref-chip ${d===h?"active":""}" data-ichip="${h}">${h}</button>`).join("")}
        </div>

        ${i.length?i.map(h=>{const S=Math.max(0,Number(h.grand_total)-Number(h.paid_amount||0));return`
          <div class="ref-inv-card" data-id="${h.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${r(h.customer_name||"Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(h.grand_total||0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${r(h.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${Q(h.invoice_date)}</div>
              </div>
              <span class="${u(h.status)}">${r(h.status||"Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${h.id}" data-cid="${h.customer_id}" data-bal="${S}">
                <span>🧾</span>
                <span>${S<=0&&h.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${h.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${f.length>i.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${f.length-i.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>e.back(),document.getElementById("invListCreateBtn").onclick=()=>e.navigate("invoice-create",{invoiceType:a==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=h=>{m=h.target.value,l(),v(g)},document.querySelectorAll("[data-ichip]").forEach(h=>{h.onclick=()=>{d=h.dataset.ichip,l(),v(g)}});const y=document.getElementById("loadMoreInvBtn");y&&(y.onclick=()=>{p+=25,v(g)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{R({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Ue.map(h=>`<button type="button" class="filter-chip ${c===h.id?"active":""}" data-fdr="${h.id}">${h.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(h=>`<button type="button" class="filter-chip ${d===h?"active":""}" data-fst="${h}">${h}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(h=>{h.onclick=()=>{c=h.dataset.fdr,l(),F(),v(g)}}),document.querySelectorAll("[data-fst]").forEach(h=>{h.onclick=()=>{d=h.dataset.fst,l(),F(),v(g)}})}})},document.querySelectorAll(".ref-inv-card").forEach(h=>{h.onclick=S=>{S.target.closest(".inv-card-pay")||S.target.closest(".inv-card-more")||xt(Number(h.dataset.id),e,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(h=>{h.onclick=S=>{S.stopPropagation();const _=Number(h.dataset.bal||0);if(_<=0){xt(Number(h.dataset.id),e,{onDone:b});return}Ae("customer",{party_id:Number(h.dataset.cid),document_id:Number(h.dataset.id),amount:_},b,e)}}),document.querySelectorAll(".inv-card-more").forEach(h=>{h.onclick=S=>{S.stopPropagation(),Mn(Number(h.dataset.id),b,e)}})}b()}async function xt(n,e,{onDone:a}={}){var i;const o=document.getElementById("nbDraftOverlay");o&&o.remove();const s=await A(`/api/invoices/${n}`),d=((i=e.boot)==null?void 0:i.business)||{},c=s.invoice_type==="Retail"?"Retail Invoice":s.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice";let m=re(s,d,c);Math.max(0,Number(s.grand_total)-Number(s.paid_amount||0));const p=document.createElement("div");p.id="nbDraftOverlay",p.className="ref-overlay-page",p.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",p.innerHTML=`
    <div class="sub-header yellow-top" style="flex-shrink:0">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${r(s.number)} (${r(s.status||"Draft")})</h1>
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
    </div>`,document.body.appendChild(p);const l=document.getElementById("draftPdfViewport");let b=De(l,m);Yt(document.getElementById("draftTplBarHost"),c,"invoice",y=>{m=re(s,d,c,y),b(),b=De(l,m)});const u=()=>{b(),p.remove(),a&&a()};document.getElementById("draftCloseBtn").onclick=u,document.getElementById("draftDoneBtn").onclick=u,document.getElementById("draftEditTopBtn").onclick=()=>{b(),p.remove(),e.navigate("invoice-create",{editId:s.id})},document.getElementById("draftPrintBtn").onclick=()=>ge(m,s.number);const v=s.invoice_type==="Retail"?"retail_invoice":s.invoice_type==="Proforma"?"proforma_invoice":"invoice",g=Ee(v,s.number,s.customer_name||d.name),f=Ne(s.customer_name||d.name,d.name);document.getElementById("draftSharePdfBtn").onclick=()=>be({html:m,filename:g,title:`${c} ${s.number}`,text:f,phone:s.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>be({html:m,filename:g,title:`${c} ${s.number}`,text:f,phone:s.customer_phone||"",preferWhatsApp:!0})}async function Mn(n,e,a){var p;const o=await A(`/api/invoices/${n}`),s=((p=a.boot)==null?void 0:p.business)||{},d=Math.max(0,Number(o.grand_total)-Number(o.paid_amount||0)),c=o.invoice_type==="Retail"?"Retail Invoice":o.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",m=o.payments||[];R({title:`${o.number} (${o.status})`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${r(o.customer_name)}</div>
        <div class="text-xs muted">Date: ${Q(o.invoice_date)} · Due: ${Q(o.due_date)} · ${r(o.invoice_type||"Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${q(o.grand_total)}</strong> · Paid: <strong>${q(o.paid_amount||0)}</strong> · Balance: <strong style="color:#dc2626">${q(d)}</strong></div>
      </div>

      ${(o.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${o.items.length})</div>
          ${o.items.slice(0,5).map(l=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${r(l.product_name||l.description||"Item")} × ${l.quantity} ${r(l.unit||"")}</span>
              <strong>${q(l.total)}</strong>
            </div>`).join("")}
        </div>`:""}

      ${m.length?`
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${m.length})</div>
          ${m.map(l=>`
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${Q(l.payment_date)} · ${r(l.payment_mode||l.mode||"UPI")}</span>
              <strong style="color:#15803d">${q(l.amount)}</strong>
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
      ${o.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const l=()=>re(o,s,c),b=o.invoice_type==="Retail"?"retail_invoice":o.invoice_type==="Proforma"?"proforma_invoice":"invoice",u=Ee(b,o.number,o.customer_name||s.name),v=Ne(o.customer_name||s.name,s.name);document.getElementById("actInvPrint").onclick=()=>ge(l(),o.number),document.getElementById("actInvShareFile").onclick=()=>be({html:l(),filename:u,title:`${c} ${o.number}`,text:v,phone:o.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{F(),a.navigate("invoice-create",{editId:o.id})},document.getElementById("actInvWa").onclick=()=>be({html:l(),filename:u,title:`${c} ${o.number}`,text:v,phone:o.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{Pn({to:o.customer_email||"",subject:`${c} ${o.number} - ${s.name||"Nest Books"}`,body:`Dear ${o.customer_name},

Please find ${c} ${o.number} (${Q(o.invoice_date)}).
Grand Total: ${q(o.grand_total)}
Balance Due: ${q(d)}

Regards,
${s.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{F(),Ae("customer",{party_id:o.customer_id,document_id:o.id,amount:d||o.grand_total},e,a)},document.getElementById("actInvDup").onclick=async()=>{const f=await A(`/api/invoices/${o.id}/duplicate`,{method:"POST",body:"{}"});F(),C(`Duplicated as ${f.number}`),e()};const g=document.getElementById("actInvCancel");g&&(g.onclick=async()=>{await Oe({title:"Cancel Invoice",message:`Mark ${o.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await A(`/api/invoices/${o.id}/cancel`,{method:"POST",body:"{}"}),F(),C("Invoice cancelled"),e())}),document.getElementById("actInvDel").onclick=async()=>{await Oe({title:"Delete Invoice",message:`Move ${o.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/invoices/${o.id}`,{method:"DELETE"}),F(),C("Invoice moved to Restore Deleted Docs"),await a.reloadBoot(),e())}}})}async function ui(n,e){const a=e.getScreenState?e.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let o=a.qSearch||"",s=a.qStatus||"All",d=a.dateRange||"all",c=!!a.showFilters;const m=()=>{var u;return(u=e.setScreenState)==null?void 0:u.call(e,"quotations",{qSearch:o,qStatus:s,dateRange:d,showFilters:c})};async function p(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const u=await A("/api/quotations");b(u)}function l(u,v){const g=String(u||"Pending");return v==="All"?!0:v==="Pending"?g==="Pending"||g==="Draft"||g==="Sent":v==="Accepted"?g==="Accepted"||g==="Converted":v==="Cancelled"?g==="Cancelled"||g==="Rejected":g===v}function b(u){const v=u.filter(y=>!(!l(y.status,s)||!ze(y.quotation_date,d)||o&&!String((y.number||"")+(y.customer_name||"")).toLowerCase().includes(o.toLowerCase()))),g=!u.length&&!o&&s==="All"&&d==="all";n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${r(o)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${c?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ue.map(y=>`<button type="button" class="filter-chip ${d===y.id?"active":""}" data-qdr="${y.id}">${y.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${["All","Pending","Accepted","Cancelled"].map(y=>`<button type="button" class="ref-chip ${s===y?"active":""}" data-qst="${y}">${y}</button>`).join("")}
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
        `:v.length?v.map(y=>`
          <div class="ref-inv-card q-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(y.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(y.number)} · ${Q(y.quotation_date)}${y.valid_until?` · Valid till ${Q(y.valid_until)}`:""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${q(y.grand_total)}</div>
                <span class="${ke(y.status)}" style="margin-top:4px;display:inline-block">${r(y.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const f=()=>e.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=f;const i=document.getElementById("qEmptyCreateBtn");i&&(i.onclick=f),document.getElementById("qToggleFilterBtn").onclick=()=>{c=!c,m(),b(u)},document.getElementById("qSearchInp").oninput=y=>{o=y.target.value,m(),b(u)},document.querySelectorAll("[data-qdr]").forEach(y=>{y.onclick=()=>{d=y.dataset.qdr,m(),b(u)}}),document.querySelectorAll("[data-qst]").forEach(y=>{y.onclick=()=>{s=y.dataset.qst,m(),b(u)}}),document.querySelectorAll(".q-card").forEach(y=>{y.onclick=()=>bi(Number(y.dataset.id),p,e)})}p()}async function mi(n,e,a={}){var f;const{onDone:o}=a,s=await A(`/api/quotations/${n}`),d=((f=e.boot)==null?void 0:f.business)||{},c=re(s,d,"Quotation"),m=document.createElement("div");m.className="ref-overlay-page",m.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",m.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${r(s.number)}</h2>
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
    </div>`,document.body.appendChild(m);let p=c;const l=document.getElementById("qDraftPdfViewport");let b=De(l,p);Yt(document.getElementById("qDraftTplBarHost"),"Quotation","quotation",i=>{p=re(s,d,"Quotation",i),b(),b=De(l,p)});const u=()=>{b(),m.remove(),o&&o()};document.getElementById("qDraftCloseBtn").onclick=u,document.getElementById("qDraftDoneBtn").onclick=u,document.getElementById("qDraftEditTopBtn").onclick=()=>{b(),m.remove(),e.navigate("quotation-create",{editId:s.id})},document.getElementById("qDraftPrintBtn").onclick=()=>ge(p,s.number);const v=Ee("quotation",s.number,s.customer_name||d.name),g=Ne(s.customer_name||d.name,d.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>be({html:p,filename:v,title:`Quotation ${s.number}`,text:g,phone:s.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>be({html:p,filename:v,title:`Quotation ${s.number}`,text:g,phone:s.customer_phone||"",preferWhatsApp:!0})}async function bi(n,e,a){var d;const o=await A(`/api/quotations/${n}`),s=((d=a.boot)==null?void 0:d.business)||{};R({title:`Quotation ${o.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${r(o.customer_name)}</div>
        <div class="text-xs muted">Date: ${Q(o.quotation_date)} · Valid: ${Q(o.valid_until)} · Total: <strong>${q(o.grand_total)}</strong></div>
      </div>
      ${(o.items||[]).length?`
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${o.items.length})</div>
          ${o.items.map(c=>`<div class="flex-between text-xs" style="padding:2px 0"><span>${r(c.product_name||"Item")} × ${c.quantity}</span><strong>${q(c.total)}</strong></div>`).join("")}
        </div>`:""}
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="qPrintBtn">Preview / PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="qConvertBtn">${o.converted_invoice_id?"Converted":"Convert to Invoice"}</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="qWaBtn">WhatsApp</button>
        <button type="button" class="btn btn-outline btn-sm" id="qMailBtn">Email</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="qEditBtn">Edit</button>
        <button type="button" class="btn btn-danger btn-sm" id="qDelBtn">Delete</button>
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>ge(re(o,s,"Quotation"),o.number);const c=document.getElementById("qConvertBtn");o.converted_invoice_id&&(c.disabled=!0),c.onclick=async()=>{const m=await A(`/api/quotations/${o.id}/convert`,{method:"POST",body:"{}"});F(),C(`Converted to Invoice ${m.number}`),await a.reloadBoot(),e()},document.getElementById("qWaBtn").onclick=()=>be({html:re(o,s,"Quotation"),filename:Ee("quotation",o.number,o.customer_name||s.name),title:`Quotation ${o.number}`,text:Ne(o.customer_name||s.name,s.name),phone:o.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{Pn({subject:`Quotation ${o.number} - ${s.name||"Nest Books"}`,body:`Dear ${o.customer_name},

Please find Quotation ${o.number} for ${q(o.grand_total)}.

Regards,
${s.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{F(),a.navigate("quotation-create",{editId:o.id})},document.getElementById("qDelBtn").onclick=async()=>{await Oe({title:"Delete Quotation",message:`Archive ${o.number}?`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/quotations/${o.id}`,{method:"DELETE"}),F(),C("Quotation moved to Restore Deleted Docs"),e())}}})}async function fi(n,e){const a=e.getScreenState?e.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let o=a.q||"",s=a.dateRange||"all",d=!!a.showFilters;const c=()=>{var l;return(l=e.setScreenState)==null?void 0:l.call(e,"proforma",{q:o,dateRange:s,showFilters:d})};async function m(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const l=await A("/api/invoices?type=Proforma");p(l)}function p(l){const b=l.filter(f=>!(!ze(f.invoice_date,s)||o&&!String((f.number||"")+(f.customer_name||"")).toLowerCase().includes(o.toLowerCase()))),u=!l.length&&!o&&s==="all";n.innerHTML=`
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
            <input id="pfSearchInp" value="${r(o)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="pfFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${d?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ue.map(f=>`<button type="button" class="filter-chip ${s===f.id?"active":""}" data-pfdr="${f.id}">${f.label}</button>`).join("")}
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
        `:b.length?b.map(f=>`
          <div class="ref-inv-card pf-card" data-id="${f.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(f.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(f.number)} · ${Q(f.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${q(f.grand_total)}</div>
                <span class="${ke(f.status)}" style="margin-top:4px;display:inline-block">${r(f.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const v=()=>e.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=v;const g=document.getElementById("pfEmptyCreateBtn");g&&(g.onclick=v),document.getElementById("pfFilterBtn").onclick=()=>{d=!d,c(),p(l)},document.getElementById("pfSearchInp").oninput=f=>{o=f.target.value,c(),p(l)},document.querySelectorAll("[data-pfdr]").forEach(f=>{f.onclick=()=>{s=f.dataset.pfdr,c(),p(l)}}),document.querySelectorAll(".pf-card").forEach(f=>{f.onclick=()=>Mn(Number(f.dataset.id),m,e)})}m()}const wt={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"},"job-work":{moduleKey:"job-work",title:"Job Work",searchPlaceholder:"Search Job Work",subTabs:["Job Work","Job Work Return"],subMatch:{"Job Work":"Job Work","Job Work Return":"Job Work Return"},emptyHeading:"No Job Work created yet",emptyStyle:"challan",ctaLabel:"Create Job Work",invoiceType:"JobWork",defaultSubType:"Job Work",pdfPrefix:"job_work",defaultDocPrefix:"JW"}};async function yi(n,e,a){const o=e.getScreenState?e.getScreenState(a.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let s=o.q||"",d=o.subType||"All",c=o.dateRange||"all",m=!!o.showFilters;const p=()=>{var u;return(u=e.setScreenState)==null?void 0:u.call(e,a.moduleKey,{q:s,subType:d,dateRange:c,showFilters:m})};async function l(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${r(a.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const u=await A(`/api/module-records?module=${encodeURIComponent(a.moduleKey)}`);b(u)}function b(u){const v=u.filter(y=>{const S=(typeof y.data=="string"?(()=>{try{return JSON.parse(y.data)}catch{return{}}})():y.data||{}).sub_type||a.defaultSubType;return!(d!=="All"&&a.subMatch[d]&&S!==a.subMatch[d]||!ze(y.record_date,c)||s&&!String((y.doc_number||"")+(y.party_name||"")+(y.title||"")).toLowerCase().includes(s.toLowerCase()))}),g=!u.length&&!s&&d==="All"&&c==="all";n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${r(a.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="dnSearchInp" value="${r(s)}" placeholder="${r(a.searchPlaceholder)}">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="dnFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${m?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ue.map(y=>`<button type="button" class="filter-chip ${c===y.id?"active":""}" data-dndr="${y.id}">${y.label}</button>`).join("")}
          </div>
        `:""}

        <div class="ref-chip-row">
          ${a.subTabs.map(y=>`<button type="button" class="ref-chip ${d===y?"active":""}" data-dnst="${y}">${y}</button>`).join("")}
        </div>

        ${g?a.emptyStyle==="challan"?`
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
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${r(a.emptyHeading)}</div>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${r(a.ctaLabel)}</span>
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
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px">${r(a.emptyHeading)}</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${r(a.ctaLabel)}</span>
            </button>
          </div>
        `:v.length?v.map(y=>`
          <div class="ref-inv-card dn-card" data-id="${y.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(y.party_name||y.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(y.doc_number||`${a.defaultDocPrefix}-${y.id}`)} · ${Q(y.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${q(y.amount)}</div>
                <span class="${ke(y.status)}" style="margin-top:4px;display:inline-block">${r(y.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${r(a.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const f=()=>e.navigate("invoice-create",{invoiceType:a.invoiceType});document.getElementById("dnCreateTopBtn").onclick=f;const i=document.getElementById("dnEmptyCreateBtn");i&&(i.onclick=f),document.getElementById("dnFilterBtn").onclick=()=>{m=!m,p(),b(u)},document.getElementById("dnSearchInp").oninput=y=>{s=y.target.value,p(),b(u)},document.querySelectorAll("[data-dndr]").forEach(y=>{y.onclick=()=>{c=y.dataset.dndr,p(),b(u)}}),document.querySelectorAll("[data-dnst]").forEach(y=>{y.onclick=()=>{d=y.dataset.dnst,p(),b(u)}}),document.querySelectorAll(".dn-card").forEach(y=>{y.onclick=()=>{const h=u.find(S=>String(S.id)===y.dataset.id);h&&Zt(h,e,{moduleKey:a.moduleKey,onDone:l})}})}l()}function Zt(n,e,a={}){var _;const{onDone:o}=a,s=a.moduleKey||n.module_key||"debit-notes",d=wt[s]||wt["debit-notes"],c=((_=e.boot)==null?void 0:_.business)||{},m=typeof n.data=="string"?(()=>{try{return JSON.parse(n.data)}catch{return{}}})():n.data||{},p=m.sub_type||d.defaultSubType,l=Array.isArray(m.items)&&m.items.length?m.items:[{product_name:n.title||p,quantity:1,unit:"NOS",rate:n.amount,total:n.amount}],b={number:n.doc_number||`${d.defaultDocPrefix}-${n.id}`,invoice_date:n.record_date,customer_name:n.party_name||"Party",billing_address:m.billing_address||"",customer_gstin:m.customer_gstin||"",customer_phone:m.customer_phone||"",taxable_total:m.taxable_total??n.amount,cgst_total:m.cgst_total||0,sgst_total:m.sgst_total||0,igst_total:m.igst_total||0,grand_total:n.amount,notes:n.notes||"",terms_conditions:m.terms_conditions||"",items:l},u=re(b,c,p),v=document.createElement("div");v.className="ref-overlay-page",v.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",v.innerHTML=`
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="dnDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">${r(p)} ${r(b.number)}</h2>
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
    </div>`,document.body.appendChild(v);let g=u;const f=v.querySelector("#dnDraftViewport");let i=De(f,g);Yt(v.querySelector("#dnDraftTplBarHost"),p,null,$=>{g=re(b,c,p,$),i(),i=De(f,g)});const y=()=>{i(),v.remove(),o&&o()};v.querySelector("#dnDraftCloseBtn").onclick=y,v.querySelector("#dnDraftDoneBtn").onclick=y,v.querySelector("#dnDraftEditBtn").onclick=()=>{i(),v.remove(),e.navigate("invoice-create",{invoiceType:d.invoiceType,editModuleId:n.id})},v.querySelector("#dnDraftPrintBtn").onclick=()=>ge(g,b.number);const h=Ee(d.pdfPrefix,b.number,b.customer_name||c.name),S=Ne(b.customer_name||c.name,c.name);v.querySelector("#dnDraftShareBtn").onclick=()=>be({html:g,filename:h,title:`${p} ${b.number}`,text:S,phone:b.customer_phone||""}),v.querySelector("#dnDraftWaBtn").onclick=()=>be({html:g,filename:h,title:`${p} ${b.number}`,text:S,phone:b.customer_phone||"",preferWhatsApp:!0})}function vi(n,e){let a="sort",o={...n};const s=document.createElement("div");s.className="ref-overlay-page";const d=[["sort","Sort by"],["date","Date"],["ret","Job Work Return Status"],["eway","E-Waybill Status"],["amt","Job Work Amount"]];function c(){let m="";const p=(u,v,g)=>`
      <button type="button" class="jwf-opt" data-v="${u}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${g===u?"#f5c518":"transparent"};background:${g===u?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${g===u?"600":"400"};color:#111827">
        <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${g===u?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${g===u?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
        <span>${v}</span>
      </button>`;a==="sort"?m=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([u,v])=>p(u,v,o.sortBy)).join(""):a==="date"?m=Ue.map(u=>p(u.id,u.label,o.dateRange)).join(""):a==="ret"?m=["All","Pending","Returned"].map(u=>p(u,u,o.retStatus)).join(""):a==="eway"?m=["All","Generated","Not Generated"].map(u=>p(u,u,o.ewayStatus)).join(""):m=`
        <div class="field"><label>Min Amount (₹)</label><input class="input" type="number" id="jwfMin" value="${r(o.minAmt)}"></div>
        <div class="field"><label>Max Amount (₹)</label><input class="input" type="number" id="jwfMax" value="${r(o.maxAmt)}"></div>`,s.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="jwfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:136px;border-right:1px solid #e5e7eb;background:#fff">
          ${d.map(([u,v])=>`
            <button type="button" class="jwf-cat" data-cat="${u}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;line-height:1.35;font-weight:${a===u?"700":"400"};background:${a===u?"#fefce8":"#fff"};color:${a===u?"#111827":"#4b5563"}">${v}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${m}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="jwfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="jwfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,s.querySelector("#jwfCloseBtn").onclick=()=>s.remove(),s.querySelectorAll(".jwf-cat").forEach(u=>{u.onclick=()=>{a=u.dataset.cat,c()}}),s.querySelectorAll(".jwf-opt").forEach(u=>{u.onclick=()=>{const v=u.dataset.v;a==="sort"?o.sortBy=v:a==="date"?o.dateRange=v:a==="ret"?o.retStatus=v:a==="eway"&&(o.ewayStatus=v),c()}});const l=s.querySelector("#jwfMin");l&&(l.oninput=u=>{o.minAmt=u.target.value});const b=s.querySelector("#jwfMax");b&&(b.oninput=u=>{o.maxAmt=u.target.value}),s.querySelector("#jwfClearBtn").onclick=()=>{o={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""},s.remove(),e(o)},s.querySelector("#jwfApplyBtn").onclick=()=>{s.remove(),e(o)}}document.body.appendChild(s),c()}async function gi(n,e){let a="Job Work",o="",s={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""};async function d(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const m=await A("/api/module-records?module=job-work").catch(()=>[]);c(Array.isArray(m)?m:[])}function c(m){let p=m.filter(f=>!(((typeof f.data=="string"?(()=>{try{return JSON.parse(f.data)}catch{return{}}})():f.data||{}).sub_type||"Job Work")!==a||!ze(f.record_date,s.dateRange)||s.minAmt!==""&&Number(f.amount||0)<Number(s.minAmt)||s.maxAmt!==""&&Number(f.amount||0)>Number(s.maxAmt)||o&&!String((f.doc_number||"")+(f.party_name||"")+(f.title||"")).toLowerCase().includes(o.toLowerCase())));p=[...p].sort((f,i)=>s.sortBy==="oldest"?Number(f.id)-Number(i.id):s.sortBy==="high"?Number(i.amount||0)-Number(f.amount||0):s.sortBy==="low"?Number(f.amount||0)-Number(i.amount||0):Number(i.id)-Number(f.id));const l=!p.length&&!o&&s.dateRange==="all",b=a==="Job Work Return"?"No Job Work Return created yet":"No Job Work created yet",u=a==="Job Work Return"?"Create Job Work Return":"Create Job Work";n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div>
      </div>
      <div class="page-body" style="padding-bottom:92px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="jwSearchInp" value="${r(o)}" placeholder="Search Job Work">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="jwFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0 14px">
          ${["Job Work","Job Work Return"].map(f=>`
            <button type="button" class="jw-tab-btn" data-jtab="${f}" style="padding:11px 8px;border-radius:999px;font-size:14.5px;font-weight:500;background:${a===f?"#31398c":"#e2e8f0"};color:${a===f?"#fff":"#111827"}">${f}</button>
          `).join("")}
        </div>

        ${l?`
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
              <span>📝</span><span>${u}</span>
            </button>
          </div>
        `:p.length?p.map(f=>`
          <div class="ref-inv-card jw-card" data-id="${f.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(f.party_name||f.title||"Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${r(f.doc_number||`JW-${f.id}`)} · ${Q(f.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${q(f.amount)}</div>
                <span class="${ke(f.status)}" style="margin-top:4px;display:inline-block">${r(f.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${r(a)} match current filter.</div>`}
      </div>

      <button type="button" id="jwBottomFabBtn" style="position:fixed;left:50%;transform:translateX(-50%);bottom:18px;background:#f5d04c;color:#111827;padding:13px 26px;border-radius:999px;font-size:15px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,0.22);display:inline-flex;align-items:center;gap:8px;white-space:nowrap;z-index:20">
        <span style="font-size:18px">+</span><span>${u}</span>
      </button>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const v=()=>e.navigate("invoice-create",{invoiceType:"JobWork",subType:a}),g=document.getElementById("jwEmptyCreateBtn");g&&(g.onclick=v),document.getElementById("jwBottomFabBtn").onclick=v,document.getElementById("jwSearchInp").oninput=f=>{o=f.target.value,c(m)},document.getElementById("jwFilterBtn").onclick=()=>{vi(s,f=>{s=f,c(m)})},n.querySelectorAll(".jw-tab-btn").forEach(f=>{f.onclick=()=>{a=f.dataset.jtab,c(m)}}),n.querySelectorAll(".jw-card").forEach(f=>{f.onclick=()=>{const i=m.find(y=>String(y.id)===f.dataset.id);i&&Zt(i,e,{moduleKey:"job-work",onDone:d})}})}d()}async function hi(n,e,{moduleKey:a,title:o}){if(a==="proforma")return fi(n,e);if(a==="job-work")return gi(n,e);if(wt[a])return yi(n,e,wt[a]);let s="",d="all";async function c(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${r(o)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>e.back();const l=await A(`/api/module-records?module=${encodeURIComponent(a)}`);m(l)}function m(l){const b=l.filter(u=>!(!ze(u.record_date,d)||s&&!String((u.title||"")+(u.party_name||"")+(u.doc_number||"")).toLowerCase().includes(s.toLowerCase())));n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${r(o)} (${b.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${r(s)}" placeholder="Search ${r(o)}...">
        <div class="filter-chips">
          ${Ue.map(u=>`<button type="button" class="filter-chip ${d===u.id?"active":""}" data-mdr="${u.id}">${u.label}</button>`).join("")}
        </div>
        ${b.length?b.map(u=>{var v;return`
          <div class="doc-card mod-rec-card" data-id="${u.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(u.title||u.doc_number||o)}</div><div class="text-xs muted">${r(u.party_name||((v=u.data)==null?void 0:v.party)||"-")} · ${Q(u.record_date)}${u.doc_number?` · ${r(u.doc_number)}`:""}</div></div>
              <div style="text-align:right"><div class="fw-700">${q(u.amount)}</div><span class="${ke(u.status)}">${r(u.status)}</span></div>
            </div>
            ${u.notes?`<div class="text-xs muted">${r(u.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${r(o)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>e.back(),document.getElementById("modSearchInp").oninput=u=>{s=u.target.value,m(l)},document.querySelectorAll("[data-mdr]").forEach(u=>{u.onclick=()=>{d=u.dataset.mdr,m(l)}}),document.getElementById("modAddBtn").onclick=()=>p(null),document.querySelectorAll(".mod-rec-card").forEach(u=>{u.onclick=()=>{const v=l.find(g=>String(g.id)===u.dataset.id);v&&p(v)}})}async function p(l){var i,y;const b=((i=e.boot)==null?void 0:i.business)||{},u=typeof(l==null?void 0:l.data)=="string"?(()=>{try{return JSON.parse(l.data)}catch{return{}}})():(l==null?void 0:l.data)||{};let v=[];try{v=await A("/api/invoices")}catch{}const g=((y=e.boot)==null?void 0:y.customers)||[],f=()=>a==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${r(u.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${r(u.ack_no||"")}"></div></div>`:a==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${r(u.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(u.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${r(u.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${r(u.distance_km||"")}"></div></div>`:a==="debit-notes"||a==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${r(u.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${r(u.reason||"Sales/Purchase Return")}"></div></div>`:a==="delivery-challans"||a==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${r(u.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${r(u.purpose||(a==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:a==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${r(u.valid_until||Re(Z(),15))}"></div>`:"";R({title:l?`Edit ${o}`:`New ${o}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${r((l==null?void 0:l.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${r((l==null?void 0:l.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${r((l==null?void 0:l.record_date)||Z())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${r((l==null?void 0:l.party_name)||"")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number((l==null?void 0:l.amount)||0)}"></div>
          </div>
          ${f()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft","Active","Pending","Generated","Completed","Cancelled"].map(h=>`<option ${((l==null?void 0:l.status)||"Active")===h?"selected":""}>${h}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${r((l==null?void 0:l.notes)||"")}</textarea></div>
          ${l?`
            <div class="row-2" style="margin-bottom:8px">
              <button type="button" class="btn btn-outline btn-sm" id="modPrintBtn">Preview / PDF</button>
              <button type="button" class="btn btn-outline btn-sm" id="modWaBtn">WhatsApp</button>
            </div>
            ${a==="proforma-invoices"?'<button type="button" class="btn btn-dark btn-sm" style="width:100%;margin-bottom:8px" id="modConvertProformaBtn">Convert to Tax Invoice</button>':""}
          `:""}
          <div class="row-2">
            ${l?'<button type="button" class="btn btn-danger" id="modDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="modCancelBtn">Cancel</button>'}
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>`,onOpen:()=>{const h=document.getElementById("modCancelBtn");if(h&&(h.onclick=F),document.getElementById("modLinkCustBtn").onclick=()=>vt({title:"Pick Customer",items:g,labelFn:$=>$.name,subFn:$=>$.gstin||$.phone||$.state||"",onSelect:$=>{document.getElementById("modPartyInp").value=$.name}}),document.getElementById("modLinkInvBtn").onclick=()=>vt({title:"Link Existing Invoice",items:v,labelFn:$=>`${$.number} · ${$.customer_name||"Customer"}`,subFn:$=>`${Q($.invoice_date)} · ${q($.grand_total)}`,onSelect:$=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${o} - ${$.number}`),document.getElementById("modPartyInp").value=$.customer_name||"",document.getElementById("modAmtInp").value=Number($.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=$.number);const D=document.querySelector('#modRecForm input[name="linked_invoice"]');D&&(D.value=$.number)}}),l){document.getElementById("modPrintBtn").onclick=()=>{const D={number:l.doc_number||`${a.toUpperCase()}-${l.id}`,invoice_date:l.record_date,customer_name:l.party_name||"Party",taxable_total:l.amount,grand_total:l.amount,notes:l.notes,items:[{product_name:l.title||o,quantity:1,unit:"NOS",rate:l.amount,total:l.amount}]};ge(re(D,b,o),D.number)},document.getElementById("modWaBtn").onclick=()=>{yt(`${o}: ${l.title||l.doc_number}
Party: ${l.party_name||"-"}
Date: ${Q(l.record_date)}
Amount: ${q(l.amount)}
- ${b.name||"Nest Books"}`)};const $=document.getElementById("modConvertProformaBtn");$&&($.onclick=async()=>{var x,w;const D=g.find(k=>(k.name||"").toLowerCase()===(l.party_name||"").toLowerCase())||g[0],T=(w=(x=e.boot)==null?void 0:x.products)==null?void 0:w[0];if(!D||!T)return C("Ensure at least 1 customer and 1 product exist");const E=await A("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:D.id,invoice_type:"Tax",invoice_date:Z(),notes:`Converted from Proforma ${l.doc_number||l.title}`,items:[{product_id:T.id,quantity:1,rate:Number(l.amount||T.sale_price||0),gst_rate:Number(T.gst_rate??18)}]})});await A(`/api/module-records/${l.id}`,{method:"PUT",body:JSON.stringify({...l,status:"Completed"})}),F(),C(`Converted to Tax Invoice ${E.number}`),c()})}const S=document.getElementById("modRecForm");S.onsubmit=async $=>{$.preventDefault();const D=Object.fromEntries(new FormData(S).entries()),T=["title","doc_number","record_date","party_name","amount","status","notes"],E={};Object.entries(D).forEach(([w,k])=>{T.includes(w)||(E[w]=k)});const x={module_key:a,title:D.title,doc_number:D.doc_number,record_date:D.record_date,party_name:D.party_name,amount:Number(D.amount||0),status:D.status,notes:D.notes,data:E};l?await A(`/api/module-records/${l.id}`,{method:"PUT",body:JSON.stringify(x)}):await A("/api/module-records",{method:"POST",body:JSON.stringify(x)}),F(),C(`${o} saved`),c()};const _=document.getElementById("modDelBtn");_&&(_.onclick=async()=>{await A(`/api/module-records/${l.id}`,{method:"DELETE"}),F(),C("Moved to Restore Deleted Docs"),c()})}})}c()}async function hn(n,e,a="customer",o="Payment Receipts"){const s=a==="customer",d=s?"Payment Receipt":"Payment Made",c=e.getScreenState?e.getScreenState(`pay:${a}`,{q:"",dateRange:"all",showFilters:!1}):{};let m=c.q||"",p=c.dateRange||"all",l=!!c.showFilters;const b=()=>{var g;return(g=e.setScreenState)==null?void 0:g.call(e,`pay:${a}`,{q:m,dateRange:p,showFilters:l})};async function u(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${r(d)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const g=await A(`/api/payments?party_type=${a}`);v(g)}function v(g){const f=g.filter(S=>!(!ze(S.payment_date,p)||m&&!String((S.party_name||"")+(S.reference||"")+(S.payment_mode||S.mode||"")).toLowerCase().includes(m.toLowerCase()))),i=!g.length&&!m&&p==="all";n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${r(d)}</h1></div>
        <button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="paySearchInp" value="${r(m)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="payFilterToggleBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${l?`
          <div class="filter-chips" style="margin-bottom:8px">
            ${Ue.map(S=>`<button type="button" class="filter-chip ${p===S.id?"active":""}" data-pdr="${S.id}">${S.label}</button>`).join("")}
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
            <div style="font-size:14px;color:#64748b;margin-top:4px">${s?"Create New Payment Receipt":"Create New Payment Made"}</div>
            <button type="button" class="btn btn-primary" id="payEmptyCreateBtn" style="margin-top:20px;padding:12px 26px;border-radius:999px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>+</span><span>Create New Receipt</span>
            </button>
          </div>
        `:f.length?f.map(S=>`
          <div class="ref-inv-card pay-row-card" data-id="${S.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(S.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${S.reference?`#${r(S.reference)} · `:""}${Q(S.payment_date)} · ${r(S.payment_mode||S.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${s?"#16a34a":"#dc2626"}">${q(S.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const y=()=>e.navigate(s?"receipt-create":"payment-made-create");document.getElementById("pAddBtn").onclick=y;const h=document.getElementById("payEmptyCreateBtn");h&&(h.onclick=y),document.getElementById("payFilterToggleBtn").onclick=()=>{l=!l,b(),v(g)},document.getElementById("paySearchInp").oninput=S=>{m=S.target.value,b(),v(g)},document.querySelectorAll("[data-pdr]").forEach(S=>{S.onclick=()=>{p=S.dataset.pdr,b(),v(g)}}),document.querySelectorAll(".pay-row-card").forEach(S=>{S.onclick=()=>{var x;const _=f.find(w=>String(w.id)===S.dataset.id);if(!_)return;const $=_.payment_mode||_.mode||"Cash",D=((x=e.boot)==null?void 0:x.business)||{},T={number:_.reference||`REC-${_.id}`,invoice_date:_.payment_date,customer_name:_.party_name,taxable_total:_.amount,grand_total:_.amount,items:[{product_name:`${s?"Payment Receipt":"Payment"} (${$})${_.reference?` · ${_.reference}`:""}`,quantity:1,unit:"NOS",rate:_.amount,total:_.amount}]},E=re(T,D,d);R({title:`${s?"Payment Receipt":"Payment Voucher"} #${_.reference||_.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${r(_.party_name||"-")}</div>
              <div class="text-xs muted">${Q(_.payment_date)} · Mode: ${r($)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${q(_.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>ge(E,T.number),document.getElementById("pRecWaBtn").onclick=()=>be({html:E,filename:Ee("payment_receipt",T.number,_.party_name||D.name),title:`${d} ${T.number}`,text:Ne(_.party_name||D.name,D.name),preferWhatsApp:!0})}})}})}u()}async function xi(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>e.back();const o=await A("/api/sales-orders");n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${o.length?o.map(s=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(s.customer_name)}</div><div class="text-xs muted">${r(s.number)} · ${Q(s.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${q(s.grand_total)}</div><span class="${ke(s.status)}">${r(s.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${s.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${s.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${s.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>e.back(),document.getElementById("soAddBtn").onclick=()=>wi(a,e),n.querySelectorAll(".so-conv").forEach(s=>{s.onclick=async()=>{await A(`/api/sales-orders/${s.dataset.id}/convert`,{method:"POST",body:"{}"}),C("Converted to Invoice"),await e.reloadBoot(),a()}}),n.querySelectorAll(".so-del").forEach(s=>{s.onclick=async()=>{await A(`/api/sales-orders/${s.dataset.id}`,{method:"DELETE"}),C("Moved to trash"),a()}})}a()}function wi(n,e){var c,m,p;const a=((c=e.boot)==null?void 0:c.customers)||[],o=((m=e.boot)==null?void 0:m.products)||[],s={customer_id:((p=a[0])==null?void 0:p.id)||"",order_date:Z(),due_date:Re(Z(),10),items:o[0]?[{product_id:o[0].id,product_name:o[0].name,quantity:1,rate:Number(o[0].sale_price||100),gst_rate:Number(o[0].gst_rate??18)}]:[]};function d(){R({title:"Create Sales Order",html:`
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${a.map(l=>`<option value="${l.id}" ${String(l.id)===String(s.customer_id)?"selected":""}>${r(l.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${s.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${s.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${s.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${s.items.map((l,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${r(l.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${b}" type="number" step="0.01" min="0.01" value="${l.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${l.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=l=>{s.customer_id=l.target.value},document.getElementById("soDate").onchange=l=>{s.order_date=l.target.value},document.getElementById("soDue").onchange=l=>{s.due_date=l.target.value},document.getElementById("soAddItemBtn").onclick=()=>vt({title:"Add Product",items:o,labelFn:l=>l.name,subFn:l=>`${q(l.sale_price||0)} · Stock ${Number(l.current_stock??0)}`,onSelect:l=>{s.items.push({product_id:l.id,product_name:l.name,quantity:1,rate:Number(l.sale_price||0),gst_rate:Number(l.gst_rate??18)}),d()}}),document.querySelectorAll(".so-rem").forEach(l=>{l.onclick=()=>{s.items.length>1&&(s.items.splice(Number(l.dataset.idx),1),d())}}),document.querySelectorAll(".so-qty").forEach(l=>{l.oninput=()=>{s.items[Number(l.dataset.idx)].quantity=Number(l.value||1)}}),document.querySelectorAll(".so-rate").forEach(l=>{l.oninput=()=>{s.items[Number(l.dataset.idx)].rate=Number(l.value||0)}}),document.getElementById("soForm").onsubmit=async l=>{l.preventDefault(),await A("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(s.customer_id),order_date:s.order_date,due_date:s.due_date,items:s.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),F(),C("Sales Order saved"),n()}}})}d()}function _i(n=""){const e=String(n||"").split(",").map(s=>s.trim()).filter(Boolean);let a="",o="";if(e.length&&/\b\d{6}\b/.test(e[e.length-1])){const s=e[e.length-1].match(/(\d{6})/);s&&(a=s[1])}return e.length>=2&&(o=e[e.length-1].replace(/[-\s]*\d{6}/,"").trim()||e[e.length-2]||""),{city:o,pincode:a}}async function ki(n,e,a={}){var E;const o=((E=e.boot)==null?void 0:E.business)||{},s=a.editId||null,d=a.editModuleId||null,c=a.invoiceType||"Tax";let m=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,p=!1,l=!0,b=null;const u=Te(o),v=o.state||"Andhra Pradesh (New)",g=o.state_code||ae(v,o.gstin||"")||"37",f={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:Z(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let i={invoice_type:c,sub_type:a.subType||(c==="JobWork"?"Job Work":c==="PurchaseInvoice"?"Purchase Invoice":c==="DeliveryChallan"?"Delivery Challan":c==="CreditNote"?"Credit Note":c==="DebitNote"?"Debit Note":""),retail_prefix:"",customer_id:"",number:"",invoice_date:Z(),due_date:c==="Retail"?Z():Re(Z(),15),supply_date:Z(),reverse_charge:"No",seller_state:v,seller_state_code:g,place_of_supply:v,place_of_supply_code:g,challan_no:"",vehicle_no:"",billing_address:"",billing_state:v,billing_state_code:g,customer_gstin:"",same_as_billing:!0,consignee_name:"",shipping_address:"",consignee_gstin:"",consignee_state:v,consignee_state_code:g,bank_account_holder:u.bank_account_holder,bank_account_number:u.bank_account_number,bank_ifsc:u.bank_ifsc,bank_name:u.bank_name,bank_branch:u.bank_branch,tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:c==="Retail"?"This is an electronically generated document.":o.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:a.attachmentUrl||"",payment_status:c==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:c==="Retail"?"Cash":"UPI",extra:f,items:[]};function y(x){var I,B,j;const k=(i.invoice_type==="PurchaseInvoice"?((I=e.boot)==null?void 0:I.suppliers)||[]:((B=e.boot)==null?void 0:B.customers)||[]).find(W=>String(W.id)===String(x));if(!k)return;const z=((j=e.boot)==null?void 0:j.business)||o,P=k.state||z.state||"Andhra Pradesh (New)",L=k.billing_state_code||ae(P,k.gstin||""),N=k.billing_address||k.address||"",O=k.shipping_address||"",G=k.same_as_billing!==void 0&&k.same_as_billing!==null?!!Number(k.same_as_billing):!O||O===N;i.customer_gstin=k.gstin||"",i.billing_address=N,i.billing_state=P,i.billing_state_code=L,i.place_of_supply=P,i.place_of_supply_code=L,i.same_as_billing=G,i.consignee_name=G?k.name||"":k.shipping_name||k.name||"",i.shipping_address=G?N:O||N,i.consignee_gstin=G?k.gstin||"":k.shipping_gstin||k.gstin||"",i.consignee_state=G?P:k.shipping_state||P,i.consignee_state_code=G?L:k.shipping_state_code||ae(k.shipping_state||P,k.shipping_gstin||k.gstin||"")}if(s)try{const x=await A(`/api/invoices/${s}`),w=x.extra_details&&typeof x.extra_details=="object"?x.extra_details:{},k=Te({bank_account_holder:x.bank_account_holder||u.bank_account_holder,bank_account_number:x.bank_account_number||u.bank_account_number,bank_ifsc:x.bank_ifsc||u.bank_ifsc,bank_name:x.bank_name||u.bank_name,bank_branch:x.bank_branch||u.bank_branch,bank_details:x.bank_details||o.bank_details||""}),z=x.billing_state||x.customer_state||x.place_of_supply||o.state||"Andhra Pradesh (New)",P=x.billing_state_code||ae(z,x.customer_gstin||""),L=x.seller_state||o.state||"Andhra Pradesh (New)",N=x.seller_state_code||o.state_code||ae(L,o.gstin||""),O=x.same_as_billing!==void 0&&x.same_as_billing!==null?!!Number(x.same_as_billing):!x.shipping_address||x.shipping_address===(x.billing_address||x.customer_address||"");i={...i,invoice_type:x.invoice_type||"Tax",customer_id:x.customer_id,number:x.number||"",invoice_date:x.invoice_date||Z(),due_date:x.due_date||Re(Z(),15),supply_date:x.supply_date||x.invoice_date||Z(),reverse_charge:x.reverse_charge||"No",seller_state:L,seller_state_code:N,place_of_supply:x.place_of_supply||z,place_of_supply_code:x.place_of_supply_code||P,challan_no:x.challan_no||"",vehicle_no:x.vehicle_no||"",billing_address:x.billing_address||x.customer_address||"",billing_state:z,billing_state_code:P,customer_gstin:x.customer_gstin||"",same_as_billing:O,consignee_name:x.consignee_name||x.customer_name||"",shipping_address:x.shipping_address||x.billing_address||"",consignee_gstin:x.consignee_gstin||x.customer_gstin||"",consignee_state:x.consignee_state||z,consignee_state_code:x.consignee_state_code||P,...k,cash_discount:Number(x.cash_discount||0),additional_charges:Number(x.additional_charges||0),round_off_auto:Number(x.round_off||0)!==0,terms_conditions:x.terms_conditions||o.terms_conditions||i.terms_conditions,notes:x.notes||"",include_signature:x.include_signature!==0,attachment_url:x.attachment_url||"",payment_status:x.status||"Unpaid",extra:{...f,...w,reverse_charge:x.reverse_charge||"No",supply_date:x.supply_date||x.invoice_date||Z(),challan_no:x.challan_no||"",vehicle_no:x.vehicle_no||""},items:(x.items||[]).map(G=>({product_id:G.product_id,name:G.product_name||"",hsn_sac:G.hsn_sac||"",quantity:Number(G.quantity||1),unit:G.unit||"PCS",rate:Number(G.rate||0),discount_rate:Number(G.discount_rate||0),gst_rate:Number(G.gst_rate||0)}))}}catch(x){C(x.message)}else if(d)try{const k=(await A(`/api/module-records?module=${encodeURIComponent(c==="JobWork"?"job-work":c==="DeliveryChallan"?"delivery-challans":c==="CreditNote"?"credit-notes":"debit-notes")}`)).find(z=>String(z.id)===String(d));if(k){const z=typeof k.data=="string"?(()=>{try{return JSON.parse(k.data)}catch{return{}}})():k.data||{};i={...i,sub_type:z.sub_type||i.sub_type,customer_id:z.customer_id||"",number:k.doc_number||"",invoice_date:k.record_date||Z(),billing_address:z.billing_address||"",customer_gstin:z.customer_gstin||"",notes:k.notes||"",terms_conditions:z.terms_conditions||i.terms_conditions,items:Array.isArray(z.items)?z.items.map(P=>({product_id:P.product_id,name:P.product_name||P.name||"Item",hsn_sac:P.hsn_sac||"",quantity:Number(P.quantity||1),unit:P.unit||"PCS",rate:Number(P.rate||0),discount_rate:Number(P.discount_rate||0),gst_rate:Number(P.gst_rate||0)})):[]}}}catch(x){C(x.message)}function h(){var W;const x=((W=e.boot)==null?void 0:W.business)||o,w=(i.place_of_supply||x.state)&&x.state&&i.place_of_supply!==x.state;let k=0,z=0,P=0,L=0,N=0,O=0;const G=i.items.map(J=>{const V=Number(J.quantity||0),X=Number(J.rate||0),U=Number(J.discount_rate||0),te=Number(J.gst_rate||0),fe=i.tax_inclusive&&te>0?X/(1+te/100):X,de=V*fe,K=de*(U/100),he=Math.max(0,de-K),ye=he*(te/100),se=w?ye:0,le=w?0:ye/2,He=w?0:ye/2;return k+=de,z+=K,P+=he,L+=le,N+=He,O+=se,{...J,effective_rate:Number(fe.toFixed(4)),taxable_amount:he,cgst:le,sgst:He,igst:se,total:he+ye}}),I=P+L+N+O-Number(i.cash_discount||0)+Number(i.additional_charges||0),B=i.round_off_auto?Math.round(I)-I:0,j=Math.max(0,I+B);return{interState:w,subtotal:k,discountTotal:z,taxable:P,cgst:L,sgst:N,igst:O,roundOff:B,grand:j,computedItems:G}}function S(x){const w=i.items[x];w&&R({title:`Edit ${w.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${w.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${kt.map(k=>`<option ${k===w.unit?"selected":""}>${k}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${w.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${w.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${at.map(k=>`<option value="${k}" ${Number(w.gst_rate)===k?"selected":""}>${k}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r(w.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=k=>{k.preventDefault();const z=Object.fromEntries(new FormData(k.target).entries());i.items[x]={...w,quantity:Number(z.quantity||1),unit:z.unit,rate:Number(z.rate||0),discount_rate:Number(z.discount_rate||0),gst_rate:Number(z.gst_rate||0),hsn_sac:z.hsn_sac},F(),_()}}})}function _(){var J,V,X;if(i.invoice_type==="Retail"){D();return}const x=((J=e.boot)==null?void 0:J.business)||{},w=i.invoice_type==="PurchaseInvoice"?((V=e.boot)==null?void 0:V.suppliers)||[]:((X=e.boot)==null?void 0:X.customers)||[],k=h(),z=w.find(U=>String(U.id)===String(i.customer_id)),P=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":i.invoice_type==="DebitNote"?"Debit Note":i.invoice_type==="CreditNote"?i.sub_type||"Credit Note":i.invoice_type==="DeliveryChallan"?i.sub_type||"Delivery Challan":i.invoice_type==="PurchaseInvoice"?i.sub_type||"Purchase Invoice":i.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",L=i.invoice_type==="Proforma",N=i.invoice_type==="DebitNote",O=i.invoice_type==="CreditNote",G=i.invoice_type==="DeliveryChallan",I=i.invoice_type==="JobWork",B=i.invoice_type==="PurchaseInvoice",j=N||O||G||I,W=s||d?I?`Edit ${i.sub_type||"Job Work"}`:B?"Edit Purchase Invoice":G?`Edit ${i.sub_type||"Delivery Challan"}`:O?"Edit Credit Note":N?"Edit Debit Note":L?"Edit Proforma Invoice":"Edit Invoice":I?`Create ${i.sub_type||"Job Work"}`:B?"Create Purchase Invoice":G?`Create ${i.sub_type||"Delivery Challan"}`:O?"Create Credit Note":N?"Create Debit Note":L?"Create Proforma Invoice":"Create Invoice";n.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${r(W)}</h1>
        </div>
        ${I?"":'<button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>'}
      </div>

      ${O?`
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note","Sales Return"].map(U=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${U}" ${(i.sub_type||"Credit Note")===U?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${U}</span>
            </label>
          `).join("")}
        </div>
      `:G?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan","Inward Delivery Challan"].map(U=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${U}" ${(i.sub_type||"Delivery Challan")===U?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${U}</span>
            </label>
          `).join("")}
        </div>
      `:B?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:24px;overflow-x:auto">
          ${["Purchase Invoice","Bill Of Supply"].map(U=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="purSubType" value="${U}" ${(i.sub_type||"Purchase Invoice")===U?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${U}</span>
            </label>
          `).join("")}
        </div>
      `:I?"":`
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${r(P)}</span>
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
            <div class="field"><label>Invoice Number</label><input class="input" id="invNoInp" value="${r(i.number)}" placeholder="Auto"></div>
            <div class="field"><label>Invoice Date</label><input class="input" type="date" id="invDateInp" value="${r(i.invoice_date)}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Date of Supply</label><input class="input" type="date" id="invSupplyDateInp" value="${r(i.supply_date||i.invoice_date)}"></div>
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
                ${Se.map(U=>`<option value="${r(U)}" ${U===i.seller_state?"selected":""}>${r(U)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>State Code</label><input class="input" id="invSellerCodeInp" value="${r(i.seller_state_code||"")}" placeholder="37" maxlength="4"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Place of Supply</label>
              <select class="select" id="invPosSel">
                ${Se.map(U=>`<option value="${r(U)}" ${U===i.place_of_supply?"selected":""}>${r(U)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Challan Number</label><input class="input" id="invChallanInp" value="${r(i.challan_no||"")}" placeholder="Optional"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Vehicle Number</label><input class="input" id="invVehicleInp" value="${r(i.vehicle_no||"")}" placeholder="AP31AB1234"></div>
            <div class="field"><label>Due Date / Status</label>
              <div style="display:flex;gap:6px">
                <input class="input" type="date" id="invDueDateInp" value="${r(i.due_date)}" style="flex:1;min-width:0;padding:8px 6px">
                <select class="select" id="invPayStatusSel" style="width:92px;padding:8px 6px">
                  ${["Unpaid","Paid","Partial","Draft"].map(U=>`<option value="${U}" ${i.payment_status===U?"selected":""}>${U}</option>`).join("")}
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Block 2: Company Details Header -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0;gap:10px">
            <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0">
              ${x.logo_url?`<img src="${r(Le(x.logo_url))}" alt="Logo" style="width:44px;height:44px;border-radius:8px;object-fit:contain;border:1px solid #e2e8f0;background:#fff">`:""}
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:700;color:#111827">${r(x.name||"My Company")}</div>
                <div class="text-xs muted" style="white-space:normal">${r([x.address,x.city,x.state,x.pincode].filter(Boolean).join(", "))}</div>
                <div class="text-xs muted">${r([x.phone?`Mob: ${x.phone}`:"",x.email].filter(Boolean).join(" · "))}</div>
                ${x.gstin?`<div class="text-xs" style="color:#31398c;font-weight:600">GSTIN: ${r(x.gstin)} (Code: ${r(x.state_code||ae(x.state||"",x.gstin||"")||"")})</div>`:""}
              </div>
            </div>
            <span style="font-size:18px;color:#31398c;font-weight:600;white-space:nowrap">Edit ›</span>
          </button>
        </div>

        <!-- Block 3: Customer Details (Receiver | Billed to & Consignee | Shipped to) -->
        <div class="ref-block" style="gap:10px">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827">
              <span>👤</span><span>${B?"Seller Details":"Customer Details"}</span>
            </div>
            ${z?'<button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change Buyer</button>':""}
          </div>
          ${z?`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div style="font-size:14px;font-weight:700;color:#111827">${r(z.name)}</div>
              <div class="text-xs muted" style="margin-top:2px">Details of Receiver (Billed to)</div>
            </div>
            <div class="field"><label>Billing Address</label><textarea class="textarea" id="invBillAddrInp" style="min-height:54px">${r(i.billing_address)}</textarea></div>
            <div class="row-2">
              <div class="field"><label>Receiver GSTIN</label><input class="input" id="invCustGstinInp" value="${r(i.customer_gstin)}" placeholder="Optional 15-digit GSTIN"></div>
              <div class="field"><label>State &amp; Code</label>
                <div style="display:flex;gap:6px">
                  <select class="select" id="invBillStateSel" style="flex:1;min-width:0">${Se.map(U=>`<option value="${r(U)}" ${U===i.billing_state?"selected":""}>${r(U)}</option>`).join("")}</select>
                  <input class="input" id="invBillStateCodeInp" value="${r(i.billing_state_code||"")}" placeholder="37" maxlength="4" style="width:54px;text-align:center">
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
                <div class="field"><label>Consignee Name</label><input class="input" id="invConsNameInp" value="${r(i.consignee_name)}" placeholder="Consignee / Receiver Name"></div>
                <div class="field"><label>Shipping Address</label><textarea class="textarea" id="invShipAddrInp" style="min-height:54px">${r(i.shipping_address)}</textarea></div>
                <div class="row-2">
                  <div class="field"><label>Consignee GSTIN</label><input class="input" id="invConsGstinInp" value="${r(i.consignee_gstin)}"></div>
                  <div class="field"><label>State &amp; Code</label>
                    <div style="display:flex;gap:6px">
                      <select class="select" id="invConsStateSel" style="flex:1;min-width:0">${Se.map(U=>`<option value="${r(U)}" ${U===i.consignee_state?"selected":""}>${r(U)}</option>`).join("")}</select>
                      <input class="input" id="invConsStateCodeInp" value="${r(i.consignee_state_code||"")}" placeholder="37" maxlength="4" style="width:54px;text-align:center">
                    </div>
                  </div>
                </div>
              </div>
            `}
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">${B?"+ Add Seller":"+ Select Buyer"}</button>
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

          ${k.computedItems.map((U,te)=>`
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${r(U.name)}</strong>
                <strong style="font-size:14px;color:#111827">${q(U.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${U.quantity} ${r(U.unit)} × ${q(U.rate)} · GST ${U.gst_rate}%</span>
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
        ${!s&&!j&&!B?`
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(i.record_payment_amount||0)>0?`✓ Received ${q(i.record_payment_amount)} (${r(i.record_payment_mode)})`:"+ Receive Payment"}
            </button>
          </div>
        `:""}

        <!-- Collapsible Optional Details (Images 3, 8, 9) -->
        <div class="ref-block" style="padding-top:10px;padding-bottom:10px">
          <button type="button" id="toggleOptionalBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${l?"▾":"▸"}</span>
          </button>

          ${l?`
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🚚</span><span style="font-size:15px">Transport Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${i.extra.vehicle_no||i.extra.challan_no?"Edit":"+ Add"}</button>
            </div>

            ${G||B||I?`
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${i.notes?"Edit":"+ Add"}</button>
              </div>
            `:""}

            ${B?`
              <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Purchase Document</span></div>
                <button type="button" id="optAttachDocBtn" style="width:104px;height:124px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden">
                  ${i.attachment_url?`<img src="${r(Le(i.attachment_url))}" alt="Attached bill" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
                </button>
              </div>
            `:""}

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${i.extra.additional_fields.map((U,te)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${r(U.label)}:</strong> ${r(U.value)}</span>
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
              <button type="button" class="btn-pill-indigo" id="optOtherBtn">${i.cash_discount||i.additional_charges||i.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🏦</span><span style="font-size:15px">Bank Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${i.bank_account_number||x.bank_account_number||x.bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <button type="button" class="ref-terms-box" id="optTermsBoxBtn" style="width:100%;text-align:left">
                <span style="flex:1;white-space:pre-line">${r(i.terms_conditions.split(`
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
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(k.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${s||d?B?"Update Purchase Invoice":j?"Update":L?"Update Proforma Invoice":"Update Invoice":B?"Save Purchase Invoice":j?"Save":L?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,$()}function $(){document.getElementById("invFormBackBtn").onclick=()=>e.back();const x=document.getElementById("retGearBtn");x&&(x.onclick=()=>{const I={number:i.number||"RET-1",invoice_date:i.invoice_date,invoice_type:"Retail",customer_name:(selBuyer==null?void 0:selBuyer.name)||"Cash Sale",billing_address:i.billing_address||(selBuyer==null?void 0:selBuyer.billing_address)||"",customer_gstin:i.customer_gstin||(selBuyer==null?void 0:selBuyer.gstin)||"",taxable_total:t.taxable,cgst_total:t.cgst,sgst_total:t.sgst,igst_total:t.igst,grand_total:t.grand,items:t.computedItems.map(B=>({...B,product_name:B.name}))};Pt(e,I,i,()=>_())});const w=document.getElementById("invGearBtn");w&&(w.onclick=()=>{var W;const I=h(),B=(((W=e.boot)==null?void 0:W.customers)||[]).find(J=>String(J.id)===String(i.customer_id)),j={number:i.number||"INV1",invoice_date:i.invoice_date,due_date:i.due_date,supply_date:i.supply_date||i.invoice_date,reverse_charge:i.reverse_charge||"No",seller_state:i.seller_state,seller_state_code:i.seller_state_code,place_of_supply:i.place_of_supply,place_of_supply_code:i.place_of_supply_code,challan_no:i.challan_no,vehicle_no:i.vehicle_no,invoice_type:i.invoice_type,customer_name:(B==null?void 0:B.name)||"Sample Buyer",billing_address:i.billing_address||(B==null?void 0:B.billing_address)||"",customer_gstin:i.customer_gstin||(B==null?void 0:B.gstin)||"",customer_phone:(B==null?void 0:B.phone)||"",customer_state:i.billing_state||i.place_of_supply,billing_state:i.billing_state||i.place_of_supply,billing_state_code:i.billing_state_code||i.place_of_supply_code,same_as_billing:i.same_as_billing?1:0,consignee_name:i.same_as_billing?(B==null?void 0:B.name)||"Sample Buyer":i.consignee_name,shipping_address:i.same_as_billing?i.billing_address||(B==null?void 0:B.billing_address)||"":i.shipping_address,consignee_gstin:i.same_as_billing?i.customer_gstin||(B==null?void 0:B.gstin)||"":i.consignee_gstin,consignee_state:i.same_as_billing?i.billing_state||i.place_of_supply:i.consignee_state,consignee_state_code:i.same_as_billing?i.billing_state_code||i.place_of_supply_code:i.consignee_state_code,bank_account_holder:i.bank_account_holder,bank_account_number:i.bank_account_number,bank_ifsc:i.bank_ifsc,bank_name:i.bank_name,bank_branch:i.bank_branch,upi_id:curBiz.upi_id||"",taxable_total:I.taxable,cgst_total:I.cgst,sgst_total:I.sgst,igst_total:I.igst,grand_total:I.grand,terms_conditions:i.terms_conditions,include_signature:i.include_signature?1:0,items:I.computedItems.map(J=>({product_name:J.name,hsn_sac:J.hsn_sac,quantity:J.quantity,unit:J.unit,rate:J.rate,discount_rate:J.discount_rate,gst_rate:J.gst_rate,total:J.total}))};Pt(e,j,i,()=>_())}),document.querySelectorAll('input[name="cnSubType"]').forEach(I=>{I.onchange=()=>{I.checked&&(i.sub_type=I.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach(I=>{I.onchange=()=>{I.checked&&(i.sub_type=I.value,_())}}),document.querySelectorAll('input[name="purSubType"]').forEach(I=>{I.onchange=()=>{I.checked&&(i.sub_type=I.value)}});const k=document.getElementById("optAttachDocBtn");k&&(k.onclick=async()=>{const I=await Me();if(!I)return;const B=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:I.dataBase64,folder:"purchases",filename:I.filename})});i.attachment_url=B.url,C("Purchase document attached"),_()});const z=document.getElementById("optNotesBtn");z&&(z.onclick=()=>{R({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${r(i.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=I=>{I.preventDefault(),i.notes=I.target.notes.value.trim(),F(),_()}}})});const P=document.getElementById("invTypePickBtn");P&&(P.onclick=()=>{R({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach(I=>{I.onclick=()=>{var B;if(i.invoice_type=I.dataset.picktype,i.invoice_type==="Retail"){const j=(((B=e.boot)==null?void 0:B.customers)||[]).find(W=>/cash|walk[-\s]?in/i.test(W.name||""));j&&!i.customer_id&&(i.customer_id=j.id,y(j.id)),i.payment_status="Paid"}F(),_()}})}})});const L=(I,B)=>{const j=document.getElementById(I);j&&(j.oninput=W=>B(W.target.value))},N=(I,B)=>{const j=document.getElementById(I);j&&(j.onchange=W=>B(W.target.value,W.target))};L("invNoInp",I=>{i.number=I}),N("invDateInp",I=>{i.invoice_date=I}),N("invSupplyDateInp",I=>{i.supply_date=I,i.extra.supply_date=I}),N("invRevChargeSel",I=>{i.reverse_charge=I,i.extra.reverse_charge=I}),N("invSellerStateSel",I=>{var j;i.seller_state=I;const B=ae(I,(((j=e.boot)==null?void 0:j.business)||{}).gstin||"");if(B){i.seller_state_code=B;const W=document.getElementById("invSellerCodeInp");W&&(W.value=B)}}),L("invSellerCodeInp",I=>{i.seller_state_code=I.trim()}),N("invPosSel",I=>{i.place_of_supply=I,i.place_of_supply_code=ae(I,i.customer_gstin||""),_()}),L("invChallanInp",I=>{i.challan_no=I,i.extra.challan_no=I}),L("invVehicleInp",I=>{i.vehicle_no=I.toUpperCase(),i.extra.vehicle_no=I.toUpperCase()}),N("invDueDateInp",I=>{i.due_date=I}),N("invPayStatusSel",I=>{i.payment_status=I}),document.getElementById("invEditBizRowBtn").onclick=()=>je(e,()=>{var j;const I=((j=e.boot)==null?void 0:j.business)||{},B=Te(I);i.seller_state=I.state||i.seller_state,i.seller_state_code=I.state_code||ae(i.seller_state,I.gstin||""),i.bank_account_holder=B.bank_account_holder||i.bank_account_holder,i.bank_account_number=B.bank_account_number||i.bank_account_number,i.bank_ifsc=B.bank_ifsc||i.bank_ifsc,i.bank_name=B.bank_name||i.bank_name,i.bank_branch=B.bank_branch||i.bank_branch,_()}),L("invBillAddrInp",I=>{i.billing_address=I}),L("invCustGstinInp",I=>{i.customer_gstin=I.toUpperCase().trim();const B=ae("",i.customer_gstin);if(B){i.billing_state_code=B,i.place_of_supply_code=B;const j=document.getElementById("invBillStateCodeInp");j&&(j.value=B)}}),N("invBillStateSel",I=>{i.billing_state=I,i.place_of_supply=I;const B=ae(I,i.customer_gstin||"");B&&(i.billing_state_code=B,i.place_of_supply_code=B),_()}),L("invBillStateCodeInp",I=>{i.billing_state_code=I.trim(),i.place_of_supply_code=I.trim()}),N("invSameBillChk",(I,B)=>{var j;if(i.same_as_billing=B.checked,B.checked){const W=(((j=e.boot)==null?void 0:j.customers)||[]).find(J=>String(J.id)===String(i.customer_id));i.consignee_name=(W==null?void 0:W.name)||i.consignee_name,i.shipping_address=i.billing_address,i.consignee_gstin=i.customer_gstin,i.consignee_state=i.billing_state,i.consignee_state_code=i.billing_state_code}_()}),L("invConsNameInp",I=>{i.consignee_name=I}),L("invShipAddrInp",I=>{i.shipping_address=I}),L("invConsGstinInp",I=>{i.consignee_gstin=I.toUpperCase().trim();const B=ae("",i.consignee_gstin);if(B){i.consignee_state_code=B;const j=document.getElementById("invConsStateCodeInp");j&&(j.value=B)}}),N("invConsStateSel",I=>{i.consignee_state=I;const B=ae(I,i.consignee_gstin||"");if(B){i.consignee_state_code=B;const j=document.getElementById("invConsStateCodeInp");j&&(j.value=B)}}),L("invConsStateCodeInp",I=>{i.consignee_state_code=I.trim()}),document.getElementById("selectBuyerBtn").onclick=()=>Ze(e,I=>{i.customer_id=I.id,y(I.id),_()},{mode:i.invoice_type==="PurchaseInvoice"?"seller":"buyer"}),document.getElementById("addItemOverlayBtn").onclick=()=>nt(e,i.items,I=>{i.items=I,_()});const O=document.getElementById("invTaxIncChk");O&&(O.onchange=I=>{i.tax_inclusive=I.target.checked,_()}),document.querySelectorAll(".edit-line-btn").forEach(I=>{I.onclick=()=>S(Number(I.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(I=>{I.onclick=()=>{i.items.splice(Number(I.dataset.idx),1),_()}});const G=document.getElementById("recPaySheetBtn");G&&(G.onclick=()=>{const I=h().grand;R({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${r(i.record_payment_amount||(I?I.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(B=>`<option ${i.record_payment_mode===B?"selected":""}>${B}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=B=>{B.preventDefault();const j=Number(B.target.amount.value||0);i.record_payment_amount=j>0?String(j):"",i.record_payment_mode=B.target.mode.value,j>=I&&I>0?i.payment_status="Paid":j>0&&(i.payment_status="Partial"),F(),_()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{l=!l,_()},l&&(document.getElementById("optTransportBtn").onclick=()=>{R({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${r(i.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(i.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${r(i.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${i.extra.reverse_charge==="No"?"selected":""}>No</option><option ${i.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=I=>{I.preventDefault();const B=Object.fromEntries(new FormData(I.target).entries());i.extra={...i.extra,...B},i.challan_no=B.challan_no||"",i.vehicle_no=(B.vehicle_no||"").toUpperCase(),i.supply_date=B.supply_date||i.supply_date,i.reverse_charge=B.reverse_charge||"No",F(),_()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{R({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=I=>{I.preventDefault(),i.extra.additional_fields.push({label:I.target.label.value,value:I.target.value.value}),F(),_()}}})},document.querySelectorAll(".rem-add-field").forEach(I=>{I.onclick=()=>{i.extra.additional_fields.splice(Number(I.dataset.i),1),_()}}),document.getElementById("optOtherBtn").onclick=()=>{R({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${i.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${i.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${i.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${r(i.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=I=>{I.preventDefault(),i.cash_discount=Number(I.target.cash_discount.value||0),i.additional_charges=Number(I.target.additional_charges.value||0),i.round_off_auto=I.target.round_off.checked,i.notes=I.target.notes.value,F(),_()}}})},document.getElementById("optBankBtn").onclick=()=>{var j;const I=((j=e.boot)==null?void 0:j.business)||{},B=Te({...I,...i});R({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Account Holder Name</label><input class="input" name="bank_account_holder" value="${r(B.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
            <div class="row-2">
              <div class="field"><label>Account Number</label><input class="input" name="bank_account_number" value="${r(B.bank_account_number)}" placeholder="922020039990790"></div>
              <div class="field"><label>IFSC Code</label><input class="input" name="bank_ifsc" value="${r(B.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Bank Name</label><input class="input" name="bank_name" value="${r(B.bank_name)}" placeholder="Axis Bank"></div>
              <div class="field"><label>Bank Branch Name</label><input class="input" name="bank_branch" value="${r(B.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
            </div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${r(I.upi_id||"")}" placeholder="business@upi"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async W=>{W.preventDefault();const J=Object.fromEntries(new FormData(W.target).entries()),V=(J.bank_ifsc||"").trim().toUpperCase();if(V&&!Ht(V)){C("Invalid IFSC Code (format: e.g. UTIB0001888)");return}const X={bank_account_holder:(J.bank_account_holder||"").trim(),bank_account_number:(J.bank_account_number||"").trim(),bank_ifsc:V,bank_name:(J.bank_name||"").trim(),bank_branch:(J.bank_branch||"").trim(),upi_id:(J.upi_id||"").trim()},U=Gt(X);Object.assign(i,X),await A("/api/business",{method:"PUT",body:JSON.stringify({...I,...X,bank_details:U})}),await e.reloadBoot(),F(),C("Bank details saved"),_()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{R({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${r(i.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=I=>{I.preventDefault(),i.terms_conditions=I.target.terms.value,F(),_()}}})},document.getElementById("optSigBtn").onclick=()=>{R({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${i.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=I=>{i.include_signature=I.target.checked,_()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const I=h();R({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${q(I.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${q(I.taxable)}</strong></div>
          ${I.interState?`<div class="list-row"><span>IGST</span><strong>${q(I.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${q(I.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${q(I.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${q(I.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${q(I.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>T()}function D(){var G,I;const x=((G=e.boot)==null?void 0:G.business)||{},w=((I=e.boot)==null?void 0:I.customers)||[],k=h(),z=w.find(B=>String(B.id)===String(i.customer_id)),P=Number((k.cgst+k.sgst+k.igst).toFixed(2)),L=B=>Number(B||0).toFixed(2),N=B=>Number(B||0)%1===0?String(Number(B||0)):Number(B||0).toFixed(2);n.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${b?"Retail Invoice":s?"Edit Retail Invoice":"Create Retail Invoice"}</h1>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <button type="button" id="retGearBtn" style="font-size:20px;padding:4px 6px;color:#111827" aria-label="Invoice Settings">⚙</button>
          <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
            ${b?"Update":s?"Save":"Create"}
          </button>
        </div>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${r(i.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${r(i.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${r(i.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${b?"86px":"24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${r(x.name||"Flybirdmedia")}</div>
            ${x.address?`<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${r(x.address)}</div>`:""}
            ${x.state?`<div class="text-sm muted">${r(x.state)}</div>`:""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${z?`
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${r(z.name)}</div>
                ${z.phone||z.email?`<div class="text-xs muted">${r(z.phone||z.email)}</div>`:""}
              </div>
            `:'<span style="font-size:16px;color:#dcc05a">Add Buyer</span>'}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${i.items.map((B,j)=>{const W=Number(B.quantity||0)*Number(B.rate||0)*(1-Number(B.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${r(B.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${j}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${j}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${N(B.quantity)} x ${N(B.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${N(W)}</strong>
              </div>
            </div>`}).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${i.items.length>0||b?`
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${L(k.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${L(k.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${L(P)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${L(P)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${L(k.grand)}</span></div>
          </div>
        `:""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${r(i.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${r(i.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${r(i.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${r(i.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${r(i.terms_conditions)}">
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
    `,document.getElementById("invFormBackBtn").onclick=()=>e.back();const O=document.getElementById("retGearBtn");if(O&&(O.onclick=()=>{const B={number:i.number||"RET-1",invoice_date:i.invoice_date,invoice_type:"Retail",customer_name:(z==null?void 0:z.name)||"Cash Sale",billing_address:i.billing_address||(z==null?void 0:z.billing_address)||"",customer_gstin:i.customer_gstin||(z==null?void 0:z.gstin)||"",taxable_total:k.taxable,cgst_total:k.cgst,sgst_total:k.sgst,igst_total:k.igst,grand_total:k.grand,items:k.computedItems.map(j=>({...j,product_name:j.name}))};Pt(e,B,i,()=>_())}),document.getElementById("retDateInp").onchange=B=>{i.invoice_date=B.target.value},document.getElementById("retPrefixInp").oninput=B=>{i.retail_prefix=B.target.value},document.getElementById("retNoInp").oninput=B=>{i.number=B.target.value},document.getElementById("retEditBizBtn").onclick=()=>je(e,()=>_()),document.getElementById("retAddBuyerBtn").onclick=()=>$i(e,B=>{i.customer_id=B.id,y(B.id),_()}),document.getElementById("retPickBuyerListBtn").onclick=()=>Ze(e,B=>{i.customer_id=B.id,y(B.id),_()}),document.getElementById("retAddProdBtn").onclick=()=>nt(e,i.items,B=>{i.items=B,_()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(B=>{B.onclick=()=>S(Number(B.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(B=>{B.onclick=()=>{i.items.splice(Number(B.dataset.idx),1),_()}}),document.getElementById("retOptF1").oninput=B=>{i.extra.opt_f1=B.target.value},document.getElementById("retOptV1").oninput=B=>{i.extra.opt_v1=B.target.value},document.getElementById("retOptF2").oninput=B=>{i.extra.opt_f2=B.target.value},document.getElementById("retOptV2").oninput=B=>{i.extra.opt_v2=B.target.value},document.getElementById("retTermsInp").oninput=B=>{i.terms_conditions=B.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>T(),b){const B=b,j=re(B,x,"Retail Invoice"),W=Ee("retail_invoice",B.number,B.customer_name||x.name),J=Ne(B.customer_name||x.name,x.name);document.getElementById("retBarPreview").onclick=()=>xt(B.id,e),document.getElementById("retBarSend").onclick=()=>be({html:j,filename:W,title:`Retail Invoice ${B.number}`,text:J,phone:B.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>be({html:j,filename:W,title:`Retail Invoice ${B.number}`,text:J,phone:B.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>be({html:j,filename:W,title:`Retail Invoice ${B.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>ge(j,B.number)}}async function T(){var w,k,z,P,L;if(p)return;if(!i.customer_id&&i.invoice_type==="Retail"){const N=((w=e.boot)==null?void 0:w.customers)||[],O=N.find(G=>/cash|walk[-\s]?in/i.test(G.name||""))||N[0];O&&(i.customer_id=O.id)}if(!i.customer_id){C("Select a Buyer first");return}if(!i.items.length){C("Add at least one item");return}p=!0;const x=document.getElementById("saveInvoiceBtn");x&&(x.disabled=!0,x.textContent="Saving...");try{const N=h(),O=[i.extra.opt_f1&&i.extra.opt_v1?`${i.extra.opt_f1}: ${i.extra.opt_v1}`:"",i.extra.opt_f2&&i.extra.opt_v2?`${i.extra.opt_f2}: ${i.extra.opt_v2}`:""].filter(Boolean),G=[i.notes,...O,...i.extra.additional_fields.map(V=>`${V.label}: ${V.value}`)].filter(Boolean).join(" | ");let I=i.number.trim();I&&i.retail_prefix.trim()&&!I.startsWith(i.retail_prefix.trim())&&(I=`${i.retail_prefix.trim()}${I}`);const B=(i.invoice_type==="PurchaseInvoice"?((k=e.boot)==null?void 0:k.suppliers)||[]:((z=e.boot)==null?void 0:z.customers)||[]).find(V=>String(V.id)===String(i.customer_id)),j={customer_id:Number(i.customer_id),number:I||void 0,invoice_date:i.invoice_date,due_date:i.due_date,supply_date:i.supply_date||i.invoice_date,reverse_charge:i.reverse_charge||"No",seller_state:i.seller_state,seller_state_code:i.seller_state_code,place_of_supply:i.place_of_supply,place_of_supply_code:i.place_of_supply_code||ae(i.place_of_supply,i.customer_gstin||""),challan_no:i.challan_no||"",vehicle_no:i.vehicle_no||"",invoice_type:i.invoice_type,billing_address:i.billing_address,billing_state:i.billing_state||i.place_of_supply,billing_state_code:i.billing_state_code||i.place_of_supply_code,customer_gstin:i.customer_gstin,same_as_billing:i.same_as_billing?1:0,consignee_name:i.same_as_billing?(B==null?void 0:B.name)||"":i.consignee_name,shipping_address:i.same_as_billing?i.billing_address:i.shipping_address,consignee_gstin:i.same_as_billing?i.customer_gstin:i.consignee_gstin,consignee_state:i.same_as_billing?i.billing_state||i.place_of_supply:i.consignee_state,consignee_state_code:i.same_as_billing?i.billing_state_code||i.place_of_supply_code:i.consignee_state_code,bank_account_holder:i.bank_account_holder||"",bank_account_number:i.bank_account_number||"",bank_ifsc:i.bank_ifsc||"",bank_name:i.bank_name||"",bank_branch:i.bank_branch||"",extra_details:{transporter:i.extra.transporter||"",po_number:i.extra.po_number||"",additional_fields:i.extra.additional_fields||[],opt_f1:i.extra.opt_f1||"",opt_v1:i.extra.opt_v1||"",opt_f2:i.extra.opt_f2||"",opt_v2:i.extra.opt_v2||""},cash_discount:Number(i.cash_discount||0),additional_charges:Number(i.additional_charges||0),round_off:Number(N.roundOff.toFixed(2)),terms_conditions:i.terms_conditions,notes:G,attachment_url:i.attachment_url||null,include_signature:i.include_signature?1:0,status:i.payment_status,client_request_id:m,record_payment_amount:i.record_payment_amount?Number(i.record_payment_amount):0,record_payment_mode:i.record_payment_mode,items:N.computedItems.map(V=>({product_id:Number(V.product_id),hsn_sac:V.hsn_sac,quantity:Number(V.quantity||1),unit:V.unit,rate:Number(V.effective_rate||0),discount_rate:Number(V.discount_rate||0),gst_rate:Number(V.gst_rate||0)}))};if(i.invoice_type==="PurchaseInvoice"){await A("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(i.customer_id),supplier_invoice_number:j.number||void 0,purchase_date:i.invoice_date,notes:G,attachment_url:i.attachment_url||null,items:N.computedItems.map(V=>({product_id:Number(V.product_id),quantity:Number(V.quantity||1),unit:V.unit,rate:Number(V.effective_rate||0),gst_rate:Number(V.gst_rate||0)}))})}),await e.reloadBoot(),C("Purchase Invoice saved & stock increased"),e.navigate("purchases");return}if(i.invoice_type==="DebitNote"||i.invoice_type==="CreditNote"||i.invoice_type==="DeliveryChallan"||i.invoice_type==="JobWork"){const V=i.invoice_type==="CreditNote",X=i.invoice_type==="DeliveryChallan",U=i.invoice_type==="JobWork",te=U?"job-work":X?"delivery-challans":V?"credit-notes":"debit-notes",fe=U?i.sub_type||"Job Work":X?i.sub_type||"Delivery Challan":V?i.sub_type||"Credit Note":i.sub_type||"Debit Note",de=U?"JW":X?"DC":V?"CN":"DN",K=(((P=e.boot)==null?void 0:P.customers)||[]).find(se=>String(se.id)===String(i.customer_id)),he={module_key:te,doc_number:j.number||`${de}-${Date.now().toString().slice(-4)}`,title:`${fe} - ${(K==null?void 0:K.name)||"Party"}`,party_name:(K==null?void 0:K.name)||"Party",record_date:i.invoice_date,amount:Number(N.grand.toFixed(2)),status:"Active",notes:G,data:{sub_type:fe,customer_id:Number(i.customer_id),customer_gstin:i.customer_gstin||(K==null?void 0:K.gstin)||"",customer_phone:(K==null?void 0:K.phone)||"",billing_address:i.billing_address,taxable_total:Number(N.taxable.toFixed(2)),cgst_total:Number(N.cgst.toFixed(2)),sgst_total:Number(N.sgst.toFixed(2)),igst_total:Number(N.igst.toFixed(2)),terms_conditions:i.terms_conditions,items:N.computedItems.map(se=>({product_id:se.product_id,product_name:se.name,hsn_sac:se.hsn_sac,quantity:se.quantity,unit:se.unit,rate:se.rate,discount_rate:se.discount_rate,gst_rate:se.gst_rate,total:se.total}))}};let ye;d?(ye=await A(`/api/module-records/${d}`,{method:"PUT",body:JSON.stringify(he)}),ye={id:d,...he,...ye},C(`${fe} updated`)):(ye={id:(await A("/api/module-records",{method:"POST",body:JSON.stringify(he)})).id,...he},C(`${fe} saved — opening PDF Draft`)),await Zt(ye,e,{moduleKey:te,onDone:()=>e.navigate(`module-${te}`)});return}const W=s||(b==null?void 0:b.id)||null;let J=W;if(W)await A(`/api/invoices/${W}`,{method:"PUT",body:JSON.stringify(j)}),C("Invoice updated");else{const V=await A("/api/invoices",{method:"POST",body:JSON.stringify(j)});J=V.id,V.number&&(i.number=V.number)}if(await e.reloadBoot(),i.invoice_type==="Retail"&&J)b=await A(`/api/invoices/${J}`),_(),Bi(b,((L=e.boot)==null?void 0:L.business)||{});else if(J){C("Invoice saved — opening PDF Draft");const V=i.invoice_type==="Proforma"?"module-proforma":"invoices";await xt(J,e,{onDone:()=>e.navigate(V)})}else e.navigate(i.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(N){C(N.message)}finally{p=!1,x&&(x.disabled=!1,x.textContent=i.invoice_type==="Retail"?b?"Update":s?"Save":"Create":s?"Update Invoice":"Save Invoice")}}_()}function Pt(n,e,a,o){var i;const s=((i=n.boot)==null?void 0:i.business)||{},d=e.invoice_type==="DebitNote",c=e.invoice_type==="CreditNote",m=e.invoice_type==="DeliveryChallan",p=e.invoice_type==="PurchaseInvoice",l=p?(a==null?void 0:a.sub_type)||"Purchase Invoice":m?(a==null?void 0:a.sub_type)||"Delivery Challan":c?(a==null?void 0:a.sub_type)||"Credit Note":d?"Debit Note":e.invoice_type==="Proforma"?"Proforma Invoice":e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice";let b=ot(l);const u={optional:!0,primary:!0,doc:!0,pdf:!0},v=document.createElement("div");v.className="ref-overlay-page";function g(y,h){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${y}" ${h?"checked":""}><span class="slider"></span></label>`}function f(){const y=Wt(),h=p?(a==null?void 0:a.sub_type)||"Purchase Invoice":m?(a==null?void 0:a.sub_type)||"Delivery Challan":c?(a==null?void 0:a.sub_type)||"Credit Note":d?"Debit Note":e.invoice_type==="Proforma"?"Proforma Invoice":e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",S=(e.items||[]).length>0,_={...e,number:e.number||"INV-1",customer_name:S?e.customer_name:"Sample Buyer Enterprises",billing_address:S?e.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:S?e.customer_gstin:"37AABCU9603R1ZM",taxable_total:S?e.taxable_total:2375,cgst_total:S?e.cgst_total:213.75,sgst_total:S?e.sgst_total:213.75,grand_total:S?e.grand_total:2802.5,include_signature:y.show_signature?1:0,items:S?e.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},$=re(_,s,h,b);v.innerHTML=`
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">${p?"Purchase Settings":m?"Delivery Challan Settings":c?"Credit Note Settings":d?"Debit Note Settings":"Invoice Settings"}</h2>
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
            <strong style="font-size:16px;color:#1e293b">${p?"Purchase PDF":m?"Delivery Challan PDF":c?"Credit Note PDF":d?"Debit Note PDF":"Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${$t.map(E=>`
              <button type="button" class="is-tpl-card" data-tpl="${E.key}" style="text-align:center;background:#fff;border:2px solid ${b===E.key?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${E.hdrBg};padding:3px 4px;border-bottom:${E.boxBdr==="none"?"1.5px solid #1e3a8a":E.boxBdr}">${E.previewLbl}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${E.boxBdr==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${E.key==="Tally"||E.key==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${E.key==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${b===E.key?"#31398c":"#334155"}">${E.label}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${c?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(c?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([E,x,w])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${E}</span>
                ${g(w,y[w])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${x}</div>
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
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([E,x,w])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${E}</span><span>${x}</span></span>
                  ${g(w,y[w])}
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
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([E,x])=>`
                <div class="list-row" style="padding:10px 0"><span>${E}</span>${g(x,y[x])}</div>
              `).join("")}
              <button type="button" class="list-row is-prim-row" data-act="prefix" style="padding:10px 0"><span>Prefix Management</span><span>›</span></button>
              <div class="list-row" style="padding:10px 0"><span>Notes</span>${g("doc_notes",y.doc_notes)}</div>
              <div class="list-row" style="padding:10px 0;border-bottom:none"><span>Receiver Signature</span>${g("receiver_signature",y.receiver_signature)}</div>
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
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([E,x,w])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${E}</span>
                    ${w?`<button type="button" class="is-edit-pdf-txt" data-ek="${w}" data-lbl="${E}" style="color:#31398c;font-size:14px">✎</button>`:""}
                  </span>
                  ${g(x,y[x])}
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
      </div>`;const D=v.querySelector("#isPreviewScaler");D&&(v._cleanupPreview&&v._cleanupPreview(),v._cleanupPreview=De(D,$,{showZoomToggle:!1,compact:!0})),v.querySelector("#isBackBtn").onclick=()=>{v._cleanupPreview&&v._cleanupPreview(),v.remove(),o&&o()},v.querySelector("#isHelpBtn").onclick=()=>tt(),v.querySelector("#isGetItBtn").onclick=()=>je(n,()=>f()),v.querySelectorAll(".is-tpl-card").forEach(E=>{E.onclick=()=>{b=Bt(l,E.dataset.tpl),C(`${b==="Classic"?"Classic (Reference)":b} template selected`),f()}}),v.querySelectorAll(".is-sec-toggle").forEach(E=>{E.onclick=()=>{u[E.dataset.sec]=!u[E.dataset.sec],f()}}),v.querySelectorAll(".is-cfg-chk").forEach(E=>{E.onchange=x=>{const w=E.dataset.cfg,k=x.target.checked;vn({[w]:k}),w==="doc_round_off"&&(a.round_off_auto=k),w==="doc_tax_inclusive"&&(a.tax_inclusive=k),w==="show_signature"&&(a.include_signature=k),f()}});const T=v.querySelector("#isAddFieldsBtn");T&&(T.onclick=()=>{const E=window.prompt("Custom Field Name (e.g. PO Number)");if(!E)return;const x=window.prompt(`Default value for ${E}:`)||"";a.extra.additional_fields.push({label:E.trim(),value:x.trim()}),C(`Added field ${E}`)}),v.querySelectorAll(".is-prim-row").forEach(E=>{E.onclick=()=>{const x=E.dataset.act;if(x==="company")return je(n,()=>f());if(x==="party")return Ze(n,()=>f());if(x==="items")return nt(n,a.items,w=>{a.items=w,f()});C("Configured in Invoice Form")}}),v.querySelectorAll(".is-edit-pdf-txt").forEach(E=>{E.onclick=()=>{const x=E.dataset.ek,w=y[x]||"",k=window.prompt(`Edit ${E.dataset.lbl}`,w);k!==null&&(vn({[x]:k.trim()}),f())}}),v.querySelector("#isRenameLabelsBtn").onclick=()=>C("Custom labels follow active template"),v.querySelector("#isResetDefaultBtn").onclick=()=>{Za(),b="Classic",localStorage.setItem("nb_invoice_template","Classic"),C("Invoice settings reset to default"),f()}}document.body.appendChild(v),f()}function je(n,e){var b;const a={...((b=n.boot)==null?void 0:b.business)||{}},o=_i(a.address||""),s=Te(a);let d=a.logo_url||"";const c=a.state||"Andhra Pradesh (New)",m=a.state_code||ae(c,a.gstin||"")||"37",p=document.createElement("div");p.className="ref-overlay-page";function l(){const u=Le(d);p.innerHTML=`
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
            ${u?`<img src="${r(u)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:20px">🖼</span><span>Add Photo</span>'}
          </button>
          <div>
            <div style="font-size:15px;font-weight:600;color:#111827">Company Logo</div>
            <div class="text-xs muted">Shown on top-left of A4 Tax Invoice</div>
            ${u?'<button type="button" id="bzRemLogoBtn" class="text-xs" style="color:#dc2626;margin-top:4px;font-weight:600">Remove Logo</button>':""}
          </div>
        </div>

        <div class="ref-outline-field"><label>Company Name *</label><input id="bzName" value="${r(a.name||"")}" required></div>
        <div class="ref-outline-field"><label>GSTIN</label><input id="bzGstin" value="${r(a.gstin||"")}" placeholder="37EHFPK1342K1Z9" style="text-transform:uppercase"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${r(a.address||"")}" placeholder="SY.No:-20, Street, Mandal"></div>
        <div class="row-2">
          <div class="ref-outline-field"><label>City / District</label><input id="bzCity" value="${r(a.city||o.city||"")}" placeholder="Anakapalli"></div>
          <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${r(a.pincode||o.pincode||"")}" placeholder="531033" maxlength="6"></div>
        </div>
        <div class="row-2">
          <div class="ref-outline-field"><label>State</label>
            <select id="bzState">${Se.map(g=>`<option value="${r(g)}" ${g===c?"selected":""}>${r(g)}</option>`).join("")}</select>
          </div>
          <div class="ref-outline-field"><label>State Code</label><input id="bzStateCode" value="${r(m)}" placeholder="37" maxlength="4"></div>
        </div>
        <div class="row-2">
          <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${r(a.phone||"")}" placeholder="9876543210"></div>
          <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${r(a.pan||"")}" style="text-transform:uppercase"></div>
        </div>
        <div class="ref-outline-field"><label>Email Address</label><input id="bzEmail" type="email" value="${r(a.email||"")}" placeholder="company@example.com"></div>

        <div style="border-top:1px solid #eef0f3;padding-top:14px;display:grid;gap:12px">
          <div style="font-size:15px;font-weight:700;color:#111827">Bank Details (For Invoice Footer)</div>
          <div class="ref-outline-field"><label>Account Holder Name</label><input id="bzBankHolder" value="${r(s.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
          <div class="row-2">
            <div class="ref-outline-field"><label>Account Number</label><input id="bzBankAcc" value="${r(s.bank_account_number)}" placeholder="922020039990790"></div>
            <div class="ref-outline-field"><label>IFSC Code</label><input id="bzBankIfsc" value="${r(s.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
          </div>
          <div class="row-2">
            <div class="ref-outline-field"><label>Bank Name</label><input id="bzBankName" value="${r(s.bank_name)}" placeholder="Axis Bank"></div>
            <div class="ref-outline-field"><label>Bank Branch Name</label><input id="bzBankBranch" value="${r(s.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
          </div>
          <div class="ref-outline-field"><label>UPI ID</label><input id="bzUpiId" value="${r(a.upi_id||"")}" placeholder="business@upi"></div>
        </div>
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>p.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const g=await Me();if(!g)return;d=(await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:g.dataBase64,folder:"logos",filename:g.filename})})).url,C("Logo uploaded"),l()};const v=document.getElementById("bzRemLogoBtn");v&&(v.onclick=()=>{d="",l()}),document.getElementById("bzState").onchange=g=>{const f=ae(g.target.value,document.getElementById("bzGstin").value);f&&(document.getElementById("bzStateCode").value=f)},document.getElementById("bzGstin").oninput=g=>{const f=ae("",g.target.value);f&&(document.getElementById("bzStateCode").value=f)},document.getElementById("bizOvSaveBtn").onclick=async()=>{const g={bank_account_holder:document.getElementById("bzBankHolder").value.trim(),bank_account_number:document.getElementById("bzBankAcc").value.trim(),bank_ifsc:document.getElementById("bzBankIfsc").value.trim().toUpperCase(),bank_name:document.getElementById("bzBankName").value.trim(),bank_branch:document.getElementById("bzBankBranch").value.trim()},f={...a,name:document.getElementById("bzName").value.trim(),gstin:document.getElementById("bzGstin").value.trim().toUpperCase(),phone:document.getElementById("bzPhone").value.trim(),address:document.getElementById("bzAddr").value.trim(),city:document.getElementById("bzCity").value.trim(),state:document.getElementById("bzState").value,state_code:document.getElementById("bzStateCode").value.trim()||ae(document.getElementById("bzState").value,document.getElementById("bzGstin").value),pincode:document.getElementById("bzPin").value.trim(),pan:document.getElementById("bzPan").value.trim().toUpperCase(),email:document.getElementById("bzEmail").value.trim(),logo_url:d,...g,upi_id:document.getElementById("bzUpiId").value.trim(),bank_details:Gt(g)},i=On(f);if(i.length){C(i[0]);return}await A("/api/business",{method:"PUT",body:JSON.stringify(f)}),await n.reloadBoot(),p.remove(),C("Company & bank settings saved"),e&&e()}}document.body.appendChild(p),l()}function Ze(n,e,a={}){const o=a.mode==="seller";let s="",d=!1,c="all",m=[];try{m=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{m=[]}const p=document.createElement("div");p.className="ref-overlay-page";function l(){var v,g;const b=o?((v=n.boot)==null?void 0:v.suppliers)||[]:((g=n.boot)==null?void 0:g.customers)||[],u=b.filter(f=>{if(d&&!m.includes(f.id)||c==="gst"&&!f.gstin||c==="unreg"&&f.gstin)return!1;if(s.trim()){const i=s.toLowerCase();return((f.name||"")+" "+(f.gstin||"")+" "+(f.phone||"")).toLowerCase().includes(i)}return!0});p.innerHTML=`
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
          <input id="plSearchInp" value="${r(s)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${d?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${c==="gst"?"GST Only":c==="unreg"?"Non-GST":"View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${u.length?u.map(f=>{const i=m.includes(f.id),y=[f.billing_address,f.city,f.state,f.pincode].filter(Boolean).join(", ");return`
          <div class="ref-party-card" data-cid="${f.id}">
            <div class="ref-party-card-head">
              <span>${r(f.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${f.id}" style="font-size:16px">${i?"⭐":"☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${y?r(y):"<span>⭐ No address available</span>"}
              ${f.gstin?`<div class="text-xs muted" style="margin-top:4px">GSTIN: ${r(f.gstin)}</div>`:""}
            </div>
          </div>`}).join(""):'<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>'}
      </div>`,document.getElementById("plBackBtn").onclick=()=>p.remove(),document.getElementById("plSearchInp").oninput=f=>{s=f.target.value,l()},document.getElementById("plFavBtn").onclick=()=>{d=!d,l()},document.getElementById("plViewBtn").onclick=()=>{c=c==="all"?"gst":c==="gst"?"unreg":"all",l()},document.getElementById("plImportBtn").onclick=()=>_t(n,()=>l(),{mode:a.mode}),document.getElementById("plNewBtn").onclick=()=>_t(n,f=>{var h,S;const y=(o?((h=n.boot)==null?void 0:h.suppliers)||[]:((S=n.boot)==null?void 0:S.customers)||[]).find(_=>String(_.id)===String(f));y?(p.remove(),e(y)):l()},{mode:a.mode}),p.querySelectorAll(".pl-star-btn").forEach(f=>{f.onclick=i=>{i.stopPropagation();const y=Number(f.dataset.cid);m=m.includes(y)?m.filter(h=>h!==y):[...m,y],localStorage.setItem("nb_fav_parties",JSON.stringify(m)),l()}}),p.querySelectorAll(".ref-party-card").forEach(f=>{f.onclick=()=>{const i=b.find(y=>String(y.id)===f.dataset.cid);p.remove(),i&&e&&e(i)}})}document.body.appendChild(p),l()}function $i(n,e){const a=document.createElement("div");a.className="ref-overlay-page",a.innerHTML=`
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
    </div>`,document.body.appendChild(a),document.getElementById("rabCloseBtn").onclick=()=>a.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var p,l,b;const o=document.getElementById("rabName").value.trim();if(!o)return C("Enter Buyer Name");const s=document.getElementById("rabEmail").value.trim(),d=document.getElementById("rabPhone").value.trim(),c=await A("/api/customers",{method:"POST",body:JSON.stringify({name:o,email:s,phone:d,state:((l=(p=n.boot)==null?void 0:p.business)==null?void 0:l.state)||"Andhra Pradesh"})});await n.reloadBoot(),a.remove(),C("Buyer added");const m=(((b=n.boot)==null?void 0:b.customers)||[]).find(u=>String(u.id)===String(c.id))||{id:c.id,name:o,email:s,phone:d};e&&e(m)}}function Bi(n,e={}){R({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>F(),document.getElementById("waOpenShareNowBtn").onclick=()=>{F();const a=n.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",o=n.invoice_type==="Retail"?"retail_invoice":"invoice",s=re(n,e,a);be({html:s,filename:Ee(o,n.number,n.customer_name||e.name),title:`${a} ${n.number}`,text:Ne(n.customer_name||e.name,e.name),phone:n.customer_phone||"",preferWhatsApp:!0})}}})}function nt(n,e,a,o={}){const s=o.defaultGstZero?0:null;let d="",c=!1,m=[];try{m=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{m=[]}const p=e.map(u=>({...u})),l=document.createElement("div");l.className="ref-overlay-page";function b(){var f;const u=((f=n.boot)==null?void 0:f.products)||[],v=u.filter(i=>c&&!m.includes(i.id)?!1:d.trim()?((i.name||"")+" "+(i.hsn_sac||"")).toLowerCase().includes(d.toLowerCase()):!0),g=p.reduce((i,y)=>i+Number(y.quantity||0)*Number(y.rate||0)*(1+Number(y.gst_rate||0)/100),0);l.innerHTML=`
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
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${c?"border-color:#ecc533;background:#fefce8":""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${v.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${v.length?v.map(i=>{const y=p.find(h=>String(h.product_id)===String(i.id));return`
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${r(i.name)}</div>
                <div class="text-xs muted">Rate: ${q(i.sale_price||0)} · GST ${Number(i.gst_rate??18)}% · Stock ${Number(i.current_stock??0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${y?`
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${i.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${y.quantity}</strong>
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
          Done (${p.length} ${p.length===1?"Item":"Items"} · ${q(g)})
        </button>
      </div>`,document.getElementById("prlBackBtn").onclick=()=>l.remove(),document.getElementById("prlDoneBtn").onclick=()=>{l.remove(),a(p)},document.getElementById("prlSearchInp").oninput=i=>{d=i.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{c=!c,b()},document.getElementById("prlImportBtn").onclick=()=>Ot(n,()=>b()),document.getElementById("prlNewBtn").onclick=()=>Ot(n,i=>{p.push({product_id:i.id,name:i.name,hsn_sac:i.hsn_sac||"",quantity:1,unit:i.primary_unit||"PCS",rate:Number(i.sale_price||0),discount_rate:0,gst_rate:s!==null?s:Number(i.gst_rate??18)}),b()}),l.querySelectorAll(".prl-add-btn").forEach(i=>{i.onclick=()=>{const y=u.find(h=>String(h.id)===i.dataset.pid);y&&(p.push({product_id:y.id,name:y.name,hsn_sac:y.hsn_sac||"",quantity:1,unit:y.primary_unit||"PCS",rate:Number(y.sale_price||0),discount_rate:0,gst_rate:s!==null?s:Number(y.gst_rate??18)}),b())}}),l.querySelectorAll(".prl-inc").forEach(i=>{i.onclick=()=>{const y=p.find(h=>String(h.product_id)===i.dataset.pid);y&&(y.quantity=Number(y.quantity||0)+1,b())}}),l.querySelectorAll(".prl-dec").forEach(i=>{i.onclick=()=>{const y=p.findIndex(h=>String(h.product_id)===i.dataset.pid);y!==-1&&(p[y].quantity>1?p[y].quantity-=1:p.splice(y,1),b())}}),l.querySelectorAll(".prl-more-btn").forEach(i=>{i.onclick=()=>{const y=Number(i.dataset.pid);m=m.includes(y)?m.filter(h=>h!==y):[...m,y],localStorage.setItem("nb_fav_products",JSON.stringify(m)),C(m.includes(y)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(l),b()}function _t(n,e,a={}){const o=a.mode==="seller";R({title:o?"Add New Seller":"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>${o?"Seller / Business Name":"Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${Se.map(s=>{var d,c;return`<option ${s===(((c=(d=n.boot)==null?void 0:d.business)==null?void 0:c.state)||"Andhra Pradesh")?"selected":""}>${r(s)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${o?"address":"billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${o?"Save Seller":"Save Customer"}</button>
      </form>`,onOpen:()=>{const s=document.getElementById("qcForm");s.onsubmit=async d=>{d.preventDefault();const m=await A(o?"/api/suppliers":"/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(s).entries()))});await n.reloadBoot(),F(),C(o?"Seller added":"Customer added"),e&&e(m.id)}}})}function Ot(n,e){R({title:"Add Product",html:`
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
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${at.map(a=>`<option value="${a}" ${a===18?"selected":""}>${a}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${kt.map(a=>`<option>${a}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const a=document.getElementById("qpForm"),o=document.getElementById("qpCodeLbl"),s=a.querySelector('input[name="hsn_sac"]');a.querySelectorAll('input[name="item_kind"]').forEach(d=>{d.onchange=()=>{if(d.checked){const c=d.value==="Service";o&&(o.textContent=c?"SAC":"HSN"),s&&(s.placeholder=c?"SAC code":"HSN code")}}}),a.onsubmit=async d=>{d.preventDefault();const c=Object.fromEntries(new FormData(a).entries());delete c.item_kind;const m=await A("/api/products",{method:"POST",body:JSON.stringify(c)});await n.reloadBoot(),F(),C("Product added"),e&&e({id:m.id,...c})}}})}function Si(n=[]){const e=n.map(a=>Number(String(a.number||"").replace(/\D+/g,""))).filter(a=>Number.isFinite(a)&&a>0);return String((e.length?Math.max(...e):0)+1)}async function Ii(n,e,a={}){var g,f;const o=((g=e.boot)==null?void 0:g.business)||{},s=a.editId||null;let d=null;if(s)try{d=await A(`/api/quotations/${s}`)}catch(i){C(i.message||"Could not load quotation")}let c=!0,m=!1;const l={prefix:"",number:(d==null?void 0:d.number)||Si(((f=e.boot)==null?void 0:f.quotations)||[]),quotation_date:(d==null?void 0:d.quotation_date)||Z(),valid_until:(d==null?void 0:d.valid_until)||"",status:(d==null?void 0:d.status)||"Pending",customer_id:(d==null?void 0:d.customer_id)||"",place_of_supply:(d==null?void 0:d.customer_state)||o.state||"",notes:(d==null?void 0:d.notes)||"",terms_conditions:(d==null?void 0:d.terms_conditions)||o.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(o.bank_name||o.upi_id),additional_fields:[],items:((d==null?void 0:d.items)||[]).map(i=>({product_id:i.product_id,name:i.product_name||i.name||"Item",hsn_sac:i.hsn_sac||"",quantity:Number(i.quantity||1),unit:i.unit||"PCS",rate:Number(i.rate||0),discount_rate:Number(i.discount_rate||0),gst_rate:Number(i.gst_rate??18)}))};function b(){var T,E;const i=(((T=e.boot)==null?void 0:T.customers)||[]).find(x=>String(x.id)===String(l.customer_id)),y=((E=e.boot)==null?void 0:E.business)||o,h=l.place_of_supply&&y.state&&l.place_of_supply!==y.state;let S=0,_=0;const $=l.items.map(x=>{const w=Number(x.quantity||0),k=Number(x.rate||0),z=Number(x.discount_rate||0),P=Math.max(0,w*k*(1-z/100)),L=P*(Number(x.gst_rate||0)/100);return S+=P,_+=L,{...x,taxable:S,gst:L,total:P+L,isInter:h}}),D=S+_;return{taxable:S,gstTotal:_,grand:D,computedItems:$,cust:i}}function u(){const{cust:i,taxable:y,gstTotal:h,grand:S}=b();return{number:l.number||"1",quotation_date:l.quotation_date,valid_until:l.valid_until,status:l.status,customer_name:(i==null?void 0:i.name)||"Sample Buyer",billing_address:(i==null?void 0:i.billing_address)||"",customer_gstin:(i==null?void 0:i.gstin)||"",customer_phone:(i==null?void 0:i.phone)||"",customer_state:l.place_of_supply||(i==null?void 0:i.state)||"",taxable_total:y,cgst_total:h/2,sgst_total:h/2,igst_total:0,grand_total:S,notes:l.notes,terms_conditions:l.terms_conditions,include_signature:l.include_signature?1:0,items:l.items.map(_=>({product_name:_.name,hsn_sac:_.hsn_sac,quantity:_.quantity,unit:_.unit,rate:_.rate,discount_rate:_.discount_rate,gst_rate:_.gst_rate,total:Number(_.quantity||0)*Number(_.rate||0)*(1-Number(_.discount_rate||0)/100)*(1+Number(_.gst_rate||0)/100)}))}}function v(){var _;const i=((_=e.boot)==null?void 0:_.business)||o,{grand:y,cust:h}=b();n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="qFormBackBtn">←</button>
          <h1>${s?"Edit Quotation":"Create Quotation"}</h1>
        </div>
        <button type="button" class="icon-btn-circle" id="qSettingsGearBtn" title="Quotation Settings">⚙</button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Quotation Number & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qMetaRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${r((l.prefix||"")+(l.number||"1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${Q(l.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${r(i.name||"Nest Books Business")}</div>
              ${i.gstin?`<div class="text-xs muted">GSTIN: ${r(i.gstin)} · ${r(i.state||"")}</div>`:""}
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
                <strong style="font-size:15px;color:#111827">${r(h.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${h.gstin?`<div class="text-xs muted" style="margin-top:2px">GSTIN: ${r(h.gstin)}</div>`:""}
              ${h.billing_address?`<div class="text-xs muted" style="margin-top:2px">${r(h.billing_address)}</div>`:""}
              ${h.phone?`<div class="text-xs muted" style="margin-top:2px">${r(h.phone)}</div>`:""}
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="qSelectBuyerBtn" style="width:100%">+ &nbsp; Select Buyer</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${l.items.length?`(${l.items.length})`:""}</span>
            </div>
          </div>
          ${l.items.map(($,D)=>{const T=Number($.quantity||0)*Number($.rate||0)*(1-Number($.discount_rate||0)/100)*(1+Number($.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${D}" style="font-size:14px;color:#111827;cursor:pointer">${r($.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${q(T)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${$.quantity} ${r($.unit)} × ${q($.rate)} · GST ${$.gst_rate}%${$.discount_rate?` · Disc ${$.discount_rate}%`:""}</span>
                  <div style="display:flex;gap:10px">
                    <button type="button" class="fw-700 q-edit-item" data-idx="${D}" style="color:#31398c">Edit</button>
                    <button type="button" class="fw-700 q-rem-item" data-idx="${D}" style="color:#dc2626">Remove</button>
                  </div>
                </div>
              </div>`}).join("")}
          <button type="button" class="btn-soft-yellow" id="qAddItemBtn" style="width:100%">+ &nbsp; Add Item</button>
        </div>

        <!-- Block 5: Collapsible Optional Details -->
        <div class="ref-block" style="padding-top:12px;padding-bottom:16px">
          <button type="button" id="qOptToggleBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${c?"⌃":"⌄"}</span>
          </button>

          ${c?`
            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>🧾</span><span style="font-size:15px">Additional Fields</span></div>
              ${l.additional_fields.map(($,D)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${r($.label)}:</strong> ${r($.value)}</span>
                  <button type="button" class="q-del-af" data-idx="${D}" style="color:#dc2626;font-weight:700">✕</button>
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
                ${l.notes?`<div class="text-xs muted" style="margin-top:3px">${r(l.notes)}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${l.notes?"Edit":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${l.show_bank_details&&(i.bank_name||i.upi_id)?`<div class="text-xs muted" style="margin-top:3px">${r(i.bank_name||"")}${i.upi_id?` · UPI: ${r(i.upi_id)}`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${l.show_bank_details?"Edit":"+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${r(l.terms_conditions)}</textarea>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">✍</span><span style="font-size:15px">Signature and Stamp</span></div>
                <div class="text-xs muted" style="margin-top:2px">${l.include_signature?i.signature_url?"Business signature included":"Signature block enabled":"Hidden"}</div>
              </div>
              <button type="button" class="btn-pill-indigo" id="qSignBtn">${l.include_signature?"Change":"+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">👤</span><span style="font-size:15px">Contact Person</span></div>
                ${l.contact_person?`<div class="text-xs muted" style="margin-top:3px">${r(l.contact_person)}${l.contact_phone?` (${r(l.contact_phone)})`:""}</div>`:""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${l.contact_person?"Edit":"+ Add"}</button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${q(y)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${s?"Update Quotation":"Save Quotation"}
        </button>
      </div>
    `,document.getElementById("qFormBackBtn").onclick=()=>e.back(),document.getElementById("qSettingsGearBtn").onclick=()=>Ei(e,u(),()=>v()),document.getElementById("qMetaRowBtn").onclick=()=>R({title:"Voucher Details",html:`
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${l.prefix?"":"selected"}>Ex: QTN</option>
              <option value="QTN-" ${l.prefix==="QTN-"?"selected":""}>QTN-</option>
              <option value="EST-" ${l.prefix==="EST-"?"selected":""}>EST-</option>
              <option value="REC-" ${l.prefix==="REC-"?"selected":""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${r(l.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${r(l.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${r(l.valid_until||"")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=$=>{$.preventDefault(),l.prefix=document.getElementById("qmPrefix").value,l.number=document.getElementById("qmNum").value.trim()||l.number,l.quotation_date=document.getElementById("qmDate").value||l.quotation_date,l.valid_until=document.getElementById("qmValid").value||"",F(),v()}}}),document.getElementById("qBizRowBtn").onclick=()=>je(e,()=>v()),document.getElementById("qSelectBuyerBtn").onclick=()=>Ze(e,$=>{l.customer_id=$.id,l.place_of_supply=$.state||l.place_of_supply,v()});const S=document.getElementById("qClearBuyerBtn");S&&(S.onclick=()=>{l.customer_id="",v()}),document.getElementById("qAddItemBtn").onclick=()=>nt(e,l.items,$=>{l.items=$,v()}),n.querySelectorAll(".q-rem-item").forEach($=>{$.onclick=()=>{l.items.splice(Number($.dataset.idx),1),v()}}),n.querySelectorAll(".q-edit-item").forEach($=>{$.onclick=()=>{const D=Number($.dataset.idx),T=l.items[D];R({title:`Edit ${T.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${T.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${T.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${T.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${at.map(E=>`<option value="${E}" ${Number(T.gst_rate)===E?"selected":""}>${E}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=E=>{E.preventDefault(),T.quantity=Number(document.getElementById("qiQty").value||1),T.rate=Number(document.getElementById("qiRate").value||0),T.discount_rate=Number(document.getElementById("qiDisc").value||0),T.gst_rate=Number(document.getElementById("qiGst").value||0),F(),v()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{c=!c,v()},c&&(document.getElementById("qAddFieldBtn").onclick=()=>R({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=$=>{$.preventDefault(),l.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),F(),v()}}}),n.querySelectorAll(".q-del-af").forEach($=>{$.onclick=()=>{l.additional_fields.splice(Number($.dataset.idx),1),v()}}),document.getElementById("qEditNotesBtn").onclick=()=>R({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${r(l.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=$=>{$.preventDefault(),l.notes=document.getElementById("qNoteText").value.trim(),F(),v()}}}),document.getElementById("qBankBtn").onclick=()=>R({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${r(i.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${r(i.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${r(i.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${r(i.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async $=>{$.preventDefault(),await A("/api/business",{method:"PUT",body:JSON.stringify({...i,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),l.show_bank_details=!0,await e.reloadBoot(),F(),C("Bank details saved"),v()}}}),document.getElementById("qTermsInp").oninput=$=>{l.terms_conditions=$.target.value},document.getElementById("qSignBtn").onclick=()=>R({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${l.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=$=>{l.include_signature=$.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const $=await Me();if(!$)return;const D=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:$.dataBase64,folder:"signatures",filename:$.filename})});await A("/api/business",{method:"PUT",body:JSON.stringify({...i,signature_url:D.url})}),await e.reloadBoot(),C("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{F(),v()}}}),document.getElementById("qContactBtn").onclick=()=>R({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${r(l.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${r(l.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=$=>{$.preventDefault(),l.contact_person=document.getElementById("qCpName").value.trim(),l.contact_phone=document.getElementById("qCpPhone").value.trim(),F(),v()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(m)return;if(!l.customer_id)return C("Select a Buyer first");if(!l.items.length)return C("Add at least one item");m=!0;const $=document.getElementById("saveQuotationBtn");$&&($.disabled=!0,$.textContent="Saving...");try{const D=[l.notes,l.contact_person?`Contact: ${l.contact_person}${l.contact_phone?` (${l.contact_phone})`:""}`:"",...l.additional_fields.map(w=>`${w.label}: ${w.value}`)].filter(Boolean).join(" | ");let T=l.number.trim();T&&l.prefix&&!T.startsWith(l.prefix)&&(T=`${l.prefix}${T}`);const E={customer_id:Number(l.customer_id),number:T||void 0,quotation_date:l.quotation_date,valid_until:l.valid_until||Re(l.quotation_date,15),place_of_supply:l.place_of_supply,status:l.status||"Pending",notes:D,terms_conditions:l.terms_conditions,items:l.items.map(w=>({product_id:Number(w.product_id),quantity:Number(w.quantity||1),unit:w.unit||"PCS",rate:Number(w.rate||0),discount_rate:Number(w.discount_rate||0),gst_rate:Number(w.gst_rate??18)}))};let x=s;s?(await A(`/api/quotations/${s}`,{method:"PUT",body:JSON.stringify(E)}),C("Quotation updated")):(x=(await A("/api/quotations",{method:"POST",body:JSON.stringify(E)})).id,C("Quotation saved — opening PDF Draft")),await e.reloadBoot(),await mi(x,e,{onDone:()=>e.navigate("quotations")})}catch(D){C(D.message||"Could not save quotation")}finally{m=!1,$&&($.disabled=!1,$.textContent=s?"Update Quotation":"Save Quotation")}}}v()}function Ei(n,e,a){var m;const o=((m=n.boot)==null?void 0:m.business)||{};let s=ot("Quotation");const d=document.createElement("div");d.className="ref-overlay-page";function c(){const p=re(e,o,"Quotation",s);d.innerHTML=`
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
          ${$t.map(b=>`
            <button type="button" class="qs-tpl-card" data-tpl="${b.key}" style="text-align:center;background:#fff;border:2px solid ${s===b.key?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:104px;flex-shrink:0">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${s===b.key?"#31398c":"#334155"}">${b.label}</div>
            </button>
          `).join("")}
        </div>
      </div>`;const l=d.querySelector("#qsPreviewScaler");l&&(d._cleanupPreview&&d._cleanupPreview(),d._cleanupPreview=De(l,p,{showZoomToggle:!1,compact:!0})),d.querySelector("#qsBackBtn").onclick=()=>{d._cleanupPreview&&d._cleanupPreview(),d.remove(),a&&a()},d.querySelector("#qsHelpBtn").onclick=()=>{d.remove(),n.navigate("help-center")},d.querySelector("#qsGetItBtn").onclick=()=>je(n,()=>c()),d.querySelector("#qsCustomiseBtn").onclick=()=>je(n,()=>c()),d.querySelectorAll(".qs-tpl-card").forEach(b=>{b.onclick=()=>{s=Bt("Quotation",b.dataset.tpl),C(`${s} Quotation template selected`),c()}})}document.body.appendChild(d),c()}function Un(n={}){let e=[];try{e=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{e=[]}return!e.length&&(n.bank_name||n.bank_details||n.upi_id)&&e.push({id:"default_biz",bank_name:n.bank_name||"Primary Business Account",account_holder:n.name||"",account_no:n.bank_account||"",ifsc:n.ifsc||"",upi_id:n.upi_id||"",branch:""}),e}function Ni(n,e){const a=Un(e).filter(o=>o.id!=="default_biz");return a.unshift({id:`acc_${Date.now()}`,...n}),localStorage.setItem("nb_bank_accounts",JSON.stringify(a)),a}function Ci(n,e){var s;const a=((s=n.boot)==null?void 0:s.business)||{},o=document.createElement("div");o.className="ref-overlay-page",o.innerHTML=`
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
        <input class="input" id="abHolder" value="${r(a.name||"")}" placeholder="Account Holder Name" style="height:50px;border-radius:8px">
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
    </div>`,document.body.appendChild(o),o.querySelector("#abBackBtn").onclick=()=>o.remove(),o.querySelector("#abSaveBtn").onclick=async()=>{const d=o.querySelector("#abBankName").value.trim();if(!d)return C("Bank name is required");const c={ifsc:o.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:d,account_holder:o.querySelector("#abHolder").value.trim(),account_no:o.querySelector("#abAccNo").value.trim(),upi_id:o.querySelector("#abUpi").value.trim(),branch:o.querySelector("#abBranch").value.trim()};Ni(c,a);try{const m=`Bank: ${c.bank_name}${c.account_no?` | A/C: ${c.account_no}`:""}${c.ifsc?` | IFSC: ${c.ifsc}`:""}`;await A("/api/business",{method:"PUT",body:JSON.stringify({...a,bank_details:m,upi_id:c.upi_id||a.upi_id||""})}),await n.reloadBoot()}catch{}o.remove(),C("Bank account saved"),e&&e(c)}}async function xn(n,e,a={}){var g;const o=a.partyType||"customer",s=o==="supplier",d=((g=e.boot)==null?void 0:g.business)||{};let c=[],m=[];try{const[f,i]=await Promise.all([A(`/api/payments?party_type=${o}`),A(s?"/api/purchases":"/api/invoices")]);c=f||[],m=i||[]}catch{}const l={prefix:"",number:String((c.length||0)+1),payment_date:Z(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let b=!1;function u(f){return f?m.filter(i=>String(s?i.supplier_id:i.customer_id)===String(f)&&i.status!=="Cancelled").reduce((i,y)=>i+Math.max(0,Number(y.grand_total||0)-Number(y.paid_amount||0)),0):0}function v(){var z,P,L;const f=((z=e.boot)==null?void 0:z.business)||d,y=(s?((P=e.boot)==null?void 0:P.suppliers)||[]:((L=e.boot)==null?void 0:L.customers)||[]).find(N=>String(N.id)===String(l.customer_id)),h=u(l.customer_id),S=Math.max(0,Number(l.amount||0)),_=Math.max(0,S-h),$=h-S,D=Un(f),T=`${l.prefix||""}${l.number||"1"}`,E=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];n.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>${s?"Create Payment Made":"Create Receipt"}</h1>
        </div>
        ${y&&S>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${r(T)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${Q(l.payment_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Buyer Details -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>👤</span><span>${s?"Seller Details":"Buyer Details"}</span>
            </div>
            ${y?'<button type="button" class="btn-pill-indigo" id="recPickBuyerBtn">🔄 Change</button>':""}
          </div>
          ${y?`
            <div style="margin-top:4px">
              <div class="fw-700" style="font-size:16px;color:#111827">${r(y.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${q(h)}</strong>
              </div>
            </div>
          `:`
            <button type="button" class="btn-soft-yellow" id="recPickBuyerBtn" style="width:100%">+ &nbsp; ${s?"Add Seller":"Select Buyer"}</button>
          `}
        </div>

        <!-- Amount Collected & Mode -->
        <div class="ref-block">
          <div style="position:relative">
            <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700;color:#111827">₹</span>
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${r(l.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${E.map(([N,O])=>{const G=l.mode===N;return`
                <button type="button" class="rec-mode-pill" data-mode="${N}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${G?"#31398c":"#cbd5e1"};background:${G?"#eef2ff":"#fff"};color:#111827;font-weight:${G?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${O}</span><span>${N}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${D.map(N=>{const O=`${N.bank_name}${N.account_no?` (${N.account_no.slice(-4)})`:""}`;return`<option value="${r(O)}" ${l.account===O?"selected":""}>${r(O)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${S>0?`
            ${_>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${q(_)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${q(S)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${l.notes?`📝 ${r(l.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${y||S>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${$<0?"#dc2626":"#15803d"}">${$<0?"↗":"↙"} ${q(Math.abs($))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${s?"Save Payment Made":"Save Receipt"}
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>e.back(),document.getElementById("recPickBuyerBtn").onclick=()=>Ze(e,N=>{l.customer_id=N.id,v()},{mode:s?"seller":"buyer"}),document.getElementById("recMetaBtn").onclick=()=>R({title:"Voucher Details",html:`
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">${s?"Payment Number":"Receipt Number"}</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${l.prefix?"":"selected"}>${s?"Ex: PM":"Ex: REC"}</option>
              <option value="${s?"PM-":"REC-"}" ${l.prefix===(s?"PM-":"REC-")?"selected":""}>${s?"PM-":"REC-"}</option>
              <option value="${s?"PV-":"PR-"}" ${l.prefix===(s?"PV-":"PR-")?"selected":""}>${s?"PV-":"PR-"}</option>
            </select>
            <input class="input" id="rmNum" value="${r(l.number)}" required>
          </div>
          <div class="field">
            <label>${s?"Payment Date":"Receipt Date"}</label>
            <input class="input" type="date" id="rmDate" value="${r(l.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=N=>{N.preventDefault(),l.prefix=document.getElementById("rmPrefix").value,l.number=document.getElementById("rmNum").value.trim()||l.number,l.payment_date=document.getElementById("rmDate").value||l.payment_date,F(),v()}}}),document.getElementById("recAmountInp").oninput=N=>{l.amount=N.target.value},document.getElementById("recAmountInp").onblur=()=>v(),n.querySelectorAll(".rec-mode-pill").forEach(N=>{N.onclick=()=>{l.mode=N.dataset.mode,v()}}),document.getElementById("recAccountSel").onchange=N=>{if(N.target.value==="__ADD_NEW__"){N.target.value=l.account,Ci(e,O=>{l.account=`${O.bank_name}${O.account_no?` (${O.account_no.slice(-4)})`:""}`,v()});return}l.account=N.target.value},document.getElementById("recAddNotesBtn").onclick=()=>R({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${r(l.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=N=>{N.preventDefault(),l.notes=document.getElementById("recNoteInp").value.trim(),F(),v()}}});const x=async()=>{var O;if(b)return;if(!l.customer_id)return C(s?"Select a Seller first":"Select a Buyer first");const N=Number(((O=document.getElementById("recAmountInp"))==null?void 0:O.value)||l.amount||0);if(!(N>0))return C("Enter Amount");b=!0;try{const G=m.find(B=>String(s?B.supplier_id:B.customer_id)===String(l.customer_id)&&Number(B.grand_total||0)-Number(B.paid_amount||0)>0),I={party_type:o,party_id:Number(l.customer_id),amount:N,payment_date:l.payment_date,mode:l.mode,reference:`${l.prefix||""}${l.number||"1"}`,notes:[l.notes,l.account?`Account: ${l.account}`:""].filter(Boolean).join(" | "),document_id:G?Number(G.id):void 0};await A("/api/payments",{method:"POST",body:JSON.stringify(I)}),await e.reloadBoot(),C(s?"Payment Made saved":"Payment Receipt saved"),e.navigate(s?"payments-made":"payment-receipts")}catch(G){C(G.message||"Could not save receipt")}finally{b=!1}},w=document.getElementById("recTopSaveBtn");w&&(w.onclick=x);const k=document.getElementById("recSaveBtn");k&&(k.onclick=x)}v()}const Pi=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];function Ai(n){var o;(o=document.getElementById("purCreatePickerBd"))==null||o.remove();const e=Math.max(0,Number(localStorage.getItem("nb_ai_scans_left")??10)),a=document.createElement("div");a.id="purCreatePickerBd",a.className="sheet-backdrop center",a.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px",a.innerHTML=`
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
    </div>`,document.body.appendChild(a),a.onclick=s=>{s.target===a&&a.remove()},a.querySelector("#purPickNewBtn").onclick=()=>{a.remove(),n.navigate("invoice-create",{invoiceType:"PurchaseInvoice"})},a.querySelector("#purPickScanBtn").onclick=async()=>{const s=await Me();if(s)try{const d=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:s.dataBase64,folder:"purchases",filename:s.filename})});localStorage.setItem("nb_ai_scans_left",String(Math.max(0,e-1))),a.remove(),C("Purchase bill attached — review & save"),n.navigate("invoice-create",{invoiceType:"PurchaseInvoice",attachmentUrl:d.url})}catch(d){C(d.message)}}}function Ti(n,e){let a="sort",o={...n};const s=document.createElement("div");s.className="ref-overlay-page";function d(){const c=[["sort","Sort by"],["date","Date"],["pay","Payment Status"],["doc","Document Status"]];let m="";a==="sort"?m=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([p,l])=>`
        <button type="button" class="sf-opt-btn ${o.sortBy===p?"active":""}" data-sfval="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${o.sortBy===p?"#f5c518":"transparent"};background:${o.sortBy===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${o.sortBy===p?"600":"400"};color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${o.sortBy===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${o.sortBy===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${l}</span>
        </button>`).join(""):a==="date"?m=Pi.map(p=>`
        <button type="button" class="sf-opt-btn ${o.dateRange===p.id?"active":""}" data-sfval="${p.id}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${o.dateRange===p.id?"#f5c518":"transparent"};background:${o.dateRange===p.id?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${o.dateRange===p.id?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${o.dateRange===p.id?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${p.label}</span>
        </button>`).join(""):a==="pay"?m=["All","Unpaid","Partial","Paid"].map(p=>`
        <button type="button" class="sf-opt-btn ${o.st===p?"active":""}" data-sfval="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${o.st===p?"#f5c518":"transparent"};background:${o.st===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${o.st===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${o.st===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${p}</span>
        </button>`).join(""):m=["Created","All"].map(p=>`
        <button type="button" class="sf-opt-btn ${o.docTab===p?"active":""}" data-sfval="${p}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${o.docTab===p?"#f5c518":"transparent"};background:${o.docTab===p?"#fefce8":"transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${o.docTab===p?"#eab308":"#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${o.docTab===p?'<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>':""}</span>
          <span>${p}</span>
        </button>`).join(""),s.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="sfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:128px;border-right:1px solid #e5e7eb;background:#fff">
          ${c.map(([p,l])=>`
            <button type="button" class="sf-cat-btn" data-cat="${p}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;font-weight:${a===p?"700":"400"};background:${a===p?"#fefce8":"#fff"};color:${a===p?"#111827":"#4b5563"}">${l}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${m}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="sfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="sfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`,s.querySelector("#sfCloseBtn").onclick=()=>s.remove(),s.querySelectorAll(".sf-cat-btn").forEach(p=>{p.onclick=()=>{a=p.dataset.cat,d()}}),s.querySelectorAll(".sf-opt-btn").forEach(p=>{p.onclick=()=>{const l=p.dataset.sfval;a==="sort"?o.sortBy=l:a==="date"?o.dateRange=l:a==="pay"?o.st=l:o.docTab=l,d()}}),s.querySelector("#sfClearBtn").onclick=()=>{o={sortBy:"latest",dateRange:"all",st:"All",docTab:"Created"},s.remove(),e(o)},s.querySelector("#sfApplyBtn").onclick=()=>{s.remove(),e(o)}}document.body.appendChild(s),d()}async function Di(n,e){let a="",o="All",s="all",d="latest",c="Created";async function m(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>e.back();const l=await A("/api/purchases");p(l)}function p(l){let b=l.filter(f=>!(o!=="All"&&String(f.status)!==o||!ze(f.purchase_date,s)||a&&!String((f.number||"")+(f.supplier_name||"")+(f.supplier_invoice_number||"")).toLowerCase().includes(a.toLowerCase())));b=[...b].sort((f,i)=>d==="oldest"?Number(f.id)-Number(i.id):d==="high"?Number(i.grand_total||0)-Number(f.grand_total||0):d==="low"?Number(f.grand_total||0)-Number(i.grand_total||0):Number(i.id)-Number(f.id));const u=!l.length&&!a&&o==="All"&&s==="all";n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="purSearchInp" value="${r(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="purFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          <button type="button" class="ref-chip ${c==="Created"?"active":""}" data-putab="Created">Created</button>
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
        `:b.length?b.map(f=>`
          <div class="ref-inv-card pur-row-card" data-id="${f.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(f.supplier_name||"Seller")}</div>
                <div class="text-xs muted" style="margin-top:3px">${r(f.number)}${f.supplier_invoice_number?` · Ref ${r(f.supplier_invoice_number)}`:""} · ${Q(f.purchase_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${q(f.grand_total)}</div>
                <span class="${ke(f.status)}" style="margin-top:4px;display:inline-block">${r(f.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${q(f.paid_amount||0)}</span>
              <span>Due: ${q(Math.max(0,Number(f.grand_total)-Number(f.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>e.back(),document.getElementById("purSearchInp").oninput=f=>{a=f.target.value,p(l)},document.getElementById("purFilterBtn").onclick=()=>{Ti({sortBy:d,dateRange:s,st:o,docTab:c},f=>{d=f.sortBy,s=f.dateRange,o=f.st,c=f.docTab,p(l)})};const v=()=>Ai(e);document.getElementById("purAddBtn").onclick=v;const g=document.getElementById("purEmptyCreateBtn");g&&(g.onclick=v),document.querySelectorAll(".pur-row-card").forEach(f=>{f.onclick=()=>{const i=b.find(y=>String(y.id)===f.dataset.id);i&&zi(i,m,e)}})}m()}function zi(n,e,a){const o=Math.max(0,Number(n.grand_total)-Number(n.paid_amount||0));R({title:`Purchase ${n.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${r(n.supplier_name)}</div>
        <div class="text-xs muted">Date: ${Q(n.purchase_date)} · Vendor Ref: ${r(n.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${q(n.grand_total)}</strong> · Due: <strong style="color:#dc2626">${q(o)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${o<=0?"disabled":""}>${o<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{F(),Ae("supplier",{party_id:n.supplier_id,document_id:n.id,amount:o||n.grand_total},e,a)},document.getElementById("purDetPrint").onclick=()=>{var d;const s={number:n.number,invoice_date:n.purchase_date,customer_name:n.supplier_name,taxable_total:n.taxable_total||n.grand_total,cgst_total:n.cgst_total||0,sgst_total:n.sgst_total||0,igst_total:n.igst_total||0,grand_total:n.grand_total,notes:n.notes,items:[{product_name:`Purchase Bill (${n.supplier_invoice_number||n.number})`,quantity:1,unit:"NOS",rate:n.taxable_total||n.grand_total,total:n.grand_total}]};ge(re(s,(d=a.boot)==null?void 0:d.business,"Purchase Invoice"),n.number)},document.getElementById("purDetDel").onclick=async()=>{await Oe({title:"Delete Purchase",message:`Archive ${n.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/purchases/${n.id}`,{method:"DELETE"}),F(),C("Purchase moved to Restore Deleted Docs"),await a.reloadBoot(),e())}}})}async function qi(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>e.back();const o=await A("/api/purchase-orders");n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${o.length?o.map(s=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(s.supplier_name)}</div><div class="text-xs muted">${r(s.number)} · ${Q(s.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${q(s.grand_total)}</div><span class="${ke(s.status)}">${r(s.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${s.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${s.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${s.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>e.back(),document.getElementById("poAddBtn").onclick=()=>Fi(a,e),n.querySelectorAll(".po-conv").forEach(s=>{s.onclick=async()=>{await A(`/api/purchase-orders/${s.dataset.id}/convert`,{method:"POST",body:"{}"}),C("Converted to Purchase & stock increased"),await e.reloadBoot(),a()}}),n.querySelectorAll(".po-del").forEach(s=>{s.onclick=async()=>{await A(`/api/purchase-orders/${s.dataset.id}`,{method:"DELETE"}),C("Moved to trash"),a()}})}a()}function Fi(n,e){var c,m,p;const a=((c=e.boot)==null?void 0:c.suppliers)||[],o=((m=e.boot)==null?void 0:m.products)||[],s={supplier_id:((p=a[0])==null?void 0:p.id)||"",order_date:Z(),items:o[0]?[{product_id:o[0].id,product_name:o[0].name,quantity:1,rate:Number(o[0].purchase_price||100),gst_rate:Number(o[0].gst_rate??18)}]:[]};function d(){R({title:"Create Purchase Order",html:`
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${a.map(l=>`<option value="${l.id}" ${String(l.id)===String(s.supplier_id)?"selected":""}>${r(l.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${s.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${s.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${s.items.map((l,b)=>`
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${r(l.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${b}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${b}" type="number" step="0.01" min="1" value="${l.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${b}" type="number" step="0.01" min="0" value="${l.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=l=>{s.supplier_id=l.target.value},document.getElementById("poDateInp").onchange=l=>{s.order_date=l.target.value},document.getElementById("poAddItemBtn").onclick=()=>vt({title:"Add PO Product",items:o,labelFn:l=>l.name,subFn:l=>`Buy: ${q(l.purchase_price||0)}`,onSelect:l=>{s.items.push({product_id:l.id,product_name:l.name,quantity:1,rate:Number(l.purchase_price||0),gst_rate:Number(l.gst_rate??18)}),d()}}),document.querySelectorAll(".po-rem").forEach(l=>{l.onclick=()=>{s.items.length>1&&(s.items.splice(Number(l.dataset.idx),1),d())}}),document.querySelectorAll(".po-qty").forEach(l=>{l.oninput=()=>{s.items[Number(l.dataset.idx)].quantity=Number(l.value||1)}}),document.querySelectorAll(".po-rate").forEach(l=>{l.oninput=()=>{s.items[Number(l.dataset.idx)].rate=Number(l.value||0)}}),document.getElementById("poForm").onsubmit=async l=>{l.preventDefault(),await A("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(s.supplier_id),order_date:s.order_date,items:s.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),F(),C("Purchase Order saved"),n()}}})}d()}async function Li(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${ie(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>e.back();const o=await A("/api/vendor-refund-vouchers");n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${o.length?o.map(s=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(s.supplier_name||"-")}</div><div class="text-xs muted">${r(s.voucher_number)} · ${Q(s.refund_date)} · ${r(s.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${q(s.amount)}</div><span class="${ke(s.status)}">${r(s.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${r(s.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${s.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>e.back(),n.querySelectorAll(".vr-del-btn").forEach(s=>{s.onclick=async()=>{await A(`/api/vendor-refund-vouchers/${s.dataset.id}`,{method:"DELETE"}),C("Deleted"),a()}}),document.getElementById("vrAddBtn").onclick=()=>{var d;const s=((d=e.boot)==null?void 0:d.suppliers)||[];R({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${s.map(c=>`<option value="${c.id}">${r(c.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${Z()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(c.target).entries()),p=s.find(l=>String(l.id)===String(m.supplier_id));await A("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...m,supplier_name:(p==null?void 0:p.name)||""})}),F(),C("Vendor refund saved"),a()}}})}}a()}async function Ri(n,e){let a="",o="all",s={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},d=[];async function c(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const[b,u]=await Promise.all([A("/api/expenses").catch(()=>[]),A("/api/expense-categories").catch(()=>[])]);d=(u||[]).map(v=>v.name),d.length||(d=["Office","Rent","Travel","Utilities","Salary","Freight","Marketing","Software","General"]),l(Array.isArray(b)?b:[])}function m(b){let u={...s};const v=document.createElement("div");v.className="ref-overlay-page";function g(i,y,h,S){const _=S===y;return`<button type="button" class="ef-pill" data-grp="${i}" data-val="${r(y)}" style="padding:8px 16px;border-radius:999px;font-size:14px;font-weight:${_?"600":"500"};background:${_?"#31398c":"#e2e8f0"};color:${_?"#fff":"#111827"}">${r(h)}</button>`}function f(){v.innerHTML=`
        <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
          <h2 style="margin:0;font-size:20px;font-weight:600">Filters</h2>
          <button type="button" id="efClearBtn" style="font-size:14px;font-weight:600;color:#31398c">Clear All</button>
        </div>
        <div class="ref-overlay-body" style="padding:68px 16px 88px;background:#fff">
          <div style="font-size:14px;color:#475569;margin-bottom:8px">Sort by</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
            ${g("sortBy","newest","Newest first",u.sortBy)}
            ${g("sortBy","oldest","Oldest first",u.sortBy)}
            ${g("sortBy","high","Amount: high to low",u.sortBy)}
            ${g("sortBy","low","Amount: low to high",u.sortBy)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Payment status</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${g("payStatus","Paid","Paid",u.payStatus)}
            ${g("payStatus","Unpaid","Unpaid",u.payStatus)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense type</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${g("expType","non_gst","Simple (Non-GST)",u.expType)}
            ${g("expType","gst","GST",u.expType)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Category</div>
          <select class="select" id="efCatSel" style="margin-bottom:18px;height:46px">
            <option value="All">All categories</option>
            ${d.map(i=>`<option value="${r(i)}" ${u.category===i?"selected":""}>${r(i)}</option>`).join("")}
          </select>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense date</div>
          <div class="row-2" style="margin-bottom:18px">
            <input class="input" type="date" id="efFrom" value="${r(u.from)}">
            <input class="input" type="date" id="efTo" value="${r(u.to)}">
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Amount</div>
          <div class="row-2">
            <input class="input" type="number" id="efMin" placeholder="Min" value="${r(u.minAmt)}">
            <input class="input" type="number" id="efMax" placeholder="Max" value="${r(u.maxAmt)}">
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="efApplyBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>
        </div>`,v.querySelectorAll(".ef-pill").forEach(i=>{i.onclick=()=>{const y=i.dataset.grp,h=i.dataset.val;y==="sortBy"?u.sortBy=h:u[y]=u[y]===h?"":h,f()}}),v.querySelector("#efCatSel").onchange=i=>{u.category=i.target.value},v.querySelector("#efFrom").onchange=i=>{u.from=i.target.value},v.querySelector("#efTo").onchange=i=>{u.to=i.target.value},v.querySelector("#efMin").oninput=i=>{u.minAmt=i.target.value},v.querySelector("#efMax").oninput=i=>{u.maxAmt=i.target.value},v.querySelector("#efClearBtn").onclick=()=>{s={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},v.remove(),l(b)},v.querySelector("#efApplyBtn").onclick=()=>{s=u,v.remove(),l(b)}}document.body.appendChild(v),f()}function p(b){const u=/\[GST\]/i.test(b.notes||"")||Number(b.gst_amount||0)>0;return`
      <div class="ref-inv-card exp-row-card" data-id="${b.id}">
        <div class="flex-between" style="align-items:flex-start">
          <div>
            <div class="fw-700" style="font-size:15px;color:#111827">${r(b.name||b.category||"Expense")}</div>
            <div class="text-xs muted" style="margin-top:3px">${r(b.category||"General")} · ${Q(b.expense_date)}${b.vendor?` · ${r(b.vendor)}`:""}</div>
          </div>
          <div style="text-align:right">
            <div class="fw-700" style="font-size:15px;color:#ea580c">${q(b.amount)}</div>
            <span class="${ke(b.status||"Paid")}" style="margin-top:4px;display:inline-block">${r(b.status||"Paid")}</span>
          </div>
        </div>
        <div class="flex-between text-xs muted" style="margin-top:6px">
          <span>${u?"GST Expense":"Non-GST"} · ${r(b.payment_mode||"Cash")}</span>
          <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${b.id}">Delete</button>
        </div>
      </div>`}function l(b){let u=b.filter(y=>{const h=/\[GST\]/i.test(y.notes||"")||Number(y.gst_amount||0)>0;return!(s.category!=="All"&&y.category!==s.category||s.payStatus&&String(y.status||"Paid")!==s.payStatus||s.expType==="gst"&&!h||s.expType==="non_gst"&&h||s.from&&String(y.expense_date||"").slice(0,10)<s.from||s.to&&String(y.expense_date||"").slice(0,10)>s.to||s.minAmt!==""&&Number(y.amount||0)<Number(s.minAmt)||s.maxAmt!==""&&Number(y.amount||0)>Number(s.maxAmt)||a&&!((y.name||"")+" "+(y.category||"")+" "+(y.vendor||"")).toLowerCase().includes(a.toLowerCase()))});u=[...u].sort((y,h)=>s.sortBy==="oldest"?Number(y.id)-Number(h.id):s.sortBy==="high"?Number(h.amount||0)-Number(y.amount||0):s.sortBy==="low"?Number(y.amount||0)-Number(h.amount||0):Number(h.id)-Number(y.id));const v=!b.length&&!a&&s.category==="All"&&!s.payStatus&&!s.expType;let g="";if(v)g=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:86px 20px 24px;text-align:center">
          <div style="width:112px;height:112px;border-radius:50%;background:#1e6fb8;display:flex;align-items:center;justify-content:center;font-size:48px;color:#fff;box-shadow:0 8px 20px rgba(30,111,184,0.22)">👛</div>
          <div style="font-size:21px;font-weight:500;color:#475569;margin-top:18px">No expenses yet</div>
          <div style="font-size:13.5px;color:#64748b;margin-top:8px;max-width:270px;line-height:1.45">Record what your business spends and it will show up here.</div>
          <button type="button" class="btn btn-primary" id="expEmptyCreateBtn" style="margin-top:22px;padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
            <span>📝</span><span>Create Expense</span>
          </button>
        </div>`;else if(!u.length)g='<div class="section-card muted" style="text-align:center">No expenses match filter.</div>';else if(o==="category"||o==="vendor"){const y={};u.forEach(h=>{const S=o==="category"?h.category||"General":h.vendor||"Direct / No Seller";y[S]||(y[S]=[]),y[S].push(h)}),g=Object.entries(y).map(([h,S])=>`
        <div style="margin-top:10px">
          <div style="background:#eef2ff;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#31398c;display:flex;justify-content:space-between;margin-bottom:6px">
            <span>${r(h)}</span><span>${q(S.reduce((_,$)=>_+Number($.amount||0),0))}</span>
          </div>
          ${S.map(p).join("")}
        </div>`).join("")}else g=u.map(p).join("");n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="expSearchInp" value="${r(a)}" placeholder="Search Expenses">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="expFilterBtn" title="Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          ${[["all","All Expenses"],["category","Category Wise"],["vendor","Vendor Wise"]].map(([y,h])=>`
            <button type="button" class="ref-chip ${o===y?"active":""}" data-etab="${y}">${h}</button>
          `).join("")}
        </div>

        ${g}
      </div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const f=()=>wn(null,d,b.length+1,c,e);document.getElementById("expAddBtn").onclick=f;const i=document.getElementById("expEmptyCreateBtn");i&&(i.onclick=f),document.getElementById("expSearchInp").oninput=y=>{a=y.target.value,l(b)},document.getElementById("expFilterBtn").onclick=()=>m(b),n.querySelectorAll("[data-etab]").forEach(y=>{y.onclick=()=>{o=y.dataset.etab,l(b)}}),n.querySelectorAll(".exp-row-card").forEach(y=>{y.onclick=h=>{if(h.target.closest(".exp-del-btn"))return;const S=u.find(_=>String(_.id)===y.dataset.id);S&&wn(S,d,b.length+1,c,e)}}),n.querySelectorAll(".exp-del-btn").forEach(y=>{y.onclick=async()=>{await A(`/api/expenses/${y.dataset.id}`,{method:"DELETE"}),C("Moved to Restore Deleted Docs"),c()}})}c()}function wn(n,e,a,o,s){var v;let d=n&&/\[GST\]/i.test(n.notes||"")?"gst":"non_gst",c=!0;const m=(()=>{try{return JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{return[]}})(),p={voucher_no:n?`EXP${n.id}`:`EXP${a||1}`,expense_date:(n==null?void 0:n.expense_date)||Z(),invoice_date:(n==null?void 0:n.expense_date)||Z(),invoice_no:"",category:(n==null?void 0:n.category)||"",vendor:(n==null?void 0:n.vendor)||"",amount:n?String(n.amount||""):"",mark_paid:((n==null?void 0:n.status)||"Paid")==="Paid",payment_mode:(n==null?void 0:n.payment_mode)||"Cash",account:((v=m[0])==null?void 0:v.name)||"",payment_date:Z(),items:[],add_charges:0,tds_tcs:0,discount:0,notes:((n==null?void 0:n.notes)||"").replace(/^\[GST\]\s*/i,""),attachment_url:""},l=document.createElement("div");l.className="ref-overlay-page";function b(){const g=p.items.reduce((f,i)=>f+Number(i.quantity||1)*Number(i.rate||0)*(1-Number(i.discount_rate||0)/100)*(1+Number(i.gst_rate||0)/100),0);return Math.max(0,g+Number(p.add_charges||0)-Number(p.tds_tcs||0)-Number(p.discount||0))}function u(){const g=[...new Set([...e||[],p.category].filter(Boolean))],f=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]],i=d==="gst"&&p.items.length?b():Number(p.amount||0);l.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ceBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${n?"Edit Expense":"Create Expense"}</h2>
        </div>
      </div>

      <div style="flex:1;overflow:auto;padding-top:56px;padding-bottom:84px;background:#f1f3f6">
        <div style="background:#f5c518;padding:6px 16px 12px;display:flex;align-items:center;gap:24px">
          ${[["non_gst","Non GST Expense"],["gst","GST Expense"]].map(([P,L])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;font-weight:500;color:#111827;cursor:pointer">
              <input type="radio" name="ceType" value="${P}" ${d===P?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${L}</span>
            </label>`).join("")}
        </div>

        <div class="ref-block">
          <button type="button" class="flex-between" id="ceMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:15px;font-weight:700;color:#31398c">${r(p.voucher_no)}</div>
              <div class="text-xs muted" style="margin-top:4px">📅 ${Q(p.expense_date)}</div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>

          <div style="font-size:14px;font-weight:500;color:#475569;margin-top:6px">Category</div>
          <select class="select" id="ceCatSel" style="height:46px;border-radius:8px">
            <option value="">Select Category</option>
            ${g.map(P=>`<option value="${r(P)}" ${p.category===P?"selected":""}>${r(P)}</option>`).join("")}
          </select>

          ${d==="gst"?`
            <div class="row-2" style="margin-top:6px">
              <div class="field" style="margin:0"><label>Invoice Date</label><input class="input" type="date" id="ceInvDate" value="${r(p.invoice_date)}"></div>
              <div class="field" style="margin:0"><label>Invoice No.</label><input class="input" id="ceInvNo" value="${r(p.invoice_no)}" placeholder="Bill No."></div>
            </div>
          `:""}
        </div>

        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>👤</span><span>Seller Details</span></div>
            ${p.vendor?'<button type="button" class="btn-pill-indigo" id="ceSellerBtn">Change</button>':""}
          </div>
          ${p.vendor?`
            <div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:10px;background:#fffbeb;font-weight:600">${r(p.vendor)}</div>
          `:`
            <button type="button" class="btn-soft-yellow" id="ceSellerBtn" style="width:100%">+ Add Seller</button>
          `}
        </div>

        ${d==="gst"?`
          <div class="ref-block">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>📦</span><span>Items / Services ${p.items.length?`(${p.items.length})`:""}</span></div>
            ${p.items.map(P=>`
              <div class="flex-between" style="padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;font-size:13px">
                <span><strong>${r(P.name)}</strong> (${P.quantity} ${r(P.unit)})</span>
                <strong>${q(Number(P.quantity||1)*Number(P.rate||0)*(1+Number(P.gst_rate||0)/100))}</strong>
              </div>`).join("")}
            <button type="button" class="btn-soft-yellow" id="ceAddItemBtn" style="width:100%">+ Add Item</button>
          </div>
        `:""}

        <div class="ref-block">
          ${d==="non_gst"?`
            <div style="position:relative">
              <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700">₹</span>
              <input class="input" id="ceAmtInp" type="number" step="0.01" min="0" value="${r(p.amount)}" placeholder="Expense Amount" style="height:50px;padding-left:34px;border-radius:8px;font-size:15px">
            </div>
          `:""}

          <label style="display:flex;align-items:center;gap:10px;font-size:15.5px;font-weight:600;color:#111827;cursor:pointer">
            <input type="checkbox" id="cePaidChk" ${p.mark_paid?"checked":""} style="width:18px;height:18px;accent-color:#eab308">
            <span>Mark as Paid</span>
          </label>

          ${p.mark_paid?`
            <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
              ${f.map(([P,L])=>{const N=p.payment_mode===P;return`<button type="button" class="ce-mode-pill" data-mode="${P}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${N?"#31398c":"#cbd5e1"};background:${N?"#eef2ff":"#fff"};font-weight:${N?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0"><span>${L}</span><span>${P}</span></button>`}).join("")}
            </div>
            <select class="select" id="ceAccSel" style="height:48px;border-radius:8px">
              <option value="">Account</option>
              ${m.map(P=>`<option value="${r(P.name)}" ${p.account===P.name?"selected":""}>${r(P.name)}</option>`).join("")}
            </select>
            ${d==="gst"?`<div class="field" style="margin:0"><label>Payment Date</label><input class="input" type="date" id="cePayDate" value="${r(p.payment_date)}"></div>`:""}
          `:""}
        </div>

        ${d==="gst"?`
          <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
            <button type="button" class="btn-soft-yellow" id="ceAddChgBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${p.add_charges?`Charges: ${q(p.add_charges)}`:"+ Add Additional Charges"}</button>
            <button type="button" class="btn-soft-yellow" id="ceTdsBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${p.tds_tcs?`TDS/TCS: ${q(p.tds_tcs)}`:"+ Add TDS / TCS"}</button>
            <button type="button" class="btn-soft-yellow" id="ceDiscBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${p.discount?`Discount: ${q(p.discount)}`:"+ Add Expense Level Discount"}</button>
          </div>
        `:""}

        <div class="ref-block">
          <button type="button" id="ceOptToggle" style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span><span>${c?"⌃":"⌄"}</span>
          </button>
          ${c?`
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
              <button type="button" class="btn-pill-indigo" id="ceNotesBtn">${p.notes?"Edit":"+ Add"}</button>
            </div>
            <div style="padding:8px 0">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Expense Document</span></div>
              <button type="button" id="ceAttachBtn" style="width:92px;height:112px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;align-items:center;justify-content:center;overflow:hidden">
                ${p.attachment_url?`<img src="${r(Le(p.attachment_url))}" alt="Expense doc" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
              </button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ceSaveBtn" style="width:100%;min-height:48px;font-size:15.5px;font-weight:600;border-radius:10px">
          ${n?"Update Expense":`Save Expense${i>0?` (${q(i)})`:""}`}
        </button>
      </div>`,l.querySelector("#ceBackBtn").onclick=()=>l.remove(),l.querySelectorAll('input[name="ceType"]').forEach(P=>{P.onchange=()=>{P.checked&&(d=P.value,u())}}),l.querySelector("#ceCatSel").onchange=P=>{p.category=P.target.value},l.querySelector("#ceMetaBtn").onclick=()=>R({title:"Expense Voucher & Date",html:`<form id="ceMForm"><div class="row-2"><div class="field"><label>Voucher No</label><input class="input" name="v" value="${r(p.voucher_no)}"></div><div class="field"><label>Date</label><input class="input" type="date" name="d" value="${r(p.expense_date)}"></div></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("ceMForm").onsubmit=P=>{P.preventDefault(),p.voucher_no=P.target.v.value.trim()||p.voucher_no,p.expense_date=P.target.d.value||p.expense_date,F(),u()}}}),l.querySelector("#ceSellerBtn").onclick=()=>Ze(s,P=>{p.vendor=P.name,u()},{mode:"seller"});const y=l.querySelector("#ceAddItemBtn");y&&(y.onclick=()=>nt(s,p.items,P=>{p.items=P,u()}));const h=l.querySelector("#ceAmtInp");h&&(h.oninput=P=>{p.amount=P.target.value}),l.querySelector("#cePaidChk").onchange=P=>{p.mark_paid=P.target.checked,u()},l.querySelectorAll(".ce-mode-pill").forEach(P=>{P.onclick=()=>{p.payment_mode=P.dataset.mode,u()}});const S=l.querySelector("#ceAccSel");S&&(S.onchange=P=>{p.account=P.target.value});const _=l.querySelector("#ceInvDate");_&&(_.onchange=P=>{p.invoice_date=P.target.value});const $=l.querySelector("#ceInvNo");$&&($.oninput=P=>{p.invoice_no=P.target.value});const D=l.querySelector("#cePayDate");D&&(D.onchange=P=>{p.payment_date=P.target.value});const T=(P,L)=>{const N=window.prompt(P,String(p[L]||0));N!==null&&(p[L]=Number(N||0),u())},E=l.querySelector("#ceAddChgBtn");E&&(E.onclick=()=>T("Additional Charges (₹)","add_charges"));const x=l.querySelector("#ceTdsBtn");x&&(x.onclick=()=>T("TDS / TCS Amount (₹)","tds_tcs"));const w=l.querySelector("#ceDiscBtn");w&&(w.onclick=()=>T("Expense Level Discount (₹)","discount")),l.querySelector("#ceOptToggle").onclick=()=>{c=!c,u()};const k=l.querySelector("#ceNotesBtn");k&&(k.onclick=()=>{const P=window.prompt("Notes / Remarks",p.notes);P!==null&&(p.notes=P,u())});const z=l.querySelector("#ceAttachBtn");z&&(z.onclick=async()=>{const P=await Me();if(!P)return;const L=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:P.dataBase64,folder:"expenses",filename:P.filename})});p.attachment_url=L.url,C("Expense document attached"),u()}),l.querySelector("#ceSaveBtn").onclick=async()=>{var O;const P=d==="gst"&&p.items.length?b():Number(((O=l.querySelector("#ceAmtInp"))==null?void 0:O.value)||p.amount||0);if(!(P>0))return C("Enter Expense Amount");const L=p.category||"General",N={name:(n==null?void 0:n.name)||`${L}${p.vendor?` - ${p.vendor}`:""}`,category:L,amount:Number(P.toFixed(2)),expense_date:p.expense_date,payment_mode:p.payment_mode,vendor:p.vendor,status:p.mark_paid?"Paid":"Unpaid",notes:`${d==="gst"?"[GST] ":""}${p.notes||""}`.trim()};n?await A(`/api/expenses/${n.id}`,{method:"PUT",body:JSON.stringify(N)}):await A("/api/expenses",{method:"POST",body:JSON.stringify(N)}),l.remove(),C(n?"Expense updated":"Expense saved"),o()}}document.body.appendChild(l),u()}const _n={stock_tax:"exclusive",stock_calc:"purchase",price_mode:"last",track_from:"invoice",wholesale_price:!0,scan_barcode:!1,secondary_units:!1,item_description:!0,mrp:!0,cess:!0,show_category:!0,module_type:"latest"};function Hn(){try{return{..._n,...JSON.parse(localStorage.getItem("nb_inventory_settings")||"{}")}}catch{return{..._n}}}function Oi(n){let e=Hn();const a=document.createElement("div");a.className="ref-overlay-page";function o(c,m,p,l=""){const b=e[c]===m;return`
      <label style="display:flex;align-items:flex-start;gap:12px;padding:8px 0;cursor:pointer">
        <input type="radio" name="is_${c}" value="${m}" ${b?"checked":""} style="width:18px;height:18px;margin-top:2px;accent-color:#111827;flex-shrink:0">
        <div>
          <div style="font-size:14.5px;color:#334155;font-weight:500">${p}</div>
          ${l?`<div style="font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.4">${l}</div>`:""}
        </div>
      </label>`}function s(c,m,p){return`
      <div style="padding:12px 0;border-bottom:1px solid #f1f5f9">
        <div class="flex-between" style="gap:12px">
          <div style="font-size:15px;font-weight:500;color:#1e293b">${m}</div>
          <label class="switch"><input type="checkbox" class="inv-set-chk" data-key="${c}" ${e[c]?"checked":""}><span class="slider"></span></label>
        </div>
        <div style="font-size:12.5px;color:#64748b;margin-top:6px;line-height:1.4">${p}</div>
      </div>`}a.innerHTML=`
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
          ${o("stock_tax","exclusive","GST Exclusive")}
          ${o("stock_tax","inclusive","GST Inclusive")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Calculation of Stock Value</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px;line-height:1.4">Do you want the Calculation of Stock value based on Purchase price or Sale Price?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${o("stock_calc","purchase","On Purchase Price")}
          ${o("stock_calc","sale","On Sale Price")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sale/Purchase Price Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">Set the configuration that works for your business use-case.</div>
        ${o("price_mode","last","Pickup price from last sale/purchase","In this case it will directly pickup the price from the last sale or purchase transaction.")}
        ${o("price_mode","fixed","Show the Rate I entered in Product details (Fixed Price)","This is suited if you want to have a fixed price for majority of your customers and if prices of your products doesn't gets changes for months.")}
        ${o("price_mode","party","Maintain Party wise Price","In this case when you're making a Invoice or Purchase entry, It will show you the price as per the last transaction with that particular party.")}
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sales Inventory Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">How do you want to track the Inventory?</div>
        ${o("track_from","invoice","Track From Invoice","Reduce stock from Inventory when I'm making a Invoice.")}
        ${o("track_from","challan","Track From Delivery Challan","Reduce stock from Inventory when I'm making a delivery challan.")}
      </div>

      <div style="background:#e2e8f0;margin:0 -16px 8px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Fields</div>
      ${s("wholesale_price","Wholesale Price","Enable this if you want to provide a wholesale price for bulk quantities.")}
      ${s("scan_barcode","Scan Barcode","If you want to do the billing via barcode scanning, Enable this option.")}
      ${s("secondary_units","Secondary Units","Do you deal with multiple units for the same product in your business?")}
      ${s("item_description","Item Description","Do you want to show a small description in the document PDF? If yes, Enable this option.")}
      ${s("mrp","MRP","Enable this if you wish to show MRP and Selling price separately to the customers. This is best suited for ready made goods or services.")}
      ${s("cess","CESS","Do you charge CESS from your customers? If yes, Enable this option.")}
      ${s("show_category","Show Category","By using this feature you can categorize product.")}

      <div style="background:#e2e8f0;margin:12px -16px 12px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Settings</div>
      <div style="font-size:14.5px;font-weight:500;color:#1e293b;margin-bottom:8px">Select Inventory module type</div>
      ${o("module_type","old","Use old Inventory module")}
      ${o("module_type","latest","Use Latest Inventory module")}
    </div>
    <div class="ref-sticky-footer">
      <button type="button" class="btn btn-primary" id="invSetFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
    </div>`,document.body.appendChild(a),a.querySelector("#invSetBackBtn").onclick=()=>a.remove();const d=()=>{["stock_tax","stock_calc","price_mode","track_from","module_type"].forEach(c=>{const m=a.querySelector(`input[name="is_${c}"]:checked`);m&&(e[c]=m.value)}),a.querySelectorAll(".inv-set-chk").forEach(c=>{e[c.dataset.key]=c.checked}),localStorage.setItem("nb_inventory_settings",JSON.stringify(e)),C("Inventory Settings saved"),a.remove(),n&&n()};a.querySelector("#invSetTopSaveBtn").onclick=d,a.querySelector("#invSetFootSaveBtn").onclick=d}function kn(n,e,a){let o="basic",s=e!=null&&e.hsn_sac&&String(e.hsn_sac).startsWith("99")?"Service":"Product";const d={name:(e==null?void 0:e.name)||"",description:(e==null?void 0:e.description)||"",hsn_sac:(e==null?void 0:e.hsn_sac)||"",sale_price:(e==null?void 0:e.sale_price)??"",primary_unit:(e==null?void 0:e.primary_unit)||"PCS",discount_rate:(e==null?void 0:e.discount_rate)??0,discount_type:"Percent",tax_inclusive:!1,gst_rate:(e==null?void 0:e.gst_rate)??18,cess_rate:(e==null?void 0:e.cess_rate)??0,purchase_price:(e==null?void 0:e.purchase_price)??0,purchase_tax_mode:"Exclusive GST",wholesale_price:(e==null?void 0:e.wholesale_price)??0,min_wholesale_qty:(e==null?void 0:e.min_wholesale_qty)??0,maintain_stock:Number((e==null?void 0:e.current_stock)||0)>0,opening_stock:(e==null?void 0:e.current_stock)??0,category:(e==null?void 0:e.category)||"",secondary_unit:!1,image_url:(e==null?void 0:e.image_url)||""},c=document.createElement("div");c.className="ref-overlay-page";function m(){const l=Number(d.sale_price||0),b=Number(d.discount_rate||0),u=d.discount_type==="Percent"?l*b/100:b,v=Math.max(0,l-u),g=Number(d.gst_rate||0),f=Number(d.cess_rate||0),i=d.tax_inclusive&&g>0?v/(1+g/100):v,y=i*(1+(g+f)/100);return{sp:l,taxable:i,total:y}}function p(){const l=m();if(c.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ipBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${e?"Edit Product":"Add Product"}</h2>
        </div>
        <button type="button" id="ipTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827">Save</button>
      </div>

      <div style="padding-top:56px;padding-bottom:76px;flex:1;overflow:auto;background:#fff">
        <div style="display:flex;align-items:center;justify-content:center;gap:32px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
          ${["Product","Service"].map(u=>`
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;cursor:pointer">
              <input type="radio" name="ipKind" value="${u}" ${s===u?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${u}</span>
            </label>`).join("")}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
          <button type="button" class="ip-tab-btn" data-tab="basic" style="padding:12px;font-size:14px;font-weight:${o==="basic"?"700":"500"};background:${o==="basic"?"#fef9e7":"#f8fafc"};border-bottom:${o==="basic"?"2.5px solid #eab308":"none"};color:${o==="basic"?"#111827":"#64748b"}">Basic Details</button>
          <button type="button" class="ip-tab-btn" data-tab="optional" style="padding:12px;font-size:14px;font-weight:${o==="optional"?"700":"500"};background:${o==="optional"?"#fef9e7":"#f8fafc"};border-bottom:${o==="optional"?"2.5px solid #eab308":"none"};color:${o==="optional"?"#111827":"#64748b"}">Optional Details</button>
        </div>

        ${o==="basic"?`
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Name</div>
            <input id="ipName" value="${r(d.name)}" placeholder="Enter product / service name" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Description</div>
            <input id="ipDesc" value="${r(d.description)}" placeholder="Optional description" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;justify-content:space-between">
            <div style="flex:1">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">${s==="Service"?"SAC":"HSN"}</div>
              <input id="ipHsn" value="${r(d.hsn_sac)}" placeholder="${s==="Service"?"SAC code":"HSN code"}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <span style="font-size:18px;color:#94a3b8">🔍</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Sale Price</div>
              <input id="ipSale" type="number" step="0.01" value="${r(d.sale_price)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Unit</div>
              <select id="ipUnit" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0;background:transparent">
                ${kt.map(u=>`<option ${u===d.primary_unit?"selected":""}>${u}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total</span><span>${q(l.sp)}</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Discount</div>
              <input id="ipDisc" type="number" step="0.01" value="${r(d.discount_rate)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipDiscType" style="width:100%;border:0;outline:none;font-size:15px;padding:14px 0 4px;background:transparent">
                <option value="Percent" ${d.discount_type==="Percent"?"selected":""}>Percent</option>
                <option value="Amount" ${d.discount_type==="Amount"?"selected":""}>Amount</option>
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:center;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Taxable amount</span><span>${q(l.taxable)}</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
            <span style="font-size:14px;color:${d.tax_inclusive?"#31398c":"#64748b"};font-weight:${d.tax_inclusive?"700":"400"}">Tax Inclusive</span>
            <label class="switch"><input type="checkbox" id="ipTaxInc" ${d.tax_inclusive?"":"checked"}><span class="slider"></span></label>
            <span style="font-size:14px;color:${d.tax_inclusive?"#64748b":"#31398c"};font-weight:${d.tax_inclusive?"400":"700"}">Tax Exclusive</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;padding:12px 16px;align-items:center">
            <div style="font-size:14.5px;font-weight:600;color:#111827">GST (%)</div>
            <select id="ipGst" style="width:100%;border:0;outline:none;font-size:14.5px;background:transparent">
              ${at.map(u=>`<option value="${u}" ${Number(d.gst_rate)===u?"selected":""}>${u===0?"Not Applicable / 0%":`${u}%`}</option>`).join("")}
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569">CESS (%)</div>
              <input id="ipCess" type="number" step="0.01" value="${r(d.cess_rate)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:16px;font-size:14px;color:#334155">Percent Wise</div>
          </div>
          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total Amount</span><span>${q(l.total)}</span>
          </div>
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Purchase Price</div>
              <input id="ipPurch" type="number" step="0.01" value="${r(d.purchase_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipPurchMode" style="width:100%;border:0;outline:none;font-size:14.5px;padding:14px 0 4px;background:transparent">
                <option ${d.purchase_tax_mode==="Exclusive GST"?"selected":""}>Exclusive GST</option>
                <option ${d.purchase_tax_mode==="Inclusive GST"?"selected":""}>Inclusive GST</option>
              </select>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Wholesale Price</div>
              <input id="ipWhole" type="number" step="0.01" value="${r(d.wholesale_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Min. Wholesale Qty.</div>
              <input id="ipMinWhole" type="number" step="0.01" value="${r(d.min_wholesale_qty)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Maintain Stock</strong>
            <label class="switch"><input type="checkbox" id="ipMaintStk" ${d.maintain_stock?"checked":""}><span class="slider"></span></label>
          </div>
          ${d.maintain_stock?`
            <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Opening / Current Stock</div>
              <input id="ipOpenStk" type="number" step="0.01" value="${r(d.opening_stock)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          `:""}
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Category</div>
            <input id="ipCat" value="${r(d.category)}" placeholder="e.g. Electronics, General" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Use Secondary Unit?</strong>
            <label class="switch"><input type="checkbox" id="ipSecUnit" ${d.secondary_unit?"checked":""}><span class="slider"></span></label>
          </div>
          <div style="padding:16px">
            <div style="font-size:15px;color:#475569;margin-bottom:12px">Product Photo</div>
            <button type="button" id="ipPhotoBtn" style="width:96px;height:96px;border-radius:14px;border:1px solid #cbd5e1;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;color:#475569;overflow:hidden">
              ${d.image_url?`<img src="${r(d.image_url)}" alt="Product" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:22px">🖼</span><span>Add Photo</span>'}
            </button>
          </div>
        `}
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ipFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
      </div>`,c.querySelector("#ipBackBtn").onclick=()=>c.remove(),c.querySelectorAll('input[name="ipKind"]').forEach(u=>{u.onchange=()=>{u.checked&&(s=u.value,p())}}),c.querySelectorAll(".ip-tab-btn").forEach(u=>{u.onclick=()=>{o=u.dataset.tab,p()}}),o==="basic")c.querySelector("#ipName").oninput=u=>{d.name=u.target.value},c.querySelector("#ipDesc").oninput=u=>{d.description=u.target.value},c.querySelector("#ipHsn").oninput=u=>{d.hsn_sac=u.target.value},c.querySelector("#ipSale").oninput=u=>{d.sale_price=u.target.value},c.querySelector("#ipSale").onblur=()=>p(),c.querySelector("#ipUnit").onchange=u=>{d.primary_unit=u.target.value},c.querySelector("#ipDisc").oninput=u=>{d.discount_rate=u.target.value},c.querySelector("#ipDisc").onblur=()=>p(),c.querySelector("#ipDiscType").onchange=u=>{d.discount_type=u.target.value,p()},c.querySelector("#ipTaxInc").onchange=u=>{d.tax_inclusive=!u.target.checked,p()},c.querySelector("#ipGst").onchange=u=>{d.gst_rate=u.target.value,p()},c.querySelector("#ipCess").oninput=u=>{d.cess_rate=u.target.value},c.querySelector("#ipCess").onblur=()=>p();else{c.querySelector("#ipPurch").oninput=v=>{d.purchase_price=v.target.value},c.querySelector("#ipPurchMode").onchange=v=>{d.purchase_tax_mode=v.target.value},c.querySelector("#ipWhole").oninput=v=>{d.wholesale_price=v.target.value},c.querySelector("#ipMinWhole").oninput=v=>{d.min_wholesale_qty=v.target.value},c.querySelector("#ipMaintStk").onchange=v=>{d.maintain_stock=v.target.checked,p()};const u=c.querySelector("#ipOpenStk");u&&(u.oninput=v=>{d.opening_stock=v.target.value}),c.querySelector("#ipCat").oninput=v=>{d.category=v.target.value},c.querySelector("#ipSecUnit").onchange=v=>{d.secondary_unit=v.target.checked},c.querySelector("#ipPhotoBtn").onclick=async()=>{const v=await Me();if(!v)return;const g=await A("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:v.dataBase64,folder:"products",filename:v.filename})});d.image_url=g.url,C("Product photo uploaded"),p()}}const b=async()=>{if(!String(d.name||"").trim())return C("Enter Item Name");const u={name:d.name.trim(),description:d.description,hsn_sac:d.hsn_sac,sale_price:Number(d.sale_price||0),purchase_price:Number(d.purchase_price||0),primary_unit:d.primary_unit||"PCS",gst_rate:Number(d.gst_rate||0),opening_stock:d.maintain_stock?Number(d.opening_stock||0):0,category:d.category||""};e?(await A(`/api/products/${e.id}`,{method:"PUT",body:JSON.stringify(u)}),C("Product updated")):(await A("/api/products",{method:"POST",body:JSON.stringify(u)}),C("Product added")),await n.reloadBoot(),c.remove(),a&&a()};c.querySelector("#ipTopSaveBtn").onclick=b,c.querySelector("#ipFootSaveBtn").onclick=b}document.body.appendChild(c),p()}async function ji(n,e){let a="",o="all",s="az",d="all";async function c(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>e.back();const u=await A("/api/products").catch(()=>{var v;return((v=e.boot)==null?void 0:v.products)||[]});b(Array.isArray(u)?u:[])}function m(u){let v=s,g=d;R({title:"",html:`
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <strong style="font-size:18px;color:#1e293b">Sort &amp; Filters</strong>
          <button type="button" id="isfClearBtn" style="font-size:14px;color:#dc2626;font-weight:500">Clear all</button>
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:8px">Sort Items by</div>
        <div style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
          ${[["az","Item name - A to Z"],["za","Item name - Z to A"],["qty_asc","Quantity - Low to High"],["qty_desc","Quantity - High to Low"]].map(([f,i])=>`
            <label style="display:flex;align-items:center;gap:12px;font-size:15px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfSort" value="${f}" ${v===f?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${i}</span>
            </label>`).join("")}
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:10px">Filter Items by</div>
        <div style="display:flex;align-items:center;gap:18px;margin-bottom:18px">
          ${[["all","All"],["in","In Stock"],["out","Out of Stock"]].map(([f,i])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfStock" value="${f}" ${g===f?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${i}</span>
            </label>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" id="isfApplyBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>`,onOpen:()=>{document.querySelectorAll('input[name="isfSort"]').forEach(f=>{f.onchange=()=>{f.checked&&(v=f.value)}}),document.querySelectorAll('input[name="isfStock"]').forEach(f=>{f.onchange=()=>{f.checked&&(g=f.value)}}),document.getElementById("isfClearBtn").onclick=()=>{s="az",d="all",F(),b(u)},document.getElementById("isfApplyBtn").onclick=()=>{s=v,d=g,F(),b(u)}}})}function p(u,v){const g=Math.max(0,Number(u.current_stock||0)),f=v.stock_calc==="sale"?Number(u.sale_price||0):Number(u.purchase_price||0),i=v.stock_tax==="inclusive"?1+Number(u.gst_rate||0)/100:1;return g*f*i}function l(u,v){const g=Number(u.current_stock||0),f=p(u,v);return`
      <div style="padding:14px 4px;border-bottom:1px solid #e2e8f0">
        <div class="flex-between" style="margin-bottom:10px">
          <div style="font-size:16px;font-weight:500;color:#1e293b">${r(u.name)}</div>
          <button type="button" class="invt-more-btn" data-id="${u.id}" style="background:#f1f5f9;border-radius:8px;padding:4px 10px;font-size:16px;color:#334155">•••</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px">
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Qty</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${g.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Value</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${f===0?"0":f.toFixed(1)}</div>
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
      </div>`}function b(u){const v=Hn();let g=u.filter(i=>{const y=Number(i.current_stock||0);return!(d==="in"&&y<=0||d==="out"&&y>0||a&&!String((i.name||"")+(i.sku||"")+(i.hsn_sac||"")+(i.category||"")).toLowerCase().includes(a.toLowerCase()))});g=[...g].sort((i,y)=>s==="za"?String(y.name||"").localeCompare(String(i.name||"")):s==="qty_asc"?Number(i.current_stock||0)-Number(y.current_stock||0):s==="qty_desc"?Number(y.current_stock||0)-Number(i.current_stock||0):String(i.name||"").localeCompare(String(y.name||"")));let f="";if(!g.length)f='<div class="section-card muted" style="text-align:center;margin-top:16px">No products found. Tap <strong>+</strong> to add an item.</div>';else if(o==="category"){const i={};g.forEach(y=>{const h=(y.category||"").trim()||"Uncategorized";i[h]||(i[h]=[]),i[h].push(y)}),f=Object.entries(i).map(([y,h])=>`
        <div style="margin-top:12px">
          <div style="background:#f1f5f9;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;display:flex;justify-content:space-between">
            <span>${r(y)}</span><span>${h.length}</span>
          </div>
          ${h.map(S=>l(S,v)).join("")}
        </div>`).join("")}else f=g.map(i=>l(i,v)).join("");n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding-bottom:96px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px">
            <span>🔍</span>
            <input id="invtSearch" value="${r(a)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invtFilterBtn" title="Sort & Filters" style="font-size:20px;color:#334155">⏷</button>
        </div>

        <div style="display:flex;justify-content:center;margin:12px 0 6px">
          <div style="display:inline-grid;grid-template-columns:1fr 1fr;border:1px solid #334155;border-radius:4px;overflow:hidden">
            <button type="button" class="invt-seg-btn" data-vtab="all" style="padding:7px 20px;font-size:13px;font-weight:500;background:${o==="all"?"#262626":"#fff"};color:${o==="all"?"#fff":"#334155"}">All Items</button>
            <button type="button" class="invt-seg-btn" data-vtab="category" style="padding:7px 20px;font-size:13px;font-weight:500;background:${o==="category"?"#262626":"#fff"};color:${o==="category"?"#fff":"#334155"}">Category Wise</button>
          </div>
        </div>

        ${f}
      </div>
      <button type="button" id="invtFabBtn" style="position:fixed;right:20px;bottom:76px;width:54px;height:54px;border-radius:50%;background:#f5d04c;color:#111827;font-size:28px;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;z-index:20" aria-label="Add Product">+</button>`,document.getElementById("invtBackBtn").onclick=()=>e.back(),document.getElementById("invtGearBtn").onclick=()=>Oi(()=>b(u)),document.getElementById("invtFilterBtn").onclick=()=>m(u),document.getElementById("invtSearch").oninput=i=>{a=i.target.value,b(u)},n.querySelectorAll(".invt-seg-btn").forEach(i=>{i.onclick=()=>{o=i.dataset.vtab,b(u)}}),document.getElementById("invtFabBtn").onclick=()=>kn(e,null,c),n.querySelectorAll(".invt-more-btn").forEach(i=>{i.onclick=()=>{const y=u.find(h=>String(h.id)===i.dataset.id);y&&R({title:y.name,html:`
            <div style="display:flex;flex-direction:column;gap:8px">
              <button type="button" class="btn btn-outline" id="pmEditBtn">Edit Product</button>
              <button type="button" class="btn btn-outline" id="pmAdjBtn">Adjust Stock</button>
              <button type="button" class="btn btn-danger" id="pmDelBtn">Delete Product</button>
            </div>`,onOpen:()=>{document.getElementById("pmEditBtn").onclick=()=>{F(),kn(e,y,c)},document.getElementById("pmAdjBtn").onclick=()=>{F(),R({title:`Adjust Stock — ${y.name}`,html:`<form id="adjForm">
                  <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
                  <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
                  <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
                </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async h=>{h.preventDefault();const S=Object.fromEntries(new FormData(h.target).entries());await A("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(y.id),quantity_change:Number(S.qty),notes:S.reason})}),F(),C("Stock updated"),await e.reloadBoot(),c()}}})},document.getElementById("pmDelBtn").onclick=async()=>{await Oe({title:"Delete Product",message:`Delete ${y.name}?`,confirmLabel:"Delete",danger:!0})&&(await A(`/api/products/${y.id}`,{method:"DELETE"}),F(),C("Product deleted"),await e.reloadBoot(),c())}}})}})}c()}function pt(n){let e=[];try{e=JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{e=[]}if(!Array.isArray(e)||!e.length){e=[{id:"cash_default",name:"Cash",type:"CASH",group:"cash_bank",balance:0}];try{JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]").forEach((o,s)=>{e.push({id:`bank_${s}_${o.account_no||s}`,name:o.bank_name||"Bank Account",type:o.account_no?`A/C ••••${String(o.account_no).slice(-4)}`:"BANK",group:"cash_bank",balance:0})})}catch{}n!=null&&n.bank_details&&e.length===1&&e.push({id:"bank_biz",name:String(n.bank_details).split(`
`)[0].slice(0,28)||"Bank Account",type:"BANK",group:"cash_bank",balance:0}),localStorage.setItem("nb_ledger_accounts",JSON.stringify(e))}return e}function $n(n){localStorage.setItem("nb_ledger_accounts",JSON.stringify(n))}async function Mi(n,e){let a="parties",o="debtors",s="cash_bank",d="",c=[],m=[],p=Number(localStorage.getItem("nb_ledger_vseq")||"1");async function l(){const[h,S]=await Promise.all([A("/api/invoices").catch(()=>[]),A("/api/purchases").catch(()=>[])]);c=Array.isArray(h)?h:[],m=Array.isArray(S)?S:[]}function b(){var $,D;const h=((($=e.boot)==null?void 0:$.customers)||[]).map(T=>{const E=c.filter(x=>String(x.customer_id)===String(T.id)&&x.status!=="Cancelled").reduce((x,w)=>x+Math.max(0,Number(w.grand_total||0)-Number(w.paid_amount||0)),0);return{id:T.id,partyType:"customer",name:T.name,roleLabel:"Receivable",balance:E}}),S=(((D=e.boot)==null?void 0:D.suppliers)||[]).map(T=>{const E=m.filter(x=>String(x.supplier_id)===String(T.id)&&x.status!=="Cancelled").reduce((x,w)=>x+Math.max(0,Number(w.grand_total||0)-Number(w.paid_amount||0)),0);return{id:T.id,partyType:"supplier",name:T.name,roleLabel:"Payable",balance:E}});return(o==="debtors"?h:o==="creditors"?S:[...h,...S]).filter(T=>!d||String(T.name||"").toLowerCase().includes(d.toLowerCase()))}function u(h){const S=document.createElement("div");S.className="ref-overlay-page",S.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="pldBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">${r(h.name)}</h2>
        </div>
        <button type="button" id="pldPrintBtn" class="btn btn-sm btn-dark">Print</button>
      </div>
      <div id="pldBody" class="ref-overlay-body" style="padding:68px 14px 24px">${ie(2)}</div>`,document.body.appendChild(S),S.querySelector("#pldBackBtn").onclick=()=>S.remove(),A(`/api/ledger?party_type=${h.partyType}&party_id=${h.id}`).catch(()=>({entries:[]})).then(_=>{const $=_.entries||_.rows||(Array.isArray(_)?_:[]),D=$.reduce((w,k)=>w+Number(k.debit_amount??k.debit??0),0),T=$.reduce((w,k)=>w+Number(k.credit_amount??k.credit??0),0),E=_.closing_balance??h.balance??0,x=S.querySelector("#pldBody");x.innerHTML=`
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px;margin-bottom:12px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>${h.roleLabel}</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong>${q(D)}</strong>
            <strong>${q(T)}</strong>
            <strong style="color:#f5c518">${q(E)}</strong>
          </div>
        </section>
        ${$.length?$.map(w=>{const k=Number(w.debit_amount??w.debit??0),z=Number(w.credit_amount??w.credit??0);return`
            <div class="doc-card" style="margin-bottom:8px">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(w.transaction_type||w.particulars||"Entry")}</div><div class="text-xs muted">${Q(w.entry_date||w.date)} ${w.voucher_no?`· ${r(w.voucher_no)}`:""}</div></div>
                <div style="text-align:right">
                  ${k?`<div class="text-xs" style="color:#16a34a">Dr ${q(k)}</div>`:""}
                  ${z?`<div class="text-xs" style="color:#dc2626">Cr ${q(z)}</div>`:""}
                  ${w.balance!==void 0?`<div class="fw-700 text-xs">Bal ${q(w.balance)}</div>`:""}
                </div>
              </div>
            </div>`}).join(""):`<div class="section-card muted" style="text-align:center">No ledger entries yet for ${r(h.name)}.</div>`}`,S.querySelector("#pldPrintBtn").onclick=()=>{var k;const w={number:`LEDGER-${h.id}`,invoice_date:Z(),customer_name:h.name,taxable_total:E,grand_total:E,items:$.length?$.map(z=>({product_name:`${Q(z.entry_date||z.date)} · ${z.transaction_type||z.particulars||"Entry"}`,quantity:1,unit:"-",rate:Number(z.debit_amount??z.debit??0)||Number(z.credit_amount??z.credit??0),total:Number(z.balance??0)})):[{product_name:`${h.roleLabel} Balance`,quantity:1,unit:"-",rate:E,total:E}]};ge(re(w,(k=e.boot)==null?void 0:k.business,"Party Ledger Statement"),`Ledger-${h.name}`)}})}function v(h){var x;const S=pt((x=e.boot)==null?void 0:x.business),_=h==="add"?"Add Money":h==="withdraw"?"Withdraw Money":"Contra Entry (Bank/Cash Transfer)",$=h==="add"?"Add Money":h==="withdraw"?"Withdraw Money":"Transfer",D=h==="add"?"₹↙":h==="withdraw"?"₹↗":"⇄",T=String(p),E=document.createElement("div");E.className="ref-overlay-page",E.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" id="atCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:18px;font-weight:500">${_}</h2>
        </div>
      </div>
      <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#f1f3f6">
        <div style="background:#fff;border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;margin-bottom:12px">
          <div><div style="font-size:12px;color:#64748b">Voucher Number</div><div style="font-size:15px;font-weight:600;margin-top:4px">${T}</div></div>
          <div style="text-align:right"><div style="font-size:12px;color:#64748b">Date</div><div style="font-size:15px;font-weight:600;margin-top:4px">📅 ${Q(Z())}</div></div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:14px;margin-bottom:12px">
          <div class="ref-outline-field">
            <label>${h==="add"?"Add Money In":h==="withdraw"?"Withdraw Money From":"Transfer Money from"}</label>
            <select id="atAccFrom"><option value="">Select Account</option>${S.map(w=>`<option value="${w.id}">${r(w.name)} (${q(w.balance)})</option>`).join("")}</select>
          </div>
          ${h==="contra"?`
            <div class="ref-outline-field">
              <label>Transfer Money to</label>
              <select id="atAccTo"><option value="">Select Account</option>${S.map(w=>`<option value="${w.id}">${r(w.name)} (${q(w.balance)})</option>`).join("")}</select>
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
          <span>${D}</span><span>${$}</span>
        </button>
      </div>`,document.body.appendChild(E),E.querySelector("#atCloseBtn").onclick=()=>E.remove(),E.querySelector("#atSaveBtn").onclick=()=>{var N;const w=E.querySelector("#atAccFrom").value,k=h==="contra"?E.querySelector("#atAccTo").value:"",z=Number(E.querySelector("#atAmt").value||0);if(!w)return C("Select an account");if(h==="contra"&&(!k||k===w))return C("Select a different destination account");if(!(z>0))return C("Enter valid amount");const P=pt((N=e.boot)==null?void 0:N.business),L=P.find(O=>O.id===w);if(L){if(h==="add")L.balance=Number(L.balance||0)+z;else if(h==="withdraw")L.balance=Number(L.balance||0)-z;else{const O=P.find(G=>G.id===k);if(!O)return;L.balance=Number(L.balance||0)-z,O.balance=Number(O.balance||0)+z}$n(P),p+=1,localStorage.setItem("nb_ledger_vseq",String(p)),E.remove(),C(`${$} recorded`),y()}}}function g(){R({title:"",html:`
        <div style="text-align:center;font-size:15px;color:#475569;margin-bottom:14px">Select the Account Type you want to add</div>
        <button type="button" id="addBankAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;margin-bottom:10px">
          <span>🏛</span><span>Add Bank Account</span>
        </button>
        <button type="button" id="addCashAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500">
          <span>💵</span><span>Add Cash Account</span>
        </button>`,onOpen:()=>{const h=S=>{R({title:S==="bank"?"Add Bank Account":"Add Cash Account",html:`<form id="newAccForm">
              <div class="field"><label>${S==="bank"?"Bank Name":"Cash Account Name"}</label><input class="input" name="name" required placeholder="${S==="bank"?"e.g. HDFC Bank":"e.g. Petty Cash"}"></div>
              ${S==="bank"?'<div class="field"><label>Account Number</label><input class="input" name="acc_no" placeholder="Optional"></div>':""}
              <div class="field"><label>Opening Balance (₹)</label><input class="input" name="balance" type="number" step="0.01" value="0"></div>
              <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
            </form>`,onOpen:()=>{document.getElementById("newAccForm").onsubmit=_=>{var T;_.preventDefault();const $=Object.fromEntries(new FormData(_.target).entries()),D=pt((T=e.boot)==null?void 0:T.business);D.push({id:`${S}_${Date.now()}`,name:$.name.trim(),type:S==="bank"?$.acc_no?`A/C ••••${$.acc_no.slice(-4)}`:"BANK":"CASH",group:s,balance:Number($.balance||0)}),$n(D),F(),C("Account added"),y()}}})};document.getElementById("addBankAccOptBtn").onclick=()=>{F(),h("bank")},document.getElementById("addCashAccOptBtn").onclick=()=>{F(),h("cash")}}})}function f(h,S,_=""){var T;const $=b().filter(E=>S||E.balance!==0);if(h==="csv"){const E=["Party Name,Type,Balance",...$.map(k=>`"${String(k.name).replace(/"/g,'""')}",${k.roleLabel},${k.balance.toFixed(2)}`)].join(`
`),x=new Blob([E],{type:"text/csv;charset=utf-8;"}),w=document.createElement("a");w.href=URL.createObjectURL(x),w.download=`nestbooks_ledger_${Z()}.csv`,w.click(),C(_?`CSV ready for ${_}`:"Ledger CSV downloaded");return}const D={number:`LEDGER-${Z()}`,invoice_date:Z(),customer_name:_?`Ledger Report (${_})`:"Party Ledger Summary",taxable_total:$.reduce((E,x)=>E+x.balance,0),grand_total:$.reduce((E,x)=>E+x.balance,0),items:$.length?$.map(E=>({product_name:`${E.name} (${E.roleLabel})`,quantity:1,unit:"-",rate:E.balance,total:E.balance})):[{product_name:"No parties",quantity:1,unit:"-",rate:0,total:0}]};ge(re(D,(T=e.boot)==null?void 0:T.business,"Ledger Summary"),`Ledger_${Z()}`)}function i(h){let S="pdf";R({title:"",html:`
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
        <button type="button" class="btn btn-primary" id="ldGoBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">${h==="send"?"Send":"Download"}</button>`,onOpen:()=>{document.getElementById("ldShCloseBtn").onclick=()=>F(),document.querySelectorAll(".ld-fmt-card").forEach(_=>{_.onclick=()=>{S=_.dataset.fmt,document.querySelectorAll(".ld-fmt-card").forEach($=>{const D=$.dataset.fmt===S;$.style.border=D?"1.5px solid #31398c":"1px solid #e2e8f0";const T=$.querySelector(".ld-fmt-dot");T.style.borderColor=D?"#31398c":"#94a3b8",T.innerHTML=D?'<span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span>':""})}}),document.getElementById("ldGoBtn").onclick=()=>{var D,T;const _=((T=(D=document.getElementById("ldRecEmail"))==null?void 0:D.value)==null?void 0:T.trim())||"",$=document.getElementById("ldZeroChk")?document.getElementById("ldZeroChk").checked:!0;F(),f(S,$,_)}}})}function y(){var x;const h=b(),S=pt((x=e.boot)==null?void 0:x.business).filter(w=>w.group===s&&(!d||String(w.name).toLowerCase().includes(d.toLowerCase())));n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div>
        <button type="button" id="ledMenuBtn" style="font-size:22px;color:#111827;padding:4px 8px" aria-label="Ledger options">⋮</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding:12px 0 96px">
        <div style="padding:0 16px 12px">
          <div class="ref-search-box" style="width:100%">
            <span>🔍</span>
            <input id="ledSearchInp" value="${r(d)}" placeholder="Search">
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 16px 12px">
          <button type="button" class="led-main-tab" data-mtab="parties" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${a==="parties"?"#31398c":"#e2e8f0"};color:${a==="parties"?"#fff":"#111827"}">Parties</button>
          <button type="button" class="led-main-tab" data-mtab="account" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${a==="account"?"#31398c":"#e2e8f0"};color:${a==="account"?"#fff":"#111827"}">Account</button>
        </div>

        ${a==="parties"?`
          <div style="display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["debtors","Debtors"],["creditors","Creditors"],["both","Both"]].map(([w,k])=>`
              <button type="button" class="led-psub-btn" data-psub="${w}" style="padding:12px 6px;font-size:14.5px;font-weight:${o===w?"700":"500"};color:${o===w?"#111827":"#64748b"};border-bottom:${o===w?"3px solid #eab308":"3px solid transparent"}">${k}</button>
            `).join("")}
          </div>
          ${h.length?h.map(w=>`
            <button type="button" class="led-party-row" data-id="${w.id}" data-ptype="${w.partyType}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff;text-align:left">
              <div style="font-size:15px;font-weight:500;color:#111827">${r(w.name)}</div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">${w.roleLabel}</div>
                <div style="font-size:14.5px;font-weight:600;color:${w.roleLabel==="Receivable"?"#22c55e":"#dc2626"};margin-top:2px">${q(w.balance)}</div>
              </div>
            </button>
          `).join(""):`
            <div style="padding:120px 16px;text-align:center;color:#475569;font-size:15px">
              ${o==="creditors"?"No Creditors created":o==="debtors"?"No Debtors created":"No Parties created"}
            </div>
          `}
        `:`
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["cash_bank","Cash And Bank"],["other","Other Accounts"]].map(([w,k])=>`
              <button type="button" class="led-asub-btn" data-asub="${w}" style="padding:12px 6px;font-size:14.5px;font-weight:${s===w?"700":"500"};color:${s===w?"#111827":"#64748b"};border-bottom:${s===w?"3px solid #eab308":"3px solid transparent"}">${k}</button>
            `).join("")}
          </div>
          ${S.length?S.map(w=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff">
              <div>
                <div style="font-size:15.5px;font-weight:500;color:#111827">${r(w.name)}</div>
                <div style="font-size:12px;color:#22c55e;font-weight:600;margin-top:3px">${r(w.type)}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">Balance</div>
                <div style="font-size:15px;font-weight:600;color:#111827;margin-top:2px">${q(w.balance)}</div>
              </div>
            </div>
          `).join(""):'<div style="padding:90px 16px;text-align:center;color:#475569;font-size:15px">No accounts in this tab yet.</div>'}
        `}
      </div>

      ${a==="parties"?`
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
          </div>`,onOpen:()=>{document.getElementById("ledOptSendBtn").onclick=()=>{F(),i("send")},document.getElementById("ledOptDownBtn").onclick=()=>{F(),i("download")}}})},document.getElementById("ledSearchInp").oninput=w=>{d=w.target.value,y()},n.querySelectorAll(".led-main-tab").forEach(w=>{w.onclick=()=>{a=w.dataset.mtab,y()}}),n.querySelectorAll(".led-psub-btn").forEach(w=>{w.onclick=()=>{o=w.dataset.psub,y()}}),n.querySelectorAll(".led-asub-btn").forEach(w=>{w.onclick=()=>{s=w.dataset.asub,y()}}),n.querySelectorAll(".led-party-row").forEach(w=>{w.onclick=()=>{const k=h.find(z=>String(z.id)===w.dataset.id&&z.partyType===w.dataset.ptype);k&&u(k)}});const _=document.getElementById("ledAddPartyFab");_&&(_.onclick=()=>_t(e,()=>y(),{mode:o==="creditors"?"seller":"buyer"}));const $=document.getElementById("ledAddMoneyBtn");$&&($.onclick=()=>v("add"));const D=document.getElementById("ledWithMoneyBtn");D&&(D.onclick=()=>v("withdraw"));const T=document.getElementById("ledContraBtn");T&&(T.onclick=()=>v("contra"));const E=document.getElementById("ledAddAccBtn");E&&(E.onclick=g)}n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>e.back(),await l(),y()}async function Ui(n,e){let a="customers",o="";async function s(){var m,p,l,b,u,v;const d=a==="customers"?((m=e.boot)==null?void 0:m.customers)||[]:a==="suppliers"?((p=e.boot)==null?void 0:p.suppliers)||[]:((l=e.boot)==null?void 0:l.products)||[],c=d.filter(g=>!o||String((g.name||"")+(g.phone||"")+(g.gstin||"")+(g.hsn_sac||"")).toLowerCase().includes(o.toLowerCase()));n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="customers"?"active":""}" data-mtab="customers">Customers (${(((b=e.boot)==null?void 0:b.customers)||[]).length})</button>
          <button type="button" class="filter-chip ${a==="suppliers"?"active":""}" data-mtab="suppliers">Vendors (${(((u=e.boot)==null?void 0:u.suppliers)||[]).length})</button>
          <button type="button" class="filter-chip ${a==="products"?"active":""}" data-mtab="products">Products (${(((v=e.boot)==null?void 0:v.products)||[]).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${r(o)}" placeholder="Search ${a}...">
        ${c.length?c.map(g=>`
          <div class="doc-card mas-row-card" data-id="${g.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(g.name)}</div><div class="text-xs muted">${r(g.gstin||g.hsn_sac||g.state||"-")}</div></div>
              ${a==="products"?`<div style="text-align:right"><strong>${q(g.sale_price)}</strong><div class="text-xs muted">Stock ${Number(g.current_stock??0)}</div></div>`:`<span class="text-xs muted">${r(g.phone||"")}</span>`}
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${a} match search.</div>`}
      </div>`,document.getElementById("masBackBtn").onclick=()=>e.back(),document.getElementById("masSearchInp").oninput=g=>{o=g.target.value,s()},n.querySelectorAll("[data-mtab]").forEach(g=>{g.onclick=()=>{a=g.dataset.mtab,o="",s()}}),n.querySelectorAll(".mas-row-card").forEach(g=>{g.onclick=()=>{const f=d.find(i=>String(i.id)===g.dataset.id);f&&Bn(a,f,e,s)}}),document.getElementById("masAddBtn").onclick=()=>{if(a==="customers")return _t(e,s);if(a==="products")return Ot(e,s);Bn("suppliers",null,e,s)}}s()}function Bn(n,e,a,o){if(n==="products"){R({title:e?`Edit ${e.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${r((e==null?void 0:e.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((e==null?void 0:e.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((e==null?void 0:e.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${at.map(c=>`<option value="${c}" ${Number((e==null?void 0:e.gst_rate)??18)===c?"selected":""}>${c}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${kt.map(c=>`<option ${(e==null?void 0:e.primary_unit)===c?"selected":""}>${c}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r((e==null?void 0:e.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const c=document.getElementById("masCanBtn");c&&(c.onclick=F);const m=document.getElementById("masDelBtn");m&&(m.onclick=async()=>{await A(`/api/products/${e.id}`,{method:"DELETE"}),await a.reloadBoot(),F(),C("Product deleted"),o()}),document.getElementById("masProdForm").onsubmit=async p=>{p.preventDefault();const l=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));e?await A(`/api/products/${e.id}`,{method:"PUT",body:l}):await A("/api/products",{method:"POST",body:l}),await a.reloadBoot(),F(),C("Product saved"),o()}}});return}const s=n==="customers"?"/api/customers":"/api/suppliers",d=n==="customers"?"Customer":"Vendor";R({title:e?`Edit ${d}`:`Add New ${d}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${r((e==null?void 0:e.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${r((e==null?void 0:e.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((e==null?void 0:e.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${r((e==null?void 0:e.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${Se.map(c=>{var m,p;return`<option ${c===((e==null?void 0:e.state)||((p=(m=a.boot)==null?void 0:m.business)==null?void 0:p.state)||"Maharashtra")?"selected":""}>${r(c)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${r((e==null?void 0:e.billing_address)||"")}"></div>
      <div class="row-2">
        ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const c=document.getElementById("masCanBtn");c&&(c.onclick=F);const m=document.getElementById("masDelBtn");m&&(m.onclick=async()=>{await A(`${s}/${e.id}`,{method:"DELETE"}),await a.reloadBoot(),F(),C(`${d} deleted`),o()}),document.getElementById("masPartyForm").onsubmit=async p=>{p.preventDefault();const l=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));e?await A(`${s}/${e.id}`,{method:"PUT",body:l}):await A(s,{method:"POST",body:l}),await a.reloadBoot(),F(),C(`${d} saved`),o()}}})}const Sn=[{id:"party_sales",title:"Party Wise",sub:"(Sales)",header:"Party Report",colLabel:"Party Name",icon:"🧑‍💼",bg:"#645f59"},{id:"prod_sales",title:"Product Wise",sub:"(Sales)",header:"Product Sales Report",colLabel:"Product Name",icon:"📋",bg:"#78716c"},{id:"party_purch",title:"Party Wise",sub:"(Purchase)",header:"Party Purchase Report",colLabel:"Party Name",icon:"🏪",bg:"#64748b"},{id:"prod_purch",title:"Product Wise",sub:"(Purchase)",header:"Product Purchase Report",colLabel:"Product Name",icon:"📦",bg:"#a16207"},{id:"gst_sales",title:"GST Sales Report",sub:"",header:"GST Sales Report",colLabel:"Invoice / Party",icon:"📈",bg:"#78716c"},{id:"gst_purch",title:"Gst Purchase Report",sub:"",header:"GST Purchase Report",colLabel:"Purchase / Party",icon:"📊",bg:"#64748b"},{id:"gstr1",title:"GSTR-1",sub:"",header:"GSTR-1 Report",colLabel:"Section",icon:"🟢",bg:"#15803d"},{id:"gstr2",title:"GSTR-2",sub:"",header:"GSTR-2 Report",colLabel:"Section",icon:"🔵",bg:"#1e3a8a"},{id:"gstr3b",title:"GSTR-3B",sub:"(Coming Soon)",header:"GSTR-3B Summary",colLabel:"Particulars",icon:"📋",bg:"#a16207",soon:!0},{id:"gstr_filing",title:"GSTR Filing Report",sub:"",header:"GSTR Filing Report",colLabel:"Particulars",icon:"📑",bg:"#a16207",badge:"BETA"},{id:"dc_report",title:"Delivery Challan Report",sub:"",header:"Delivery Challan Report",colLabel:"Party / Challan",icon:"🚚",bg:"#475569"},{id:"hsn_sales",title:"HSN Wise Sales Report",sub:"",header:"HSN Wise Sales Report",colLabel:"HSN / SAC",icon:"🏷",bg:"#1d4ed8"},{id:"bulk_export",title:"Bulk Export",sub:"",header:"Bulk Export",colLabel:"Document",icon:"📤",bg:"#5b21b6"},{id:"inv_details",title:"Invoice Details Report",sub:"",header:"Invoice Details Report",colLabel:"Invoice",icon:"🧾",bg:"#0d9488"},{id:"party_inv_det",title:"Partywise Invoice Details",sub:"",header:"Partywise Invoice Details",colLabel:"Party / Invoice",icon:"👤",bg:"#78716c"},{id:"purch_details",title:"Purchase Details Report",sub:"",header:"Purchase Details Report",colLabel:"Purchase",icon:"📥",bg:"#fef2f2"},{id:"dc_details",title:"Delivery Challan Details Report",sub:"",header:"Delivery Challan Details",colLabel:"Challan",icon:"📦",bg:"#f3f4f6"},{id:"cur_stock",title:"Current Stock Report",sub:"",header:"Current Stock Report",colLabel:"Item Name",icon:"📋",bg:"#fef9c3"},{id:"tds_pay",title:"TDS Summary Payable",sub:"",header:"TDS Summary Payable",colLabel:"Party / Bill",icon:"💹",bg:"#e0f2fe"},{id:"tds_rec",title:"TDS Summary Receivable",sub:"",header:"TDS Summary Receivable",colLabel:"Party / Invoice",icon:"💹",bg:"#e0f2fe"},{id:"gst_tds",title:"GST TDS Report",sub:"",header:"GST TDS Report",colLabel:"Party / Doc",icon:"🧾",bg:"#e0f2fe",full:!0}];async function Hi(n,e){let a=null,o="grid",s="";const d=new Date;let m=new Date(d.getFullYear(),d.getMonth()-1,d.getDate()).toISOString().slice(0,10),p=Z(),l=[],b=[],u=[],v=[],g=null;async function f(){const[D,T,E,x,w]=await Promise.all([A("/api/invoices").catch(()=>[]),A("/api/purchases").catch(()=>[]),A("/api/module-records?module=delivery-challans").catch(()=>[]),A("/api/products").catch(()=>{var k;return((k=e.boot)==null?void 0:k.products)||[]}),A("/api/reports/gst").catch(()=>null)]);l=Array.isArray(D)?D:[],b=Array.isArray(T)?T:[],u=Array.isArray(E)?E:[],v=Array.isArray(x)?x:[],g=w}function i(D){if(!D)return!0;const T=String(D).slice(0,10);return!(m&&T<m||p&&T>p)}function y(D){const T=l.filter(k=>k.status!=="Cancelled"&&i(k.invoice_date)),E=b.filter(k=>k.status!=="Cancelled"&&i(k.purchase_date)),x=u.filter(k=>i(k.record_date));let w=[];if(D.id==="party_sales"||D.id==="party_inv_det"){const k={};T.forEach(z=>{const P=z.customer_name||"Cash Sale";k[P]=(k[P]||0)+Number(z.grand_total||0)}),w=Object.entries(k).map(([z,P])=>({label:z,amount:P}))}else if(D.id==="party_purch"){const k={};E.forEach(z=>{const P=z.supplier_name||"Supplier";k[P]=(k[P]||0)+Number(z.grand_total||0)}),w=Object.entries(k).map(([z,P])=>({label:z,amount:P}))}else if(D.id==="prod_sales"||D.id==="hsn_sales"){const k={};T.forEach(z=>{const P=z.number||z.customer_name||"Sale";k[P]=(k[P]||0)+Number(z.grand_total||0)}),w=Object.entries(k).map(([z,P])=>({label:z,amount:P}))}else if(D.id==="prod_purch"||D.id==="purch_details"||D.id==="gst_purch")w=E.map(k=>({label:`${k.supplier_name||"Supplier"} (${k.number||""})`,amount:Number(k.grand_total||0)}));else if(D.id==="dc_report"||D.id==="dc_details")w=x.map(k=>({label:`${k.party_name||"Party"} (#${k.doc_number||k.id})`,amount:Number(k.amount||0)}));else if(D.id==="cur_stock")w=v.map(k=>({label:`${k.name} (${Number(k.current_stock||0)} ${k.primary_unit||"PCS"})`,amount:Math.max(0,Number(k.current_stock||0))*Number(k.purchase_price||k.sale_price||0)}));else if(D.id==="gstr1"||D.id==="gstr2"||D.id==="gstr3b"||D.id==="gstr_filing"){const k=(g==null?void 0:g.outward)||{},z=(g==null?void 0:g.inward)||{},P=Number(k.cgst||0)+Number(k.sgst||0)+Number(k.igst||0),L=Number(z.cgst||0)+Number(z.sgst||0)+Number(z.igst||0);w=[{label:"Outward CGST (Sales)",amount:Number(k.cgst||0)},{label:"Outward SGST (Sales)",amount:Number(k.sgst||0)},{label:"Outward IGST (Sales)",amount:Number(k.igst||0)},{label:"Inward CGST (Purchases)",amount:Number(z.cgst||0)},{label:"Inward SGST (Purchases)",amount:Number(z.sgst||0)},{label:"Inward IGST (Purchases)",amount:Number(z.igst||0)},{label:"Net GST Payable",amount:Number((P-L).toFixed(2))}]}else D.id==="tds_pay"||D.id==="tds_rec"||D.id==="gst_tds"?w=(D.id==="tds_pay"?E:T).map(z=>({label:z.customer_name||z.supplier_name||z.number||"Doc",amount:Number((Number(z.taxable_total||z.grand_total||0)*.02).toFixed(2))})):w=T.map(k=>({label:`${k.customer_name||"Party"} (${k.number||""})`,amount:Number(k.grand_total||0)}));return w.filter(k=>!s||String(k.label).toLowerCase().includes(s.toLowerCase()))}function h(){try{return JSON.parse(localStorage.getItem("nb_prev_reports")||"[]")}catch{return[]}}function S(D){const T=h();T.unshift(D),localStorage.setItem("nb_prev_reports",JSON.stringify(T.slice(0,30)))}function _(D,T,E,x){var L,N,O,G,I;const w=y(D),k=w.reduce((B,j)=>B+Number(j.amount||0),0);if(S({id:Date.now(),title:D.header,datePreset:T,fmt:E,count:w.length,total:k,createdAt:Z()}),E==="excel"){const B=[`"${D.colLabel}","Amount"`,...w.map(J=>`"${String(J.label).replace(/"/g,'""')}",${Number(J.amount||0).toFixed(1)}`)].join(`
`),j=new Blob([B],{type:"text/csv;charset=utf-8;"}),W=document.createElement("a");W.href=URL.createObjectURL(j),W.download=`${D.id}_${Z()}.csv`,W.click(),C("Excel / CSV Report downloaded");return}const z={number:`${D.id.toUpperCase()}-${Z()}`,invoice_date:Z(),customer_name:`${D.header} (${T})`,taxable_total:k,grand_total:k,items:w.length?w.map(B=>({product_name:B.label,quantity:1,unit:"-",rate:B.amount,total:B.amount})):[{product_name:"No entries",quantity:1,unit:"-",rate:0,total:0}]},P=re(z,(L=e.boot)==null?void 0:L.business,D.header);x?be({html:P,filename:Ee("report",D.id,((O=(N=e.boot)==null?void 0:N.business)==null?void 0:O.name)||"NestBooks"),title:D.header,text:Ne(D.header,((I=(G=e.boot)==null?void 0:G.business)==null?void 0:I.name)||"Nest Books"),preferWhatsApp:!0}):ge(P,D.header)}function $(){const D=h();if(o==="previous"){n.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Previous Reports</h1></div>
        </div>
        <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px)">
          ${D.length?D.map(T=>`
            <div class="ref-inv-card" style="margin-bottom:10px">
              <div class="flex-between">
                <div>
                  <div class="fw-700" style="font-size:15px">${r(T.title)}</div>
                  <div class="text-xs muted" style="margin-top:3px">${r(T.datePreset)} · ${r(String(T.fmt).toUpperCase())} · ${Q(T.createdAt)}</div>
                </div>
                <div style="text-align:right">
                  <div class="fw-700">${q(T.total)}</div>
                  <div class="text-xs muted">${T.count} rows</div>
                </div>
              </div>
            </div>`).join(""):'<div style="padding:120px 16px;text-align:center;color:#64748b;font-size:16px">No reports</div>'}
        </div>`,document.getElementById("repBackBtn").onclick=()=>{o="grid",$()};return}if(o==="generate"&&a){let T="pdf",E="Previous Financial Year",x=!1;n.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${r(a.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:16px">
          <h2 style="margin:0 0 14px;font-size:20px;font-weight:700;color:#111827">Generate Report</h2>
          <div class="ref-outline-field" style="background:#fff;margin-bottom:16px">
            <label>Date Range</label>
            <select id="repDatePreset">
              ${["This Month","Last 30 Days","Current Financial Year","Previous Financial Year","All Time"].map(w=>`<option ${w===E?"selected":""}>${w}</option>`).join("")}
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
            ${D.length?D.slice(0,5).map(w=>`
              <div style="background:#fff;border-radius:10px;padding:12px;margin-bottom:8px;border:1px solid #e2e8f0;display:flex;justify-content:space-between">
                <div><div class="fw-700 text-sm">${r(w.title)}</div><div class="text-xs muted">${r(w.datePreset)} · ${r(String(w.fmt).toUpperCase())}</div></div>
                <div class="fw-700 text-sm">${q(w.total)}</div>
              </div>`).join(""):'<div style="padding:70px 16px;text-align:center;color:#64748b;font-size:15px">No reports</div>'}
          </div>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{o="detail",$()},document.getElementById("repDatePreset").onchange=w=>{E=w.target.value},document.getElementById("repWaChk").onchange=w=>{x=w.target.checked},n.querySelectorAll(".rep-fmt-btn").forEach(w=>{w.onclick=()=>{T=w.dataset.fmt,n.querySelectorAll(".rep-fmt-btn").forEach(k=>{const z=k.dataset.fmt===T;k.style.background=z?"#fde68a":"#fff",k.style.border=z?"1.5px solid #eab308":"1px solid #e2e8f0";const P=k.querySelector(".rep-fmt-dot");P.style.borderColor=z?"#111827":"#64748b",P.innerHTML=z?'<span style="width:8px;height:8px;border-radius:50%;background:#111827"></span>':""})}}),document.getElementById("repGetReportBtn").onclick=()=>{_(a,E,T,x),$()};return}if(o==="detail"&&a){const T=y(a);n.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${r(a.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:12px 14px 88px">
          <div style="background:#8c8c8c;border-radius:10px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;color:#fff;margin-bottom:14px">
            <span style="font-size:13px;font-weight:700;white-space:nowrap">FROM :</span>
            <input type="date" id="repFromInp" value="${r(m)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
            <span style="font-size:13px;font-weight:700">TO:</span>
            <input type="date" id="repToInp" value="${r(p)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
          </div>

          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px;margin-bottom:14px;background:#fff;flex:none">
            <span>🔍</span>
            <input id="repDetSearch" value="${r(s)}" placeholder="Search">
          </div>

          <div style="display:flex;justify-content:space-between;padding:6px 12px;font-size:14px;font-weight:500;color:#111827">
            <span>${r(a.colLabel)}</span>
            <span>Amount</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px">
            ${T.length?T.map(E=>`
              <div style="background:#fff;border-radius:10px;padding:16px 14px;box-shadow:0 2px 6px rgba(0,0,0,0.05);display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div style="font-size:15px;font-weight:500;color:#111827">${r(E.label)}</div>
                <div style="font-size:15px;font-weight:500;color:#111827;white-space:nowrap">${Number(E.amount||0).toFixed(1)}</div>
              </div>
            `).join(""):'<div class="section-card muted" style="text-align:center">No records in selected date range.</div>'}
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="repGenBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:8px">Generate Report</button>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{o="grid",a=null,s="",$()},document.getElementById("repFromInp").onchange=E=>{m=E.target.value,$()},document.getElementById("repToInp").onchange=E=>{p=E.target.value,$()},document.getElementById("repDetSearch").oninput=E=>{s=E.target.value,$()},document.getElementById("repGenBtn").onclick=()=>{o="generate",$()};return}n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div>
        <button type="button" id="repPrevTopBtn" style="font-size:13.5px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>🕒</span><span>Previous Reports</span></button>
      </div>
      <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:14px 12px 28px">
        <div style="text-align:center;color:#31398c;font-size:15px;font-weight:500;margin-bottom:14px">Please select the report type</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          ${Sn.map(T=>`
            <button type="button" class="rep-grid-card" data-rid="${T.id}" style="position:relative;${T.full?"grid-column:1 / -1;max-width:52%;margin:0 auto;width:100%;":""}background:#fff;border-radius:10px;padding:16px 10px;box-shadow:0 2px 8px rgba(15,23,42,0.08);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">
              ${T.badge?`<span style="position:absolute;top:8px;right:8px;background:#ef4444;color:#fff;font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px">${T.badge}</span>`:""}
              <div style="width:52px;height:52px;border-radius:50%;background:${T.bg};display:flex;align-items:center;justify-content:center;font-size:24px">${T.icon}</div>
              <div style="font-size:15px;font-weight:500;color:#1e293b;line-height:1.25">${r(T.title)}</div>
              ${T.sub?`<div style="font-size:13px;color:#475569;margin-top:-4px">${r(T.sub)}</div>`:""}
            </button>
          `).join("")}
        </div>
      </div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),document.getElementById("repPrevTopBtn").onclick=()=>{o="previous",$()},n.querySelectorAll(".rep-grid-card").forEach(T=>{T.onclick=()=>{const E=Sn.find(x=>x.id===T.dataset.rid);if(E){if(E.soon)return C("GSTR-3B report coming soon");a=E,s="",o="detail",$()}}})}n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),await f(),$()}async function Gi(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back();const o=await A("/api/banking"),s=o.accounts||[],d=o.transactions||[];n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${s.length})</h2>
          ${s.map(c=>`
            <div class="list-row">
              <div><div class="fw-700">${r(c.account_name||c.bank_name)}</div><div class="text-xs muted">${r(c.account_type||"Bank")} ${c.ifsc?`· ${r(c.ifsc)}`:""}</div></div>
              <strong>${q(c.current_balance??c.opening_balance??0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${d.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${d.slice(0,20).map(c=>`
            <div class="list-row">
              <div><div class="fw-700">${r(c.party_name||c.description||c.txn_type)}</div><div class="text-xs muted">${Q(c.txn_date)} · ${r(c.txn_type)}</div></div>
              <strong style="color:${c.txn_type==="Deposit"?"#16a34a":"#dc2626"}">${q(c.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back(),document.getElementById("bnkAddBtn").onclick=()=>{R({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async c=>{c.preventDefault(),await A("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(c.target).entries()))}),F(),C("Account saved"),a()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!s.length)return C("Add an account first");R({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${s.map(c=>`<option value="${c.id}">${r(c.account_name||c.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${Z()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async c=>{c.preventDefault(),await A("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(c.target).entries()))}),F(),C("Transaction saved"),a()}}})}}a()}async function Wi(n,e){let a="coa";async function o(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>e.back();const[d,c,m,p]=await Promise.all([A("/api/chart-of-accounts").catch(()=>[]),A("/api/journal-entries").catch(()=>[]),A("/api/accounting-reports").catch(()=>[]),A("/api/reports/profit").catch(()=>[])]);s(Array.isArray(d)?d:d.rows||[],Array.isArray(c)?c:c.rows||[],Array.isArray(m)?m:[],Array.isArray(p)?p:[])}function s(d,c,m,p){const l=i=>d.filter(y=>String(y.account_type||y.type||"").toLowerCase()===i).reduce((y,h)=>y+Number(h.closing_balance??h.balance??0),0),b=l("asset"),u=l("liability")+l("equity"),v=l("income"),g=l("expense"),f=p.reduce((i,y)=>i+Number(y.profit||0),0)||v-g;n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${a==="journal"?"+ Journal":a==="coa"?"+ Account":"+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${a==="coa"?"active":""}" data-at="coa">Chart of Accounts (${d.length})</button>
          <button type="button" class="filter-chip ${a==="journal"?"active":""}" data-at="journal">Journal (${c.length})</button>
          <button type="button" class="filter-chip ${a==="summary"?"active":""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${a==="coa"?d.length?d.slice(0,60).map(i=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${r(i.account_name||i.name)}</div><div class="text-xs muted">${r(i.account_group||i.type||"")} · ${r(i.account_type||"")}</div></div><strong>${q(i.closing_balance??i.balance??0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>':""}
        ${a==="journal"?c.length?c.slice(0,50).map(i=>`
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${r(i.entry_name||i.journal_no||i.narration||"Journal")}</div><div class="text-xs muted">${r(i.journal_no||"")} · ${Q(i.entry_date)}${i.debit_account_name?` · ${r(i.debit_account_name)} → ${r(i.credit_account_name||"")}`:""}</div></div><strong>${q(i.amount||i.total_debit||0)}</strong></div></div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>':""}
        ${a==="summary"?`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${q(b)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${q(u)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${q(v)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${q(g)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${f>=0?"#16a34a":"#dc2626"}">${q(f)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${m.length})</h2>
            ${m.length?m.map(i=>`
              <div class="list-row">
                <div><div class="fw-700">${r(i.report_name)}</div><div class="text-xs muted">${r(i.reference_no)} · ${r(i.date_range)}</div></div>
                <span class="chip chip-paid">${r(i.status||"Generated")}</span>
              </div>
            `).join(""):'<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("accBackBtn").onclick=()=>e.back(),n.querySelectorAll("[data-at]").forEach(i=>{i.onclick=()=>{a=i.dataset.at,s(d,c,m,p)}}),document.getElementById("accTopAddBtn").onclick=async()=>{a==="coa"?R({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async i=>{i.preventDefault(),await A("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i.target).entries()))}),F(),C("Account added"),o()}}}):a==="journal"?R({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${d.map(i=>`<option value="${i.id}">${r(i.account_name||i.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${d.map(i=>`<option value="${i.id}">${r(i.account_name||i.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${Z()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async i=>{i.preventDefault(),await A("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i.target).entries()))}),F(),C("Journal posted"),o()}}}):(await A("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${Z()})`,date_range:`${Z()} to ${Z()}`,data:{assets:b,liabilities:u,income:v,expense:g,profitNet:f}})}),C("Accounting snapshot saved"),o())}}o()}async function Vi(n,e){var m;const a=((m=e.boot)==null?void 0:m.business)||{};let o=await A("/api/digital-signature/profile").catch(()=>({})),s="intro";function d(){R({title:"Perform Digital Signature",html:`
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${r(o.signer_name||a.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${r(o.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(o.id_type||"Aadhaar eSign")==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${o.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${o.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${r(o.masked_id||"************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,onOpen:()=>{document.getElementById("dsVerifyForm").onsubmit=async p=>{p.preventDefault();const l=Object.fromEntries(new FormData(p.target).entries());await A("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(l)}),o={...o,...l},F(),C("Digital Signature verified & saved"),s="intro",c()}}})}function c(){const p=o.signer_name||a.name||"Nest Books User",l=o.masked_id||"************ 1234",b=new Date().toString().replace(/\s*\(.*\)$/,"");if(s==="verify"){n.innerHTML=`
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
                    <div style="font-weight:800;font-size:9px">${r(a.name||"Demo")}</div>
                    <div style="color:#475569">${r(a.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;text-align:center;font-weight:800;padding:3px;border-bottom:1px solid #1e293b;font-size:8.5px">TAX INVOICE</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b;padding:4px 6px;gap:4px">
                    <div><div>Invoice Number : INV1</div><div>Invoice Date : 07-12-2026</div><div>State : ${r(a.state||"Andhra Pradesh")}</div></div>
                    <div><div>Date Of Supply : 07-12-2026</div><div>Reverse Charge : NO</div></div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b">
                    <div style="padding:4px 6px;border-right:1px solid #1e293b"><strong>Details of Receiver | Billed to:</strong><br>Name : Demo<br>State : ${r(a.state||"Andhra Pradesh")}</div>
                    <div style="padding:4px 6px"><strong>Details of Consignee | Shipped to:</strong><br>Name : Demo<br>State : ${r(a.state||"Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;font-weight:700;border-bottom:1px solid #1e293b;padding:3px 4px">
                    <span>Sr.</span><span>Name of Product</span><span>QTY</span><span>Unit</span><span>Rate</span><span style="text-align:right">Total</span>
                  </div>
                  <div style="display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;padding:4px;min-height:90px;border-bottom:1px solid #1e293b">
                    <span>1</span><span>Demo Product</span><span>1</span><span>PCS</span><span>0.00</span><span style="text-align:right">₹0.00</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1.2fr 1fr;padding:5px 6px">
                    <div><strong>Terms And Conditions</strong><br>1. Demo terms<br>2. Subject to jurisdiction</div>
                    <div style="text-align:right"><strong>Total : ₹0.00</strong><div style="margin-top:14px">For, ${r(a.name||"Nest Books")}</div><div style="margin-top:10px;color:#475569">Authorised Signatory</div></div>
                  </div>
                </div>
                <div style="text-align:center;font-size:6px;color:#475569;margin-top:4px">Document Made From <strong>Nest Books</strong></div>
              </div>
            </div>
          </div>

          <div class="ref-sticky-footer">
            <button type="button" class="btn btn-primary" id="dsPerformBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Perform Digital Signature</button>
          </div>
        </div>`,document.getElementById("dsVerBackBtn").onclick=()=>{s="intro",c()},document.getElementById("dsVerHelpBtn").onclick=()=>{R({title:"Digital Signature Help",html:'<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>'})},document.getElementById("dsPerformBtn").onclick=d;return}n.innerHTML=`
      <div style="min-height:100vh;background:#f8f7f2;display:flex;flex-direction:column">
        <div style="background:linear-gradient(180deg,#d4bc70 0%,#e9dcb3 65%,#f8f7f2 100%);padding:14px 16px 18px;position:relative">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <button type="button" id="dsBackBtn" style="font-size:22px;color:#111827;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.45);display:inline-flex;align-items:center;justify-content:center">←</button>
            ${o.signer_name?'<span style="background:#dcfce7;color:#166534;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px">✓ Verified</span>':""}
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
                  <div>Name : ${r(p)}</div>
                  <div>Aadhaar No : ${r(l)}</div>
                  <div>Digitally signed via Nest Books</div>
                  <div>Date : ${r(o.signer_name?b:"Fri Jul 23 11:45:30 IST 2025")}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:14px">
              ${[["Enhanced Security","They protect documents from unauthorized alterations."],["Fraud Prevention","Digital signatures are backed by unique digital identities, making them highly secure and reducing the risk of forgery."],["Legal Validity","Digital signatures hold legal validity and are widely accepted."]].map(([u,v])=>`
                <div style="display:flex;align-items:flex-start;gap:10px">
                  <span style="color:#64748b;font-weight:700;font-size:14px;margin-top:1px">✓</span>
                  <div>
                    <div style="font-size:15px;font-weight:700;color:#1e293b">${u}</div>
                    <div style="font-size:13.5px;color:#64748b;margin-top:3px;line-height:1.45">${v}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="ref-sticky-footer" style="padding:12px 16px 14px">
          <button type="button" class="btn btn-primary" id="dsSetupStartBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${o.signer_name?"Update Digital Signature":"Set Up Digital Signature"}
          </button>
          <div style="display:flex;align-items:center;gap:10px;margin-top:10px;font-size:12px;color:#475569;line-height:1.35">
            <span style="width:20px;height:20px;border-radius:50%;background:#6b7280;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">i</span>
            <span>Always use your own Aadhaar details when performing a digital signature.</span>
          </div>
        </div>
      </div>`,document.getElementById("dsBackBtn").onclick=()=>e.back(),document.getElementById("dsSetupStartBtn").onclick=()=>{s="verify",c()}}c()}async function Ji(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const s=(await A("/api/staff")).rows||[];n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${s.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${s.length?s.map(c=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(c.name)}</div><div class="text-xs muted">${r(c.mobile)} ${c.email?`· ${r(c.email)}`:""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${r(c.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${c.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${c.id}">Remove</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No staff members added yet.</div>'}
      </div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const d=(c=null)=>{R({title:c?`Edit ${c.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${r((c==null?void 0:c.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${r((c==null?void 0:c.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${r((c==null?void 0:c.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(m=>`<option ${((c==null?void 0:c.role)||"Staff")===m?"selected":""}>${m}</option>`).join("")}</select></div>
          <div class="field"><label>${c?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async m=>{m.preventDefault();const p=Object.fromEntries(new FormData(m.target).entries());p.password||delete p.password,c?await A(`/api/staff/${c.id}`,{method:"PUT",body:JSON.stringify(p)}):await A("/api/staff",{method:"POST",body:JSON.stringify(p)}),F(),C("Staff saved"),a()}}})};document.getElementById("stfAddBtn").onclick=()=>d(null),n.querySelectorAll(".stf-edit-btn").forEach(c=>{c.onclick=()=>{const m=s.find(p=>String(p.id)===c.dataset.id);m&&d(m)}}),n.querySelectorAll(".stf-del-btn").forEach(c=>{c.onclick=async()=>{await A(`/api/staff/${c.dataset.id}`,{method:"DELETE"}),C("Staff removed"),a()}})}a()}async function Qi(n,e){let a="records";async function o(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>e.back();const[d,c,m]=await Promise.all([A("/api/gst-filing/session").catch(()=>null),A("/api/gst-filing/records").catch(()=>[]),A("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);s(d,Array.isArray(c)?c:[],m)}function s(d,c,m){var l,b,u,v,g,f;const p=m.rows||[];n.innerHTML=`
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
          <button type="button" class="filter-chip ${a==="records"?"active":""}" data-gt="records">GSTR-2A / 2B (${c.length})</button>
          <button type="button" class="filter-chip ${a==="reconcile"?"active":""}" data-gt="reconcile">Reconciliation (${p.length})</button>
        </div>
        ${a==="records"?c.length?c.map(i=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(i.supplier_name||i.supplier_gstin)}</div><div class="text-xs muted">${r(i.return_type)} · ${r(i.invoice_number)} · ${Q(i.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${q(i.taxable_amount??i.taxable_value??0)}</strong><div class="text-xs muted">Tax ${q(i.total_tax??0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${i.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>':`
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${((l=m.summary)==null?void 0:l.matched)??0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${((b=m.summary)==null?void 0:b.mismatch)??((u=m.summary)==null?void 0:u.mismatched)??0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${((v=m.summary)==null?void 0:v.missing)??(((g=m.summary)==null?void 0:g.missing_in_books)??0)+(((f=m.summary)==null?void 0:f.missing_in_portal)??0)}</strong></div>
          </section>
          ${p.slice(0,40).map(i=>`
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(i.supplier_name||i.supplier_gstin||"-")}</div><div class="text-xs muted">${r(i.invoice_number)} · Portal ${q(i.portal_tax||0)} vs Books ${q(i.books_tax||0)}</div></div>
                <span class="${ke(i.status==="Matched"?"Paid":"Cancelled")}">${r(i.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>e.back(),n.querySelectorAll("[data-gt]").forEach(i=>{i.onclick=()=>{a=i.dataset.gt,s(d,c,m)}}),document.getElementById("gstConnBtn").onclick=()=>{var i,y;R({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((d==null?void 0:d.gstin)||((y=(i=e.boot)==null?void 0:i.business)==null?void 0:y.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${r((d==null?void 0:d.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async h=>{h.preventDefault(),await A("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(h.target).entries()),connected:!0})}),F(),C("GST session saved"),o()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{R({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${Z().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${Z()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async i=>{i.preventDefault(),await A("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i.target).entries()))}),F(),C("Record added"),o()}}})},n.querySelectorAll(".gst-del-rec").forEach(i=>{i.onclick=async()=>{await A(`/api/gst-filing/records/${i.dataset.id}`,{method:"DELETE"}),C("Removed"),o()}})}o()}async function Yi(n,e){const a=await A("/api/tax-settings");n.innerHTML=`
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="taxBackBtn">←</button><h1>Tax &amp; Auto-Sync Settings</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <form id="mobTaxForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r(a.gstin||"")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${r(a.pan||"")}"></div>
          <div class="list-row"><span>Tax-Inclusive Pricing Default</span><label class="switch"><input type="checkbox" name="tax_inclusive_default" ${Number(a.tax_inclusive_default)?"checked":""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Invoice Auto-Sync Enabled</span><label class="switch"><input type="checkbox" name="invoice_autosync" ${Number(a.invoice_autosync)?"checked":""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:10px"><label>Default Invoice Terms</label><textarea class="textarea" name="terms_conditions">${r(a.terms_conditions||"")}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Tax Settings</button>
        </form>
      </section>
    </div>`,document.getElementById("taxBackBtn").onclick=()=>e.back(),document.getElementById("mobTaxForm").onsubmit=async o=>{o.preventDefault();const s=o.target;await A("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:s.gstin.value.trim(),pan:s.pan.value.trim(),tax_inclusive_default:s.tax_inclusive_default.checked?1:0,invoice_autosync:s.invoice_autosync.checked?1:0,terms_conditions:s.terms_conditions.value})}),C("Tax settings synced"),await e.reloadBoot()}}async function Zi(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const o=await A("/api/deleted-documents");n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${o.length})</h1></div>
        ${o.length?'<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>':""}
      </div>
      <div class="page-body">
        ${o.length?o.map(d=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(d.doc_type)} · ${r(d.doc_number)}</div><div class="text-xs muted">${r(d.party_name||"-")} · Deleted ${Q(d.deleted_date)}</div></div>
              <strong>${q(d.amount||0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${d.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${d.id}">Delete Forever</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>'}
      </div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const s=document.getElementById("resAllBtn");s&&(s.onclick=async()=>{await A("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:o.map(d=>d.id)})}),C("All documents restored"),await e.reloadBoot(),a()}),n.querySelectorAll(".res-ok-btn").forEach(d=>{d.onclick=async()=>{await A(`/api/deleted-documents/${d.dataset.id}/restore`,{method:"POST",body:"{}"}),C("Document restored & synced"),await e.reloadBoot(),a()}}),n.querySelectorAll(".res-perm-btn").forEach(d=>{d.onclick=async()=>{await A(`/api/deleted-documents/${d.dataset.id}`,{method:"DELETE"}),C("Removed permanently"),a()}})}a()}const et=document.getElementById("app"),At={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},Ve=new Map;let Je=null,In=0;function Ki(){const n=document.querySelectorAll(".ref-overlay-page");if(!n.length)return!1;const e=n[n.length-1],a=e.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return a?a.click():e.remove(),!0}const H={boot:null,activeTab:"home",screen:"home",params:{},history:[]},Y={get boot(){return H.boot},getScreenState(n,e={}){return Ve.has(n)||Ve.set(n,{...e}),Ve.get(n)},setScreenState(n,e={}){const a=Ve.get(n)||{};Ve.set(n,{...a,...e})},navigate(n,e={}){if(!(H.screen===n&&JSON.stringify(H.params||{})===JSON.stringify(e||{}))){const o=window.scrollY||document.documentElement.scrollTop||0;H.history.push({tab:H.activeTab,screen:H.screen,params:H.params,scrollY:o}),H.history.length>50&&H.history.shift()}["home","pay","settings"].includes(n)&&(H.activeTab=n),H.screen=n,H.params=e,At[H.activeTab]={screen:n,params:e},Je=0,$e()},switchTab(n){if(n==="contact"){Qt(Y);return}const e=At[n]||{screen:n,params:{}};if(n!==H.activeTab||e.screen!==H.screen){const a=window.scrollY||document.documentElement.scrollTop||0;H.history.push({tab:H.activeTab,screen:H.screen,params:H.params,scrollY:a}),H.history.length>50&&H.history.shift()}H.activeTab=n,H.screen=e.screen,H.params=e.params,Je=0,$e()},back(n={}){if(oe){me();return}if(document.getElementById("nbSheetBackdrop")){F();return}if(Ki())return;const e=H.history.pop();if(e){H.activeTab=e.tab,H.screen=e.screen,H.params=e.params||{},At[e.tab]={screen:e.screen,params:e.params||{}},Je=Number(e.scrollY||0),$e();return}if(H.screen!=="home"){H.activeTab="home",H.screen="home",H.params={},Je=0,$e();return}if(n.fromHardwareBack){const a=Date.now();a-In<2e3?Tt.exitApp():(In=a,C("Press back again to exit"))}},rerender(){$e()},async reloadBoot(){H.boot=await A("/api/bootstrap")},openDrawer(){Xi()},async logout(){await A("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),ee.token="",await pe.clearToken(),H.boot=null,H.history=[],Ve.clear(),mt()}};function mt(){me(),F(),za(et,{onLoginSuccess:async()=>{await Y.reloadBoot(),H.activeTab="home",H.screen="home",H.history=[],$e()}})}let oe=null;function me(){oe&&(oe.remove(),oe=null)}function Xi(){var m,p;me();const n=((m=H.boot)==null?void 0:m.business)||{},e=((p=H.boot)==null?void 0:p.current_user)||{},a=n.phone||e.mobile||e.phone||"",o="width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 18px;background:#fff;color:#334155;font-size:15px;font-weight:400;text-align:left;border:0",s=l=>`<div style="padding:14px 18px 6px;font-size:13px;font-weight:500;letter-spacing:0.6px;color:#64748b">${l}</div>`,d='<div style="height:1px;background:#e5e7eb;margin:6px 0"></div>',c=(l,b,u,v="")=>`
    <button type="button" ${l} style="${o}">
      <span style="display:inline-flex;align-items:center;gap:16px">
        <span style="width:22px;text-align:center;font-size:17px;color:#334155">${b}</span>
        <span>${u}</span>
      </span>
      ${v}
    </button>`;oe=document.createElement("div"),oe.className="drawer-backdrop",oe.innerHTML=`
    <aside class="drawer-panel" style="background:#fff;color:#111827;width:78%;max-width:312px;padding:0 0 24px;overflow-y:auto;box-shadow:4px 0 24px rgba(0,0,0,0.18)">
      <button type="button" id="drawerSwitchBiz" style="width:100%;padding:22px 16px 18px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="width:54px;height:54px;border-radius:50%;background:#e6c23a;border:1.5px solid #475569;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">🧾</div>
          <div>
            ${a?`<div style="font-size:15px;font-weight:500;color:#1e293b">${r(a)}</div>`:""}
            <div style="font-size:15px;font-weight:500;color:#475569;margin-top:2px">${r(!n.name||n.name==="Nest Books"?"Free Invoice by Nest Books":n.name)}</div>
          </div>
        </div>
        <span style="font-size:16px;color:#334155">⌄</span>
      </button>

      <div style="padding-top:6px">
        ${c('data-dn="home"',"🏠","Home")}
        ${c('data-dn="dashboard"',"📊","Dashboard",'<span style="background:#ef4444;color:#fff;font-size:10px;font-weight:700;padding:3px 9px;border-radius:6px">New</span>')}
        ${c('id="drStickersBtn"',"💬","Whatsapp Stickers")}
        ${c('data-dn="settings"',"👑","Subscription")}
        ${c('id="drReferBtn"',"👥","Refer &amp; Earn")}
        ${c('data-dn="settings"',"📝","Profile Information")}
      </div>

      ${d}
      ${s("MASTERS")}
      ${c('data-dn="inventory"',"📦","Product List")}
      ${c('data-dn="masters"',"👤","Buyer List")}
      ${c('data-dn="masters"',"📦","Seller List")}

      ${d}
      ${s("HELP CENTER")}
      ${c('id="drTutorialBtn"',"▶","Tutorial Videos")}
      ${c('data-dn="contact"',"📞","Contact Us")}
      ${c('data-dn="contact"',"💬","Help Center")}

      ${d}
      ${s("GENERAL")}
      ${c('data-dn="ledgers"',"👥","Manage Accounts")}
      ${c('id="drLangBtn"',"文","Change Language")}
      ${c('id="drWebBtn"',"🌐","Our Web Panel")}
      ${c('id="drRateBtn"',"☆","Rate App")}
      ${c('id="drUpdateBtn"',"⬇","Update App",'<span style="border:1.5px solid #eab308;color:#334155;font-size:11px;font-weight:600;padding:3px 10px;border-radius:999px">Up to Date</span>')}
      ${c('data-dn="restore-deleted"',"↺","Restore Deleted Documents")}
      ${c('id="drawerLogout"',"↪","Logout")}
      ${c('id="drawerLogoutAll"',"🌐","Logout From All Device")}
    </aside>`,oe.onclick=l=>{l.target===oe&&me()},document.body.appendChild(oe),oe.querySelectorAll("[data-dn]").forEach(l=>{l.onclick=()=>{me(),Y.navigate(l.dataset.dn)}}),oe.querySelector("#drawerSwitchBiz").onclick=()=>{me(),ht(Y)},oe.querySelector("#drStickersBtn").onclick=()=>{me(),C("Business WhatsApp Stickers ready in Share")},oe.querySelector("#drReferBtn").onclick=()=>{me(),openSheet({title:"Refer & Earn",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Invite fellow business owners to Nest Books and earn promo credits on every signup.</p>
        <button type="button" class="btn btn-primary" style="width:100%" onclick="navigator.clipboard?.writeText('https://nestbooks.in');document.querySelector('.sheet-backdrop')?.remove()">Copy Referral Link</button>`})},oe.querySelector("#drTutorialBtn").onclick=()=>{me(),Qt(Y)},oe.querySelector("#drLangBtn").onclick=()=>{me(),openSheet({title:"Select Language",html:["English","తెలుగు (Telugu)","हिन्दी (Hindi)","தமிழ் (Tamil)"].map(l=>`
        <button type="button" class="btn btn-outline dr-lang-opt" data-lang="${l}" style="width:100%;margin-bottom:8px">${l}</button>`).join(""),onOpen:()=>{document.querySelectorAll(".dr-lang-opt").forEach(l=>{l.onclick=()=>{F(),C(`Language set to ${l.dataset.lang}`)}})}})},oe.querySelector("#drWebBtn").onclick=()=>{me(),window.open("https://nestbooks.in","_blank")},oe.querySelector("#drRateBtn").onclick=()=>{me(),C("Thank you for rating Free Invoice by Nest Books!")},oe.querySelector("#drUpdateBtn").onclick=()=>{me(),C(`Free Invoice by Nest Books is up to date (v${ft})`)},oe.querySelector("#drawerLogout").onclick=()=>{me(),Y.logout()},oe.querySelector("#drawerLogoutAll").onclick=()=>{me(),Y.logout()}}function ut(n){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`}const En={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function $e(){const n=H.screen==="invoice-create"||H.screen==="quotation-create"||H.screen==="receipt-create"||H.screen==="payment-made-create"||H.screen==="digital-signature"||H.screen==="ledgers"||H.screen==="reports"||H.screen==="module-job-work"||H.screen==="einvoice-setup"||H.screen==="eway-setup"||H.screen==="autosync-sync"||H.screen==="autosync-integration";et.innerHTML=`
    <div class="app-shell ${n?"no-nav":""}">
      ${ee.online?"":'<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>'}
      <main id="screenContent"></main>
      ${n?"":`
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${H.activeTab==="home"?"active":""}" data-tab="home">${ut(ce.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${H.activeTab==="pay"?"active":""}" data-tab="pay">${ut(ce.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${H.activeTab==="settings"?"active":""}" data-tab="settings">${ut(ce.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${ut(ce.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;const e=document.getElementById("retryNetBtn");e&&(e.onclick=()=>Y.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(c=>{c.onclick=()=>Y.switchTab(c.dataset.tab)});const a=document.getElementById("screenContent"),o=H.screen,s=()=>o==="home"?fn(a,Y):o==="all-modules"?Oa(a,Y):o==="dashboard"?ja(a,Y):o==="pay"?Ma(a,Y):o==="settings"?Ka(a,Y):o==="help-center"?ci(a,Y):o==="invoice-create"?ki(a,Y,H.params):o==="invoices"?gn(a,Y,"all"):o==="retail"?gn(a,Y,"retail"):o==="quotations"?ui(a,Y):o==="quotation-create"?Ii(a,Y,H.params):o==="einvoice-setup"?qa(a,Y):o==="eway-setup"?Fa(a,Y):o==="autosync-sync"?La(a,Y):o==="autosync-integration"?Ra(a,Y):o==="payment-receipts"?hn(a,Y,"customer","Payment Receipts"):o==="receipt-create"?xn(a,Y):o==="payment-made-create"?xn(a,Y,{partyType:"supplier"}):o==="payments-made"?hn(a,Y,"supplier","Payment Made"):o==="sales-orders"?xi(a,Y):o==="purchases"?Di(a,Y):o==="purchase-orders"?qi(a,Y):o==="vendor-refund-vouchers"?Li(a,Y):o==="expenses"?Ri(a,Y):o==="inventory"?ji(a,Y):o==="ledgers"?Mi(a,Y):o==="masters"?Ui(a,Y):o==="reports"?Hi(a,Y):o==="banking"?Gi(a,Y):o==="accounting"?Wi(a,Y):o==="digital-signature"?Vi(a,Y):o==="staff"?Ji(a,Y):o==="gst-filing"?Qi(a,Y):o==="tax-settings"?Yi(a,Y):o==="restore-deleted"?Zi(a,Y):En[o]?hi(a,Y,En[o]):fn(a,Y),d=Je;Je=null,Promise.resolve(s()).then(()=>{d!==null&&(window.scrollTo(0,d),setTimeout(()=>window.scrollTo(0,d),120))}).catch(c=>{if(C((c==null?void 0:c.message)||"Failed to load screen"),!a)return;a.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${r((c==null?void 0:c.message)||"Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${r(ee.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;const m=document.getElementById("errBackBtn"),p=document.getElementById("errBack2Btn"),l=document.getElementById("errRetryBtn");m&&(m.onclick=()=>Y.back()),p&&(p.onclick=()=>Y.back()),l&&(l.onclick=()=>$e())})}async function eo(){if(!document.getElementById("nbToast")){const n=document.createElement("div");n.id="nbToast",n.className="toast",document.body.appendChild(n)}}async function to(){et&&!et.innerHTML.trim()&&(et.innerHTML='<div style="min-height:100vh;background:#171022;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center"><div style="width:68px;height:68px;border-radius:18px;background:#f5c518;color:#171022;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:26px;margin-bottom:14px">NB</div><div style="font-size:20px;font-weight:800">Free Invoice by Nest Books</div><div style="font-size:12.5px;color:#f5c518;margin-top:4px;font-weight:600">GST Invoice Manager</div></div>'),await eo(),await sa(),/^http:\/\/192\.168\.1\.16:4173$/i.test(ee.serverUrl||"")&&(ee.serverUrl="https://nstbooks.flybirdmedia.online",await pe.setServerUrl(ee.serverUrl)),ee.onUnauthorized=()=>{C("Session expired — sign in again"),mt()},ee.onNetworkChange=()=>{H.boot&&$e()};try{await pn.setStyle({style:Dt.Light}),await pn.setBackgroundColor({color:"#F5C518"})}catch{}try{Tt.addListener("appStateChange",async({isActive:n})=>{if(n&&ee.token&&H.boot)try{H.boot=await A("/api/bootstrap",{timeoutMs:8e3}),$e()}catch{}}),Tt.addListener("backButton",()=>{Y.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{dn.hide().catch(()=>{})},350),ee.token)try{H.boot=await A("/api/bootstrap",{timeoutMs:8e3}),$e()}catch(n){C((n==null?void 0:n.message)||"Please sign in"),mt()}else mt();try{await dn.hide()}catch{}}to();export{mn as E,jt as W,Ie as _,aa as b};
