(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const d of s)if(d.type==="childList")for(const c of d.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function a(s){const d={};return s.integrity&&(d.integrity=s.integrity),s.referrerPolicy&&(d.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?d.credentials="include":s.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function o(s){if(s.ep)return;s.ep=!0;const d=a(s);fetch(s.href,d)}})();const Vn="modulepreload",Jn=function(n,e){return new URL(n,e).href},sn={},Ie=function(e,a,o){let s=Promise.resolve();if(a&&a.length>0){const c=document.getElementsByTagName("link"),m=document.querySelector("meta[property=csp-nonce]"),p=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));s=Promise.allSettled(a.map(l=>{if(l=Jn(l,o),l in sn)return;sn[l]=!0;const b=l.endsWith(".css"),u=b?'[rel="stylesheet"]':"";if(!!o)for(let f=c.length-1;f>=0;f--){const i=c[f];if(i.href===l&&(!b||i.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const g=document.createElement("link");if(g.rel=b?"stylesheet":Vn,b||(g.as="script"),g.crossOrigin="",g.href=l,p&&g.setAttribute("nonce",p),document.head.appendChild(g),b)return new Promise((f,i)=>{g.addEventListener("load",f),g.addEventListener("error",()=>i(new Error(`Unable to preload CSS for ${l}`)))})}))}function d(c){const m=new Event("vite:preloadError",{cancelable:!0});if(m.payload=c,window.dispatchEvent(m),!m.defaultPrevented)throw c}return s.then(c=>{for(const m of c||[])m.status==="rejected"&&d(m.reason);return e().catch(d)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const Qn=n=>{const e=new Map;e.set("web",{name:"web"});const a=n.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},o=(d,c)=>{a.platforms.set(d,c)},s=d=>{a.platforms.has(d)&&(a.currentPlatform=a.platforms.get(d))};return a.addPlatform=o,a.setPlatform=s,a},Zn=n=>n.CapacitorPlatforms=Qn(n),Nn=Zn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Nn.addPlatform;Nn.setPlatform;var Ze;(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(Ze||(Ze={}));class Qe extends Error{constructor(e,a,o){super(e),this.message=e,this.code=a,this.data=o}}const Yn=n=>{var e,a;return n!=null&&n.androidBridge?"android":!((a=(e=n==null?void 0:n.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||a===void 0)&&a.bridge?"ios":"web"},Kn=n=>{var e,a,o,s,d;const c=n.CapacitorCustomPlatform||null,m=n.Capacitor||{},p=m.Plugins=m.Plugins||{},l=n.CapacitorPlatforms,b=()=>c!==null?c.name:Yn(n),u=((e=l==null?void 0:l.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||b,v=()=>u()!=="web",g=((a=l==null?void 0:l.currentPlatform)===null||a===void 0?void 0:a.isNativePlatform)||v,f=I=>{const x=S.get(I);return!!(x!=null&&x.platforms.has(u())||h(I))},i=((o=l==null?void 0:l.currentPlatform)===null||o===void 0?void 0:o.isPluginAvailable)||f,y=I=>{var x;return(x=m.PluginHeaders)===null||x===void 0?void 0:x.find(w=>w.name===I)},h=((s=l==null?void 0:l.currentPlatform)===null||s===void 0?void 0:s.getPluginHeader)||y,E=I=>n.console.error(I),k=(I,x,w)=>Promise.reject(`${w} does not have an implementation of "${x}".`),S=new Map,T=(I,x={})=>{const w=S.get(I);if(w)return console.warn(`Capacitor plugin "${I}" already registered. Cannot register plugins twice.`),w.proxy;const B=u(),z=h(I);let C;const R=async()=>(!C&&B in x?C=typeof x[B]=="function"?C=await x[B]():C=x[B]:c!==null&&!C&&"web"in x&&(C=typeof x.web=="function"?C=await x.web():C=x.web),C),A=(V,J)=>{var W,X;if(z){const U=z==null?void 0:z.methods.find(te=>J===te.name);if(U)return U.rtype==="promise"?te=>m.nativePromise(I,J.toString(),te):(te,fe)=>m.nativeCallback(I,J.toString(),te,fe);if(V)return(W=V[J])===null||W===void 0?void 0:W.bind(V)}else{if(V)return(X=V[J])===null||X===void 0?void 0:X.bind(V);throw new Qe(`"${I}" plugin is not implemented on ${B}`,Ze.Unimplemented)}},O=V=>{let J;const W=(...X)=>{const U=R().then(te=>{const fe=A(te,V);if(fe){const de=fe(...X);return J=de==null?void 0:de.remove,de}else throw new Qe(`"${I}.${V}()" is not implemented on ${B}`,Ze.Unimplemented)});return V==="addListener"&&(U.remove=async()=>J()),U};return W.toString=()=>`${V.toString()}() { [capacitor code] }`,Object.defineProperty(W,"name",{value:V,writable:!1,configurable:!1}),W},G=O("addListener"),$=O("removeListener"),_=(V,J)=>{const W=G({eventName:V},J),X=async()=>{const te=await W;$({eventName:V,callbackId:te},J)},U=new Promise(te=>W.then(()=>te({remove:X})));return U.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await X()},U},M=new Proxy({},{get(V,J){switch(J){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return z?_:G;case"removeListener":return $;default:return O(J)}}});return p[I]=M,S.set(I,{name:I,proxy:M,platforms:new Set([...Object.keys(x),...z?[B]:[]])}),M},D=((d=l==null?void 0:l.currentPlatform)===null||d===void 0?void 0:d.registerPlugin)||T;return m.convertFileSrc||(m.convertFileSrc=I=>I),m.getPlatform=u,m.handleError=E,m.isNativePlatform=g,m.isPluginAvailable=i,m.pluginMethodNoop=k,m.registerPlugin=D,m.Exception=Qe,m.DEBUG=!!m.DEBUG,m.isLoggingEnabled=!!m.isLoggingEnabled,m.platform=m.getPlatform(),m.isNative=m.isNativePlatform(),m},Xn=n=>n.Capacitor=Kn(n),bt=Xn(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),ke=bt.registerPlugin;bt.Plugins;class Mt{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,a){let o=!1;this.listeners[e]||(this.listeners[e]=[],o=!0),this.listeners[e].push(a);const d=this.windowListeners[e];d&&!d.registered&&this.addWindowListener(d),o&&this.sendRetainedArgumentsForEvent(e);const c=async()=>this.removeListener(e,a);return Promise.resolve({remove:c})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,a,o){const s=this.listeners[e];if(!s){if(o){let d=this.retainedEventArguments[e];d||(d=[]),d.push(a),this.retainedEventArguments[e]=d}return}s.forEach(d=>d(a))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,a){this.windowListeners[a]={registered:!1,windowEventName:e,pluginEventName:a,handler:o=>{this.notifyListeners(a,o)}}}unimplemented(e="not implemented"){return new bt.Exception(e,Ze.Unimplemented)}unavailable(e="not available"){return new bt.Exception(e,Ze.Unavailable)}async removeListener(e,a){const o=this.listeners[e];if(!o)return;const s=o.indexOf(a);this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const a=this.retainedEventArguments[e];a&&(delete this.retainedEventArguments[e],a.forEach(o=>{this.notifyListeners(e,o)}))}}const ln=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),rn=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class ea extends Mt{async getCookies(){const e=document.cookie,a={};return e.split(";").forEach(o=>{if(o.length<=0)return;let[s,d]=o.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=rn(s).trim(),d=rn(d).trim(),a[s]=d}),a}async setCookie(e){try{const a=ln(e.key),o=ln(e.value),s=`; expires=${(e.expires||"").replace("expires=","")}`,d=(e.path||"/").replace("path=",""),c=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${a}=${o||""}${s}; path=${d}; ${c};`}catch(a){return Promise.reject(a)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(a){return Promise.reject(a)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const a of e)document.cookie=a.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}ke("CapacitorCookies",{web:()=>new ea});const ta=async n=>new Promise((e,a)=>{const o=new FileReader;o.onload=()=>{const s=o.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},o.onerror=s=>a(s),o.readAsDataURL(n)}),na=(n={})=>{const e=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,d,c)=>(s[d]=n[e[c]],s),{})},aa=(n,e=!0)=>n?Object.entries(n).reduce((o,s)=>{const[d,c]=s;let m,p;return Array.isArray(c)?(p="",c.forEach(l=>{m=e?encodeURIComponent(l):l,p+=`${d}=${m}&`}),p.slice(0,-1)):(m=e?encodeURIComponent(c):c,p=`${d}=${m}`),`${o}&${p}`},"").substr(1):null,ia=(n,e={})=>{const a=Object.assign({method:n.method||"GET",headers:n.headers},e),s=na(n.headers)["content-type"]||"";if(typeof n.data=="string")a.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){const d=new URLSearchParams;for(const[c,m]of Object.entries(n.data||{}))d.set(c,m);a.body=d.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){const d=new FormData;if(n.data instanceof FormData)n.data.forEach((m,p)=>{d.append(p,m)});else for(const m of Object.keys(n.data))d.append(m,n.data[m]);a.body=d;const c=new Headers(a.headers);c.delete("content-type"),a.headers=c}else(s.includes("application/json")||typeof n.data=="object")&&(a.body=JSON.stringify(n.data));return a};class oa extends Mt{async request(e){const a=ia(e,e.webFetchExtra),o=aa(e.params,e.shouldEncodeUrlParams),s=o?`${e.url}?${o}`:e.url,d=await fetch(s,a),c=d.headers.get("content-type")||"";let{responseType:m="text"}=d.ok?e:{};c.includes("application/json")&&(m="json");let p,l;switch(m){case"arraybuffer":case"blob":l=await d.blob(),p=await ta(l);break;case"json":p=await d.json();break;case"document":case"text":default:p=await d.text()}const b={};return d.headers.forEach((u,v)=>{b[v]=u}),{data:p,headers:b,status:d.status,url:d.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}ke("CapacitorHttp",{web:()=>new oa});const Tt=ke("App",{web:()=>Ie(()=>import("./web-CUsWS-8y.js"),[],import.meta.url).then(n=>new n.AppWeb)}),dn=ke("SplashScreen",{web:()=>Ie(()=>import("./web-BULK6wKa.js"),[],import.meta.url).then(n=>new n.SplashScreenWeb)});var Dt;(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Dt||(Dt={}));var cn;(function(n){n.None="NONE",n.Slide="SLIDE",n.Fade="FADE"})(cn||(cn={}));const pn=ke("StatusBar"),un=ke("Network",{web:()=>Ie(()=>import("./web-DGnltEsl.js"),[],import.meta.url).then(n=>new n.NetworkWeb)}),jt=ke("Preferences",{web:()=>Ie(()=>import("./web-Z6qlQ5P2.js"),[],import.meta.url).then(n=>new n.PreferencesWeb)});async function lt(n,e){const a=e==null?"":String(e);try{await jt.set({key:n,value:a})}catch{localStorage.setItem(n,a)}}async function rt(n,e=""){try{const{value:a}=await jt.get({key:n});return a??e}catch{return localStorage.getItem(n)??e}}async function sa(n){try{await jt.remove({key:n})}catch{localStorage.removeItem(n)}}function Ut(){var n,e;return typeof window<"u"&&window.location&&/^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin)&&!((e=(n=window.Capacitor)==null?void 0:n.isNativePlatform)!=null&&e.call(n))?window.location.origin.replace(/:\d+$/,":4173"):"https://nstbooks.flybirdmedia.online"}const pe={getServerUrl:()=>rt("nb_server_url",Ut()),setServerUrl:n=>lt("nb_server_url",String(n||"").trim().replace(/\/+$/,"")),getToken:()=>rt("nb_auth_token",""),setToken:n=>lt("nb_auth_token",n),clearToken:()=>sa("nb_auth_token"),getBusinessId:()=>rt("nb_business_id",""),setBusinessId:n=>lt("nb_business_id",n?String(n):""),getLastIdentifier:()=>rt("nb_last_identifier",""),setLastIdentifier:n=>lt("nb_last_identifier",n||"")},ee={serverUrl:Ut(),token:"",businessId:"",online:!0,onUnauthorized:null,onNetworkChange:null};async function la(){ee.serverUrl=await pe.getServerUrl(),ee.token=await pe.getToken(),ee.businessId=await pe.getBusinessId();try{const n=await un.getStatus();ee.online=!!n.connected,un.addListener("networkStatusChange",e=>{ee.online=!!e.connected,ee.onNetworkChange&&ee.onNetworkChange(ee.online)})}catch{ee.online=typeof navigator<"u"?navigator.onLine:!0}}function Re(n){return n?/^https?:\/\/|^data:/i.test(n)?n:`${ee.serverUrl}${n.startsWith("/")?"":"/"}${n}`:""}async function P(n,e={}){const a=ee.serverUrl||Ut(),o={"Content-Type":"application/json","X-Client-Platform":"android","Cache-Control":"no-cache, no-store",...e.headers||{}};ee.token&&(o.Authorization=`Bearer ${ee.token}`),ee.businessId&&(o["X-Business-Id"]=String(ee.businessId));const s=Number(e.timeoutMs||15e3),d=new AbortController,c=setTimeout(()=>d.abort(),s);let m;try{m=await fetch(`${a}${n}`,{cache:"no-store",...e,headers:o,signal:d.signal})}catch(l){throw(l==null?void 0:l.name)==="AbortError"?new Error(`Server timed out (${a}). Tap Server Settings or check internet.`):new Error(`Unable to reach Nest Books server (${a}). Check internet or Server URL.`)}finally{clearTimeout(c)}const p=await m.json().catch(()=>({}));if(m.status===401&&!e.skipAuthRedirect)throw ee.token="",await pe.clearToken(),ee.onUnauthorized&&ee.onUnauthorized(),new Error(p.error||"Session expired. Please sign in again.");if(!m.ok)throw new Error(p.error||`Request failed (${m.status})`);return p}async function ra(n){const e=String(n||"").trim().replace(/\/+$/,""),a=new AbortController,o=setTimeout(()=>a.abort(),1e4);try{const s=await fetch(`${e}/api/health`,{headers:{"X-Client-Platform":"android"},signal:a.signal});if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.json()}catch(s){throw(s==null?void 0:s.name)==="AbortError"?new Error("Connection timed out (10s)"):s}finally{clearTimeout(o)}}const ft="1.0.14",xe={phoneDisplay:"+91-9876543210",phoneHref:"tel:+919876543210",whatsappUrl:"https://wa.me/919876543210",email:"support@nestbooks.in",mailtoHref:"mailto:support@nestbooks.in"},da=[{label:"Staging Server (HTTPS)",url:"https://nstbooks.flybirdmedia.online"},{label:"Local Wi-Fi / LAN (Device)",url:"http://192.168.1.16:4173"},{label:"Android Emulator Host",url:"http://10.0.2.2:4173"}],$e=["Andhra Pradesh","Andhra Pradesh (New)","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Lakshadweep","Puducherry"],Bt=["PCS","NOS","BLOCKS","KG","GMS","LTR","MTR","BOX","SET","HRS","DOZ"],at=[0,5,12,18,28],ca=ke("Browser",{web:()=>Ie(()=>import("./web-zLWgszS4.js"),[],import.meta.url).then(n=>new n.BrowserWeb)}),pa=ke("Share",{web:()=>Ie(()=>import("./web-DFirubRo.js"),[],import.meta.url).then(n=>new n.ShareWeb)});var zt;(function(n){n.Documents="DOCUMENTS",n.Data="DATA",n.Library="LIBRARY",n.Cache="CACHE",n.External="EXTERNAL",n.ExternalStorage="EXTERNAL_STORAGE"})(zt||(zt={}));var mn;(function(n){n.UTF8="utf8",n.ASCII="ascii",n.UTF16="utf16"})(mn||(mn={}));const ua=ke("Filesystem",{web:()=>Ie(()=>import("./web-C3bgL8fq.js"),[],import.meta.url).then(n=>new n.FilesystemWeb)});var Fe;(function(n){n.Prompt="PROMPT",n.Camera="CAMERA",n.Photos="PHOTOS"})(Fe||(Fe={}));var Xe;(function(n){n.Rear="REAR",n.Front="FRONT"})(Xe||(Xe={}));var qt;(function(n){n.Uri="uri",n.Base64="base64",n.DataUrl="dataUrl"})(qt||(qt={}));class Cn extends Mt{async getPhoto(e){return new Promise(async(a,o)=>{if(e.webUseInput||e.source===Fe.Photos)this.fileInputExperience(e,a,o);else if(e.source===Fe.Prompt){let s=document.querySelector("pwa-action-sheet");s||(s=document.createElement("pwa-action-sheet"),document.body.appendChild(s)),s.header=e.promptLabelHeader||"Photo",s.cancelable=!1,s.options=[{title:e.promptLabelPhoto||"From Photos"},{title:e.promptLabelPicture||"Take Picture"}],s.addEventListener("onSelection",async d=>{d.detail===0?this.fileInputExperience(e,a,o):this.cameraExperience(e,a,o)})}else this.cameraExperience(e,a,o)})}async pickImages(e){return new Promise(async(a,o)=>{this.multipleFileInputExperience(a,o)})}async cameraExperience(e,a,o){if(customElements.get("pwa-camera-modal")){const s=document.createElement("pwa-camera-modal");s.facingMode=e.direction===Xe.Front?"user":"environment",document.body.appendChild(s);try{await s.componentOnReady(),s.addEventListener("onPhoto",async d=>{const c=d.detail;c===null?o(new Qe("User cancelled photos app")):c instanceof Error?o(c):a(await this._getCameraPhoto(c,e)),s.dismiss(),document.body.removeChild(s)}),s.present()}catch{this.fileInputExperience(e,a,o)}}else console.error("Unable to load PWA Element 'pwa-camera-modal'. See the docs: https://capacitorjs.com/docs/web/pwa-elements."),this.fileInputExperience(e,a,o)}fileInputExperience(e,a,o){let s=document.querySelector("#_capacitor-camera-input");const d=()=>{var c;(c=s.parentNode)===null||c===void 0||c.removeChild(s)};s||(s=document.createElement("input"),s.id="_capacitor-camera-input",s.type="file",s.hidden=!0,document.body.appendChild(s),s.addEventListener("change",c=>{const m=s.files[0];let p="jpeg";if(m.type==="image/png"?p="png":m.type==="image/gif"&&(p="gif"),e.resultType==="dataUrl"||e.resultType==="base64"){const l=new FileReader;l.addEventListener("load",()=>{if(e.resultType==="dataUrl")a({dataUrl:l.result,format:p});else if(e.resultType==="base64"){const b=l.result.split(",")[1];a({base64String:b,format:p})}d()}),l.readAsDataURL(m)}else a({webPath:URL.createObjectURL(m),format:p}),d()}),s.addEventListener("cancel",c=>{o(new Qe("User cancelled photos app")),d()})),s.accept="image/*",s.capture=!0,e.source===Fe.Photos||e.source===Fe.Prompt?s.removeAttribute("capture"):e.direction===Xe.Front?s.capture="user":e.direction===Xe.Rear&&(s.capture="environment"),s.click()}multipleFileInputExperience(e,a){let o=document.querySelector("#_capacitor-camera-input-multiple");const s=()=>{var d;(d=o.parentNode)===null||d===void 0||d.removeChild(o)};o||(o=document.createElement("input"),o.id="_capacitor-camera-input-multiple",o.type="file",o.hidden=!0,o.multiple=!0,document.body.appendChild(o),o.addEventListener("change",d=>{const c=[];for(let m=0;m<o.files.length;m++){const p=o.files[m];let l="jpeg";p.type==="image/png"?l="png":p.type==="image/gif"&&(l="gif"),c.push({webPath:URL.createObjectURL(p),format:l})}e({photos:c}),s()}),o.addEventListener("cancel",d=>{a(new Qe("User cancelled photos app")),s()})),o.accept="image/*",o.click()}_getCameraPhoto(e,a){return new Promise((o,s)=>{const d=new FileReader,c=e.type.split("/")[1];a.resultType==="uri"?o({webPath:URL.createObjectURL(e),format:c,saved:!1}):(d.readAsDataURL(e),d.onloadend=()=>{const m=d.result;a.resultType==="dataUrl"?o({dataUrl:m,format:c,saved:!1}):o({base64String:m.split(",")[1],format:c,saved:!1})},d.onerror=m=>{s(m)})})}async checkPermissions(){if(typeof navigator>"u"||!navigator.permissions)throw this.unavailable("Permissions API not available in this browser");try{return{camera:(await window.navigator.permissions.query({name:"camera"})).state,photos:"granted"}}catch{throw this.unavailable("Camera permissions are not available in this browser")}}async requestPermissions(){throw this.unimplemented("Not implemented on web.")}async pickLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}async getLimitedLibraryPhotos(){throw this.unavailable("Not implemented on web.")}}new Cn;const ma=ke("Camera",{web:()=>new Cn}),r=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Y=()=>new Date().toISOString().slice(0,10);function Le(n,e){const a=new Date(n||Y());return a.setDate(a.getDate()+Number(e||0)),a.toISOString().slice(0,10)}function q(n,e="₹"){const a=Number(n||0),o=a<0?"-":"",s=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(a));return`${o}${e}${s}`}function dt(n,e="₹"){const a=Number(n||0);return a===0?`${e}0`:q(a,e)}function Q(n){if(!n)return"-";const e=String(n).match(/^(\d{4})-(\d{2})-(\d{2})/);return e?`${e[3]}-${e[2]}-${e[1]}`:String(n)}function Be(n){const e=String(n||"").toLowerCase();return["paid","active","accepted","completed","filed","synced","generated"].includes(e)?"chip chip-paid":["cancelled","overdue","rejected","void"].includes(e)?"chip chip-cancelled":["draft"].includes(e)?"chip chip-draft":"chip chip-unpaid"}let bn;function N(n){const e=document.getElementById("nbToast");e&&(e.textContent=n,e.classList.add("show"),clearTimeout(bn),bn=setTimeout(()=>e.classList.remove("show"),2600))}function ie(n=3){return Array.from({length:n}).map(()=>'<div class="skeleton" style="height:86px;margin-bottom:10px"></div>').join("")}function L({title:n="",html:e="",center:a=!1,onOpen:o=null}){F();const s=document.createElement("div");s.id="nbSheetBackdrop",s.className=`sheet-backdrop ${a?"center":""}`,s.innerHTML=`
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${a?"":'<div class="sheet-handle"></div>'}
      ${n?`<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${r(n)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>`:""}
      <div id="nbSheetBody">${e}</div>
    </div>`,s.addEventListener("click",c=>{c.target===s&&F()}),document.body.appendChild(s);const d=document.getElementById("nbSheetCloseBtn");return d&&(d.onclick=F),o&&o(s),s}function F(){const n=document.getElementById("nbSheetBackdrop");n&&n.remove()}function Oe({title:n,message:e,confirmLabel:a="Confirm",danger:o=!1}){return new Promise(s=>{L({title:n,center:!0,html:`
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${r(e)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${o?"btn-danger":"btn-dark"}" id="nbConfirmOk">${r(a)}</button>
        </div>`,onOpen:()=>{document.getElementById("nbConfirmCancel").onclick=()=>{F(),s(!1)},document.getElementById("nbConfirmOk").onclick=()=>{F(),s(!0)}}})})}async function we(n){var e;if(n)try{if(/^(tel:|mailto:|upi:|whatsapp:)/i.test(n)||/^https?:\/\/wa\.me\//i.test(n)){if((e=window.NestBooksNative)!=null&&e.openExternal){window.NestBooksNative.openExternal(n);return}if(!/^https?:/i.test(n)){window.location.href=n;return}}await ca.open({url:n})}catch{window.open(n,"_blank")}}function ge(n,e="Nest Books Document"){var o;if((o=window.NestBooksNative)!=null&&o.printHtml){window.NestBooksNative.printHtml(n,e);return}const a=window.open("","_blank");a?(a.document.write(n),a.document.close(),setTimeout(()=>a.print(),300)):N("Print preview opened")}function Ee(n="invoice",e="",a=""){return`${([n,e,a].map(d=>String(d||"").trim().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")).filter(Boolean).join("_")||"invoice").slice(0,64)}.pdf`}function Ae(n="",e=""){const a=String(n||e||"Customer").trim(),o=String(e||"Nest Books").trim();return`Hello ${a},

Here's the recent document you created with ${o} - GST Invoice Manager.`}async function ba(n){var d,c;const[{jsPDF:e},a]=await Promise.all([Ie(()=>import("./jspdf.es.min-EQhDP-TI.js").then(m=>m.j),[],import.meta.url),Ie(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]),o=a.default||a,s=document.createElement("iframe");s.style.cssText="position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;",document.body.appendChild(s);try{await new Promise(S=>{let T=!1;const D=()=>{T||(T=!0,S())};s.onload=D;const I=s.contentDocument;I&&(I.open(),I.write(n),I.close()),setTimeout(D,180)});const m=s.contentDocument,p=Array.from((m==null?void 0:m.images)||[]);p.length&&await Promise.race([Promise.all(p.map(S=>S.complete?Promise.resolve():new Promise(T=>{S.onload=T,S.onerror=T}))),new Promise(S=>setTimeout(S,1500))]),(d=m==null?void 0:m.fonts)!=null&&d.ready&&await Promise.race([m.fonts.ready,new Promise(S=>setTimeout(S,800))]),await new Promise(S=>setTimeout(S,60));const l=(m==null?void 0:m.querySelector(".sheet"))||(m==null?void 0:m.body),b=Math.max((l==null?void 0:l.scrollHeight)||1123,((c=m==null?void 0:m.body)==null?void 0:c.scrollHeight)||1123);s.style.height=`${b+40}px`;const u=await o(l,{scale:2,useCORS:!0,allowTaint:!0,backgroundColor:"#ffffff",windowWidth:794,windowHeight:b+40}),v=new e({orientation:"portrait",unit:"pt",format:"a4"}),g=v.internal.pageSize.getWidth(),f=v.internal.pageSize.getHeight(),i=16,y=g-i*2,h=f-i*2,E=Math.floor(u.width*h/y);if(u.height<=Math.round(E*1.06)){const S=Math.min(1,E/u.height),T=y*S,D=u.height*y/u.width*S,I=i+(y-T)/2;v.addImage(u.toDataURL("image/jpeg",.94),"JPEG",I,i,T,D,void 0,"FAST")}else{let S=0,T=0;const D=Math.round(u.width*.03);for(;S<u.height;){const I=u.height-S;if(T>0&&I<=D)break;const x=Math.min(E,I),w=document.createElement("canvas");w.width=u.width,w.height=x;const B=w.getContext("2d");B.fillStyle="#ffffff",B.fillRect(0,0,w.width,w.height),B.drawImage(u,0,S,u.width,x,0,0,u.width,x),T>0&&v.addPage();const z=x*y/u.width;v.addImage(w.toDataURL("image/jpeg",.94),"JPEG",i,i,y,z,void 0,"FAST"),S+=x,T+=1}}const k=v.output("datauristring");return String(k||"").split(",")[1]||""}finally{s.remove()}}function De(n,e,{showZoomToggle:a=!0,compact:o=!1,onHeightChange:s=null}={}){if(!n)return()=>{};const d=794;let c=!1,m=1100;n.innerHTML=`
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
    </div>`;const p=n.querySelector("[data-pdf-scroll]"),l=n.querySelector("[data-pdf-paper]"),b=n.querySelector("[data-pdf-frame]"),u=n.querySelector('[data-pzoom="fit"]'),v=n.querySelector('[data-pzoom="full"]');function g(){if(!l||!b||!n.isConnected)return;const h=(p==null?void 0:p.clientWidth)||n.clientWidth||(window.innerWidth||360)-24,E=Math.max(240,(window.innerWidth||h)-16),k=Math.max(240,o?h:Math.min(h,E)),S=c?1:Math.min(o?.48:1.05,k/d),T=Math.round(d*S),D=Math.round(m*S);b.style.height=`${m}px`,b.style.transform=`scale(${S})`,l.style.width=`${T}px`,l.style.height=`${D}px`,l.style.margin=T<=k?"0 auto":"0",u&&v&&(u.style.background=c?"transparent":"#171022",u.style.color=c?"#334155":"#fff",v.style.background=c?"#171022":"transparent",v.style.color=c?"#fff":"#334155"),s&&s(D)}const f=()=>{var h,E;try{const k=b.contentDocument,S=k==null?void 0:k.querySelector(".sheet");m=Math.max(980,Number(((h=k==null?void 0:k.documentElement)==null?void 0:h.scrollHeight)||0),Number(((E=k==null?void 0:k.body)==null?void 0:E.scrollHeight)||0),Number((S==null?void 0:S.scrollHeight)||0))+10}catch{}g()};b.onload=()=>{var h,E,k;f();try{(k=(E=(h=b.contentDocument)==null?void 0:h.fonts)==null?void 0:E.ready)==null||k.then(()=>f())}catch{}},u&&v&&(u.onclick=()=>{c=!1,g()},v.onclick=()=>{c=!0,g()}),b.srcdoc=e,g();const i=requestAnimationFrame(()=>g()),y=()=>g();return window.addEventListener("resize",y),()=>{cancelAnimationFrame(i),window.removeEventListener("resize",y)}}async function be({html:n,filename:e="invoice.pdf",title:a="Invoice PDF",text:o="",phone:s="",preferWhatsApp:d=!1}){var c,m,p,l;try{N("Generating PDF...");const b=e.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/(\.pdf)?$/i,".pdf"),u=await ba(n);if(!u)throw new Error("Empty PDF output");if(Number(((m=(c=window.NestBooksNative)==null?void 0:c.getBridgeVersion)==null?void 0:m.call(c))||0)>=2&&((p=window.NestBooksNative)!=null&&p.sharePdfBase64)){window.NestBooksNative.sharePdfBase64(u,b,o||"",s||"",!!d);return}try{const g=await ua.writeFile({path:b,data:u,directory:zt.Cache});await pa.share({title:a,text:o,url:g.uri,dialogTitle:d?"Send PDF via WhatsApp":a});return}catch(g){if(/cancel/i.test(String((g==null?void 0:g.message)||"")))return;if((l=window.NestBooksNative)!=null&&l.sharePdfBase64){window.NestBooksNative.sharePdfBase64(u,b,o||"","",!1);return}const f=atob(u),i=new Uint8Array(f.length);for(let k=0;k<f.length;k+=1)i[k]=f.charCodeAt(k);const y=new Blob([i],{type:"application/pdf"}),h=URL.createObjectURL(y),E=document.createElement("a");E.href=h,E.download=b,document.body.appendChild(E),E.click(),E.remove(),setTimeout(()=>URL.revokeObjectURL(h),5e3),d?yt(o||a,s):N(`Saved ${b}`)}}catch(b){N((b==null?void 0:b.message)||"Could not create PDF, sharing text instead"),d&&yt(o||a,s)}}function yt(n,e=""){const a=String(e||"").replace(/\D/g,""),o=a.length===10?`91${a}`:a,s=o?`https://wa.me/${o}?text=${encodeURIComponent(n)}`:`https://wa.me/?text=${encodeURIComponent(n)}`;we(s)}function Pn({to:n="",subject:e="",body:a=""}){const o=`mailto:${encodeURIComponent(n)}?subject=${encodeURIComponent(e)}&body=${encodeURIComponent(a)}`;we(o)}async function je(){try{const n=await ma.getPhoto({quality:75,allowEditing:!1,resultType:qt.DataUrl,source:Fe.Prompt});return{dataBase64:n.dataUrl,filename:`photo_${Date.now()}.${n.format||"jpeg"}`}}catch{return new Promise(n=>{const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var s;const a=(s=e.files)==null?void 0:s[0];if(!a)return n(null);const o=new FileReader;o.onload=()=>n({dataBase64:o.result,filename:a.name}),o.readAsDataURL(a)},e.click()})}}function ze(n,e){if(!e||e==="all")return!0;if(!n)return!1;const a=String(n).slice(0,10),o=Y();return e==="today"?a===o:e==="month"?a.slice(0,7)===o.slice(0,7):e==="30d"?a>=Le(o,-30):!0}function vt({title:n="Select",items:e=[],labelFn:a=c=>c.name||"",subFn:o=()=>"",placeholder:s="Type to search...",onSelect:d}){const c=document.getElementById("nbPickerBackdrop");c&&c.remove();const m=document.createElement("div");m.id="nbPickerBackdrop",m.className="sheet-backdrop",m.style.zIndex="10002",m.innerHTML=`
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
        </button>`).join(""):'<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>',l.querySelectorAll(".nb-pick-item").forEach(i=>{i.onclick=()=>{const y=f[Number(i.dataset.idx)];p(),y&&d&&d(y)}})}b.oninput=v=>u(v.target.value),u(""),setTimeout(()=>b.focus(),50)}const fa=""+new URL("invoices-DssB_l9d.jpg",import.meta.url).href,ya=""+new URL("retail-Dvb5nWPZ.jpg",import.meta.url).href,va=""+new URL("quotation-BU8FAyiV.jpg",import.meta.url).href,ga=""+new URL("einvoice-0ymmk304.jpg",import.meta.url).href,ha=""+new URL("eway-B_r1vq8S.jpg",import.meta.url).href,xa=""+new URL("autosync-D6oP8ala.jpg",import.meta.url).href,wa=""+new URL("proforma-CJyqaClW.jpg",import.meta.url).href,ka=""+new URL("receipts-DB5WGIWJ.jpg",import.meta.url).href,Ba=""+new URL("debitnote-BF1ztRYX.jpg",import.meta.url).href,Sa=""+new URL("creditnote-DRlniikO.jpg",import.meta.url).href,_a=""+new URL("challan-DFh5tCmY.jpg",import.meta.url).href,$a=""+new URL("purchases-CSsUlsIE.jpg",import.meta.url).href,Ia=""+new URL("payments_made-pOw1LoWU.jpg",import.meta.url).href,Ea=""+new URL("digital_sign-C_GkJQ5T.jpg",import.meta.url).href,Aa=""+new URL("inventory-lQeFb7FT.jpg",import.meta.url).href,Na=""+new URL("ledgers-5QfUdc1C.jpg",import.meta.url).href,Ca=""+new URL("reports-BtPhojhE.jpg",import.meta.url).href,Pa=""+new URL("expenses-C03xVR2F.jpg",import.meta.url).href,Ta=""+new URL("job_work-DpOQ6NTx.jpg",import.meta.url).href,Da=""+new URL("pay_shop-PJdK5Yph.jpg",import.meta.url).href,za=""+new URL("pay_tax-DV82636s.jpg",import.meta.url).href,j={invoices:fa,retail:ya,quotation:va,einvoice:ga,eway:ha,autosync:xa,proforma:wa,receipts:ka,debitnote:Ba,creditnote:Sa,challan:_a,purchases:$a,paymentsMade:Ia,digitalSign:Ea,inventory:Aa,ledgers:Na,reports:Ca,expenses:Pa,jobWork:Ta,payShop:Da,payTax:za};function gt(n,e){return`<div class="tile-img-wrap"><img class="tile-img-icon" src="${n}" alt="${e}"></div>`}function It(n,e){return`<div class="primary-img-wrap"><img class="primary-img-icon" src="${n}" alt="${e}"></div>`}function Et(n,e="#EFF6FF",a="#2563EB",o=""){return`<div class="tile-icon ${o}" style="background:${e};color:${a}">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${n}</svg>
  </div>`}const ce={quote:'<path d="M4 4h16v12H7l-3 3V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',wallet:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',headset:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',editBox:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',billPhonePre:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 9l-2 4h4l-2 4"/>',billPhonePost:'<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="12" r="3.5"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.4 1 2.3h6c0-.9.4-1.7 1-2.3A7 7 0 0 0 12 2z"/>',dish:'<path d="M4 10a10 10 0 0 1 10 10"/><path d="M4 15a5 5 0 0 1 5 5"/><path d="M12 12l5-5"/><circle cx="17" cy="7" r="1.5"/>',router:'<rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="14" x2="7" y2="9"/><line x1="17" y1="14" x2="17" y2="9"/><circle cx="8" cy="17" r="1"/><circle cx="12" cy="17" r="1"/>'};function qa(n,{onLoginSuccess:e}){let a="login";async function o(){const s=await pe.getLastIdentifier();n.innerHTML=`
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
      </div>`,document.getElementById("tabLoginBtn").onclick=()=>{a="login",o()},document.getElementById("tabRegBtn").onclick=()=>{a="register",o()},document.getElementById("serverCfgBtn").onclick=()=>Tn(o);const d=document.getElementById("loginForm");d&&(d.onsubmit=async m=>{var l;m.preventDefault();const p=document.getElementById("loginSubmitBtn");p.disabled=!0,p.textContent="Signing in...";try{const b=Object.fromEntries(new FormData(d).entries()),u=await P("/api/auth/login",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});ee.token=u.token,ee.businessId=String(((l=u.user)==null?void 0:l.business_id)||""),await pe.setToken(u.token),await pe.setBusinessId(ee.businessId),await pe.setLastIdentifier(b.identifier),N(`Welcome, ${u.user.name}`),await e()}catch(b){N(b.message)}finally{p.disabled=!1,p.textContent="Sign In to Nest Books"}});const c=document.getElementById("registerForm");c&&(c.onsubmit=async m=>{var l;m.preventDefault();const p=document.getElementById("regSubmitBtn");p.disabled=!0,p.textContent="Creating account...";try{const b=Object.fromEntries(new FormData(c).entries()),u=await P("/api/auth/register",{method:"POST",body:JSON.stringify(b),skipAuthRedirect:!0});ee.token=u.token,ee.businessId=String(((l=u.user)==null?void 0:l.business_id)||""),await pe.setToken(u.token),await pe.setBusinessId(ee.businessId),await pe.setLastIdentifier(b.email||b.mobile),N("Account created"),await e()}catch(b){N(b.message)}finally{p.disabled=!1,p.textContent="Create Nest Books Account"}})}o()}function Tn(n=null){L({title:"Backend Server Connection",html:`
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${r(ee.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${da.map(e=>`<button type="button" class="filter-chip srv-preset" data-url="${r(e.url)}">${r(e.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,onOpen:()=>{const e=document.getElementById("srvUrlInput"),a=document.getElementById("srvPingStatus");document.querySelectorAll(".srv-preset").forEach(o=>{o.onclick=()=>{e.value=o.dataset.url}}),document.getElementById("srvTestBtn").onclick=async()=>{a.textContent="Testing...";try{const o=await ra(e.value);a.innerHTML=`<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${r(o.version||"1.0.0")})</span>`}catch(o){a.innerHTML=`<span style="color:#dc2626;font-weight:700">✕ Failed: ${r(o.message)}</span>`}},document.getElementById("srvSaveBtn").onclick=async()=>{const o=e.value.trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(o))return N("Enter a valid http:// or https:// URL");ee.serverUrl=o,await pe.setServerUrl(o),F(),N("Server URL saved"),n&&n()}}})}function it(n,e="einvoice"){var o,s;const a=((s=(o=n.boot)==null?void 0:o.business)==null?void 0:s.id)||"1";return e==="eway"?`nb_eway_linked_${a}`:`nb_einvoice_linked_${a}`}function Dn(n){try{return!!localStorage.getItem(it(n,"einvoice"))}catch{return!1}}function zn(n){try{return!!localStorage.getItem(it(n,"eway"))}catch{return!1}}function tt(){L({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalHelpCallBtn").onclick=()=>{F(),we(xe.phoneHref)},document.getElementById("portalHelpWaBtn").onclick=()=>{F(),we(xe.whatsappUrl)}}})}function qn(n,{title:e,targetScreen:a}){L({html:`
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
      </div>`,onOpen:()=>{document.getElementById("portalSetupNowBtn").onclick=()=>{F(),n.navigate(a)}}})}function Fn(n){qn(n,{title:"Link your E-invoice account with<br>Nest Books",targetScreen:"einvoice-setup"})}function Rn(n){qn(n,{title:"Link your E-waybill account with<br>Nest Books",targetScreen:"eway-setup"})}function Ft(n,e,a,o){return`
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
    </form>`}function Ln(n,e,a,o,s){document.getElementById("portalBackBtn").onclick=()=>e.back(),document.getElementById("portalHelpBtn").onclick=()=>tt(),n.querySelectorAll(".p-call-help").forEach(d=>{d.onclick=()=>tt()}),n.querySelectorAll(".p-toggle-pass").forEach(d=>{d.onclick=()=>{const c=d.parentElement.querySelector(".p-pass");c&&(c.type=c.type==="password"?"text":"password")}}),n.querySelectorAll(".portal-login-form").forEach(d=>{d.onsubmit=c=>{c.preventDefault();const m=d.querySelector(".p-gstin").value.trim().toUpperCase(),p=d.querySelector(".p-user").value.trim(),l=d.querySelector(".p-pass").value;if(m.length<15)return N("Enter a valid 15-character GSTIN");if(!p||!l)return N("Enter Username and Password");localStorage.setItem(it(e,a),JSON.stringify({gstin:m,username:p,linkedAt:new Date().toISOString()})),N(s),e.navigate(o)}})}function Fa(n,e){var s;const a=((s=e.boot)==null?void 0:s.business)||{};let o={};try{o=JSON.parse(localStorage.getItem(it(e,"einvoice"))||"{}")}catch{o={}}n.innerHTML=`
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
    </div>`,Ln(n,e,"einvoice","module-einvoice","E-Invoice account linked with Nest Books")}function Ra(n,e){var d;const a=((d=e.boot)==null?void 0:d.business)||{};let o={};try{o=JSON.parse(localStorage.getItem(it(e,"eway"))||"{}")}catch{o={}}const s=[["🚚","Create E-Waybill Instantly","#eff6ff"],["🔄","Easy Connect with E-Invoice & E-Way Bill","#eef2ff"],["✅","Smart Error Validations E-waybill","#ecfdf5"],["🚘","Easily Update Part B","#f1f5f9","CG 04 RE 8292"],["📅","Easily Extend Validity","#fef3c7"]];n.innerHTML=`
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
    </div>`,Ln(n,e,"eway","module-eway-bill","E-Waybill account linked with Nest Books")}function On(n=""){return`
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
          ${On()}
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
    </div>`,document.getElementById("bcSyncBackBtn").onclick=()=>e.back(),document.getElementById("bcSyncHelpBtn").onclick=()=>tt(),document.getElementById("bcSetupNowBtn").onclick=()=>e.navigate("autosync-integration")}function Oa(n,e){var m,p;const a=((m=e.boot)==null?void 0:m.business)||{},o=((p=e.boot)==null?void 0:p.current_user)||{},s=a.phone||o.mobile||o.email||"Business Account";n.innerHTML=`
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
          ${On("For Business")}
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
    </div>`,document.getElementById("bcIntBackBtn").onclick=()=>e.back(),document.getElementById("bcIntHelpBtn").onclick=()=>tt(),document.getElementById("bcTermsLink").onclick=l=>{l.preventDefault(),l.stopPropagation(),L({title:"Bharat Connect Terms & Conditions",html:'<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>',onOpen:()=>{document.getElementById("bcTermsOkBtn").onclick=()=>F()}})};const d=document.getElementById("bcAgreeChk"),c=document.getElementById("bcProceedBtn");d.onchange=()=>{c.disabled=!d.checked,c.style.opacity=d.checked?"1":"0.55"},c.onclick=async()=>{if(d.checked){c.disabled=!0,c.textContent="Connecting...";try{await P("/api/tax-settings",{method:"PUT",body:JSON.stringify({invoice_autosync:!0})}),await e.reloadBoot(),N("Bharat Connect Autosync enabled"),e.navigate("tax-settings")}catch(l){N(l.message||"Could not enable Autosync"),c.disabled=!1,c.textContent="Proceed"}}}}async function fn(n,e){var m;const a=((m=e.boot)==null?void 0:m.business)||{},o=!!(a.gstin||"").trim(),s=[{label:"e-Invoice",screen:"module-einvoice",img:j.einvoice},{label:"e-Way Bills",screen:"module-eway-bill",img:j.eway},{label:"Autosync Invoice",screen:"autosync-sync",img:j.autosync,badge:"New"},{label:"Proforma Invoices",screen:"module-proforma",img:j.proforma},{label:"Payment Receipts",screen:"payment-receipts",img:j.receipts},{label:"Debit Notes",screen:"module-debit-notes",img:j.debitnote},{label:"Credit Notes",screen:"module-credit-notes",img:j.creditnote},{label:"Delivery Challans",screen:"module-delivery-challans",img:j.challan}],d=[{label:"Purchases",screen:"purchases",img:j.purchases},{label:"Payments Made",screen:"payments-made",img:j.paymentsMade},{label:"Digital Signature",screen:"digital-signature",img:j.digitalSign,badge:"New"},{label:"Inventory",screen:"inventory",img:j.inventory},{label:"Ledgers",screen:"ledgers",img:j.ledgers},{label:"Reports",screen:"reports",img:j.reports},{label:"Expenses",screen:"expenses",img:j.expenses},{label:"Job Work",screen:"module-job-work",img:j.jobWork,badge:"New"}];n.innerHTML=`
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
          ${It(j.invoices,"Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${It(j.retail,"Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${It(j.quotation,"Quotation")}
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
  `;const c=(p,l)=>{const b=n.querySelector(`#${p}`)||document.getElementById(p);b&&(b.onclick=l)};c("openDrawerBtn",()=>e.openDrawer()),c("openCompanySwitchBtn",()=>ht(e)),c("topCreateInvBtn",()=>e.navigate("invoice-create")),c("fabCreateInvBtn",()=>e.navigate("invoice-create")),c("homeApplyLoanBtn",()=>L({title:"Nest Books Capital",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Apply for working capital, salary advance, or small business loans with 100% digital verification.</p>
      <form id="loanReqForm">
        <div class="field"><label>Required Loan Amount (₹)</label><input class="input" type="number" name="amount" placeholder="e.g. 200000" required></div>
        <div class="field"><label>Business Contact Number</label><input class="input" type="tel" name="phone" value="${r(a.phone||"")}" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Request Callback</button>
      </form>`,onOpen:()=>{const p=document.getElementById("loanReqForm");p&&(p.onsubmit=l=>{l.preventDefault(),F(),N("Loan callback request submitted")})}})),n.querySelectorAll("[data-nav]").forEach(p=>{p.onclick=()=>{const l=p.dataset.nav;if(l==="module-einvoice"&&!Dn(e)){Fn(e);return}if(l==="module-eway-bill"&&!zn(e)){Rn(e);return}e.navigate(l)}})}function Ma(n,e){const a=[{title:"Sales & Invoicing",items:[["Tax Invoices","invoices",j.invoices],["Retail Invoices","retail",j.retail],["Quotations","quotations",j.quotation],["Proforma Invoices","module-proforma",j.proforma],["Delivery Challans","module-delivery-challans",j.challan],["Payment Receipts","payment-receipts",j.receipts],["Credit Notes","module-credit-notes",j.creditnote],["Sales Debit Notes","module-sales-debit-note",j.debitnote],["Sales Orders","sales-orders",j.invoices],["e-Invoice","module-einvoice",j.einvoice],["e-Way Bills","module-eway-bill",j.eway],["Export Invoices","module-export-invoice",j.proforma],["Recurring Invoices","module-recurring-invoices",j.autosync],["Refund Vouchers","module-refund-vouchers",j.receipts]]},{title:"Purchases & Expenses",items:[["Purchase Invoices","purchases",j.purchases],["Purchase Orders","purchase-orders",j.purchases],["Debit Notes","module-debit-notes",j.debitnote],["Payments Made","payments-made",j.paymentsMade],["Vendor Refunds","vendor-refund-vouchers",j.paymentsMade],["Expenses","expenses",j.expenses]]},{title:"Inventory, Masters & Finance",items:[["Business Overview","dashboard",j.reports],["Inventory & Stock","inventory",j.inventory],["Party Ledgers","ledgers",j.ledgers],["Masters (Party & Item)","masters",j.retail],["Banking & Cash","banking",j.expenses],["Accounting","accounting",j.ledgers],["Financial Reports","reports",j.reports],["Job Work","module-job-work",j.jobWork],["Digital Signature","digital-signature",j.digitalSign],["Manage Staff","staff",j.paymentsMade],["GST Filing","gst-filing",j.einvoice],["Restore Deleted Docs","restore-deleted",j.autosync]]}];n.innerHTML=`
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
  `,document.getElementById("backAllModBtn").onclick=()=>e.back(),n.querySelectorAll("[data-nav]").forEach(o=>{o.onclick=()=>{const s=o.dataset.nav;if(s==="module-einvoice"&&!Dn(e)){Fn(e);return}if(s==="module-eway-bill"&&!zn(e)){Rn(e);return}e.navigate(s)}})}function ht(n){var o,s,d;const e=((o=n.boot)==null?void 0:o.businesses)||[],a=(d=(s=n.boot)==null?void 0:s.business)==null?void 0:d.id;L({title:"Switch or Add Business",html:`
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
            <div class="field"><label>State</label><select class="select" name="state">${$e.map(c=>`<option ${c==="Maharashtra"?"selected":""}>${r(c)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,onOpen:()=>{document.querySelectorAll(".switch-biz-row").forEach(m=>{m.onclick=async()=>{const p=Number(m.dataset.id);await P("/api/auth/switch-business",{method:"POST",body:JSON.stringify({business_id:p})}).catch(()=>{}),ee.businessId=String(p),await pe.setBusinessId(ee.businessId),F(),N("Switched active business"),await n.reloadBoot(),n.rerender()}});const c=document.getElementById("addCompanyForm");c&&(c.onsubmit=async m=>{m.preventDefault();const p=Object.fromEntries(new FormData(c).entries()),l=await P("/api/businesses",{method:"POST",body:JSON.stringify(p)});ee.businessId=String(l.id),await pe.setBusinessId(ee.businessId),F(),N("New business created"),await n.reloadBoot(),n.rerender()})}})}async function ja(n,e){let a="fy",o="sales",s="2026-04-01",d=Y();function c(b){a=b;const u=Y();b==="month"?(s=`${u.slice(0,7)}-01`,d=u):b==="30d"?(s=Le(u,-30),d=u):(s="2026-04-01",d=u),m()}async function m(){n.innerHTML=`
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${ie(4)}</div>`,document.getElementById("dashBackBtn").onclick=()=>e.back();try{const b=await P(`/api/dashboard?from=${encodeURIComponent(s)}&to=${encodeURIComponent(d)}`),u=b.kpis||{},v=b.trend||[];l(b,u,v)}catch(b){N(b.message)}}function p(b,u){const v=b.map(E=>Number(E[u]||0)),g=Math.max(1,...v),f=320,i=130,y=Math.max(12,Math.floor((f-24)/Math.max(1,b.length))-6),h=b.map((E,k)=>{const S=14+k*((f-28)/Math.max(1,b.length)),T=Math.max(3,Number(E[u]||0)/g*86),D=98-T,I=u==="sales"?"#f5c518":u==="purchases"?"#2563eb":u==="collections"?"#16a34a":"#ea580c";return`<rect x="${S.toFixed(1)}" y="${D.toFixed(1)}" width="${y}" height="${T.toFixed(1)}" rx="4" fill="${I}" />
              <text x="${(S+y/2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${r((E.ym||"").slice(2))}</text>`}).join("");return`<svg viewBox="0 0 ${f} ${i}" style="width:100%;height:140px;display:block">${h}</svg>`}function l(b,u,v){const g=b.outstanding_receivables||[],f=b.outstanding_payables||[],i=v.reduce((k,S)=>k+Number(S.sales||0),0),y=v.reduce((k,S)=>k+Number(S.purchases||0),0),h=v.reduce((k,S)=>k+Number(S.collections||0),0),E=v.reduce((k,S)=>k+Number(S.expenses||0),0);n.innerHTML=`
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
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${dt(u.expenses??E)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales","purchases","collections","expenses"].map(k=>`<button type="button" class="filter-chip ${o===k?"active":""}" data-trend="${k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join("")}
          </div>
          ${v.length?p(v,o):'<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${g.length})</h2>
          ${g.length?g.slice(0,6).map(k=>`
            <div class="list-row">
              <div><div class="fw-700">${r(k.customer_name||k.number)}</div><div class="text-xs muted">${r(k.number)} · Due ${Q(k.due_date)}</div></div>
              <strong style="color:#16a34a">${q(k.balance??k.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All customer invoices settled.</div>'}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${f.length})</h2>
          ${f.length?f.slice(0,6).map(k=>`
            <div class="list-row">
              <div><div class="fw-700">${r(k.supplier_name||k.number)}</div><div class="text-xs muted">${r(k.number)} · ${Q(k.purchase_date)}</div></div>
              <strong style="color:#dc2626">${q(k.balance??k.grand_total)}</strong>
            </div>
          `).join(""):'<div class="muted text-sm">All supplier bills settled.</div>'}
        </section>
      </div>`,document.getElementById("dashBackBtn").onclick=()=>e.back(),document.getElementById("dashRefreshBtn").onclick=m,n.querySelectorAll("[data-range]").forEach(k=>{k.onclick=()=>c(k.dataset.range)}),n.querySelectorAll("[data-trend]").forEach(k=>{k.onclick=()=>{o=k.dataset.trend,l(b,u,v)}})}m()}async function Ua(n,e){let a="overview";async function o(){n.innerHTML=`
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
        </div>
      </div>
      <div class="page-body">${ie(4)}</div>`;try{const[d,c,m,p]=await Promise.all([P("/api/payments"),P("/api/invoices"),P("/api/purchases"),P("/api/dashboard")]);s(d,c,m,p)}catch(d){N(d.message)}}function s(d,c,m,p){var z,C,R;const l=((z=e.boot)==null?void 0:z.business)||{},b=d.filter(A=>A.party_type==="customer"),u=d.filter(A=>A.party_type==="supplier"),v=c.filter(A=>Number(A.grand_total)>Number(A.paid_amount||0)&&A.status!=="Cancelled"),g=m.filter(A=>Number(A.grand_total)>Number(A.paid_amount||0)),f=b.reduce((A,O)=>A+Number(O.amount||0),0),i=u.reduce((A,O)=>A+Number(O.amount||0),0),y=Number(((C=p==null?void 0:p.kpis)==null?void 0:C.gst_payable)??((R=p==null?void 0:p.cards)==null?void 0:R.gstToPay)??0),h=[["Credit Card Bill...","Business Card Bill",ce.wallet],["Mobile Prepaid","Prepaid Plans",ce.billPhonePre],["Mobile Postpaid","Monthly Postpaid",ce.billPhonePost],["FASTag","Fleet Tolls",ce.truck],["Electricity","Office Power Utility",ce.bulb],["Insurance (Health /...","Business & Health Cover",ce.shield],["DTH","TV Services",ce.dish],["Broadband Postpaid","Internet / Leased Line",ce.router]];n.innerHTML=`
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
              <img src="${j.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${q(y)}</div>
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
              ${h.map(([A,O,G])=>`
                <button type="button" class="action-tile bbps-tile" data-service="${r(A)}" data-desc="${r(O)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${G}</svg>
                  </div>
                  <span class="tile-label">${r(A)}</span>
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

        ${a==="history"?`
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip active" data-tab="history">History (${d.length})</button>
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${v.length+g.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${d.length?d.map(A=>`
              <div class="list-row">
                <div>
                  <div class="fw-700">${r(A.party_name||"-")} <span class="chip ${A.party_type==="customer"?"chip-paid":"chip-unpaid"}">${A.party_type==="customer"?"Collection":"Paid Out"}</span></div>
                  <div class="text-xs muted">${Q(A.payment_date)} · ${r(A.payment_mode||A.mode||"Bank")} ${A.reference?`· Ref: ${r(A.reference)}`:""}</div>
                </div>
                <strong style="color:${A.party_type==="customer"?"#16a34a":"#dc2626"}">${q(A.amount)}</strong>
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
            ${v.length?v.map(A=>{const O=Number(A.grand_total)-Number(A.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${r(A.customer_name)}</div>
                    <div class="text-xs muted">${r(A.number)} · Total ${q(A.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${q(O)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${A.id}" data-cid="${A.customer_id}" data-due="${O}">Record ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending customer invoices.</div>'}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${g.length})</h2>
            ${g.length?g.map(A=>{const O=Number(A.grand_total)-Number(A.paid_amount||0);return`
                <div class="list-row">
                  <div>
                    <div class="fw-700">${r(A.supplier_name)}</div>
                    <div class="text-xs muted">${r(A.number)} · ${Q(A.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${q(O)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${A.supplier_id}" data-due="${O}" data-id="${A.id}">Pay ›</button>
                  </div>
                </div>`}).join(""):'<div class="muted text-sm">No pending supplier bills.</div>'}
          </section>
        `:""}
      </div>`,document.getElementById("payAddBtn").onclick=()=>Pe("customer",{},o,e);const E=document.getElementById("payProfileBtn");E&&(E.onclick=()=>e.switchTab("settings")),n.querySelectorAll("[data-tab]").forEach(A=>{A.onclick=()=>{a=A.dataset.tab,s(d,c,m,p)}});const k=document.getElementById("openPayHistoryTab");k&&(k.onclick=()=>{a="history",s(d,c,m,p)});const S=document.getElementById("actBizPayBtn");S&&(S.onclick=()=>Pe("supplier",{},o,e));const T=document.getElementById("actCollectBtn");T&&(T.onclick=()=>Pe("customer",{},o,e));const D=document.getElementById("actPayLinkBtn");D&&(D.onclick=()=>Ha(l,v));const I=document.getElementById("actTaxBtn");I&&(I.onclick=()=>e.navigate("gst-filing"));const x=document.getElementById("promoCreateInvBtn");x&&(x.onclick=()=>e.navigate("invoice-create"));const w=(A,O)=>{L({title:`${A} — Setup Required`,center:!0,html:`
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${r(A)} (${r(O)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`})},B=document.getElementById("bbpsFeeInfoBtn");B&&(B.onclick=()=>w("Recharge & Utility Bills","Bharat Connect / BBPS Gateway")),n.querySelectorAll(".bbps-tile").forEach(A=>{A.onclick=()=>w(A.dataset.service,A.dataset.desc)}),n.querySelectorAll(".rec-inv-btn").forEach(A=>{A.onclick=()=>Pe("customer",{party_id:A.dataset.cid,document_id:A.dataset.id,amount:A.dataset.due},o,e)}),n.querySelectorAll(".pay-sup-btn").forEach(A=>{A.onclick=()=>Pe("supplier",{party_id:A.dataset.sid,document_id:A.dataset.id,amount:A.dataset.due},o,e)})}o()}function Pe(n,e={},a,o){var d,c;const s=n==="customer"?((d=o.boot)==null?void 0:d.customers)||[]:((c=o.boot)==null?void 0:c.suppliers)||[];L({title:n==="customer"?"Record Customer Collection":"Record Supplier Payment",html:`
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${n==="customer"?"Customer":"Supplier"}</label>
          <select class="select" name="party_id" required>
            ${s.map(m=>`<option value="${m.id}" ${String(m.id)===String(e.party_id||"")?"selected":""}>${r(m.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${r(e.amount||"")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${Y()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,onOpen:()=>{const m=document.getElementById("nbRecordPayForm");m.onsubmit=async p=>{p.preventDefault();const l=Object.fromEntries(new FormData(m).entries());l.party_type=n,e.document_id&&(l.document_id=Number(e.document_id)),await P("/api/payments",{method:"POST",body:JSON.stringify(l)}),F(),N("Payment saved & synced"),a&&a()}}})}function Ha(n,e){const a=(n.upi_id||"").trim();L({title:"Share UPI Payment Request",html:a?`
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
    `,onOpen:()=>{const o=document.getElementById("closeUpiMissing");if(o){o.onclick=F;return}const s=document.getElementById("upiInvSel"),d=document.getElementById("upiAmtInput");s.onchange=()=>{s.value&&(d.value=Number(s.value).toFixed(2))};const c=()=>{const m=Number(d.value||0).toFixed(2);return`upi://pay?pa=${encodeURIComponent(a)}&pn=${encodeURIComponent(n.name||"Nest Books")}&am=${m}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`};document.getElementById("upiWaBtn").onclick=()=>{if(!d.value)return N("Enter amount");const m=c();yt(`Hello, please pay ₹${d.value} to ${n.name} via UPI ID ${a}.
UPI Link: ${m}`)},document.getElementById("upiOpenBtn").onclick=()=>{if(!d.value)return N("Enter amount");we(c())}}})}const ct={"Jammu and Kashmir":"01","Himachal Pradesh":"02",Punjab:"03",Chandigarh:"04",Uttarakhand:"05",Haryana:"06",Delhi:"07",Rajasthan:"08","Uttar Pradesh":"09",Bihar:"10",Sikkim:"11","Arunachal Pradesh":"12",Nagaland:"13",Manipur:"14",Mizoram:"15",Tripura:"16",Meghalaya:"17",Assam:"18","West Bengal":"19",Jharkhand:"20",Odisha:"21",Chhattisgarh:"22","Madhya Pradesh":"23",Gujarat:"24","Dadra and Nagar Haveli and Daman and Diu":"26",Maharashtra:"27",Karnataka:"29",Goa:"30",Lakshadweep:"31",Kerala:"32","Tamil Nadu":"33",Puducherry:"34","Andaman and Nicobar Islands":"35",Telangana:"36","Andhra Pradesh":"37","Andhra Pradesh (New)":"37",Ladakh:"38"};function ae(n="",e=""){const a=String(e||"").trim().toUpperCase();if(/^\d{2}[A-Z0-9]{13}$/i.test(a)||/^\d{2}[A-Z]{5}/.test(a))return a.slice(0,2);const o=String(n||"").trim();if(!o)return"";if(ct[o])return ct[o];const s=o.replace(/\s*\(New\)$/i,"").trim(),d=Object.keys(ct).find(c=>c.toLowerCase()===o.toLowerCase()||c.toLowerCase()===s.toLowerCase());return d?ct[d]:""}function Ga(n=""){const e=String(n||"").trim().toUpperCase();return!e||/^(URP|UNREGISTERED)$/i.test(e)?!0:/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(e)}function Wa(n=""){const e=String(n||"").trim();return e?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e):!0}function Va(n=""){const e=String(n||"").replace(/\D/g,"");return e?e.length>=9&&e.length<=15:!0}function Ja(n=""){const e=String(n||"").trim();return e?/^\d{6}$/.test(e):!0}function Ht(n=""){const e=String(n||"").trim().toUpperCase();return e?/^[A-Z]{4}0[A-Z0-9]{6}$/.test(e):!0}function Mn(n={}){const e=[];return String(n.name||"").trim()||e.push("Company Name is required"),Wa(n.email)||e.push("Enter a valid Email address"),Va(n.phone)||e.push("Enter a valid Mobile Number"),Ja(n.pincode)||e.push("Pincode must be 6 digits"),Ga(n.gstin)||e.push("GSTIN format looks invalid (15 characters, e.g. 37EHFPK1342K1Z9)"),Ht(n.bank_ifsc)||e.push("IFSC format looks invalid (11 characters, e.g. UTIB0004121)"),e}function Gt({bank_account_holder:n="",bank_account_number:e="",bank_ifsc:a="",bank_name:o="",bank_branch:s=""}={}){const d=[];return n&&d.push(`Holder: ${n.trim()}`),e&&d.push(`Account: ${e.trim()}`),a&&d.push(`IFSC: ${a.trim().toUpperCase()}`),o&&d.push(`Bank: ${o.trim()}`),s&&d.push(`Branch: ${s.trim()}`),d.join(`
`)}function Te(n={}){const e=n.bank_details||n.bank||"",a=typeof e=="object"?"":String(e||""),o=s=>{const d=a.match(s);return d?d[1].trim():""};return{bank_account_holder:n.bank_account_holder||(typeof e=="object"?e.holder||"":o(/(?:Account\s*)?Holder(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||n.name||"",bank_account_number:n.bank_account_number||(typeof e=="object"?e.account_no||e.acc||"":o(/(?:Bank\s*)?(?:A\/C|Account(?:\s*No\.?| Number)?|Acc)[:\s-]+([A-Z0-9]+)/i))||"",bank_ifsc:n.bank_ifsc||(typeof e=="object"?e.ifsc||"":o(/(?:Bank\s*)?IFSC(?:\s*Code)?[:\s-]+([A-Z0-9]{11})/i))||"",bank_name:n.bank_name||(typeof e=="object"?e.bank_name||e.bank||"":o(/Bank(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||"",bank_branch:n.bank_branch||(typeof e=="object"?e.branch||"":o(/(?:Bank\s*)?Branch(?:\s*Name)?[:\s-]+([^\n,|]+)/i))||""}}const yn=`
@font-face {
  font-family: "DejaVu Sans";
  font-weight: 100 500;
  font-style: normal;
  font-display: block;
  src: url(data:font/woff2;base64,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) format("woff2");
}
@font-face {
  font-family: "DejaVu Sans";
  font-weight: 600 900;
  font-style: normal;
  font-display: block;
  src: url(data:font/woff2;base64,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) format("woff2");
}
`;function vn(n){const e=Math.round(Math.abs(Number(n||0)));if(e===0)return"Zero Rupees Only";const a=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],o=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],s=u=>u<20?a[u]:`${o[Math.floor(u/10)]}${u%10?" "+a[u%10]:""}`,d=u=>{const v=Math.floor(u/100),g=u%100;return`${v?a[v]+" Hundred":""}${v&&g?" ":""}${g?s(g):""}`.trim()};let c=[];const m=Math.floor(e/1e7),p=Math.floor(e%1e7/1e5),l=Math.floor(e%1e5/1e3),b=e%1e3;return m&&c.push(`${s(m)} Crore`),p&&c.push(`${s(p)} Lakh`),l&&c.push(`${s(l)} Thousand`),b&&c.push(d(b)),`${c.join(" ")} Rupees Only`}function Ke(n){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(n||0))}function ve(n){return new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n||0))}function Qa(n){const e=Number(n||0),a=Math.round(e*100)%10!==0;return new Intl.NumberFormat("en-IN",{minimumFractionDigits:a?2:1,maximumFractionDigits:2}).format(e)}function At(n=""){return String(n||"").replace(/\s+/g," ").replace(/^((?:m\/s\.?\s*){2,})/i,"M/S. ").trim()}function Rt(n=""){return String(n||"").replace(/,{2,}/g,", ").replace(/\s*,\s*/g,", ").replace(/\s+/g," ").replace(/^,\s*/g,"").trim()}function Za(n="",e="",a="",o=""){const s=Rt(n),d=s.toLowerCase(),c=[];return e&&!d.includes(String(e).trim().toLowerCase())&&c.push(String(e).trim()),a&&!d.includes(String(a).replace(/\s*\(New\)$/i,"").trim().toLowerCase())&&c.push(String(a).trim()),o&&!d.includes(String(o).trim())&&c.push(String(o).trim()),[s.replace(/,\s*$/,""),...c].filter(Boolean).join(", ")}function Ya(n={},e={},a={}){const s=(n.bank_account_holder||n.bank_account_number||n.bank_ifsc||n.bank_name||n.bank_branch?Te({...e,...n}):null)||Te(a.bank?{...e,bank_details:a.bank}:e);return{holder:s.bank_account_holder||e.name||"-",acc:s.bank_account_number||"-",ifsc:s.bank_ifsc||"-",bank:s.bank_name||"-",branch:s.bank_branch||"-"}}const Lt={show_bank_upi:!0,show_signature:!0,show_terms:!0,opt_export:!0,opt_transport:!0,opt_other:!0,opt_additional:!0,doc_receive_payment:!0,doc_cash_discount:!0,doc_additional_charges:!0,doc_round_off:!0,doc_party_balance:!1,doc_party_limit:!1,doc_auto_eway:!1,doc_tcs:!1,doc_tax_inclusive:!1,doc_notes:!1,receiver_signature:!1,show_business_slogan:!1,business_slogan:"Thank you for doing business with us",show_bottom_slogan:!1,bottom_slogan:"Thank you for your business",show_header:!0,show_copy_box:!0,show_watermark:!1,watermark:"ORIGINAL"};function Wt(){try{const n=JSON.parse(localStorage.getItem("nb_invoice_settings")||"{}");return{...Lt,...n}}catch{return{...Lt}}}function gn(n={}){const e={...Wt(),...n};try{localStorage.setItem("nb_invoice_settings",JSON.stringify(e))}catch{}return e}const St=[{key:"Classic",label:"Classic (Ref)",hdrBg:"#dbeafe",boxBdr:"1px solid #1e293b",previewLbl:"TAX INVOICE"},{key:"Clean",label:"Clean",hdrBg:"#fff",boxBdr:"none",previewLbl:"CLEAN"},{key:"Tally",label:"Tally",hdrBg:"#fff",boxBdr:"1px solid #111827",previewLbl:"TALLY GRID"},{key:"Detailed",label:"Detailed",hdrBg:"#dbeafe",boxBdr:"1px solid #1e3a8a",previewLbl:"DETAILED"}];function Vt(n=""){const e=String(n||"").trim().toLowerCase();return e==="clean"||e==="modern"?"Clean":e==="tally"||e==="latest"?"Tally":e==="detailed"?"Detailed":e==="minimal"?"Minimal":"Classic"}function Jt(n="Tax Invoice"){const e=String(n||"").toLowerCase();return e.includes("credit note")||e.includes("sales return")?"nb_cn_template":e.includes("purchase invoice")||e.includes("bill of supply")?"nb_pur_template":e.includes("quotation")?"nb_quotation_template":e.includes("debit note")||e.includes("purchase return")?"nb_dn_template":e.includes("challan")?"nb_dc_template":"nb_invoice_template"}function jn(){try{localStorage.getItem("nb_v13_tpl_init")||(localStorage.setItem("nb_invoice_template","Classic"),localStorage.setItem("nb_v13_tpl_init","1"))}catch{}}function ot(n="Tax Invoice"){jn();try{const e=Jt(n),a=localStorage.getItem(e)||localStorage.getItem("nb_invoice_template")||"Classic";return Vt(a)}catch{return"Classic"}}function _t(n="Tax Invoice",e="Classic"){jn();const a=Vt(e);try{const o=Jt(n);localStorage.setItem(o,a),o==="nb_invoice_template"&&localStorage.setItem("nb_invoice_template",a)}catch{}return a}function Ka(){try{localStorage.removeItem("nb_invoice_settings")}catch{}return{...Lt}}function re(n,e={},a="Tax Invoice",o=""){var tn;const s=Wt(),c=(o?Vt(o):ot(a)).toLowerCase(),m=Re(e.logo_url),p=Re(n.signature_url||""),l=n.items||[],b=Number(n.igst_total||0)>0,u=l.reduce((ne,_e)=>ne+Number(_e.quantity||0),0),v=Number(n.cgst_total||0)+Number(n.sgst_total||0)+Number(n.igst_total||0),g=typeof n.extra_details=="object"&&n.extra_details?n.extra_details:(()=>{try{return typeof n.extra_details=="string"&&n.extra_details?JSON.parse(n.extra_details):{}}catch{return{}}})(),f=Ya(n,e,g),i=n.seller_state||e.state||"",y=n.seller_state_code||e.state_code||ae(i,e.gstin)||"-",h=n.billing_state||n.place_of_supply||n.customer_state||i||"",E=n.billing_state_code||n.place_of_supply_code||ae(h,n.customer_gstin)||"-",k=n.same_as_billing!==void 0?Number(n.same_as_billing)!==0:!0,S=At(!k&&n.consignee_name?n.consignee_name:n.customer_name||"-"),T=!k&&n.consignee_gstin!==void 0?n.consignee_gstin||"":n.customer_gstin||"",D=!k&&n.consignee_state?n.consignee_state:h,I=!k&&n.consignee_state_code?n.consignee_state_code:ae(D,T)||E,x=n.reverse_charge??g.reverse_charge??"No",w=n.challan_no??g.challan_no??"",B=n.vehicle_no??g.vehicle_no??"",z=n.supply_date||g.supply_date||n.invoice_date||n.quotation_date||"",C=n.place_of_supply||"",R=At(e.name||"Nest Books Business"),A=Za(e.address||"",e.city||"",e.state||"",e.pincode||""),O=At(n.customer_name||"-"),G=Rt(n.billing_address||n.customer_address||"")||"-",$=k?G:Rt(n.shipping_address||n.customer_shipping_address||n.billing_address||n.customer_address||"")||"-",_=n.terms_conditions||e.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,M=String(_).split(/\r?\n/).filter(Boolean).map(ne=>`<div>${r(ne)}</div>`).join(""),V=Math.max(0,8-l.length),J=l.map((ne,_e)=>{const Ne=Number(ne.quantity||0),st=Number(ne.rate||0),Ce=Number(ne.gst_rate||0),qe=Number(ne.taxable_amount??Ne*st),Ge=Number(ne.cgst??(b?0:qe*Ce/200)),We=Number(ne.sgst??(b?0:qe*Ce/200)),ue=Number(ne.igst??(b?qe*Ce/100:0)),$t=Number(ne.total??qe+Ge+We+ue);return`
      <tr>
        <td class="c">${_e+1}</td>
        <td class="prod-cell">${r(ne.product_name||ne.description||"Item")}${ne.description&&ne.product_name&&ne.description!==ne.product_name?`<br><span class="muted">${r(ne.description)}</span>`:""}</td>
        <td class="c">${r(ne.hsn_sac||"-")}</td>
        <td class="r num">${Ke(Ne)}</td>
        <td class="c">${r(ne.unit||"PCS")}</td>
        <td class="r num">${Qa(st)}</td>
        <td class="r num">${ve(qe)}</td>
        ${b?`
          <td class="c num">${Ce.toFixed(2)}%</td>
          <td class="r num">${ve(ue)}</td>
        `:`
          <td class="c num">${(Ce/2).toFixed(2)}%</td>
          <td class="r num">${ve(Ge)}</td>
          <td class="c num">${(Ce/2).toFixed(2)}%</td>
          <td class="r num">${ve(We)}</td>
        `}
        <td class="r num"><strong>${ve($t)}</strong></td>
      </tr>`}).join("")+Array.from({length:V}).map(()=>`
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${b?"<td></td><td></td>":"<td></td><td></td><td></td><td></td>"}
      <td></td>
    </tr>`).join(""),W=c==="tally",X=c==="clean",U=c==="detailed",te=c==="minimal";if((a==="Delivery Challan"||a==="Inward Delivery Challan")&&!W&&!X&&!U&&!te){const ne=l.map((ue,$t)=>{const nn=Number(ue.quantity||0),an=Number(ue.rate||0),on=Number(ue.taxable_amount??nn*an),Wn=Number(ue.total??on);return`
        <tr>
          <td class="c">${$t+1}</td>
          <td><strong>${r(ue.product_name||ue.description||"Item")}</strong>${ue.description&&ue.product_name&&ue.description!==ue.product_name?`<br><span class="muted">${r(ue.description)}</span>`:""}</td>
          <td class="c">${Ke(nn)}</td>
          <td class="c">${r(ue.unit||"")}</td>
          <td class="r">${ve(an)}</td>
          <td class="r">${ve(on)}</td>
          <td class="r"><strong>${ve(Wn)}</strong></td>
        </tr>`}).join(""),_e=Math.max(0,12-l.length),Ne=Array.from({length:_e}).map(()=>`
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join(""),st=a.toUpperCase(),Ce=a==="Inward Delivery Challan"?"Inward Delivery Challan Number":"Delivery Challan Number",qe=a==="Inward Delivery Challan"?"Inward Delivery Challan Date":"Delivery Challan Date",Ge=Number(n.taxable_total??n.grand_total??0),We=Number(n.grand_total??Ge);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${r(a)} - ${r(n.number||"")}</title>
      <style>
        ${yn}
        @page { size: A4 portrait; margin: 8mm; }
        * { box-sizing: border-box; font-family: "DejaVu Sans", Arial, Helvetica, sans-serif; }
        html, body { background: #fff; margin: 0; padding: 0; width: 100%; font-family: "DejaVu Sans", Arial, Helvetica, sans-serif; }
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
          <div class="hdr-name">${r(R)}</div>
          <div class="hdr-sub">${r(A||i||"")}</div>
          <div class="hdr-contact">${e.phone?`Mobile: ${r(e.phone)}`:""}${e.email?` &nbsp;|&nbsp; Email: ${r(e.email)}`:""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${r(st)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${Ce}</span><strong>${r(n.number||"1")}</strong></div>
          <div class="meta-row"><span>${qe}</span><strong style="white-space:nowrap">${Q(n.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${r(i||"-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${r(O==="-"?"Cash Sale":O)}</div>
          ${G!=="-"?`<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${r(G)}</div>`:""}
          <span class="state-pill">State Code : ${r(E)}</span>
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
            <tbody>${ne}${Ne}</tbody>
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
              <div style="font-weight:700">${r(vn(We))}</div>
            </div>
            ${s.show_terms?`<div class="terms-box"><div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>${M}</div>`:""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${ve(Ge)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${ve(We)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${r(R)}</div>
              </div>
              ${s.show_signature&&n.include_signature!==0&&p?`<img src="${r(p)}" alt="Signature" style="max-height:42px;margin:4px auto">`:'<div style="height:36px"></div>'}
              <div><div class="sig-line"></div><div>Authorised Signatory</div></div>
            </div>
          </div>
        </div>
      </div>
    </body></html>`}const de=W?"#f8fafc":"#cfe2f3",K=X||te?"#cbd5e1":"#111827",he=b?`<colgroup>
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
    ${yn}
    @page { size: A4 portrait; margin: 8mm; }
    * { box-sizing: border-box; font-family: "DejaVu Sans", Arial, Helvetica, sans-serif; }
    html, body { background: #fff; margin: 0; padding: 0; width: 100%; font-family: "DejaVu Sans", Arial, Helvetica, sans-serif; }
    body { color: #0f172a; padding: 14px; font-size: 10.5px; line-height: 1.38; -webkit-print-color-adjust: exact; print-color-adjust: exact; -webkit-font-smoothing: antialiased; }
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
    .copy-box { position: absolute; right: 0; top: 0; bottom: 0; width: 156px; border-left: 1.2px solid ${K}; background: ${W?"#fff":"#f4f8fc"}; font-size: 9px; display: flex; flex-direction: column; }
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
    .kv-k { width: 104px; flex-shrink: 0; white-space: nowrap; color: #111827; font-weight: 400; }
    .kv-k.narrow { width: 58px; }
    .kv-sep { width: 10px; flex-shrink: 0; text-align: center; font-weight: 400; color: #111827; }
    .kv-v { flex: 1; min-width: 0; font-weight: 400; color: #0f172a; word-break: break-word; overflow-wrap: anywhere; }
    .state-split { display: flex; align-items: stretch; justify-content: space-between; margin: 2px -8px -6px 0; min-height: 28px; }
    .state-main { flex: 1; display: flex; align-items: flex-start; padding-right: 6px; min-width: 0; font-size: 10.2px; }
    .state-code-box { width: 88px; flex-shrink: 0; border-top: 1px solid ${K}; border-left: 1px solid ${K}; padding: 2px 6px; font-size: 9.8px; display: flex; align-items: center; justify-content: space-between; gap: 4px; background: #fff; }
    .state-code-lbl { line-height: 1.1; color: #111827; font-weight: 400; }
    .state-code-val { font-weight: 400; white-space: nowrap; color: #000; }
    .subhead { background: ${de}; font-weight: 800; text-align: ${X?"left":"center"}; padding: 4px 8px; border-bottom: 1.2px solid ${K}; font-size: 10.5px; color: #000; }
    table.items { width: 100%; table-layout: fixed; border-collapse: collapse; flex: 1; }
    table.items th { background: ${W?"#f8fafc":de}; border: ${X?"none":`1px solid ${K}`}; border-bottom: 1.2px solid ${X?"#1e3a8a":K}; padding: 4px 3px; font-size: 9.5px; font-weight: 800; text-align: center; color: #000; line-height: 1.25; }
    table.items td { border-left: ${X?"none":`1px solid ${K}`}; border-right: ${X?"none":`1px solid ${K}`}; ${X?"border-bottom: 1px solid #e2e8f0;":""} padding: 4px 4px; vertical-align: top; font-size: 10px; color: #0f172a; }
    table.items td.prod-cell { word-break: break-word; overflow-wrap: anywhere; }
    ${U||!W&&!X?`table.items tbody td:nth-child(7) { background: ${de}; }`:""}
    table.items tr.blank-row td { height: 24px; }
    table.items tfoot td { border-top: 1.2px solid ${K}; border-bottom: 1.2px solid ${K}; background: ${W?"#f8fafc":"#fff"}; font-weight: 700; padding: 5px 4px; font-size: 10px; color: #000; }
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
    .bank-k { color: #111827; font-weight: 400; white-space: nowrap; }
    .bank-v { font-weight: 400; color: #000; text-align: right; word-break: break-word; }
    .tot-line { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px; border-bottom: 1px solid ${K}; font-size: 10.2px; }
    .tot-line:last-child { border-bottom: none; }
    .tot-line.hi { background: ${W?"#f8fafc":de}; font-weight: 700; font-size: 10.3px; color: #000; }
    .tot-line.hi .tot-v { font-weight: 700; }
    .tot-k { flex: 1; color: #0f172a; font-weight: 400; }
    .tot-sep { width: 12px; text-align: center; font-weight: 400; }
    .tot-v { min-width: 82px; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 400; }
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
        <div class="biz-name">${r(R)}</div>
        ${A?`<div class="biz-line">${r(A)},</div>`:""}
        ${e.phone?`<div class="biz-line">${r(e.phone)},</div>`:""}
        ${e.email?`<div class="biz-line">${r(e.email)}</div>`:""}
        ${e.gstin?`<div class="biz-line">GSTIN : ${r(e.gstin)}</div>`:""}
      </div>
      ${X?`<div style="text-align:right;white-space:nowrap"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${r(a.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>`:""}
    </div>`;W?se=`
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.2px solid ${K};letter-spacing:0.6px">${r(a.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2 col-pad">
          <div class="biz-name" style="font-size:15px">${r(R)}</div>
          ${A?`<div style="font-size:10px;color:#334155;margin-bottom:2px">${r(A)}</div>`:""}
          <div style="font-size:10px">${e.phone?r(e.phone):""}${e.email?` · ${r(e.email)}`:""}</div>
          ${e.gstin?`<div style="font-size:10px;margin-top:2px"><strong>GSTIN: ${r(e.gstin)}</strong> · State Code: ${r(y)}</div>`:""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${r(O)}</div>
            <div style="font-size:10px;color:#334155">${r(G)}</div>
            <div style="font-size:10px;margin-top:2px">GSTIN: ${r(n.customer_gstin||"-")} · State: ${r(h||"-")} (${r(E)})</div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell"><strong>${a==="Quotation"?"Quotation No":"Invoice No"}</strong><br>${r(n.number||"-")}</div><div class="meta-cell"><strong>Date</strong><br><span class="nowrap">${Q(n.invoice_date||n.quotation_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${a==="Quotation"?"Valid Until":"Due Date"}</strong><br><span class="nowrap">${Q(n.valid_until||n.due_date||n.invoice_date)}</span></div><div class="meta-cell"><strong>Place of Supply</strong><br>${r(C||"-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${r(w||"-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${r(B||"-")}</div></div>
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
              <div class="biz-name" style="font-size:15px">${r(R)}</div>
              ${A?`<div style="font-size:10px;color:#334155">${r(A)}</div>`:""}
              <div style="font-size:10px">${e.phone?r(e.phone):""}${e.email?` · ${r(e.email)}`:""}</div>
              ${e.gstin?`<div style="font-size:10px"><strong>GSTIN: ${r(e.gstin)}</strong> (Code: ${r(y)})</div>`:""}
            </div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>${a==="Quotation"?"Quotation No":"Invoice No."}</strong><br>${r(n.number||"-")}</div><div class="meta-cell" style="width:33%"><strong>Date</strong><br><span class="nowrap">${Q(n.invoice_date||n.quotation_date)}</span></div><div class="meta-cell" style="width:33%"><strong>Due / Valid</strong><br><span class="nowrap">${Q(n.valid_until||n.due_date||n.invoice_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Place of Supply</strong><br>${r(C||"-")}</div><div class="meta-cell" style="width:33%"><strong>Supply Date</strong><br><span class="nowrap">${Q(z)}</span></div><div class="meta-cell" style="width:33%"><strong>Rev. Charge</strong><br>${r(x)}</div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Challan No</strong><br>${r(w||"-")}</div><div class="meta-cell" style="width:33%"><strong>Vehicle No</strong><br>${r(B||"-")}</div><div class="meta-cell" style="width:33%"><strong>State Code</strong><br>${r(y)}</div></div>
          </div>
        </div>
      </div>`);const le=(ne,_e,Ne="")=>`
    <div class="kv-row">
      <span class="kv-k ${Ne}">${ne}</span>
      <span class="kv-sep">:</span>
      <span class="kv-v">${_e}</span>
    </div>`,He=(ne,_e,Ne)=>`
    <div class="state-split">
      <div class="state-main">
        <span class="kv-k ${ne}">State</span>
        <span class="kv-sep">:</span>
        <span class="kv-v">${r(_e||"-")}</span>
      </div>
      <div class="state-code-box">
        <span class="state-code-lbl">State<br>Code</span>
        <span class="state-code-val">: ${r(Ne||"-")}</span>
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

    ${!W&&!X&&!U?`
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
        ${le("Vehicle No.",r(B))}
        ${le("Date of Supply",`<span class="nowrap">${Q(z)}</span>`)}
        ${le("Place of Supply",r(C))}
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
        <div style="font-size:10px;margin-top:2px">State: ${r(h||"-")} (${r(E)})</div>
      </div>
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div style="word-break:break-word"><strong>${r(S)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${r($)}</div>
        <div style="font-size:10px;margin-top:2px">State: ${r(D||"-")} (${r(I)})</div>
      </div>
      <div style="display:table-cell;width:32%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        ${le("Number",r(n.number||"-"),"narrow")}
        ${le("Date",`<span class="nowrap">${Q(n.invoice_date||n.quotation_date)}</span>`,"narrow")}
        ${le("Supply",r(C||"-"),"narrow")}
      </div>
    </div>
    `:W?"":`
    <div class="grid-2">
      <div class="col-2">
        <div class="subhead">Details of Receiver | ${a==="Quotation"?"Quotation To:":"Billed to:"}</div>
        <div class="col-pad">
          ${le("Name",r(O),"narrow")}
          ${le("Address",r(G),"narrow")}
          ${le("GSTIN",r(n.customer_gstin||"-"),"narrow")}
          ${He("narrow",h,E)}
        </div>
      </div>
      <div class="col-2">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div class="col-pad">
          ${le("Name",r(S),"narrow")}
          ${le("Address",r($),"narrow")}
          ${le("GSTIN",r(T||"-"),"narrow")}
          ${He("narrow",D,I)}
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

    ${W?`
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
            <div style="font-size:11px;font-weight:500">${r(vn(n.grand_total))}</div>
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
            <div style="font-size:10px;color:#111827;line-height:1.45">${M}</div>
            ${n.notes?`<div style="margin-top:4px;font-size:10px"><strong>Note:</strong> ${r(n.notes)}</div>`:""}
          `:""}
        </div>
        <div class="sign-cell">
          ${s.show_signature?`
          <div class="sign-inner">
            <div style="font-size:10px;font-weight:700">Certified that the particular given above are true and correct<br><span style="font-size:11.5px;font-weight:800">For, ${r(R)}</span></div>
            <div>${p?`<img src="${r(p)}" alt="Sign" style="max-height:46px;object-fit:contain">`:'<div style="height:36px"></div>'}</div>
            <div style="font-size:10px">Authorised Signatory${s.receiver_signature?" &nbsp; | &nbsp; Receiver Signature":""}</div>
          </div>`:""}
        </div>
      </div>
    </div>
    ${s.show_bottom_slogan&&s.bottom_slogan?`<div style="text-align:center;font-size:9.5px;color:#475569;padding:5px 8px;border-top:1px solid #cbd5e1">${r(s.bottom_slogan)} &middot; Document Made From Nest Books</div>`:""}
  </div>
</body>
</html>`}async function Xa(n,e){var c,m;const a=((c=e.boot)==null?void 0:c.business)||{},o=((m=e.boot)==null?void 0:m.current_user)||{},s=Re(a.logo_url),d=[["Invoices","invoice",j.invoices,""],["Quotations","quotation",j.quotation,""],["Purchases","purchase",j.purchases,""],["E-Invoices","einvoice",j.einvoice,"Setup"],["eWay Bills","ewaybill",j.eway,"Setup"],["Debit Note","debit-note",j.debitnote,""],["Credit Note","credit-note",j.creditnote,""],["Payment Receipts","payment-receipt",j.receipts,""],["Delivery Challan","delivery-challan",j.challan,""]];n.innerHTML=`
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
    </div>`,document.getElementById("switchCompSettingsBtn").onclick=()=>ht(e),document.getElementById("setCompanyBtn").onclick=()=>ht(e),document.getElementById("editBizProfileBtn").onclick=()=>Nt(e),document.getElementById("addMoreBizBtn").onclick=()=>Nt(e,!0),document.getElementById("uploadLogoBtn").onclick=async()=>{const p=await je();if(p)try{const l=await P("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:p.dataBase64,folder:"logos",filename:p.filename})});await P("/api/business",{method:"PUT",body:JSON.stringify({...a,logo_url:l.url})}),N("Company logo updated & synced"),await e.reloadBoot(),e.rerender()}catch(l){N(l.message)}},document.getElementById("setProfileBtn").onclick=()=>L({title:"Profile Settings",html:`
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${r(o.name||"Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${r(o.email||"-")}</div>
        <div class="text-sm muted">Mobile: ${r(o.mobile||"-")}</div>
        <div class="text-sm muted">Role: ${r(o.role||"Owner")}</div>
        <div class="text-sm muted">Active Business: ${r(a.name||"-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,onOpen:()=>{document.getElementById("profEditBiz").onclick=()=>Nt(e)}}),document.getElementById("setPasswordBtn").onclick=()=>ei(),document.getElementById("setStaffBtn").onclick=()=>e.navigate("staff"),document.getElementById("setTemplateBtn").onclick=()=>ti(),document.getElementById("setPrefixBtn").onclick=()=>ni(e),document.getElementById("setFyBtn").onclick=()=>ai(),document.getElementById("setPrintBtn").onclick=()=>ii(e),document.getElementById("setBankBtn").onclick=()=>oi(e),document.getElementById("setSignBtn").onclick=()=>e.navigate("digital-signature"),document.getElementById("setTaxBtn").onclick=()=>e.navigate("tax-settings"),document.getElementById("setReminderBtn").onclick=()=>si(),document.getElementById("setRestoreBtn").onclick=()=>e.navigate("restore-deleted"),document.getElementById("setMergeBtn").onclick=()=>ri(e),document.getElementById("setServerBtn").onclick=()=>Tn(()=>e.rerender()),document.getElementById("checkOtaUpdateBtn").onclick=async()=>{var p,l;N("Checking for latest updates..."),window.__nbOtaStatus=(b,u)=>{b==="up_to_date"?N(`Already on latest version (${u||ft})`):b==="downloading"?N(`Downloading update v${u||""}...`):b==="native_apk_required"?N("New APK update available on website Settings"):b==="error"&&N(`Update check failed: ${u||"offline"}`)},(p=window.NestBooksNative)!=null&&p.checkOtaUpdate&&window.NestBooksNative.checkOtaUpdate(!0);try{await e.reloadBoot(),(l=window.NestBooksNative)!=null&&l.checkOtaUpdate||N("Refreshed latest data"),e.rerender()}catch(b){N((b==null?void 0:b.message)||"Refresh failed")}},n.querySelectorAll(".doc-setting-tile").forEach(p=>{p.onclick=()=>li(p.dataset.key,p.dataset.label)}),document.getElementById("setPrivacyBtn").onclick=()=>L({title:"Privacy Policy — Nest Books",html:'<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>'}),document.getElementById("setTermsBtn").onclick=()=>L({title:"Terms & Conditions — Nest Books",html:`<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${r(a.terms_conditions||"Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`}),document.getElementById("logoutAppBtn").onclick=async()=>{await Oe({title:"Logout from Nest Books",message:"Sign out of this device? Your saved business data remains safe on the server.",confirmLabel:"Logout",danger:!0})&&await e.logout()}}function Nt(n,e=!1){var d;const a=((d=n.boot)==null?void 0:d.business)||{},o=a.state||"Andhra Pradesh (New)",s=a.state_code||ae(o,a.gstin||"")||"37";L({title:e?"Additional Business Details":"Company Settings",html:`
      <form id="editBizSheetForm">
        <div class="field"><label>Company Name *</label><input class="input" name="name" value="${r(a.name||"")}" required></div>
        <div class="field"><label>Address</label><textarea class="textarea" name="address" style="min-height:56px">${r(a.address||"")}</textarea></div>
        <div class="row-2">
          <div class="field"><label>City / District</label><input class="input" name="city" value="${r(a.city||"")}" placeholder="Anakapalli"></div>
          <div class="field"><label>Pincode</label><input class="input" name="pincode" value="${r(a.pincode||"")}" placeholder="531033" maxlength="6"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state" id="setBizState">${$e.map(c=>`<option value="${r(c)}" ${c===o?"selected":""}>${r(c)}</option>`).join("")}</select></div>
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
      </form>`,onOpen:()=>{const c=document.getElementById("editBizSheetForm"),m=document.getElementById("setBizState"),p=document.getElementById("setBizStateCode"),l=document.getElementById("setBizGstin");m.onchange=()=>{const b=ae(m.value,l.value);b&&(p.value=b)},l.oninput=()=>{const b=ae("",l.value);b&&(p.value=b)},c.onsubmit=async b=>{b.preventDefault();const u=Object.fromEntries(new FormData(c).entries()),v={...a,...u,gstin:(u.gstin||"").trim().toUpperCase(),pan:(u.pan||"").trim().toUpperCase(),state_code:(u.state_code||"").trim()||ae(u.state,u.gstin)},g=Mn(v);if(g.length){N(g[0]);return}await P("/api/business",{method:"PUT",body:JSON.stringify(v)}),F(),N("Company profile synced"),await n.reloadBoot(),n.rerender()}}})}function ei(){L({title:"Change Password",html:`
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,onOpen:()=>{const n=document.getElementById("chgPwForm");n.onsubmit=async e=>{e.preventDefault();try{await P("/api/auth/change-password",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(n).entries()))}),F(),N("Password updated")}catch(a){N(a.message)}}}})}async function ti(){const n=await P("/api/template-settings");let e="invoice";const a=[["invoice","Invoices (Tax / Retail / Proforma)"],["quotation","Quotation"],["purchase","Purchase Invoice"],["debit-note","Debit Note"],["credit-note","Credit Note"],["delivery-challan","Delivery Challan"]];function o(){const s=e==="quotation"?"quotation":e==="purchase"?"purchase":"invoice",d=n[s]||{},c=e==="quotation"?"Quotation":e==="purchase"?"Purchase Invoice":e==="debit-note"?"Debit Note":e==="credit-note"?"Credit Note":e==="delivery-challan"?"Delivery Challan":"Tax Invoice",m=ot(c),p=St.map(l=>[l.key,l.key==="Classic"?"Classic (Reference PDF Layout)":l.key==="Clean"?"Clean (Minimal Split Header)":l.key==="Tally"?"Tally (Compact Accounting Grid)":"Detailed (Blue Box Header)"]);L({title:"Invoice & Document Template",html:`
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
        </form>`,onOpen:()=>{document.getElementById("tplDocSel").onchange=b=>{e=b.target.value,o()};const l=document.getElementById("tplForm");l.onsubmit=async b=>{b.preventDefault();const u=l.template_key.value;_t(c,u),e==="invoice"&&localStorage.setItem(Jt("Tax Invoice"),u);const v={doc_type:s,template_key:u.toLowerCase(),accent_color:l.accent_color.value,header_label:l.header_label.value,footer_note:l.footer_note.value,show_logo:l.show_logo.checked,show_hsn:l.show_hsn.checked,show_gst_breakup:l.show_gst_breakup.checked,show_bank_details:l.show_bank_details.checked,show_signature:l.show_signature.checked,show_terms:!0};await P("/api/template-settings",{method:"PUT",body:JSON.stringify(v)}),F(),N(`${u} template saved & synced`)}}})}o()}async function ni(n){const e=await P("/api/prefix-settings");L({title:"Prefix Settings",html:`
      <form id="pfxForm">
        ${[["invoice","Invoice Prefix","INV"],["quotation","Quotation Prefix","QTN"],["purchase","Purchase Prefix","PUR"],["payment_receipt","Payment Receipt Prefix","RCPT"],["expense","Expense Prefix","EXP"],["sales_order","Sales Order Prefix","SO"],["purchase_order","Purchase Order Prefix","PO"],["proforma","Proforma Invoice Prefix","PI"],["delivery_challan","Delivery Challan Prefix","DC"],["credit_note","Credit Note Prefix","CN"],["debit_note","Debit Note Prefix","DN"]].map(([o,s,d])=>`<div class="field"><label>${r(s)}</label><input class="input" name="${o}" value="${r(e[o]??d)}" placeholder="${d}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,onOpen:()=>{const o=document.getElementById("pfxForm");o.onsubmit=async s=>{s.preventDefault(),await P("/api/prefix-settings",{method:"PUT",body:JSON.stringify(Object.fromEntries(new FormData(o).entries()))}),F(),N("Prefix settings synced"),await n.reloadBoot()}}})}async function ai(){const n=await P("/api/sequence-reset"),e=String(n.financial_year||"2026-2027").replace(/^FY\s+/i,"");L({title:"Financial Year & Sequence Reset",html:`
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
      </form>`,onOpen:()=>{const a=document.getElementById("seqResetForm");a.onsubmit=async o=>{o.preventDefault(),await P("/api/sequence-reset",{method:"PUT",body:JSON.stringify({financial_year:a.financial_year.value,reset_counters:a.reset_counters.checked})}),F(),N("Sequence reset setting saved")}}})}async function ii(n){const e=await P("/api/format-settings");L({title:"Invoice Print & Format Settings",html:`
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹","INR","Rs.","$","€"].map(a=>`<option ${e.currency_format===a?"selected":""}>${a}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${e.comma_format!=="1,000,000"?"selected":""}>10,00,000 (Indian)</option><option value="1,000,000" ${e.comma_format==="1,000,000"?"selected":""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY","YYYY-MM-DD","MM-DD-YYYY"].map(a=>`<option ${e.date_format===a?"selected":""}>${a}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${e.show_bank!==0?"checked":""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${e.show_signature!==0?"checked":""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,onOpen:()=>{const a=document.getElementById("fmtForm");a.onsubmit=async o=>{o.preventDefault(),await P("/api/format-settings",{method:"PUT",body:JSON.stringify({...e,currency_format:a.currency_format.value,comma_format:a.comma_format.value,date_format:a.date_format.value,show_bank:a.show_bank.checked?1:0,show_signature:a.show_signature.checked?1:0})}),F(),N("Print format saved"),await n.reloadBoot()}}})}function oi(n){var o;const e=((o=n.boot)==null?void 0:o.business)||{},a=Te(e);L({title:"Bank Details & UPI Payment Settings",html:`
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
      </form>`,onOpen:()=>{const s=document.getElementById("bankSetForm");s.onsubmit=async d=>{d.preventDefault();const c=Object.fromEntries(new FormData(s).entries()),m=(c.bank_ifsc||"").trim().toUpperCase();if(m&&!Ht(m)){N("Invalid IFSC Code (format: e.g. UTIB0001888)");return}const p={bank_account_holder:(c.bank_account_holder||"").trim(),bank_account_number:(c.bank_account_number||"").trim(),bank_ifsc:m,bank_name:(c.bank_name||"").trim(),bank_branch:(c.bank_branch||"").trim(),upi_id:(c.upi_id||"").trim()};await P("/api/business",{method:"PUT",body:JSON.stringify({...e,...p,bank_details:Gt(p)})}),F(),N("Bank details synced"),await n.reloadBoot()}}})}async function si(){const n=await P("/api/auto-payment-reminder");L({title:"Auto Payment Reminders & Notifications",html:`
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
      </form>`,onOpen:()=>{const e=document.getElementById("remForm");e.onsubmit=async a=>{a.preventDefault(),await P("/api/auto-payment-reminder",{method:"PUT",body:JSON.stringify({enabled:e.enabled.checked,send_whatsapp:e.send_whatsapp.checked,send_email:e.send_email.checked,on_due_date:e.on_due_date.checked,before_due_days:Number(e.before_due_days.value||3),after_due_days:Number(e.after_due_days.value||7),message_template:e.message_template.value})}),F(),N("Reminder settings saved")}}})}async function li(n,e){const o=(await P("/api/document-settings"))[n]||{};L({title:`${e} Settings`,html:`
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
      </form>`,onOpen:()=>{const s=document.getElementById("singleDocSetForm");s.onsubmit=async d=>{d.preventDefault();const c={...o,cash_discount:s.cash_discount.checked,additional_charges:s.additional_charges.checked,round_off:s.round_off.checked,show_signature:s.show_signature.checked};s.receive_payment&&(c.receive_payment=s.receive_payment.checked),s.party_balance&&(c.party_balance=s.party_balance.checked),await P("/api/document-settings",{method:"PUT",body:JSON.stringify({doc_type:n,settings:c})}),F(),N(`${e} settings synced`)}}})}function ri(n){let e="customers";function a(){var d,c,m;const s=(e==="customers"?((d=n.boot)==null?void 0:d.customers)||[]:e==="suppliers"?((c=n.boot)==null?void 0:c.suppliers)||[]:((m=n.boot)==null?void 0:m.products)||[]).map(p=>`<option value="${p.id}">${r(p.name)}</option>`).join("");L({title:"Merge Duplicate Records",html:`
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
        </form>`,onOpen:()=>{document.querySelectorAll("[data-mt]").forEach(l=>{l.onclick=()=>{e=l.dataset.mt,a()}});const p=document.getElementById("mergeForm");p.onsubmit=async l=>{l.preventDefault();const b=Number(p.source_id.value),u=Number(p.target_id.value);if(!b||!u||b===u)return N("Select two different records to merge");await Oe({title:"Confirm Merge",message:"This moves all linked documents to the primary record and removes the duplicate. Continue?",confirmLabel:"Merge Now",danger:!0})&&(await P(`/api/${e}/merge`,{method:"POST",body:JSON.stringify({source_id:b,target_id:u,duplicate_id:b,primary_id:u})}),F(),N("Records merged & synced"),await n.reloadBoot())}}})}a()}const di=[["How do I switch between Tax Invoices and Retail Invoices?","Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],["How does website & Android synchronization work?","Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],["Why do Bharat Connect / Utility Bill options show Setup Required?","Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],["How can I restore an accidentally deleted invoice or quotation?","Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]],ci=[["Creating Your First GST Invoice","Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],["Recording Payments & Collections","Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],["GST Filing & GSTR-2A / 2B Reconciliation","Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]];function Qt(n){L({title:"Talk To Our Expert",center:!0,html:`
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
      </div>`,onOpen:()=>{document.getElementById("supCallBtn").onclick=()=>we(xe.phoneHref),document.getElementById("supWaBtn").onclick=()=>we(xe.whatsappUrl),document.getElementById("supEmailBtn").onclick=()=>we(`${xe.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`),document.getElementById("supHelpCenterBtn").onclick=()=>{F(),n.navigate("help-center")},document.getElementById("supVideosBtn").onclick=()=>{F(),n.navigate("help-center")},document.getElementById("supFaqBtn").onclick=()=>{F(),n.navigate("help-center")}}})}function pi(n,e){n.innerHTML=`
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
        ${ci.map(([a,o])=>`
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${r(a)}</div>
            <div class="text-xs muted" style="line-height:1.5">${r(o)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${di.map(([a,o])=>`
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${r(a)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${r(o)}</p>
          </details>
        `).join("")}
      </section>
    </div>`,document.getElementById("helpBackBtn").onclick=()=>e.back(),document.getElementById("helpCallExpertBtn").onclick=()=>Qt(e),document.getElementById("hcPhone").onclick=()=>we(xe.phoneHref),document.getElementById("hcEmail").onclick=()=>we(xe.mailtoHref),document.getElementById("hcWa").onclick=()=>we(xe.whatsappUrl)}function ui(n){return`
    <div style="flex-shrink:0;background:#fff;border-bottom:1px solid #e2e8f0;padding:7px 12px;display:flex;align-items:center;gap:6px;overflow-x:auto">
      <span style="font-size:11.5px;font-weight:700;color:#475569;white-space:nowrap">Template:</span>
      ${St.map(e=>{const a=n===e.key;return`<button type="button" class="draft-tpl-pill" data-tpl="${e.key}" style="border:1.5px solid ${a?"#31398c":"#cbd5e1"};background:${a?"#31398c":"#fff"};color:${a?"#fff":"#334155"};border-radius:999px;padding:4px 10px;font-size:11.5px;font-weight:700;white-space:nowrap;cursor:pointer">${e.label}</button>`}).join("")}
    </div>`}function Zt(n,e,a,o){if(!n)return;const s=()=>{const d=ot(e);n.innerHTML=ui(d),n.querySelectorAll(".draft-tpl-pill").forEach(c=>{c.onclick=()=>{const m=_t(e,c.dataset.tpl);a&&P("/api/template-settings",{method:"PUT",body:JSON.stringify({doc_type:a,template_key:m.toLowerCase()})}).catch(()=>{}),s(),N(`${m==="Classic"?"Classic (Reference)":m} template applied`),o(m)}})};s()}const Ue=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];async function hn(n,e,a="all"){const o=`invoices:${a}`,s=e.getScreenState?e.getScreenState(o,{activeChip:"All",dateRange:"all",searchQ:""}):{};let d=s.activeChip||"All",c=s.dateRange||"all",m=s.searchQ||"",p=25;const l=()=>{var g;return(g=e.setScreenState)==null?void 0:g.call(e,o,{activeChip:d,dateRange:c,searchQ:m})};async function b(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${a==="retail"?"Retail Invoices":"Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
      </div>
      <div class="page-body">${ie(4)}</div>`,document.getElementById("invListBackBtn").onclick=()=>e.back();try{const f=await P(a==="retail"?"/api/invoices?type=Retail":"/api/invoices");v(f)}catch(g){N(g.message)}}function u(g){const f=String(g||"").toLowerCase();return f==="paid"?"ref-badge-status paid":f==="partial"?"ref-badge-status partial":f==="draft"||f==="cancelled"?"ref-badge-status draft":"ref-badge-status"}function v(g){const f=g.filter(h=>{if(d==="E-Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("e-invoice")&&!h.irn||d==="Export Invoices"&&!String(h.invoice_type||"").toLowerCase().includes("export")||["Unpaid","Partial","Paid","Draft","Cancelled"].includes(d)&&String(h.status)!==d||!ze(h.invoice_date,c))return!1;if(m.trim()){const E=m.toLowerCase();return String(h.number||"").toLowerCase().includes(E)||String(h.customer_name||"").toLowerCase().includes(E)}return!0}),i=f.slice(0,p);if(a==="retail"&&!g.length){n.innerHTML=`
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

        ${i.length?i.map(h=>{const E=Math.max(0,Number(h.grand_total)-Number(h.paid_amount||0));return`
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
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${h.id}" data-cid="${h.customer_id}" data-bal="${E}">
                <span>🧾</span>
                <span>${E<=0&&h.status==="Paid"?"View Receipt / PDF":"Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${h.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`}).join(""):'<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>'}

        ${f.length>i.length?`<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${f.length-i.length} remaining)</button>`:""}
      </div>`,document.getElementById("invListBackBtn").onclick=()=>e.back(),document.getElementById("invListCreateBtn").onclick=()=>e.navigate("invoice-create",{invoiceType:a==="retail"?"Retail":"Tax"}),document.getElementById("invSearchInput").oninput=h=>{m=h.target.value,l(),v(g)},document.querySelectorAll("[data-ichip]").forEach(h=>{h.onclick=()=>{d=h.dataset.ichip,l(),v(g)}});const y=document.getElementById("loadMoreInvBtn");y&&(y.onclick=()=>{p+=25,v(g)}),document.getElementById("invFilterSlidersBtn").onclick=()=>{L({title:"Filter Invoices",html:`
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${Ue.map(h=>`<button type="button" class="filter-chip ${c===h.id?"active":""}" data-fdr="${h.id}">${h.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All","Unpaid","Partial","Paid","Draft","Cancelled"].map(h=>`<button type="button" class="filter-chip ${d===h?"active":""}" data-fst="${h}">${h}</button>`).join("")}
            </div>
          </div>`,onOpen:()=>{document.querySelectorAll("[data-fdr]").forEach(h=>{h.onclick=()=>{c=h.dataset.fdr,l(),F(),v(g)}}),document.querySelectorAll("[data-fst]").forEach(h=>{h.onclick=()=>{d=h.dataset.fst,l(),F(),v(g)}})}})},document.querySelectorAll(".ref-inv-card").forEach(h=>{h.onclick=E=>{E.target.closest(".inv-card-pay")||E.target.closest(".inv-card-more")||xt(Number(h.dataset.id),e,{onDone:b})}}),document.querySelectorAll(".inv-card-pay").forEach(h=>{h.onclick=E=>{E.stopPropagation();const k=Number(h.dataset.bal||0);if(k<=0){xt(Number(h.dataset.id),e,{onDone:b});return}Pe("customer",{party_id:Number(h.dataset.cid),document_id:Number(h.dataset.id),amount:k},b,e)}}),document.querySelectorAll(".inv-card-more").forEach(h=>{h.onclick=E=>{E.stopPropagation(),Un(Number(h.dataset.id),b,e)}})}b()}async function xt(n,e,{onDone:a}={}){var i;const o=document.getElementById("nbDraftOverlay");o&&o.remove();const s=await P(`/api/invoices/${n}`),d=((i=e.boot)==null?void 0:i.business)||{},c=s.invoice_type==="Retail"?"Retail Invoice":s.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice";let m=re(s,d,c);Math.max(0,Number(s.grand_total)-Number(s.paid_amount||0));const p=document.createElement("div");p.id="nbDraftOverlay",p.className="ref-overlay-page",p.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",p.innerHTML=`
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
    </div>`,document.body.appendChild(p);const l=document.getElementById("draftPdfViewport");let b=De(l,m);Zt(document.getElementById("draftTplBarHost"),c,"invoice",y=>{m=re(s,d,c,y),b(),b=De(l,m)});const u=()=>{b(),p.remove(),a&&a()};document.getElementById("draftCloseBtn").onclick=u,document.getElementById("draftDoneBtn").onclick=u,document.getElementById("draftEditTopBtn").onclick=()=>{b(),p.remove(),e.navigate("invoice-create",{editId:s.id})},document.getElementById("draftPrintBtn").onclick=()=>ge(m,s.number);const v=s.invoice_type==="Retail"?"retail_invoice":s.invoice_type==="Proforma"?"proforma_invoice":"invoice",g=Ee(v,s.number,s.customer_name||d.name),f=Ae(s.customer_name||d.name,d.name);document.getElementById("draftSharePdfBtn").onclick=()=>be({html:m,filename:g,title:`${c} ${s.number}`,text:f,phone:s.customer_phone||""}),document.getElementById("draftWaBtn").onclick=()=>be({html:m,filename:g,title:`${c} ${s.number}`,text:f,phone:s.customer_phone||"",preferWhatsApp:!0})}async function Un(n,e,a){var p;const o=await P(`/api/invoices/${n}`),s=((p=a.boot)==null?void 0:p.business)||{},d=Math.max(0,Number(o.grand_total)-Number(o.paid_amount||0)),c=o.invoice_type==="Retail"?"Retail Invoice":o.invoice_type==="Proforma"?"Proforma Invoice":"Tax Invoice",m=o.payments||[];L({title:`${o.number} (${o.status})`,html:`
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
      ${o.status!=="Cancelled"?'<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>':""}`,onOpen:()=>{const l=()=>re(o,s,c),b=o.invoice_type==="Retail"?"retail_invoice":o.invoice_type==="Proforma"?"proforma_invoice":"invoice",u=Ee(b,o.number,o.customer_name||s.name),v=Ae(o.customer_name||s.name,s.name);document.getElementById("actInvPrint").onclick=()=>ge(l(),o.number),document.getElementById("actInvShareFile").onclick=()=>be({html:l(),filename:u,title:`${c} ${o.number}`,text:v,phone:o.customer_phone||""}),document.getElementById("actInvEdit").onclick=()=>{F(),a.navigate("invoice-create",{editId:o.id})},document.getElementById("actInvWa").onclick=()=>be({html:l(),filename:u,title:`${c} ${o.number}`,text:v,phone:o.customer_phone||"",preferWhatsApp:!0}),document.getElementById("actInvEmail").onclick=()=>{Pn({to:o.customer_email||"",subject:`${c} ${o.number} - ${s.name||"Nest Books"}`,body:`Dear ${o.customer_name},

Please find ${c} ${o.number} (${Q(o.invoice_date)}).
Grand Total: ${q(o.grand_total)}
Balance Due: ${q(d)}

Regards,
${s.name||"Nest Books"}`})},document.getElementById("actInvPay").onclick=()=>{F(),Pe("customer",{party_id:o.customer_id,document_id:o.id,amount:d||o.grand_total},e,a)},document.getElementById("actInvDup").onclick=async()=>{const f=await P(`/api/invoices/${o.id}/duplicate`,{method:"POST",body:"{}"});F(),N(`Duplicated as ${f.number}`),e()};const g=document.getElementById("actInvCancel");g&&(g.onclick=async()=>{await Oe({title:"Cancel Invoice",message:`Mark ${o.number} as Cancelled?`,confirmLabel:"Cancel Invoice",danger:!0})&&(await P(`/api/invoices/${o.id}/cancel`,{method:"POST",body:"{}"}),F(),N("Invoice cancelled"),e())}),document.getElementById("actInvDel").onclick=async()=>{await Oe({title:"Delete Invoice",message:`Move ${o.number} to Restore Deleted Documents? Stock quantities will be restored.`,confirmLabel:"Delete",danger:!0})&&(await P(`/api/invoices/${o.id}`,{method:"DELETE"}),F(),N("Invoice moved to Restore Deleted Docs"),await a.reloadBoot(),e())}}})}async function mi(n,e){const a=e.getScreenState?e.getScreenState("quotations",{qSearch:"",qStatus:"All",dateRange:"all",showFilters:!1}):{};let o=a.qSearch||"",s=a.qStatus||"All",d=a.dateRange||"all",c=!!a.showFilters;const m=()=>{var u;return(u=e.setScreenState)==null?void 0:u.call(e,"quotations",{qSearch:o,qStatus:s,dateRange:d,showFilters:c})};async function p(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const u=await P("/api/quotations");b(u)}function l(u,v){const g=String(u||"Pending");return v==="All"?!0:v==="Pending"?g==="Pending"||g==="Draft"||g==="Sent":v==="Accepted"?g==="Accepted"||g==="Converted":v==="Cancelled"?g==="Cancelled"||g==="Rejected":g===v}function b(u){const v=u.filter(y=>!(!l(y.status,s)||!ze(y.quotation_date,d)||o&&!String((y.number||"")+(y.customer_name||"")).toLowerCase().includes(o.toLowerCase()))),g=!u.length&&!o&&s==="All"&&d==="all";n.innerHTML=`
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
                <span class="${Be(y.status)}" style="margin-top:4px;display:inline-block">${r(y.status)}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>'}
      </div>`,document.getElementById("qBackBtn").onclick=()=>e.back();const f=()=>e.navigate("quotation-create");document.getElementById("qCreateBtn").onclick=f;const i=document.getElementById("qEmptyCreateBtn");i&&(i.onclick=f),document.getElementById("qToggleFilterBtn").onclick=()=>{c=!c,m(),b(u)},document.getElementById("qSearchInp").oninput=y=>{o=y.target.value,m(),b(u)},document.querySelectorAll("[data-qdr]").forEach(y=>{y.onclick=()=>{d=y.dataset.qdr,m(),b(u)}}),document.querySelectorAll("[data-qst]").forEach(y=>{y.onclick=()=>{s=y.dataset.qst,m(),b(u)}}),document.querySelectorAll(".q-card").forEach(y=>{y.onclick=()=>fi(Number(y.dataset.id),p,e)})}p()}async function bi(n,e,a={}){var f;const{onDone:o}=a,s=await P(`/api/quotations/${n}`),d=((f=e.boot)==null?void 0:f.business)||{},c=re(s,d,"Quotation"),m=document.createElement("div");m.className="ref-overlay-page",m.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",m.innerHTML=`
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
    </div>`,document.body.appendChild(m);let p=c;const l=document.getElementById("qDraftPdfViewport");let b=De(l,p);Zt(document.getElementById("qDraftTplBarHost"),"Quotation","quotation",i=>{p=re(s,d,"Quotation",i),b(),b=De(l,p)});const u=()=>{b(),m.remove(),o&&o()};document.getElementById("qDraftCloseBtn").onclick=u,document.getElementById("qDraftDoneBtn").onclick=u,document.getElementById("qDraftEditTopBtn").onclick=()=>{b(),m.remove(),e.navigate("quotation-create",{editId:s.id})},document.getElementById("qDraftPrintBtn").onclick=()=>ge(p,s.number);const v=Ee("quotation",s.number,s.customer_name||d.name),g=Ae(s.customer_name||d.name,d.name);document.getElementById("qDraftSharePdfBtn").onclick=()=>be({html:p,filename:v,title:`Quotation ${s.number}`,text:g,phone:s.customer_phone||""}),document.getElementById("qDraftWaBtn").onclick=()=>be({html:p,filename:v,title:`Quotation ${s.number}`,text:g,phone:s.customer_phone||"",preferWhatsApp:!0})}async function fi(n,e,a){var d;const o=await P(`/api/quotations/${n}`),s=((d=a.boot)==null?void 0:d.business)||{};L({title:`Quotation ${o.number}`,html:`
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
      </div>`,onOpen:()=>{document.getElementById("qPrintBtn").onclick=()=>ge(re(o,s,"Quotation"),o.number);const c=document.getElementById("qConvertBtn");o.converted_invoice_id&&(c.disabled=!0),c.onclick=async()=>{const m=await P(`/api/quotations/${o.id}/convert`,{method:"POST",body:"{}"});F(),N(`Converted to Invoice ${m.number}`),await a.reloadBoot(),e()},document.getElementById("qWaBtn").onclick=()=>be({html:re(o,s,"Quotation"),filename:Ee("quotation",o.number,o.customer_name||s.name),title:`Quotation ${o.number}`,text:Ae(o.customer_name||s.name,s.name),phone:o.customer_phone||"",preferWhatsApp:!0}),document.getElementById("qMailBtn").onclick=()=>{Pn({subject:`Quotation ${o.number} - ${s.name||"Nest Books"}`,body:`Dear ${o.customer_name},

Please find Quotation ${o.number} for ${q(o.grand_total)}.

Regards,
${s.name||"Nest Books"}`})},document.getElementById("qEditBtn").onclick=()=>{F(),a.navigate("quotation-create",{editId:o.id})},document.getElementById("qDelBtn").onclick=async()=>{await Oe({title:"Delete Quotation",message:`Archive ${o.number}?`,confirmLabel:"Delete",danger:!0})&&(await P(`/api/quotations/${o.id}`,{method:"DELETE"}),F(),N("Quotation moved to Restore Deleted Docs"),e())}}})}async function yi(n,e){const a=e.getScreenState?e.getScreenState("proforma",{q:"",dateRange:"all",showFilters:!1}):{};let o=a.q||"",s=a.dateRange||"all",d=!!a.showFilters;const c=()=>{var l;return(l=e.setScreenState)==null?void 0:l.call(e,"proforma",{q:o,dateRange:s,showFilters:d})};async function m(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const l=await P("/api/invoices?type=Proforma");p(l)}function p(l){const b=l.filter(f=>!(!ze(f.invoice_date,s)||o&&!String((f.number||"")+(f.customer_name||"")).toLowerCase().includes(o.toLowerCase()))),u=!l.length&&!o&&s==="all";n.innerHTML=`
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
                <span class="${Be(f.status)}" style="margin-top:4px;display:inline-block">${r(f.status||"Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>'}
      </div>`,document.getElementById("pfBackBtn").onclick=()=>e.back();const v=()=>e.navigate("invoice-create",{invoiceType:"Proforma"});document.getElementById("pfCreateTopBtn").onclick=v;const g=document.getElementById("pfEmptyCreateBtn");g&&(g.onclick=v),document.getElementById("pfFilterBtn").onclick=()=>{d=!d,c(),p(l)},document.getElementById("pfSearchInp").oninput=f=>{o=f.target.value,c(),p(l)},document.querySelectorAll("[data-pfdr]").forEach(f=>{f.onclick=()=>{s=f.dataset.pfdr,c(),p(l)}}),document.querySelectorAll(".pf-card").forEach(f=>{f.onclick=()=>Un(Number(f.dataset.id),m,e)})}m()}const wt={"debit-notes":{moduleKey:"debit-notes",title:"Debit Notes",searchPlaceholder:"Search",subTabs:["All","Debit Notes","Purchase Return"],subMatch:{"Debit Notes":"Debit Note","Purchase Return":"Purchase Return"},emptyHeading:"Create Debit Note",ctaLabel:"Create Debit Note",invoiceType:"DebitNote",defaultSubType:"Debit Note",pdfPrefix:"debit_note",defaultDocPrefix:"DN"},"credit-notes":{moduleKey:"credit-notes",title:"Credit Notes",searchPlaceholder:"Search Credit Notes",subTabs:["All","Credit Notes","Sales Return"],subMatch:{"Credit Notes":"Credit Note","Sales Return":"Sales Return"},emptyHeading:"Create your first Credit Note",ctaLabel:"Create Credit Note",invoiceType:"CreditNote",defaultSubType:"Credit Note",pdfPrefix:"credit_note",defaultDocPrefix:"CN"},"delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challan",searchPlaceholder:"Search Challan",subTabs:["All","Delivery Challan","Inward Delivery Challan"],subMatch:{"Delivery Challan":"Delivery Challan","Inward Delivery Challan":"Inward Delivery Challan"},emptyHeading:"No Delivery challan create yet",emptyStyle:"challan",ctaLabel:"Create Delivery Challan",invoiceType:"DeliveryChallan",defaultSubType:"Delivery Challan",pdfPrefix:"delivery_challan",defaultDocPrefix:"DC"},"job-work":{moduleKey:"job-work",title:"Job Work",searchPlaceholder:"Search Job Work",subTabs:["Job Work","Job Work Return"],subMatch:{"Job Work":"Job Work","Job Work Return":"Job Work Return"},emptyHeading:"No Job Work created yet",emptyStyle:"challan",ctaLabel:"Create Job Work",invoiceType:"JobWork",defaultSubType:"Job Work",pdfPrefix:"job_work",defaultDocPrefix:"JW"}};async function vi(n,e,a){const o=e.getScreenState?e.getScreenState(a.moduleKey,{q:"",subType:"All",dateRange:"all",showFilters:!1}):{};let s=o.q||"",d=o.subType||"All",c=o.dateRange||"all",m=!!o.showFilters;const p=()=>{var u;return(u=e.setScreenState)==null?void 0:u.call(e,a.moduleKey,{q:s,subType:d,dateRange:c,showFilters:m})};async function l(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${r(a.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const u=await P(`/api/module-records?module=${encodeURIComponent(a.moduleKey)}`);b(u)}function b(u){const v=u.filter(y=>{const E=(typeof y.data=="string"?(()=>{try{return JSON.parse(y.data)}catch{return{}}})():y.data||{}).sub_type||a.defaultSubType;return!(d!=="All"&&a.subMatch[d]&&E!==a.subMatch[d]||!ze(y.record_date,c)||s&&!String((y.doc_number||"")+(y.party_name||"")+(y.title||"")).toLowerCase().includes(s.toLowerCase()))}),g=!u.length&&!s&&d==="All"&&c==="all";n.innerHTML=`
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
                <span class="${Be(y.status)}" style="margin-top:4px;display:inline-block">${r(y.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${r(a.title)} match current filter.</div>`}
      </div>`,document.getElementById("dnBackBtn").onclick=()=>e.back();const f=()=>e.navigate("invoice-create",{invoiceType:a.invoiceType});document.getElementById("dnCreateTopBtn").onclick=f;const i=document.getElementById("dnEmptyCreateBtn");i&&(i.onclick=f),document.getElementById("dnFilterBtn").onclick=()=>{m=!m,p(),b(u)},document.getElementById("dnSearchInp").oninput=y=>{s=y.target.value,p(),b(u)},document.querySelectorAll("[data-dndr]").forEach(y=>{y.onclick=()=>{c=y.dataset.dndr,p(),b(u)}}),document.querySelectorAll("[data-dnst]").forEach(y=>{y.onclick=()=>{d=y.dataset.dnst,p(),b(u)}}),document.querySelectorAll(".dn-card").forEach(y=>{y.onclick=()=>{const h=u.find(E=>String(E.id)===y.dataset.id);h&&Yt(h,e,{moduleKey:a.moduleKey,onDone:l})}})}l()}function Yt(n,e,a={}){var k;const{onDone:o}=a,s=a.moduleKey||n.module_key||"debit-notes",d=wt[s]||wt["debit-notes"],c=((k=e.boot)==null?void 0:k.business)||{},m=typeof n.data=="string"?(()=>{try{return JSON.parse(n.data)}catch{return{}}})():n.data||{},p=m.sub_type||d.defaultSubType,l=Array.isArray(m.items)&&m.items.length?m.items:[{product_name:n.title||p,quantity:1,unit:"NOS",rate:n.amount,total:n.amount}],b={number:n.doc_number||`${d.defaultDocPrefix}-${n.id}`,invoice_date:n.record_date,customer_name:n.party_name||"Party",billing_address:m.billing_address||"",customer_gstin:m.customer_gstin||"",customer_phone:m.customer_phone||"",taxable_total:m.taxable_total??n.amount,cgst_total:m.cgst_total||0,sgst_total:m.sgst_total||0,igst_total:m.igst_total||0,grand_total:n.amount,notes:n.notes||"",terms_conditions:m.terms_conditions||"",items:l},u=re(b,c,p),v=document.createElement("div");v.className="ref-overlay-page",v.style.cssText="height:100vh;overflow:hidden;padding-bottom:0;",v.innerHTML=`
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
    </div>`,document.body.appendChild(v);let g=u;const f=v.querySelector("#dnDraftViewport");let i=De(f,g);Zt(v.querySelector("#dnDraftTplBarHost"),p,null,S=>{g=re(b,c,p,S),i(),i=De(f,g)});const y=()=>{i(),v.remove(),o&&o()};v.querySelector("#dnDraftCloseBtn").onclick=y,v.querySelector("#dnDraftDoneBtn").onclick=y,v.querySelector("#dnDraftEditBtn").onclick=()=>{i(),v.remove(),e.navigate("invoice-create",{invoiceType:d.invoiceType,editModuleId:n.id})},v.querySelector("#dnDraftPrintBtn").onclick=()=>ge(g,b.number);const h=Ee(d.pdfPrefix,b.number,b.customer_name||c.name),E=Ae(b.customer_name||c.name,c.name);v.querySelector("#dnDraftShareBtn").onclick=()=>be({html:g,filename:h,title:`${p} ${b.number}`,text:E,phone:b.customer_phone||""}),v.querySelector("#dnDraftWaBtn").onclick=()=>be({html:g,filename:h,title:`${p} ${b.number}`,text:E,phone:b.customer_phone||"",preferWhatsApp:!0})}function gi(n,e){let a="sort",o={...n};const s=document.createElement("div");s.className="ref-overlay-page";const d=[["sort","Sort by"],["date","Date"],["ret","Job Work Return Status"],["eway","E-Waybill Status"],["amt","Job Work Amount"]];function c(){let m="";const p=(u,v,g)=>`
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
      </div>`,s.querySelector("#jwfCloseBtn").onclick=()=>s.remove(),s.querySelectorAll(".jwf-cat").forEach(u=>{u.onclick=()=>{a=u.dataset.cat,c()}}),s.querySelectorAll(".jwf-opt").forEach(u=>{u.onclick=()=>{const v=u.dataset.v;a==="sort"?o.sortBy=v:a==="date"?o.dateRange=v:a==="ret"?o.retStatus=v:a==="eway"&&(o.ewayStatus=v),c()}});const l=s.querySelector("#jwfMin");l&&(l.oninput=u=>{o.minAmt=u.target.value});const b=s.querySelector("#jwfMax");b&&(b.oninput=u=>{o.maxAmt=u.target.value}),s.querySelector("#jwfClearBtn").onclick=()=>{o={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""},s.remove(),e(o)},s.querySelector("#jwfApplyBtn").onclick=()=>{s.remove(),e(o)}}document.body.appendChild(s),c()}async function hi(n,e){let a="Job Work",o="",s={sortBy:"latest",dateRange:"all",retStatus:"All",ewayStatus:"All",minAmt:"",maxAmt:""};async function d(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const m=await P("/api/module-records?module=job-work").catch(()=>[]);c(Array.isArray(m)?m:[])}function c(m){let p=m.filter(f=>!(((typeof f.data=="string"?(()=>{try{return JSON.parse(f.data)}catch{return{}}})():f.data||{}).sub_type||"Job Work")!==a||!ze(f.record_date,s.dateRange)||s.minAmt!==""&&Number(f.amount||0)<Number(s.minAmt)||s.maxAmt!==""&&Number(f.amount||0)>Number(s.maxAmt)||o&&!String((f.doc_number||"")+(f.party_name||"")+(f.title||"")).toLowerCase().includes(o.toLowerCase())));p=[...p].sort((f,i)=>s.sortBy==="oldest"?Number(f.id)-Number(i.id):s.sortBy==="high"?Number(i.amount||0)-Number(f.amount||0):s.sortBy==="low"?Number(f.amount||0)-Number(i.amount||0):Number(i.id)-Number(f.id));const l=!p.length&&!o&&s.dateRange==="all",b=a==="Job Work Return"?"No Job Work Return created yet":"No Job Work created yet",u=a==="Job Work Return"?"Create Job Work Return":"Create Job Work";n.innerHTML=`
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
                <span class="${Be(f.status)}" style="margin-top:4px;display:inline-block">${r(f.status||"Active")}</span>
              </div>
            </div>
          </div>
        `).join(""):`<div class="section-card muted" style="text-align:center">No ${r(a)} match current filter.</div>`}
      </div>

      <button type="button" id="jwBottomFabBtn" style="position:fixed;left:50%;transform:translateX(-50%);bottom:18px;background:#f5d04c;color:#111827;padding:13px 26px;border-radius:999px;font-size:15px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,0.22);display:inline-flex;align-items:center;gap:8px;white-space:nowrap;z-index:20">
        <span style="font-size:18px">+</span><span>${u}</span>
      </button>`,document.getElementById("jwBackBtn").onclick=()=>e.back();const v=()=>e.navigate("invoice-create",{invoiceType:"JobWork",subType:a}),g=document.getElementById("jwEmptyCreateBtn");g&&(g.onclick=v),document.getElementById("jwBottomFabBtn").onclick=v,document.getElementById("jwSearchInp").oninput=f=>{o=f.target.value,c(m)},document.getElementById("jwFilterBtn").onclick=()=>{gi(s,f=>{s=f,c(m)})},n.querySelectorAll(".jw-tab-btn").forEach(f=>{f.onclick=()=>{a=f.dataset.jtab,c(m)}}),n.querySelectorAll(".jw-card").forEach(f=>{f.onclick=()=>{const i=m.find(y=>String(y.id)===f.dataset.id);i&&Yt(i,e,{moduleKey:"job-work",onDone:d})}})}d()}async function xi(n,e,{moduleKey:a,title:o}){if(a==="proforma")return yi(n,e);if(a==="job-work")return hi(n,e);if(wt[a])return vi(n,e,wt[a]);let s="",d="all";async function c(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${r(o)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("modBackBtn").onclick=()=>e.back();const l=await P(`/api/module-records?module=${encodeURIComponent(a)}`);m(l)}function m(l){const b=l.filter(u=>!(!ze(u.record_date,d)||s&&!String((u.title||"")+(u.party_name||"")+(u.doc_number||"")).toLowerCase().includes(s.toLowerCase())));n.innerHTML=`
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
              <div style="text-align:right"><div class="fw-700">${q(u.amount)}</div><span class="${Be(u.status)}">${r(u.status)}</span></div>
            </div>
            ${u.notes?`<div class="text-xs muted">${r(u.notes)}</div>`:""}
          </div>
        `}).join(""):`<div class="section-card muted" style="text-align:center">No ${r(o)} records yet. Tap + New to add one.</div>`}
      </div>`,document.getElementById("modBackBtn").onclick=()=>e.back(),document.getElementById("modSearchInp").oninput=u=>{s=u.target.value,m(l)},document.querySelectorAll("[data-mdr]").forEach(u=>{u.onclick=()=>{d=u.dataset.mdr,m(l)}}),document.getElementById("modAddBtn").onclick=()=>p(null),document.querySelectorAll(".mod-rec-card").forEach(u=>{u.onclick=()=>{const v=l.find(g=>String(g.id)===u.dataset.id);v&&p(v)}})}async function p(l){var i,y;const b=((i=e.boot)==null?void 0:i.business)||{},u=typeof(l==null?void 0:l.data)=="string"?(()=>{try{return JSON.parse(l.data)}catch{return{}}})():(l==null?void 0:l.data)||{};let v=[];try{v=await P("/api/invoices")}catch{}const g=((y=e.boot)==null?void 0:y.customers)||[],f=()=>a==="e-invoice"?`<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${r(u.irn||"")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${r(u.ack_no||"")}"></div></div>`:a==="eway-bills"?`<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${r(u.ewb_no||"")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(u.vehicle_no||"")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${r(u.transporter||"")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${r(u.distance_km||"")}"></div></div>`:a==="debit-notes"||a==="credit-notes"?`<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${r(u.linked_invoice||"")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${r(u.reason||"Sales/Purchase Return")}"></div></div>`:a==="delivery-challans"||a==="job-work"?`<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${r(u.vehicle_no||"")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${r(u.purpose||(a==="job-work"?"Job Work":"Supply on Approval"))}"></div></div>`:a==="proforma-invoices"?`<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${r(u.valid_until||Le(Y(),15))}"></div>`:"";L({title:l?`Edit ${o}`:`New ${o}`,html:`
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${r((l==null?void 0:l.title)||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${r((l==null?void 0:l.doc_number)||"")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${r((l==null?void 0:l.record_date)||Y())}" required></div>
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
        </form>`,onOpen:()=>{const h=document.getElementById("modCancelBtn");if(h&&(h.onclick=F),document.getElementById("modLinkCustBtn").onclick=()=>vt({title:"Pick Customer",items:g,labelFn:S=>S.name,subFn:S=>S.gstin||S.phone||S.state||"",onSelect:S=>{document.getElementById("modPartyInp").value=S.name}}),document.getElementById("modLinkInvBtn").onclick=()=>vt({title:"Link Existing Invoice",items:v,labelFn:S=>`${S.number} · ${S.customer_name||"Customer"}`,subFn:S=>`${Q(S.invoice_date)} · ${q(S.grand_total)}`,onSelect:S=>{document.getElementById("modTitleInp").value||(document.getElementById("modTitleInp").value=`${o} - ${S.number}`),document.getElementById("modPartyInp").value=S.customer_name||"",document.getElementById("modAmtInp").value=Number(S.grand_total||0),document.getElementById("modDocNoInp").value||(document.getElementById("modDocNoInp").value=S.number);const T=document.querySelector('#modRecForm input[name="linked_invoice"]');T&&(T.value=S.number)}}),l){document.getElementById("modPrintBtn").onclick=()=>{const T={number:l.doc_number||`${a.toUpperCase()}-${l.id}`,invoice_date:l.record_date,customer_name:l.party_name||"Party",taxable_total:l.amount,grand_total:l.amount,notes:l.notes,items:[{product_name:l.title||o,quantity:1,unit:"NOS",rate:l.amount,total:l.amount}]};ge(re(T,b,o),T.number)},document.getElementById("modWaBtn").onclick=()=>{yt(`${o}: ${l.title||l.doc_number}
Party: ${l.party_name||"-"}
Date: ${Q(l.record_date)}
Amount: ${q(l.amount)}
- ${b.name||"Nest Books"}`)};const S=document.getElementById("modConvertProformaBtn");S&&(S.onclick=async()=>{var x,w;const T=g.find(B=>(B.name||"").toLowerCase()===(l.party_name||"").toLowerCase())||g[0],D=(w=(x=e.boot)==null?void 0:x.products)==null?void 0:w[0];if(!T||!D)return N("Ensure at least 1 customer and 1 product exist");const I=await P("/api/invoices",{method:"POST",body:JSON.stringify({customer_id:T.id,invoice_type:"Tax",invoice_date:Y(),notes:`Converted from Proforma ${l.doc_number||l.title}`,items:[{product_id:D.id,quantity:1,rate:Number(l.amount||D.sale_price||0),gst_rate:Number(D.gst_rate??18)}]})});await P(`/api/module-records/${l.id}`,{method:"PUT",body:JSON.stringify({...l,status:"Completed"})}),F(),N(`Converted to Tax Invoice ${I.number}`),c()})}const E=document.getElementById("modRecForm");E.onsubmit=async S=>{S.preventDefault();const T=Object.fromEntries(new FormData(E).entries()),D=["title","doc_number","record_date","party_name","amount","status","notes"],I={};Object.entries(T).forEach(([w,B])=>{D.includes(w)||(I[w]=B)});const x={module_key:a,title:T.title,doc_number:T.doc_number,record_date:T.record_date,party_name:T.party_name,amount:Number(T.amount||0),status:T.status,notes:T.notes,data:I};l?await P(`/api/module-records/${l.id}`,{method:"PUT",body:JSON.stringify(x)}):await P("/api/module-records",{method:"POST",body:JSON.stringify(x)}),F(),N(`${o} saved`),c()};const k=document.getElementById("modDelBtn");k&&(k.onclick=async()=>{await P(`/api/module-records/${l.id}`,{method:"DELETE"}),F(),N("Moved to Restore Deleted Docs"),c()})}})}c()}async function xn(n,e,a="customer",o="Payment Receipts"){const s=a==="customer",d=s?"Payment Receipt":"Payment Made",c=e.getScreenState?e.getScreenState(`pay:${a}`,{q:"",dateRange:"all",showFilters:!1}):{};let m=c.q||"",p=c.dateRange||"all",l=!!c.showFilters;const b=()=>{var g;return(g=e.setScreenState)==null?void 0:g.call(e,`pay:${a}`,{q:m,dateRange:p,showFilters:l})};async function u(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${r(d)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const g=await P(`/api/payments?party_type=${a}`);v(g)}function v(g){const f=g.filter(E=>!(!ze(E.payment_date,p)||m&&!String((E.party_name||"")+(E.reference||"")+(E.payment_mode||E.mode||"")).toLowerCase().includes(m.toLowerCase()))),i=!g.length&&!m&&p==="all";n.innerHTML=`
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
            ${Ue.map(E=>`<button type="button" class="filter-chip ${p===E.id?"active":""}" data-pdr="${E.id}">${E.label}</button>`).join("")}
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
        `:f.length?f.map(E=>`
          <div class="ref-inv-card pay-row-card" data-id="${E.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${r(E.party_name||"-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${E.reference?`#${r(E.reference)} · `:""}${Q(E.payment_date)} · ${r(E.payment_mode||E.mode||"Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${s?"#16a34a":"#dc2626"}">${q(E.amount)}</strong>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No records match filter.</div>'}
      </div>`,document.getElementById("pBackBtn").onclick=()=>e.back();const y=()=>e.navigate(s?"receipt-create":"payment-made-create");document.getElementById("pAddBtn").onclick=y;const h=document.getElementById("payEmptyCreateBtn");h&&(h.onclick=y),document.getElementById("payFilterToggleBtn").onclick=()=>{l=!l,b(),v(g)},document.getElementById("paySearchInp").oninput=E=>{m=E.target.value,b(),v(g)},document.querySelectorAll("[data-pdr]").forEach(E=>{E.onclick=()=>{p=E.dataset.pdr,b(),v(g)}}),document.querySelectorAll(".pay-row-card").forEach(E=>{E.onclick=()=>{var x;const k=f.find(w=>String(w.id)===E.dataset.id);if(!k)return;const S=k.payment_mode||k.mode||"Cash",T=((x=e.boot)==null?void 0:x.business)||{},D={number:k.reference||`REC-${k.id}`,invoice_date:k.payment_date,customer_name:k.party_name,taxable_total:k.amount,grand_total:k.amount,items:[{product_name:`${s?"Payment Receipt":"Payment"} (${S})${k.reference?` · ${k.reference}`:""}`,quantity:1,unit:"NOS",rate:k.amount,total:k.amount}]},I=re(D,T,d);L({title:`${s?"Payment Receipt":"Payment Voucher"} #${k.reference||k.id}`,html:`
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${r(k.party_name||"-")}</div>
              <div class="text-xs muted">${Q(k.payment_date)} · Mode: ${r(S)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${q(k.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,onOpen:()=>{document.getElementById("pRecPrintBtn").onclick=()=>ge(I,D.number),document.getElementById("pRecWaBtn").onclick=()=>be({html:I,filename:Ee("payment_receipt",D.number,k.party_name||T.name),title:`${d} ${D.number}`,text:Ae(k.party_name||T.name,T.name),preferWhatsApp:!0})}})}})}u()}async function wi(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("soBackBtn").onclick=()=>e.back();const o=await P("/api/sales-orders");n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${o.length?o.map(s=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(s.customer_name)}</div><div class="text-xs muted">${r(s.number)} · ${Q(s.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${q(s.grand_total)}</div><span class="${Be(s.status)}">${r(s.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${s.converted_invoice_id?"":`<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${s.id}">Convert to Invoice</button>`}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${s.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>'}
      </div>`,document.getElementById("soBackBtn").onclick=()=>e.back(),document.getElementById("soAddBtn").onclick=()=>ki(a,e),n.querySelectorAll(".so-conv").forEach(s=>{s.onclick=async()=>{await P(`/api/sales-orders/${s.dataset.id}/convert`,{method:"POST",body:"{}"}),N("Converted to Invoice"),await e.reloadBoot(),a()}}),n.querySelectorAll(".so-del").forEach(s=>{s.onclick=async()=>{await P(`/api/sales-orders/${s.dataset.id}`,{method:"DELETE"}),N("Moved to trash"),a()}})}a()}function ki(n,e){var c,m,p;const a=((c=e.boot)==null?void 0:c.customers)||[],o=((m=e.boot)==null?void 0:m.products)||[],s={customer_id:((p=a[0])==null?void 0:p.id)||"",order_date:Y(),due_date:Le(Y(),10),items:o[0]?[{product_id:o[0].id,product_name:o[0].name,quantity:1,rate:Number(o[0].sale_price||100),gst_rate:Number(o[0].gst_rate??18)}]:[]};function d(){L({title:"Create Sales Order",html:`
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
        </form>`,onOpen:()=>{document.getElementById("soCustSel").onchange=l=>{s.customer_id=l.target.value},document.getElementById("soDate").onchange=l=>{s.order_date=l.target.value},document.getElementById("soDue").onchange=l=>{s.due_date=l.target.value},document.getElementById("soAddItemBtn").onclick=()=>vt({title:"Add Product",items:o,labelFn:l=>l.name,subFn:l=>`${q(l.sale_price||0)} · Stock ${Number(l.current_stock??0)}`,onSelect:l=>{s.items.push({product_id:l.id,product_name:l.name,quantity:1,rate:Number(l.sale_price||0),gst_rate:Number(l.gst_rate??18)}),d()}}),document.querySelectorAll(".so-rem").forEach(l=>{l.onclick=()=>{s.items.length>1&&(s.items.splice(Number(l.dataset.idx),1),d())}}),document.querySelectorAll(".so-qty").forEach(l=>{l.oninput=()=>{s.items[Number(l.dataset.idx)].quantity=Number(l.value||1)}}),document.querySelectorAll(".so-rate").forEach(l=>{l.oninput=()=>{s.items[Number(l.dataset.idx)].rate=Number(l.value||0)}}),document.getElementById("soForm").onsubmit=async l=>{l.preventDefault(),await P("/api/sales-orders",{method:"POST",body:JSON.stringify({customer_id:Number(s.customer_id),order_date:s.order_date,due_date:s.due_date,items:s.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),F(),N("Sales Order saved"),n()}}})}d()}function Bi(n=""){const e=String(n||"").split(",").map(s=>s.trim()).filter(Boolean);let a="",o="";if(e.length&&/\b\d{6}\b/.test(e[e.length-1])){const s=e[e.length-1].match(/(\d{6})/);s&&(a=s[1])}return e.length>=2&&(o=e[e.length-1].replace(/[-\s]*\d{6}/,"").trim()||e[e.length-2]||""),{city:o,pincode:a}}async function Si(n,e,a={}){var I;const o=((I=e.boot)==null?void 0:I.business)||{},s=a.editId||null,d=a.editModuleId||null,c=a.invoiceType||"Tax";let m=`mob_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,p=!1,l=!0,b=null;const u=Te(o),v=o.state||"Andhra Pradesh (New)",g=o.state_code||ae(v,o.gstin||"")||"37",f={reverse_charge:"No",challan_no:"",vehicle_no:"",transporter:"",supply_date:Y(),po_number:"",bank:null,additional_fields:[],opt_f1:"",opt_v1:"",opt_f2:"",opt_v2:""};let i={invoice_type:c,sub_type:a.subType||(c==="JobWork"?"Job Work":c==="PurchaseInvoice"?"Purchase Invoice":c==="DeliveryChallan"?"Delivery Challan":c==="CreditNote"?"Credit Note":c==="DebitNote"?"Debit Note":""),retail_prefix:"",customer_id:"",number:"",invoice_date:Y(),due_date:c==="Retail"?Y():Le(Y(),15),supply_date:Y(),reverse_charge:"No",seller_state:v,seller_state_code:g,place_of_supply:v,place_of_supply_code:g,challan_no:"",vehicle_no:"",billing_address:"",billing_state:v,billing_state_code:g,customer_gstin:"",same_as_billing:!0,consignee_name:"",shipping_address:"",consignee_gstin:"",consignee_state:v,consignee_state_code:g,bank_account_holder:u.bank_account_holder,bank_account_number:u.bank_account_number,bank_ifsc:u.bank_ifsc,bank_name:u.bank_name,bank_branch:u.bank_branch,tax_inclusive:!1,cash_discount:0,additional_charges:0,round_off_auto:!0,terms_conditions:c==="Retail"?"This is an electronically generated document.":o.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,notes:"",include_signature:!0,attachment_url:a.attachmentUrl||"",payment_status:c==="Retail"?"Paid":"Unpaid",record_payment_amount:"",record_payment_mode:c==="Retail"?"Cash":"UPI",extra:f,items:[]};function y(x){var $,_,M;const B=(i.invoice_type==="PurchaseInvoice"?(($=e.boot)==null?void 0:$.suppliers)||[]:((_=e.boot)==null?void 0:_.customers)||[]).find(V=>String(V.id)===String(x));if(!B)return;const z=((M=e.boot)==null?void 0:M.business)||o,C=B.state||z.state||"Andhra Pradesh (New)",R=B.billing_state_code||ae(C,B.gstin||""),A=B.billing_address||B.address||"",O=B.shipping_address||"",G=B.same_as_billing!==void 0&&B.same_as_billing!==null?!!Number(B.same_as_billing):!O||O===A;i.customer_gstin=B.gstin||"",i.billing_address=A,i.billing_state=C,i.billing_state_code=R,i.place_of_supply=C,i.place_of_supply_code=R,i.same_as_billing=G,i.consignee_name=G?B.name||"":B.shipping_name||B.name||"",i.shipping_address=G?A:O||A,i.consignee_gstin=G?B.gstin||"":B.shipping_gstin||B.gstin||"",i.consignee_state=G?C:B.shipping_state||C,i.consignee_state_code=G?R:B.shipping_state_code||ae(B.shipping_state||C,B.shipping_gstin||B.gstin||"")}if(s)try{const x=await P(`/api/invoices/${s}`),w=x.extra_details&&typeof x.extra_details=="object"?x.extra_details:{},B=Te({bank_account_holder:x.bank_account_holder||u.bank_account_holder,bank_account_number:x.bank_account_number||u.bank_account_number,bank_ifsc:x.bank_ifsc||u.bank_ifsc,bank_name:x.bank_name||u.bank_name,bank_branch:x.bank_branch||u.bank_branch,bank_details:x.bank_details||o.bank_details||""}),z=x.billing_state||x.customer_state||x.place_of_supply||o.state||"Andhra Pradesh (New)",C=x.billing_state_code||ae(z,x.customer_gstin||""),R=x.seller_state||o.state||"Andhra Pradesh (New)",A=x.seller_state_code||o.state_code||ae(R,o.gstin||""),O=x.same_as_billing!==void 0&&x.same_as_billing!==null?!!Number(x.same_as_billing):!x.shipping_address||x.shipping_address===(x.billing_address||x.customer_address||"");i={...i,invoice_type:x.invoice_type||"Tax",customer_id:x.customer_id,number:x.number||"",invoice_date:x.invoice_date||Y(),due_date:x.due_date||Le(Y(),15),supply_date:x.supply_date||x.invoice_date||Y(),reverse_charge:x.reverse_charge||"No",seller_state:R,seller_state_code:A,place_of_supply:x.place_of_supply||z,place_of_supply_code:x.place_of_supply_code||C,challan_no:x.challan_no||"",vehicle_no:x.vehicle_no||"",billing_address:x.billing_address||x.customer_address||"",billing_state:z,billing_state_code:C,customer_gstin:x.customer_gstin||"",same_as_billing:O,consignee_name:x.consignee_name||x.customer_name||"",shipping_address:x.shipping_address||x.billing_address||"",consignee_gstin:x.consignee_gstin||x.customer_gstin||"",consignee_state:x.consignee_state||z,consignee_state_code:x.consignee_state_code||C,...B,cash_discount:Number(x.cash_discount||0),additional_charges:Number(x.additional_charges||0),round_off_auto:Number(x.round_off||0)!==0,terms_conditions:x.terms_conditions||o.terms_conditions||i.terms_conditions,notes:x.notes||"",include_signature:x.include_signature!==0,attachment_url:x.attachment_url||"",payment_status:x.status||"Unpaid",extra:{...f,...w,reverse_charge:x.reverse_charge||"No",supply_date:x.supply_date||x.invoice_date||Y(),challan_no:x.challan_no||"",vehicle_no:x.vehicle_no||""},items:(x.items||[]).map(G=>({product_id:G.product_id,name:G.product_name||"",hsn_sac:G.hsn_sac||"",quantity:Number(G.quantity||1),unit:G.unit||"PCS",rate:Number(G.rate||0),discount_rate:Number(G.discount_rate||0),gst_rate:Number(G.gst_rate||0)}))}}catch(x){N(x.message)}else if(d)try{const B=(await P(`/api/module-records?module=${encodeURIComponent(c==="JobWork"?"job-work":c==="DeliveryChallan"?"delivery-challans":c==="CreditNote"?"credit-notes":"debit-notes")}`)).find(z=>String(z.id)===String(d));if(B){const z=typeof B.data=="string"?(()=>{try{return JSON.parse(B.data)}catch{return{}}})():B.data||{};i={...i,sub_type:z.sub_type||i.sub_type,customer_id:z.customer_id||"",number:B.doc_number||"",invoice_date:B.record_date||Y(),billing_address:z.billing_address||"",customer_gstin:z.customer_gstin||"",notes:B.notes||"",terms_conditions:z.terms_conditions||i.terms_conditions,items:Array.isArray(z.items)?z.items.map(C=>({product_id:C.product_id,name:C.product_name||C.name||"Item",hsn_sac:C.hsn_sac||"",quantity:Number(C.quantity||1),unit:C.unit||"PCS",rate:Number(C.rate||0),discount_rate:Number(C.discount_rate||0),gst_rate:Number(C.gst_rate||0)})):[]}}}catch(x){N(x.message)}function h(){var V;const x=((V=e.boot)==null?void 0:V.business)||o,w=(i.place_of_supply||x.state)&&x.state&&i.place_of_supply!==x.state;let B=0,z=0,C=0,R=0,A=0,O=0;const G=i.items.map(J=>{const W=Number(J.quantity||0),X=Number(J.rate||0),U=Number(J.discount_rate||0),te=Number(J.gst_rate||0),fe=i.tax_inclusive&&te>0?X/(1+te/100):X,de=W*fe,K=de*(U/100),he=Math.max(0,de-K),ye=he*(te/100),se=w?ye:0,le=w?0:ye/2,He=w?0:ye/2;return B+=de,z+=K,C+=he,R+=le,A+=He,O+=se,{...J,effective_rate:Number(fe.toFixed(4)),taxable_amount:he,cgst:le,sgst:He,igst:se,total:he+ye}}),$=C+R+A+O-Number(i.cash_discount||0)+Number(i.additional_charges||0),_=i.round_off_auto?Math.round($)-$:0,M=Math.max(0,$+_);return{interState:w,subtotal:B,discountTotal:z,taxable:C,cgst:R,sgst:A,igst:O,roundOff:_,grand:M,computedItems:G}}function E(x){const w=i.items[x];w&&L({title:`Edit ${w.name}`,html:`
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${w.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${Bt.map(B=>`<option ${B===w.unit?"selected":""}>${B}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${w.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${w.discount_rate||0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${at.map(B=>`<option value="${B}" ${Number(w.gst_rate)===B?"selected":""}>${B}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r(w.hsn_sac||"")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,onOpen:()=>{document.getElementById("editLineForm").onsubmit=B=>{B.preventDefault();const z=Object.fromEntries(new FormData(B.target).entries());i.items[x]={...w,quantity:Number(z.quantity||1),unit:z.unit,rate:Number(z.rate||0),discount_rate:Number(z.discount_rate||0),gst_rate:Number(z.gst_rate||0),hsn_sac:z.hsn_sac},F(),k()}}})}function k(){var J,W,X;if(i.invoice_type==="Retail"){T();return}const x=((J=e.boot)==null?void 0:J.business)||{},w=i.invoice_type==="PurchaseInvoice"?((W=e.boot)==null?void 0:W.suppliers)||[]:((X=e.boot)==null?void 0:X.customers)||[],B=h(),z=w.find(U=>String(U.id)===String(i.customer_id)),C=i.invoice_type==="Retail"?"Retail Invoice":i.invoice_type==="Proforma"?"Proforma Invoice":i.invoice_type==="DebitNote"?"Debit Note":i.invoice_type==="CreditNote"?i.sub_type||"Credit Note":i.invoice_type==="DeliveryChallan"?i.sub_type||"Delivery Challan":i.invoice_type==="PurchaseInvoice"?i.sub_type||"Purchase Invoice":i.invoice_type==="Export"?"Export Invoice":"Tax Invoice/E-Invoice",R=i.invoice_type==="Proforma",A=i.invoice_type==="DebitNote",O=i.invoice_type==="CreditNote",G=i.invoice_type==="DeliveryChallan",$=i.invoice_type==="JobWork",_=i.invoice_type==="PurchaseInvoice",M=A||O||G||$,V=s||d?$?`Edit ${i.sub_type||"Job Work"}`:_?"Edit Purchase Invoice":G?`Edit ${i.sub_type||"Delivery Challan"}`:O?"Edit Credit Note":A?"Edit Debit Note":R?"Edit Proforma Invoice":"Edit Invoice":$?`Create ${i.sub_type||"Job Work"}`:_?"Create Purchase Invoice":G?`Create ${i.sub_type||"Delivery Challan"}`:O?"Create Credit Note":A?"Create Debit Note":R?"Create Proforma Invoice":"Create Invoice";n.innerHTML=`
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${r(V)}</h1>
        </div>
        ${$?"":'<button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>'}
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
      `:_?`
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:24px;overflow-x:auto">
          ${["Purchase Invoice","Bill Of Supply"].map(U=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="purSubType" value="${U}" ${(i.sub_type||"Purchase Invoice")===U?"checked":""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${U}</span>
            </label>
          `).join("")}
        </div>
      `:$?"":`
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${r(C)}</span>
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
                ${$e.map(U=>`<option value="${r(U)}" ${U===i.seller_state?"selected":""}>${r(U)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>State Code</label><input class="input" id="invSellerCodeInp" value="${r(i.seller_state_code||"")}" placeholder="37" maxlength="4"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Place of Supply</label>
              <select class="select" id="invPosSel">
                ${$e.map(U=>`<option value="${r(U)}" ${U===i.place_of_supply?"selected":""}>${r(U)}</option>`).join("")}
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
              ${x.logo_url?`<img src="${r(Re(x.logo_url))}" alt="Logo" style="width:44px;height:44px;border-radius:8px;object-fit:contain;border:1px solid #e2e8f0;background:#fff">`:""}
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
              <span>👤</span><span>${_?"Seller Details":"Customer Details"}</span>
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
                  <select class="select" id="invBillStateSel" style="flex:1;min-width:0">${$e.map(U=>`<option value="${r(U)}" ${U===i.billing_state?"selected":""}>${r(U)}</option>`).join("")}</select>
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
                      <select class="select" id="invConsStateSel" style="flex:1;min-width:0">${$e.map(U=>`<option value="${r(U)}" ${U===i.consignee_state?"selected":""}>${r(U)}</option>`).join("")}</select>
                      <input class="input" id="invConsStateCodeInp" value="${r(i.consignee_state_code||"")}" placeholder="37" maxlength="4" style="width:54px;text-align:center">
                    </div>
                  </div>
                </div>
              </div>
            `}
          `:`
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">${_?"+ Add Seller":"+ Select Buyer"}</button>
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

          ${B.computedItems.map((U,te)=>`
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
        ${!s&&!M&&!_?`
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

            ${G||_||$?`
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${i.notes?"Edit":"+ Add"}</button>
              </div>
            `:""}

            ${_?`
              <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Purchase Document</span></div>
                <button type="button" id="optAttachDocBtn" style="width:104px;height:124px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden">
                  ${i.attachment_url?`<img src="${r(Re(i.attachment_url))}" alt="Attached bill" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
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
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(B.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${s||d?_?"Update Purchase Invoice":M?"Update":R?"Update Proforma Invoice":"Update Invoice":_?"Save Purchase Invoice":M?"Save":R?"Save Proforma Invoice":"Save Invoice"}
        </button>
      </div>
    `,S()}function S(){document.getElementById("invFormBackBtn").onclick=()=>e.back();const x=document.getElementById("retGearBtn");x&&(x.onclick=()=>{const $={number:i.number||"RET-1",invoice_date:i.invoice_date,invoice_type:"Retail",customer_name:(selBuyer==null?void 0:selBuyer.name)||"Cash Sale",billing_address:i.billing_address||(selBuyer==null?void 0:selBuyer.billing_address)||"",customer_gstin:i.customer_gstin||(selBuyer==null?void 0:selBuyer.gstin)||"",taxable_total:t.taxable,cgst_total:t.cgst,sgst_total:t.sgst,igst_total:t.igst,grand_total:t.grand,items:t.computedItems.map(_=>({..._,product_name:_.name}))};Ct(e,$,i,()=>k())});const w=document.getElementById("invGearBtn");w&&(w.onclick=()=>{var V;const $=h(),_=(((V=e.boot)==null?void 0:V.customers)||[]).find(J=>String(J.id)===String(i.customer_id)),M={number:i.number||"INV1",invoice_date:i.invoice_date,due_date:i.due_date,supply_date:i.supply_date||i.invoice_date,reverse_charge:i.reverse_charge||"No",seller_state:i.seller_state,seller_state_code:i.seller_state_code,place_of_supply:i.place_of_supply,place_of_supply_code:i.place_of_supply_code,challan_no:i.challan_no,vehicle_no:i.vehicle_no,invoice_type:i.invoice_type,customer_name:(_==null?void 0:_.name)||"Sample Buyer",billing_address:i.billing_address||(_==null?void 0:_.billing_address)||"",customer_gstin:i.customer_gstin||(_==null?void 0:_.gstin)||"",customer_phone:(_==null?void 0:_.phone)||"",customer_state:i.billing_state||i.place_of_supply,billing_state:i.billing_state||i.place_of_supply,billing_state_code:i.billing_state_code||i.place_of_supply_code,same_as_billing:i.same_as_billing?1:0,consignee_name:i.same_as_billing?(_==null?void 0:_.name)||"Sample Buyer":i.consignee_name,shipping_address:i.same_as_billing?i.billing_address||(_==null?void 0:_.billing_address)||"":i.shipping_address,consignee_gstin:i.same_as_billing?i.customer_gstin||(_==null?void 0:_.gstin)||"":i.consignee_gstin,consignee_state:i.same_as_billing?i.billing_state||i.place_of_supply:i.consignee_state,consignee_state_code:i.same_as_billing?i.billing_state_code||i.place_of_supply_code:i.consignee_state_code,bank_account_holder:i.bank_account_holder,bank_account_number:i.bank_account_number,bank_ifsc:i.bank_ifsc,bank_name:i.bank_name,bank_branch:i.bank_branch,upi_id:curBiz.upi_id||"",taxable_total:$.taxable,cgst_total:$.cgst,sgst_total:$.sgst,igst_total:$.igst,grand_total:$.grand,terms_conditions:i.terms_conditions,include_signature:i.include_signature?1:0,items:$.computedItems.map(J=>({product_name:J.name,hsn_sac:J.hsn_sac,quantity:J.quantity,unit:J.unit,rate:J.rate,discount_rate:J.discount_rate,gst_rate:J.gst_rate,total:J.total}))};Ct(e,M,i,()=>k())}),document.querySelectorAll('input[name="cnSubType"]').forEach($=>{$.onchange=()=>{$.checked&&(i.sub_type=$.value)}}),document.querySelectorAll('input[name="dcSubType"]').forEach($=>{$.onchange=()=>{$.checked&&(i.sub_type=$.value,k())}}),document.querySelectorAll('input[name="purSubType"]').forEach($=>{$.onchange=()=>{$.checked&&(i.sub_type=$.value)}});const B=document.getElementById("optAttachDocBtn");B&&(B.onclick=async()=>{const $=await je();if(!$)return;const _=await P("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:$.dataBase64,folder:"purchases",filename:$.filename})});i.attachment_url=_.url,N("Purchase document attached"),k()});const z=document.getElementById("optNotesBtn");z&&(z.onclick=()=>{L({title:"Notes",html:`<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${r(i.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("dcNotesForm").onsubmit=$=>{$.preventDefault(),i.notes=$.target.notes.value.trim(),F(),k()}}})});const C=document.getElementById("invTypePickBtn");C&&(C.onclick=()=>{L({title:"Select Invoice Type",html:`
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,onOpen:()=>{document.querySelectorAll("[data-picktype]").forEach($=>{$.onclick=()=>{var _;if(i.invoice_type=$.dataset.picktype,i.invoice_type==="Retail"){const M=(((_=e.boot)==null?void 0:_.customers)||[]).find(V=>/cash|walk[-\s]?in/i.test(V.name||""));M&&!i.customer_id&&(i.customer_id=M.id,y(M.id)),i.payment_status="Paid"}F(),k()}})}})});const R=($,_)=>{const M=document.getElementById($);M&&(M.oninput=V=>_(V.target.value))},A=($,_)=>{const M=document.getElementById($);M&&(M.onchange=V=>_(V.target.value,V.target))};R("invNoInp",$=>{i.number=$}),A("invDateInp",$=>{i.invoice_date=$}),A("invSupplyDateInp",$=>{i.supply_date=$,i.extra.supply_date=$}),A("invRevChargeSel",$=>{i.reverse_charge=$,i.extra.reverse_charge=$}),A("invSellerStateSel",$=>{var M;i.seller_state=$;const _=ae($,(((M=e.boot)==null?void 0:M.business)||{}).gstin||"");if(_){i.seller_state_code=_;const V=document.getElementById("invSellerCodeInp");V&&(V.value=_)}}),R("invSellerCodeInp",$=>{i.seller_state_code=$.trim()}),A("invPosSel",$=>{i.place_of_supply=$,i.place_of_supply_code=ae($,i.customer_gstin||""),k()}),R("invChallanInp",$=>{i.challan_no=$,i.extra.challan_no=$}),R("invVehicleInp",$=>{i.vehicle_no=$.toUpperCase(),i.extra.vehicle_no=$.toUpperCase()}),A("invDueDateInp",$=>{i.due_date=$}),A("invPayStatusSel",$=>{i.payment_status=$}),document.getElementById("invEditBizRowBtn").onclick=()=>Me(e,()=>{var M;const $=((M=e.boot)==null?void 0:M.business)||{},_=Te($);i.seller_state=$.state||i.seller_state,i.seller_state_code=$.state_code||ae(i.seller_state,$.gstin||""),i.bank_account_holder=_.bank_account_holder||i.bank_account_holder,i.bank_account_number=_.bank_account_number||i.bank_account_number,i.bank_ifsc=_.bank_ifsc||i.bank_ifsc,i.bank_name=_.bank_name||i.bank_name,i.bank_branch=_.bank_branch||i.bank_branch,k()}),R("invBillAddrInp",$=>{i.billing_address=$}),R("invCustGstinInp",$=>{i.customer_gstin=$.toUpperCase().trim();const _=ae("",i.customer_gstin);if(_){i.billing_state_code=_,i.place_of_supply_code=_;const M=document.getElementById("invBillStateCodeInp");M&&(M.value=_)}}),A("invBillStateSel",$=>{i.billing_state=$,i.place_of_supply=$;const _=ae($,i.customer_gstin||"");_&&(i.billing_state_code=_,i.place_of_supply_code=_),k()}),R("invBillStateCodeInp",$=>{i.billing_state_code=$.trim(),i.place_of_supply_code=$.trim()}),A("invSameBillChk",($,_)=>{var M;if(i.same_as_billing=_.checked,_.checked){const V=(((M=e.boot)==null?void 0:M.customers)||[]).find(J=>String(J.id)===String(i.customer_id));i.consignee_name=(V==null?void 0:V.name)||i.consignee_name,i.shipping_address=i.billing_address,i.consignee_gstin=i.customer_gstin,i.consignee_state=i.billing_state,i.consignee_state_code=i.billing_state_code}k()}),R("invConsNameInp",$=>{i.consignee_name=$}),R("invShipAddrInp",$=>{i.shipping_address=$}),R("invConsGstinInp",$=>{i.consignee_gstin=$.toUpperCase().trim();const _=ae("",i.consignee_gstin);if(_){i.consignee_state_code=_;const M=document.getElementById("invConsStateCodeInp");M&&(M.value=_)}}),A("invConsStateSel",$=>{i.consignee_state=$;const _=ae($,i.consignee_gstin||"");if(_){i.consignee_state_code=_;const M=document.getElementById("invConsStateCodeInp");M&&(M.value=_)}}),R("invConsStateCodeInp",$=>{i.consignee_state_code=$.trim()}),document.getElementById("selectBuyerBtn").onclick=()=>Ye(e,$=>{i.customer_id=$.id,y($.id),k()},{mode:i.invoice_type==="PurchaseInvoice"?"seller":"buyer"}),document.getElementById("addItemOverlayBtn").onclick=()=>nt(e,i.items,$=>{i.items=$,k()});const O=document.getElementById("invTaxIncChk");O&&(O.onchange=$=>{i.tax_inclusive=$.target.checked,k()}),document.querySelectorAll(".edit-line-btn").forEach($=>{$.onclick=()=>E(Number($.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach($=>{$.onclick=()=>{i.items.splice(Number($.dataset.idx),1),k()}});const G=document.getElementById("recPaySheetBtn");G&&(G.onclick=()=>{const $=h().grand;L({title:"Receive Payment",html:`
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${r(i.record_payment_amount||($?$.toFixed(2):""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash","UPI","Bank Transfer","Card","Cheque"].map(_=>`<option ${i.record_payment_mode===_?"selected":""}>${_}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,onOpen:()=>{document.getElementById("invPaySheetForm").onsubmit=_=>{_.preventDefault();const M=Number(_.target.amount.value||0);i.record_payment_amount=M>0?String(M):"",i.record_payment_mode=_.target.mode.value,M>=$&&$>0?i.payment_status="Paid":M>0&&(i.payment_status="Partial"),F(),k()}}})}),document.getElementById("toggleOptionalBtn").onclick=()=>{l=!l,k()},l&&(document.getElementById("optTransportBtn").onclick=()=>{L({title:"Transport Details",html:`<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${r(i.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${r(i.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${r(i.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${i.extra.reverse_charge==="No"?"selected":""}>No</option><option ${i.extra.reverse_charge==="Yes"?"selected":""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,onOpen:()=>{document.getElementById("trpForm").onsubmit=$=>{$.preventDefault();const _=Object.fromEntries(new FormData($.target).entries());i.extra={...i.extra,..._},i.challan_no=_.challan_no||"",i.vehicle_no=(_.vehicle_no||"").toUpperCase(),i.supply_date=_.supply_date||i.supply_date,i.reverse_charge=_.reverse_charge||"No",F(),k()}}})},document.getElementById("optAddFieldBtn").onclick=()=>{L({title:"Add Custom Field",html:'<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>',onOpen:()=>{document.getElementById("afForm").onsubmit=$=>{$.preventDefault(),i.extra.additional_fields.push({label:$.target.label.value,value:$.target.value.value}),F(),k()}}})},document.querySelectorAll(".rem-add-field").forEach($=>{$.onclick=()=>{i.extra.additional_fields.splice(Number($.dataset.i),1),k()}}),document.getElementById("optOtherBtn").onclick=()=>{L({title:"Other Details & Charges",html:`<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${i.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${i.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${i.round_off_auto?"checked":""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${r(i.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,onOpen:()=>{document.getElementById("othForm").onsubmit=$=>{$.preventDefault(),i.cash_discount=Number($.target.cash_discount.value||0),i.additional_charges=Number($.target.additional_charges.value||0),i.round_off_auto=$.target.round_off.checked,i.notes=$.target.notes.value,F(),k()}}})},document.getElementById("optBankBtn").onclick=()=>{var M;const $=((M=e.boot)==null?void 0:M.business)||{},_=Te({...$,...i});L({title:"Bank Details for Invoice",html:`<form id="bnkInvForm">
            <div class="field"><label>Account Holder Name</label><input class="input" name="bank_account_holder" value="${r(_.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
            <div class="row-2">
              <div class="field"><label>Account Number</label><input class="input" name="bank_account_number" value="${r(_.bank_account_number)}" placeholder="922020039990790"></div>
              <div class="field"><label>IFSC Code</label><input class="input" name="bank_ifsc" value="${r(_.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Bank Name</label><input class="input" name="bank_name" value="${r(_.bank_name)}" placeholder="Axis Bank"></div>
              <div class="field"><label>Bank Branch Name</label><input class="input" name="bank_branch" value="${r(_.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
            </div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${r($.upi_id||"")}" placeholder="business@upi"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("bnkInvForm").onsubmit=async V=>{V.preventDefault();const J=Object.fromEntries(new FormData(V.target).entries()),W=(J.bank_ifsc||"").trim().toUpperCase();if(W&&!Ht(W)){N("Invalid IFSC Code (format: e.g. UTIB0001888)");return}const X={bank_account_holder:(J.bank_account_holder||"").trim(),bank_account_number:(J.bank_account_number||"").trim(),bank_ifsc:W,bank_name:(J.bank_name||"").trim(),bank_branch:(J.bank_branch||"").trim(),upi_id:(J.upi_id||"").trim()},U=Gt(X);Object.assign(i,X),await P("/api/business",{method:"PUT",body:JSON.stringify({...$,...X,bank_details:U})}),await e.reloadBoot(),F(),N("Bank details saved"),k()}}})},document.getElementById("optTermsBoxBtn").onclick=()=>{L({title:"Terms and Conditions",html:`<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${r(i.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,onOpen:()=>{document.getElementById("trmForm").onsubmit=$=>{$.preventDefault(),i.terms_conditions=$.target.terms.value,F(),k()}}})},document.getElementById("optSigBtn").onclick=()=>{L({title:"Signature and Stamp",html:`<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${i.include_signature?"checked":""}><span class="slider"></span></label></div>`,onOpen:()=>{document.getElementById("sigModChk").onchange=$=>{i.include_signature=$.target.checked,k()}}})}),document.getElementById("totBreakupBtn").onclick=()=>{const $=h();L({title:"Invoice Tax & Amount Summary",html:`
          <div class="list-row"><span>Subtotal</span><strong>${q($.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${q($.taxable)}</strong></div>
          ${$.interState?`<div class="list-row"><span>IGST</span><strong>${q($.igst)}</strong></div>`:`<div class="list-row"><span>CGST</span><strong>${q($.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${q($.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${q($.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${q($.grand)}</strong></div>`})},document.getElementById("saveInvoiceBtn").onclick=()=>D()}function T(){var G,$;const x=((G=e.boot)==null?void 0:G.business)||{},w=(($=e.boot)==null?void 0:$.customers)||[],B=h(),z=w.find(_=>String(_.id)===String(i.customer_id)),C=Number((B.cgst+B.sgst+B.igst).toFixed(2)),R=_=>Number(_||0).toFixed(2),A=_=>Number(_||0)%1===0?String(Number(_||0)):Number(_||0).toFixed(2);n.innerHTML=`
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
        ${i.items.map((_,M)=>{const V=Number(_.quantity||0)*Number(_.rate||0)*(1-Number(_.discount_rate||0)/100);return`
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${r(_.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${M}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${M}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${A(_.quantity)} x ${A(_.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${A(V)}</strong>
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
            <strong style="color:#111827">${R(B.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${R(B.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${R(C)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${R(C)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${R(B.grand)}</span></div>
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
    `,document.getElementById("invFormBackBtn").onclick=()=>e.back();const O=document.getElementById("retGearBtn");if(O&&(O.onclick=()=>{const _={number:i.number||"RET-1",invoice_date:i.invoice_date,invoice_type:"Retail",customer_name:(z==null?void 0:z.name)||"Cash Sale",billing_address:i.billing_address||(z==null?void 0:z.billing_address)||"",customer_gstin:i.customer_gstin||(z==null?void 0:z.gstin)||"",taxable_total:B.taxable,cgst_total:B.cgst,sgst_total:B.sgst,igst_total:B.igst,grand_total:B.grand,items:B.computedItems.map(M=>({...M,product_name:M.name}))};Ct(e,_,i,()=>k())}),document.getElementById("retDateInp").onchange=_=>{i.invoice_date=_.target.value},document.getElementById("retPrefixInp").oninput=_=>{i.retail_prefix=_.target.value},document.getElementById("retNoInp").oninput=_=>{i.number=_.target.value},document.getElementById("retEditBizBtn").onclick=()=>Me(e,()=>k()),document.getElementById("retAddBuyerBtn").onclick=()=>_i(e,_=>{i.customer_id=_.id,y(_.id),k()}),document.getElementById("retPickBuyerListBtn").onclick=()=>Ye(e,_=>{i.customer_id=_.id,y(_.id),k()}),document.getElementById("retAddProdBtn").onclick=()=>nt(e,i.items,_=>{i.items=_,k()},{defaultGstZero:!0}),document.querySelectorAll(".edit-line-btn").forEach(_=>{_.onclick=()=>E(Number(_.dataset.idx))}),document.querySelectorAll(".rem-line-btn").forEach(_=>{_.onclick=()=>{i.items.splice(Number(_.dataset.idx),1),k()}}),document.getElementById("retOptF1").oninput=_=>{i.extra.opt_f1=_.target.value},document.getElementById("retOptV1").oninput=_=>{i.extra.opt_v1=_.target.value},document.getElementById("retOptF2").oninput=_=>{i.extra.opt_f2=_.target.value},document.getElementById("retOptV2").oninput=_=>{i.extra.opt_v2=_.target.value},document.getElementById("retTermsInp").oninput=_=>{i.terms_conditions=_.target.value},document.getElementById("saveInvoiceBtn").onclick=()=>D(),b){const _=b,M=re(_,x,"Retail Invoice"),V=Ee("retail_invoice",_.number,_.customer_name||x.name),J=Ae(_.customer_name||x.name,x.name);document.getElementById("retBarPreview").onclick=()=>xt(_.id,e),document.getElementById("retBarSend").onclick=()=>be({html:M,filename:V,title:`Retail Invoice ${_.number}`,text:J,phone:_.customer_phone||"",preferWhatsApp:!0}),document.getElementById("retBarShare").onclick=()=>be({html:M,filename:V,title:`Retail Invoice ${_.number}`,text:J,phone:_.customer_phone||"",preferWhatsApp:!1}),document.getElementById("retBarDownload").onclick=()=>be({html:M,filename:V,title:`Retail Invoice ${_.number}`,text:""}),document.getElementById("retBarPrint").onclick=()=>ge(M,_.number)}}async function D(){var w,B,z,C,R;if(p)return;if(!i.customer_id&&i.invoice_type==="Retail"){const A=((w=e.boot)==null?void 0:w.customers)||[],O=A.find(G=>/cash|walk[-\s]?in/i.test(G.name||""))||A[0];O&&(i.customer_id=O.id)}if(!i.customer_id){N("Select a Buyer first");return}if(!i.items.length){N("Add at least one item");return}p=!0;const x=document.getElementById("saveInvoiceBtn");x&&(x.disabled=!0,x.textContent="Saving...");try{const A=h(),O=[i.extra.opt_f1&&i.extra.opt_v1?`${i.extra.opt_f1}: ${i.extra.opt_v1}`:"",i.extra.opt_f2&&i.extra.opt_v2?`${i.extra.opt_f2}: ${i.extra.opt_v2}`:""].filter(Boolean),G=[i.notes,...O,...i.extra.additional_fields.map(W=>`${W.label}: ${W.value}`)].filter(Boolean).join(" | ");let $=i.number.trim();$&&i.retail_prefix.trim()&&!$.startsWith(i.retail_prefix.trim())&&($=`${i.retail_prefix.trim()}${$}`);const _=(i.invoice_type==="PurchaseInvoice"?((B=e.boot)==null?void 0:B.suppliers)||[]:((z=e.boot)==null?void 0:z.customers)||[]).find(W=>String(W.id)===String(i.customer_id)),M={customer_id:Number(i.customer_id),number:$||void 0,invoice_date:i.invoice_date,due_date:i.due_date,supply_date:i.supply_date||i.invoice_date,reverse_charge:i.reverse_charge||"No",seller_state:i.seller_state,seller_state_code:i.seller_state_code,place_of_supply:i.place_of_supply,place_of_supply_code:i.place_of_supply_code||ae(i.place_of_supply,i.customer_gstin||""),challan_no:i.challan_no||"",vehicle_no:i.vehicle_no||"",invoice_type:i.invoice_type,billing_address:i.billing_address,billing_state:i.billing_state||i.place_of_supply,billing_state_code:i.billing_state_code||i.place_of_supply_code,customer_gstin:i.customer_gstin,same_as_billing:i.same_as_billing?1:0,consignee_name:i.same_as_billing?(_==null?void 0:_.name)||"":i.consignee_name,shipping_address:i.same_as_billing?i.billing_address:i.shipping_address,consignee_gstin:i.same_as_billing?i.customer_gstin:i.consignee_gstin,consignee_state:i.same_as_billing?i.billing_state||i.place_of_supply:i.consignee_state,consignee_state_code:i.same_as_billing?i.billing_state_code||i.place_of_supply_code:i.consignee_state_code,bank_account_holder:i.bank_account_holder||"",bank_account_number:i.bank_account_number||"",bank_ifsc:i.bank_ifsc||"",bank_name:i.bank_name||"",bank_branch:i.bank_branch||"",extra_details:{transporter:i.extra.transporter||"",po_number:i.extra.po_number||"",additional_fields:i.extra.additional_fields||[],opt_f1:i.extra.opt_f1||"",opt_v1:i.extra.opt_v1||"",opt_f2:i.extra.opt_f2||"",opt_v2:i.extra.opt_v2||""},cash_discount:Number(i.cash_discount||0),additional_charges:Number(i.additional_charges||0),round_off:Number(A.roundOff.toFixed(2)),terms_conditions:i.terms_conditions,notes:G,attachment_url:i.attachment_url||null,include_signature:i.include_signature?1:0,status:i.payment_status,client_request_id:m,record_payment_amount:i.record_payment_amount?Number(i.record_payment_amount):0,record_payment_mode:i.record_payment_mode,items:A.computedItems.map(W=>({product_id:Number(W.product_id),hsn_sac:W.hsn_sac,quantity:Number(W.quantity||1),unit:W.unit,rate:Number(W.effective_rate||0),discount_rate:Number(W.discount_rate||0),gst_rate:Number(W.gst_rate||0)}))};if(i.invoice_type==="PurchaseInvoice"){await P("/api/purchases",{method:"POST",body:JSON.stringify({supplier_id:Number(i.customer_id),supplier_invoice_number:M.number||void 0,purchase_date:i.invoice_date,notes:G,attachment_url:i.attachment_url||null,items:A.computedItems.map(W=>({product_id:Number(W.product_id),quantity:Number(W.quantity||1),unit:W.unit,rate:Number(W.effective_rate||0),gst_rate:Number(W.gst_rate||0)}))})}),await e.reloadBoot(),N("Purchase Invoice saved & stock increased"),e.navigate("purchases");return}if(i.invoice_type==="DebitNote"||i.invoice_type==="CreditNote"||i.invoice_type==="DeliveryChallan"||i.invoice_type==="JobWork"){const W=i.invoice_type==="CreditNote",X=i.invoice_type==="DeliveryChallan",U=i.invoice_type==="JobWork",te=U?"job-work":X?"delivery-challans":W?"credit-notes":"debit-notes",fe=U?i.sub_type||"Job Work":X?i.sub_type||"Delivery Challan":W?i.sub_type||"Credit Note":i.sub_type||"Debit Note",de=U?"JW":X?"DC":W?"CN":"DN",K=(((C=e.boot)==null?void 0:C.customers)||[]).find(se=>String(se.id)===String(i.customer_id)),he={module_key:te,doc_number:M.number||`${de}-${Date.now().toString().slice(-4)}`,title:`${fe} - ${(K==null?void 0:K.name)||"Party"}`,party_name:(K==null?void 0:K.name)||"Party",record_date:i.invoice_date,amount:Number(A.grand.toFixed(2)),status:"Active",notes:G,data:{sub_type:fe,customer_id:Number(i.customer_id),customer_gstin:i.customer_gstin||(K==null?void 0:K.gstin)||"",customer_phone:(K==null?void 0:K.phone)||"",billing_address:i.billing_address,taxable_total:Number(A.taxable.toFixed(2)),cgst_total:Number(A.cgst.toFixed(2)),sgst_total:Number(A.sgst.toFixed(2)),igst_total:Number(A.igst.toFixed(2)),terms_conditions:i.terms_conditions,items:A.computedItems.map(se=>({product_id:se.product_id,product_name:se.name,hsn_sac:se.hsn_sac,quantity:se.quantity,unit:se.unit,rate:se.rate,discount_rate:se.discount_rate,gst_rate:se.gst_rate,total:se.total}))}};let ye;d?(ye=await P(`/api/module-records/${d}`,{method:"PUT",body:JSON.stringify(he)}),ye={id:d,...he,...ye},N(`${fe} updated`)):(ye={id:(await P("/api/module-records",{method:"POST",body:JSON.stringify(he)})).id,...he},N(`${fe} saved — opening PDF Draft`)),await Yt(ye,e,{moduleKey:te,onDone:()=>e.navigate(`module-${te}`)});return}const V=s||(b==null?void 0:b.id)||null;let J=V;if(V)await P(`/api/invoices/${V}`,{method:"PUT",body:JSON.stringify(M)}),N("Invoice updated");else{const W=await P("/api/invoices",{method:"POST",body:JSON.stringify(M)});J=W.id,W.number&&(i.number=W.number)}if(await e.reloadBoot(),i.invoice_type==="Retail"&&J)b=await P(`/api/invoices/${J}`),k(),$i(b,((R=e.boot)==null?void 0:R.business)||{});else if(J){N("Invoice saved — opening PDF Draft");const W=i.invoice_type==="Proforma"?"module-proforma":"invoices";await xt(J,e,{onDone:()=>e.navigate(W)})}else e.navigate(i.invoice_type==="Proforma"?"module-proforma":"invoices")}catch(A){N(A.message)}finally{p=!1,x&&(x.disabled=!1,x.textContent=i.invoice_type==="Retail"?b?"Update":s?"Save":"Create":s?"Update Invoice":"Save Invoice")}}k()}function Ct(n,e,a,o){var i;const s=((i=n.boot)==null?void 0:i.business)||{},d=e.invoice_type==="DebitNote",c=e.invoice_type==="CreditNote",m=e.invoice_type==="DeliveryChallan",p=e.invoice_type==="PurchaseInvoice",l=p?(a==null?void 0:a.sub_type)||"Purchase Invoice":m?(a==null?void 0:a.sub_type)||"Delivery Challan":c?(a==null?void 0:a.sub_type)||"Credit Note":d?"Debit Note":e.invoice_type==="Proforma"?"Proforma Invoice":e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice";let b=ot(l);const u={optional:!0,primary:!0,doc:!0,pdf:!0},v=document.createElement("div");v.className="ref-overlay-page";function g(y,h){return`<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${y}" ${h?"checked":""}><span class="slider"></span></label>`}function f(){const y=Wt(),h=p?(a==null?void 0:a.sub_type)||"Purchase Invoice":m?(a==null?void 0:a.sub_type)||"Delivery Challan":c?(a==null?void 0:a.sub_type)||"Credit Note":d?"Debit Note":e.invoice_type==="Proforma"?"Proforma Invoice":e.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",E=(e.items||[]).length>0,k={...e,number:e.number||"INV-1",customer_name:E?e.customer_name:"Sample Buyer Enterprises",billing_address:E?e.billing_address:"MG Road, Visakhapatnam, Andhra Pradesh, 530001",customer_gstin:E?e.customer_gstin:"37AABCU9603R1ZM",taxable_total:E?e.taxable_total:2375,cgst_total:E?e.cgst_total:213.75,sgst_total:E?e.sgst_total:213.75,grand_total:E?e.grand_total:2802.5,include_signature:y.show_signature?1:0,items:E?e.items:[{product_name:"Demo Product A",hsn_sac:"8471",quantity:2,unit:"PCS",rate:1e3,discount_rate:5,gst_rate:18,taxable_amount:1900,cgst:171,sgst:171,total:2242},{product_name:"Demo Service B",hsn_sac:"9983",quantity:1,unit:"NOS",rate:500,discount_rate:5,gst_rate:18,taxable_amount:475,cgst:42.75,sgst:42.75,total:560.5}]},S=re(k,s,h,b);v.innerHTML=`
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
            ${St.map(I=>`
              <button type="button" class="is-tpl-card" data-tpl="${I.key}" style="text-align:center;background:#fff;border:2px solid ${b===I.key?"#31398c":"#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${I.hdrBg};padding:3px 4px;border-bottom:${I.boxBdr==="none"?"1.5px solid #1e3a8a":I.boxBdr}">${I.previewLbl}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${I.boxBdr==="none"?"none":"1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${I.key==="Tally"||I.key==="Detailed"?`<div style="flex:1;border:1px solid #cbd5e1;background:${I.key==="Detailed"?"#dbeafe":"#fff"}"></div>`:""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${b===I.key?"#31398c":"#334155"}">${I.label}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${c?2:3},1fr);gap:10px;margin-bottom:12px">
          ${(c?[["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]:[["🏛","Bank & UPI","show_bank_upi"],["✍","Signature","show_signature"],["📋","Terms & Conditions","show_terms"]]).map(([I,x,w])=>`
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${I}</span>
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
              ${[["📦","Export Details","opt_export"],["🚚","Transport Details","opt_transport"],["📄","Other Details","opt_other"],["⊞","Additional Fields","opt_additional"]].map(([I,x,w])=>`
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${I}</span><span>${x}</span></span>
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
              ${[["Receive Payment When Creating Invoice","doc_receive_payment"],["Enable Cash Discount","doc_cash_discount"],["Enable Additional Charges","doc_additional_charges"],["Enable Round off","doc_round_off"],["Enable Party Balance","doc_party_balance"],["Enable Party-wise Limit","doc_party_limit"],["Auto Generate E-waybill","doc_auto_eway"],["Enable TCS For All Buyers","doc_tcs"],["Tax Inclusive Rates","doc_tax_inclusive"]].map(([I,x])=>`
                <div class="list-row" style="padding:10px 0"><span>${I}</span>${g(x,y[x])}</div>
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
              ${[["Business Slogan","show_business_slogan","business_slogan"],["Bottom Slogan","show_bottom_slogan","bottom_slogan"],["Document Header","show_header",""],["Original / Duplicate / Triplicate","show_copy_box",""],["Watermark","show_watermark","watermark"]].map(([I,x,w])=>`
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${I}</span>
                    ${w?`<button type="button" class="is-edit-pdf-txt" data-ek="${w}" data-lbl="${I}" style="color:#31398c;font-size:14px">✎</button>`:""}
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
      </div>`;const T=v.querySelector("#isPreviewScaler");T&&(v._cleanupPreview&&v._cleanupPreview(),v._cleanupPreview=De(T,S,{showZoomToggle:!1,compact:!0})),v.querySelector("#isBackBtn").onclick=()=>{v._cleanupPreview&&v._cleanupPreview(),v.remove(),o&&o()},v.querySelector("#isHelpBtn").onclick=()=>tt(),v.querySelector("#isGetItBtn").onclick=()=>Me(n,()=>f()),v.querySelectorAll(".is-tpl-card").forEach(I=>{I.onclick=()=>{b=_t(l,I.dataset.tpl),N(`${b==="Classic"?"Classic (Reference)":b} template selected`),f()}}),v.querySelectorAll(".is-sec-toggle").forEach(I=>{I.onclick=()=>{u[I.dataset.sec]=!u[I.dataset.sec],f()}}),v.querySelectorAll(".is-cfg-chk").forEach(I=>{I.onchange=x=>{const w=I.dataset.cfg,B=x.target.checked;gn({[w]:B}),w==="doc_round_off"&&(a.round_off_auto=B),w==="doc_tax_inclusive"&&(a.tax_inclusive=B),w==="show_signature"&&(a.include_signature=B),f()}});const D=v.querySelector("#isAddFieldsBtn");D&&(D.onclick=()=>{const I=window.prompt("Custom Field Name (e.g. PO Number)");if(!I)return;const x=window.prompt(`Default value for ${I}:`)||"";a.extra.additional_fields.push({label:I.trim(),value:x.trim()}),N(`Added field ${I}`)}),v.querySelectorAll(".is-prim-row").forEach(I=>{I.onclick=()=>{const x=I.dataset.act;if(x==="company")return Me(n,()=>f());if(x==="party")return Ye(n,()=>f());if(x==="items")return nt(n,a.items,w=>{a.items=w,f()});N("Configured in Invoice Form")}}),v.querySelectorAll(".is-edit-pdf-txt").forEach(I=>{I.onclick=()=>{const x=I.dataset.ek,w=y[x]||"",B=window.prompt(`Edit ${I.dataset.lbl}`,w);B!==null&&(gn({[x]:B.trim()}),f())}}),v.querySelector("#isRenameLabelsBtn").onclick=()=>N("Custom labels follow active template"),v.querySelector("#isResetDefaultBtn").onclick=()=>{Ka(),b="Classic",localStorage.setItem("nb_invoice_template","Classic"),N("Invoice settings reset to default"),f()}}document.body.appendChild(v),f()}function Me(n,e){var b;const a={...((b=n.boot)==null?void 0:b.business)||{}},o=Bi(a.address||""),s=Te(a);let d=a.logo_url||"";const c=a.state||"Andhra Pradesh (New)",m=a.state_code||ae(c,a.gstin||"")||"37",p=document.createElement("div");p.className="ref-overlay-page";function l(){const u=Re(d);p.innerHTML=`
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
            <select id="bzState">${$e.map(g=>`<option value="${r(g)}" ${g===c?"selected":""}>${r(g)}</option>`).join("")}</select>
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
      </div>`,document.getElementById("bizOvCloseBtn").onclick=()=>p.remove(),document.getElementById("bzLogoBtn").onclick=async()=>{const g=await je();if(!g)return;d=(await P("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:g.dataBase64,folder:"logos",filename:g.filename})})).url,N("Logo uploaded"),l()};const v=document.getElementById("bzRemLogoBtn");v&&(v.onclick=()=>{d="",l()}),document.getElementById("bzState").onchange=g=>{const f=ae(g.target.value,document.getElementById("bzGstin").value);f&&(document.getElementById("bzStateCode").value=f)},document.getElementById("bzGstin").oninput=g=>{const f=ae("",g.target.value);f&&(document.getElementById("bzStateCode").value=f)},document.getElementById("bizOvSaveBtn").onclick=async()=>{const g={bank_account_holder:document.getElementById("bzBankHolder").value.trim(),bank_account_number:document.getElementById("bzBankAcc").value.trim(),bank_ifsc:document.getElementById("bzBankIfsc").value.trim().toUpperCase(),bank_name:document.getElementById("bzBankName").value.trim(),bank_branch:document.getElementById("bzBankBranch").value.trim()},f={...a,name:document.getElementById("bzName").value.trim(),gstin:document.getElementById("bzGstin").value.trim().toUpperCase(),phone:document.getElementById("bzPhone").value.trim(),address:document.getElementById("bzAddr").value.trim(),city:document.getElementById("bzCity").value.trim(),state:document.getElementById("bzState").value,state_code:document.getElementById("bzStateCode").value.trim()||ae(document.getElementById("bzState").value,document.getElementById("bzGstin").value),pincode:document.getElementById("bzPin").value.trim(),pan:document.getElementById("bzPan").value.trim().toUpperCase(),email:document.getElementById("bzEmail").value.trim(),logo_url:d,...g,upi_id:document.getElementById("bzUpiId").value.trim(),bank_details:Gt(g)},i=Mn(f);if(i.length){N(i[0]);return}await P("/api/business",{method:"PUT",body:JSON.stringify(f)}),await n.reloadBoot(),p.remove(),N("Company & bank settings saved"),e&&e()}}document.body.appendChild(p),l()}function Ye(n,e,a={}){const o=a.mode==="seller";let s="",d=!1,c="all",m=[];try{m=JSON.parse(localStorage.getItem("nb_fav_parties")||"[]")}catch{m=[]}const p=document.createElement("div");p.className="ref-overlay-page";function l(){var v,g;const b=o?((v=n.boot)==null?void 0:v.suppliers)||[]:((g=n.boot)==null?void 0:g.customers)||[],u=b.filter(f=>{if(d&&!m.includes(f.id)||c==="gst"&&!f.gstin||c==="unreg"&&f.gstin)return!1;if(s.trim()){const i=s.toLowerCase();return((f.name||"")+" "+(f.gstin||"")+" "+(f.phone||"")).toLowerCase().includes(i)}return!0});p.innerHTML=`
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
      </div>`,document.getElementById("plBackBtn").onclick=()=>p.remove(),document.getElementById("plSearchInp").oninput=f=>{s=f.target.value,l()},document.getElementById("plFavBtn").onclick=()=>{d=!d,l()},document.getElementById("plViewBtn").onclick=()=>{c=c==="all"?"gst":c==="gst"?"unreg":"all",l()},document.getElementById("plImportBtn").onclick=()=>kt(n,()=>l(),{mode:a.mode}),document.getElementById("plNewBtn").onclick=()=>kt(n,f=>{var h,E;const y=(o?((h=n.boot)==null?void 0:h.suppliers)||[]:((E=n.boot)==null?void 0:E.customers)||[]).find(k=>String(k.id)===String(f));y?(p.remove(),e(y)):l()},{mode:a.mode}),p.querySelectorAll(".pl-star-btn").forEach(f=>{f.onclick=i=>{i.stopPropagation();const y=Number(f.dataset.cid);m=m.includes(y)?m.filter(h=>h!==y):[...m,y],localStorage.setItem("nb_fav_parties",JSON.stringify(m)),l()}}),p.querySelectorAll(".ref-party-card").forEach(f=>{f.onclick=()=>{const i=b.find(y=>String(y.id)===f.dataset.cid);p.remove(),i&&e&&e(i)}})}document.body.appendChild(p),l()}function _i(n,e){const a=document.createElement("div");a.className="ref-overlay-page",a.innerHTML=`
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
    </div>`,document.body.appendChild(a),document.getElementById("rabCloseBtn").onclick=()=>a.remove(),document.getElementById("rabSaveBtn").onclick=async()=>{var p,l,b;const o=document.getElementById("rabName").value.trim();if(!o)return N("Enter Buyer Name");const s=document.getElementById("rabEmail").value.trim(),d=document.getElementById("rabPhone").value.trim(),c=await P("/api/customers",{method:"POST",body:JSON.stringify({name:o,email:s,phone:d,state:((l=(p=n.boot)==null?void 0:p.business)==null?void 0:l.state)||"Andhra Pradesh"})});await n.reloadBoot(),a.remove(),N("Buyer added");const m=(((b=n.boot)==null?void 0:b.customers)||[]).find(u=>String(u.id)===String(c.id))||{id:c.id,name:o,email:s,phone:d};e&&e(m)}}function $i(n,e={}){L({html:`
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
      </div>`,onOpen:()=>{document.getElementById("waSentCloseBtn").onclick=()=>F(),document.getElementById("waOpenShareNowBtn").onclick=()=>{F();const a=n.invoice_type==="Retail"?"Retail Invoice":"Tax Invoice",o=n.invoice_type==="Retail"?"retail_invoice":"invoice",s=re(n,e,a);be({html:s,filename:Ee(o,n.number,n.customer_name||e.name),title:`${a} ${n.number}`,text:Ae(n.customer_name||e.name,e.name),phone:n.customer_phone||"",preferWhatsApp:!0})}}})}function nt(n,e,a,o={}){const s=o.defaultGstZero?0:null;let d="",c=!1,m=[];try{m=JSON.parse(localStorage.getItem("nb_fav_products")||"[]")}catch{m=[]}const p=e.map(u=>({...u})),l=document.createElement("div");l.className="ref-overlay-page";function b(){var f;const u=((f=n.boot)==null?void 0:f.products)||[],v=u.filter(i=>c&&!m.includes(i.id)?!1:d.trim()?((i.name||"")+" "+(i.hsn_sac||"")).toLowerCase().includes(d.toLowerCase()):!0),g=p.reduce((i,y)=>i+Number(y.quantity||0)*Number(y.rate||0)*(1+Number(y.gst_rate||0)/100),0);l.innerHTML=`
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
      </div>`,document.getElementById("prlBackBtn").onclick=()=>l.remove(),document.getElementById("prlDoneBtn").onclick=()=>{l.remove(),a(p)},document.getElementById("prlSearchInp").oninput=i=>{d=i.target.value,b()},document.getElementById("prlFavBtn").onclick=()=>{c=!c,b()},document.getElementById("prlImportBtn").onclick=()=>Ot(n,()=>b()),document.getElementById("prlNewBtn").onclick=()=>Ot(n,i=>{p.push({product_id:i.id,name:i.name,hsn_sac:i.hsn_sac||"",quantity:1,unit:i.primary_unit||"PCS",rate:Number(i.sale_price||0),discount_rate:0,gst_rate:s!==null?s:Number(i.gst_rate??18)}),b()}),l.querySelectorAll(".prl-add-btn").forEach(i=>{i.onclick=()=>{const y=u.find(h=>String(h.id)===i.dataset.pid);y&&(p.push({product_id:y.id,name:y.name,hsn_sac:y.hsn_sac||"",quantity:1,unit:y.primary_unit||"PCS",rate:Number(y.sale_price||0),discount_rate:0,gst_rate:s!==null?s:Number(y.gst_rate??18)}),b())}}),l.querySelectorAll(".prl-inc").forEach(i=>{i.onclick=()=>{const y=p.find(h=>String(h.product_id)===i.dataset.pid);y&&(y.quantity=Number(y.quantity||0)+1,b())}}),l.querySelectorAll(".prl-dec").forEach(i=>{i.onclick=()=>{const y=p.findIndex(h=>String(h.product_id)===i.dataset.pid);y!==-1&&(p[y].quantity>1?p[y].quantity-=1:p.splice(y,1),b())}}),l.querySelectorAll(".prl-more-btn").forEach(i=>{i.onclick=()=>{const y=Number(i.dataset.pid);m=m.includes(y)?m.filter(h=>h!==y):[...m,y],localStorage.setItem("nb_fav_products",JSON.stringify(m)),N(m.includes(y)?"Marked Favourite":"Removed from Favourites")}})}document.body.appendChild(l),b()}function kt(n,e,a={}){const o=a.mode==="seller";L({title:o?"Add New Seller":"Add New Customer",html:`
      <form id="qcForm">
        <div class="field"><label>${o?"Seller / Business Name":"Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${$e.map(s=>{var d,c;return`<option ${s===(((c=(d=n.boot)==null?void 0:d.business)==null?void 0:c.state)||"Andhra Pradesh")?"selected":""}>${r(s)}</option>`}).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${o?"address":"billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${o?"Save Seller":"Save Customer"}</button>
      </form>`,onOpen:()=>{const s=document.getElementById("qcForm");s.onsubmit=async d=>{d.preventDefault();const m=await P(o?"/api/suppliers":"/api/customers",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(s).entries()))});await n.reloadBoot(),F(),N(o?"Seller added":"Customer added"),e&&e(m.id)}}})}function Ot(n,e){L({title:"Add Product",html:`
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
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${Bt.map(a=>`<option>${a}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,onOpen:()=>{const a=document.getElementById("qpForm"),o=document.getElementById("qpCodeLbl"),s=a.querySelector('input[name="hsn_sac"]');a.querySelectorAll('input[name="item_kind"]').forEach(d=>{d.onchange=()=>{if(d.checked){const c=d.value==="Service";o&&(o.textContent=c?"SAC":"HSN"),s&&(s.placeholder=c?"SAC code":"HSN code")}}}),a.onsubmit=async d=>{d.preventDefault();const c=Object.fromEntries(new FormData(a).entries());delete c.item_kind;const m=await P("/api/products",{method:"POST",body:JSON.stringify(c)});await n.reloadBoot(),F(),N("Product added"),e&&e({id:m.id,...c})}}})}function Ii(n=[]){const e=n.map(a=>Number(String(a.number||"").replace(/\D+/g,""))).filter(a=>Number.isFinite(a)&&a>0);return String((e.length?Math.max(...e):0)+1)}async function Ei(n,e,a={}){var g,f;const o=((g=e.boot)==null?void 0:g.business)||{},s=a.editId||null;let d=null;if(s)try{d=await P(`/api/quotations/${s}`)}catch(i){N(i.message||"Could not load quotation")}let c=!0,m=!1;const l={prefix:"",number:(d==null?void 0:d.number)||Ii(((f=e.boot)==null?void 0:f.quotations)||[]),quotation_date:(d==null?void 0:d.quotation_date)||Y(),valid_until:(d==null?void 0:d.valid_until)||"",status:(d==null?void 0:d.status)||"Pending",customer_id:(d==null?void 0:d.customer_id)||"",place_of_supply:(d==null?void 0:d.customer_state)||o.state||"",notes:(d==null?void 0:d.notes)||"",terms_conditions:(d==null?void 0:d.terms_conditions)||o.terms_conditions||`1. This is an electronically generated document.
2. All disputes are subject to seller city jurisdiction.`,include_signature:!0,contact_person:"",contact_phone:"",show_bank_details:!!(o.bank_name||o.upi_id),additional_fields:[],items:((d==null?void 0:d.items)||[]).map(i=>({product_id:i.product_id,name:i.product_name||i.name||"Item",hsn_sac:i.hsn_sac||"",quantity:Number(i.quantity||1),unit:i.unit||"PCS",rate:Number(i.rate||0),discount_rate:Number(i.discount_rate||0),gst_rate:Number(i.gst_rate??18)}))};function b(){var D,I;const i=(((D=e.boot)==null?void 0:D.customers)||[]).find(x=>String(x.id)===String(l.customer_id)),y=((I=e.boot)==null?void 0:I.business)||o,h=l.place_of_supply&&y.state&&l.place_of_supply!==y.state;let E=0,k=0;const S=l.items.map(x=>{const w=Number(x.quantity||0),B=Number(x.rate||0),z=Number(x.discount_rate||0),C=Math.max(0,w*B*(1-z/100)),R=C*(Number(x.gst_rate||0)/100);return E+=C,k+=R,{...x,taxable:E,gst:R,total:C+R,isInter:h}}),T=E+k;return{taxable:E,gstTotal:k,grand:T,computedItems:S,cust:i}}function u(){const{cust:i,taxable:y,gstTotal:h,grand:E}=b();return{number:l.number||"1",quotation_date:l.quotation_date,valid_until:l.valid_until,status:l.status,customer_name:(i==null?void 0:i.name)||"Sample Buyer",billing_address:(i==null?void 0:i.billing_address)||"",customer_gstin:(i==null?void 0:i.gstin)||"",customer_phone:(i==null?void 0:i.phone)||"",customer_state:l.place_of_supply||(i==null?void 0:i.state)||"",taxable_total:y,cgst_total:h/2,sgst_total:h/2,igst_total:0,grand_total:E,notes:l.notes,terms_conditions:l.terms_conditions,include_signature:l.include_signature?1:0,items:l.items.map(k=>({product_name:k.name,hsn_sac:k.hsn_sac,quantity:k.quantity,unit:k.unit,rate:k.rate,discount_rate:k.discount_rate,gst_rate:k.gst_rate,total:Number(k.quantity||0)*Number(k.rate||0)*(1-Number(k.discount_rate||0)/100)*(1+Number(k.gst_rate||0)/100)}))}}function v(){var k;const i=((k=e.boot)==null?void 0:k.business)||o,{grand:y,cust:h}=b();n.innerHTML=`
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
          ${l.items.map((S,T)=>{const D=Number(S.quantity||0)*Number(S.rate||0)*(1-Number(S.discount_rate||0)/100)*(1+Number(S.gst_rate||0)/100);return`
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${T}" style="font-size:14px;color:#111827;cursor:pointer">${r(S.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${q(D)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${S.quantity} ${r(S.unit)} × ${q(S.rate)} · GST ${S.gst_rate}%${S.discount_rate?` · Disc ${S.discount_rate}%`:""}</span>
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
            <span>${c?"⌃":"⌄"}</span>
          </button>

          ${c?`
            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>🧾</span><span style="font-size:15px">Additional Fields</span></div>
              ${l.additional_fields.map((S,T)=>`
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${r(S.label)}:</strong> ${r(S.value)}</span>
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
    `,document.getElementById("qFormBackBtn").onclick=()=>e.back(),document.getElementById("qSettingsGearBtn").onclick=()=>Ai(e,u(),()=>v()),document.getElementById("qMetaRowBtn").onclick=()=>L({title:"Voucher Details",html:`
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
        </form>`,onOpen:()=>{document.getElementById("qMetaForm").onsubmit=S=>{S.preventDefault(),l.prefix=document.getElementById("qmPrefix").value,l.number=document.getElementById("qmNum").value.trim()||l.number,l.quotation_date=document.getElementById("qmDate").value||l.quotation_date,l.valid_until=document.getElementById("qmValid").value||"",F(),v()}}}),document.getElementById("qBizRowBtn").onclick=()=>Me(e,()=>v()),document.getElementById("qSelectBuyerBtn").onclick=()=>Ye(e,S=>{l.customer_id=S.id,l.place_of_supply=S.state||l.place_of_supply,v()});const E=document.getElementById("qClearBuyerBtn");E&&(E.onclick=()=>{l.customer_id="",v()}),document.getElementById("qAddItemBtn").onclick=()=>nt(e,l.items,S=>{l.items=S,v()}),n.querySelectorAll(".q-rem-item").forEach(S=>{S.onclick=()=>{l.items.splice(Number(S.dataset.idx),1),v()}}),n.querySelectorAll(".q-edit-item").forEach(S=>{S.onclick=()=>{const T=Number(S.dataset.idx),D=l.items[T];L({title:`Edit ${D.name}`,html:`
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${D.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${D.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${D.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${at.map(I=>`<option value="${I}" ${Number(D.gst_rate)===I?"selected":""}>${I}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,onOpen:()=>{document.getElementById("qEdItemForm").onsubmit=I=>{I.preventDefault(),D.quantity=Number(document.getElementById("qiQty").value||1),D.rate=Number(document.getElementById("qiRate").value||0),D.discount_rate=Number(document.getElementById("qiDisc").value||0),D.gst_rate=Number(document.getElementById("qiGst").value||0),F(),v()}}})}}),document.getElementById("qOptToggleBtn").onclick=()=>{c=!c,v()},c&&(document.getElementById("qAddFieldBtn").onclick=()=>L({title:"Add Additional Field",html:`
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,onOpen:()=>{document.getElementById("qAfForm").onsubmit=S=>{S.preventDefault(),l.additional_fields.push({label:document.getElementById("qAfLabel").value.trim(),value:document.getElementById("qAfVal").value.trim()}),F(),v()}}}),n.querySelectorAll(".q-del-af").forEach(S=>{S.onclick=()=>{l.additional_fields.splice(Number(S.dataset.idx),1),v()}}),document.getElementById("qEditNotesBtn").onclick=()=>L({title:"Quotation Notes",html:`
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${r(l.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,onOpen:()=>{document.getElementById("qNoteForm").onsubmit=S=>{S.preventDefault(),l.notes=document.getElementById("qNoteText").value.trim(),F(),v()}}}),document.getElementById("qBankBtn").onclick=()=>L({title:"Bank Details on Quotation",html:`
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${r(i.bank_name||"")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${r(i.bank_account||"")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${r(i.ifsc||"")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${r(i.upi_id||"")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,onOpen:()=>{document.getElementById("qBankForm").onsubmit=async S=>{S.preventDefault(),await P("/api/business",{method:"PUT",body:JSON.stringify({...i,bank_name:document.getElementById("qbBank").value.trim(),bank_account:document.getElementById("qbAcc").value.trim(),ifsc:document.getElementById("qbIfsc").value.trim(),upi_id:document.getElementById("qbUpi").value.trim()})}),l.show_bank_details=!0,await e.reloadBoot(),F(),N("Bank details saved"),v()}}}),document.getElementById("qTermsInp").oninput=S=>{l.terms_conditions=S.target.value},document.getElementById("qSignBtn").onclick=()=>L({title:"Signature & Stamp",html:`
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${l.include_signature?"checked":""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,onOpen:()=>{document.getElementById("qSigToggle").onchange=S=>{l.include_signature=S.target.checked},document.getElementById("qSigUploadBtn").onclick=async()=>{const S=await je();if(!S)return;const T=await P("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:S.dataBase64,folder:"signatures",filename:S.filename})});await P("/api/business",{method:"PUT",body:JSON.stringify({...i,signature_url:T.url})}),await e.reloadBoot(),N("Signature updated")},document.getElementById("qSigDoneBtn").onclick=()=>{F(),v()}}}),document.getElementById("qContactBtn").onclick=()=>L({title:"Contact Person",html:`
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${r(l.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${r(l.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,onOpen:()=>{document.getElementById("qCpForm").onsubmit=S=>{S.preventDefault(),l.contact_person=document.getElementById("qCpName").value.trim(),l.contact_phone=document.getElementById("qCpPhone").value.trim(),F(),v()}}})),document.getElementById("saveQuotationBtn").onclick=async()=>{if(m)return;if(!l.customer_id)return N("Select a Buyer first");if(!l.items.length)return N("Add at least one item");m=!0;const S=document.getElementById("saveQuotationBtn");S&&(S.disabled=!0,S.textContent="Saving...");try{const T=[l.notes,l.contact_person?`Contact: ${l.contact_person}${l.contact_phone?` (${l.contact_phone})`:""}`:"",...l.additional_fields.map(w=>`${w.label}: ${w.value}`)].filter(Boolean).join(" | ");let D=l.number.trim();D&&l.prefix&&!D.startsWith(l.prefix)&&(D=`${l.prefix}${D}`);const I={customer_id:Number(l.customer_id),number:D||void 0,quotation_date:l.quotation_date,valid_until:l.valid_until||Le(l.quotation_date,15),place_of_supply:l.place_of_supply,status:l.status||"Pending",notes:T,terms_conditions:l.terms_conditions,items:l.items.map(w=>({product_id:Number(w.product_id),quantity:Number(w.quantity||1),unit:w.unit||"PCS",rate:Number(w.rate||0),discount_rate:Number(w.discount_rate||0),gst_rate:Number(w.gst_rate??18)}))};let x=s;s?(await P(`/api/quotations/${s}`,{method:"PUT",body:JSON.stringify(I)}),N("Quotation updated")):(x=(await P("/api/quotations",{method:"POST",body:JSON.stringify(I)})).id,N("Quotation saved — opening PDF Draft")),await e.reloadBoot(),await bi(x,e,{onDone:()=>e.navigate("quotations")})}catch(T){N(T.message||"Could not save quotation")}finally{m=!1,S&&(S.disabled=!1,S.textContent=s?"Update Quotation":"Save Quotation")}}}v()}function Ai(n,e,a){var m;const o=((m=n.boot)==null?void 0:m.business)||{};let s=ot("Quotation");const d=document.createElement("div");d.className="ref-overlay-page";function c(){const p=re(e,o,"Quotation",s);d.innerHTML=`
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
          ${St.map(b=>`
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
      </div>`;const l=d.querySelector("#qsPreviewScaler");l&&(d._cleanupPreview&&d._cleanupPreview(),d._cleanupPreview=De(l,p,{showZoomToggle:!1,compact:!0})),d.querySelector("#qsBackBtn").onclick=()=>{d._cleanupPreview&&d._cleanupPreview(),d.remove(),a&&a()},d.querySelector("#qsHelpBtn").onclick=()=>{d.remove(),n.navigate("help-center")},d.querySelector("#qsGetItBtn").onclick=()=>Me(n,()=>c()),d.querySelector("#qsCustomiseBtn").onclick=()=>Me(n,()=>c()),d.querySelectorAll(".qs-tpl-card").forEach(b=>{b.onclick=()=>{s=_t("Quotation",b.dataset.tpl),N(`${s} Quotation template selected`),c()}})}document.body.appendChild(d),c()}function Hn(n={}){let e=[];try{e=JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]")}catch{e=[]}return!e.length&&(n.bank_name||n.bank_details||n.upi_id)&&e.push({id:"default_biz",bank_name:n.bank_name||"Primary Business Account",account_holder:n.name||"",account_no:n.bank_account||"",ifsc:n.ifsc||"",upi_id:n.upi_id||"",branch:""}),e}function Ni(n,e){const a=Hn(e).filter(o=>o.id!=="default_biz");return a.unshift({id:`acc_${Date.now()}`,...n}),localStorage.setItem("nb_bank_accounts",JSON.stringify(a)),a}function Ci(n,e){var s;const a=((s=n.boot)==null?void 0:s.business)||{},o=document.createElement("div");o.className="ref-overlay-page",o.innerHTML=`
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
    </div>`,document.body.appendChild(o),o.querySelector("#abBackBtn").onclick=()=>o.remove(),o.querySelector("#abSaveBtn").onclick=async()=>{const d=o.querySelector("#abBankName").value.trim();if(!d)return N("Bank name is required");const c={ifsc:o.querySelector("#abIfsc").value.trim().toUpperCase(),bank_name:d,account_holder:o.querySelector("#abHolder").value.trim(),account_no:o.querySelector("#abAccNo").value.trim(),upi_id:o.querySelector("#abUpi").value.trim(),branch:o.querySelector("#abBranch").value.trim()};Ni(c,a);try{const m=`Bank: ${c.bank_name}${c.account_no?` | A/C: ${c.account_no}`:""}${c.ifsc?` | IFSC: ${c.ifsc}`:""}`;await P("/api/business",{method:"PUT",body:JSON.stringify({...a,bank_details:m,upi_id:c.upi_id||a.upi_id||""})}),await n.reloadBoot()}catch{}o.remove(),N("Bank account saved"),e&&e(c)}}async function wn(n,e,a={}){var g;const o=a.partyType||"customer",s=o==="supplier",d=((g=e.boot)==null?void 0:g.business)||{};let c=[],m=[];try{const[f,i]=await Promise.all([P(`/api/payments?party_type=${o}`),P(s?"/api/purchases":"/api/invoices")]);c=f||[],m=i||[]}catch{}const l={prefix:"",number:String((c.length||0)+1),payment_date:Y(),customer_id:"",amount:"",mode:"Cash",account:"",notes:""};let b=!1;function u(f){return f?m.filter(i=>String(s?i.supplier_id:i.customer_id)===String(f)&&i.status!=="Cancelled").reduce((i,y)=>i+Math.max(0,Number(y.grand_total||0)-Number(y.paid_amount||0)),0):0}function v(){var z,C,R;const f=((z=e.boot)==null?void 0:z.business)||d,y=(s?((C=e.boot)==null?void 0:C.suppliers)||[]:((R=e.boot)==null?void 0:R.customers)||[]).find(A=>String(A.id)===String(l.customer_id)),h=u(l.customer_id),E=Math.max(0,Number(l.amount||0)),k=Math.max(0,E-h),S=h-E,T=Hn(f),D=`${l.prefix||""}${l.number||"1"}`,I=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]];n.innerHTML=`
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>${s?"Create Payment Made":"Create Receipt"}</h1>
        </div>
        ${y&&E>0?'<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>':""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${r(D)}</div>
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
            ${I.map(([A,O])=>{const G=l.mode===A;return`
                <button type="button" class="rec-mode-pill" data-mode="${A}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${G?"#31398c":"#cbd5e1"};background:${G?"#eef2ff":"#fff"};color:#111827;font-weight:${G?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${O}</span><span>${A}</span>
                </button>`}).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${T.map(A=>{const O=`${A.bank_name}${A.account_no?` (${A.account_no.slice(-4)})`:""}`;return`<option value="${r(O)}" ${l.account===O?"selected":""}>${r(O)}</option>`}).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${E>0?`
            ${k>0?`<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${q(k)}</span></div>`:""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${q(E)}</span></div>
          `:""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${l.notes?`📝 ${r(l.notes)}`:"+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${y||E>0?`
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${S<0?"#dc2626":"#15803d"}">${S<0?"↗":"↙"} ${q(Math.abs(S))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${s?"Save Payment Made":"Save Receipt"}
          </button>
        </div>
      `:""}
    `,document.getElementById("recBackBtn").onclick=()=>e.back(),document.getElementById("recPickBuyerBtn").onclick=()=>Ye(e,A=>{l.customer_id=A.id,v()},{mode:s?"seller":"buyer"}),document.getElementById("recMetaBtn").onclick=()=>L({title:"Voucher Details",html:`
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
        </form>`,onOpen:()=>{document.getElementById("recMetaForm").onsubmit=A=>{A.preventDefault(),l.prefix=document.getElementById("rmPrefix").value,l.number=document.getElementById("rmNum").value.trim()||l.number,l.payment_date=document.getElementById("rmDate").value||l.payment_date,F(),v()}}}),document.getElementById("recAmountInp").oninput=A=>{l.amount=A.target.value},document.getElementById("recAmountInp").onblur=()=>v(),n.querySelectorAll(".rec-mode-pill").forEach(A=>{A.onclick=()=>{l.mode=A.dataset.mode,v()}}),document.getElementById("recAccountSel").onchange=A=>{if(A.target.value==="__ADD_NEW__"){A.target.value=l.account,Ci(e,O=>{l.account=`${O.bank_name}${O.account_no?` (${O.account_no.slice(-4)})`:""}`,v()});return}l.account=A.target.value},document.getElementById("recAddNotesBtn").onclick=()=>L({title:"Notes / Remarks",html:`
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${r(l.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,onOpen:()=>{document.getElementById("recNoteForm").onsubmit=A=>{A.preventDefault(),l.notes=document.getElementById("recNoteInp").value.trim(),F(),v()}}});const x=async()=>{var O;if(b)return;if(!l.customer_id)return N(s?"Select a Seller first":"Select a Buyer first");const A=Number(((O=document.getElementById("recAmountInp"))==null?void 0:O.value)||l.amount||0);if(!(A>0))return N("Enter Amount");b=!0;try{const G=m.find(_=>String(s?_.supplier_id:_.customer_id)===String(l.customer_id)&&Number(_.grand_total||0)-Number(_.paid_amount||0)>0),$={party_type:o,party_id:Number(l.customer_id),amount:A,payment_date:l.payment_date,mode:l.mode,reference:`${l.prefix||""}${l.number||"1"}`,notes:[l.notes,l.account?`Account: ${l.account}`:""].filter(Boolean).join(" | "),document_id:G?Number(G.id):void 0};await P("/api/payments",{method:"POST",body:JSON.stringify($)}),await e.reloadBoot(),N(s?"Payment Made saved":"Payment Receipt saved"),e.navigate(s?"payments-made":"payment-receipts")}catch(G){N(G.message||"Could not save receipt")}finally{b=!1}},w=document.getElementById("recTopSaveBtn");w&&(w.onclick=x);const B=document.getElementById("recSaveBtn");B&&(B.onclick=x)}v()}const Pi=[{id:"all",label:"All Dates"},{id:"today",label:"Today"},{id:"month",label:"This Month"},{id:"30d",label:"30 Days"}];function Ti(n){var o;(o=document.getElementById("purCreatePickerBd"))==null||o.remove();const e=Math.max(0,Number(localStorage.getItem("nb_ai_scans_left")??10)),a=document.createElement("div");a.id="purCreatePickerBd",a.className="sheet-backdrop center",a.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px",a.innerHTML=`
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
    </div>`,document.body.appendChild(a),a.onclick=s=>{s.target===a&&a.remove()},a.querySelector("#purPickNewBtn").onclick=()=>{a.remove(),n.navigate("invoice-create",{invoiceType:"PurchaseInvoice"})},a.querySelector("#purPickScanBtn").onclick=async()=>{const s=await je();if(s)try{const d=await P("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:s.dataBase64,folder:"purchases",filename:s.filename})});localStorage.setItem("nb_ai_scans_left",String(Math.max(0,e-1))),a.remove(),N("Purchase bill attached — review & save"),n.navigate("invoice-create",{invoiceType:"PurchaseInvoice",attachmentUrl:d.url})}catch(d){N(d.message)}}}function Di(n,e){let a="sort",o={...n};const s=document.createElement("div");s.className="ref-overlay-page";function d(){const c=[["sort","Sort by"],["date","Date"],["pay","Payment Status"],["doc","Document Status"]];let m="";a==="sort"?m=[["latest","Latest First"],["oldest","Oldest First"],["high","Amount (High to Low)"],["low","Amount (Low to High)"]].map(([p,l])=>`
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
      </div>`,s.querySelector("#sfCloseBtn").onclick=()=>s.remove(),s.querySelectorAll(".sf-cat-btn").forEach(p=>{p.onclick=()=>{a=p.dataset.cat,d()}}),s.querySelectorAll(".sf-opt-btn").forEach(p=>{p.onclick=()=>{const l=p.dataset.sfval;a==="sort"?o.sortBy=l:a==="date"?o.dateRange=l:a==="pay"?o.st=l:o.docTab=l,d()}}),s.querySelector("#sfClearBtn").onclick=()=>{o={sortBy:"latest",dateRange:"all",st:"All",docTab:"Created"},s.remove(),e(o)},s.querySelector("#sfApplyBtn").onclick=()=>{s.remove(),e(o)}}document.body.appendChild(s),d()}async function zi(n,e){let a="",o="All",s="all",d="latest",c="Created";async function m(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("purBackBtn").onclick=()=>e.back();const l=await P("/api/purchases");p(l)}function p(l){let b=l.filter(f=>!(o!=="All"&&String(f.status)!==o||!ze(f.purchase_date,s)||a&&!String((f.number||"")+(f.supplier_name||"")+(f.supplier_invoice_number||"")).toLowerCase().includes(a.toLowerCase())));b=[...b].sort((f,i)=>d==="oldest"?Number(f.id)-Number(i.id):d==="high"?Number(i.grand_total||0)-Number(f.grand_total||0):d==="low"?Number(f.grand_total||0)-Number(i.grand_total||0):Number(i.id)-Number(f.id));const u=!l.length&&!a&&o==="All"&&s==="all";n.innerHTML=`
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
                <span class="${Be(f.status)}" style="margin-top:4px;display:inline-block">${r(f.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${q(f.paid_amount||0)}</span>
              <span>Due: ${q(Math.max(0,Number(f.grand_total)-Number(f.paid_amount||0)))}</span>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>'}
      </div>`,document.getElementById("purBackBtn").onclick=()=>e.back(),document.getElementById("purSearchInp").oninput=f=>{a=f.target.value,p(l)},document.getElementById("purFilterBtn").onclick=()=>{Di({sortBy:d,dateRange:s,st:o,docTab:c},f=>{d=f.sortBy,s=f.dateRange,o=f.st,c=f.docTab,p(l)})};const v=()=>Ti(e);document.getElementById("purAddBtn").onclick=v;const g=document.getElementById("purEmptyCreateBtn");g&&(g.onclick=v),document.querySelectorAll(".pur-row-card").forEach(f=>{f.onclick=()=>{const i=b.find(y=>String(y.id)===f.dataset.id);i&&qi(i,m,e)}})}m()}function qi(n,e,a){const o=Math.max(0,Number(n.grand_total)-Number(n.paid_amount||0));L({title:`Purchase ${n.number}`,html:`
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${r(n.supplier_name)}</div>
        <div class="text-xs muted">Date: ${Q(n.purchase_date)} · Vendor Ref: ${r(n.supplier_invoice_number||"-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${q(n.grand_total)}</strong> · Due: <strong style="color:#dc2626">${q(o)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${o<=0?"disabled":""}>${o<=0?"Fully Paid":"Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,onOpen:()=>{document.getElementById("purDetPay").onclick=()=>{F(),Pe("supplier",{party_id:n.supplier_id,document_id:n.id,amount:o||n.grand_total},e,a)},document.getElementById("purDetPrint").onclick=()=>{var d;const s={number:n.number,invoice_date:n.purchase_date,customer_name:n.supplier_name,taxable_total:n.taxable_total||n.grand_total,cgst_total:n.cgst_total||0,sgst_total:n.sgst_total||0,igst_total:n.igst_total||0,grand_total:n.grand_total,notes:n.notes,items:[{product_name:`Purchase Bill (${n.supplier_invoice_number||n.number})`,quantity:1,unit:"NOS",rate:n.taxable_total||n.grand_total,total:n.grand_total}]};ge(re(s,(d=a.boot)==null?void 0:d.business,"Purchase Invoice"),n.number)},document.getElementById("purDetDel").onclick=async()=>{await Oe({title:"Delete Purchase",message:`Archive ${n.number}? Stock change will be reversed.`,confirmLabel:"Delete",danger:!0})&&(await P(`/api/purchases/${n.id}`,{method:"DELETE"}),F(),N("Purchase moved to Restore Deleted Docs"),await a.reloadBoot(),e())}}})}async function Fi(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("poBackBtn").onclick=()=>e.back();const o=await P("/api/purchase-orders");n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${o.length?o.map(s=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(s.supplier_name)}</div><div class="text-xs muted">${r(s.number)} · ${Q(s.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${q(s.grand_total)}</div><span class="${Be(s.status)}">${r(s.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${s.converted_purchase_id?"":`<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${s.id}">Convert to Purchase</button>`}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${s.id}">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>'}
      </div>`,document.getElementById("poBackBtn").onclick=()=>e.back(),document.getElementById("poAddBtn").onclick=()=>Ri(a,e),n.querySelectorAll(".po-conv").forEach(s=>{s.onclick=async()=>{await P(`/api/purchase-orders/${s.dataset.id}/convert`,{method:"POST",body:"{}"}),N("Converted to Purchase & stock increased"),await e.reloadBoot(),a()}}),n.querySelectorAll(".po-del").forEach(s=>{s.onclick=async()=>{await P(`/api/purchase-orders/${s.dataset.id}`,{method:"DELETE"}),N("Moved to trash"),a()}})}a()}function Ri(n,e){var c,m,p;const a=((c=e.boot)==null?void 0:c.suppliers)||[],o=((m=e.boot)==null?void 0:m.products)||[],s={supplier_id:((p=a[0])==null?void 0:p.id)||"",order_date:Y(),items:o[0]?[{product_id:o[0].id,product_name:o[0].name,quantity:1,rate:Number(o[0].purchase_price||100),gst_rate:Number(o[0].gst_rate??18)}]:[]};function d(){L({title:"Create Purchase Order",html:`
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
        </form>`,onOpen:()=>{document.getElementById("poSupSel").onchange=l=>{s.supplier_id=l.target.value},document.getElementById("poDateInp").onchange=l=>{s.order_date=l.target.value},document.getElementById("poAddItemBtn").onclick=()=>vt({title:"Add PO Product",items:o,labelFn:l=>l.name,subFn:l=>`Buy: ${q(l.purchase_price||0)}`,onSelect:l=>{s.items.push({product_id:l.id,product_name:l.name,quantity:1,rate:Number(l.purchase_price||0),gst_rate:Number(l.gst_rate??18)}),d()}}),document.querySelectorAll(".po-rem").forEach(l=>{l.onclick=()=>{s.items.length>1&&(s.items.splice(Number(l.dataset.idx),1),d())}}),document.querySelectorAll(".po-qty").forEach(l=>{l.oninput=()=>{s.items[Number(l.dataset.idx)].quantity=Number(l.value||1)}}),document.querySelectorAll(".po-rate").forEach(l=>{l.oninput=()=>{s.items[Number(l.dataset.idx)].rate=Number(l.value||0)}}),document.getElementById("poForm").onsubmit=async l=>{l.preventDefault(),await P("/api/purchase-orders",{method:"POST",body:JSON.stringify({supplier_id:Number(s.supplier_id),order_date:s.order_date,items:s.items.map(b=>({product_id:Number(b.product_id),quantity:Number(b.quantity),rate:Number(b.rate),gst_rate:Number(b.gst_rate||18)}))})}),F(),N("Purchase Order saved"),n()}}})}d()}async function Li(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${ie(2)}</div>`,document.getElementById("vrBackBtn").onclick=()=>e.back();const o=await P("/api/vendor-refund-vouchers");n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${o.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${o.length?o.map(s=>`
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${r(s.supplier_name||"-")}</div><div class="text-xs muted">${r(s.voucher_number)} · ${Q(s.refund_date)} · ${r(s.payment_mode||"Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${q(s.amount)}</div><span class="${Be(s.status)}">${r(s.status||"Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${r(s.notes||"")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${s.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join(""):'<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>'}
      </div>`,document.getElementById("vrBackBtn").onclick=()=>e.back(),n.querySelectorAll(".vr-del-btn").forEach(s=>{s.onclick=async()=>{await P(`/api/vendor-refund-vouchers/${s.dataset.id}`,{method:"DELETE"}),N("Deleted"),a()}}),document.getElementById("vrAddBtn").onclick=()=>{var d;const s=((d=e.boot)==null?void 0:d.suppliers)||[];L({title:"New Vendor Refund Voucher",html:`<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${s.map(c=>`<option value="${c.id}">${r(c.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${Y()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,onOpen:()=>{document.getElementById("vrForm").onsubmit=async c=>{c.preventDefault();const m=Object.fromEntries(new FormData(c.target).entries()),p=s.find(l=>String(l.id)===String(m.supplier_id));await P("/api/vendor-refund-vouchers",{method:"POST",body:JSON.stringify({...m,supplier_name:(p==null?void 0:p.name)||""})}),F(),N("Vendor refund saved"),a()}}})}}a()}async function Oi(n,e){let a="",o="all",s={sortBy:"newest",payStatus:"",expType:"",category:"All",from:"",to:"",minAmt:"",maxAmt:""},d=[];async function c(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const[b,u]=await Promise.all([P("/api/expenses").catch(()=>[]),P("/api/expense-categories").catch(()=>[])]);d=(u||[]).map(v=>v.name),d.length||(d=["Office","Rent","Travel","Utilities","Salary","Freight","Marketing","Software","General"]),l(Array.isArray(b)?b:[])}function m(b){let u={...s};const v=document.createElement("div");v.className="ref-overlay-page";function g(i,y,h,E){const k=E===y;return`<button type="button" class="ef-pill" data-grp="${i}" data-val="${r(y)}" style="padding:8px 16px;border-radius:999px;font-size:14px;font-weight:${k?"600":"500"};background:${k?"#31398c":"#e2e8f0"};color:${k?"#fff":"#111827"}">${r(h)}</button>`}function f(){v.innerHTML=`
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
            <span class="${Be(b.status||"Paid")}" style="margin-top:4px;display:inline-block">${r(b.status||"Paid")}</span>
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
        </div>`;else if(!u.length)g='<div class="section-card muted" style="text-align:center">No expenses match filter.</div>';else if(o==="category"||o==="vendor"){const y={};u.forEach(h=>{const E=o==="category"?h.category||"General":h.vendor||"Direct / No Seller";y[E]||(y[E]=[]),y[E].push(h)}),g=Object.entries(y).map(([h,E])=>`
        <div style="margin-top:10px">
          <div style="background:#eef2ff;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#31398c;display:flex;justify-content:space-between;margin-bottom:6px">
            <span>${r(h)}</span><span>${q(E.reduce((k,S)=>k+Number(S.amount||0),0))}</span>
          </div>
          ${E.map(p).join("")}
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
      </div>`,document.getElementById("expBackBtn").onclick=()=>e.back();const f=()=>kn(null,d,b.length+1,c,e);document.getElementById("expAddBtn").onclick=f;const i=document.getElementById("expEmptyCreateBtn");i&&(i.onclick=f),document.getElementById("expSearchInp").oninput=y=>{a=y.target.value,l(b)},document.getElementById("expFilterBtn").onclick=()=>m(b),n.querySelectorAll("[data-etab]").forEach(y=>{y.onclick=()=>{o=y.dataset.etab,l(b)}}),n.querySelectorAll(".exp-row-card").forEach(y=>{y.onclick=h=>{if(h.target.closest(".exp-del-btn"))return;const E=u.find(k=>String(k.id)===y.dataset.id);E&&kn(E,d,b.length+1,c,e)}}),n.querySelectorAll(".exp-del-btn").forEach(y=>{y.onclick=async()=>{await P(`/api/expenses/${y.dataset.id}`,{method:"DELETE"}),N("Moved to Restore Deleted Docs"),c()}})}c()}function kn(n,e,a,o,s){var v;let d=n&&/\[GST\]/i.test(n.notes||"")?"gst":"non_gst",c=!0;const m=(()=>{try{return JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{return[]}})(),p={voucher_no:n?`EXP${n.id}`:`EXP${a||1}`,expense_date:(n==null?void 0:n.expense_date)||Y(),invoice_date:(n==null?void 0:n.expense_date)||Y(),invoice_no:"",category:(n==null?void 0:n.category)||"",vendor:(n==null?void 0:n.vendor)||"",amount:n?String(n.amount||""):"",mark_paid:((n==null?void 0:n.status)||"Paid")==="Paid",payment_mode:(n==null?void 0:n.payment_mode)||"Cash",account:((v=m[0])==null?void 0:v.name)||"",payment_date:Y(),items:[],add_charges:0,tds_tcs:0,discount:0,notes:((n==null?void 0:n.notes)||"").replace(/^\[GST\]\s*/i,""),attachment_url:""},l=document.createElement("div");l.className="ref-overlay-page";function b(){const g=p.items.reduce((f,i)=>f+Number(i.quantity||1)*Number(i.rate||0)*(1-Number(i.discount_rate||0)/100)*(1+Number(i.gst_rate||0)/100),0);return Math.max(0,g+Number(p.add_charges||0)-Number(p.tds_tcs||0)-Number(p.discount||0))}function u(){const g=[...new Set([...e||[],p.category].filter(Boolean))],f=[["Cash","💵"],["Cheque","🏛"],["Net Banking","🏛"],["UPI","📱"],["Card","💳"]],i=d==="gst"&&p.items.length?b():Number(p.amount||0);l.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ceBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${n?"Edit Expense":"Create Expense"}</h2>
        </div>
      </div>

      <div style="flex:1;overflow:auto;padding-top:56px;padding-bottom:84px;background:#f1f3f6">
        <div style="background:#f5c518;padding:6px 16px 12px;display:flex;align-items:center;gap:24px">
          ${[["non_gst","Non GST Expense"],["gst","GST Expense"]].map(([C,R])=>`
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;font-weight:500;color:#111827;cursor:pointer">
              <input type="radio" name="ceType" value="${C}" ${d===C?"checked":""} style="width:18px;height:18px;accent-color:#111827">
              <span>${R}</span>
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
            ${g.map(C=>`<option value="${r(C)}" ${p.category===C?"selected":""}>${r(C)}</option>`).join("")}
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
            ${p.items.map(C=>`
              <div class="flex-between" style="padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;font-size:13px">
                <span><strong>${r(C.name)}</strong> (${C.quantity} ${r(C.unit)})</span>
                <strong>${q(Number(C.quantity||1)*Number(C.rate||0)*(1+Number(C.gst_rate||0)/100))}</strong>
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
              ${f.map(([C,R])=>{const A=p.payment_mode===C;return`<button type="button" class="ce-mode-pill" data-mode="${C}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${A?"#31398c":"#cbd5e1"};background:${A?"#eef2ff":"#fff"};font-weight:${A?"700":"500"};font-size:13px;white-space:nowrap;flex-shrink:0"><span>${R}</span><span>${C}</span></button>`}).join("")}
            </div>
            <select class="select" id="ceAccSel" style="height:48px;border-radius:8px">
              <option value="">Account</option>
              ${m.map(C=>`<option value="${r(C.name)}" ${p.account===C.name?"selected":""}>${r(C.name)}</option>`).join("")}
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
                ${p.attachment_url?`<img src="${r(Re(p.attachment_url))}" alt="Expense doc" style="width:100%;height:100%;object-fit:cover">`:'<span style="font-size:24px;color:#334155">+</span>'}
              </button>
            </div>
          `:""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ceSaveBtn" style="width:100%;min-height:48px;font-size:15.5px;font-weight:600;border-radius:10px">
          ${n?"Update Expense":`Save Expense${i>0?` (${q(i)})`:""}`}
        </button>
      </div>`,l.querySelector("#ceBackBtn").onclick=()=>l.remove(),l.querySelectorAll('input[name="ceType"]').forEach(C=>{C.onchange=()=>{C.checked&&(d=C.value,u())}}),l.querySelector("#ceCatSel").onchange=C=>{p.category=C.target.value},l.querySelector("#ceMetaBtn").onclick=()=>L({title:"Expense Voucher & Date",html:`<form id="ceMForm"><div class="row-2"><div class="field"><label>Voucher No</label><input class="input" name="v" value="${r(p.voucher_no)}"></div><div class="field"><label>Date</label><input class="input" type="date" name="d" value="${r(p.expense_date)}"></div></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,onOpen:()=>{document.getElementById("ceMForm").onsubmit=C=>{C.preventDefault(),p.voucher_no=C.target.v.value.trim()||p.voucher_no,p.expense_date=C.target.d.value||p.expense_date,F(),u()}}}),l.querySelector("#ceSellerBtn").onclick=()=>Ye(s,C=>{p.vendor=C.name,u()},{mode:"seller"});const y=l.querySelector("#ceAddItemBtn");y&&(y.onclick=()=>nt(s,p.items,C=>{p.items=C,u()}));const h=l.querySelector("#ceAmtInp");h&&(h.oninput=C=>{p.amount=C.target.value}),l.querySelector("#cePaidChk").onchange=C=>{p.mark_paid=C.target.checked,u()},l.querySelectorAll(".ce-mode-pill").forEach(C=>{C.onclick=()=>{p.payment_mode=C.dataset.mode,u()}});const E=l.querySelector("#ceAccSel");E&&(E.onchange=C=>{p.account=C.target.value});const k=l.querySelector("#ceInvDate");k&&(k.onchange=C=>{p.invoice_date=C.target.value});const S=l.querySelector("#ceInvNo");S&&(S.oninput=C=>{p.invoice_no=C.target.value});const T=l.querySelector("#cePayDate");T&&(T.onchange=C=>{p.payment_date=C.target.value});const D=(C,R)=>{const A=window.prompt(C,String(p[R]||0));A!==null&&(p[R]=Number(A||0),u())},I=l.querySelector("#ceAddChgBtn");I&&(I.onclick=()=>D("Additional Charges (₹)","add_charges"));const x=l.querySelector("#ceTdsBtn");x&&(x.onclick=()=>D("TDS / TCS Amount (₹)","tds_tcs"));const w=l.querySelector("#ceDiscBtn");w&&(w.onclick=()=>D("Expense Level Discount (₹)","discount")),l.querySelector("#ceOptToggle").onclick=()=>{c=!c,u()};const B=l.querySelector("#ceNotesBtn");B&&(B.onclick=()=>{const C=window.prompt("Notes / Remarks",p.notes);C!==null&&(p.notes=C,u())});const z=l.querySelector("#ceAttachBtn");z&&(z.onclick=async()=>{const C=await je();if(!C)return;const R=await P("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:C.dataBase64,folder:"expenses",filename:C.filename})});p.attachment_url=R.url,N("Expense document attached"),u()}),l.querySelector("#ceSaveBtn").onclick=async()=>{var O;const C=d==="gst"&&p.items.length?b():Number(((O=l.querySelector("#ceAmtInp"))==null?void 0:O.value)||p.amount||0);if(!(C>0))return N("Enter Expense Amount");const R=p.category||"General",A={name:(n==null?void 0:n.name)||`${R}${p.vendor?` - ${p.vendor}`:""}`,category:R,amount:Number(C.toFixed(2)),expense_date:p.expense_date,payment_mode:p.payment_mode,vendor:p.vendor,status:p.mark_paid?"Paid":"Unpaid",notes:`${d==="gst"?"[GST] ":""}${p.notes||""}`.trim()};n?await P(`/api/expenses/${n.id}`,{method:"PUT",body:JSON.stringify(A)}):await P("/api/expenses",{method:"POST",body:JSON.stringify(A)}),l.remove(),N(n?"Expense updated":"Expense saved"),o()}}document.body.appendChild(l),u()}const Bn={stock_tax:"exclusive",stock_calc:"purchase",price_mode:"last",track_from:"invoice",wholesale_price:!0,scan_barcode:!1,secondary_units:!1,item_description:!0,mrp:!0,cess:!0,show_category:!0,module_type:"latest"};function Gn(){try{return{...Bn,...JSON.parse(localStorage.getItem("nb_inventory_settings")||"{}")}}catch{return{...Bn}}}function Mi(n){let e=Gn();const a=document.createElement("div");a.className="ref-overlay-page";function o(c,m,p,l=""){const b=e[c]===m;return`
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
    </div>`,document.body.appendChild(a),a.querySelector("#invSetBackBtn").onclick=()=>a.remove();const d=()=>{["stock_tax","stock_calc","price_mode","track_from","module_type"].forEach(c=>{const m=a.querySelector(`input[name="is_${c}"]:checked`);m&&(e[c]=m.value)}),a.querySelectorAll(".inv-set-chk").forEach(c=>{e[c.dataset.key]=c.checked}),localStorage.setItem("nb_inventory_settings",JSON.stringify(e)),N("Inventory Settings saved"),a.remove(),n&&n()};a.querySelector("#invSetTopSaveBtn").onclick=d,a.querySelector("#invSetFootSaveBtn").onclick=d}function Sn(n,e,a){let o="basic",s=e!=null&&e.hsn_sac&&String(e.hsn_sac).startsWith("99")?"Service":"Product";const d={name:(e==null?void 0:e.name)||"",description:(e==null?void 0:e.description)||"",hsn_sac:(e==null?void 0:e.hsn_sac)||"",sale_price:(e==null?void 0:e.sale_price)??"",primary_unit:(e==null?void 0:e.primary_unit)||"PCS",discount_rate:(e==null?void 0:e.discount_rate)??0,discount_type:"Percent",tax_inclusive:!1,gst_rate:(e==null?void 0:e.gst_rate)??18,cess_rate:(e==null?void 0:e.cess_rate)??0,purchase_price:(e==null?void 0:e.purchase_price)??0,purchase_tax_mode:"Exclusive GST",wholesale_price:(e==null?void 0:e.wholesale_price)??0,min_wholesale_qty:(e==null?void 0:e.min_wholesale_qty)??0,maintain_stock:Number((e==null?void 0:e.current_stock)||0)>0,opening_stock:(e==null?void 0:e.current_stock)??0,category:(e==null?void 0:e.category)||"",secondary_unit:!1,image_url:(e==null?void 0:e.image_url)||""},c=document.createElement("div");c.className="ref-overlay-page";function m(){const l=Number(d.sale_price||0),b=Number(d.discount_rate||0),u=d.discount_type==="Percent"?l*b/100:b,v=Math.max(0,l-u),g=Number(d.gst_rate||0),f=Number(d.cess_rate||0),i=d.tax_inclusive&&g>0?v/(1+g/100):v,y=i*(1+(g+f)/100);return{sp:l,taxable:i,total:y}}function p(){const l=m();if(c.innerHTML=`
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
                ${Bt.map(u=>`<option ${u===d.primary_unit?"selected":""}>${u}</option>`).join("")}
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
      </div>`,c.querySelector("#ipBackBtn").onclick=()=>c.remove(),c.querySelectorAll('input[name="ipKind"]').forEach(u=>{u.onchange=()=>{u.checked&&(s=u.value,p())}}),c.querySelectorAll(".ip-tab-btn").forEach(u=>{u.onclick=()=>{o=u.dataset.tab,p()}}),o==="basic")c.querySelector("#ipName").oninput=u=>{d.name=u.target.value},c.querySelector("#ipDesc").oninput=u=>{d.description=u.target.value},c.querySelector("#ipHsn").oninput=u=>{d.hsn_sac=u.target.value},c.querySelector("#ipSale").oninput=u=>{d.sale_price=u.target.value},c.querySelector("#ipSale").onblur=()=>p(),c.querySelector("#ipUnit").onchange=u=>{d.primary_unit=u.target.value},c.querySelector("#ipDisc").oninput=u=>{d.discount_rate=u.target.value},c.querySelector("#ipDisc").onblur=()=>p(),c.querySelector("#ipDiscType").onchange=u=>{d.discount_type=u.target.value,p()},c.querySelector("#ipTaxInc").onchange=u=>{d.tax_inclusive=!u.target.checked,p()},c.querySelector("#ipGst").onchange=u=>{d.gst_rate=u.target.value,p()},c.querySelector("#ipCess").oninput=u=>{d.cess_rate=u.target.value},c.querySelector("#ipCess").onblur=()=>p();else{c.querySelector("#ipPurch").oninput=v=>{d.purchase_price=v.target.value},c.querySelector("#ipPurchMode").onchange=v=>{d.purchase_tax_mode=v.target.value},c.querySelector("#ipWhole").oninput=v=>{d.wholesale_price=v.target.value},c.querySelector("#ipMinWhole").oninput=v=>{d.min_wholesale_qty=v.target.value},c.querySelector("#ipMaintStk").onchange=v=>{d.maintain_stock=v.target.checked,p()};const u=c.querySelector("#ipOpenStk");u&&(u.oninput=v=>{d.opening_stock=v.target.value}),c.querySelector("#ipCat").oninput=v=>{d.category=v.target.value},c.querySelector("#ipSecUnit").onchange=v=>{d.secondary_unit=v.target.checked},c.querySelector("#ipPhotoBtn").onclick=async()=>{const v=await je();if(!v)return;const g=await P("/api/uploads",{method:"POST",body:JSON.stringify({dataBase64:v.dataBase64,folder:"products",filename:v.filename})});d.image_url=g.url,N("Product photo uploaded"),p()}}const b=async()=>{if(!String(d.name||"").trim())return N("Enter Item Name");const u={name:d.name.trim(),description:d.description,hsn_sac:d.hsn_sac,sale_price:Number(d.sale_price||0),purchase_price:Number(d.purchase_price||0),primary_unit:d.primary_unit||"PCS",gst_rate:Number(d.gst_rate||0),opening_stock:d.maintain_stock?Number(d.opening_stock||0):0,category:d.category||""};e?(await P(`/api/products/${e.id}`,{method:"PUT",body:JSON.stringify(u)}),N("Product updated")):(await P("/api/products",{method:"POST",body:JSON.stringify(u)}),N("Product added")),await n.reloadBoot(),c.remove(),a&&a()};c.querySelector("#ipTopSaveBtn").onclick=b,c.querySelector("#ipFootSaveBtn").onclick=b}document.body.appendChild(c),p()}async function ji(n,e){let a="",o="all",s="az",d="all";async function c(){n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body">${ie(3)}</div>`,document.getElementById("invtBackBtn").onclick=()=>e.back();const u=await P("/api/products").catch(()=>{var v;return((v=e.boot)==null?void 0:v.products)||[]});b(Array.isArray(u)?u:[])}function m(u){let v=s,g=d;L({title:"",html:`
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
      </div>`}function b(u){const v=Gn();let g=u.filter(i=>{const y=Number(i.current_stock||0);return!(d==="in"&&y<=0||d==="out"&&y>0||a&&!String((i.name||"")+(i.sku||"")+(i.hsn_sac||"")+(i.category||"")).toLowerCase().includes(a.toLowerCase()))});g=[...g].sort((i,y)=>s==="za"?String(y.name||"").localeCompare(String(i.name||"")):s==="qty_asc"?Number(i.current_stock||0)-Number(y.current_stock||0):s==="qty_desc"?Number(y.current_stock||0)-Number(i.current_stock||0):String(i.name||"").localeCompare(String(y.name||"")));let f="";if(!g.length)f='<div class="section-card muted" style="text-align:center;margin-top:16px">No products found. Tap <strong>+</strong> to add an item.</div>';else if(o==="category"){const i={};g.forEach(y=>{const h=(y.category||"").trim()||"Uncategorized";i[h]||(i[h]=[]),i[h].push(y)}),f=Object.entries(i).map(([y,h])=>`
        <div style="margin-top:12px">
          <div style="background:#f1f5f9;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;display:flex;justify-content:space-between">
            <span>${r(y)}</span><span>${h.length}</span>
          </div>
          ${h.map(E=>l(E,v)).join("")}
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
      <button type="button" id="invtFabBtn" style="position:fixed;right:20px;bottom:76px;width:54px;height:54px;border-radius:50%;background:#f5d04c;color:#111827;font-size:28px;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;z-index:20" aria-label="Add Product">+</button>`,document.getElementById("invtBackBtn").onclick=()=>e.back(),document.getElementById("invtGearBtn").onclick=()=>Mi(()=>b(u)),document.getElementById("invtFilterBtn").onclick=()=>m(u),document.getElementById("invtSearch").oninput=i=>{a=i.target.value,b(u)},n.querySelectorAll(".invt-seg-btn").forEach(i=>{i.onclick=()=>{o=i.dataset.vtab,b(u)}}),document.getElementById("invtFabBtn").onclick=()=>Sn(e,null,c),n.querySelectorAll(".invt-more-btn").forEach(i=>{i.onclick=()=>{const y=u.find(h=>String(h.id)===i.dataset.id);y&&L({title:y.name,html:`
            <div style="display:flex;flex-direction:column;gap:8px">
              <button type="button" class="btn btn-outline" id="pmEditBtn">Edit Product</button>
              <button type="button" class="btn btn-outline" id="pmAdjBtn">Adjust Stock</button>
              <button type="button" class="btn btn-danger" id="pmDelBtn">Delete Product</button>
            </div>`,onOpen:()=>{document.getElementById("pmEditBtn").onclick=()=>{F(),Sn(e,y,c)},document.getElementById("pmAdjBtn").onclick=()=>{F(),L({title:`Adjust Stock — ${y.name}`,html:`<form id="adjForm">
                  <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
                  <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
                  <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
                </form>`,onOpen:()=>{document.getElementById("adjForm").onsubmit=async h=>{h.preventDefault();const E=Object.fromEntries(new FormData(h.target).entries());await P("/api/inventory/adjust",{method:"POST",body:JSON.stringify({product_id:Number(y.id),quantity_change:Number(E.qty),notes:E.reason})}),F(),N("Stock updated"),await e.reloadBoot(),c()}}})},document.getElementById("pmDelBtn").onclick=async()=>{await Oe({title:"Delete Product",message:`Delete ${y.name}?`,confirmLabel:"Delete",danger:!0})&&(await P(`/api/products/${y.id}`,{method:"DELETE"}),F(),N("Product deleted"),await e.reloadBoot(),c())}}})}})}c()}function pt(n){let e=[];try{e=JSON.parse(localStorage.getItem("nb_ledger_accounts")||"[]")}catch{e=[]}if(!Array.isArray(e)||!e.length){e=[{id:"cash_default",name:"Cash",type:"CASH",group:"cash_bank",balance:0}];try{JSON.parse(localStorage.getItem("nb_bank_accounts")||"[]").forEach((o,s)=>{e.push({id:`bank_${s}_${o.account_no||s}`,name:o.bank_name||"Bank Account",type:o.account_no?`A/C ••••${String(o.account_no).slice(-4)}`:"BANK",group:"cash_bank",balance:0})})}catch{}n!=null&&n.bank_details&&e.length===1&&e.push({id:"bank_biz",name:String(n.bank_details).split(`
`)[0].slice(0,28)||"Bank Account",type:"BANK",group:"cash_bank",balance:0}),localStorage.setItem("nb_ledger_accounts",JSON.stringify(e))}return e}function _n(n){localStorage.setItem("nb_ledger_accounts",JSON.stringify(n))}async function Ui(n,e){let a="parties",o="debtors",s="cash_bank",d="",c=[],m=[],p=Number(localStorage.getItem("nb_ledger_vseq")||"1");async function l(){const[h,E]=await Promise.all([P("/api/invoices").catch(()=>[]),P("/api/purchases").catch(()=>[])]);c=Array.isArray(h)?h:[],m=Array.isArray(E)?E:[]}function b(){var S,T;const h=(((S=e.boot)==null?void 0:S.customers)||[]).map(D=>{const I=c.filter(x=>String(x.customer_id)===String(D.id)&&x.status!=="Cancelled").reduce((x,w)=>x+Math.max(0,Number(w.grand_total||0)-Number(w.paid_amount||0)),0);return{id:D.id,partyType:"customer",name:D.name,roleLabel:"Receivable",balance:I}}),E=(((T=e.boot)==null?void 0:T.suppliers)||[]).map(D=>{const I=m.filter(x=>String(x.supplier_id)===String(D.id)&&x.status!=="Cancelled").reduce((x,w)=>x+Math.max(0,Number(w.grand_total||0)-Number(w.paid_amount||0)),0);return{id:D.id,partyType:"supplier",name:D.name,roleLabel:"Payable",balance:I}});return(o==="debtors"?h:o==="creditors"?E:[...h,...E]).filter(D=>!d||String(D.name||"").toLowerCase().includes(d.toLowerCase()))}function u(h){const E=document.createElement("div");E.className="ref-overlay-page",E.innerHTML=`
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="pldBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">${r(h.name)}</h2>
        </div>
        <button type="button" id="pldPrintBtn" class="btn btn-sm btn-dark">Print</button>
      </div>
      <div id="pldBody" class="ref-overlay-body" style="padding:68px 14px 24px">${ie(2)}</div>`,document.body.appendChild(E),E.querySelector("#pldBackBtn").onclick=()=>E.remove(),P(`/api/ledger?party_type=${h.partyType}&party_id=${h.id}`).catch(()=>({entries:[]})).then(k=>{const S=k.entries||k.rows||(Array.isArray(k)?k:[]),T=S.reduce((w,B)=>w+Number(B.debit_amount??B.debit??0),0),D=S.reduce((w,B)=>w+Number(B.credit_amount??B.credit??0),0),I=k.closing_balance??h.balance??0,x=E.querySelector("#pldBody");x.innerHTML=`
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px;margin-bottom:12px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>${h.roleLabel}</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong>${q(T)}</strong>
            <strong>${q(D)}</strong>
            <strong style="color:#f5c518">${q(I)}</strong>
          </div>
        </section>
        ${S.length?S.map(w=>{const B=Number(w.debit_amount??w.debit??0),z=Number(w.credit_amount??w.credit??0);return`
            <div class="doc-card" style="margin-bottom:8px">
              <div class="doc-card-top">
                <div><div class="fw-700">${r(w.transaction_type||w.particulars||"Entry")}</div><div class="text-xs muted">${Q(w.entry_date||w.date)} ${w.voucher_no?`· ${r(w.voucher_no)}`:""}</div></div>
                <div style="text-align:right">
                  ${B?`<div class="text-xs" style="color:#16a34a">Dr ${q(B)}</div>`:""}
                  ${z?`<div class="text-xs" style="color:#dc2626">Cr ${q(z)}</div>`:""}
                  ${w.balance!==void 0?`<div class="fw-700 text-xs">Bal ${q(w.balance)}</div>`:""}
                </div>
              </div>
            </div>`}).join(""):`<div class="section-card muted" style="text-align:center">No ledger entries yet for ${r(h.name)}.</div>`}`,E.querySelector("#pldPrintBtn").onclick=()=>{var B;const w={number:`LEDGER-${h.id}`,invoice_date:Y(),customer_name:h.name,taxable_total:I,grand_total:I,items:S.length?S.map(z=>({product_name:`${Q(z.entry_date||z.date)} · ${z.transaction_type||z.particulars||"Entry"}`,quantity:1,unit:"-",rate:Number(z.debit_amount??z.debit??0)||Number(z.credit_amount??z.credit??0),total:Number(z.balance??0)})):[{product_name:`${h.roleLabel} Balance`,quantity:1,unit:"-",rate:I,total:I}]};ge(re(w,(B=e.boot)==null?void 0:B.business,"Party Ledger Statement"),`Ledger-${h.name}`)}})}function v(h){var x;const E=pt((x=e.boot)==null?void 0:x.business),k=h==="add"?"Add Money":h==="withdraw"?"Withdraw Money":"Contra Entry (Bank/Cash Transfer)",S=h==="add"?"Add Money":h==="withdraw"?"Withdraw Money":"Transfer",T=h==="add"?"₹↙":h==="withdraw"?"₹↗":"⇄",D=String(p),I=document.createElement("div");I.className="ref-overlay-page",I.innerHTML=`
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" id="atCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:18px;font-weight:500">${k}</h2>
        </div>
      </div>
      <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#f1f3f6">
        <div style="background:#fff;border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;margin-bottom:12px">
          <div><div style="font-size:12px;color:#64748b">Voucher Number</div><div style="font-size:15px;font-weight:600;margin-top:4px">${D}</div></div>
          <div style="text-align:right"><div style="font-size:12px;color:#64748b">Date</div><div style="font-size:15px;font-weight:600;margin-top:4px">📅 ${Q(Y())}</div></div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:14px;margin-bottom:12px">
          <div class="ref-outline-field">
            <label>${h==="add"?"Add Money In":h==="withdraw"?"Withdraw Money From":"Transfer Money from"}</label>
            <select id="atAccFrom"><option value="">Select Account</option>${E.map(w=>`<option value="${w.id}">${r(w.name)} (${q(w.balance)})</option>`).join("")}</select>
          </div>
          ${h==="contra"?`
            <div class="ref-outline-field">
              <label>Transfer Money to</label>
              <select id="atAccTo"><option value="">Select Account</option>${E.map(w=>`<option value="${w.id}">${r(w.name)} (${q(w.balance)})</option>`).join("")}</select>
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
          <span>${T}</span><span>${S}</span>
        </button>
      </div>`,document.body.appendChild(I),I.querySelector("#atCloseBtn").onclick=()=>I.remove(),I.querySelector("#atSaveBtn").onclick=()=>{var A;const w=I.querySelector("#atAccFrom").value,B=h==="contra"?I.querySelector("#atAccTo").value:"",z=Number(I.querySelector("#atAmt").value||0);if(!w)return N("Select an account");if(h==="contra"&&(!B||B===w))return N("Select a different destination account");if(!(z>0))return N("Enter valid amount");const C=pt((A=e.boot)==null?void 0:A.business),R=C.find(O=>O.id===w);if(R){if(h==="add")R.balance=Number(R.balance||0)+z;else if(h==="withdraw")R.balance=Number(R.balance||0)-z;else{const O=C.find(G=>G.id===B);if(!O)return;R.balance=Number(R.balance||0)-z,O.balance=Number(O.balance||0)+z}_n(C),p+=1,localStorage.setItem("nb_ledger_vseq",String(p)),I.remove(),N(`${S} recorded`),y()}}}function g(){L({title:"",html:`
        <div style="text-align:center;font-size:15px;color:#475569;margin-bottom:14px">Select the Account Type you want to add</div>
        <button type="button" id="addBankAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;margin-bottom:10px">
          <span>🏛</span><span>Add Bank Account</span>
        </button>
        <button type="button" id="addCashAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500">
          <span>💵</span><span>Add Cash Account</span>
        </button>`,onOpen:()=>{const h=E=>{L({title:E==="bank"?"Add Bank Account":"Add Cash Account",html:`<form id="newAccForm">
              <div class="field"><label>${E==="bank"?"Bank Name":"Cash Account Name"}</label><input class="input" name="name" required placeholder="${E==="bank"?"e.g. HDFC Bank":"e.g. Petty Cash"}"></div>
              ${E==="bank"?'<div class="field"><label>Account Number</label><input class="input" name="acc_no" placeholder="Optional"></div>':""}
              <div class="field"><label>Opening Balance (₹)</label><input class="input" name="balance" type="number" step="0.01" value="0"></div>
              <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
            </form>`,onOpen:()=>{document.getElementById("newAccForm").onsubmit=k=>{var D;k.preventDefault();const S=Object.fromEntries(new FormData(k.target).entries()),T=pt((D=e.boot)==null?void 0:D.business);T.push({id:`${E}_${Date.now()}`,name:S.name.trim(),type:E==="bank"?S.acc_no?`A/C ••••${S.acc_no.slice(-4)}`:"BANK":"CASH",group:s,balance:Number(S.balance||0)}),_n(T),F(),N("Account added"),y()}}})};document.getElementById("addBankAccOptBtn").onclick=()=>{F(),h("bank")},document.getElementById("addCashAccOptBtn").onclick=()=>{F(),h("cash")}}})}function f(h,E,k=""){var D;const S=b().filter(I=>E||I.balance!==0);if(h==="csv"){const I=["Party Name,Type,Balance",...S.map(B=>`"${String(B.name).replace(/"/g,'""')}",${B.roleLabel},${B.balance.toFixed(2)}`)].join(`
`),x=new Blob([I],{type:"text/csv;charset=utf-8;"}),w=document.createElement("a");w.href=URL.createObjectURL(x),w.download=`nestbooks_ledger_${Y()}.csv`,w.click(),N(k?`CSV ready for ${k}`:"Ledger CSV downloaded");return}const T={number:`LEDGER-${Y()}`,invoice_date:Y(),customer_name:k?`Ledger Report (${k})`:"Party Ledger Summary",taxable_total:S.reduce((I,x)=>I+x.balance,0),grand_total:S.reduce((I,x)=>I+x.balance,0),items:S.length?S.map(I=>({product_name:`${I.name} (${I.roleLabel})`,quantity:1,unit:"-",rate:I.balance,total:I.balance})):[{product_name:"No parties",quantity:1,unit:"-",rate:0,total:0}]};ge(re(T,(D=e.boot)==null?void 0:D.business,"Ledger Summary"),`Ledger_${Y()}`)}function i(h){let E="pdf";L({title:"",html:`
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
        <button type="button" class="btn btn-primary" id="ldGoBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">${h==="send"?"Send":"Download"}</button>`,onOpen:()=>{document.getElementById("ldShCloseBtn").onclick=()=>F(),document.querySelectorAll(".ld-fmt-card").forEach(k=>{k.onclick=()=>{E=k.dataset.fmt,document.querySelectorAll(".ld-fmt-card").forEach(S=>{const T=S.dataset.fmt===E;S.style.border=T?"1.5px solid #31398c":"1px solid #e2e8f0";const D=S.querySelector(".ld-fmt-dot");D.style.borderColor=T?"#31398c":"#94a3b8",D.innerHTML=T?'<span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span>':""})}}),document.getElementById("ldGoBtn").onclick=()=>{var T,D;const k=((D=(T=document.getElementById("ldRecEmail"))==null?void 0:T.value)==null?void 0:D.trim())||"",S=document.getElementById("ldZeroChk")?document.getElementById("ldZeroChk").checked:!0;F(),f(E,S,k)}}})}function y(){var x;const h=b(),E=pt((x=e.boot)==null?void 0:x.business).filter(w=>w.group===s&&(!d||String(w.name).toLowerCase().includes(d.toLowerCase())));n.innerHTML=`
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
            ${[["debtors","Debtors"],["creditors","Creditors"],["both","Both"]].map(([w,B])=>`
              <button type="button" class="led-psub-btn" data-psub="${w}" style="padding:12px 6px;font-size:14.5px;font-weight:${o===w?"700":"500"};color:${o===w?"#111827":"#64748b"};border-bottom:${o===w?"3px solid #eab308":"3px solid transparent"}">${B}</button>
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
            ${[["cash_bank","Cash And Bank"],["other","Other Accounts"]].map(([w,B])=>`
              <button type="button" class="led-asub-btn" data-asub="${w}" style="padding:12px 6px;font-size:14.5px;font-weight:${s===w?"700":"500"};color:${s===w?"#111827":"#64748b"};border-bottom:${s===w?"3px solid #eab308":"3px solid transparent"}">${B}</button>
            `).join("")}
          </div>
          ${E.length?E.map(w=>`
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
      `}`,document.getElementById("ledBackBtn").onclick=()=>e.back(),document.getElementById("ledMenuBtn").onclick=()=>{L({title:"Ledger Options",html:`
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn btn-outline" id="ledOptSendBtn">Send Ledger</button>
            <button type="button" class="btn btn-outline" id="ledOptDownBtn">Download Ledger</button>
          </div>`,onOpen:()=>{document.getElementById("ledOptSendBtn").onclick=()=>{F(),i("send")},document.getElementById("ledOptDownBtn").onclick=()=>{F(),i("download")}}})},document.getElementById("ledSearchInp").oninput=w=>{d=w.target.value,y()},n.querySelectorAll(".led-main-tab").forEach(w=>{w.onclick=()=>{a=w.dataset.mtab,y()}}),n.querySelectorAll(".led-psub-btn").forEach(w=>{w.onclick=()=>{o=w.dataset.psub,y()}}),n.querySelectorAll(".led-asub-btn").forEach(w=>{w.onclick=()=>{s=w.dataset.asub,y()}}),n.querySelectorAll(".led-party-row").forEach(w=>{w.onclick=()=>{const B=h.find(z=>String(z.id)===w.dataset.id&&z.partyType===w.dataset.ptype);B&&u(B)}});const k=document.getElementById("ledAddPartyFab");k&&(k.onclick=()=>kt(e,()=>y(),{mode:o==="creditors"?"seller":"buyer"}));const S=document.getElementById("ledAddMoneyBtn");S&&(S.onclick=()=>v("add"));const T=document.getElementById("ledWithMoneyBtn");T&&(T.onclick=()=>v("withdraw"));const D=document.getElementById("ledContraBtn");D&&(D.onclick=()=>v("contra"));const I=document.getElementById("ledAddAccBtn");I&&(I.onclick=g)}n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("ledBackBtn").onclick=()=>e.back(),await l(),y()}async function Hi(n,e){let a="customers",o="";async function s(){var m,p,l,b,u,v;const d=a==="customers"?((m=e.boot)==null?void 0:m.customers)||[]:a==="suppliers"?((p=e.boot)==null?void 0:p.suppliers)||[]:((l=e.boot)==null?void 0:l.products)||[],c=d.filter(g=>!o||String((g.name||"")+(g.phone||"")+(g.gstin||"")+(g.hsn_sac||"")).toLowerCase().includes(o.toLowerCase()));n.innerHTML=`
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
      </div>`,document.getElementById("masBackBtn").onclick=()=>e.back(),document.getElementById("masSearchInp").oninput=g=>{o=g.target.value,s()},n.querySelectorAll("[data-mtab]").forEach(g=>{g.onclick=()=>{a=g.dataset.mtab,o="",s()}}),n.querySelectorAll(".mas-row-card").forEach(g=>{g.onclick=()=>{const f=d.find(i=>String(i.id)===g.dataset.id);f&&$n(a,f,e,s)}}),document.getElementById("masAddBtn").onclick=()=>{if(a==="customers")return kt(e,s);if(a==="products")return Ot(e,s);$n("suppliers",null,e,s)}}s()}function $n(n,e,a,o){if(n==="products"){L({title:e?`Edit ${e.name}`:"Add Product",html:`<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${r((e==null?void 0:e.name)||"")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number((e==null?void 0:e.sale_price)||0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number((e==null?void 0:e.purchase_price)||0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${at.map(c=>`<option value="${c}" ${Number((e==null?void 0:e.gst_rate)??18)===c?"selected":""}>${c}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${Bt.map(c=>`<option ${(e==null?void 0:e.primary_unit)===c?"selected":""}>${c}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${r((e==null?void 0:e.hsn_sac)||"")}"></div>
        <div class="row-2">
          ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,onOpen:()=>{const c=document.getElementById("masCanBtn");c&&(c.onclick=F);const m=document.getElementById("masDelBtn");m&&(m.onclick=async()=>{await P(`/api/products/${e.id}`,{method:"DELETE"}),await a.reloadBoot(),F(),N("Product deleted"),o()}),document.getElementById("masProdForm").onsubmit=async p=>{p.preventDefault();const l=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));e?await P(`/api/products/${e.id}`,{method:"PUT",body:l}):await P("/api/products",{method:"POST",body:l}),await a.reloadBoot(),F(),N("Product saved"),o()}}});return}const s=n==="customers"?"/api/customers":"/api/suppliers",d=n==="customers"?"Customer":"Vendor";L({title:e?`Edit ${d}`:`Add New ${d}`,html:`<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${r((e==null?void 0:e.name)||"")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${r((e==null?void 0:e.phone)||"")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((e==null?void 0:e.gstin)||"")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${r((e==null?void 0:e.email)||"")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${$e.map(c=>{var m,p;return`<option ${c===((e==null?void 0:e.state)||((p=(m=a.boot)==null?void 0:m.business)==null?void 0:p.state)||"Maharashtra")?"selected":""}>${r(c)}</option>`}).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${r((e==null?void 0:e.billing_address)||"")}"></div>
      <div class="row-2">
        ${e?'<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>':'<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>'}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,onOpen:()=>{const c=document.getElementById("masCanBtn");c&&(c.onclick=F);const m=document.getElementById("masDelBtn");m&&(m.onclick=async()=>{await P(`${s}/${e.id}`,{method:"DELETE"}),await a.reloadBoot(),F(),N(`${d} deleted`),o()}),document.getElementById("masPartyForm").onsubmit=async p=>{p.preventDefault();const l=JSON.stringify(Object.fromEntries(new FormData(p.target).entries()));e?await P(`${s}/${e.id}`,{method:"PUT",body:l}):await P(s,{method:"POST",body:l}),await a.reloadBoot(),F(),N(`${d} saved`),o()}}})}const In=[{id:"party_sales",title:"Party Wise",sub:"(Sales)",header:"Party Report",colLabel:"Party Name",icon:"🧑‍💼",bg:"#645f59"},{id:"prod_sales",title:"Product Wise",sub:"(Sales)",header:"Product Sales Report",colLabel:"Product Name",icon:"📋",bg:"#78716c"},{id:"party_purch",title:"Party Wise",sub:"(Purchase)",header:"Party Purchase Report",colLabel:"Party Name",icon:"🏪",bg:"#64748b"},{id:"prod_purch",title:"Product Wise",sub:"(Purchase)",header:"Product Purchase Report",colLabel:"Product Name",icon:"📦",bg:"#a16207"},{id:"gst_sales",title:"GST Sales Report",sub:"",header:"GST Sales Report",colLabel:"Invoice / Party",icon:"📈",bg:"#78716c"},{id:"gst_purch",title:"Gst Purchase Report",sub:"",header:"GST Purchase Report",colLabel:"Purchase / Party",icon:"📊",bg:"#64748b"},{id:"gstr1",title:"GSTR-1",sub:"",header:"GSTR-1 Report",colLabel:"Section",icon:"🟢",bg:"#15803d"},{id:"gstr2",title:"GSTR-2",sub:"",header:"GSTR-2 Report",colLabel:"Section",icon:"🔵",bg:"#1e3a8a"},{id:"gstr3b",title:"GSTR-3B",sub:"(Coming Soon)",header:"GSTR-3B Summary",colLabel:"Particulars",icon:"📋",bg:"#a16207",soon:!0},{id:"gstr_filing",title:"GSTR Filing Report",sub:"",header:"GSTR Filing Report",colLabel:"Particulars",icon:"📑",bg:"#a16207",badge:"BETA"},{id:"dc_report",title:"Delivery Challan Report",sub:"",header:"Delivery Challan Report",colLabel:"Party / Challan",icon:"🚚",bg:"#475569"},{id:"hsn_sales",title:"HSN Wise Sales Report",sub:"",header:"HSN Wise Sales Report",colLabel:"HSN / SAC",icon:"🏷",bg:"#1d4ed8"},{id:"bulk_export",title:"Bulk Export",sub:"",header:"Bulk Export",colLabel:"Document",icon:"📤",bg:"#5b21b6"},{id:"inv_details",title:"Invoice Details Report",sub:"",header:"Invoice Details Report",colLabel:"Invoice",icon:"🧾",bg:"#0d9488"},{id:"party_inv_det",title:"Partywise Invoice Details",sub:"",header:"Partywise Invoice Details",colLabel:"Party / Invoice",icon:"👤",bg:"#78716c"},{id:"purch_details",title:"Purchase Details Report",sub:"",header:"Purchase Details Report",colLabel:"Purchase",icon:"📥",bg:"#fef2f2"},{id:"dc_details",title:"Delivery Challan Details Report",sub:"",header:"Delivery Challan Details",colLabel:"Challan",icon:"📦",bg:"#f3f4f6"},{id:"cur_stock",title:"Current Stock Report",sub:"",header:"Current Stock Report",colLabel:"Item Name",icon:"📋",bg:"#fef9c3"},{id:"tds_pay",title:"TDS Summary Payable",sub:"",header:"TDS Summary Payable",colLabel:"Party / Bill",icon:"💹",bg:"#e0f2fe"},{id:"tds_rec",title:"TDS Summary Receivable",sub:"",header:"TDS Summary Receivable",colLabel:"Party / Invoice",icon:"💹",bg:"#e0f2fe"},{id:"gst_tds",title:"GST TDS Report",sub:"",header:"GST TDS Report",colLabel:"Party / Doc",icon:"🧾",bg:"#e0f2fe",full:!0}];async function Gi(n,e){let a=null,o="grid",s="";const d=new Date;let m=new Date(d.getFullYear(),d.getMonth()-1,d.getDate()).toISOString().slice(0,10),p=Y(),l=[],b=[],u=[],v=[],g=null;async function f(){const[T,D,I,x,w]=await Promise.all([P("/api/invoices").catch(()=>[]),P("/api/purchases").catch(()=>[]),P("/api/module-records?module=delivery-challans").catch(()=>[]),P("/api/products").catch(()=>{var B;return((B=e.boot)==null?void 0:B.products)||[]}),P("/api/reports/gst").catch(()=>null)]);l=Array.isArray(T)?T:[],b=Array.isArray(D)?D:[],u=Array.isArray(I)?I:[],v=Array.isArray(x)?x:[],g=w}function i(T){if(!T)return!0;const D=String(T).slice(0,10);return!(m&&D<m||p&&D>p)}function y(T){const D=l.filter(B=>B.status!=="Cancelled"&&i(B.invoice_date)),I=b.filter(B=>B.status!=="Cancelled"&&i(B.purchase_date)),x=u.filter(B=>i(B.record_date));let w=[];if(T.id==="party_sales"||T.id==="party_inv_det"){const B={};D.forEach(z=>{const C=z.customer_name||"Cash Sale";B[C]=(B[C]||0)+Number(z.grand_total||0)}),w=Object.entries(B).map(([z,C])=>({label:z,amount:C}))}else if(T.id==="party_purch"){const B={};I.forEach(z=>{const C=z.supplier_name||"Supplier";B[C]=(B[C]||0)+Number(z.grand_total||0)}),w=Object.entries(B).map(([z,C])=>({label:z,amount:C}))}else if(T.id==="prod_sales"||T.id==="hsn_sales"){const B={};D.forEach(z=>{const C=z.number||z.customer_name||"Sale";B[C]=(B[C]||0)+Number(z.grand_total||0)}),w=Object.entries(B).map(([z,C])=>({label:z,amount:C}))}else if(T.id==="prod_purch"||T.id==="purch_details"||T.id==="gst_purch")w=I.map(B=>({label:`${B.supplier_name||"Supplier"} (${B.number||""})`,amount:Number(B.grand_total||0)}));else if(T.id==="dc_report"||T.id==="dc_details")w=x.map(B=>({label:`${B.party_name||"Party"} (#${B.doc_number||B.id})`,amount:Number(B.amount||0)}));else if(T.id==="cur_stock")w=v.map(B=>({label:`${B.name} (${Number(B.current_stock||0)} ${B.primary_unit||"PCS"})`,amount:Math.max(0,Number(B.current_stock||0))*Number(B.purchase_price||B.sale_price||0)}));else if(T.id==="gstr1"||T.id==="gstr2"||T.id==="gstr3b"||T.id==="gstr_filing"){const B=(g==null?void 0:g.outward)||{},z=(g==null?void 0:g.inward)||{},C=Number(B.cgst||0)+Number(B.sgst||0)+Number(B.igst||0),R=Number(z.cgst||0)+Number(z.sgst||0)+Number(z.igst||0);w=[{label:"Outward CGST (Sales)",amount:Number(B.cgst||0)},{label:"Outward SGST (Sales)",amount:Number(B.sgst||0)},{label:"Outward IGST (Sales)",amount:Number(B.igst||0)},{label:"Inward CGST (Purchases)",amount:Number(z.cgst||0)},{label:"Inward SGST (Purchases)",amount:Number(z.sgst||0)},{label:"Inward IGST (Purchases)",amount:Number(z.igst||0)},{label:"Net GST Payable",amount:Number((C-R).toFixed(2))}]}else T.id==="tds_pay"||T.id==="tds_rec"||T.id==="gst_tds"?w=(T.id==="tds_pay"?I:D).map(z=>({label:z.customer_name||z.supplier_name||z.number||"Doc",amount:Number((Number(z.taxable_total||z.grand_total||0)*.02).toFixed(2))})):w=D.map(B=>({label:`${B.customer_name||"Party"} (${B.number||""})`,amount:Number(B.grand_total||0)}));return w.filter(B=>!s||String(B.label).toLowerCase().includes(s.toLowerCase()))}function h(){try{return JSON.parse(localStorage.getItem("nb_prev_reports")||"[]")}catch{return[]}}function E(T){const D=h();D.unshift(T),localStorage.setItem("nb_prev_reports",JSON.stringify(D.slice(0,30)))}function k(T,D,I,x){var R,A,O,G,$;const w=y(T),B=w.reduce((_,M)=>_+Number(M.amount||0),0);if(E({id:Date.now(),title:T.header,datePreset:D,fmt:I,count:w.length,total:B,createdAt:Y()}),I==="excel"){const _=[`"${T.colLabel}","Amount"`,...w.map(J=>`"${String(J.label).replace(/"/g,'""')}",${Number(J.amount||0).toFixed(1)}`)].join(`
`),M=new Blob([_],{type:"text/csv;charset=utf-8;"}),V=document.createElement("a");V.href=URL.createObjectURL(M),V.download=`${T.id}_${Y()}.csv`,V.click(),N("Excel / CSV Report downloaded");return}const z={number:`${T.id.toUpperCase()}-${Y()}`,invoice_date:Y(),customer_name:`${T.header} (${D})`,taxable_total:B,grand_total:B,items:w.length?w.map(_=>({product_name:_.label,quantity:1,unit:"-",rate:_.amount,total:_.amount})):[{product_name:"No entries",quantity:1,unit:"-",rate:0,total:0}]},C=re(z,(R=e.boot)==null?void 0:R.business,T.header);x?be({html:C,filename:Ee("report",T.id,((O=(A=e.boot)==null?void 0:A.business)==null?void 0:O.name)||"NestBooks"),title:T.header,text:Ae(T.header,(($=(G=e.boot)==null?void 0:G.business)==null?void 0:$.name)||"Nest Books"),preferWhatsApp:!0}):ge(C,T.header)}function S(){const T=h();if(o==="previous"){n.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Previous Reports</h1></div>
        </div>
        <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px)">
          ${T.length?T.map(D=>`
            <div class="ref-inv-card" style="margin-bottom:10px">
              <div class="flex-between">
                <div>
                  <div class="fw-700" style="font-size:15px">${r(D.title)}</div>
                  <div class="text-xs muted" style="margin-top:3px">${r(D.datePreset)} · ${r(String(D.fmt).toUpperCase())} · ${Q(D.createdAt)}</div>
                </div>
                <div style="text-align:right">
                  <div class="fw-700">${q(D.total)}</div>
                  <div class="text-xs muted">${D.count} rows</div>
                </div>
              </div>
            </div>`).join(""):'<div style="padding:120px 16px;text-align:center;color:#64748b;font-size:16px">No reports</div>'}
        </div>`,document.getElementById("repBackBtn").onclick=()=>{o="grid",S()};return}if(o==="generate"&&a){let D="pdf",I="Previous Financial Year",x=!1;n.innerHTML=`
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${r(a.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:16px">
          <h2 style="margin:0 0 14px;font-size:20px;font-weight:700;color:#111827">Generate Report</h2>
          <div class="ref-outline-field" style="background:#fff;margin-bottom:16px">
            <label>Date Range</label>
            <select id="repDatePreset">
              ${["This Month","Last 30 Days","Current Financial Year","Previous Financial Year","All Time"].map(w=>`<option ${w===I?"selected":""}>${w}</option>`).join("")}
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
            ${T.length?T.slice(0,5).map(w=>`
              <div style="background:#fff;border-radius:10px;padding:12px;margin-bottom:8px;border:1px solid #e2e8f0;display:flex;justify-content:space-between">
                <div><div class="fw-700 text-sm">${r(w.title)}</div><div class="text-xs muted">${r(w.datePreset)} · ${r(String(w.fmt).toUpperCase())}</div></div>
                <div class="fw-700 text-sm">${q(w.total)}</div>
              </div>`).join(""):'<div style="padding:70px 16px;text-align:center;color:#64748b;font-size:15px">No reports</div>'}
          </div>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{o="detail",S()},document.getElementById("repDatePreset").onchange=w=>{I=w.target.value},document.getElementById("repWaChk").onchange=w=>{x=w.target.checked},n.querySelectorAll(".rep-fmt-btn").forEach(w=>{w.onclick=()=>{D=w.dataset.fmt,n.querySelectorAll(".rep-fmt-btn").forEach(B=>{const z=B.dataset.fmt===D;B.style.background=z?"#fde68a":"#fff",B.style.border=z?"1.5px solid #eab308":"1px solid #e2e8f0";const C=B.querySelector(".rep-fmt-dot");C.style.borderColor=z?"#111827":"#64748b",C.innerHTML=z?'<span style="width:8px;height:8px;border-radius:50%;background:#111827"></span>':""})}}),document.getElementById("repGetReportBtn").onclick=()=>{k(a,I,D,x),S()};return}if(o==="detail"&&a){const D=y(a);n.innerHTML=`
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
            ${D.length?D.map(I=>`
              <div style="background:#fff;border-radius:10px;padding:16px 14px;box-shadow:0 2px 6px rgba(0,0,0,0.05);display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div style="font-size:15px;font-weight:500;color:#111827">${r(I.label)}</div>
                <div style="font-size:15px;font-weight:500;color:#111827;white-space:nowrap">${Number(I.amount||0).toFixed(1)}</div>
              </div>
            `).join(""):'<div class="section-card muted" style="text-align:center">No records in selected date range.</div>'}
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="repGenBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:8px">Generate Report</button>
        </div>`,document.getElementById("repBackBtn").onclick=()=>{o="grid",a=null,s="",S()},document.getElementById("repFromInp").onchange=I=>{m=I.target.value,S()},document.getElementById("repToInp").onchange=I=>{p=I.target.value,S()},document.getElementById("repDetSearch").oninput=I=>{s=I.target.value,S()},document.getElementById("repGenBtn").onclick=()=>{o="generate",S()};return}n.innerHTML=`
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div>
        <button type="button" id="repPrevTopBtn" style="font-size:13.5px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>🕒</span><span>Previous Reports</span></button>
      </div>
      <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:14px 12px 28px">
        <div style="text-align:center;color:#31398c;font-size:15px;font-weight:500;margin-bottom:14px">Please select the report type</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          ${In.map(D=>`
            <button type="button" class="rep-grid-card" data-rid="${D.id}" style="position:relative;${D.full?"grid-column:1 / -1;max-width:52%;margin:0 auto;width:100%;":""}background:#fff;border-radius:10px;padding:16px 10px;box-shadow:0 2px 8px rgba(15,23,42,0.08);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">
              ${D.badge?`<span style="position:absolute;top:8px;right:8px;background:#ef4444;color:#fff;font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px">${D.badge}</span>`:""}
              <div style="width:52px;height:52px;border-radius:50%;background:${D.bg};display:flex;align-items:center;justify-content:center;font-size:24px">${D.icon}</div>
              <div style="font-size:15px;font-weight:500;color:#1e293b;line-height:1.25">${r(D.title)}</div>
              ${D.sub?`<div style="font-size:13px;color:#475569;margin-top:-4px">${r(D.sub)}</div>`:""}
            </button>
          `).join("")}
        </div>
      </div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),document.getElementById("repPrevTopBtn").onclick=()=>{o="previous",S()},n.querySelectorAll(".rep-grid-card").forEach(D=>{D.onclick=()=>{const I=In.find(x=>x.id===D.dataset.rid);if(I){if(I.soon)return N("GSTR-3B report coming soon");a=I,s="",o="detail",S()}}})}n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("repBackBtn").onclick=()=>e.back(),await f(),S()}async function Wi(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back();const o=await P("/api/banking"),s=o.accounts||[],d=o.transactions||[];n.innerHTML=`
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
      </div>`,document.getElementById("bnkBackBtn").onclick=()=>e.back(),document.getElementById("bnkAddBtn").onclick=()=>{L({title:"Add Bank / Cash Account",html:`<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,onOpen:()=>{document.getElementById("bnkAccForm").onsubmit=async c=>{c.preventDefault(),await P("/api/banking/accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(c.target).entries()))}),F(),N("Account saved"),a()}}})},document.getElementById("bnkTxnBtn").onclick=()=>{if(!s.length)return N("Add an account first");L({title:"Record Bank Transaction",html:`<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${s.map(c=>`<option value="${c.id}">${r(c.account_name||c.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${Y()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,onOpen:()=>{document.getElementById("bnkTxnForm").onsubmit=async c=>{c.preventDefault(),await P("/api/banking/transactions",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(c.target).entries()))}),F(),N("Transaction saved"),a()}}})}}a()}async function Vi(n,e){let a="coa";async function o(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("accBackBtn").onclick=()=>e.back();const[d,c,m,p]=await Promise.all([P("/api/chart-of-accounts").catch(()=>[]),P("/api/journal-entries").catch(()=>[]),P("/api/accounting-reports").catch(()=>[]),P("/api/reports/profit").catch(()=>[])]);s(Array.isArray(d)?d:d.rows||[],Array.isArray(c)?c:c.rows||[],Array.isArray(m)?m:[],Array.isArray(p)?p:[])}function s(d,c,m,p){const l=i=>d.filter(y=>String(y.account_type||y.type||"").toLowerCase()===i).reduce((y,h)=>y+Number(h.closing_balance??h.balance??0),0),b=l("asset"),u=l("liability")+l("equity"),v=l("income"),g=l("expense"),f=p.reduce((i,y)=>i+Number(y.profit||0),0)||v-g;n.innerHTML=`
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
      </div>`,document.getElementById("accBackBtn").onclick=()=>e.back(),n.querySelectorAll("[data-at]").forEach(i=>{i.onclick=()=>{a=i.dataset.at,s(d,c,m,p)}}),document.getElementById("accTopAddBtn").onclick=async()=>{a==="coa"?L({title:"New Ledger Account",html:`<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,onOpen:()=>{document.getElementById("coaAddForm").onsubmit=async i=>{i.preventDefault(),await P("/api/chart-of-accounts",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i.target).entries()))}),F(),N("Account added"),o()}}}):a==="journal"?L({title:"Post Journal Entry",html:`<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${d.map(i=>`<option value="${i.id}">${r(i.account_name||i.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${d.map(i=>`<option value="${i.id}">${r(i.account_name||i.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${Y()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,onOpen:()=>{document.getElementById("jvAddForm").onsubmit=async i=>{i.preventDefault(),await P("/api/journal-entries",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i.target).entries()))}),F(),N("Journal posted"),o()}}}):(await P("/api/accounting-reports",{method:"POST",body:JSON.stringify({report_name:`Financial Statement (${Y()})`,date_range:`${Y()} to ${Y()}`,data:{assets:b,liabilities:u,income:v,expense:g,profitNet:f}})}),N("Accounting snapshot saved"),o())}}o()}async function Ji(n,e){var m;const a=((m=e.boot)==null?void 0:m.business)||{};let o=await P("/api/digital-signature/profile").catch(()=>({})),s="intro";function d(){L({title:"Perform Digital Signature",html:`
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${r(o.signer_name||a.name||"")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${r(o.designation||"Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(o.id_type||"Aadhaar eSign")==="Aadhaar eSign"?"selected":""}>Aadhaar eSign</option><option ${o.id_type==="Class-3 USB DSC"?"selected":""}>Class-3 USB DSC</option><option ${o.id_type==="Authorised Stamp"?"selected":""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${r(o.masked_id||"************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,onOpen:()=>{document.getElementById("dsVerifyForm").onsubmit=async p=>{p.preventDefault();const l=Object.fromEntries(new FormData(p.target).entries());await P("/api/digital-signature/profile",{method:"POST",body:JSON.stringify(l)}),o={...o,...l},F(),N("Digital Signature verified & saved"),s="intro",c()}}})}function c(){const p=o.signer_name||a.name||"Nest Books User",l=o.masked_id||"************ 1234",b=new Date().toString().replace(/\s*\(.*\)$/,"");if(s==="verify"){n.innerHTML=`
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
        </div>`,document.getElementById("dsVerBackBtn").onclick=()=>{s="intro",c()},document.getElementById("dsVerHelpBtn").onclick=()=>{L({title:"Digital Signature Help",html:'<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>'})},document.getElementById("dsPerformBtn").onclick=d;return}n.innerHTML=`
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
      </div>`,document.getElementById("dsBackBtn").onclick=()=>e.back(),document.getElementById("dsSetupStartBtn").onclick=()=>{s="verify",c()}}c()}async function Qi(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${ie(3)}</div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const s=(await P("/api/staff")).rows||[];n.innerHTML=`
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
      </div>`,document.getElementById("stfBackBtn").onclick=()=>e.back();const d=(c=null)=>{L({title:c?`Edit ${c.name}`:"Add Staff & Login Access",html:`<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${r((c==null?void 0:c.name)||"")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${r((c==null?void 0:c.mobile)||"")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${r((c==null?void 0:c.email)||"")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff","Accountant","Manager","Viewer","Owner"].map(m=>`<option ${((c==null?void 0:c.role)||"Staff")===m?"selected":""}>${m}</option>`).join("")}</select></div>
          <div class="field"><label>${c?"New Password (Optional)":"App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,onOpen:()=>{document.getElementById("stfForm").onsubmit=async m=>{m.preventDefault();const p=Object.fromEntries(new FormData(m.target).entries());p.password||delete p.password,c?await P(`/api/staff/${c.id}`,{method:"PUT",body:JSON.stringify(p)}):await P("/api/staff",{method:"POST",body:JSON.stringify(p)}),F(),N("Staff saved"),a()}}})};document.getElementById("stfAddBtn").onclick=()=>d(null),n.querySelectorAll(".stf-edit-btn").forEach(c=>{c.onclick=()=>{const m=s.find(p=>String(p.id)===c.dataset.id);m&&d(m)}}),n.querySelectorAll(".stf-del-btn").forEach(c=>{c.onclick=async()=>{await P(`/api/staff/${c.dataset.id}`,{method:"DELETE"}),N("Staff removed"),a()}})}a()}async function Zi(n,e){let a="records";async function o(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("gstBackBtn").onclick=()=>e.back();const[d,c,m]=await Promise.all([P("/api/gst-filing/session").catch(()=>null),P("/api/gst-filing/records").catch(()=>[]),P("/api/gst-filing/reconcile").catch(()=>({summary:{},rows:[]}))]);s(d,Array.isArray(c)?c:[],m)}function s(d,c,m){var l,b,u,v,g,f;const p=m.rows||[];n.innerHTML=`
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
                <span class="${Be(i.status==="Matched"?"Paid":"Cancelled")}">${r(i.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`,document.getElementById("gstBackBtn").onclick=()=>e.back(),n.querySelectorAll("[data-gt]").forEach(i=>{i.onclick=()=>{a=i.dataset.gt,s(d,c,m)}}),document.getElementById("gstConnBtn").onclick=()=>{var i,y;L({title:"GST Portal Session Details",html:`<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${r((d==null?void 0:d.gstin)||((y=(i=e.boot)==null?void 0:i.business)==null?void 0:y.gstin)||"")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${r((d==null?void 0:d.username)||"")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,onOpen:()=>{document.getElementById("gstSessForm").onsubmit=async h=>{h.preventDefault(),await P("/api/gst-filing/session",{method:"POST",body:JSON.stringify({...Object.fromEntries(new FormData(h.target).entries()),connected:!0})}),F(),N("GST session saved"),o()}}})},document.getElementById("gstAddRecBtn").onclick=()=>{L({title:"Add GSTR-2A / 2B Record",html:`<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${Y().slice(0,7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${Y()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,onOpen:()=>{document.getElementById("gstRecForm").onsubmit=async i=>{i.preventDefault(),await P("/api/gst-filing/records",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(i.target).entries()))}),F(),N("Record added"),o()}}})},n.querySelectorAll(".gst-del-rec").forEach(i=>{i.onclick=async()=>{await P(`/api/gst-filing/records/${i.dataset.id}`,{method:"DELETE"}),N("Removed"),o()}})}o()}async function Yi(n,e){const a=await P("/api/tax-settings");n.innerHTML=`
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
    </div>`,document.getElementById("taxBackBtn").onclick=()=>e.back(),document.getElementById("mobTaxForm").onsubmit=async o=>{o.preventDefault();const s=o.target;await P("/api/tax-settings",{method:"PUT",body:JSON.stringify({gstin:s.gstin.value.trim(),pan:s.pan.value.trim(),tax_inclusive_default:s.tax_inclusive_default.checked?1:0,invoice_autosync:s.invoice_autosync.checked?1:0,terms_conditions:s.terms_conditions.value})}),N("Tax settings synced"),await e.reloadBoot()}}async function Ki(n,e){async function a(){n.innerHTML=`<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${ie(3)}</div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const o=await P("/api/deleted-documents");n.innerHTML=`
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
      </div>`,document.getElementById("resBackBtn").onclick=()=>e.back();const s=document.getElementById("resAllBtn");s&&(s.onclick=async()=>{await P("/api/deleted-documents/restore-bulk",{method:"POST",body:JSON.stringify({ids:o.map(d=>d.id)})}),N("All documents restored"),await e.reloadBoot(),a()}),n.querySelectorAll(".res-ok-btn").forEach(d=>{d.onclick=async()=>{await P(`/api/deleted-documents/${d.dataset.id}/restore`,{method:"POST",body:"{}"}),N("Document restored & synced"),await e.reloadBoot(),a()}}),n.querySelectorAll(".res-perm-btn").forEach(d=>{d.onclick=async()=>{await P(`/api/deleted-documents/${d.dataset.id}`,{method:"DELETE"}),N("Removed permanently"),a()}})}a()}const et=document.getElementById("app"),Pt={home:{screen:"home",params:{}},pay:{screen:"pay",params:{}},settings:{screen:"settings",params:{}}},Ve=new Map;let Je=null,En=0;function Xi(){const n=document.querySelectorAll(".ref-overlay-page");if(!n.length)return!1;const e=n[n.length-1],a=e.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");return a?a.click():e.remove(),!0}const H={boot:null,activeTab:"home",screen:"home",params:{},history:[]},Z={get boot(){return H.boot},getScreenState(n,e={}){return Ve.has(n)||Ve.set(n,{...e}),Ve.get(n)},setScreenState(n,e={}){const a=Ve.get(n)||{};Ve.set(n,{...a,...e})},navigate(n,e={}){if(!(H.screen===n&&JSON.stringify(H.params||{})===JSON.stringify(e||{}))){const o=window.scrollY||document.documentElement.scrollTop||0;H.history.push({tab:H.activeTab,screen:H.screen,params:H.params,scrollY:o}),H.history.length>50&&H.history.shift()}["home","pay","settings"].includes(n)&&(H.activeTab=n),H.screen=n,H.params=e,Pt[H.activeTab]={screen:n,params:e},Je=0,Se()},switchTab(n){if(n==="contact"){Qt(Z);return}const e=Pt[n]||{screen:n,params:{}};if(n!==H.activeTab||e.screen!==H.screen){const a=window.scrollY||document.documentElement.scrollTop||0;H.history.push({tab:H.activeTab,screen:H.screen,params:H.params,scrollY:a}),H.history.length>50&&H.history.shift()}H.activeTab=n,H.screen=e.screen,H.params=e.params,Je=0,Se()},back(n={}){if(oe){me();return}if(document.getElementById("nbSheetBackdrop")){F();return}if(Xi())return;const e=H.history.pop();if(e){H.activeTab=e.tab,H.screen=e.screen,H.params=e.params||{},Pt[e.tab]={screen:e.screen,params:e.params||{}},Je=Number(e.scrollY||0),Se();return}if(H.screen!=="home"){H.activeTab="home",H.screen="home",H.params={},Je=0,Se();return}if(n.fromHardwareBack){const a=Date.now();a-En<2e3?Tt.exitApp():(En=a,N("Press back again to exit"))}},rerender(){Se()},async reloadBoot(){H.boot=await P("/api/bootstrap")},openDrawer(){eo()},async logout(){await P("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{}),ee.token="",await pe.clearToken(),H.boot=null,H.history=[],Ve.clear(),mt()}};function mt(){me(),F(),qa(et,{onLoginSuccess:async()=>{await Z.reloadBoot(),H.activeTab="home",H.screen="home",H.history=[],Se()}})}let oe=null;function me(){oe&&(oe.remove(),oe=null)}function eo(){var m,p;me();const n=((m=H.boot)==null?void 0:m.business)||{},e=((p=H.boot)==null?void 0:p.current_user)||{},a=n.phone||e.mobile||e.phone||"",o="width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 18px;background:#fff;color:#334155;font-size:15px;font-weight:400;text-align:left;border:0",s=l=>`<div style="padding:14px 18px 6px;font-size:13px;font-weight:500;letter-spacing:0.6px;color:#64748b">${l}</div>`,d='<div style="height:1px;background:#e5e7eb;margin:6px 0"></div>',c=(l,b,u,v="")=>`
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
    </aside>`,oe.onclick=l=>{l.target===oe&&me()},document.body.appendChild(oe),oe.querySelectorAll("[data-dn]").forEach(l=>{l.onclick=()=>{me(),Z.navigate(l.dataset.dn)}}),oe.querySelector("#drawerSwitchBiz").onclick=()=>{me(),ht(Z)},oe.querySelector("#drStickersBtn").onclick=()=>{me(),N("Business WhatsApp Stickers ready in Share")},oe.querySelector("#drReferBtn").onclick=()=>{me(),openSheet({title:"Refer & Earn",html:`<p class="text-sm" style="line-height:1.5;color:#334155">Invite fellow business owners to Nest Books and earn promo credits on every signup.</p>
        <button type="button" class="btn btn-primary" style="width:100%" onclick="navigator.clipboard?.writeText('https://nestbooks.in');document.querySelector('.sheet-backdrop')?.remove()">Copy Referral Link</button>`})},oe.querySelector("#drTutorialBtn").onclick=()=>{me(),Qt(Z)},oe.querySelector("#drLangBtn").onclick=()=>{me(),openSheet({title:"Select Language",html:["English","తెలుగు (Telugu)","हिन्दी (Hindi)","தமிழ் (Tamil)"].map(l=>`
        <button type="button" class="btn btn-outline dr-lang-opt" data-lang="${l}" style="width:100%;margin-bottom:8px">${l}</button>`).join(""),onOpen:()=>{document.querySelectorAll(".dr-lang-opt").forEach(l=>{l.onclick=()=>{F(),N(`Language set to ${l.dataset.lang}`)}})}})},oe.querySelector("#drWebBtn").onclick=()=>{me(),window.open("https://nestbooks.in","_blank")},oe.querySelector("#drRateBtn").onclick=()=>{me(),N("Thank you for rating Free Invoice by Nest Books!")},oe.querySelector("#drUpdateBtn").onclick=()=>{me(),N(`Free Invoice by Nest Books is up to date (v${ft})`)},oe.querySelector("#drawerLogout").onclick=()=>{me(),Z.logout()},oe.querySelector("#drawerLogoutAll").onclick=()=>{me(),Z.logout()}}function ut(n){return`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`}const An={"module-einvoice":{moduleKey:"einvoice",title:"e-Invoices"},"module-eway-bill":{moduleKey:"eway-bill",title:"e-Way Bills"},"module-proforma":{moduleKey:"proforma",title:"Proforma Invoices"},"module-debit-notes":{moduleKey:"debit-notes",title:"Debit Notes"},"module-credit-notes":{moduleKey:"credit-notes",title:"Credit Notes"},"module-delivery-challans":{moduleKey:"delivery-challans",title:"Delivery Challans"},"module-job-work":{moduleKey:"job-work",title:"Job Work"},"module-sales-debit-note":{moduleKey:"sales-debit-note",title:"Sales Debit Notes"},"module-export-invoice":{moduleKey:"export-invoice",title:"Export Invoices"},"module-recurring-invoices":{moduleKey:"recurring-invoices",title:"Recurring Invoices"},"module-refund-vouchers":{moduleKey:"refund-vouchers",title:"Refund Vouchers"}};function Se(){const n=H.screen==="invoice-create"||H.screen==="quotation-create"||H.screen==="receipt-create"||H.screen==="payment-made-create"||H.screen==="digital-signature"||H.screen==="ledgers"||H.screen==="reports"||H.screen==="module-job-work"||H.screen==="einvoice-setup"||H.screen==="eway-setup"||H.screen==="autosync-sync"||H.screen==="autosync-integration";et.innerHTML=`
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
    </div>`;const e=document.getElementById("retryNetBtn");e&&(e.onclick=()=>Z.rerender()),document.querySelectorAll(".bottom-nav [data-tab]").forEach(c=>{c.onclick=()=>Z.switchTab(c.dataset.tab)});const a=document.getElementById("screenContent"),o=H.screen,s=()=>o==="home"?fn(a,Z):o==="all-modules"?Ma(a,Z):o==="dashboard"?ja(a,Z):o==="pay"?Ua(a,Z):o==="settings"?Xa(a,Z):o==="help-center"?pi(a,Z):o==="invoice-create"?Si(a,Z,H.params):o==="invoices"?hn(a,Z,"all"):o==="retail"?hn(a,Z,"retail"):o==="quotations"?mi(a,Z):o==="quotation-create"?Ei(a,Z,H.params):o==="einvoice-setup"?Fa(a,Z):o==="eway-setup"?Ra(a,Z):o==="autosync-sync"?La(a,Z):o==="autosync-integration"?Oa(a,Z):o==="payment-receipts"?xn(a,Z,"customer","Payment Receipts"):o==="receipt-create"?wn(a,Z):o==="payment-made-create"?wn(a,Z,{partyType:"supplier"}):o==="payments-made"?xn(a,Z,"supplier","Payment Made"):o==="sales-orders"?wi(a,Z):o==="purchases"?zi(a,Z):o==="purchase-orders"?Fi(a,Z):o==="vendor-refund-vouchers"?Li(a,Z):o==="expenses"?Oi(a,Z):o==="inventory"?ji(a,Z):o==="ledgers"?Ui(a,Z):o==="masters"?Hi(a,Z):o==="reports"?Gi(a,Z):o==="banking"?Wi(a,Z):o==="accounting"?Vi(a,Z):o==="digital-signature"?Ji(a,Z):o==="staff"?Qi(a,Z):o==="gst-filing"?Zi(a,Z):o==="tax-settings"?Yi(a,Z):o==="restore-deleted"?Ki(a,Z):An[o]?xi(a,Z,An[o]):fn(a,Z),d=Je;Je=null,Promise.resolve(s()).then(()=>{d!==null&&(window.scrollTo(0,d),setTimeout(()=>window.scrollTo(0,d),120))}).catch(c=>{if(N((c==null?void 0:c.message)||"Failed to load screen"),!a)return;a.innerHTML=`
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
      </div>`;const m=document.getElementById("errBackBtn"),p=document.getElementById("errBack2Btn"),l=document.getElementById("errRetryBtn");m&&(m.onclick=()=>Z.back()),p&&(p.onclick=()=>Z.back()),l&&(l.onclick=()=>Se())})}async function to(){if(!document.getElementById("nbToast")){const n=document.createElement("div");n.id="nbToast",n.className="toast",document.body.appendChild(n)}}async function no(){et&&!et.innerHTML.trim()&&(et.innerHTML='<div style="min-height:100vh;background:#171022;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center"><div style="width:68px;height:68px;border-radius:18px;background:#f5c518;color:#171022;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:26px;margin-bottom:14px">NB</div><div style="font-size:20px;font-weight:800">Free Invoice by Nest Books</div><div style="font-size:12.5px;color:#f5c518;margin-top:4px;font-weight:600">GST Invoice Manager</div></div>'),await to(),await la(),/^http:\/\/192\.168\.1\.16:4173$/i.test(ee.serverUrl||"")&&(ee.serverUrl="https://nstbooks.flybirdmedia.online",await pe.setServerUrl(ee.serverUrl)),ee.onUnauthorized=()=>{N("Session expired — sign in again"),mt()},ee.onNetworkChange=()=>{H.boot&&Se()};try{await pn.setStyle({style:Dt.Light}),await pn.setBackgroundColor({color:"#F5C518"})}catch{}try{Tt.addListener("appStateChange",async({isActive:n})=>{if(n&&ee.token&&H.boot)try{H.boot=await P("/api/bootstrap",{timeoutMs:8e3}),Se()}catch{}}),Tt.addListener("backButton",()=>{Z.back({fromHardwareBack:!0})})}catch{}if(setTimeout(()=>{dn.hide().catch(()=>{})},350),ee.token)try{H.boot=await P("/api/bootstrap",{timeoutMs:8e3}),Se()}catch(n){N((n==null?void 0:n.message)||"Please sign in"),mt()}else mt();try{await dn.hide()}catch{}}no();export{mn as E,Mt as W,Ie as _,ia as b};
