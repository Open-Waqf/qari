(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:ee,getOwnPropertySymbols:te,getPrototypeOf:f}=Object,p=globalThis,m=p.trustedTypes,ne=m?m.emptyScript:``,h=p.reactiveElementPolyfillSupport,g=(e,t)=>e,_={toAttribute(e,t){switch(t){case Boolean:e=e?ne:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},re=(e,t)=>!l(e,t),ie={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:re};Symbol.metadata??=Symbol(`metadata`),p.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ie){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ie}static _$Ei(){if(this.hasOwnProperty(g(`elementProperties`)))return;let e=f(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(g(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g(`properties`))){let e=this.properties,t=[...ee(e),...te(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?_:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?_:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??re)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:`open`},v[g(`elementProperties`)]=new Map,v[g(`finalized`)]=new Map,h?.({ReactiveElement:v}),(p.reactiveElementVersions??=[]).push(`2.1.2`);var ae=globalThis,oe=e=>e,y=ae.trustedTypes,se=y?y.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ce=`$lit$`,b=`lit$${Math.random().toFixed(9).slice(2)}$`,le=`?`+b,ue=`<${le}>`,x=document,S=()=>x.createComment(``),C=e=>e===null||typeof e!=`object`&&typeof e!=`function`,de=Array.isArray,fe=e=>de(e)||typeof e?.[Symbol.iterator]==`function`,pe=`[ 	
\f\r]`,w=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,me=/-->/g,he=/>/g,T=RegExp(`>|${pe}(?:([^\\s"'>=/]+)(${pe}*=${pe}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ge=/'/g,_e=/"/g,ve=/^(?:script|style|textarea|title)$/i,E=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),D=Symbol.for(`lit-noChange`),O=Symbol.for(`lit-nothing`),ye=new WeakMap,k=x.createTreeWalker(x,129);function be(e,t){if(!de(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return se===void 0?t:se.createHTML(t)}var xe=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=w;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===w?c[1]===`!--`?o=me:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=T):(ve.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=T):o=he:o===T?c[0]===`>`?(o=i??w,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?T:c[3]===`"`?_e:ge):o===_e||o===ge?o=T:o===me||o===he?o=w:(o=T,i=void 0);let d=o===T&&e[t+1].startsWith(`/>`)?` `:``;a+=o===w?n+ue:l>=0?(r.push(s),n.slice(0,l)+ce+n.slice(l)+b+d):n+b+(l===-2?t:d)}return[be(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Se=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=xe(t,n);if(this.el=e.createElement(l,r),k.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=k.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ce)){let t=u[o++],n=i.getAttribute(e).split(b),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Te:r[1]===`?`?Ee:r[1]===`@`?De:j}),i.removeAttribute(e)}else e.startsWith(b)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ve.test(i.tagName)){let e=i.textContent.split(b),t=e.length-1;if(t>0){i.textContent=y?y.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],S()),k.nextNode(),c.push({type:2,index:++a});i.append(e[t],S())}}}else if(i.nodeType===8){if(i.data===le)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(b,e+1))!==-1;)c.push({type:7,index:a}),e+=b.length-1}}a++}}static createElement(e,t){let n=x.createElement(`template`);return n.innerHTML=e,n}};function A(e,t,n=e,r){if(t===D)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=C(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=A(e,i._$AS(e,t.values),i,r)),t}var Ce=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??x).importNode(t,!0);k.currentNode=r;let i=k.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new we(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Oe(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=k.nextNode(),a++)}return k.currentNode=x,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},we=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=O,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=A(this,e,t),C(e)?e===O||e==null||e===``?(this._$AH!==O&&this._$AR(),this._$AH=O):e!==this._$AH&&e!==D&&this._(e):e._$litType$===void 0?e.nodeType===void 0?fe(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==O&&C(this._$AH)?this._$AA.nextSibling.data=e:this.T(x.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Se.createElement(be(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Ce(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ye.get(e.strings);return t===void 0&&ye.set(e.strings,t=new Se(e)),t}k(t){de(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(S()),this.O(S()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=oe(e).nextSibling;oe(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},j=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=O,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=O}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=A(this,e,t,0),a=!C(e)||e!==this._$AH&&e!==D,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=A(this,r[n+o],t,o),s===D&&(s=this._$AH[o]),a||=!C(s)||s!==this._$AH[o],s===O?e=O:e!==O&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===O?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Te=class extends j{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===O?void 0:e}},Ee=class extends j{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==O)}},De=class extends j{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=A(this,e,t,0)??O)===D)return;let n=this._$AH,r=e===O&&n!==O||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==O&&(n===O||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Oe=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){A(this,e)}};(0,ae.litHtmlPolyfillSupport)?.(Se,we),(ae.litHtmlVersions??=[]).push(`3.3.3`);var ke=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new we(t.insertBefore(S(),e),e,void 0,n??{})}return i._$AI(e),i},Ae=globalThis,M=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ke(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};M._$litElement$=!0,M.finalized=!0,Ae.litElementHydrateSupport?.({LitElement:M}),(0,Ae.litElementPolyfillSupport)?.({LitElement:M}),(Ae.litElementVersions??=[]).push(`4.2.2`);var N=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},je={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:re},Me=(e=je,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function P(e){return(t,n)=>typeof n==`object`?Me(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function F(e){return P({...e,state:!0,attribute:!1})}var Ne=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Pe(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Ne(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return Ne(n,r,{get(){return a(this)}})}}var I={APP_STATE_CHANGE:`app-state-change`,LANG_CHANGE:`lang-change`},Fe=[`en`,`ar`,`fr`,`es`,`it`],Ie={en:`English`,ar:`العربية`,fr:`Français`,es:`Español`,it:`Italiano`},Le=e=>e===`en`?`/`:`/${e}/`,Re=e=>e===`ar`?`rtl`:`ltr`,ze={en:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`Who is reciting?`,language:`Language`,listenBtn:`Listen`,stopBtn:`Stop`,againBtn:`Listen again`,loading:`Getting ready…`,firstDownload:`First use: downloading the voice model ({mb} MB). After this the app works offline.`,ready:`Ready`,holdNear:`Hold your phone near the recitation`,listening:`Listening…`,thinking:`Checking…`,matchFound:`Reciter found`,notInList:`Not in my list`,notInListHint:`I only give a name when I am sure. This voice does not match a reciter I know well enough. Slow, melodic recitation (Mujawwad) is harder for me.`,noVoice:`I do not hear a recitation`,noVoiceHint:`Move closer to the sound and try again.`,unsure:`Not sure`,maybe:`Maybe, not sure`,unsureHint:`Move closer to the sound and try again. If it still fails, this reciter may not be in my list.`,secondsLeft:`seconds left`,historyTitle:`Found this session`,knownReciters:`Reciters I know`,close:`Close`,welcomeTitle:`Welcome to Qari Finder`,welcomeDesc:`Hold your phone near a Quran recitation. In about 10 seconds the app tells you who is reciting, if the reciter is in its list.`,privacyTitle:`Private by design`,privacyDesc:`The sound is analysed on your device and never leaves it. Nothing is recorded or stored.`,getStarted:`Start`,micDenied:`Microphone access was refused`,errorGeneric:`Something went wrong. Try again.`,downloadFailed:`Download failed`,downloadFailedHint:`The voice model is downloaded once. Connect to the internet and try again. After that the app works offline.`,noAudio:`No sound from the microphone`,noAudioHint:`Close other apps that use the microphone and try again.`,install:`Install app`,installPrompt:`Install Qari Finder to use it offline.`,notNow:`Not now`,newUpdate:`A new version is available.`,refresh:`Update`,dismiss:`Later`,privacy:`Privacy`,source:`Source code`},ar:{appTitle:`قارئ`,appAccent:`فايندر`,subtitle:`من القارئ؟`,language:`اللغة`,listenBtn:`استمع`,stopBtn:`إيقاف`,againBtn:`استمع مرة أخرى`,loading:`جارٍ التحضير…`,firstDownload:`أول استخدام: جارٍ تنزيل نموذج الصوت ({mb} ميغابايت). بعد ذلك يعمل التطبيق بدون إنترنت.`,ready:`جاهز`,holdNear:`قرّب هاتفك من صوت التلاوة`,listening:`جارٍ الاستماع…`,thinking:`جارٍ التحقق…`,matchFound:`تم التعرف على القارئ`,notInList:`ليس في قائمتي`,notInListHint:`لا أذكر اسماً إلا إذا كنت متأكداً. هذا الصوت لا يطابق قارئاً أعرفه بما يكفي. التلاوة المجوّدة البطيئة أصعب عليّ.`,noVoice:`لا أسمع تلاوة`,noVoiceHint:`اقترب من مصدر الصوت وحاول مرة أخرى.`,unsure:`لست متأكداً`,maybe:`ربما، لست متأكداً`,unsureHint:`اقترب من مصدر الصوت وحاول مرة أخرى. إن لم ينجح ذلك، فقد لا يكون هذا القارئ في قائمتي.`,secondsLeft:`ثوانٍ متبقية`,historyTitle:`تم التعرف عليهم في هذه الجلسة`,knownReciters:`القرّاء الذين أعرفهم`,close:`إغلاق`,welcomeTitle:`مرحباً بك في قارئ فايندر`,welcomeDesc:`قرّب هاتفك من تلاوة للقرآن. خلال نحو 10 ثوانٍ يخبرك التطبيق من القارئ، إذا كان في قائمته.`,privacyTitle:`الخصوصية أولاً`,privacyDesc:`يُحلَّل الصوت على جهازك ولا يغادره أبداً. لا يُسجَّل شيء ولا يُحفظ.`,getStarted:`ابدأ`,micDenied:`تم رفض الوصول إلى الميكروفون`,errorGeneric:`حدث خطأ. حاول مرة أخرى.`,downloadFailed:`تعذّر التنزيل`,downloadFailedHint:`يُنزَّل نموذج الصوت مرة واحدة. اتصل بالإنترنت وحاول مرة أخرى. بعد ذلك يعمل التطبيق بدون إنترنت.`,noAudio:`لا يصل صوت من الميكروفون`,noAudioHint:`أغلق التطبيقات الأخرى التي تستخدم الميكروفون وحاول مرة أخرى.`,install:`تثبيت التطبيق`,installPrompt:`ثبّت قارئ فايندر لاستخدامه بدون إنترنت.`,notNow:`ليس الآن`,newUpdate:`يوجد إصدار جديد.`,refresh:`تحديث`,dismiss:`لاحقاً`,privacy:`الخصوصية`,source:`الشيفرة المصدرية`},fr:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`Qui récite ?`,language:`Langue`,listenBtn:`Écouter`,stopBtn:`Arrêter`,againBtn:`Écouter à nouveau`,loading:`Préparation…`,firstDownload:`Première utilisation : téléchargement du modèle vocal ({mb} Mo). Ensuite l'application fonctionne hors ligne.`,ready:`Prêt`,holdNear:`Approchez votre téléphone de la récitation`,listening:`Écoute en cours…`,thinking:`Vérification…`,matchFound:`Récitateur trouvé`,notInList:`Pas dans ma liste`,notInListHint:`Je ne donne un nom que si je suis sûr. Cette voix ne correspond pas assez à un récitateur que je connais. La récitation lente et mélodique (Mujawwad) est plus difficile pour moi.`,noVoice:`Je n'entends pas de récitation`,noVoiceHint:`Rapprochez-vous du son et réessayez.`,unsure:`Pas sûr`,maybe:`Peut-être, pas sûr`,unsureHint:`Rapprochez-vous du son et réessayez. Si cela échoue encore, ce récitateur n'est peut-être pas dans ma liste.`,secondsLeft:`secondes restantes`,historyTitle:`Trouvés pendant cette session`,knownReciters:`Récitateurs que je connais`,close:`Fermer`,welcomeTitle:`Bienvenue dans Qari Finder`,welcomeDesc:`Approchez votre téléphone d'une récitation du Coran. En 10 secondes environ, l'application vous dit qui récite, si le récitateur est dans sa liste.`,privacyTitle:`Privé par conception`,privacyDesc:`Le son est analysé sur votre appareil et ne le quitte jamais. Rien n'est enregistré ni conservé.`,getStarted:`Commencer`,micDenied:`L'accès au microphone a été refusé`,errorGeneric:`Une erreur est survenue. Réessayez.`,downloadFailed:`Échec du téléchargement`,downloadFailedHint:`Le modèle vocal se télécharge une seule fois. Connectez-vous à Internet et réessayez. Ensuite, l'application fonctionne hors ligne.`,noAudio:`Aucun son du microphone`,noAudioHint:`Fermez les autres applications qui utilisent le microphone et réessayez.`,install:`Installer l'application`,installPrompt:`Installez Qari Finder pour l'utiliser hors ligne.`,notNow:`Pas maintenant`,newUpdate:`Une nouvelle version est disponible.`,refresh:`Mettre à jour`,dismiss:`Plus tard`,privacy:`Confidentialité`,source:`Code source`},es:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`¿Quién recita?`,language:`Idioma`,listenBtn:`Escuchar`,stopBtn:`Detener`,againBtn:`Escuchar de nuevo`,loading:`Preparando…`,firstDownload:`Primer uso: descargando el modelo de voz ({mb} MB). Después la aplicación funciona sin conexión.`,ready:`Listo`,holdNear:`Acerca tu teléfono a la recitación`,listening:`Escuchando…`,thinking:`Comprobando…`,matchFound:`Recitador encontrado`,notInList:`No está en mi lista`,notInListHint:`Solo doy un nombre cuando estoy seguro. Esta voz no coincide lo suficiente con un recitador que conozco. La recitación lenta y melódica (Mujawwad) me resulta más difícil.`,noVoice:`No oigo ninguna recitación`,noVoiceHint:`Acércate al sonido e inténtalo de nuevo.`,unsure:`No estoy seguro`,maybe:`Quizás, no estoy seguro`,unsureHint:`Acércate al sonido e inténtalo de nuevo. Si sigue sin funcionar, puede que este recitador no esté en mi lista.`,secondsLeft:`segundos restantes`,historyTitle:`Encontrados en esta sesión`,knownReciters:`Recitadores que conozco`,close:`Cerrar`,welcomeTitle:`Bienvenido a Qari Finder`,welcomeDesc:`Acerca tu teléfono a una recitación del Corán. En unos 10 segundos la aplicación te dice quién recita, si el recitador está en su lista.`,privacyTitle:`Privado por diseño`,privacyDesc:`El sonido se analiza en tu dispositivo y nunca sale de él. No se graba ni se guarda nada.`,getStarted:`Empezar`,micDenied:`Se rechazó el acceso al micrófono`,errorGeneric:`Algo salió mal. Inténtalo de nuevo.`,downloadFailed:`Error de descarga`,downloadFailedHint:`El modelo de voz se descarga una sola vez. Conéctate a internet e inténtalo de nuevo. Después, la app funciona sin conexión.`,noAudio:`El micrófono no envía sonido`,noAudioHint:`Cierra las otras apps que usan el micrófono e inténtalo de nuevo.`,install:`Instalar la aplicación`,installPrompt:`Instala Qari Finder para usarlo sin conexión.`,notNow:`Ahora no`,newUpdate:`Hay una nueva versión disponible.`,refresh:`Actualizar`,dismiss:`Más tarde`,privacy:`Privacidad`,source:`Código fuente`},it:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`Chi sta recitando?`,language:`Lingua`,listenBtn:`Ascolta`,stopBtn:`Ferma`,againBtn:`Ascolta di nuovo`,loading:`Preparazione…`,firstDownload:`Primo utilizzo: download del modello vocale ({mb} MB). Poi l'app funziona offline.`,ready:`Pronto`,holdNear:`Avvicina il telefono alla recitazione`,listening:`In ascolto…`,thinking:`Verifica…`,matchFound:`Recitatore trovato`,notInList:`Non è nella mia lista`,notInListHint:`Do un nome solo quando sono sicuro. Questa voce non corrisponde abbastanza a un recitatore che conosco. La recitazione lenta e melodica (Mujawwad) è più difficile per me.`,noVoice:`Non sento nessuna recitazione`,noVoiceHint:`Avvicinati al suono e riprova.`,unsure:`Non sono sicuro`,maybe:`Forse, non sono sicuro`,unsureHint:`Avvicinati al suono e riprova. Se ancora non funziona, forse questo recitatore non è nella mia lista.`,secondsLeft:`secondi rimanenti`,historyTitle:`Trovati in questa sessione`,knownReciters:`Recitatori che conosco`,close:`Chiudi`,welcomeTitle:`Benvenuto in Qari Finder`,welcomeDesc:`Avvicina il telefono a una recitazione del Corano. In circa 10 secondi l'app ti dice chi sta recitando, se il recitatore è nella sua lista.`,privacyTitle:`Privato per progettazione`,privacyDesc:`Il suono viene analizzato sul tuo dispositivo e non lo lascia mai. Nulla viene registrato o conservato.`,getStarted:`Inizia`,micDenied:`Accesso al microfono negato`,errorGeneric:`Qualcosa è andato storto. Riprova.`,downloadFailed:`Download non riuscito`,downloadFailedHint:`Il modello vocale si scarica una sola volta. Connettiti a internet e riprova. Dopo, l'app funziona offline.`,noAudio:`Nessun suono dal microfono`,noAudioHint:`Chiudi le altre app che usano il microfono e riprova.`,install:`Installa l'app`,installPrompt:`Installa Qari Finder per usarlo offline.`,notNow:`Non ora`,newUpdate:`È disponibile una nuova versione.`,refresh:`Aggiorna`,dismiss:`Più tardi`,privacy:`Privacy`,source:`Codice sorgente`}},Be=e=>Fe.includes(e);function Ve(e){let t=e.split(`/`)[1];return Be(t)?t:e===`/`||e===`/index.html`?`en`:null}var L=new class{constructor(){let e=localStorage.getItem(`lang`),t=navigator.language?.slice(0,2),n=Ve(location.pathname);this.currentLang=Be(e)?e:n&&n!==`en`?n:Be(t)?t:`en`,this.apply()}set(e){this.currentLang=e,localStorage.setItem(`lang`,e),history.replaceState(null,``,Le(e)),this.apply()}apply(){document.documentElement.lang=this.currentLang,document.documentElement.dir=Re(this.currentLang),window.dispatchEvent(new CustomEvent(I.LANG_CHANGE))}get t(){return ze[this.currentLang]}},R;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(R||={});var He=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},Ue=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,We=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?Ue(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,ee=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),te=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new He(`"${e}" plugin is not implemented on ${c}`,R.Unimplemented)},f=t=>{let n,r=(...r)=>{let i=ee().then(i=>{let a=te(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new He(`"${e}.${t}()" is not implemented on ${c}`,R.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},p=f(`addListener`),m=f(`removeListener`),ne=(e,t)=>{let n=p({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await m({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},h=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?ne:p;case`removeListener`:return m;default:return f(t)}}});return r[e]=h,l.set(e,{name:e,proxy:h,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),h},n.Exception=He,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},z=(e=>e.Capacitor=We(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),B=z.registerPlugin,V=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new z.Exception(e,R.Unimplemented)}unavailable(e=`not available`){return new z.Exception(e,R.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},Ge=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ke=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),qe=class extends V{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=Ke(n).trim(),r=Ke(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=Ge(e.key),n=Ge(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};B(`CapacitorCookies`,{web:()=>new qe});var Je=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),Ye=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},Xe=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,Ze=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=Ye(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},Qe=class extends V{async request(e){let t=Ze(e,e.webFetchExtra),n=Xe(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await Je(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};B(`CapacitorHttp`,{web:()=>new Qe});var $e;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})($e||={});var et;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(et||={});var tt=class extends V{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};B(`SystemBars`,{web:()=>new tt});var nt;(function(e){e.Heavy=`HEAVY`,e.Medium=`MEDIUM`,e.Light=`LIGHT`})(nt||={});var rt;(function(e){e.Success=`SUCCESS`,e.Warning=`WARNING`,e.Error=`ERROR`})(rt||={});var it=`modulepreload`,at=function(e){return`/`+e},ot={},st={},ct=function(e){return e.pathname.endsWith(`.css`)},lt=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ut=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=at(t,n);let r=s(t),i=ct(r);return lt(ot,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?st[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:it,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete st[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(st[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},dt=B(`Haptics`,{web:()=>ut(()=>import(`./web-CVhXpqM0.js`).then(e=>new e.HapticsWeb),[])}),ft=B(`App`,{web:()=>ut(()=>import(`./web-CDUn8flX.js`).then(e=>new e.AppWeb),[])}),H=class e{constructor(){this.isNative=z.isNativePlatform(),this.isAndroid=z.getPlatform()===`android`,this.isIOS=z.getPlatform()===`ios`,this.isWeb=!this.isNative,this.backButtonInterceptors=[],this.initializeListeners()}static getInstance(){return this.instance||=new e}registerBackButton(e){this.backButtonInterceptors.push(e)}initializeListeners(){this.isNative?(ft.addListener(`backButton`,({canGoBack:e})=>{for(let e of this.backButtonInterceptors)if(e())return;e?window.history.back():ft.exitApp()}),ft.addListener(`appStateChange`,({isActive:e})=>{this.dispatchAppState(e)})):document.addEventListener(`visibilitychange`,()=>{this.dispatchAppState(document.visibilityState===`visible`)})}dispatchAppState(e){window.dispatchEvent(new CustomEvent(I.APP_STATE_CHANGE,{detail:{isActive:e}}))}async hapticSuccess(){try{await dt.notification({type:rt.Success})}catch{navigator.vibrate&&navigator.vibrate(50)}}}.getInstance(),U=16e3,pt=400,W=512,mt=20,ht=e=>1127*Math.log(1+e/700);Float64Array.from({length:pt},(e,t)=>.54-.46*Math.cos(2*Math.PI*t/399)),(()=>{let e=ht(mt),t=(ht(U/2)-e)/81,n=U/W,r=[];for(let i=0;i<80;i++){let a=e+i*t,o=a+t,s=o+t,c=-1,l=[];for(let e=0;e<W/2;e++){let t=ht(n*e);t>a&&t<s&&(c<0&&(c=e),l.push(t<=o?(t-a)/(o-a):(s-t)/(s-o)))}r.push({start:Math.max(c,0),weights:Float64Array.from(l)})}return r})(),(()=>{let e=new Uint16Array(W),t=Math.log2(W);for(let n=0;n<W;n++){let r=n,i=0;for(let e=0;e<t;e++)i=i<<1|r&1,r>>=1;e[n]=i}return e})(),Float64Array.from({length:W/2},(e,t)=>Math.cos(2*Math.PI*t/W)),Float64Array.from({length:W/2},(e,t)=>Math.sin(2*Math.PI*t/W));var gt=class{constructor(e){if(e.version!==1)throw Error(`Unsupported voiceprints version ${e.version}`);let t=atob(e.data),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);if(this.data=new Float32Array(n.buffer),this.data.length!==e.prints.length*e.dim)throw Error(`Voiceprints file is damaged`);this.reciters=e.reciters,this.threshold=e.threshold,this.lead=e.lead??.05,this.dim=e.dim,this.owner=Int32Array.from(e.prints,e=>e.r)}decide(e,t){let n=new Float32Array(this.reciters.length).fill(-2);for(let t=0;t<this.owner.length;t++){let r=0,i=t*this.dim;for(let t=0;t<this.dim;t++)r+=this.data[i+t]*e[t];r>n[this.owner[t]]&&(n[this.owner[t]]=r)}let r=this.reciters.map((e,t)=>({reciter:e,score:n[t]})).filter(e=>e.reciter.id!==t).sort((e,t)=>t.score-e.score).slice(0,3),i=r[0]?.score??-2,a=r.length<2||i-r[1].score>=this.lead,o=r.length&&i>=this.threshold&&a?r[0].reciter:null,s=!o&&i>=.5,c=r.length<2||i-r[1].score>=.1;return{match:o,unsure:s,maybe:s&&c?r[0].reciter:null,ranked:r}}};function _t(e){let t=new Float32Array(e[0].length);for(let n of e)for(let e=0;e<t.length;e++)t[e]+=n[e];let n=0;for(let e=0;e<t.length;e++)n+=t[e]*t[e];n=Math.sqrt(n)||1;for(let e=0;e<t.length;e++)t[e]/=n;return t}var G={listenSeconds:10,chunkSeconds:4,hopSeconds:2,quietRms:5e-4,steadyRatio:2.5},vt=class{constructor(e,t,n=G,r){this.embed=e,this.voiceprints=t,this.opts=n,this.onProvisional=r,this.filled=0,this.nextChunk=0,this.pending=[],this.done=[],this.buf=new Float32Array(Math.round(n.listenSeconds*U))}get progress(){return this.filled/this.buf.length}get isFull(){return this.filled>=this.buf.length}get audio(){return this.buf.slice(0,this.filled)}push(e){let t=Math.min(e.length,this.buf.length-this.filled);this.buf.set(t===e.length?e:e.subarray(0,t),this.filled),this.filled+=t;let n=Math.round(this.opts.chunkSeconds*U),r=Math.round(this.opts.hopSeconds*U);for(;this.nextChunk*r+n<=this.filled;){let e=this.nextChunk++*r,t=this.embed(this.buf.slice(e,e+n));this.pending.push(t),t.then(e=>{this.done.push(e),this.onProvisional?.(this.voiceprints.decide(_t(this.done)))}).catch(()=>void 0)}return this.isFull}async finish(){let e=await Promise.all(this.pending),t=0;for(let e=0;e<this.filled;e++)t+=this.buf[e]*this.buf[e];let n=Math.sqrt(t/Math.max(1,this.filled));if(!e.length)return{match:null,unsure:!1,maybe:null,ranked:[],noVoice:!0,rms:n,steadiness:0};let r=this.voiceprints.decide(_t(e)),i=this.loudSoftRatio(),a=n<this.opts.quietRms||i<this.opts.steadyRatio;return a?{match:null,unsure:!1,maybe:null,ranked:r.ranked,noVoice:a,rms:n,steadiness:i}:{...r,noVoice:a,rms:n,steadiness:i}}loudSoftRatio(){let e=Math.round(.025*U),t=[];for(let n=0;n+e<=this.filled;n+=e){let r=0;for(let t=n;t<n+e;t++)r+=this.buf[t]*this.buf[t];t.push(Math.sqrt(r/e))}return t.length<20?1/0:(t.sort((e,t)=>e-t),t[Math.floor(t.length*.95)]/Math.max(t[Math.floor(t.length*.1)],1e-9))}},K=class e{constructor(){this._context=null,this.analyser=null,this.worklet=null,this._stream=null,this.isModuleLoaded=!1,this.isRunning=!1,this.config={targetSampleRate:16e3,workletPath:`/processors/resampler-processor.js`,latencyHint:H.isNative?`playback`:`interactive`},this.onDataReceived=null,window.addEventListener(I.APP_STATE_CHANGE,e=>{let{isActive:t}=e.detail;t||this.stop()}),navigator.mediaDevices?.addEventListener(`devicechange`,()=>{this.isRunning&&(this.stop(),setTimeout(()=>{this.onDataReceived&&this.start(this.onDataReceived)},500))})}static getInstance(){return this.instance||=new e}get sampleRate(){return this._context?this._context.sampleRate:0}get context(){if(!this._context){let e=window.AudioContext||window.webkitAudioContext;this._context=new e({latencyHint:this.config.latencyHint}),this.analyser=this._context.createAnalyser()}return this._context}async start(e){if(this.onDataReceived=e,!this.isRunning)try{this._stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});let e=this._stream.getAudioTracks()[0],t=e.getSettings().sampleRate;if(e.onended=()=>{this.stop(),window.dispatchEvent(new CustomEvent(I.APP_STATE_CHANGE,{detail:{isActive:!1}}))},this._context&&t&&this._context.sampleRate!==t&&(await this._context.close(),this._context=null,this.isModuleLoaded=!1),!this._context){let e=window.AudioContext||window.webkitAudioContext;this._context=new e({latencyHint:this.config.latencyHint,...t?{sampleRate:t}:{}}),this.analyser=this._context.createAnalyser()}this._context.state===`suspended`&&await this._context.resume(),this.isModuleLoaded||=(await this._context.audioWorklet.addModule(this.config.workletPath),!0);let n=this._context.createMediaStreamSource(this._stream);this.worklet&&=(this.worklet.disconnect(),null),this.worklet=new AudioWorkletNode(this._context,`resampler-processor`),this.worklet.port.onmessage=e=>this.onDataReceived?.(e.data),n.connect(this.analyser),n.connect(this.worklet);let r=this._context.createGain();r.gain.value=0,this.worklet.connect(r).connect(this._context.destination),this.isRunning=!0}catch(e){throw this.stop(),e}}stop(){this.worklet&&=(this.worklet.disconnect(),null),this._stream&&=(this._stream.getTracks().forEach(e=>e.stop()),null),this._context&&(this._context.close().catch(()=>void 0),this._context=null,this.analyser=null),this.isRunning=!1,this.isModuleLoaded=!1}}.getInstance(),yt=class extends Error{},bt=class extends Error{},xt=class extends Error{},St=5e3,Ct=45e3,q=new class{constructor(){this.worker=null,this.voiceprints=null,this.loadingList=null,this.loading=null,this.ready=!1,this.downloadMb=28,this.onDownload=null,this.calls=new Map,this.nextId=1,this.cancelCurrent=null,this.keepLast=!1,this.last=null}get reciters(){return this.voiceprints?.reciters??[]}load(){return this.loading??=this.doLoad().catch(e=>{throw this.loading=null,e})}loadReciters(){return this.loadingList??=fetch(`/models/voiceprints.json`).then(async e=>{if(!e.ok)throw Error(`voiceprints missing (${e.status})`);return this.voiceprints=new gt(await e.json()),this.voiceprints.reciters}).catch(e=>{throw this.loadingList=null,e})}async doLoad(){await this.loadReciters(),this.worker||(this.worker=new Worker(new URL(`/assets/voice-worker-Djwvx27E.js`,``+import.meta.url),{type:`module`}),this.worker.onmessage=e=>{if(e.data.type===`progress`)return void this.onDownload?.(Math.min(1,e.data.loaded/28130436));let t=this.calls.get(e.data.id);t&&(this.calls.delete(e.data.id),e.data.error?t.reject(Error(e.data.error)):t.resolve(e.data.embedding))},this.worker.onerror=e=>{e.preventDefault(),this.dropWorker(Error(`voice worker failed: ${e.message}`))}),await this.call(`load`).catch(e=>{throw String(e?.message??e).includes(`DOWNLOAD_FAILED`)?new bt(String(e?.message??e)):e}),this.ready=!0}dropWorker(e){this.worker?.terminate(),this.worker=null,this.ready=!1,this.loading=null;for(let t of this.calls.values())t.reject(e);this.calls.clear()}call(e,t){return new Promise((n,r)=>{let i=this.nextId++;this.calls.set(i,{resolve:n,reject:r}),this.worker.postMessage({id:i,type:e,audio:t,keep:H.isWeb},t?[t.buffer]:[])})}get threshold(){return this.voiceprints?.threshold??0}get lead(){return this.voiceprints?.lead??0}async listen(e){await this.load(),this.cancel();let t=new vt(e=>this.call(`embed`,e),this.voiceprints),n=!1,r=0,i,a,o=new Promise((o,s)=>{let c=e=>{n=!0,s(e)};this.cancelCurrent=()=>c(new yt),a=setTimeout(()=>c(new xt(`the listen took too long`)),Ct),K.start(a=>{if(n||t.isFull)return;clearTimeout(i),r||=K.sampleRate;let c=t.push(a);e(t.progress),c&&(K.stop(),t.finish().then(o,s))}).then(()=>{if(n)return K.stop();i=setTimeout(()=>c(new xt(`no sound from the microphone`)),St)},s)});try{let e=await o;return this.keepLast&&(this.last={audio:t.audio,micRate:r,result:e}),e}finally{clearTimeout(i),clearTimeout(a),this.cancelCurrent=null,K.stop()}}cancel(){this.cancelCurrent?.()}};function J(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var wt=class extends M{constructor(...e){super(...e),this.w=0,this.h=0,this.drawn=!1,this.loop=()=>{if(!this.isConnected)return;requestAnimationFrame(this.loop);let e=K.isRunning?K.analyser:null;if(this.w===0||this.h===0||!e){this.drawn&&this.ctx.clearRect(0,0,this.w,this.h),this.drawn=!1;return}let t=new Uint8Array(e.frequencyBinCount);e.getByteFrequencyData(t);let n=0;for(let e=10;e<100;e++)n+=t[e];let r=n/90;this.ctx.clearRect(0,0,this.w,this.h);let i=100+r*1.5,a=this.ctx.createRadialGradient(this.w/2,this.h/2,i*.2,this.w/2,this.h/2,i);a.addColorStop(0,`rgba(0, 210, 255, 0)`),a.addColorStop(.5,`rgba(0, 210, 255, ${r/800})`),a.addColorStop(1,`rgba(0, 0, 0, 0)`),this.ctx.fillStyle=a,this.ctx.fillRect(0,0,this.w,this.h),this.drawn=!0}}static{this.styles=o`
        :host {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            pointer-events: none;
            opacity: 0.6;
        }

        canvas {
            width: 100%;
            height: 100%;
        }
    `}firstUpdated(){this.canvas=this.shadowRoot.querySelector(`canvas`),this.ctx=this.canvas.getContext(`2d`),this.resizeObserver=new ResizeObserver(e=>{for(let t of e)this.w=this.canvas.width=Math.floor(t.contentRect.width),this.h=this.canvas.height=Math.floor(t.contentRect.height)}),this.resizeObserver.observe(this),this.loop()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver&&this.resizeObserver.disconnect()}render(){return E`
            <canvas></canvas>`}};wt=J([N(`halo-visualizer`)],wt);var Y=class extends M{constructor(...e){super(...e),this.progress=0,this.mode=`idle`,this.heading=``,this.detail=``}static{this.styles=o`
        :host {
            display: block;
            position: relative;
            width: var(--ring-size, 240px);
            height: var(--ring-size, 240px);
        }

        svg {
            width: 100%;
            height: 100%;
            direction: ltr; /* the circle geometry is the same in right-to-left languages */
        }

        .track {
            fill: none;
            stroke: rgba(255, 255, 255, 0.1);
            stroke-width: 6;
        }

        .progress {
            fill: none;
            stroke: #00d2ff;
            stroke-width: 6;
            stroke-linecap: round;
            transform: rotate(-90deg);
            transform-origin: 50% 50%;
            transition: stroke-dashoffset 0.25s linear, stroke 0.3s ease;
            filter: drop-shadow(0 0 15px rgba(0, 210, 255, 0.3));
        }

        .match .progress {
            stroke: #10b981;
        }

        .miss .progress {
            stroke: rgba(255, 255, 255, 0.25);
            filter: none;
        }

        /* a guess, not a found reciter: amber and dashed, never the green of a match */
        .maybe .progress {
            stroke: #ffaa00;
            stroke-dasharray: 6 10;
            filter: none;
        }

        .busy .progress {
            transition: none;
            animation: spin 1.1s linear infinite;
        }

        @keyframes spin {
            from {
                transform: rotate(-90deg);
            }
            to {
                transform: rotate(270deg);
            }
        }

        .content {
            position: absolute;
            inset: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 28px;
            box-sizing: border-box;
            text-align: center;
        }

        .heading {
            color: #fff;
            /* follows the ring size, so a long answer still fits inside a small ring */
            font-size: clamp(0.85rem, calc(var(--ring-size, 240px) / 12), 1.25rem);
            font-weight: 700;
            line-height: 1.25;
            overflow-wrap: anywhere;
            max-width: calc(var(--ring-size, 240px) * 0.75);
        }

        .match .heading {
            font-size: clamp(0.95rem, calc(var(--ring-size, 240px) / 10.5), 1.4rem);
        }

        .maybe .heading {
            color: #ffcc66;
        }

        .maybe .detail {
            color: #ffaa00;
        }

        .idle .heading, .busy .heading, .listening .heading {
            color: rgba(255, 255, 255, 0.75);
            font-size: 1rem;
            font-weight: 600;
        }

        .detail {
            margin-top: 8px;
            color: rgba(255, 255, 255, 0.6);
            font-size: 0.85rem;
            font-variant-numeric: tabular-nums;
        }

        .mic {
            width: 44px;
            height: 44px;
            color: rgba(255, 255, 255, 0.5);
            margin-bottom: 10px;
        }

        @media (prefers-reduced-motion: reduce) {
            .busy .progress {
                animation-duration: 3s;
            }
        }
    `}render(){let e=2*Math.PI*100,t=this.mode===`busy`?.25:this.mode===`match`||this.mode===`maybe`||this.mode===`miss`?1:this.mode===`idle`?0:this.progress;return E`
            <div class=${this.mode}>
                <svg viewBox="0 0 240 240" aria-hidden="true">
                    <circle class="track" cx="120" cy="120" r=${100}></circle>
                    <circle class="progress" cx="120" cy="120" r=${100}
                            stroke-dasharray=${e} stroke-dashoffset=${e-t*e}></circle>
                </svg>
                <div class="content" role="status" aria-live="polite">
                    ${this.mode===`idle`?E`
                        <svg class="mic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
                             stroke-linecap="round" aria-hidden="true">
                            <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"></path>
                        </svg>`:``}
                    <div class="heading">${this.heading}</div>
                    ${this.detail?E`<div class="detail">${this.detail}</div>`:``}
                </div>
            </div>
        `}};J([P({type:Number})],Y.prototype,`progress`,void 0),J([P()],Y.prototype,`mode`,void 0),J([P()],Y.prototype,`heading`,void 0),J([P()],Y.prototype,`detail`,void 0),Y=J([N(`listen-ring`)],Y);var X=class extends M{constructor(...e){super(...e),this.names=[],this.heading=``}static{this.styles=o`
        :host {
            display: block;
            margin-top: 24px;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            padding-top: 20px;
        }

        :host([hidden]) {
            display: none;
        }

        h2 {
            font-size: 0.8rem;
            color: var(--text-dim);
            margin: 0 0 12px;
            font-weight: 700;
        }

        ul {
            list-style: none;
            margin: 0;
            padding: 0;
        }

        li {
            background: rgba(255, 255, 255, 0.03);
            border-radius: 12px;
            padding: 12px 16px;
            margin-bottom: 8px;
            border-inline-start: 2px solid var(--secondary);
            text-align: start;
            font-weight: 600;
            font-size: 0.9rem;
            color: #fff;
        }
    `}render(){return E`
            <h2>${this.heading}</h2>
            <ul>${this.names.slice(0,5).map(e=>E`
                <li>${e}</li>`)}
            </ul>
        `}};J([P({type:Array})],X.prototype,`names`,void 0),J([P()],X.prototype,`heading`,void 0),X=J([N(`match-history`)],X);var Tt=class extends M{constructor(...e){super(...e),this.dict=L.t}static{this.styles=o`
        :host {
            position: fixed;
            inset: 0;
            background: rgba(2, 4, 10, 0.95);
            z-index: 999;
            display: flex;
            justify-content: center;
            align-items: center;
            backdrop-filter: blur(10px);
            padding: 24px;
            padding-bottom: max(24px, env(safe-area-inset-bottom));
            box-sizing: border-box;
            overflow-y: auto;
        }

        :host([hidden]) {
            display: none;
        }

        .card {
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01));
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            padding: 32px;
            width: 100%;
            max-width: 340px;
            text-align: center;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        h2 {
            margin: 0 0 12px;
            font-size: 1.4rem;
        }

        h3 {
            margin: 0 0 6px;
            font-size: 1rem;
        }

        p {
            color: var(--text-dim, #9ca3af);
            line-height: 1.5;
            margin: 0 0 24px;
            font-size: 0.95rem;
        }

        button {
            background: #0077ff;
            color: white;
            border: none;
            padding: 16px;
            width: 100%;
            border-radius: 14px;
            font-weight: 600;
            font-size: 1rem;
            font-family: inherit;
            cursor: pointer;
        }

        button:focus-visible {
            outline: 2px solid #fff;
            outline-offset: 3px;
        }
    `}updated(){this.hidden||this.shadowRoot?.querySelector(`button`)?.focus()}render(){return E`
            <div class="card" role="dialog" aria-modal="true" aria-labelledby="title">
                <h2 id="title">${this.dict.welcomeTitle}</h2>
                <p>${this.dict.welcomeDesc}</p>
                <h3>${this.dict.privacyTitle}</h3>
                <p>${this.dict.privacyDesc}</p>
                <button @click=${()=>this.dispatchEvent(new CustomEvent(`onboard-complete`))}>
                    ${this.dict.getStarted}
                </button>
            </div>
        `}};J([P({type:Object})],Tt.prototype,`dict`,void 0),Tt=J([N(`onboarding-modal`)],Tt);var Z=class extends M{constructor(...e){super(...e),this.names=[],this.heading=``,this.closeLabel=``}static{this.styles=o`
        dialog {
            background: #0b0f17;
            color: #f0f6fc;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 20px;
            padding: 0;
            width: min(92vw, 420px);
            max-height: min(80dvh, 640px);
        }

        dialog::backdrop {
            background: rgba(2, 4, 10, 0.8);
        }

        .box {
            display: flex;
            flex-direction: column;
            max-height: inherit;
        }

        header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 16px 20px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        h2 {
            margin: 0;
            font-size: 1.05rem;
        }

        button {
            background: rgba(255, 255, 255, 0.08);
            color: inherit;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 12px;
            min-height: 44px;
            padding: 0 16px;
            font: inherit;
            font-weight: 600;
            cursor: pointer;
        }

        button:focus-visible {
            outline: 2px solid #0077ff;
            outline-offset: 2px;
        }

        ol {
            margin: 0;
            padding: 8px 20px 20px;
            list-style: none;
            overflow-y: auto;
        }

        li {
            padding: 11px 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.06);
            font-size: 0.95rem;
            text-align: start;
        }
    `}connectedCallback(){super.connectedCallback(),H.registerBackButton(()=>this.dialog?.open?(this.dialog.close(),!0):!1)}open(){this.dialog.open||this.dialog.showModal()}render(){return E`
            <dialog aria-labelledby="title" @click=${e=>e.target===this.dialog&&this.dialog.close()}>
                <div class="box">
                    <header>
                        <h2 id="title">${this.heading} (${this.names.length})</h2>
                        <button @click=${()=>this.dialog.close()}>${this.closeLabel}</button>
                    </header>
                    <ol>${this.names.map(e=>E`
                        <li>${e}</li>`)}
                    </ol>
                </div>
            </dialog>
        `}};J([P({type:Array})],Z.prototype,`names`,void 0),J([P()],Z.prototype,`heading`,void 0),J([P()],Z.prototype,`closeLabel`,void 0),J([Pe(`dialog`)],Z.prototype,`dialog`,void 0),Z=J([N(`reciter-list`)],Z);var Et=class extends M{constructor(...e){super(...e),this.state=`idle`,this.text=``}static{this.styles=o`
        :host {
            display: inline-block;
            margin-bottom: 20px;
        }

        .pill {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 8px 16px;
            border-radius: 30px;
            font-size: 0.85rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 10px;
            transition: all 0.3s ease;
        }

        /* State Colors */

        .listening {
            border-color: #0077ff;
            color: #fff;
        }

        .match {
            background: rgba(0, 255, 136, 0.1);
            border-color: #00ff88;
            color: #00ff88;
        }

        .quiet {
            border-color: #ffaa00;
            color: #ffaa00;
        }

        /* Dot Animation */

        .dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: currentColor;
        }

        .listening .dot {
            animation: pulse 1s infinite;
        }

        @keyframes pulse {
            0% {
                opacity: 1;
            }
            50% {
                opacity: 0.4;
            }
            100% {
                opacity: 1;
            }
        }
    `}render(){return E`
            <div class="pill ${this.state}">
                <div class="dot"></div>
                <span>${this.text}</span>
            </div>
        `}};J([P()],Et.prototype,`state`,void 0),J([P()],Et.prototype,`text`,void 0),Et=J([N(`status-pill`)],Et);function Dt(e,t){let n=new DataView(new ArrayBuffer(44+e.length*2)),r=(e,t)=>{for(let r=0;r<t.length;r++)n.setUint8(e+r,t.charCodeAt(r))};r(0,`RIFF`),n.setUint32(4,36+e.length*2,!0),r(8,`WAVEfmt `),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,t,!0),n.setUint32(28,t*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),r(36,`data`),n.setUint32(40,e.length*2,!0);for(let t=0;t<e.length;t++){let r=Math.max(-1,Math.min(1,e[t]));n.setInt16(44+t*2,Math.round(r<0?r*32768:r*32767),!0)}return new Blob([n],{type:`audio/wav`})}var Q=class extends M{constructor(...e){super(...e),this.listen=null,this.answer=``,this.threshold=0,this.lead=0,this.save=()=>{if(!this.listen)return;let e=URL.createObjectURL(Dt(this.listen.audio,U)),t=document.createElement(`a`);t.href=e,t.download=`qari-heard-${new Date().toISOString().replace(/[:.]/g,`-`)}.wav`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),1e4)}}static{this.styles=o`
        :host {
            display: block;
            margin: 12px 0 0;
            padding: 10px 12px;
            border: 1px dashed rgba(255, 170, 0, 0.6);
            border-radius: 10px;
            font: 12px/1.5 ui-monospace, monospace;
            color: rgba(255, 255, 255, 0.85);
            text-align: left;
            direction: ltr;
            user-select: text;
        }

        b {
            color: #ffaa00;
        }

        button {
            margin-top: 8px;
            padding: 8px 12px;
            border-radius: 8px;
            border: 1px solid #ffaa00;
            background: transparent;
            color: #ffaa00;
            font: inherit;
            cursor: pointer;
        }
    `}get report(){let e=this.listen;if(!e)return`debug mode: listen once to see the numbers`;let t=e.result,n=t.ranked[0]?.score??0,r=t.ranked[1]?.score??0;return[`answer: ${this.answer}`,...t.ranked.map((e,t)=>`${t+1}. ${e.reciter.id} ${e.score.toFixed(3)}`),`lead: ${(n-r).toFixed(3)} (name needs score ${this.threshold} and lead ${this.lead})`,`loudness (rms): ${t.rms.toFixed(5)} (quiet under ${G.quietRms})`,`steadiness (loud/soft): ${t.steadiness.toFixed(2)} (steady noise under ${G.steadyRatio})`,`microphone: ${e.micRate} Hz, heard ${(e.audio.length/U).toFixed(1)} s`,`version: 0.4.0, ${navigator.userAgent}`].join(`
`)}render(){return E`
            <b>debug</b>
            <pre id="report" style="margin:4px 0 0;white-space:pre-wrap;word-break:break-word">${this.report}</pre>
            ${this.listen?E`<button id="save-heard" @click=${this.save}>Save what I heard (WAV)</button>`:``}
        `}};J([P({attribute:!1})],Q.prototype,`listen`,void 0),J([P()],Q.prototype,`answer`,void 0),J([P()],Q.prototype,`threshold`,void 0),J([P()],Q.prototype,`lead`,void 0),Q=J([N(`debug-panel`)],Q);var Ot=class extends M{constructor(...e){super(...e),this.dict={},this.show=!1,this.deferredPrompt=null,this.KEY=`qari_install_dismissed`,this.COOLDOWN=6048e5,this.handlePrompt=e=>{e.preventDefault(),this.deferredPrompt=e;let t=localStorage.getItem(this.KEY);t&&Date.now()-parseInt(t)<this.COOLDOWN||(this.show=!0)}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`beforeinstallprompt`,this.handlePrompt)}disconnectedCallback(){window.removeEventListener(`beforeinstallprompt`,this.handlePrompt)}async onInstall(){if(!this.deferredPrompt)return;this.show=!1,await this.deferredPrompt.prompt();let{outcome:e}=await this.deferredPrompt.userChoice;e===`accepted`&&localStorage.setItem(this.KEY,Date.now().toString()),this.deferredPrompt=null}onDismiss(){this.show=!1,localStorage.setItem(this.KEY,Date.now().toString())}render(){return this.show?E`
            <div class="install-floating-card">
                <p>${this.dict.installPrompt}</p>
                <div class="install-actions">
                    <button class="primary-btn small" @click=${this.onInstall}>
                        ${this.dict.install}
                    </button>
                    <button class="text-btn small" @click=${this.onDismiss}>
                        ${this.dict.notNow}
                    </button>
                </div>
            </div>
        `:E``}};J([P({type:Object})],Ot.prototype,`dict`,void 0),J([F()],Ot.prototype,`show`,void 0),Ot=J([N(`pwa-install-banner`)],Ot);var kt=`qari_has_onboarded`,At=`https://github.com/Open-Waqf/qari`,jt=`${At}/blob/develop/PRIVACY.md`,Mt=new URLSearchParams(location.search).get(`debug`)===`1`;function Nt(){let e=navigator.connection;return!!e&&(e.saveData===!0||e.type===`cellular`||/(^|-)(2g|3g)$/.test(e.effectiveType??``))}var $=class extends M{constructor(...e){super(...e),this.t=L.t,this.phase=`idle`,this.progress=0,this.match=null,this.found=[],this.reciters=[],this.errorMsg=``,this.errorHint=``,this.download=null,this.showOnboard=!localStorage.getItem(kt),this.lastListen=null,this.run=0,this.onLangChange=()=>{this.t=L.t},this.onAppState=e=>{e.detail.isActive||this.stop()},this.listen=async()=>{if(this.busy)return;let e=++this.run;this.errorMsg=``,this.errorHint=``,this.match=null,this.progress=0,this.phase=q.ready?`listening`:`loading`;try{let t=await q.listen(t=>{e===this.run&&(this.progress=t,this.phase=t>=1?`thinking`:`listening`)});if(e!==this.run)return;if(this.lastListen=q.last,t.match){let e=t.match;this.match=e,this.found=[e,...this.found.filter(t=>t.id!==e.id)],this.phase=`match`,H.hapticSuccess()}else t.maybe?(this.match=t.maybe,this.phase=`maybe`):this.phase=t.noVoice?`quiet`:t.unsure?`unsure`:`nomatch`}catch(t){if(e!==this.run)return;if(t instanceof yt){this.phase=`idle`;return}let n=this.t,r=t?.name;r===`NotAllowedError`||r===`SecurityError`?[this.errorMsg,this.errorHint]=[n.micDenied,``]:t instanceof bt?[this.errorMsg,this.errorHint]=[n.downloadFailed,n.downloadFailedHint]:t instanceof xt||r===`NotFoundError`||r===`NotReadableError`?[this.errorMsg,this.errorHint]=[n.noAudio,n.noAudioHint]:[this.errorMsg,this.errorHint]=[n.errorGeneric,``],this.download=null,this.phase=`error`}},this.stop=()=>{this.busy&&(this.run++,q.cancel(),this.phase=`idle`)},this.finishOnboarding=()=>{localStorage.setItem(kt,`true`),this.showOnboard=!1},this.nameOf=e=>L.currentLang===`ar`?e.ar:e.en}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(I.LANG_CHANGE,this.onLangChange),window.addEventListener(I.APP_STATE_CHANGE,this.onAppState),q.onDownload=e=>this.download=e,q.keepLast=Mt,q.loadReciters().then(e=>this.reciters=e).catch(()=>void 0),H.isWeb&&Nt()||setTimeout(()=>void q.load().catch(()=>void 0),300)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(I.LANG_CHANGE,this.onLangChange),window.removeEventListener(I.APP_STATE_CHANGE,this.onAppState),this.stop()}get busy(){return this.phase===`loading`||this.phase===`listening`||this.phase===`thinking`}view(){let e=this.t;switch(this.phase){case`loading`:return this.download===null?{ring:`busy`,heading:e.loading,detail:``,pill:`listening`,pillText:e.loading,hint:e.holdNear}:{ring:`busy`,heading:e.loading,detail:`${Math.round(this.download*100)} %`,pill:`listening`,pillText:e.loading,hint:e.firstDownload.replace(`{mb}`,String(q.downloadMb))};case`listening`:{let t=Math.max(1,Math.ceil((1-this.progress)*G.listenSeconds));return{ring:`listening`,heading:e.listening,detail:`${t} ${e.secondsLeft}`,pill:`listening`,pillText:e.listening,hint:e.holdNear}}case`thinking`:return{ring:`busy`,heading:e.thinking,detail:``,pill:`listening`,pillText:e.thinking,hint:``};case`match`:return{ring:`match`,heading:this.match?this.nameOf(this.match):``,detail:``,pill:`match`,pillText:e.matchFound,hint:``};case`maybe`:return{ring:`maybe`,heading:this.match?this.nameOf(this.match):``,detail:e.maybe,pill:`quiet`,pillText:e.maybe,hint:e.unsureHint};case`unsure`:return{ring:`miss`,heading:e.unsure,detail:``,pill:`idle`,pillText:e.unsure,hint:e.unsureHint};case`nomatch`:return{ring:`miss`,heading:e.notInList,detail:``,pill:`idle`,pillText:e.notInList,hint:e.notInListHint};case`quiet`:return{ring:`miss`,heading:e.noVoice,detail:``,pill:`quiet`,pillText:e.noVoice,hint:e.noVoiceHint};case`error`:return{ring:`miss`,heading:this.errorMsg,detail:``,pill:`quiet`,pillText:this.errorMsg,hint:this.errorHint};default:return{ring:`idle`,heading:e.ready,detail:``,pill:`idle`,pillText:e.ready,hint:e.holdNear}}}render(){let e=this.t,t=this.view(),n=this.phase!==`idle`;return E`
            <onboarding-modal .dict=${e} ?hidden=${!this.showOnboard}
                              @onboard-complete=${this.finishOnboarding}></onboarding-modal>

            <div class="app-layout">
                <header class="app-header">
                    <div class="top-nav">
                        <select id="lang-select" class="lang-select" aria-label=${e.language}
                                @change=${e=>L.set(e.target.value)}>
                            ${Fe.map(e=>E`
                                <option value=${e} ?selected=${e===L.currentLang}>${Ie[e]}</option>`)}
                        </select>
                    </div>

                    <div class="header-content">
                        <h1 class="logo-title">
                            <span>${e.appTitle}</span><span class="accent">${e.appAccent}</span>
                        </h1>
                        <p class="subtitle">${e.subtitle}</p>
                    </div>
                </header>

                <main class="stage">
                    <div class="orb-container">
                        <div class="halo-layer">
                            <halo-visualizer></halo-visualizer>
                        </div>
                        <div class="ring-layer">
                            <listen-ring id="listen-ring" .mode=${t.ring} .progress=${this.progress}
                                         .heading=${t.heading} .detail=${t.detail}></listen-ring>
                        </div>
                    </div>

                    <div class="pill-container">
                        <status-pill id="status-pill" .state=${t.pill} .text=${t.pillText}></status-pill>
                    </div>
                    <p id="hint" class="hint">${t.hint}</p>
                </main>

                <footer class="app-footer">
                    ${this.busy?E`
                        <button id="stop-btn" class="secondary-btn tall" @click=${this.stop}>${e.stopBtn}</button>
                    `:E`
                        <button id="listen-btn" class="primary-btn" @click=${this.listen}>
                            ${n?e.againBtn:e.listenBtn}
                        </button>
                    `}

                    <button id="reciters-btn" class="text-btn wide" ?hidden=${!this.reciters.length}
                            @click=${()=>this.reciterList.open()}>
                        ${e.knownReciters} (${this.reciters.length})
                    </button>

                    <match-history id="match-history" ?hidden=${!this.found.length}
                                   .heading=${e.historyTitle} .names=${this.found.map(this.nameOf)}></match-history>

                    <p class="version-line">
                        v${`0.4.0`} ·
                        <a id="privacy-link" href=${jt} target="_blank" rel="noopener">${e.privacy}</a> ·
                        <a id="source-link" href=${At} target="_blank" rel="noopener">${e.source}</a>
                    </p>
                    ${Mt?E`
                        <debug-panel id="debug-panel" .listen=${this.lastListen} .answer=${`${this.phase}: ${t.pillText}`}
                                     .threshold=${q.threshold} .lead=${q.lead}></debug-panel>`:``}
                    <pwa-install-banner .dict=${e}></pwa-install-banner>
                </footer>
            </div>

            <reciter-list .heading=${e.knownReciters} .closeLabel=${e.close}
                          .names=${this.reciters.map(this.nameOf).sort((e,t)=>e.localeCompare(t,L.currentLang))}></reciter-list>

            <div id="pwa-toast" class="pwa-toast" role="status">
                <span class="message">${e.newUpdate}</span>
                <div class="actions">
                    <button id="pwa-refresh" class="primary-btn">${e.refresh}</button>
                    <button id="pwa-close" class="secondary-btn">${e.dismiss}</button>
                </div>
            </div>
        `}};J([F()],$.prototype,`t`,void 0),J([F()],$.prototype,`phase`,void 0),J([F()],$.prototype,`progress`,void 0),J([F()],$.prototype,`match`,void 0),J([F()],$.prototype,`found`,void 0),J([F()],$.prototype,`reciters`,void 0),J([F()],$.prototype,`errorMsg`,void 0),J([F()],$.prototype,`errorHint`,void 0),J([F()],$.prototype,`download`,void 0),J([F()],$.prototype,`showOnboard`,void 0),J([F()],$.prototype,`lastListen`,void 0),J([Pe(`reciter-list`)],$.prototype,`reciterList`,void 0),$=J([N(`qari-app`)],$);var Pt=`false`,Ft=`false`,It=Pt===`true`,Lt=Ft===`true`;function Rt(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,It||u?.()};async function ee(){if(`serviceWorker`in navigator){if(c=await ut(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[]).then(({Workbox:e})=>new e(`/sw.js`,{scope:`/`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!Lt){if(It)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`/sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=ee(),d}async function zt(){if(!(`serviceWorker`in navigator))return;let e=await navigator.serviceWorker.getRegistrations();e.length&&(await Promise.all(e.map(e=>e.unregister())),`caches`in window&&await Promise.all((await caches.keys()).map(e=>caches.delete(e))),sessionStorage.getItem(`sw_purged_once`)||(sessionStorage.setItem(`sw_purged_once`,`1`),location.reload()))}if(H.isWeb){let e=Rt({onNeedRefresh(){document.getElementById(`pwa-toast`)?.classList.add(`show`)}});document.addEventListener(`click`,t=>{let n=t.target;n.closest(`#pwa-refresh`)&&e(!0),n.closest(`#pwa-close`)&&document.getElementById(`pwa-toast`)?.classList.remove(`show`)})}else zt();for(let e of[`qari_noise_floor`,`qari_debug_mode`])localStorage.removeItem(e);var Bt=document.querySelector(`#app`);Bt&&!Bt.querySelector(`qari-app`)&&Bt.appendChild(document.createElement(`qari-app`));export{rt as n,V as r,nt as t};