(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:ee,getOwnPropertySymbols:te,getPrototypeOf:ne}=Object,f=globalThis,p=f.trustedTypes,re=p?p.emptyScript:``,ie=f.reactiveElementPolyfillSupport,m=(e,t)=>e,ae={toAttribute(e,t){switch(t){case Boolean:e=e?re:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},oe=(e,t)=>!l(e,t),se={attribute:!0,type:String,converter:ae,reflect:!1,useDefault:!1,hasChanged:oe};Symbol.metadata??=Symbol(`metadata`),f.litPropertyMetadata??=new WeakMap;var h=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=se){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??se}static _$Ei(){if(this.hasOwnProperty(m(`elementProperties`)))return;let e=ne(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(m(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m(`properties`))){let e=this.properties,t=[...ee(e),...te(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?ae:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?ae:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??oe)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};h.elementStyles=[],h.shadowRootOptions={mode:`open`},h[m(`elementProperties`)]=new Map,h[m(`finalized`)]=new Map,ie?.({ReactiveElement:h}),(f.reactiveElementVersions??=[]).push(`2.1.2`);var ce=globalThis,le=e=>e,g=ce.trustedTypes,ue=g?g.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,de=`$lit$`,_=`lit$${Math.random().toFixed(9).slice(2)}$`,et=`?`+_,tt=`<${et}>`,v=document,y=()=>v.createComment(``),b=e=>e===null||typeof e!=`object`&&typeof e!=`function`,nt=Array.isArray,rt=e=>nt(e)||typeof e?.[Symbol.iterator]==`function`,it=`[ 	
\f\r]`,x=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,at=/-->/g,ot=/>/g,S=RegExp(`>|${it}(?:([^\\s"'>=/]+)(${it}*=${it}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),st=/'/g,ct=/"/g,lt=/^(?:script|style|textarea|title)$/i,C=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),w=Symbol.for(`lit-noChange`),T=Symbol.for(`lit-nothing`),ut=new WeakMap,E=v.createTreeWalker(v,129);function dt(e,t){if(!nt(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ue===void 0?t:ue.createHTML(t)}var en=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=x;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===x?c[1]===`!--`?o=at:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=S):(lt.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=S):o=ot:o===S?c[0]===`>`?(o=i??x,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?S:c[3]===`"`?ct:st):o===ct||o===st?o=S:o===at||o===ot?o=x:(o=S,i=void 0);let d=o===S&&e[t+1].startsWith(`/>`)?` `:``;a+=o===x?n+tt:l>=0?(r.push(s),n.slice(0,l)+de+n.slice(l)+_+d):n+_+(l===-2?t:d)}return[dt(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},tn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=en(t,n);if(this.el=e.createElement(l,r),E.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=E.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(de)){let t=u[o++],n=i.getAttribute(e).split(_),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?an:r[1]===`?`?on:r[1]===`@`?sn:O}),i.removeAttribute(e)}else e.startsWith(_)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(lt.test(i.tagName)){let e=i.textContent.split(_),t=e.length-1;if(t>0){i.textContent=g?g.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],y()),E.nextNode(),c.push({type:2,index:++a});i.append(e[t],y())}}}else if(i.nodeType===8){if(i.data===et)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(_,e+1))!==-1;)c.push({type:7,index:a}),e+=_.length-1}}a++}}static createElement(e,t){let n=v.createElement(`template`);return n.innerHTML=e,n}};function D(e,t,n=e,r){if(t===w)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=b(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=D(e,i._$AS(e,t.values),i,r)),t}var nn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??v).importNode(t,!0);E.currentNode=r;let i=E.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new rn(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new cn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=E.nextNode(),a++)}return E.currentNode=v,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},rn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=T,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=D(this,e,t),b(e)?e===T||e==null||e===``?(this._$AH!==T&&this._$AR(),this._$AH=T):e!==this._$AH&&e!==w&&this._(e):e._$litType$===void 0?e.nodeType===void 0?rt(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==T&&b(this._$AH)?this._$AA.nextSibling.data=e:this.T(v.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=tn.createElement(dt(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new nn(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ut.get(e.strings);return t===void 0&&ut.set(e.strings,t=new tn(e)),t}k(t){nt(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(y()),this.O(y()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=le(e).nextSibling;le(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},O=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=T,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=T}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=D(this,e,t,0),(a=!b(e)||e!==this._$AH&&e!==w)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=D(this,r[n+o],t,o))===w&&(s=this._$AH[o]),a||=!b(s)||s!==this._$AH[o],s===T?e=T:e!==T&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===T?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},an=class extends O{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===T?void 0:e}},on=class extends O{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==T)}},sn=class extends O{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=D(this,e,t,0)??T)===w)return;let n=this._$AH,r=e===T&&n!==T||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==T&&(n===T||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},cn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){D(this,e)}};(0,ce.litHtmlPolyfillSupport)?.(tn,rn),(ce.litHtmlVersions??=[]).push(`3.3.3`);var ln=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new rn(t.insertBefore(y(),e),e,void 0,n??{})}return i._$AI(e),i},un=globalThis,k=class extends h{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ln(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};k._$litElement$=!0,k.finalized=!0,un.litElementHydrateSupport?.({LitElement:k}),(0,un.litElementPolyfillSupport)?.({LitElement:k}),(un.litElementVersions??=[]).push(`4.2.2`);var A=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},dn={attribute:!0,type:String,converter:ae,reflect:!1,hasChanged:oe},er=(e=dn,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function j(e){return(t,n)=>typeof n==`object`?er(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function M(e){return j({...e,state:!0,attribute:!1})}var tr=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function nr(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return tr(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return tr(n,r,{get(){return a(this)}})}}var N={APP_STATE_CHANGE:`app-state-change`,LANG_CHANGE:`lang-change`},rr=[`en`,`ar`,`fr`,`es`,`it`,`id`,`ur`,`tr`,`bn`,`fa`,`ms`],ir={en:`English`,ar:`العربية`,fr:`Français`,es:`Español`,it:`Italiano`,id:`Bahasa Indonesia`,ur:`اردو`,tr:`Türkçe`,bn:`বাংলা`,fa:`فارسی`,ms:`Bahasa Melayu`},P=e=>e===`en`?`/`:`/${e}/`,F=e=>e===`ar`||e===`ur`||e===`fa`,ar=e=>F(e)?`rtl`:`ltr`,or={origin:`https://qari.open-waqf.org`},sr={en:{title:`Qari Finder: who is reciting the Quran?`,description:`Find a Quran reciter by voice. Hold your phone near a recitation and the app identifies who is reciting. Free, private, offline: the sound never leaves your device.`,shortTitle:`Qari Finder: who is reciting?`,appName:`Qari Finder`,shortName:`Qari Finder`},ar:{title:`قارئ فايندر: من يتلو القرآن؟`,description:`معرفة اسم القارئ من صوته: قرّب هاتفك من تلاوة للقرآن واعرف من القارئ. مجاني، خاص، ويعمل بدون إنترنت: الصوت لا يغادر جهازك.`,shortTitle:`قارئ فايندر: من القارئ؟`,appName:`قارئ فايندر`,shortName:`قارئ`},fr:{title:`Qari Finder : qui récite le Coran ?`,description:`Approchez votre téléphone d'une récitation du Coran et découvrez qui récite. Gratuit, privé, fonctionne hors ligne : le son ne quitte jamais votre appareil.`,shortTitle:`Qari Finder : qui récite ?`,appName:`Qari Finder`,shortName:`Qari Finder`},es:{title:`Qari Finder: ¿quién recita el Corán?`,description:`Acerca tu teléfono a una recitación del Corán y descubre quién recita. Gratis, privado, funciona sin conexión: el sonido nunca sale de tu dispositivo.`,shortTitle:`Qari Finder: ¿quién recita?`,appName:`Qari Finder`,shortName:`Qari Finder`},it:{title:`Qari Finder: chi sta recitando il Corano?`,description:`Avvicina il telefono a una recitazione del Corano e scopri chi sta recitando. Gratuito, privato, funziona offline: il suono non lascia mai il tuo dispositivo.`,shortTitle:`Qari Finder: chi recita?`,appName:`Qari Finder`,shortName:`Qari Finder`},id:{title:`Qari Finder: siapa yang membaca Al-Qur'an?`,description:`Dekatkan ponsel Anda ke bacaan Al-Qur'an dan ketahui siapa qarinya. Gratis, privat, bekerja tanpa internet: suara tidak pernah keluar dari perangkat Anda.`,shortTitle:`Qari Finder: siapa yang membaca?`,appName:`Qari Finder`,shortName:`Qari Finder`},ur:{title:`قاری فائنڈر: قرآن کی تلاوت کون کر رہا ہے؟`,description:`اپنا فون قرآن کی تلاوت کے قریب رکھیں اور جانیں کہ قاری کون ہے۔ مفت، نجی، اور انٹرنیٹ کے بغیر چلتی ہے: آواز آپ کے آلے سے باہر نہیں جاتی۔`,shortTitle:`قاری فائنڈر: کون تلاوت کر رہا ہے؟`,appName:`قاری فائنڈر`,shortName:`قاری`},tr:{title:`Qari Finder: Kur'an'ı kim okuyor?`,description:`Telefonunuzu bir Kur'an tilavetine yaklaştırın ve kimin okuduğunu öğrenin. Ücretsiz, gizli, internetsiz çalışır: ses cihazınızdan asla çıkmaz.`,shortTitle:`Qari Finder: kim okuyor?`,appName:`Qari Finder`,shortName:`Qari Finder`},bn:{title:`Qari Finder: কে কুরআন তিলাওয়াত করছেন?`,description:`কুরআন তিলাওয়াতের কাছে ফোন ধরুন এবং জেনে নিন কে তিলাওয়াত করছেন। বিনামূল্যে, ব্যক্তিগত, ইন্টারনেট ছাড়া চলে: শব্দ কখনো আপনার ডিভাইসের বাইরে যায় না।`,shortTitle:`Qari Finder: কে তিলাওয়াত করছেন?`,appName:`Qari Finder`,shortName:`Qari Finder`},fa:{title:`قاری فایندر: چه کسی قرآن تلاوت می‌کند؟`,description:`گوشی را نزدیک تلاوت قرآن بگیرید و بفهمید قاری کیست. رایگان، خصوصی، بدون اینترنت: صدا هرگز از دستگاه شما بیرون نمی‌رود.`,shortTitle:`قاری فایندر: قاری کیست؟`,appName:`قاری فایندر`,shortName:`قاری`},ms:{title:`Qari Finder: siapa yang membaca Al-Quran?`,description:`Dekatkan telefon anda kepada bacaan Al-Quran dan ketahui siapa qarinya. Percuma, peribadi, berfungsi tanpa internet: bunyi tidak pernah keluar dari peranti anda.`,shortTitle:`Qari Finder: siapa yang membaca?`,appName:`Qari Finder`,shortName:`Qari Finder`}},cr=e=>({lang:e,dir:ar(e),path:P(e),...sr[e]}),lr={en:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`Who is reciting?`,language:`Language`,listenBtn:`Listen`,stopBtn:`Stop`,againBtn:`Listen again`,loading:`Getting ready…`,firstDownload:`First use: downloading the voice model ({mb} MB). After this the app works offline.`,ready:`Ready`,holdNear:`Hold your phone near the recitation`,listening:`Listening…`,thinking:`Checking…`,matchFound:`Reciter found`,notInList:`I do not recognise this voice`,notInListHint:`I only give a name when I am sure. The reciter may not be in my list, or the sound is not clear enough. Slow, melodic recitation (Mujawwad) is harder for me.`,noVoice:`I do not hear a recitation`,noVoiceHint:`Move closer to the sound and try again.`,tooLoud:`The sound is too loud`,tooLoudHint:`Move away from the sound or lower the microphone level, then try again.`,unsure:`Not sure`,maybe:`Maybe, not sure`,micCleaned:`Your browser cleans the microphone sound, so answers may be weaker. Another browser may do better.`,unsureHint:`Move closer to the sound and try again. If it still fails, this reciter may not be in my list.`,secondsLeft:`seconds left`,historyTitle:`Heard this session`,knownReciters:`Reciters I know`,close:`Close`,maybeTag:`Maybe`,searchReciter:`Search (Arabic or Latin letters)`,noReciterFound:`No reciter with this name`,welcomeTitle:`Welcome to Qari Finder`,welcomeDesc:`Hold your phone near a Quran recitation. In about 10 seconds the app tells you who is reciting, if the reciter is in its list.`,privacyTitle:`Private by design`,privacyDesc:`The sound is analysed on your device and never leaves it. Nothing is recorded or stored.`,getStarted:`Start`,micDenied:`Microphone access was refused`,micDeniedHint:`Allow the microphone for Qari Finder in the settings of your phone or browser, then try again.`,errorGeneric:`Something went wrong. Try again.`,downloadFailed:`Download failed`,downloadFailedHint:`The voice model is downloaded once. Connect to the internet and try again. After that the app works offline.`,noAudio:`No sound from the microphone`,noAudioHint:`Close other apps that use the microphone and try again.`,install:`Install app`,installPrompt:`Install Qari Finder to use it offline.`,notNow:`Not now`,newUpdate:`A new version is available.`,refresh:`Update`,dismiss:`Later`,privacy:`Privacy`,source:`Source code`,getOnPlay:`Get it on Google Play`,hearMore:`Hear more`,share:`Share`,copied:`Copied`,shareFound:`I just heard {name}, found with Qari Finder`,shareMaybe:`Maybe {name}? Asked Qari Finder`},ar:{appTitle:`قارئ`,appAccent:`فايندر`,subtitle:`من القارئ؟`,language:`اللغة`,listenBtn:`استمع`,stopBtn:`إيقاف`,againBtn:`استمع مرة أخرى`,loading:`جارٍ التحضير…`,firstDownload:`أول استخدام: جارٍ تنزيل نموذج الصوت ({mb} ميغابايت). بعد ذلك يعمل التطبيق بدون إنترنت.`,ready:`جاهز`,holdNear:`قرّب هاتفك من صوت التلاوة`,listening:`جارٍ الاستماع…`,thinking:`جارٍ التحقق…`,matchFound:`تم التعرف على القارئ`,notInList:`لم أتعرّف على هذا الصوت`,notInListHint:`لا أذكر اسماً إلا إذا كنت متأكداً. قد لا يكون القارئ في قائمتي، أو أن الصوت غير واضح بما يكفي. التلاوة المجوّدة البطيئة أصعب عليّ.`,noVoice:`لا أسمع تلاوة`,noVoiceHint:`اقترب من مصدر الصوت وحاول مرة أخرى.`,tooLoud:`الصوت مرتفع جدًا`,tooLoudHint:`ابتعد قليلًا عن مصدر الصوت أو اخفض مستوى الميكروفون، ثم حاول مرة أخرى.`,unsure:`لست متأكداً`,maybe:`ربما، لست متأكداً`,micCleaned:`متصفحك ينقّي صوت الميكروفون، لذا قد تكون الإجابات أضعف. قد يعمل متصفح آخر بشكل أفضل.`,unsureHint:`اقترب من مصدر الصوت وحاول مرة أخرى. إن لم ينجح ذلك، فقد لا يكون هذا القارئ في قائمتي.`,secondsLeft:`ثوانٍ متبقية`,historyTitle:`القرّاء في هذه الجلسة`,knownReciters:`القرّاء الذين أعرفهم`,close:`إغلاق`,maybeTag:`ربما`,searchReciter:`بحث (بالعربية أو باللاتينية)`,noReciterFound:`لا يوجد قارئ بهذا الاسم`,welcomeTitle:`مرحباً بك في قارئ فايندر`,welcomeDesc:`قرّب هاتفك من تلاوة للقرآن. خلال نحو 10 ثوانٍ يخبرك التطبيق من القارئ، إذا كان في قائمته.`,privacyTitle:`الخصوصية أولاً`,privacyDesc:`يُحلَّل الصوت على جهازك ولا يغادره أبداً. لا يُسجَّل شيء ولا يُحفظ.`,getStarted:`ابدأ`,micDenied:`تم رفض الوصول إلى الميكروفون`,micDeniedHint:`اسمح لقارئ فايندر باستخدام الميكروفون من إعدادات الهاتف أو المتصفح، ثم حاول مرة أخرى.`,errorGeneric:`حدث خطأ. حاول مرة أخرى.`,downloadFailed:`تعذّر التنزيل`,downloadFailedHint:`يُنزَّل نموذج الصوت مرة واحدة. اتصل بالإنترنت وحاول مرة أخرى. بعد ذلك يعمل التطبيق بدون إنترنت.`,noAudio:`لا يصل صوت من الميكروفون`,noAudioHint:`أغلق التطبيقات الأخرى التي تستخدم الميكروفون وحاول مرة أخرى.`,install:`تثبيت التطبيق`,installPrompt:`ثبّت قارئ فايندر لاستخدامه بدون إنترنت.`,notNow:`ليس الآن`,newUpdate:`يوجد إصدار جديد.`,refresh:`تحديث`,dismiss:`لاحقاً`,privacy:`الخصوصية`,source:`الشيفرة المصدرية`,getOnPlay:`احصل عليه من Google Play`,hearMore:`استمع إلى المزيد`,share:`مشاركة`,copied:`تم النسخ`,shareFound:`سمعت الآن {name}، عرفته عبر تطبيق قارئ فايندر`,shareMaybe:`ربما {name}؟ سألت تطبيق قارئ فايندر`},fr:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`Qui récite ?`,language:`Langue`,listenBtn:`Écouter`,stopBtn:`Arrêter`,againBtn:`Écouter à nouveau`,loading:`Préparation…`,firstDownload:`Première utilisation : téléchargement du modèle vocal ({mb} Mo). Ensuite l'application fonctionne hors ligne.`,ready:`Prêt`,holdNear:`Approchez votre téléphone de la récitation`,listening:`Écoute en cours…`,thinking:`Vérification…`,matchFound:`Récitateur trouvé`,notInList:`Je ne reconnais pas cette voix`,notInListHint:`Je ne donne un nom que si je suis sûr. Le récitateur n'est peut-être pas dans ma liste, ou le son n'est pas assez clair. La récitation lente et mélodique (Mujawwad) est plus difficile pour moi.`,noVoice:`Je n'entends pas de récitation`,noVoiceHint:`Rapprochez-vous du son et réessayez.`,tooLoud:`Le son est trop fort`,tooLoudHint:`Éloignez-vous du son ou baissez le niveau du micro, puis réessayez.`,unsure:`Pas sûr`,maybe:`Peut-être, pas sûr`,micCleaned:`Votre navigateur nettoie le son du micro, les réponses peuvent être moins bonnes. Un autre navigateur peut faire mieux.`,unsureHint:`Rapprochez-vous du son et réessayez. Si cela échoue encore, ce récitateur n'est peut-être pas dans ma liste.`,secondsLeft:`secondes restantes`,historyTitle:`Entendus pendant cette session`,knownReciters:`Récitateurs que je connais`,close:`Fermer`,maybeTag:`Peut-être`,searchReciter:`Chercher (arabe ou latin)`,noReciterFound:`Aucun récitateur avec ce nom`,welcomeTitle:`Bienvenue dans Qari Finder`,welcomeDesc:`Approchez votre téléphone d'une récitation du Coran. En 10 secondes environ, l'application vous dit qui récite, si le récitateur est dans sa liste.`,privacyTitle:`Privé par conception`,privacyDesc:`Le son est analysé sur votre appareil et ne le quitte jamais. Rien n'est enregistré ni conservé.`,getStarted:`Commencer`,micDenied:`L'accès au microphone a été refusé`,micDeniedHint:`Autorisez le microphone pour Qari Finder dans les réglages du téléphone ou du navigateur, puis réessayez.`,errorGeneric:`Une erreur est survenue. Réessayez.`,downloadFailed:`Échec du téléchargement`,downloadFailedHint:`Le modèle vocal se télécharge une seule fois. Connectez-vous à Internet et réessayez. Ensuite, l'application fonctionne hors ligne.`,noAudio:`Aucun son du microphone`,noAudioHint:`Fermez les autres applications qui utilisent le microphone et réessayez.`,install:`Installer l'application`,installPrompt:`Installez Qari Finder pour l'utiliser hors ligne.`,notNow:`Pas maintenant`,newUpdate:`Une nouvelle version est disponible.`,refresh:`Mettre à jour`,dismiss:`Plus tard`,privacy:`Confidentialité`,source:`Code source`,getOnPlay:`Disponible sur Google Play`,hearMore:`Écouter plus`,share:`Partager`,copied:`Copié`,shareFound:`Je viens d'écouter {name}, trouvé avec Qari Finder`,shareMaybe:`Peut-être {name} ? Demandé à Qari Finder`},es:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`¿Quién recita?`,language:`Idioma`,listenBtn:`Escuchar`,stopBtn:`Detener`,againBtn:`Escuchar de nuevo`,loading:`Preparando…`,firstDownload:`Primer uso: descargando el modelo de voz ({mb} MB). Después la aplicación funciona sin conexión.`,ready:`Listo`,holdNear:`Acerca tu teléfono a la recitación`,listening:`Escuchando…`,thinking:`Comprobando…`,matchFound:`Recitador encontrado`,notInList:`No reconozco esta voz`,notInListHint:`Solo doy un nombre cuando estoy seguro. Puede que el recitador no esté en mi lista, o que el sonido no sea lo bastante claro. La recitación lenta y melódica (Mujawwad) me resulta más difícil.`,noVoice:`No oigo ninguna recitación`,noVoiceHint:`Acércate al sonido e inténtalo de nuevo.`,tooLoud:`El sonido está demasiado alto`,tooLoudHint:`Aléjate del sonido o baja el nivel del micrófono e inténtalo de nuevo.`,unsure:`No estoy seguro`,maybe:`Quizás, no estoy seguro`,micCleaned:`Tu navegador limpia el sonido del micrófono, así que las respuestas pueden ser peores. Otro navegador puede ir mejor.`,unsureHint:`Acércate al sonido e inténtalo de nuevo. Si sigue sin funcionar, puede que este recitador no esté en mi lista.`,secondsLeft:`segundos restantes`,historyTitle:`Escuchados en esta sesión`,knownReciters:`Recitadores que conozco`,close:`Cerrar`,maybeTag:`Quizás`,searchReciter:`Buscar (árabe o latino)`,noReciterFound:`Ningún recitador con este nombre`,welcomeTitle:`Bienvenido a Qari Finder`,welcomeDesc:`Acerca tu teléfono a una recitación del Corán. En unos 10 segundos la aplicación te dice quién recita, si el recitador está en su lista.`,privacyTitle:`Privado por diseño`,privacyDesc:`El sonido se analiza en tu dispositivo y nunca sale de él. No se graba ni se guarda nada.`,getStarted:`Empezar`,micDenied:`Se rechazó el acceso al micrófono`,micDeniedHint:`Permite el micrófono para Qari Finder en los ajustes del teléfono o del navegador y vuelve a intentarlo.`,errorGeneric:`Algo salió mal. Inténtalo de nuevo.`,downloadFailed:`Error de descarga`,downloadFailedHint:`El modelo de voz se descarga una sola vez. Conéctate a internet e inténtalo de nuevo. Después, la app funciona sin conexión.`,noAudio:`El micrófono no envía sonido`,noAudioHint:`Cierra las otras apps que usan el micrófono e inténtalo de nuevo.`,install:`Instalar la aplicación`,installPrompt:`Instala Qari Finder para usarlo sin conexión.`,notNow:`Ahora no`,newUpdate:`Hay una nueva versión disponible.`,refresh:`Actualizar`,dismiss:`Más tarde`,privacy:`Privacidad`,source:`Código fuente`,getOnPlay:`Disponible en Google Play`,hearMore:`Escuchar más`,share:`Compartir`,copied:`Copiado`,shareFound:`Acabo de escuchar a {name}, encontrado con Qari Finder`,shareMaybe:`¿Quizás {name}? Preguntado a Qari Finder`},it:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`Chi sta recitando?`,language:`Lingua`,listenBtn:`Ascolta`,stopBtn:`Ferma`,againBtn:`Ascolta di nuovo`,loading:`Preparazione…`,firstDownload:`Primo utilizzo: download del modello vocale ({mb} MB). Poi l'app funziona offline.`,ready:`Pronto`,holdNear:`Avvicina il telefono alla recitazione`,listening:`In ascolto…`,thinking:`Verifica…`,matchFound:`Recitatore trovato`,notInList:`Non riconosco questa voce`,notInListHint:`Do un nome solo quando sono sicuro. Forse il recitatore non è nella mia lista, o il suono non è abbastanza chiaro. La recitazione lenta e melodica (Mujawwad) è più difficile per me.`,noVoice:`Non sento nessuna recitazione`,noVoiceHint:`Avvicinati al suono e riprova.`,tooLoud:`Il suono è troppo forte`,tooLoudHint:`Allontanati dal suono o abbassa il livello del microfono, poi riprova.`,unsure:`Non sono sicuro`,maybe:`Forse, non sono sicuro`,micCleaned:`Il tuo browser pulisce il suono del microfono, quindi le risposte possono essere meno buone. Un altro browser può fare meglio.`,unsureHint:`Avvicinati al suono e riprova. Se ancora non funziona, forse questo recitatore non è nella mia lista.`,secondsLeft:`secondi rimanenti`,historyTitle:`Ascoltati in questa sessione`,knownReciters:`Recitatori che conosco`,close:`Chiudi`,maybeTag:`Forse`,searchReciter:`Cerca (arabo o latino)`,noReciterFound:`Nessun recitatore con questo nome`,welcomeTitle:`Benvenuto in Qari Finder`,welcomeDesc:`Avvicina il telefono a una recitazione del Corano. In circa 10 secondi l'app ti dice chi sta recitando, se il recitatore è nella sua lista.`,privacyTitle:`Privato per progettazione`,privacyDesc:`Il suono viene analizzato sul tuo dispositivo e non lo lascia mai. Nulla viene registrato o conservato.`,getStarted:`Inizia`,micDenied:`Accesso al microfono negato`,micDeniedHint:`Consenti il microfono per Qari Finder nelle impostazioni del telefono o del browser, poi riprova.`,errorGeneric:`Qualcosa è andato storto. Riprova.`,downloadFailed:`Download non riuscito`,downloadFailedHint:`Il modello vocale si scarica una sola volta. Connettiti a internet e riprova. Dopo, l'app funziona offline.`,noAudio:`Nessun suono dal microfono`,noAudioHint:`Chiudi le altre app che usano il microfono e riprova.`,install:`Installa l'app`,installPrompt:`Installa Qari Finder per usarlo offline.`,notNow:`Non ora`,newUpdate:`È disponibile una nuova versione.`,refresh:`Aggiorna`,dismiss:`Più tardi`,privacy:`Privacy`,source:`Codice sorgente`,getOnPlay:`Disponibile su Google Play`,hearMore:`Ascolta altro`,share:`Condividi`,copied:`Copiato`,shareFound:`Ho appena ascoltato {name}, trovato con Qari Finder`,shareMaybe:`Forse {name}? Chiesto a Qari Finder`},id:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`Siapa yang membaca?`,language:`Bahasa`,listenBtn:`Dengarkan`,stopBtn:`Berhenti`,againBtn:`Dengarkan lagi`,loading:`Menyiapkan…`,firstDownload:`Penggunaan pertama: mengunduh model suara ({mb} MB). Setelah itu aplikasi bekerja tanpa internet.`,ready:`Siap`,holdNear:`Dekatkan ponsel Anda ke bacaan`,listening:`Mendengarkan…`,thinking:`Memeriksa…`,matchFound:`Qari ditemukan`,notInList:`Saya tidak mengenali suara ini`,notInListHint:`Saya hanya menyebut nama jika saya yakin. Qari ini mungkin tidak ada di daftar saya, atau suaranya kurang jelas. Bacaan lambat dan berirama (mujawwad) lebih sulit bagi saya.`,noVoice:`Saya tidak mendengar bacaan`,noVoiceHint:`Dekatkan ke sumber suara dan coba lagi.`,tooLoud:`Suaranya terlalu keras`,tooLoudHint:`Jauhkan dari sumber suara atau turunkan level mikrofon, lalu coba lagi.`,unsure:`Tidak yakin`,maybe:`Mungkin, tidak yakin`,micCleaned:`Browser Anda membersihkan suara mikrofon, jadi jawaban bisa lebih lemah. Browser lain mungkin lebih baik.`,unsureHint:`Dekatkan ke sumber suara dan coba lagi. Jika masih gagal, qari ini mungkin tidak ada di daftar saya.`,secondsLeft:`detik lagi`,historyTitle:`Didengar di sesi ini`,knownReciters:`Qari yang saya kenal`,close:`Tutup`,maybeTag:`Mungkin`,searchReciter:`Cari (huruf Arab atau Latin)`,noReciterFound:`Tidak ada qari dengan nama ini`,welcomeTitle:`Selamat datang di Qari Finder`,welcomeDesc:`Dekatkan ponsel Anda ke bacaan Al-Qur'an. Dalam sekitar 10 detik aplikasi memberi tahu siapa yang membaca, jika qari itu ada di daftarnya.`,privacyTitle:`Privasi sejak awal`,privacyDesc:`Suara dianalisis di perangkat Anda dan tidak pernah keluar darinya. Tidak ada yang direkam atau disimpan.`,getStarted:`Mulai`,micDenied:`Akses mikrofon ditolak`,micDeniedHint:`Izinkan mikrofon untuk Qari Finder di pengaturan ponsel atau browser, lalu coba lagi.`,errorGeneric:`Terjadi kesalahan. Coba lagi.`,downloadFailed:`Unduhan gagal`,downloadFailedHint:`Model suara diunduh sekali saja. Sambungkan ke internet dan coba lagi. Setelah itu aplikasi bekerja tanpa internet.`,noAudio:`Tidak ada suara dari mikrofon`,noAudioHint:`Tutup aplikasi lain yang memakai mikrofon dan coba lagi.`,install:`Pasang aplikasi`,installPrompt:`Pasang Qari Finder untuk memakainya tanpa internet.`,notNow:`Nanti saja`,newUpdate:`Versi baru tersedia.`,refresh:`Perbarui`,dismiss:`Nanti`,privacy:`Privasi`,source:`Kode sumber`,getOnPlay:`Temukan di Google Play`,hearMore:`Dengarkan lainnya`,share:`Bagikan`,copied:`Disalin`,shareFound:`Saya baru saja mendengar {name}, ditemukan dengan Qari Finder`,shareMaybe:`Mungkin {name}? Kata Qari Finder`},ur:{appTitle:`قاری`,appAccent:`فائنڈر`,subtitle:`کون تلاوت کر رہا ہے؟`,language:`زبان`,listenBtn:`سنیں`,stopBtn:`روکیں`,againBtn:`دوبارہ سنیں`,loading:`تیاری ہو رہی ہے…`,firstDownload:`پہلا استعمال: آواز کا ماڈل ڈاؤن لوڈ ہو رہا ہے ({mb} MB)۔ اس کے بعد ایپ انٹرنیٹ کے بغیر چلتی ہے۔`,ready:`تیار`,holdNear:`اپنا فون تلاوت کے قریب رکھیں`,listening:`سن رہا ہوں…`,thinking:`جانچ ہو رہی ہے…`,matchFound:`قاری مل گیا`,notInList:`میں یہ آواز نہیں پہچانتا`,notInListHint:`میں نام صرف تب بتاتا ہوں جب مجھے یقین ہو۔ شاید یہ قاری میری فہرست میں نہیں، یا آواز کافی صاف نہیں۔ آہستہ اور ترنم والی تلاوت (مجوّد) میرے لیے زیادہ مشکل ہے۔`,noVoice:`مجھے تلاوت سنائی نہیں دے رہی`,noVoiceHint:`آواز کے قریب جائیں اور دوبارہ کوشش کریں۔`,tooLoud:`آواز بہت تیز ہے`,tooLoudHint:`آواز سے تھوڑا دور ہو جائیں یا مائیکروفون کی سطح کم کریں، پھر دوبارہ کوشش کریں۔`,unsure:`یقین نہیں`,maybe:`شاید، یقین نہیں`,micCleaned:`آپ کا براؤزر مائیکروفون کی آواز صاف کرتا ہے، اس لیے جواب کمزور ہو سکتے ہیں۔ کوئی اور براؤزر بہتر ہو سکتا ہے۔`,unsureHint:`آواز کے قریب جائیں اور دوبارہ کوشش کریں۔ اگر پھر بھی نہ ہو، تو شاید یہ قاری میری فہرست میں نہیں۔`,secondsLeft:`سیکنڈ باقی`,historyTitle:`اس بار سنے گئے`,knownReciters:`قاری جنہیں میں جانتا ہوں`,close:`بند کریں`,maybeTag:`شاید`,searchReciter:`تلاش (عربی یا لاطینی حروف)`,noReciterFound:`اس نام کا کوئی قاری نہیں`,welcomeTitle:`قاری فائنڈر میں خوش آمدید`,welcomeDesc:`اپنا فون قرآن کی تلاوت کے قریب رکھیں۔ تقریباً 10 سیکنڈ میں ایپ بتاتی ہے کہ کون تلاوت کر رہا ہے، اگر وہ قاری اس کی فہرست میں ہو۔`,privacyTitle:`رازداری پہلے`,privacyDesc:`آواز آپ کے آلے پر ہی جانچی جاتی ہے اور کبھی باہر نہیں جاتی۔ کچھ ریکارڈ یا محفوظ نہیں ہوتا۔`,getStarted:`شروع کریں`,micDenied:`مائیکروفون کی اجازت نہیں دی گئی`,micDeniedHint:`فون یا براؤزر کی ترتیبات میں اس ایپ کو مائیکروفون کی اجازت دیں، پھر دوبارہ کوشش کریں۔`,errorGeneric:`کچھ غلط ہو گیا۔ دوبارہ کوشش کریں۔`,downloadFailed:`ڈاؤن لوڈ ناکام`,downloadFailedHint:`آواز کا ماڈل ایک بار ڈاؤن لوڈ ہوتا ہے۔ انٹرنیٹ سے جڑیں اور دوبارہ کوشش کریں۔ اس کے بعد ایپ انٹرنیٹ کے بغیر چلتی ہے۔`,noAudio:`مائیکروفون سے کوئی آواز نہیں`,noAudioHint:`مائیکروفون استعمال کرنے والی دوسری ایپس بند کریں اور دوبارہ کوشش کریں۔`,install:`ایپ انسٹال کریں`,installPrompt:`قاری فائنڈر انسٹال کریں تاکہ انٹرنیٹ کے بغیر استعمال ہو سکے۔`,notNow:`ابھی نہیں`,newUpdate:`نیا ورژن دستیاب ہے۔`,refresh:`اپ ڈیٹ کریں`,dismiss:`بعد میں`,privacy:`رازداری`,source:`سورس کوڈ`,getOnPlay:`اسے Google Play سے حاصل کریں`,hearMore:`مزید سنیں`,share:`شیئر کریں`,copied:`کاپی ہو گیا`,shareFound:`میں نے ابھی {name} کو سنا، قاری فائنڈر سے پہچانا`,shareMaybe:`شاید {name}؟ قاری فائنڈر سے پوچھا`},tr:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`Kim okuyor?`,language:`Dil`,listenBtn:`Dinle`,stopBtn:`Durdur`,againBtn:`Tekrar dinle`,loading:`Hazırlanıyor…`,firstDownload:`İlk kullanım: ses modeli indiriliyor ({mb} MB). Bundan sonra uygulama internetsiz çalışır.`,ready:`Hazır`,holdNear:`Telefonunuzu tilavete yaklaştırın`,listening:`Dinleniyor…`,thinking:`Kontrol ediliyor…`,matchFound:`Kârî bulundu`,notInList:`Bu sesi tanımıyorum`,notInListHint:`Bir isim yalnızca eminsem veririm. Kârî listemde olmayabilir veya ses yeterince net değil. Yavaş ve makamlı tilavet (mücevved) benim için daha zor.`,noVoice:`Bir tilavet duymuyorum`,noVoiceHint:`Sese yaklaşın ve tekrar deneyin.`,tooLoud:`Ses çok yüksek`,tooLoudHint:`Sesten uzaklaşın veya mikrofon seviyesini düşürün, sonra tekrar deneyin.`,unsure:`Emin değilim`,maybe:`Belki, emin değilim`,micCleaned:`Tarayıcınız mikrofon sesini temizliyor, bu yüzden cevaplar daha zayıf olabilir. Başka bir tarayıcı daha iyi olabilir.`,unsureHint:`Sese yaklaşın ve tekrar deneyin. Yine olmazsa, bu kârî listemde olmayabilir.`,secondsLeft:`saniye kaldı`,historyTitle:`Bu oturumda dinlenenler`,knownReciters:`Tanıdığım kârîler`,close:`Kapat`,maybeTag:`Belki`,searchReciter:`Ara (Arap veya Latin harfleri)`,noReciterFound:`Bu isimde kârî yok`,welcomeTitle:`Qari Finder'a hoş geldiniz`,welcomeDesc:`Telefonunuzu bir Kur'an tilavetine yaklaştırın. Yaklaşık 10 saniyede uygulama kimin okuduğunu söyler, o kârî listesindeyse.`,privacyTitle:`Gizlilik esastır`,privacyDesc:`Ses cihazınızda incelenir ve oradan asla çıkmaz. Hiçbir şey kaydedilmez veya saklanmaz.`,getStarted:`Başla`,micDenied:`Mikrofon izni reddedildi`,micDeniedHint:`Telefon veya tarayıcı ayarlarından Qari Finder için mikrofona izin verin, sonra tekrar deneyin.`,errorGeneric:`Bir şeyler ters gitti. Tekrar deneyin.`,downloadFailed:`İndirme başarısız`,downloadFailedHint:`Ses modeli bir kez indirilir. İnternete bağlanın ve tekrar deneyin. Bundan sonra uygulama internetsiz çalışır.`,noAudio:`Mikrofondan ses gelmiyor`,noAudioHint:`Mikrofonu kullanan diğer uygulamaları kapatın ve tekrar deneyin.`,install:`Uygulamayı yükle`,installPrompt:`Qari Finder'ı internetsiz kullanmak için yükleyin.`,notNow:`Şimdi değil`,newUpdate:`Yeni bir sürüm var.`,refresh:`Güncelle`,dismiss:`Sonra`,privacy:`Gizlilik`,source:`Kaynak kodu`,getOnPlay:`Google Play'den alın`,hearMore:`Daha fazla dinle`,share:`Paylaş`,copied:`Kopyalandı`,shareFound:`Az önce {name} dinledim, Qari Finder ile buldum`,shareMaybe:`Belki {name}? Qari Finder'a sordum`},bn:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`কে তিলাওয়াত করছেন?`,language:`ভাষা`,listenBtn:`শুনুন`,stopBtn:`থামান`,againBtn:`আবার শুনুন`,loading:`প্রস্তুত হচ্ছে…`,firstDownload:`প্রথম ব্যবহার: ভয়েস মডেল ডাউনলোড হচ্ছে ({mb} MB)। এরপর অ্যাপ ইন্টারনেট ছাড়া চলবে।`,ready:`প্রস্তুত`,holdNear:`তিলাওয়াতের কাছে ফোন ধরুন`,listening:`শুনছি…`,thinking:`যাচাই করছি…`,matchFound:`কারি পাওয়া গেছে`,notInList:`এই কণ্ঠ আমি চিনতে পারছি না`,notInListHint:`নিশ্চিত হলেই কেবল আমি নাম বলি। কারি হয়তো আমার তালিকায় নেই, অথবা শব্দ যথেষ্ট স্পষ্ট নয়। ধীর, সুরেলা তিলাওয়াত (মুজাওয়াদ) আমার জন্য বেশি কঠিন।`,noVoice:`আমি কোনো তিলাওয়াত শুনতে পাচ্ছি না`,noVoiceHint:`শব্দের আরও কাছে যান এবং আবার চেষ্টা করুন।`,tooLoud:`শব্দ খুব জোরে`,tooLoudHint:`শব্দ থেকে দূরে সরুন অথবা মাইক্রোফোনের মাত্রা কমান, তারপর আবার চেষ্টা করুন।`,unsure:`নিশ্চিত নই`,maybe:`হয়তো, নিশ্চিত নই`,micCleaned:`আপনার ব্রাউজার মাইক্রোফোনের শব্দ পরিষ্কার করে, তাই উত্তর দুর্বল হতে পারে। অন্য ব্রাউজারে ভালো হতে পারে।`,unsureHint:`শব্দের আরও কাছে যান এবং আবার চেষ্টা করুন। তবুও না হলে এই কারি হয়তো আমার তালিকায় নেই।`,secondsLeft:`সেকেন্ড বাকি`,historyTitle:`এই সেশনে শোনা হয়েছে`,knownReciters:`যে কারিদের আমি চিনি`,close:`বন্ধ করুন`,maybeTag:`হয়তো`,searchReciter:`খুঁজুন (আরবি বা লাতিন অক্ষরে)`,noReciterFound:`এই নামে কোনো কারি নেই`,welcomeTitle:`Qari Finder-এ স্বাগতম`,welcomeDesc:`কুরআন তিলাওয়াতের কাছে ফোন ধরুন। প্রায় ১০ সেকেন্ডে অ্যাপ বলে দেয় কে তিলাওয়াত করছেন, যদি সেই কারি তার তালিকায় থাকেন।`,privacyTitle:`গোপনীয়তা সবার আগে`,privacyDesc:`শব্দ আপনার ডিভাইসেই বিশ্লেষণ করা হয় এবং কখনো বাইরে যায় না। কিছুই রেকর্ড বা সংরক্ষণ করা হয় না।`,getStarted:`শুরু করুন`,micDenied:`মাইক্রোফোনের অনুমতি দেওয়া হয়নি`,micDeniedHint:`ফোন বা ব্রাউজারের সেটিংসে এই অ্যাপকে মাইক্রোফোনের অনুমতি দিন, তারপর আবার চেষ্টা করুন।`,errorGeneric:`কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।`,downloadFailed:`ডাউনলোড ব্যর্থ হয়েছে`,downloadFailedHint:`ভয়েস মডেল একবারই ডাউনলোড হয়। ইন্টারনেটে যুক্ত হয়ে আবার চেষ্টা করুন। এরপর অ্যাপ ইন্টারনেট ছাড়া চলবে।`,noAudio:`মাইক্রোফোন থেকে কোনো শব্দ আসছে না`,noAudioHint:`মাইক্রোফোন ব্যবহার করছে এমন অন্য অ্যাপ বন্ধ করে আবার চেষ্টা করুন।`,install:`অ্যাপ ইনস্টল করুন`,installPrompt:`ইন্টারনেট ছাড়া ব্যবহার করতে Qari Finder ইনস্টল করুন।`,notNow:`এখন নয়`,newUpdate:`নতুন সংস্করণ এসেছে।`,refresh:`আপডেট`,dismiss:`পরে`,privacy:`গোপনীয়তা`,source:`সোর্স কোড`,getOnPlay:`Google Play থেকে নিন`,hearMore:`আরও শুনুন`,share:`শেয়ার`,copied:`কপি হয়েছে`,shareFound:`এইমাত্র {name}-এর তিলাওয়াত শুনলাম, Qari Finder দিয়ে খুঁজে পেয়েছি`,shareMaybe:`হয়তো {name}? Qari Finder-কে জিজ্ঞেস করেছি`},fa:{appTitle:`قاری`,appAccent:`فایندر`,subtitle:`چه کسی تلاوت می‌کند؟`,language:`زبان`,listenBtn:`گوش بده`,stopBtn:`توقف`,againBtn:`دوباره گوش بده`,loading:`در حال آماده‌سازی…`,firstDownload:`اولین استفاده: مدل صدا در حال دانلود است ({mb} مگابایت). پس از آن برنامه بدون اینترنت کار می‌کند.`,ready:`آماده`,holdNear:`گوشی را نزدیک تلاوت بگیرید`,listening:`در حال گوش دادن…`,thinking:`در حال بررسی…`,matchFound:`قاری پیدا شد`,notInList:`این صدا را نمی‌شناسم`,notInListHint:`فقط وقتی مطمئن باشم نام می‌گویم. شاید این قاری در فهرست من نباشد، یا صدا به اندازهٔ کافی واضح نیست. تلاوت آهسته و آهنگین (مجوّد) برای من سخت‌تر است.`,noVoice:`تلاوتی نمی‌شنوم`,noVoiceHint:`به صدا نزدیک‌تر شوید و دوباره امتحان کنید.`,tooLoud:`صدا خیلی بلند است`,tooLoudHint:`از صدا دورتر شوید یا سطح میکروفون را کم کنید، سپس دوباره امتحان کنید.`,unsure:`مطمئن نیستم`,maybe:`شاید، مطمئن نیستم`,micCleaned:`مرورگر شما صدای میکروفون را پاک‌سازی می‌کند، پس ممکن است پاسخ‌ها ضعیف‌تر باشند. شاید مرورگر دیگری بهتر باشد.`,unsureHint:`به صدا نزدیک‌تر شوید و دوباره امتحان کنید. اگر باز هم نشد، شاید این قاری در فهرست من نباشد.`,secondsLeft:`ثانیه مانده`,historyTitle:`در این نشست شنیده شد`,knownReciters:`قاریانی که می‌شناسم`,close:`بستن`,maybeTag:`شاید`,searchReciter:`جستجو (حروف عربی یا لاتین)`,noReciterFound:`قاری‌ای با این نام نیست`,welcomeTitle:`به قاری فایندر خوش آمدید`,welcomeDesc:`گوشی را نزدیک تلاوت قرآن بگیرید. در حدود ۱۰ ثانیه برنامه می‌گوید چه کسی تلاوت می‌کند، اگر آن قاری در فهرستش باشد.`,privacyTitle:`اول حریم خصوصی`,privacyDesc:`صدا روی دستگاه شما بررسی می‌شود و هرگز از آن بیرون نمی‌رود. چیزی ضبط یا ذخیره نمی‌شود.`,getStarted:`شروع`,micDenied:`دسترسی به میکروفون داده نشد`,micDeniedHint:`در تنظیمات گوشی یا مرورگر به این برنامه اجازهٔ میکروفون بدهید، سپس دوباره امتحان کنید.`,errorGeneric:`مشکلی پیش آمد. دوباره امتحان کنید.`,downloadFailed:`دانلود انجام نشد`,downloadFailedHint:`مدل صدا یک بار دانلود می‌شود. به اینترنت وصل شوید و دوباره امتحان کنید. پس از آن برنامه بدون اینترنت کار می‌کند.`,noAudio:`صدایی از میکروفون نمی‌آید`,noAudioHint:`برنامه‌های دیگری را که از میکروفون استفاده می‌کنند ببندید و دوباره امتحان کنید.`,install:`نصب برنامه`,installPrompt:`برای استفادهٔ بدون اینترنت، قاری فایندر را نصب کنید.`,notNow:`حالا نه`,newUpdate:`نسخهٔ جدید آماده است.`,refresh:`به‌روزرسانی`,dismiss:`بعداً`,privacy:`حریم خصوصی`,source:`کد منبع`,getOnPlay:`دریافت از Google Play`,hearMore:`بیشتر بشنوید`,share:`اشتراک‌گذاری`,copied:`کپی شد`,shareFound:`همین حالا تلاوت {name} را شنیدم، با قاری فایندر پیدا کردم`,shareMaybe:`شاید {name}؟ از قاری فایندر پرسیدم`},ms:{appTitle:`Qari`,appAccent:`Finder`,subtitle:`Siapa yang membaca?`,language:`Bahasa`,listenBtn:`Dengar`,stopBtn:`Berhenti`,againBtn:`Dengar lagi`,loading:`Sedang bersedia…`,firstDownload:`Kali pertama: memuat turun model suara ({mb} MB). Selepas ini aplikasi berfungsi tanpa internet.`,ready:`Sedia`,holdNear:`Dekatkan telefon anda kepada bacaan`,listening:`Mendengar…`,thinking:`Menyemak…`,matchFound:`Qari ditemui`,notInList:`Saya tidak mengenali suara ini`,notInListHint:`Saya hanya memberi nama apabila saya pasti. Qari ini mungkin tiada dalam senarai saya, atau bunyinya kurang jelas. Bacaan perlahan dan berlagu (mujawwad) lebih sukar bagi saya.`,noVoice:`Saya tidak mendengar bacaan`,noVoiceHint:`Dekatkan lagi kepada bunyi dan cuba semula.`,tooLoud:`Bunyi terlalu kuat`,tooLoudHint:`Jauhkan dari bunyi atau rendahkan aras mikrofon, kemudian cuba semula.`,unsure:`Tidak pasti`,maybe:`Mungkin, tidak pasti`,micCleaned:`Pelayar anda membersihkan bunyi mikrofon, jadi jawapan mungkin lebih lemah. Pelayar lain mungkin lebih baik.`,unsureHint:`Dekatkan lagi kepada bunyi dan cuba semula. Jika masih gagal, qari ini mungkin tiada dalam senarai saya.`,secondsLeft:`saat lagi`,historyTitle:`Didengar dalam sesi ini`,knownReciters:`Qari yang saya kenali`,close:`Tutup`,maybeTag:`Mungkin`,searchReciter:`Cari (huruf Arab atau Rumi)`,noReciterFound:`Tiada qari dengan nama ini`,welcomeTitle:`Selamat datang ke Qari Finder`,welcomeDesc:`Dekatkan telefon anda kepada bacaan Al-Quran. Dalam kira-kira 10 saat aplikasi memberitahu siapa yang membaca, jika qari itu ada dalam senarainya.`,privacyTitle:`Privasi diutamakan`,privacyDesc:`Bunyi dianalisis pada peranti anda dan tidak pernah keluar daripadanya. Tiada apa-apa dirakam atau disimpan.`,getStarted:`Mula`,micDenied:`Akses mikrofon ditolak`,micDeniedHint:`Benarkan mikrofon untuk Qari Finder dalam tetapan telefon atau pelayar, kemudian cuba semula.`,errorGeneric:`Ada sesuatu yang tidak kena. Cuba semula.`,downloadFailed:`Muat turun gagal`,downloadFailedHint:`Model suara dimuat turun sekali sahaja. Sambung ke internet dan cuba semula. Selepas itu aplikasi berfungsi tanpa internet.`,noAudio:`Tiada bunyi daripada mikrofon`,noAudioHint:`Tutup aplikasi lain yang menggunakan mikrofon dan cuba semula.`,install:`Pasang aplikasi`,installPrompt:`Pasang Qari Finder untuk menggunakannya tanpa internet.`,notNow:`Bukan sekarang`,newUpdate:`Versi baharu tersedia.`,refresh:`Kemas kini`,dismiss:`Nanti`,privacy:`Privasi`,source:`Kod sumber`,getOnPlay:`Dapatkan di Google Play`,hearMore:`Dengar lagi`,share:`Kongsi`,copied:`Disalin`,shareFound:`Saya baru mendengar {name}, ditemui dengan Qari Finder`,shareMaybe:`Mungkin {name}? Saya bertanya kepada Qari Finder`}},ur=e=>rr.includes(e);function dr(e){let t=e.split(`/`)[1];return ur(t)?t:e===`/`||e===`/index.html`?`en`:null}var I=new class{constructor(){let e=localStorage.getItem(`lang`),t=navigator.language?.slice(0,2).replace(/^in$/,`id`),n=dr(location.pathname);this.currentLang=ur(e)?e:n&&n!==`en`?n:ur(t)?t:`en`,this.apply()}set(e){this.currentLang=e,localStorage.setItem(`lang`,e),history.replaceState(null,``,P(e)),this.apply()}apply(){document.documentElement.lang=this.currentLang,document.documentElement.dir=ar(this.currentLang),document.title=cr(this.currentLang).title,window.dispatchEvent(new CustomEvent(N.LANG_CHANGE))}get t(){return lr[this.currentLang]}},L;{let e=L||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var ei=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},ti=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,ni=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?ti(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,ee=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),te=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new ei(`"${e}" plugin is not implemented on ${c}`,L.Unimplemented)},ne=t=>{let n,r=(...r)=>{let i=ee().then(i=>{let a=te(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new ei(`"${e}.${t}()" is not implemented on ${c}`,L.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},f=ne(`addListener`),p=ne(`removeListener`),re=(e,t)=>{let n=f({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await p({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},ie=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?re:f;case`removeListener`:return p;default:return ne(t)}}});return r[e]=ie,l.set(e,{name:e,proxy:ie,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),ie},n.Exception=ei,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},R=(e=>e.Capacitor=ni(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),z=R.registerPlugin,ri=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new R.Exception(e,L.Unimplemented)}unavailable(e=`not available`){return new R.Exception(e,L.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},ii=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ai=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),oi=class extends ri{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=ai(n).trim(),r=ai(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=ii(e.key),n=ii(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};z(`CapacitorCookies`,{web:()=>new oi});var si=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),ci=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},li=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,ui=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=ci(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},di=class extends ri{async request(e){let t=ui(e,e.webFetchExtra),n=li(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await si(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};z(`CapacitorHttp`,{web:()=>new di});var ea;{let e=ea||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var ta;{let e=ta||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var na=class extends ri{async setStyle(){this.unavailable(`not available for web`)}async getStyle(){throw this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};z(`SystemBars`,{web:()=>new na});var ra;{let e=ra||={};e.Heavy=`HEAVY`,e.Medium=`MEDIUM`,e.Light=`LIGHT`}var ia;{let e=ia||={};e.Success=`SUCCESS`,e.Warning=`WARNING`,e.Error=`ERROR`}var aa=`modulepreload`,oa=function(e){return`/`+e},sa={},ca={},la=function(e){return e.pathname.endsWith(`.css`)},ua=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},da=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=oa(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=la(i);return ua(sa,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ca[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:aa,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ca[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ca[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},eo=z(`Haptics`,{web:()=>da(()=>import(`./web-BdTaaZxs.js`).then(e=>new e.HapticsWeb),[])}),to=z(`Share`,{web:()=>da(()=>import(`./web-B3adC9S9.js`).then(e=>new e.ShareWeb),[])}),no=z(`App`,{web:()=>da(()=>import(`./web-DHtKTIpn.js`).then(e=>new e.AppWeb),[])}),B=class e{constructor(){this.isNative=R.isNativePlatform(),this.isAndroid=R.getPlatform()===`android`,this.isIOS=R.getPlatform()===`ios`,this.isWeb=!this.isNative,this.backButtonInterceptors=[],this.initializeListeners()}static getInstance(){return this.instance||=new e}registerBackButton(e){this.backButtonInterceptors.push(e)}initializeListeners(){this.isNative?(no.addListener(`backButton`,({canGoBack:e})=>{for(let e of this.backButtonInterceptors)if(e())return;e?window.history.back():no.exitApp()}),no.addListener(`appStateChange`,({isActive:e})=>{this.dispatchAppState(e)})):document.addEventListener(`visibilitychange`,()=>{this.dispatchAppState(document.visibilityState===`visible`)})}dispatchAppState(e){window.dispatchEvent(new CustomEvent(N.APP_STATE_CHANGE,{detail:{isActive:e}}))}async share(e,t){try{return this.isNative?(await to.share({text:e,url:t}),`shared`):navigator.share?(await navigator.share({text:e,url:t}),`shared`):(await navigator.clipboard.writeText(`${e} ${t}`),`copied`)}catch{return`cancelled`}}async hapticSuccess(){try{await eo.notification({type:ia.Success})}catch{navigator.vibrate&&navigator.vibrate(50)}}}.getInstance(),ro=`https://play.google.com/store/apps/details?id=org.openwaqf.qari`;function io(e=navigator,t=R.isNativePlatform()){return t||/iPhone|iPad|iPod/.test(e.userAgent)?!1:!(/Macintosh/.test(e.userAgent)&&e.maxTouchPoints>1)}var V=16e3,H=512,ao=20,oo=e=>1127*Math.log(1+e/700);Float64Array.from({length:400},(e,t)=>.54-.46*Math.cos(2*Math.PI*t/399)),(()=>{let e=oo(ao),t=(oo(V/2)-e)/81,n=V/H,r=[];for(let i=0;i<80;i++){let a=e+i*t,o=a+t,s=o+t,c=-1,l=[];for(let e=0;e<H/2;e++){let t=oo(n*e);t>a&&t<s&&(c<0&&(c=e),l.push(t<=o?(t-a)/(o-a):(s-t)/(s-o)))}r.push({start:Math.max(c,0),weights:Float64Array.from(l)})}return r})(),(()=>{let e=new Uint16Array(H),t=Math.log2(H);for(let n=0;n<H;n++){let r=n,i=0;for(let e=0;e<t;e++)i=i<<1|r&1,r>>=1;e[n]=i}return e})(),Float64Array.from({length:H/2},(e,t)=>Math.cos(2*Math.PI*t/H)),Float64Array.from({length:H/2},(e,t)=>Math.sin(2*Math.PI*t/H));var so=class{constructor(e){if(e.version!==1)throw Error(`Unsupported voiceprints version ${e.version}`);let t=atob(e.data),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);if(this.data=new Float32Array(n.buffer),this.data.length!==e.prints.length*e.dim)throw Error(`Voiceprints file is damaged`);this.reciters=e.reciters,this.threshold=e.threshold,this.lead=e.lead??.05,this.dim=e.dim,this.owner=Int32Array.from(e.prints,e=>e.r),this.limits=e.prints.map(e=>Math.max(this.threshold,e.limit??this.reciters[e.r].limit??0))}decide(e,t){let n=new Float32Array(this.reciters.length).fill(-2),r=Array(this.reciters.length).fill(this.threshold);for(let t=0;t<this.owner.length;t++){let i=0,a=t*this.dim;for(let t=0;t<this.dim;t++)i+=this.data[a+t]*e[t];i>n[this.owner[t]]&&(n[this.owner[t]]=i,r[this.owner[t]]=this.limits[t])}let i=this.reciters.map((e,t)=>({reciter:e,score:n[t],limit:r[t]})).filter(e=>e.reciter.id!==t).sort((e,t)=>t.score-e.score).slice(0,3),a=i[0]?.score??-2,o=i.length<2||a-i[1].score>=this.lead,s=i.length&&a>=i[0].limit&&o?i[0].reciter:null,c=!s&&a>=.5,l=i.length<2||a-i[1].score>=.1;return{match:s,unsure:c,maybe:c&&l?i[0].reciter:null,ranked:i}}};function co(e){let t=new Float32Array(e[0].length);for(let n of e)for(let e=0;e<t.length;e++)t[e]+=n[e];let n=0;for(let e=0;e<t.length;e++)n+=t[e]*t[e];n=Math.sqrt(n)||1;for(let e=0;e<t.length;e++)t[e]/=n;return t}var U={listenSeconds:10,chunkSeconds:4,hopSeconds:2,quietRms:5e-4,steadyRatio:2.5,loudHint:.01,loudNoName:.05,earlyScore:.7,earlyLead:.15},lo=.98,uo=[300,3400],es=class{constructor(e,t,n=U,r){this.embed=e,this.voiceprints=t,this.opts=n,this.onProvisional=r,this.filled=0,this.nextChunk=0,this.pending=[],this.done=[],this.early=new Promise(e=>this.answerEarly=e),this.buf=new Float32Array(Math.round(n.listenSeconds*V))}get progress(){return this.filled/this.buf.length}get isFull(){return this.filled>=this.buf.length}get audio(){return this.buf.slice(0,this.filled)}push(e){let t=Math.min(e.length,this.buf.length-this.filled);this.buf.set(t===e.length?e:e.subarray(0,t),this.filled),this.filled+=t;let n=Math.round(this.opts.chunkSeconds*V),r=Math.round(this.opts.hopSeconds*V);for(;this.nextChunk*r+n<=this.filled;){let e=this.nextChunk++*r,t=this.embed(this.buf.slice(e,e+n));this.pending.push(t),t.then(e=>{this.done.push(e);let t=this.voiceprints.decide(co(this.done));this.onProvisional?.(t),this.checkEarly(t)}).catch(()=>void 0)}return this.isFull}async finish(){let e=await Promise.all(this.pending),t=this.rms(),n={match:null,unsure:!1,maybe:null};if(!e.length)return{...n,ranked:[],noVoice:!0,tooLoud:!1,rms:t,steadiness:0,clipped:0};let r=this.voiceprints.decide(co(e)),i=this.loudSoftRatio(),a=this.clippedShare(),o=t<this.opts.quietRms||i<this.opts.steadyRatio,s={ranked:r.ranked,rms:t,steadiness:i,clipped:a};return a>=this.opts.loudNoName||a>=this.opts.loudHint&&(o||!r.match)?{...n,...s,noVoice:!1,tooLoud:!0}:o?{...n,...s,noVoice:o,tooLoud:!1}:{...r,noVoice:o,tooLoud:!1,rms:t,steadiness:i,clipped:a}}checkEarly(e){if(this.isFull||!e.match)return;let[t,n]=e.ranked;if(t.score<this.opts.earlyScore||n&&t.score-n.score<this.opts.earlyLead)return;let r=this.rms(),i=this.loudSoftRatio();if(r<this.opts.quietRms||i<this.opts.steadyRatio)return;let a=this.clippedShare();a>=this.opts.loudNoName||this.answerEarly({...e,noVoice:!1,tooLoud:!1,rms:r,steadiness:i,clipped:a})}rms(){let e=0;for(let t=0;t<this.filled;t++)e+=this.buf[t]*this.buf[t];return Math.sqrt(e/Math.max(1,this.filled))}clippedShare(){let e=0;for(let t=0;t<this.filled;t++)Math.abs(this.buf[t])>=lo&&e++;return e/Math.max(1,this.filled)}voiceBand(){let e=Float64Array.from(this.buf.subarray(0,this.filled)),t=Math.exp(-2*Math.PI*uo[0]/V),n=1-Math.exp(-2*Math.PI*uo[1]/V);for(let n=0;n<2;n++){let n=e[0],r=0;for(let i=0;i<e.length;i++){let a=e[i];r=t*(r+a-n),n=a,e[i]=r}}for(let t=0;t<2;t++){let t=0;for(let r=0;r<e.length;r++)e[r]=t+=n*(e[r]-t)}return e}loudSoftRatio(){let e=Math.round(.025*V),t=this.voiceBand(),n=[];for(let r=0;r+e<=t.length;r+=e){let i=0;for(let n=r;n<r+e;n++)i+=t[n]*t[n];n.push(Math.sqrt(i/e))}return n.length<20?1/0:(n.sort((e,t)=>e-t),n[Math.floor(n.length*.95)]/Math.max(n[Math.floor(n.length*.1)],1e-9))}},ts={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},ns=e=>!!(e.echoCancellation||e.noiseSuppression||e.autoGainControl);async function rs(e){let t=e.getSettings(),n=ns(t);return n&&(await e.applyConstraints({...ts}).catch(()=>void 0),t=e.getSettings()),{rate:t.sampleRate??0,echoCancellation:!!t.echoCancellation,noiseSuppression:!!t.noiseSuppression,autoGainControl:!!t.autoGainControl,askedAgain:n}}var is=e=>!!e&&(e.echoCancellation||e.noiseSuppression||e.autoGainControl),W=class e{constructor(){this._context=null,this.analyser=null,this.worklet=null,this._stream=null,this.isModuleLoaded=!1,this.isRunning=!1,this.micInfo=null,this.config={targetSampleRate:16e3,workletPath:`/processors/resampler-processor.js`,latencyHint:B.isNative?`playback`:`interactive`},this.onDataReceived=null,this.generation=0,window.addEventListener(N.APP_STATE_CHANGE,e=>{let{isActive:t}=e.detail;t||this.stop()}),navigator.mediaDevices?.addEventListener(`devicechange`,()=>{if(!this.isRunning)return;let e=this.onDataReceived;this.close(),clearTimeout(this.reopenTimer),this.reopenTimer=setTimeout(()=>{this.reopenTimer=void 0,e&&this.start(e).catch(()=>{this.stop(),window.dispatchEvent(new CustomEvent(N.APP_STATE_CHANGE,{detail:{isActive:!1}}))})},500)})}static getInstance(){return this.instance||=new e}get sampleRate(){return this._context?this._context.sampleRate:0}get context(){if(!this._context){let e=window.AudioContext||window.webkitAudioContext;this._context=new e({latencyHint:this.config.latencyHint}),this.analyser=this._context.createAnalyser()}return this._context}async start(e,t){if(this.onDataReceived=e,this.isRunning)return;let n=this.generation,r=()=>n!==this.generation;try{let e=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,...ts}});if(r()){e.getTracks().forEach(e=>e.stop());return}this._stream=e,t?.();let n=e.getAudioTracks()[0];if(this.micInfo=await rs(n),r())return;let i=n.getSettings().sampleRate;if(n.onended=()=>{this.stop(),window.dispatchEvent(new CustomEvent(N.APP_STATE_CHANGE,{detail:{isActive:!1}}))},this._context&&i&&this._context.sampleRate!==i&&(await this._context.close(),this._context=null,this.isModuleLoaded=!1,r()))return;if(!this._context){let e=window.AudioContext||window.webkitAudioContext;this._context=new e({latencyHint:this.config.latencyHint,...i?{sampleRate:i}:{}}),this.analyser=this._context.createAnalyser()}if(this._context.state===`suspended`&&(await this._context.resume(),r()))return;if(!this.isModuleLoaded){if(await this._context.audioWorklet.addModule(this.config.workletPath),r())return;this.isModuleLoaded=!0}let a=this._context.createMediaStreamSource(this._stream);this.worklet&&=(this.worklet.disconnect(),null),this.worklet=new AudioWorkletNode(this._context,`resampler-processor`),this.worklet.port.onmessage=e=>this.onDataReceived?.(e.data),a.connect(this.analyser),a.connect(this.worklet);let o=this._context.createGain();o.gain.value=0,this.worklet.connect(o).connect(this._context.destination),this.isRunning=!0}catch(e){if(r())return;throw this.close(),e}}stop(){clearTimeout(this.reopenTimer),this.reopenTimer=void 0,this.close()}close(){this.generation++,this.worklet&&=(this.worklet.disconnect(),null),this._stream&&=(this._stream.getTracks().forEach(e=>e.stop()),null),this._context&&(this._context.close().catch(()=>void 0),this._context=null,this.analyser=null),this.isRunning=!1,this.isModuleLoaded=!1}}.getInstance(),as=class extends Error{},os=class extends Error{},ss=class extends Error{},cs=5e3,ls=45e3,G=new class{constructor(){this.worker=null,this.voiceprints=null,this.loadingList=null,this.loading=null,this.ready=!1,this.downloadMb=16,this.onDownload=null,this.calls=new Map,this.nextId=1,this.cancelCurrent=null,this.keepLast=!1,this.last=null}get reciters(){return this.voiceprints?.reciters??[]}load(){return this.loading??=this.doLoad().catch(e=>{throw this.loading=null,e})}loadReciters(){return this.loadingList??=fetch(`/models/voiceprints.json`).then(async e=>{if(!e.ok)throw Error(`voiceprints missing (${e.status})`);return this.voiceprints=new so(await e.json()),this.voiceprints.reciters}).catch(e=>{throw this.loadingList=null,e})}async doLoad(){await this.loadReciters(),this.worker||(this.worker=new Worker(new URL(`/assets/voice-worker-QTu09ORJ.js`,``+import.meta.url),{type:`module`}),this.worker.onmessage=e=>{if(e.data.type===`progress`)return void this.onDownload?.(Math.min(1,e.data.loaded/28130436));let t=this.calls.get(e.data.id);t&&(this.calls.delete(e.data.id),e.data.error?t.reject(Error(e.data.error)):t.resolve(e.data.embedding))},this.worker.onerror=e=>{e.preventDefault(),this.dropWorker(Error(`voice worker failed: ${e.message}`))}),await this.call(`load`).catch(e=>{throw String(e?.message??e).includes(`DOWNLOAD_FAILED`)?new os(String(e?.message??e)):e}),this.ready=!0}dropWorker(e){this.worker?.terminate(),this.worker=null,this.ready=!1,this.loading=null;for(let t of this.calls.values())t.reject(e);this.calls.clear()}call(e,t){return new Promise((n,r)=>{let i=this.nextId++;this.calls.set(i,{resolve:n,reject:r}),this.worker.postMessage({id:i,type:e,audio:t,keep:B.isWeb},t?[t.buffer]:[])})}get threshold(){return this.voiceprints?.threshold??0}get lead(){return this.voiceprints?.lead??0}async listen(e){this.cancel();let t=!1,n=()=>t=!0;this.cancelCurrent=n;try{await this.load()}finally{this.cancelCurrent===n&&(this.cancelCurrent=null)}if(t)throw new as;let r=new es(e=>this.call(`embed`,e),this.voiceprints),i=!1,a=0,o,s,c,l=new Promise((t,n)=>{let l=e=>{i=!0,n(e)};c=()=>l(new as),this.cancelCurrent=c,r.early.then(e=>{i||r.isFull||(i=!0,W.stop(),t(e))}),W.start(s=>{if(i||r.isFull)return;clearTimeout(o),a||=W.sampleRate;let c=r.push(s);e(r.progress),c&&(W.stop(),r.finish().then(t,n))},()=>{i||(s=setTimeout(()=>l(new ss(`the listen took too long`)),ls))}).then(()=>{if(i)return W.stop();o=setTimeout(()=>l(new ss(`no sound from the microphone`)),cs)},n)});try{let e=await l;return this.keepLast&&(this.last={audio:r.audio,micRate:a,result:e,mic:W.micInfo}),e}finally{clearTimeout(o),clearTimeout(s),this.cancelCurrent===c&&(this.cancelCurrent=null),W.stop()}}cancel(){this.cancelCurrent?.()}};function K(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var us=class extends k{constructor(...e){super(...e),this.active=!1,this.w=0,this.h=0,this.drawn=!1,this.looping=!1,this.loop=()=>{this.looping=this.isConnected&&this.active,this.looping&&requestAnimationFrame(this.loop);let e=this.looping&&W.isRunning?W.analyser:null;if(this.w===0||this.h===0||!e){this.drawn&&this.ctx.clearRect(0,0,this.w,this.h),this.drawn=!1;return}let t=new Uint8Array(e.frequencyBinCount);e.getByteFrequencyData(t);let n=0;for(let e=10;e<100;e++)n+=t[e];let r=n/90;this.ctx.clearRect(0,0,this.w,this.h);let i=100+r*1.5,a=this.ctx.createRadialGradient(this.w/2,this.h/2,i*.2,this.w/2,this.h/2,i);a.addColorStop(0,`rgba(0, 210, 255, 0)`),a.addColorStop(.5,`rgba(0, 210, 255, ${r/800})`),a.addColorStop(1,`rgba(0, 0, 0, 0)`),this.ctx.fillStyle=a,this.ctx.fillRect(0,0,this.w,this.h),this.drawn=!0}}static{this.styles=o`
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
    `}firstUpdated(){this.canvas=this.shadowRoot.querySelector(`canvas`),this.ctx=this.canvas.getContext(`2d`),this.resizeObserver=new ResizeObserver(e=>{for(let t of e)this.w=this.canvas.width=Math.floor(t.contentRect.width),this.h=this.canvas.height=Math.floor(t.contentRect.height)}),this.resizeObserver.observe(this)}updated(e){e.has(`active`)&&this.active&&!this.looping&&this.loop()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver&&this.resizeObserver.disconnect()}render(){return C`
            <canvas></canvas>`}};K([j({type:Boolean})],us.prototype,`active`,void 0),us=K([A(`halo-visualizer`)],us);var q=class extends k{constructor(...e){super(...e),this.progress=0,this.mode=`idle`,this.heading=``,this.detail=``}static{this.styles=o`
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
    `}render(){let e=2*Math.PI*100,t=this.mode===`busy`?.25:this.mode===`match`||this.mode===`maybe`||this.mode===`miss`?1:this.mode===`idle`?0:this.progress;return C`
            <div class=${this.mode}>
                <svg viewBox="0 0 240 240" aria-hidden="true">
                    <circle class="track" cx="120" cy="120" r=${100}></circle>
                    <circle class="progress" cx="120" cy="120" r=${100}
                            stroke-dasharray=${e} stroke-dashoffset=${e-t*e}></circle>
                </svg>
                <div class="content" role="status" aria-live="polite">
                    ${this.mode===`idle`?C`
                        <svg class="mic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
                             stroke-linecap="round" aria-hidden="true">
                            <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"></path>
                        </svg>`:``}
                    <div class="heading">${this.heading}</div>
                    ${this.detail?C`<div class="detail">${this.detail}</div>`:``}
                </div>
            </div>
        `}};K([j({type:Number})],q.prototype,`progress`,void 0),K([j()],q.prototype,`mode`,void 0),K([j()],q.prototype,`heading`,void 0),K([j()],q.prototype,`detail`,void 0),q=K([A(`listen-ring`)],q);var J=class extends k{constructor(...e){super(...e),this.rows=[],this.heading=``,this.maybeLabel=``}static{this.styles=o`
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
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 12px;
            padding: 12px 16px;
            margin-bottom: 8px;
            text-align: start;
            font-weight: 600;
            font-size: 0.9rem;
            color: #fff;
        }

        li.found {
            border-inline-start: 3px solid #10b981;
        }

        li.maybe {
            border-inline-start: 3px dashed #ffaa00;
            color: #ffcc66;
        }

        .tag {
            flex: none;
            font-size: 0.75rem;
            font-weight: 600;
            color: #ffaa00;
        }
    `}render(){return C`
            <h2>${this.heading}</h2>
            <ul>${this.rows.slice(0,5).map(e=>C`
                <li class=${e.certainty}>
                    <span>${e.name}</span>
                    ${e.certainty===`maybe`?C`<span class="tag">${this.maybeLabel}</span>`:``}
                </li>`)}
            </ul>
        `}};K([j({type:Array})],J.prototype,`rows`,void 0),K([j()],J.prototype,`heading`,void 0),K([j()],J.prototype,`maybeLabel`,void 0),J=K([A(`match-history`)],J);var ds=class extends k{constructor(...e){super(...e),this.dict=I.t}static{this.styles=o`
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
    `}updated(){this.hidden||this.shadowRoot?.querySelector(`button`)?.focus()}render(){return C`
            <div class="card" role="dialog" aria-modal="true" aria-labelledby="title">
                <h2 id="title">${this.dict.welcomeTitle}</h2>
                <p>${this.dict.welcomeDesc}</p>
                <h3>${this.dict.privacyTitle}</h3>
                <p>${this.dict.privacyDesc}</p>
                <button @click=${()=>this.dispatchEvent(new CustomEvent(`onboard-complete`))}>
                    ${this.dict.getStarted}
                </button>
            </div>
        `}};K([j({type:Object})],ds.prototype,`dict`,void 0),ds=K([A(`onboarding-modal`)],ds);function ec(e){return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[\u064b-\u065f\u0670\u0640]/g,``).replace(/[\u0622\u0623\u0625\u0671]/g,`ا`).replace(/ة/g,`ه`).replace(/ى/g,`ي`).replace(/ؤ/g,`و`).replace(/ئ/g,`ي`).toLowerCase().replace(/[^a-z0-9\u0621-\u064a]/g,``).replace(/aa/g,`a`).replace(/ee/g,`i`).replace(/oo|ou/g,`u`).replace(/y/g,`i`).replace(/([a-z])\1+/g,`$1`)}function tc(e,t){let n=ec(t);return!n||ec(e.en).includes(n)||ec(e.ar).includes(n)}var nc=.25,rc=.6,Y=class extends k{constructor(...e){super(...e),this.reciters=[],this.arabicFirst=!1,this.locale=`en`,this.heading=``,this.closeLabel=``,this.searchLabel=``,this.noResult=``,this.query=``,this.drag=null,this.dy=0,this.onClosed=()=>{this.query=``,this.dialog.style.transform=``,this.dialog.style.transition=``},this.pullStart=e=>{e.target.closest(`button`)||(this.drag={y:e.clientY,t:e.timeStamp,id:e.pointerId},this.dy=0,e.currentTarget.setPointerCapture(e.pointerId),this.dialog.style.transition=`none`)},this.pullMove=e=>{this.drag&&e.pointerId===this.drag.id&&(this.dy=Math.max(0,e.clientY-this.drag.y),this.dialog.style.transform=`translateY(${this.dy}px)`)},this.pullEnd=e=>{if(!this.drag||e.pointerId!==this.drag.id)return;let t=this.dy/Math.max(1,e.timeStamp-this.drag.t);this.drag=null;let n=this.dy>this.dialog.offsetHeight*nc||this.dy>20&&t>rc,r=matchMedia(`(prefers-reduced-motion: reduce)`).matches;this.dialog.style.transition=r?`none`:`transform 0.2s ease-out`,n?(this.dialog.style.transform=`translateY(100%)`,setTimeout(()=>this.dialog.close(),r?0:200)):this.dialog.style.transform=``}}static{this.styles=o`
        dialog {
            background: #0b0f17;
            color: #f0f6fc;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-bottom: none;
            border-radius: 20px 20px 0 0;
            padding: 0;
            margin: auto auto 0;
            width: min(100vw, 520px);
            max-width: 100vw;
            /* a fixed height, so the sheet does not jump while the search narrows the list */
            height: min(85dvh, 720px);
            max-height: min(85dvh, 720px);
            box-sizing: border-box;
        }

        dialog[open] {
            animation: rise 0.22s ease-out;
        }

        @keyframes rise {
            from {
                transform: translateY(100%);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            dialog[open] {
                animation: none;
            }
        }

        dialog::backdrop {
            background: rgba(2, 4, 10, 0.8);
        }

        .box {
            display: flex;
            flex-direction: column;
            height: 100%;
        }

        /* the part that can be pulled: the grab line and the title bar */
        .pull {
            touch-action: none;
            cursor: grab;
            user-select: none;
        }

        .grip {
            display: flex;
            justify-content: center;
            padding: 10px 0 4px;
        }

        .grip span {
            width: 40px;
            height: 5px;
            border-radius: 3px;
            background: rgba(255, 255, 255, 0.3);
        }

        header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 4px 20px 12px;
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

        button:focus-visible,
        input:focus-visible {
            outline: 2px solid #0077ff;
            outline-offset: 2px;
        }

        .search {
            padding: 0 20px 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        input {
            width: 100%;
            box-sizing: border-box;
            min-height: 44px;
            padding: 0 14px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.15);
            background: rgba(255, 255, 255, 0.05);
            color: inherit;
            font: inherit;
        }

        ol {
            margin: 0;
            padding: 8px 20px calc(20px + env(safe-area-inset-bottom, 0px));
            list-style: none;
            overflow-y: auto;
            overscroll-behavior: contain;
        }

        li {
            display: flex;
            flex-direction: column;
            gap: 2px;
            padding: 10px 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.06);
            text-align: start;
        }

        .main {
            font-size: 0.95rem;
        }

        .other {
            font-size: 0.8rem;
            color: #9ca3af;
        }

        .empty {
            padding: 16px 0;
            color: #9ca3af;
            text-align: center;
        }
    `}connectedCallback(){super.connectedCallback(),B.registerBackButton(()=>this.dialog?.open?(this.dialog.close(),!0):!1)}open(){this.dialog.open||this.dialog.showModal()}render(){let e=[...this.reciters].sort((e,t)=>(this.arabicFirst?e.ar:e.en).localeCompare(this.arabicFirst?t.ar:t.en,this.locale)).filter(e=>tc(e,this.query));return C`
            <dialog aria-labelledby="title" @close=${this.onClosed}
                    @click=${e=>e.target===this.dialog&&this.dialog.close()}>
                <div class="box">
                    <div class="pull" id="pull" @pointerdown=${this.pullStart} @pointermove=${this.pullMove}
                         @pointerup=${this.pullEnd} @pointercancel=${this.pullEnd}>
                        <div class="grip" aria-hidden="true"><span></span></div>
                        <header>
                            <h2 id="title">${this.heading} (${this.reciters.length})</h2>
                            <button @click=${()=>this.dialog.close()}>${this.closeLabel}</button>
                        </header>
                    </div>
                    <div class="search">
                        <input id="search" type="search" .value=${this.query} placeholder=${this.searchLabel}
                               aria-label=${this.searchLabel} autocomplete="off" spellcheck="false"
                               @input=${e=>this.query=e.target.value}>
                    </div>
                    <ol>${e.map(e=>C`
                        <li>
                            <span class="main" lang=${this.arabicFirst?`ar`:`en`}><bdi>${this.arabicFirst?e.ar:e.en}</bdi></span>
                            <span class="other" lang=${this.arabicFirst?`en`:`ar`}><bdi>${this.arabicFirst?e.en:e.ar}</bdi></span>
                        </li>`)}
                    </ol>
                    ${e.length?``:C`<p class="empty" id="no-result">${this.noResult}</p>`}
                </div>
            </dialog>
        `}};K([j({type:Array})],Y.prototype,`reciters`,void 0),K([j({type:Boolean})],Y.prototype,`arabicFirst`,void 0),K([j()],Y.prototype,`locale`,void 0),K([j()],Y.prototype,`heading`,void 0),K([j()],Y.prototype,`closeLabel`,void 0),K([j()],Y.prototype,`searchLabel`,void 0),K([j()],Y.prototype,`noResult`,void 0),K([M()],Y.prototype,`query`,void 0),K([nr(`dialog`)],Y.prototype,`dialog`,void 0),Y=K([A(`reciter-list`)],Y);var X=class extends k{constructor(...e){super(...e),this.state=`idle`,this.text=``}static{this.styles=o`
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
    `}render(){return C`
            <div class="pill ${this.state}">
                <div class="dot"></div>
                <span>${this.text}</span>
            </div>
        `}};K([j()],X.prototype,`state`,void 0),K([j()],X.prototype,`text`,void 0),X=K([A(`status-pill`)],X);function ic(e,t){let n=new DataView(new ArrayBuffer(44+e.length*2)),r=(e,t)=>{for(let r=0;r<t.length;r++)n.setUint8(e+r,t.charCodeAt(r))};r(0,`RIFF`),n.setUint32(4,36+e.length*2,!0),r(8,`WAVEfmt `),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,t,!0),n.setUint32(28,t*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),r(36,`data`),n.setUint32(40,e.length*2,!0);for(let t=0;t<e.length;t++){let r=Math.max(-1,Math.min(1,e[t]));n.setInt16(44+t*2,Math.round(r<0?r*32768:r*32767),!0)}return new Blob([n],{type:`audio/wav`})}var ac=e=>e?`ON`:`off`,Z=class extends k{constructor(...e){super(...e),this.listen=null,this.answer=``,this.threshold=0,this.lead=0,this.save=()=>{if(!this.listen)return;let e=URL.createObjectURL(ic(this.listen.audio,V)),t=document.createElement(`a`);t.href=e,t.download=`qari-heard-${new Date().toISOString().replace(/[:.]/g,`-`)}.wav`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),1e4)}}static{this.styles=o`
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
    `}get report(){let e=this.listen;if(!e)return`debug mode: listen once to see the numbers`;let t=e.result,n=t.ranked[0]?.score??0,r=t.ranked[1]?.score??0,i=t.ranked[0]?.limit??this.threshold;return[`answer: ${this.answer}`,...t.ranked.map((e,t)=>`${t+1}. ${e.reciter.id} ${e.score.toFixed(3)}`),`lead: ${(n-r).toFixed(3)} (name needs score ${i} and lead ${this.lead})`,`loudness (rms): ${t.rms.toFixed(5)} (quiet under ${U.quietRms})`,`steadiness (loud/soft, voice band): ${t.steadiness.toFixed(2)} (steady noise under ${U.steadyRatio})`,`too loud (samples at full scale): ${(t.clipped*100).toFixed(2)} % (hint from ${U.loudHint*100} %, no name from ${U.loudNoName*100} %)`,`microphone: ${e.micRate} Hz, heard ${(e.audio.length/V).toFixed(1)} s`,`browser cleaning: ${e.mic?`echo ${ac(e.mic.echoCancellation)}, noise ${ac(e.mic.noiseSuppression)}, gain ${ac(e.mic.autoGainControl)}${e.mic.askedAgain?` (the browser ignored the first request: asked again)`:``}`:`unknown`}`,`version: 0.10.1, ${navigator.userAgent}`].join(`
`)}render(){return C`
            <b>debug</b>
            <pre id="report" style="margin:4px 0 0;white-space:pre-wrap;word-break:break-word">${this.report}</pre>
            ${this.listen?C`<button id="save-heard" @click=${this.save}>Save what I heard (WAV)</button>`:``}
        `}};K([j({attribute:!1})],Z.prototype,`listen`,void 0),K([j()],Z.prototype,`answer`,void 0),K([j()],Z.prototype,`threshold`,void 0),K([j()],Z.prototype,`lead`,void 0),Z=K([A(`debug-panel`)],Z);var oc=class extends k{constructor(...e){super(...e),this.dict={},this.show=!1,this.deferredPrompt=null,this.KEY=`qari_install_dismissed`,this.COOLDOWN=6048e5,this.handlePrompt=e=>{e.preventDefault(),this.deferredPrompt=e;let t=localStorage.getItem(this.KEY);t&&Date.now()-parseInt(t)<this.COOLDOWN||(this.show=!0)}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`beforeinstallprompt`,this.handlePrompt)}disconnectedCallback(){window.removeEventListener(`beforeinstallprompt`,this.handlePrompt)}async onInstall(){if(!this.deferredPrompt)return;this.show=!1,await this.deferredPrompt.prompt();let{outcome:e}=await this.deferredPrompt.userChoice;e===`accepted`&&localStorage.setItem(this.KEY,Date.now().toString()),this.deferredPrompt=null}onDismiss(){this.show=!1,localStorage.setItem(this.KEY,Date.now().toString())}render(){return this.show?C`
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
        `:C``}};K([j({type:Object})],oc.prototype,`dict`,void 0),K([M()],oc.prototype,`show`,void 0),oc=K([A(`pwa-install-banner`)],oc);function sc(e,t,n){return[{reciter:t,certainty:e.find(e=>e.reciter.id===t.id)?.certainty===`found`?`found`:n},...e.filter(e=>e.reciter.id!==t.id)]}var cc=`qari_has_onboarded`,lc=`‌`,uc=`https://github.com/Open-Waqf/qari`,dc=`${uc}/blob/develop/PRIVACY.md`,el=[`ar`,`fr`,`es`,`id`,`ur`,`tr`,`bn`,`fa`],tl=(e,t)=>`https://www.mp3quran.net/${el.includes(t)?t:`eng`}/${e}`,nl=new URLSearchParams(location.search).get(`debug`)===`1`;function rl(){let e=navigator.connection;return!!e&&(e.saveData===!0||e.type===`cellular`||/(^|-)(2g|3g)$/.test(e.effectiveType??``))}var Q=class extends k{constructor(...e){super(...e),this.t=I.t,this.phase=`idle`,this.progress=0,this.match=null,this.copied=!1,this.found=[],this.reciters=[],this.errorMsg=``,this.errorHint=``,this.download=null,this.showOnboard=!localStorage.getItem(cc),this.lastListen=null,this.micCleaned=!1,this.run=0,this.onLangChange=()=>{this.t=I.t},this.onAppState=e=>{e.detail.isActive||this.stop()},this.listen=async()=>{if(this.busy)return;let e=++this.run;this.errorMsg=``,this.errorHint=``,this.match=null,this.progress=0,this.phase=G.ready?`listening`:`loading`;try{let t=await G.listen(t=>{e===this.run&&(this.progress=t,this.phase=t>=1?`thinking`:`listening`)});if(e!==this.run)return;if(this.lastListen=G.last,this.micCleaned=is(W.micInfo),t.match){let e=t.match;this.match=e,this.found=sc(this.found,e,`found`),this.phase=`match`,B.hapticSuccess()}else t.maybe?(this.match=t.maybe,this.found=sc(this.found,t.maybe,`maybe`),this.phase=`maybe`):this.phase=t.tooLoud?`loud`:t.noVoice?`quiet`:t.unsure?`unsure`:`nomatch`}catch(t){if(e!==this.run)return;if(t instanceof as){this.phase=`idle`;return}let n=this.t,r=t?.name;r===`NotAllowedError`||r===`SecurityError`?[this.errorMsg,this.errorHint]=[n.micDenied,n.micDeniedHint]:t instanceof os?[this.errorMsg,this.errorHint]=[n.downloadFailed,n.downloadFailedHint]:t instanceof ss||r===`NotFoundError`||r===`NotReadableError`?[this.errorMsg,this.errorHint]=[n.noAudio,n.noAudioHint]:[this.errorMsg,this.errorHint]=[n.errorGeneric,``],this.download=null,this.phase=`error`}},this.share=async()=>{if(!this.match)return;let e=this.t,t=this.nameOf(this.match),n=(this.phase===`maybe`?e.shareMaybe:e.shareFound).replace(`{name}`,t);await B.share(n,or.origin+P(I.currentLang))===`copied`&&(this.copied=!0,setTimeout(()=>this.copied=!1,2e3))},this.stop=()=>{this.busy&&(this.run++,G.cancel(),this.phase=`idle`)},this.finishOnboarding=()=>{localStorage.setItem(cc,`true`),this.showOnboard=!1},this.nameOf=e=>F(I.currentLang)?e.ar:e.en}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(N.LANG_CHANGE,this.onLangChange),window.addEventListener(N.APP_STATE_CHANGE,this.onAppState),G.onDownload=e=>this.download=e,G.keepLast=nl,G.loadReciters().then(e=>this.reciters=e).catch(()=>void 0),B.isWeb&&rl()||setTimeout(()=>void G.load().catch(()=>void 0),300)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(N.LANG_CHANGE,this.onLangChange),window.removeEventListener(N.APP_STATE_CHANGE,this.onAppState),this.stop()}get busy(){return this.phase===`loading`||this.phase===`listening`||this.phase===`thinking`}view(){let e=this.t;switch(this.phase){case`loading`:return this.download===null?{ring:`busy`,heading:e.loading,detail:``,pill:`listening`,pillText:e.loading,hint:e.holdNear}:{ring:`busy`,heading:e.loading,detail:`${Math.round(this.download*100)} %`,pill:`listening`,pillText:e.loading,hint:e.firstDownload.replace(`{mb}`,String(G.downloadMb))};case`listening`:{let t=Math.max(1,Math.ceil((1-this.progress)*U.listenSeconds));return{ring:`listening`,heading:e.listening,detail:`${t} ${e.secondsLeft}`,pill:`listening`,pillText:e.listening,hint:e.holdNear}}case`thinking`:return{ring:`busy`,heading:e.thinking,detail:``,pill:`listening`,pillText:e.thinking,hint:``};case`match`:return{ring:`match`,heading:this.match?this.nameOf(this.match):``,detail:``,pill:`match`,pillText:e.matchFound,hint:``};case`maybe`:return{ring:`maybe`,heading:this.match?this.nameOf(this.match):``,detail:e.maybe,pill:`quiet`,pillText:e.maybe,hint:e.unsureHint};case`unsure`:return{ring:`miss`,heading:e.unsure,detail:``,pill:`idle`,pillText:e.unsure,hint:e.unsureHint};case`nomatch`:return{ring:`miss`,heading:e.notInList,detail:``,pill:`idle`,pillText:e.notInList,hint:e.notInListHint};case`quiet`:return{ring:`miss`,heading:e.noVoice,detail:``,pill:`quiet`,pillText:e.noVoice,hint:e.noVoiceHint};case`loud`:return{ring:`miss`,heading:e.tooLoud,detail:``,pill:`quiet`,pillText:e.tooLoud,hint:e.tooLoudHint};case`error`:return{ring:`miss`,heading:this.errorMsg,detail:``,pill:`quiet`,pillText:this.errorMsg,hint:this.errorHint};default:return{ring:`idle`,heading:e.ready,detail:``,pill:`idle`,pillText:e.ready,hint:e.holdNear}}}render(){let e=this.t,t=this.view(),n=this.phase!==`idle`;return C`
            <onboarding-modal .dict=${e} ?hidden=${!this.showOnboard}
                              @onboard-complete=${this.finishOnboarding}></onboarding-modal>

            <div class="app-layout">
                <header class="app-header">
                    <div class="top-nav">
                        <select id="lang-select" class="lang-select" aria-label=${e.language}
                                @change=${e=>I.set(e.target.value)}>
                            ${rr.map(e=>C`
                                <option value=${e} ?selected=${e===I.currentLang}>${ir[e]}</option>`)}
                        </select>
                    </div>

                    <div class="header-content">
                        <h1 class="logo-title">
                            <span>${e.appTitle}</span>${F(I.currentLang)?lc:``}<span class="accent">${e.appAccent}</span>
                        </h1>
                        <p class="subtitle">${e.subtitle}</p>
                    </div>
                </header>

                <main class="stage">
                    <div class="orb-container">
                        <div class="halo-layer">
                            <halo-visualizer .active=${this.busy}></halo-visualizer>
                        </div>
                        <div class="ring-layer">
                            <listen-ring id="listen-ring" .mode=${t.ring} .progress=${this.progress}
                                         .heading=${t.heading} .detail=${t.detail}></listen-ring>
                        </div>
                    </div>

                    <div class="pill-container">
                        <status-pill id="status-pill" .state=${t.pill} .text=${t.pillText}></status-pill>
                    </div>
                    <div id="hint" class="hint">
                        ${t.hint}
                        ${this.match&&(this.phase===`match`||this.phase===`maybe`)?C`
                            <div id="result-actions" class="result-actions">
                                ${this.match.page?C`
                                    <a id="hear-more" class="chip" href=${tl(this.match.page,I.currentLang)}
                                       target="_blank" rel="noopener">${e.hearMore}</a>`:``}
                                <button id="share-btn" class="chip" @click=${this.share}>${this.copied?e.copied:e.share}</button>
                            </div>`:``}
                    </div>
                    ${this.micCleaned&&!this.busy&&this.phase!==`match`?C`<p id="mic-cleaned" class="hint">${e.micCleaned}</p>`:``}
                </main>

                <footer class="app-footer">
                    ${this.busy?C`
                        <button id="stop-btn" class="secondary-btn tall" @click=${this.stop}>${e.stopBtn}</button>
                    `:C`
                        <button id="listen-btn" class="primary-btn" @click=${this.listen}>
                            ${n?e.againBtn:e.listenBtn}
                        </button>
                    `}

                    <button id="reciters-btn" class="text-btn wide" ?hidden=${!this.reciters.length}
                            @click=${()=>this.reciterList.open()}>
                        ${e.knownReciters} (${this.reciters.length})
                    </button>

                    <match-history id="match-history" ?hidden=${!this.found.length}
                                   .heading=${e.historyTitle} .maybeLabel=${e.maybeTag}
                                   .rows=${this.found.map(e=>({name:this.nameOf(e.reciter),certainty:e.certainty}))}></match-history>

                    <p class="version-line">
                        <span id="version">v${`0.10.1`} ·</span>
                        <a id="privacy-link" href=${dc} target="_blank" rel="noopener">${e.privacy}</a> ·
                        <a id="source-link" href=${uc} target="_blank" rel="noopener">${e.source}</a>
                        ${io()?C`<span id="play-link-item"> ·
                            <a id="play-link" href=${ro} target="_blank" rel="noopener">${e.getOnPlay}</a></span>`:``}
                    </p>
                    ${nl?C`
                        <debug-panel id="debug-panel" .listen=${this.lastListen} .answer=${`${this.phase}: ${t.pillText}`}
                                     .threshold=${G.threshold} .lead=${G.lead}></debug-panel>`:``}
                    <pwa-install-banner .dict=${e}></pwa-install-banner>
                </footer>
            </div>

            <reciter-list .heading=${e.knownReciters} .closeLabel=${e.close} .searchLabel=${e.searchReciter}
                          .noResult=${e.noReciterFound} .reciters=${this.reciters}
                          .arabicFirst=${F(I.currentLang)} .locale=${I.currentLang}></reciter-list>

            <div id="pwa-toast" class="pwa-toast" role="status">
                <span class="message">${e.newUpdate}</span>
                <div class="actions">
                    <button id="pwa-refresh" class="primary-btn">${e.refresh}</button>
                    <button id="pwa-close" class="secondary-btn">${e.dismiss}</button>
                </div>
            </div>
        `}};K([M()],Q.prototype,`t`,void 0),K([M()],Q.prototype,`phase`,void 0),K([M()],Q.prototype,`progress`,void 0),K([M()],Q.prototype,`match`,void 0),K([M()],Q.prototype,`copied`,void 0),K([M()],Q.prototype,`found`,void 0),K([M()],Q.prototype,`reciters`,void 0),K([M()],Q.prototype,`errorMsg`,void 0),K([M()],Q.prototype,`errorHint`,void 0),K([M()],Q.prototype,`download`,void 0),K([M()],Q.prototype,`showOnboard`,void 0),K([M()],Q.prototype,`lastListen`,void 0),K([M()],Q.prototype,`micCleaned`,void 0),K([nr(`reciter-list`)],Q.prototype,`reciterList`,void 0),Q=K([A(`qari-app`)],Q);var il=dr(location.pathname),al=B.isWeb&&!!il&&il!==I.currentLang;al&&location.replace(P(I.currentLang)+location.search+location.hash);var $=document.getElementById(`about`);if($&&B.isNative)$.remove();else if($&&!al){let e=async()=>{let e=I.currentLang;if($.hidden=$.lang!==e,$.hidden)try{let t=await fetch(P(e));if(!t.ok)return;let n=new DOMParser().parseFromString(await t.text(),`text/html`).getElementById(`about`);if(!n||n.lang!==e||I.currentLang!==e)return;$.innerHTML=n.innerHTML,$.lang=e,$.hidden=!1}catch{}};window.addEventListener(N.LANG_CHANGE,e),e()}if(B.isWeb){let e=function(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await da(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[]).then(({Workbox:e})=>new e(`/sw.js`,{scope:`/`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`/sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}({onNeedRefresh(){document.getElementById(`pwa-toast`)?.classList.add(`show`)}});document.addEventListener(`click`,t=>{let n=t.target;n.closest(`#pwa-refresh`)&&e(!0),n.closest(`#pwa-close`)&&document.getElementById(`pwa-toast`)?.classList.remove(`show`)})}else(async function(){if(!(`serviceWorker`in navigator))return;let e=await navigator.serviceWorker.getRegistrations();e.length&&(await Promise.all(e.map(e=>e.unregister())),`caches`in window&&await Promise.all((await caches.keys()).map(e=>caches.delete(e))),sessionStorage.getItem(`sw_purged_once`)||(sessionStorage.setItem(`sw_purged_once`,`1`),location.reload()))})();for(let e of[`qari_noise_floor`,`qari_debug_mode`])localStorage.removeItem(e);var ol=document.querySelector(`#app`);ol&&!ol.querySelector(`qari-app`)&&ol.appendChild(document.createElement(`qari-app`));export{ia as n,ri as r,ra as t};