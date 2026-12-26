function e(e,t,a,o){var n,i=arguments.length,r=i<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,a):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,a,o);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(i<3?n(r):i>3?n(t,a,r):n(t,a))||r);return i>3&&r&&Object.defineProperty(t,a,r),r}console.groupCollapsed("%c❄️ SNOWSURE CARD%cv1.2.2","color: orange; font-weight: bold; background: black; padding: 2px 4px; border-radius: 2px 0 0 2px;","color: white; font-weight: bold; background: dimgray; padding: 2px 4px; border-radius: 0 2px 2px 0;"),console.info("A Lovelace card for SnowSure ski resort conditions and snow forecasts."),console.info("Github:  https://github.com/timmaurice/snowsure.git"),console.info("Sponsor: https://buymeacoffee.com/timmaurice"),console.groupEnd(),"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,a=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o=Symbol(),n=new WeakMap;let i=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(a&&void 0===e){const a=void 0!==t&&1===t.length;a&&(e=n.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&n.set(t,e))}return e}toString(){return this.cssText}};const r=e=>new i("string"==typeof e?e:e+"",void 0,o),s=(e,...t)=>{const a=1===e.length?e[0]:t.reduce((t,a,o)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+e[o+1],e[0]);return new i(a,e,o)},l=a?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const a of e.cssRules)t+=a.cssText;return r(t)})(e):e,{is:c,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:u,getPrototypeOf:m}=Object,f=globalThis,g=f.trustedTypes,b=g?g.emptyScript:"",_=f.reactiveElementPolyfillSupport,w=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?b:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let a=e;switch(t){case Boolean:a=null!==e;break;case Number:a=null===e?null:Number(e);break;case Object:case Array:try{a=JSON.parse(e)}catch(e){a=null}}return a}},y=(e,t)=>!c(e,t),x={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let C=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=x){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const a=Symbol(),o=this.getPropertyDescriptor(e,a,t);void 0!==o&&d(this.prototype,e,o)}}static getPropertyDescriptor(e,t,a){const{get:o,set:n}=h(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:o,set(t){const i=o?.call(this);n?.call(this,t),this.requestUpdate(e,i,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??x}static _$Ei(){if(this.hasOwnProperty(w("elementProperties")))return;const e=m(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(w("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(w("properties"))){const e=this.properties,t=[...p(e),...u(e)];for(const a of t)this.createProperty(a,e[a])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,a]of t)this.elementProperties.set(e,a)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const a=this._$Eu(e,t);void 0!==a&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const a=new Set(e.flat(1/0).reverse());for(const e of a)t.unshift(l(e))}else void 0!==e&&t.push(l(e));return t}static _$Eu(e,t){const a=t.attribute;return!1===a?void 0:"string"==typeof a?a:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,o)=>{if(a)e.adoptedStyleSheets=o.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const a of o){const o=document.createElement("style"),n=t.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=a.cssText,e.appendChild(o)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){const a=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,a);if(void 0!==o&&!0===a.reflect){const n=(void 0!==a.converter?.toAttribute?a.converter:v).toAttribute(t,a.type);this._$Em=e,null==n?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(e,t){const a=this.constructor,o=a._$Eh.get(e);if(void 0!==o&&this._$Em!==o){const e=a.getPropertyOptions(o),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=o;const i=n.fromAttribute(t,e.type);this[o]=i??this._$Ej?.get(o)??i,this._$Em=null}}requestUpdate(e,t,a,o=!1,n){if(void 0!==e){const i=this.constructor;if(!1===o&&(n=this[e]),a??=i.getPropertyOptions(e),!((a.hasChanged??y)(n,t)||a.useDefault&&a.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(i._$Eu(e,a))))return;this.C(e,t,a)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:o,wrapped:n},i){a&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,i??t??this[e]),!0!==n||void 0!==i)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),!0===o&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,a]of e){const{wrapped:e}=a,o=this[t];!0!==e||this._$AL.has(t)||void 0===o||this.C(t,void 0,a,o)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};C.elementStyles=[],C.shadowRootOptions={mode:"open"},C[w("elementProperties")]=new Map,C[w("finalized")]=new Map,_?.({ReactiveElement:C}),(f.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $=globalThis,k=e=>e,S=$.trustedTypes,z=S?S.createPolicy("lit-html",{createHTML:e=>e}):void 0,A="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+M,T=`<${E}>`,L=document,P=()=>L.createComment(""),D=e=>null===e||"object"!=typeof e&&"function"!=typeof e,O=Array.isArray,B="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,j=/>/g,U=RegExp(`>|${B}(?:([^\\s"'>=/]+)(${B}*=${B}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),W=/'/g,H=/"/g,F=/^(?:script|style|textarea|title)$/i,I=e=>(t,...a)=>({_$litType$:e,strings:t,values:a}),K=I(1),q=I(2),G=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),Z=new WeakMap,X=L.createTreeWalker(L,129);function Y(e,t){if(!O(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==z?z.createHTML(t):t}class J{constructor({strings:e,_$litType$:t},a){let o;this.parts=[];let n=0,i=0;const r=e.length-1,s=this.parts,[l,c]=((e,t)=>{const a=e.length-1,o=[];let n,i=2===t?"<svg>":3===t?"<math>":"",r=N;for(let t=0;t<a;t++){const a=e[t];let s,l,c=-1,d=0;for(;d<a.length&&(r.lastIndex=d,l=r.exec(a),null!==l);)d=r.lastIndex,r===N?"!--"===l[1]?r=R:void 0!==l[1]?r=j:void 0!==l[2]?(F.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=U):void 0!==l[3]&&(r=U):r===U?">"===l[0]?(r=n??N,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,s=l[1],r=void 0===l[3]?U:'"'===l[3]?H:W):r===H||r===W?r=U:r===R||r===j?r=N:(r=U,n=void 0);const h=r===U&&e[t+1].startsWith("/>")?" ":"";i+=r===N?a+T:c>=0?(o.push(s),a.slice(0,c)+A+a.slice(c)+M+h):a+M+(-2===c?t:h)}return[Y(e,i+(e[a]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),o]})(e,t);if(this.el=J.createElement(l,a),X.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(o=X.nextNode())&&s.length<r;){if(1===o.nodeType){if(o.hasAttributes())for(const e of o.getAttributeNames())if(e.endsWith(A)){const t=c[i++],a=o.getAttribute(e).split(M),r=/([.?@])?(.*)/.exec(t);s.push({type:1,index:n,name:r[2],strings:a,ctor:"."===r[1]?oe:"?"===r[1]?ne:"@"===r[1]?ie:ae}),o.removeAttribute(e)}else e.startsWith(M)&&(s.push({type:6,index:n}),o.removeAttribute(e));if(F.test(o.tagName)){const e=o.textContent.split(M),t=e.length-1;if(t>0){o.textContent=S?S.emptyScript:"";for(let a=0;a<t;a++)o.append(e[a],P()),X.nextNode(),s.push({type:2,index:++n});o.append(e[t],P())}}}else if(8===o.nodeType)if(o.data===E)s.push({type:2,index:n});else{let e=-1;for(;-1!==(e=o.data.indexOf(M,e+1));)s.push({type:7,index:n}),e+=M.length-1}n++}}static createElement(e,t){const a=L.createElement("template");return a.innerHTML=e,a}}function Q(e,t,a=e,o){if(t===G)return t;let n=void 0!==o?a._$Co?.[o]:a._$Cl;const i=D(t)?void 0:t._$litDirective$;return n?.constructor!==i&&(n?._$AO?.(!1),void 0===i?n=void 0:(n=new i(e),n._$AT(e,a,o)),void 0!==o?(a._$Co??=[])[o]=n:a._$Cl=n),void 0!==n&&(t=Q(e,n._$AS(e,t.values),n,o)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:a}=this._$AD,o=(e?.creationScope??L).importNode(t,!0);X.currentNode=o;let n=X.nextNode(),i=0,r=0,s=a[0];for(;void 0!==s;){if(i===s.index){let t;2===s.type?t=new te(n,n.nextSibling,this,e):1===s.type?t=new s.ctor(n,s.name,s.strings,this,e):6===s.type&&(t=new re(n,this,e)),this._$AV.push(t),s=a[++r]}i!==s?.index&&(n=X.nextNode(),i++)}return X.currentNode=L,o}p(e){let t=0;for(const a of this._$AV)void 0!==a&&(void 0!==a.strings?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,a,o){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),D(e)?e===V||null==e||""===e?(this._$AH!==V&&this._$AR(),this._$AH=V):e!==this._$AH&&e!==G&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>O(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==V&&D(this._$AH)?this._$AA.nextSibling.data=e:this.T(L.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:a}=e,o="number"==typeof a?this._$AC(e):(void 0===a.el&&(a.el=J.createElement(Y(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===o)this._$AH.p(t);else{const e=new ee(o,this),a=e.u(this.options);e.p(t),this.T(a),this._$AH=e}}_$AC(e){let t=Z.get(e.strings);return void 0===t&&Z.set(e.strings,t=new J(e)),t}k(e){O(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let a,o=0;for(const n of e)o===t.length?t.push(a=new te(this.O(P()),this.O(P()),this,this.options)):a=t[o],a._$AI(n),o++;o<t.length&&(this._$AR(a&&a._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ae{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,o,n){this.type=1,this._$AH=V,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=n,a.length>2||""!==a[0]||""!==a[1]?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=V}_$AI(e,t=this,a,o){const n=this.strings;let i=!1;if(void 0===n)e=Q(this,e,t,0),i=!D(e)||e!==this._$AH&&e!==G,i&&(this._$AH=e);else{const o=e;let r,s;for(e=n[0],r=0;r<n.length-1;r++)s=Q(this,o[a+r],t,r),s===G&&(s=this._$AH[r]),i||=!D(s)||s!==this._$AH[r],s===V?e=V:e!==V&&(e+=(s??"")+n[r+1]),this._$AH[r]=s}i&&!o&&this.j(e)}j(e){e===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class oe extends ae{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===V?void 0:e}}class ne extends ae{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==V)}}class ie extends ae{constructor(e,t,a,o,n){super(e,t,a,o,n),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??V)===G)return;const a=this._$AH,o=e===V&&a!==V||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,n=e!==V&&(a===V||o);o&&this.element.removeEventListener(this.name,this,a),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class re{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}}const se={I:te},le=$.litHtmlPolyfillSupport;le?.(J,te),($.litHtmlVersions??=[]).push("3.3.3");const ce=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let de=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,a)=>{const o=a?.renderBefore??t;let n=o._$litPart$;if(void 0===n){const e=a?.renderBefore??null;o._$litPart$=n=new te(t.insertBefore(P(),e),e,void 0,a??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}};de._$litElement$=!0,de.finalized=!0,ce.litElementHydrateSupport?.({LitElement:de});const he=ce.litElementPolyfillSupport;he?.({LitElement:de}),(ce.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pe={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:y},ue=(e=pe,t,a)=>{const{kind:o,metadata:n}=a;let i=globalThis.litPropertyMetadata.get(n);if(void 0===i&&globalThis.litPropertyMetadata.set(n,i=new Map),"setter"===o&&((e=Object.create(e)).wrapped=!0),i.set(a.name,e),"accessor"===o){const{name:o}=a;return{set(a){const n=t.get.call(this);t.set.call(this,a),this.requestUpdate(o,n,e,!0,a)},init(t){return void 0!==t&&this.C(o,void 0,e,t),t}}}if("setter"===o){const{name:o}=a;return function(a){const n=this[o];t.call(this,a),this.requestUpdate(o,n,e,!0,a)}}throw Error("Unsupported decorator location: "+o)};function me(e){return(t,a)=>"object"==typeof a?ue(e,t,a):((e,t,a)=>{const o=t.hasOwnProperty(a);return t.constructor.createProperty(a,e),o?Object.getOwnPropertyDescriptor(t,a):void 0})(e,t,a)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function fe(e){return me({...e,state:!0,attribute:!1})}const ge="snowsure-card",be=`${ge}-editor`,_e=["base","mid","summit"],we=["depth_base","depth_mid","depth_summit","snowfall_24h","snowfall_7d","snowfall_season","forecast_7d","runs_open","lifts_open","temperature_base","temperature_summit","snow_quality"],ve=["depth_base","depth_summit","snowfall_24h","snowfall_7d","snowfall_season","snow_quality","runs_open","lifts_open"],ye={compact:!1,show_score:!0,show_image:!0,show_weather:!0,show_mountain:!0,show_stats:!0,show_forecast:!0,forecast_days:7,show_avalanche:!0,show_webcams:!0};function xe(e){const t={...e};for(const[e,a]of Object.entries(ye))t[e]===a&&delete t[e];return((e,t)=>Array.isArray(e)&&e.length===t.length&&e.every((e,a)=>e===t[a]))(t.stats,ve)&&delete t.stats,""===t.title&&delete t.title,""===t.device&&delete t.device,t}const Ce="snowsure";function $e(e,t){const a={byKey:{},webcams:[],trailMaps:[]};if(!t)return a;for(const[o,n]of Object.entries(e.entities??{})){if(n.platform!==Ce||n.device_id!==t||!n.translation_key)continue;const i=e.states[o];i&&("webcam"===n.translation_key?a.webcams.push(i):"trail_map"===n.translation_key?a.trailMaps.push(i):a.byKey[n.translation_key]=i)}const o=e=>Number(e.attributes.position??0);return a.webcams.sort((e,t)=>o(e)-o(t)),a.trailMaps.sort((e,t)=>o(e)-o(t)),a}function ke(e,t=[]){const a=e?.entities??{},o=[...t.map(e=>a[e]).filter(e=>e?.platform===Ce),...Object.values(a).filter(e=>e.platform===Ce)].map(e=>e?.device_id).filter(e=>Boolean(e));return[...new Set(o)]}function Se(e){return Boolean(e)&&"unavailable"!==e.state&&"unknown"!==e.state}let ze;function Ae(e,t){const a=e.get("hass");return!a||!t||e.size>1||(a.entities!==t.entities||a.devices!==t.devices||a.locale!==t.locale||a.language!==t.language||function({entities:e}){return ze?.entities!==e&&(ze={entities:e,ids:Object.keys(e??{}).filter(t=>e[t].platform===Ce)}),ze.ids}(t).some(e=>a.states[e]!==t.states[e]))}const Me={en:{card:{open:"Open",closed:"Closed",score:"SnowSure score",depth_base:"Valley",depth_summit:"Summit",snowfall_24h:"New snow last 24h",snowfall_7d:"New snow last 7d",forecast_7d:"Forecast 7d",lifts_open:"Lifts open",forecast:"Snow forecast",avalanche:"Avalanche danger",avalanche_level:"Level {level}",avalanche_valid_until:"valid until {date}",avalanche_expired:"expired {date}, no newer bulletin yet",no_bulletin:"No current avalanche bulletin",sources:"Sources",select_resort:"Select a SnowSure resort in the card editor.",resort_not_found:"No SnowSure entities found for this device. Is the integration set up?",updated:"Updated {date}",runs_open:"Runs open",depth_mid:"Mid-mountain",snowfall_season:"Season",temperature_base:"Temp. valley",temperature_summit:"Temp. summit",snow_quality:"Snow quality",vs_average:"{pct}% of avg",season_opens:"Season opens {date}",valley:"Valley",summit:"Summit",band:{base:"Valley",mid:"Mid",summit:"Summit"},snowfall_at:"Snowfall at",temperatures_at:"Temperatures at {height}",today:"Today",trail_map:"Trail map",open_in_new_tab:"Open in new tab",look_left:"Look left",look_right:"Look right",panorama_overview:"Whole panorama: click or drag the frame",close:"Close",zoom_in:"Click to zoom in",zoom_out:"Click to zoom out",webcams:"Webcams",no_webcams:"No webcams",score_details:"What makes up the score",history:"History",score_part:{recent:"Recent snowfall",forecast:"Forecast",historic:"Season vs. history",seasonTotal:"Season-to-date snowfall",depth:"Base depth"},trend:{improving:"improving",stable:"stable",declining:"declining"},confidence:{low:"Low confidence",medium:"Medium confidence",high:"High confidence"},avalanche_levels:{1:"Low",2:"Moderate",3:"Considerable",4:"High",5:"Very high"},weather:{clear_sky:"Clear sky",mainly_clear:"Mainly clear",partly_cloudy:"Partly cloudy",overcast:"Overcast",fog:"Fog",depositing_rime_fog:"Rime fog",light_drizzle:"Light drizzle",moderate_drizzle:"Moderate drizzle",dense_drizzle:"Dense drizzle",light_freezing_drizzle:"Light freezing drizzle",dense_freezing_drizzle:"Dense freezing drizzle",slight_rain:"Slight rain",moderate_rain:"Moderate rain",heavy_rain:"Heavy rain",light_freezing_rain:"Light freezing rain",heavy_freezing_rain:"Heavy freezing rain",slight_snowfall:"Slight snowfall",moderate_snowfall:"Moderate snowfall",heavy_snowfall:"Heavy snowfall",snow_grains:"Snow grains",slight_rain_showers:"Slight rain showers",moderate_rain_showers:"Moderate rain showers",violent_rain_showers:"Violent rain showers",slight_snow_showers:"Slight snow showers",heavy_snow_showers:"Heavy snow showers",thunderstorm:"Thunderstorm",thunderstorm_with_slight_hail:"Thunderstorm with slight hail",thunderstorm_with_heavy_hail:"Thunderstorm with heavy hail"},rating_values:{superb:"Superb",excellent:"Excellent",good:"Good",solid:"Solid",fair:"Fair",poor:"Poor"},snow_quality_values:{powder:"Powder",packed:"Packed",dense:"Dense",icy:"Icy",wet:"Wet",spring:"Spring snow",dry_powder:"Dry powder",soft:"Soft",wind_affected:"Wind-affected",crust:"Crust",no_snow:"No snow"},freezing_level:"0 °C · {elevation}",freezing_max:"0 °C max. {elevation}",freezing_below:"0 °C below the valley",freezing_above:"0 °C above the summit",avalanche_old:"old report",no_bulletin_short:"no report",pick_day:"Tap a day to see it on the mountain",back_to_now:"Back to now",trend_more:"7-day forecast: {value} more than yesterday",trend_less:"7-day forecast: {value} less than yesterday",forecast_days:"in {days} days",bluebird:"Bluebird day",bluebird_after:"Bluebird day after {value} new snow",bluebird_today:"Bluebird today",bluebird_tomorrow:"Bluebird tomorrow"},editor:{device:"Resort",title:"Title (optional)",show_score:"Show SnowSure score",show_stats:"Show snow and lift figures",show_forecast:"Show snow forecast",forecast_days:"Forecast days",forecast_band:"Snowfall elevation",show_avalanche:"Show avalanche danger",stats:"Tiles",show_weather:"Show weather",show_webcams:"Show webcams",show_image:"Resort image as background",band_auto:"Automatic (SnowSure forecast point)",band_auto_named:"Automatic ({band})",section:{header:"Header, weather and mountain",stats:"Tiles",forecast:"Snow forecast",more:"Avalanches and webcams",webcams:"Webcams"},webcams_helper:"Which webcams the card shows is set in the integration options: Settings → Devices & services → SnowSure → Configure.",show_mountain:"Mountain with snow depth and 0 °C line",compact:"Compact: header and mountain only"},compare:{title:"Where to ski?",sort_snowfall:"New snow in the next {days} days",sort_score:"by SnowSure score",sort_depth:"by snow depth at the summit",empty:"No SnowSure resorts set up yet.",editor:{title:"Title (optional)",devices:"Ski resorts (empty: all)",sort:"Order",days:"Days of new snow",band:"Snowfall elevation",sort_snowfall:"New snow in the next days",sort_score:"SnowSure score",sort_depth:"Snow depth at the summit"},sort_snowfall_today:"New snow today"},launcher:{select:"Select a ski resort",not_found:"Ski resort not found",unavailable:"No data",editor:{name:"Name (optional)",show_name:"Show the name",stats:"Values",card:"Card in the dialog"}},outage:{title:"No data from SnowSure",rejected:"SnowSure is turning requests away right now.",unreachable:"SnowSure cannot be reached right now.",resort_gone:"SnowSure does not know this ski resort any more. Remove it and add it again.",retrying:"Home Assistant tries again on its own.",key_rejected:"SnowSure rejected the API key. Enter a new one under Settings > Devices & services."}},de:{card:{open:"Geöffnet",closed:"Geschlossen",score:"SnowSure-Score",depth_base:"Tal",depth_summit:"Berg",snowfall_24h:"Neuschnee letzte 24 h",snowfall_7d:"Neuschnee letzte 7 T",forecast_7d:"Prognose 7 T",lifts_open:"Lifte offen",forecast:"Schneeprognose",avalanche:"Lawinengefahr",avalanche_level:"Stufe {level}",avalanche_valid_until:"gültig bis {date}",avalanche_expired:"abgelaufen {date}, noch kein neuer Bericht",no_bulletin:"Kein aktueller Lawinenlagebericht",sources:"Quellen",select_resort:"Wähle im Karten-Editor ein SnowSure-Skigebiet.",resort_not_found:"Für dieses Gerät gibt es keine SnowSure-Entitäten. Ist die Integration eingerichtet?",updated:"Aktualisiert {date}",runs_open:"Pisten offen",depth_mid:"Mittelstation",snowfall_season:"Saison",temperature_base:"Temp. Tal",temperature_summit:"Temp. Berg",snow_quality:"Schneequalität",vs_average:"{pct} % vom Ø",season_opens:"Saisonstart {date}",valley:"Tal",summit:"Berg",band:{base:"Tal",mid:"Mitte",summit:"Berg"},snowfall_at:"Neuschnee auf",temperatures_at:"Temperaturen auf {height}",today:"Heute",trail_map:"Pistenplan",open_in_new_tab:"In neuem Tab öffnen",look_left:"Nach links",look_right:"Nach rechts",panorama_overview:"Ganzes Panorama: klicken oder den Rahmen ziehen",close:"Schließen",zoom_in:"Zum Vergrößern klicken",zoom_out:"Zum Verkleinern klicken",webcams:"Webcams",no_webcams:"Keine Webcams",score_details:"Woraus sich der Score zusammensetzt",history:"Verlauf",score_part:{recent:"Neuschnee zuletzt",forecast:"Prognose",historic:"Saison im Vergleich",seasonTotal:"Saisonschnee bisher",depth:"Schneehöhe"},trend:{improving:"steigend",stable:"stabil",declining:"fallend"},confidence:{low:"Unsicher",medium:"Mäßig sicher",high:"Verlässlich"},avalanche_levels:{1:"Gering",2:"Mäßig",3:"Erheblich",4:"Groß",5:"Sehr groß"},weather:{clear_sky:"Klar",mainly_clear:"Überwiegend klar",partly_cloudy:"Teilweise bewölkt",overcast:"Bedeckt",fog:"Nebel",depositing_rime_fog:"Raureifnebel",light_drizzle:"Leichter Nieselregen",moderate_drizzle:"Mäßiger Nieselregen",dense_drizzle:"Starker Nieselregen",light_freezing_drizzle:"Leichter gefrierender Nieselregen",dense_freezing_drizzle:"Starker gefrierender Nieselregen",slight_rain:"Leichter Regen",moderate_rain:"Mäßiger Regen",heavy_rain:"Starker Regen",light_freezing_rain:"Leichter gefrierender Regen",heavy_freezing_rain:"Starker gefrierender Regen",slight_snowfall:"Leichter Schneefall",moderate_snowfall:"Mäßiger Schneefall",heavy_snowfall:"Starker Schneefall",snow_grains:"Schneegriesel",slight_rain_showers:"Leichte Regenschauer",moderate_rain_showers:"Mäßige Regenschauer",violent_rain_showers:"Heftige Regenschauer",slight_snow_showers:"Leichte Schneeschauer",heavy_snow_showers:"Starke Schneeschauer",thunderstorm:"Gewitter",thunderstorm_with_slight_hail:"Gewitter mit leichtem Hagel",thunderstorm_with_heavy_hail:"Gewitter mit starkem Hagel"},rating_values:{superb:"Hervorragend",excellent:"Ausgezeichnet",good:"Gut",solid:"Solide",fair:"Mittelmäßig",poor:"Schlecht"},snow_quality_values:{powder:"Pulver",packed:"Gepresst",dense:"Dicht",icy:"Eisig",wet:"Nass",spring:"Firn",dry_powder:"Pulverschnee",soft:"Weich",wind_affected:"Windgepresst",crust:"Harsch",no_snow:"Kein Schnee"},freezing_level:"0 °C · {elevation}",freezing_max:"0 °C max. {elevation}",freezing_below:"0 °C unter dem Tal",freezing_above:"0 °C über dem Gipfel",avalanche_old:"alter Bericht",no_bulletin_short:"kein Bericht",pick_day:"Tippe auf einen Tag, um ihn am Berg zu sehen",back_to_now:"Zurück zu jetzt",trend_more:"7-Tage-Prognose: {value} mehr als gestern",trend_less:"7-Tage-Prognose: {value} weniger als gestern",forecast_days:"in {days} Tagen",bluebird:"Kaiserwetter",bluebird_after:"Kaiserwetter nach {value} Neuschnee",bluebird_today:"Kaiserwetter heute",bluebird_tomorrow:"Kaiserwetter morgen"},editor:{device:"Skigebiet",title:"Titel (optional)",show_score:"SnowSure-Score anzeigen",show_stats:"Schnee- und Liftwerte anzeigen",show_forecast:"Schneeprognose anzeigen",forecast_days:"Prognosetage",forecast_band:"Neuschnee-Höhe",show_avalanche:"Lawinengefahr anzeigen",stats:"Kacheln",show_weather:"Wetter anzeigen",show_webcams:"Webcams anzeigen",show_image:"Titelbild als Hintergrund",band_auto:"Automatisch (SnowSure-Prognosepunkt)",band_auto_named:"Automatisch ({band})",section:{header:"Kopf, Wetter und Berg",stats:"Kacheln",forecast:"Schneeprognose",more:"Lawinen und Webcams",webcams:"Webcams"},webcams_helper:"Welche Webcams die Karte zeigt, legst du in den Optionen der Integration fest: Einstellungen → Geräte & Dienste → SnowSure → Konfigurieren.",show_mountain:"Berg mit Schneehöhen und 0-Grad-Grenze",compact:"Kompakt: nur Kopf und Berg"},compare:{title:"Wohin zum Skifahren?",sort_snowfall:"Neuschnee der nächsten {days} Tage",sort_score:"nach SnowSure-Score",sort_depth:"nach Schneehöhe am Berg",empty:"Noch keine SnowSure-Skigebiete eingerichtet.",editor:{title:"Titel (optional)",devices:"Skigebiete (leer: alle)",sort:"Reihenfolge",days:"Tage Neuschnee",band:"Neuschnee-Höhe",sort_snowfall:"Neuschnee der nächsten Tage",sort_score:"SnowSure-Score",sort_depth:"Schneehöhe am Berg"},sort_snowfall_today:"Neuschnee heute"},launcher:{select:"Skigebiet auswählen",not_found:"Skigebiet nicht gefunden",unavailable:"Keine Daten",editor:{name:"Name (optional)",show_name:"Name anzeigen",stats:"Werte",card:"Karte im Dialog"}},outage:{title:"Keine Daten von SnowSure",rejected:"SnowSure lehnt Anfragen gerade ab.",unreachable:"SnowSure ist gerade nicht erreichbar.",resort_gone:"SnowSure kennt dieses Skigebiet nicht mehr. Entferne es und füge es neu hinzu.",retrying:"Home Assistant versucht es von selbst weiter.",key_rejected:"SnowSure hat den API-Schlüssel abgelehnt. Trage unter Einstellungen > Geräte & Dienste einen neuen ein."}}};function Ee(e){return e?.locale?.language||e?.language||"en"}function Te(e,t){let a=Me[e];for(const e of t){if("object"!=typeof a||null===a)return;a=a[e]}return"string"==typeof a?a:void 0}function Le(e,t){const a=Ee(e),o=t.split(".");return Te(a,o)??Te(a.split("-")[0],o)??Te("en",o)}function Pe(e,t,a={}){const o=Le(e,t);return void 0===o?t:Object.entries(a).reduce((e,[t,a])=>e.replace(`{${t}}`,String(a)),o)}const De={comma_decimal:"en-US",decimal_comma:"de-DE",space_comma:"fr-FR",quote_decimal:"de-CH",system:void 0};function Oe(e,t,a={}){if(!Number.isFinite(e))return"–";const o="none"===t?.locale?.number_format?{...a,useGrouping:!1}:a;try{return new Intl.NumberFormat(function(e){const t=e?.locale?.number_format;return"none"===t?"en-US":t&&t in De?De[t]:Ee(e)}(t),o).format(e)}catch{return new Intl.NumberFormat("en",o).format(e)}}function Be(e){if(null==e||""===e||"boolean"==typeof e)return null;const t=Number(e);return Number.isFinite(t)?t:null}function Ne(e,t){const a=new Date(`${e}T12:00:00`);if(isNaN(a.getTime()))return e;try{return new Intl.DateTimeFormat(Ee(t),{weekday:"short"}).format(a)}catch{return e}}function Re(e,t){const a=new Date(10===e.length?`${e}T12:00:00`:e);if(isNaN(a.getTime()))return e;try{return new Intl.DateTimeFormat(Ee(t),{day:"numeric",month:"short",...e.length>10?{hour:"2-digit",minute:"2-digit"}:{}}).format(a)}catch{return e}}function je({byKey:e}){const t=Object.values(e);return t.length>0&&!t.some(Se)}let Ue=0,We=new Map;const He=new Set;function Fe(e,t,a){He.add(a),Date.now()-Ue>=3e4&&async function(e){Ue=Date.now();try{const t=await(e.callWS?.({type:"config_entries/get",domain:Ce}));We=new Map(t?.map(e=>[e.entry_id,e]))}catch{}He.forEach(e=>e.requestUpdate()),setTimeout(()=>{const e=[...He];He.clear(),e.filter(e=>e.isConnected).forEach(e=>e.requestUpdate())},3e4)}(e);const o=We.get(e.devices?.[t]?.primary_config_entry??""),n=o?.error_reason_translation_key,i="setup_retry"===o?.state&&"resort_gone"!==n;return[n&&Le(e,`outage.${n}`),i&&Pe(e,"outage.retrying")].filter(Boolean).join(" ")}function Ie(e){return(e??"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}function Ke(e,t){return t?Le(e,`card.weather.${Ie(t)}`)??t:""}function qe(e,t){if(!Se(t))return"–";const a=Be(t.state);if(null===a)return t.state;const o=function(e,t,a){const o=e.entities?.[t]?.display_precision;if("number"==typeof o)return o;const n=a.includes(".")?a.split(".")[1].length:0;return Math.min(n,1)}(e,t.entity_id,t.state),n=Oe(a,e,{maximumFractionDigits:o,minimumFractionDigits:o}),i=t.attributes.unit_of_measurement;return i?`${n} ${i}`:n}function Ge(e,t,a){return"lifts_open"===t||"runs_open"===t?function(e,t){const a=Be(t?.attributes.total),o=Se(t)?Be(t.state):null;return`${null===o?"–":Oe(o,e)}${null===a?"":` / ${Oe(a,e)}`}`}(e,a):"snow_quality"===t?Se(a)?function(e,t){return t?Le(e,`card.snow_quality_values.${Ie(t)}`)??t:""}(e,a.state):"–":qe(e,a)}function Ve({open:e,season_opening:t}){return Se(e)&&"off"===e.state&&Se(t)&&t.state>(new Date).toLocaleDateString("sv-SE")?t.state:void 0}const Ze=(e,t,a)=>{e.dispatchEvent(new CustomEvent(t,{bubbles:!0,cancelable:!1,composed:!0,detail:a}))},Xe=[{viewBox:"47 28 1585 1587",layers:[{fill:"#000",d:"M1626.3 820.6C1626.5 826.9 1624.5 832.7 1619.9 837.5C1617.8 839.7 1615.7 841.8 1613.6 843.9C1364.0 1093.5 1114.3 1343.1 864.7 1592.7C863.3 1594.1 861.9 1595.6 860.5 1597.0C848.2 1609.0 834.3 1609.1 821.7 1597.2C819.8 1595.3 817.9 1593.4 816.0 1591.5C567.1 1342.6 318.3 1093.7 69.4 844.8C66.8 842.2 64.0 839.8 61.7 837.0C53.2 826.9 53.6 813.0 62.3 803.2C63.6 801.7 65.1 800.4 66.5 798.9C317.1 548.4 567.6 297.9 818.1 47.3C824.9 40.5 831.9 34.3 842.3 35.8C846.7 36.5 851.4 37.8 855.2 40.1C859.2 42.4 862.4 45.9 865.7 49.2C1114.9 298.3 1364.0 547.5 1613.1 796.6C1619.8 803.2 1626.5 809.8 1626.3 820.6zM95.6 820.8C95.1 821.4 94.6 822.0 94.1 822.6C96.8 825.7 99.4 828.9 102.3 831.8C344.3 1073.9 586.4 1315.9 828.4 1558.0C830.5 1560.1 832.6 1562.3 835.0 1564.1C838.9 1566.9 843.1 1566.9 847.0 1563.8C849.0 1562.2 850.8 1560.2 852.7 1558.3C884.4 1526.8 916.0 1495.2 947.6 1463.7C1157.6 1253.7 1367.6 1043.7 1577.6 833.6C1579.8 831.5 1582.0 829.5 1583.9 827.2C1585.2 825.6 1586.0 823.5 1587.5 820.8C1089.4 820.8 592.5 820.8 95.6 820.8zM772.3 461.6C850.9 411.3 929.2 361.3 1008.2 310.8C1013.3 315.3 1018.2 319.1 1022.6 323.5C1128.2 429.1 1233.8 534.7 1339.4 640.2C1341.7 642.6 1344.0 645.1 1346.5 647.2C1356.9 655.6 1371.8 655.0 1381.2 646.0C1391.1 636.6 1392.1 621.4 1383.4 610.6C1380.9 607.5 1377.9 604.8 1375.1 602.0C1213.4 440.3 1051.7 278.6 890.1 117.0C876.6 103.5 863.3 90.0 849.7 76.7C843.0 70.1 838.7 70.2 831.7 76.7C830.5 77.8 829.4 79.0 828.2 80.2C687.0 221.4 545.9 362.5 404.7 503.7C402.5 505.9 400.4 508.3 398.2 510.6C398.6 511.2 399.0 511.7 399.4 512.2C478.3 467.5 557.2 422.7 636.0 378.0C681.7 406.1 726.9 433.7 772.3 461.6z"},{fill:"#fff",d:"M95.6 820.8C592.5 820.8 1089.4 820.8 1587.5 820.8C1586.0 823.5 1585.2 825.6 1583.9 827.2C1582.0 829.5 1579.8 831.5 1577.6 833.6C1367.6 1043.7 1157.6 1253.7 947.6 1463.7C916.0 1495.2 884.4 1526.8 852.7 1558.3C850.8 1560.2 849.0 1562.1 847.0 1563.8C843.1 1566.9 838.9 1566.9 835.0 1564.1C832.6 1562.3 830.5 1560.1 828.4 1558.0C586.4 1315.9 344.3 1073.9 102.3 831.8C99.4 828.9 96.8 825.7 94.1 822.6C94.6 822.0 95.1 821.4 95.6 820.8z"},{fill:"#fff",d:"M772.3 461.6C726.9 433.7 681.7 406.1 636.0 378.0C557.2 422.7 478.3 467.5 399.4 512.2C399.0 511.7 398.6 511.2 398.2 510.7C400.4 508.3 402.5 505.9 404.7 503.7C545.9 362.5 687.0 221.4 828.2 80.2C829.4 79.0 830.5 77.8 831.7 76.7C838.7 70.2 843.0 70.1 849.7 76.7C863.3 90.0 876.6 103.5 890.1 117.0C1051.7 278.6 1213.4 440.3 1375.1 602.0C1377.9 604.8 1380.9 607.5 1383.4 610.6C1392.1 621.4 1391.1 636.6 1381.2 646.0C1371.8 655.1 1356.9 655.6 1346.5 647.2C1344.0 645.1 1341.7 642.6 1339.4 640.2C1233.8 534.7 1128.2 429.1 1022.6 323.5C1018.2 319.1 1013.3 315.3 1008.2 310.8C929.2 361.3 850.9 411.3 772.3 461.6z"}]},{viewBox:"47 28 1585 1587",layers:[{fill:"#000",d:"M1626.3 820.6C1626.5 826.9 1624.5 832.7 1619.9 837.5C1617.8 839.7 1615.7 841.8 1613.6 843.9C1364.0 1093.5 1114.3 1343.1 864.7 1592.7C863.3 1594.1 861.9 1595.6 860.5 1597.0C848.2 1609.0 834.3 1609.1 821.7 1597.2C819.8 1595.3 817.9 1593.4 816.0 1591.5C567.1 1342.6 318.3 1093.7 69.4 844.8C66.8 842.2 64.0 839.8 61.7 837.0C53.2 826.9 53.6 813.0 62.3 803.2C63.6 801.7 65.1 800.4 66.5 798.9C317.1 548.4 567.6 297.9 818.1 47.3C824.9 40.5 831.9 34.3 842.3 35.8C846.7 36.5 851.4 37.8 855.2 40.1C859.2 42.4 862.4 45.9 865.7 49.2C1114.9 298.3 1364.0 547.5 1613.1 796.6C1619.8 803.2 1626.5 809.8 1626.3 820.6zM95.6 820.8C95.1 821.4 94.6 822.0 94.1 822.6C96.8 825.7 99.4 828.9 102.3 831.8C344.3 1073.9 586.4 1315.9 828.4 1558.0C830.5 1560.1 832.6 1562.3 835.0 1564.1C838.9 1566.9 843.1 1566.9 847.0 1563.8C849.0 1562.2 850.8 1560.2 852.7 1558.3C884.4 1526.8 916.0 1495.2 947.6 1463.7C1157.6 1253.7 1367.6 1043.7 1577.6 833.6C1579.8 831.5 1582.0 829.5 1583.9 827.2C1585.2 825.6 1586.0 823.5 1587.5 820.8C1089.4 820.8 592.5 820.8 95.6 820.8zM772.3 461.6C850.9 411.3 929.2 361.3 1008.2 310.8C1013.3 315.3 1018.2 319.1 1022.6 323.5C1128.2 429.1 1233.8 534.7 1339.4 640.2C1341.7 642.6 1344.0 645.1 1346.5 647.2C1356.9 655.6 1371.8 655.0 1381.2 646.0C1391.1 636.6 1392.1 621.4 1383.4 610.6C1380.9 607.5 1377.9 604.8 1375.1 602.0C1213.4 440.3 1051.7 278.6 890.1 117.0C876.6 103.5 863.3 90.0 849.7 76.7C843.0 70.1 838.7 70.2 831.7 76.7C830.5 77.8 829.4 79.0 828.2 80.2C687.0 221.4 545.9 362.5 404.7 503.7C402.5 505.9 400.4 508.3 398.2 510.6C398.6 511.2 399.0 511.7 399.4 512.2C478.3 467.5 557.2 422.7 636.0 378.0C681.7 406.1 726.9 433.7 772.3 461.6z"},{fill:"#fff",d:"M772.3 461.6C726.9 433.7 681.7 406.1 636.0 378.0C557.2 422.7 478.3 467.5 399.4 512.2C399.0 511.7 398.6 511.2 398.2 510.7C400.4 508.3 402.5 505.9 404.7 503.7C545.9 362.5 687.0 221.4 828.2 80.2C829.4 79.0 830.5 77.8 831.7 76.7C838.7 70.2 843.0 70.1 849.7 76.7C863.3 90.0 876.6 103.5 890.1 117.0C1051.7 278.6 1213.4 440.3 1375.1 602.0C1377.9 604.8 1380.9 607.5 1383.4 610.6C1392.1 621.4 1391.1 636.6 1381.2 646.0C1371.8 655.1 1356.9 655.6 1346.5 647.2C1344.0 645.1 1341.7 642.6 1339.4 640.2C1233.8 534.7 1128.2 429.1 1022.6 323.5C1018.2 319.1 1013.3 315.3 1008.2 310.8C929.2 361.3 850.9 411.3 772.3 461.6z"}],bottom:"M95.6 820.8C592.5 820.8 1089.4 820.8 1587.5 820.8C1586.0 823.5 1585.2 825.6 1583.9 827.2C1582.0 829.5 1579.8 831.5 1577.6 833.6C1367.6 1043.7 1157.6 1253.7 947.6 1463.7C916.0 1495.2 884.4 1526.8 852.7 1558.3C850.8 1560.2 849.0 1562.1 847.0 1563.8C843.1 1566.9 838.9 1566.9 835.0 1564.1C832.6 1562.3 830.5 1560.1 828.4 1558.0C586.4 1315.9 344.3 1073.9 102.3 831.8C99.4 828.9 96.8 825.7 94.1 822.6C94.6 822.0 95.1 821.4 95.6 820.8z",bottomBox:[94.1,820.8,1587.5,1566.9]},{viewBox:"42 43 1587 1587",layers:[{fill:"#000",d:"M1200.2 406.8C1238.9 367.1 1301.8 370.7 1334.2 416.8C1354.1 401.1 1377.0 394.1 1402.1 396.5C1420.4 398.2 1437.1 404.8 1451.2 416.9C1478.8 440.7 1496.3 480.6 1474.6 528.2C1519.2 539.8 1550.2 566.4 1561.5 611.9C1572.9 657.7 1557.9 695.6 1523.6 727.8C1525.9 730.2 1528.4 732.9 1530.9 735.4C1556.8 761.4 1582.8 787.3 1608.7 813.2C1611.7 816.3 1614.8 819.5 1617.2 823.0C1623.4 832.1 1622.5 844.3 1615.4 852.7C1613.5 855.0 1611.2 857.0 1609.1 859.1C1359.0 1109.2 1109.0 1359.3 858.9 1609.3C857.2 1611.0 855.6 1612.7 853.9 1614.3C844.0 1623.6 831.3 1624.4 820.4 1616.3C817.7 1614.3 815.4 1611.9 813.0 1609.5C562.7 1359.2 312.4 1109.0 62.2 858.6C58.1 854.4 54.3 849.4 52.1 844.1C48.4 835.5 50.5 827.1 56.4 819.9C58.1 817.8 60.2 816.1 62.0 814.2C312.1 564.1 562.2 314.1 812.2 64.0C814.4 61.9 816.4 59.6 818.7 57.7C828.7 49.4 841.3 49.1 851.6 57.0C854.8 59.4 857.7 62.2 860.5 65.1C971.3 175.8 1082.1 286.6 1192.8 397.4C1195.6 400.2 1197.8 403.7 1200.2 406.8zM87.9 837.1C92.0 841.7 94.4 844.7 97.1 847.4C339.2 1089.4 581.2 1331.5 823.3 1573.5C825.4 1575.6 827.4 1577.9 829.8 1579.7C833.7 1582.6 837.9 1582.6 841.7 1579.5C843.5 1578.1 845.1 1576.3 846.8 1574.7C879.4 1542.2 912.0 1509.8 944.5 1477.2C1152.8 1268.9 1361.2 1060.6 1569.5 852.2C1572.6 849.1 1575.8 846.2 1578.7 842.9C1579.9 841.6 1580.5 839.8 1582.0 837.1C1084.2 837.1 587.4 837.1 87.9 837.1zM1003.1 326.7C1008.0 331.1 1012.7 334.7 1016.9 338.9C1106.5 428.4 1196.1 518.0 1285.6 607.5C1317.9 639.8 1350.1 672.1 1382.5 704.4C1398.8 720.7 1418.3 730.9 1441.3 733.6C1493.1 739.6 1540.1 702.6 1546.2 650.0C1552.5 596.4 1513.9 552.1 1465.9 545.5C1459.1 544.6 1452.3 543.9 1443.6 542.9C1458.2 525.0 1467.7 506.5 1466.3 484.4C1464.9 462.0 1455.4 443.4 1437.5 429.5C1424.2 419.1 1409.0 414.0 1392.0 414.1C1365.4 414.2 1345.4 427.3 1328.5 448.9C1316.8 417.9 1297.5 397.9 1264.2 397.6C1231.1 397.4 1210.7 415.8 1199.4 447.0C1195.8 443.6 1193.0 440.9 1190.2 438.2C1084.0 331.8 977.8 225.5 871.5 119.2C863.0 110.7 854.5 102.3 845.9 93.9C837.4 85.5 833.8 85.6 825.1 94.1C824.8 94.3 824.6 94.6 824.3 94.8C682.2 236.9 540.1 379.0 398.0 521.1C396.3 522.9 394.9 524.8 393.3 526.7C393.6 527.1 394.0 527.6 394.3 528.0C473.3 483.3 552.2 438.5 630.9 393.9C676.8 422.1 721.9 449.7 767.1 477.5C845.7 427.3 923.7 377.4 1003.1 326.7z"},{fill:"#fff",d:"M1003.1 326.7C923.7 377.4 845.7 427.3 767.1 477.5C721.9 449.7 676.8 422.1 630.9 393.9C552.2 438.5 473.3 483.3 394.3 528.0C394.0 527.6 393.6 527.1 393.3 526.7C394.9 524.8 396.3 522.9 398.0 521.1C540.1 379.0 682.2 236.9 824.3 94.8C824.6 94.6 824.8 94.3 825.1 94.1C833.8 85.6 837.4 85.5 845.9 93.9C854.5 102.3 863.0 110.7 871.5 119.2C977.8 225.5 1084.0 331.8 1190.2 438.2C1193.0 440.9 1195.8 443.6 1199.4 447.0C1210.7 415.8 1231.1 397.4 1264.2 397.6C1297.5 397.9 1316.8 417.9 1328.5 448.9C1345.4 427.3 1365.4 414.2 1392.0 414.1C1408.9 414.0 1424.2 419.1 1437.5 429.5C1455.4 443.4 1464.9 462.0 1466.3 484.4C1467.7 506.5 1458.2 525.0 1443.6 542.9C1452.3 543.9 1459.1 544.6 1465.9 545.5C1513.9 552.1 1552.5 596.4 1546.2 650.0C1540.1 702.6 1493.1 739.6 1441.3 733.6C1418.3 730.9 1398.8 720.7 1382.5 704.4C1350.1 672.1 1317.9 639.8 1285.6 607.5C1196.0 518.0 1106.5 428.4 1016.9 338.9C1012.7 334.7 1008.0 331.1 1003.1 326.7zM1385.7 541.9C1395.6 547.3 1404.4 553.6 1410.3 563.2C1416.2 572.6 1417.8 583.0 1416.9 593.9C1416.0 605.1 1413.5 616.2 1404.8 623.6C1396.7 630.5 1387.0 635.3 1378.3 640.8C1399.7 644.0 1420.9 624.0 1424.4 596.6C1428.0 568.2 1410.8 543.2 1385.7 541.9z"},{fill:"#000",d:"M1385.7 541.9C1410.8 543.2 1428.0 568.2 1424.4 596.6C1420.9 624.0 1399.7 644.0 1378.3 640.8C1387.0 635.3 1396.7 630.5 1404.8 623.6C1413.5 616.2 1416.0 605.1 1416.9 593.9C1417.8 583.0 1416.2 572.6 1410.3 563.2C1404.4 553.6 1395.6 547.3 1385.7 541.9z"}],bottom:"M87.9 837.1C587.4 837.1 1084.2 837.1 1582.0 837.1C1580.5 839.8 1579.9 841.6 1578.7 842.9C1575.8 846.2 1572.6 849.1 1569.5 852.2C1361.2 1060.6 1152.8 1268.9 944.5 1477.2C912.0 1509.8 879.4 1542.2 846.8 1574.7C845.1 1576.3 843.5 1578.0 841.7 1579.5C837.9 1582.6 833.7 1582.6 829.8 1579.7C827.4 1577.9 825.4 1575.6 823.3 1573.5C581.2 1331.5 339.2 1089.4 97.1 847.4C94.4 844.7 92.0 841.7 87.9 837.1z",bottomBox:[87.9,837.1,1582,1582.6]},{viewBox:"41 42 1908 1588",layers:[{fill:"#000",d:"M1503.3 555.4C1507.5 547.5 1510.5 539.3 1515.2 532.1C1544.0 487.5 1584.3 463.7 1637.9 462.5C1678.0 461.6 1712.1 475.7 1740.9 502.7C1757.4 518.1 1769.2 537.0 1776.8 558.3C1779.5 565.7 1779.6 565.8 1787.3 564.6C1831.7 557.4 1869.6 571.5 1901.1 602.0C1925.3 625.5 1938.3 654.8 1940.3 689.0C1942.8 731.0 1928.8 766.7 1899.2 795.8C1875.9 818.7 1847.6 831.6 1814.6 833.3C1757.0 836.2 1699.3 833.8 1641.7 834.6C1637.1 834.6 1632.4 834.9 1627.8 834.5C1621.9 834.1 1617.5 834.5 1616.8 842.0C1616.5 845.4 1614.0 848.7 1611.1 851.2C1609.4 852.7 1607.8 854.4 1606.2 856.1C1356.1 1106.2 1106.1 1356.2 856.0 1606.3C838.7 1623.6 827.0 1623.5 809.5 1606.0C559.4 1356.0 309.4 1105.9 59.3 855.9C52.7 849.3 47.2 842.7 47.5 832.7C47.7 826.4 49.7 821.0 53.9 816.4C55.2 814.9 56.7 813.6 58.1 812.2C308.8 561.4 559.6 310.6 810.3 59.8C817.1 53.0 824.2 47.6 834.6 48.5C839.1 48.8 843.2 49.7 846.7 52.4C850.3 55.3 853.9 58.4 857.1 61.7C1025.4 229.9 1193.7 398.2 1362.0 566.5C1370.0 574.5 1369.8 574.2 1378.8 567.8C1414.3 542.6 1452.5 535.8 1493.9 551.6C1496.9 552.8 1499.9 554.0 1503.3 555.4zM85.7 833.9C87.0 839.6 91.1 842.2 94.3 845.4C336.0 1087.2 577.8 1329.0 819.5 1570.7C821.6 1572.8 823.7 1575.1 826.0 1576.9C830.6 1580.4 835.2 1580.3 839.6 1576.6C841.4 1575.1 843.0 1573.4 844.6 1571.7C877.2 1539.2 909.8 1506.8 942.3 1474.3C1150.6 1266.0 1358.9 1057.7 1567.2 849.3C1569.4 847.2 1571.6 845.2 1573.6 843.0C1575.5 840.8 1579.3 839.1 1578.1 835.9C1576.8 832.5 1572.8 834.1 1570.0 834.1C1516.7 833.5 1463.4 833.3 1410.1 833.2C972.2 832.7 534.3 832.9 96.4 832.9C93.2 832.9 89.8 832.3 85.7 833.9zM1362.7 612.0C1359.8 608.5 1357.6 605.5 1355.0 603.0C1185.4 433.3 1015.7 263.7 846.1 93.9C833.8 81.6 830.5 82.6 818.8 94.2C680.8 232.4 542.7 370.5 404.6 508.6C402.0 511.2 399.4 513.8 396.9 516.4C395.6 517.7 393.4 518.8 395.9 522.0C398.8 520.5 401.9 519.0 404.9 517.3C476.8 476.5 548.6 435.9 620.3 394.9C626.0 391.7 629.9 391.9 635.4 395.3C675.3 420.1 715.5 444.4 755.2 469.3C761.8 473.4 766.2 473.5 772.8 469.2C823.8 436.4 875.1 404.1 926.3 371.8C932.7 367.8 931.8 366.1 938.6 373.0C952.0 386.5 965.5 399.8 978.9 413.3C1091.0 525.9 1204.3 637.5 1315.5 751.1C1334.7 770.6 1355.3 788.5 1379.8 801.4C1396.8 810.4 1414.7 815.6 1434.2 815.6C1557.6 815.4 1680.9 815.5 1804.2 815.5C1811.5 815.5 1818.8 815.3 1826.1 813.8C1892.2 800.7 1933.4 739.0 1920.0 673.0C1907.8 613.1 1848.1 572.2 1787.8 582.5C1780.7 583.7 1773.8 585.3 1766.3 586.8C1760.5 558.3 1748.1 534.1 1727.1 514.6C1706.2 495.2 1681.5 482.8 1653.0 481.2C1580.5 477.0 1535.7 513.0 1513.2 581.1C1488.4 564.7 1461.6 557.6 1432.4 563.4C1402.8 569.2 1380.2 585.9 1362.7 612.0z"},{fill:"#fff",d:"M1362.7 612.0C1380.2 585.9 1402.8 569.2 1432.4 563.4C1461.6 557.6 1488.4 564.7 1513.2 581.1C1535.7 513.0 1580.5 477.0 1653.0 481.2C1681.5 482.8 1706.2 495.2 1727.1 514.6C1748.1 534.1 1760.5 558.3 1766.3 586.8C1773.8 585.3 1780.7 583.7 1787.8 582.5C1848.1 572.2 1907.8 613.1 1920.0 673.0C1933.4 739.0 1892.2 800.7 1826.1 813.8C1818.8 815.3 1811.5 815.5 1804.2 815.5C1680.9 815.5 1557.6 815.4 1434.2 815.6C1414.7 815.6 1396.8 810.4 1379.8 801.4C1355.3 788.5 1334.7 770.6 1315.5 751.1C1204.3 637.5 1091.0 525.9 978.9 413.3C965.5 399.8 952.0 386.5 938.6 373.0C931.8 366.1 932.7 367.8 926.3 371.8C875.1 404.1 823.8 436.4 772.8 469.2C766.2 473.5 761.8 473.4 755.2 469.3C715.5 444.4 675.3 420.1 635.4 395.3C629.9 391.9 626.0 391.7 620.3 394.9C548.6 435.9 476.8 476.5 404.9 517.3C401.9 519.0 398.8 520.5 395.9 522.0C393.4 518.8 395.6 517.7 396.9 516.4C399.4 513.8 402.0 511.2 404.6 508.6C542.7 370.5 680.8 232.4 818.8 94.2C830.5 82.6 833.8 81.6 846.1 93.9C1015.7 263.7 1185.4 433.3 1355.0 603.0C1357.6 605.5 1359.8 608.5 1362.7 612.0zM979.4 338.2C980.8 342.2 983.4 343.8 985.5 345.8C1030.8 391.4 1076.2 437.1 1121.7 482.5C1176.8 537.7 1232.0 592.8 1287.2 647.9C1316.9 677.5 1346.7 707.2 1376.4 736.8C1378.5 738.9 1380.6 741.2 1383.1 742.8C1388.6 746.6 1395.8 745.7 1400.4 741.0C1404.9 736.4 1405.7 728.9 1401.9 723.6C1400.0 720.9 1397.4 718.6 1395.1 716.3C1332.8 654.1 1270.6 591.9 1208.3 529.7C1141.8 463.3 1075.2 397.0 1008.7 330.6C1007.8 329.7 1006.7 328.8 1005.9 327.8C1003.4 324.6 1000.9 324.1 997.4 326.6C991.7 330.6 985.7 334.2 979.4 338.2zM1546.2 630.8C1539.4 630.4 1532.8 631.5 1526.3 633.0C1508.1 637.4 1493.2 646.8 1483.2 663.0C1481.9 665.0 1479.0 667.5 1481.5 669.9C1484.4 672.8 1486.0 669.0 1487.9 667.5C1489.5 666.3 1490.8 664.9 1492.4 663.6C1503.5 654.2 1515.9 647.2 1530.4 644.9C1560.1 640.0 1584.7 650.9 1606.1 670.2C1617.7 680.6 1623.8 694.1 1626.2 709.5C1627.7 719.4 1627.9 729.3 1626.3 739.3C1626.0 741.1 1625.3 743.6 1627.8 744.5C1630.9 745.6 1631.6 742.7 1632.5 740.7C1633.4 738.5 1634.3 736.4 1635.0 734.2C1641.1 713.7 1637.8 694.4 1626.8 676.7C1608.3 646.9 1580.6 632.7 1546.2 630.8z"},{fill:"#000",d:"M979.4 338.2C985.7 334.2 991.7 330.6 997.4 326.6C1000.9 324.1 1003.4 324.6 1005.9 327.8C1006.7 328.8 1007.8 329.7 1008.7 330.6C1075.2 397.0 1141.8 463.4 1208.3 529.7C1270.6 591.9 1332.8 654.1 1395.1 716.3C1397.4 718.6 1400.0 720.9 1401.9 723.6C1405.7 728.9 1404.9 736.4 1400.4 741.0C1395.8 745.7 1388.6 746.6 1383.1 742.8C1380.6 741.2 1378.5 738.9 1376.4 736.8C1346.7 707.2 1316.9 677.5 1287.2 647.9C1232.0 592.8 1176.8 537.7 1121.7 482.5C1076.2 437.1 1030.8 391.4 985.5 345.8C983.4 343.8 980.8 342.2 979.4 338.2z"},{fill:"#000",d:"M1546.2 630.8C1580.6 632.7 1608.3 646.9 1626.8 676.7C1637.8 694.4 1641.1 713.7 1635.0 734.2C1634.3 736.4 1633.4 738.5 1632.5 740.7C1631.6 742.7 1630.9 745.5 1627.8 744.5C1625.3 743.6 1626.0 741.1 1626.3 739.3C1627.9 729.3 1627.7 719.4 1626.2 709.5C1623.8 694.1 1617.7 680.6 1606.1 670.2C1584.7 650.9 1560.1 640.0 1530.4 644.9C1515.9 647.2 1503.5 654.2 1492.4 663.6C1490.8 664.8 1489.5 666.3 1487.9 667.5C1486.0 669.0 1484.4 672.8 1481.5 669.9C1479.0 667.5 1481.9 665.0 1483.2 663.0C1493.2 646.8 1508.1 637.4 1526.3 633.0C1532.8 631.5 1539.4 630.4 1546.2 630.8z"}],bottom:"M85.7 833.9C89.8 832.3 93.2 832.9 96.4 832.9C534.3 832.9 972.2 832.7 1410.1 833.2C1463.4 833.3 1516.7 833.5 1570.0 834.1C1572.8 834.1 1576.8 832.5 1578.1 835.9C1579.3 839.1 1575.5 840.8 1573.6 843.0C1571.6 845.2 1569.4 847.2 1567.2 849.3C1358.9 1057.7 1150.6 1266.0 942.3 1474.3C909.8 1506.8 877.2 1539.2 844.6 1571.7C843.0 1573.4 841.4 1575.1 839.6 1576.6C835.2 1580.3 830.6 1580.4 826.0 1576.9C823.7 1575.1 821.6 1572.8 819.5 1570.7C577.8 1329.0 336.0 1087.2 94.3 845.4C91.1 842.2 87.0 839.6 85.7 833.9z",bottomBox:[85.7,832.3,1579.3,1580.4]},{viewBox:"40 46 2202 1587",layers:[{fill:"#000",d:"M1335.2 542.5C1380.9 499.4 1430.0 492.7 1484.1 525.0C1489.0 512.1 1493.6 499.3 1500.9 487.7C1526.6 446.3 1563.1 420.5 1611.4 411.6C1646.3 405.1 1679.3 410.6 1711.0 425.7C1718.9 429.5 1717.7 430.5 1722.1 421.2C1747.2 367.6 1788.5 336.1 1847.8 329.8C1893.4 324.9 1933.0 339.4 1966.5 370.2C1986.7 388.8 2000.2 412.0 2008.0 438.4C2010.4 446.4 2010.4 446.5 2018.4 444.4C2068.7 431.1 2116.0 463.8 2125.5 512.5C2126.4 517.3 2126.2 522.4 2126.3 527.4C2126.5 538.5 2124.9 535.9 2134.2 539.6C2155.2 548.0 2173.6 560.2 2189.1 576.7C2212.2 601.1 2226.2 630.0 2230.3 663.4C2235.6 707.6 2224.2 747.2 2196.0 781.5C2165.6 818.5 2125.9 838.1 2077.9 838.2C1930.2 838.6 1782.5 838.3 1634.9 838.3C1632.9 838.3 1630.9 838.5 1628.9 838.3C1624.5 838.0 1621.7 838.4 1621.2 844.3C1620.6 850.7 1616.3 855.9 1611.3 860.0C1605.9 864.4 1601.1 869.5 1596.1 874.4C1369.4 1101.2 1142.7 1328.0 915.8 1554.6C896.0 1574.3 875.9 1593.8 856.0 1613.5C841.5 1627.8 828.2 1627.7 813.7 1613.2C624.5 1424.0 435.3 1234.7 245.9 1045.5C183.5 983.0 120.7 920.9 58.0 858.7C49.5 850.2 45.8 840.8 50.1 829.0C51.5 825.0 54.3 822.2 57.1 819.4C104.5 772.0 151.4 724.3 199.3 677.4C247.7 630.1 295.3 582.0 343.2 534.2C500.0 377.6 656.7 220.8 813.4 64.0C817.4 60.0 821.3 55.7 827.1 54.4C836.3 52.4 845.0 53.2 852.0 60.5C853.0 61.5 853.9 62.4 854.8 63.4C985.6 192.3 1114.9 322.7 1244.9 452.4C1273.7 481.1 1302.5 509.9 1331.2 538.7C1332.4 539.8 1333.6 540.9 1335.2 542.5zM1494.7 558.7C1469.7 532.1 1441.0 518.7 1405.8 524.1C1370.9 529.6 1347.1 550.2 1331.7 583.5C1328.6 579.9 1326.7 577.1 1324.4 574.8C1165.1 415.9 1006.7 256.2 846.8 97.9C846.1 97.2 845.4 96.5 844.6 95.8C836.3 87.7 832.8 87.7 824.5 95.6C823.6 96.6 822.7 97.5 821.7 98.5C682.6 237.5 543.6 376.6 404.5 515.6C402.2 518.0 399.8 520.4 397.5 522.7C396.5 523.8 396.2 524.9 397.7 526.8C400.8 526.7 403.3 524.4 406.0 522.8C477.5 482.3 549.1 441.8 620.4 400.9C627.5 396.9 632.3 397.3 639.0 401.5C678.5 426.2 718.4 450.3 758.0 475.0C764.0 478.8 768.1 478.5 773.9 474.7C802.4 456.2 831.2 438.3 859.8 419.9C864.2 417.1 866.8 416.9 870.7 420.9C886.1 436.5 902.2 451.6 917.7 467.1C993.9 543.2 1070.0 619.3 1146.1 695.5C1150.8 700.2 1155.3 705.1 1159.8 710.1C1191.3 745.3 1226.1 776.6 1268.4 798.6C1293.9 811.8 1320.6 820.2 1349.6 820.2C1592.0 820.1 1834.3 820.2 2076.6 820.1C2151.0 820.1 2211.6 760.8 2213.7 686.5C2215.3 627.9 2178.6 574.2 2123.5 554.3C2120.4 553.2 2117.2 552.3 2114.0 551.4C2108.9 550.0 2106.4 547.7 2107.4 541.5C2108.8 532.0 2109.3 522.3 2107.0 512.7C2096.5 468.9 2049.3 446.8 2008.8 466.8C2005.1 468.6 2001.8 471.7 1997.2 471.6C1986.9 391.4 1929.9 353.7 1882.7 348.7C1801.4 340.0 1752.0 380.4 1727.8 455.8C1639.7 390.6 1510.4 440.0 1494.7 558.7zM1581.3 838.6C1543.8 836.2 95.2 837.3 87.0 839.7C87.3 844.2 91.1 846.3 93.8 849.0C134.0 888.9 174.1 928.9 214.2 968.9C415.5 1169.6 616.3 1370.8 817.4 1571.8C819.7 1574.2 822.0 1576.5 824.4 1578.9C832.4 1586.6 836.5 1586.6 844.6 1578.7C868.1 1555.6 891.6 1532.5 915.0 1509.2C1128.5 1296.2 1341.6 1082.8 1554.9 869.6C1562.2 862.3 1569.5 854.9 1576.6 847.5C1578.8 845.2 1582.1 843.4 1581.3 838.6z"},{fill:"#fff",d:"M1494.7 558.7C1510.4 440.0 1639.7 390.5 1727.8 455.8C1752.0 380.4 1801.4 340.0 1882.7 348.7C1929.9 353.7 1986.9 391.4 1997.2 471.6C2001.8 471.7 2005.1 468.6 2008.8 466.8C2049.3 446.8 2096.5 468.9 2107.0 512.7C2109.3 522.3 2108.8 532.0 2107.4 541.5C2106.4 547.7 2108.9 550.0 2114.0 551.4C2117.2 552.3 2120.4 553.2 2123.5 554.3C2178.6 574.2 2215.3 627.9 2213.6 686.5C2211.6 760.8 2151.0 820.1 2076.6 820.1C1834.3 820.2 1592.0 820.1 1349.6 820.2C1320.6 820.2 1293.9 811.8 1268.4 798.6C1226.1 776.6 1191.3 745.3 1159.8 710.1C1155.3 705.1 1150.8 700.2 1146.1 695.5C1070.0 619.3 993.9 543.2 917.7 467.1C902.2 451.6 886.1 436.5 870.7 420.9C866.8 417.0 864.2 417.1 859.8 419.9C831.2 438.3 802.4 456.2 773.9 474.7C768.1 478.5 764.0 478.8 758.0 475.0C718.4 450.3 678.5 426.2 639.0 401.5C632.3 397.3 627.5 396.9 620.4 400.9C549.1 441.8 477.5 482.3 406.0 522.8C403.3 524.4 399.9 528.2 397.7 526.8C395.7 525.4 396.5 523.8 397.5 522.7C399.8 520.4 402.2 518.0 404.5 515.6C543.6 376.6 682.6 237.5 821.7 98.5C822.7 97.5 823.6 96.6 824.5 95.6C832.8 87.7 836.3 87.7 844.6 95.8C845.4 96.5 846.1 97.2 846.8 97.9C1006.7 256.2 1165.1 415.9 1324.4 574.8C1326.7 577.1 1328.6 579.9 1331.7 583.5C1347.1 550.2 1370.9 529.6 1405.8 524.1C1441.0 518.7 1469.7 532.1 1494.7 558.7zM981.2 343.8C983.6 346.3 985.1 348.0 986.7 349.6C1105.7 468.7 1224.7 587.8 1343.7 706.8C1354.3 717.4 1364.9 728.1 1375.7 738.5C1381.7 744.4 1387.7 745.2 1393.7 741.5C1401.2 736.8 1402.6 726.9 1396.2 719.9C1390.8 714.1 1384.6 708.9 1378.9 703.3C1257.0 581.4 1135.2 459.6 1013.3 337.7C1011.5 335.8 1009.5 334.0 1007.7 332.0C1005.5 329.6 1003.5 329.5 1000.8 331.3C994.8 335.4 988.5 339.2 981.2 343.8zM912.6 387.5C915.6 390.7 918.0 393.4 920.6 395.9C1033.9 509.2 1147.2 622.6 1260.5 735.9C1262.6 738.0 1264.6 740.2 1267.0 742.1C1270.5 744.9 1274.5 746.1 1279.1 744.8C1289.6 741.9 1293.2 730.3 1285.6 721.9C1279.8 715.5 1273.1 709.9 1267.0 703.8C1159.3 596.2 1051.7 488.5 944.0 380.9C942.1 379.0 940.1 377.2 938.4 375.2C936.4 373.1 934.4 373.3 932.2 374.8C925.9 378.9 919.5 383.0 912.6 387.5zM1686.6 549.8C1691.5 549.6 1699.1 550.6 1706.6 552.1C1712.8 553.3 1718.9 555.0 1724.8 557.3C1759.8 571.4 1786.1 595.7 1805.3 627.6C1818.4 649.5 1822.4 673.4 1818.6 698.8C1816.1 715.4 1811.0 731.1 1804.7 746.5C1803.8 748.7 1800.5 751.6 1803.6 753.6C1806.5 755.5 1808.0 751.7 1809.6 749.8C1811.8 747.3 1813.8 744.7 1815.7 741.9C1833.1 715.4 1838.0 686.3 1830.9 655.8C1816.9 596.6 1779.6 558.0 1721.7 541.0C1682.4 529.4 1645.1 535.5 1613.4 563.5C1611.0 565.6 1604.8 567.2 1607.6 571.1C1610.1 574.5 1614.1 569.9 1617.2 568.3C1638.0 557.3 1659.9 550.0 1686.6 549.8zM1606.3 733.5C1606.1 736.8 1605.8 741.8 1605.6 746.8C1605.6 748.1 1605.8 749.5 1607.5 749.8C1608.9 750.2 1610.3 749.8 1611.1 748.7C1612.2 747.1 1613.0 745.2 1613.7 743.4C1620.4 725.6 1620.0 707.7 1611.5 691.0C1598.0 664.2 1576.5 645.9 1546.9 638.7C1520.6 632.4 1495.9 635.9 1474.5 653.7C1468.5 658.7 1463.9 664.7 1460.3 671.6C1459.7 672.8 1459.6 674.3 1460.8 675.3C1461.9 676.4 1463.3 676.0 1464.3 675.1C1466.8 672.9 1469.2 670.6 1471.8 668.5C1490.4 653.0 1511.3 645.9 1535.7 649.8C1578.8 656.8 1607.0 689.3 1606.3 733.5z"},{fill:"#000",d:"M981.2 343.8C988.5 339.2 994.8 335.4 1000.8 331.3C1003.5 329.5 1005.5 329.6 1007.7 332.0C1009.5 334.0 1011.5 335.8 1013.3 337.7C1135.2 459.6 1257.0 581.4 1378.9 703.3C1384.6 708.9 1390.8 714.1 1396.2 719.9C1402.6 726.9 1401.2 736.8 1393.7 741.5C1387.7 745.2 1381.7 744.4 1375.7 738.5C1364.9 728.1 1354.3 717.4 1343.7 706.8C1224.7 587.8 1105.7 468.7 986.7 349.6C985.1 348.0 983.6 346.3 981.2 343.8z"},{fill:"#000",d:"M912.6 387.5C919.5 383.0 925.9 378.9 932.2 374.8C934.4 373.3 936.4 373.1 938.4 375.2C940.1 377.2 942.1 379.0 944.0 380.9C1051.7 488.5 1159.3 596.2 1267.0 703.8C1273.1 709.9 1279.8 715.5 1285.6 721.9C1293.2 730.3 1289.6 741.9 1279.1 744.8C1274.5 746.1 1270.5 744.9 1267.0 742.1C1264.6 740.2 1262.6 738.0 1260.5 735.9C1147.2 622.6 1033.9 509.2 920.6 395.9C918.0 393.4 915.6 390.7 912.6 387.5z"},{fill:"#000",d:"M1686.6 549.8C1659.9 550.0 1638.0 557.3 1617.2 568.3C1614.1 569.9 1610.1 574.5 1607.6 571.1C1604.8 567.2 1611.0 565.6 1613.4 563.5C1645.1 535.5 1682.4 529.4 1721.7 541.0C1779.6 558.0 1816.9 596.6 1830.9 655.8C1838.0 686.3 1833.1 715.4 1815.7 741.9C1813.8 744.7 1811.8 747.3 1809.6 749.8C1808.0 751.7 1806.5 755.5 1803.6 753.6C1800.5 751.6 1803.8 748.7 1804.7 746.5C1811.0 731.1 1816.1 715.4 1818.6 698.8C1822.4 673.4 1818.4 649.5 1805.3 627.6C1786.1 595.7 1759.8 571.4 1724.8 557.3C1718.9 555.0 1712.8 553.3 1706.6 552.1C1699.1 550.6 1691.5 549.6 1686.6 549.8z"},{fill:"#000",d:"M1606.3 733.5C1607.0 689.3 1578.8 656.8 1535.7 649.8C1511.3 645.9 1490.4 653.0 1471.8 668.5C1469.2 670.6 1466.8 672.9 1464.3 675.1C1463.3 676.0 1461.9 676.4 1460.8 675.3C1459.6 674.3 1459.7 672.8 1460.3 671.6C1463.9 664.7 1468.5 658.7 1474.5 653.7C1495.9 635.9 1520.6 632.4 1546.9 638.7C1576.5 645.9 1598.0 664.2 1611.5 691.0C1620.0 707.7 1620.4 725.6 1613.7 743.4C1613.0 745.2 1612.2 747.1 1611.1 748.7C1610.3 749.8 1608.9 750.2 1607.5 749.8C1605.8 749.5 1605.6 748.1 1605.6 746.8C1605.8 741.8 1606.1 736.8 1606.3 733.5z"}],bottom:"M1581.3 838.6C1582.1 843.4 1578.8 845.2 1576.6 847.5C1569.5 854.9 1562.2 862.3 1554.9 869.6C1341.6 1082.8 1128.5 1296.2 915.0 1509.2C891.6 1532.5 868.1 1555.6 844.6 1578.7C836.5 1586.6 832.4 1586.6 824.4 1578.9C822.0 1576.5 819.7 1574.2 817.4 1571.8C616.3 1370.8 415.5 1169.6 214.2 968.9C174.1 928.9 134.0 888.9 93.8 849.0C91.1 846.3 87.3 844.2 87.0 839.7C95.2 837.3 1543.8 836.2 1581.3 838.6z",bottomBox:[87,836.2,1582.1,1586.6]}],Ye={depth_base:"M9.5 3.1 9.5 11 7.7 11 10.5 14.6 13.3 11 11.5 11 11.5 3.1Z",depth_mid:"M5.2 12 9.6 12 9.6 13.8 13.2 11 9.6 8.2 9.6 10 5.2 10Z",depth_summit:"M8.24 1.65 11.35 4.76 10.07 6.03 14.6 6.6 14.03 2.07 12.76 3.35 9.65 0.24Z"},Je={snowfall_24h:"mdi:weather-snowy",snowfall_7d:"mdi:weather-snowy-heavy",snowfall_season:"mdi:snowflake",forecast_7d:"mdi:calendar-week",runs_open:"mdi:ski",lifts_open:"mdi:gondola",temperature_base:"mdi:thermometer",temperature_summit:"mdi:thermometer-chevron-up",snow_quality:"mdi:snowflake-variant"};function Qe(e){const t=Ye[e];return t?K`<svg class="stat-icon depth-icon" viewBox="0 0 24 24" aria-hidden="true">
    ${q`<path d=${"M1 21 7 12.5 10.5 16.5 16 8 23 21Z"} /><path d=${t} />`}
  </svg>`:K`<ha-icon .icon=${Je[e]}></ha-icon>`}const et={1:"#ccff66",2:"#ffff00",3:"#ff9900",4:"#ff0000",5:"#a00000"};function tt(e){const t=Xe[Math.min(Math.max(e,0),4)],[a,o,n,i]=t.bottomBox??[0,0,0,0],r=i-o,s=(a+n)/2,l=e>=5;return K`<svg class="avalanche-icon" viewBox=${t.viewBox} aria-hidden="true">
    ${q`
      <defs>
        <pattern id="avalanche-check" width="150" height="150" patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)">
          <rect width="150" height="150" fill="#e3000f" />
          <rect width="75" height="75" fill="#000" />
          <rect x="75" y="75" width="75" height="75" fill="#000" />
        </pattern>
      </defs>
      ${t.bottom?q`
            <path fill="#fff" d=${`M${s} ${o-r}L${n} ${o}L${s} ${i}L${a} ${o}Z`} />
            <path fill=${l?"url(#avalanche-check)":et[e]??"#fff"} d=${t.bottom} />
            <text x=${s} y=${o+.42*r} text-anchor="middle" dominant-baseline="central"
              font-size=${.72*r} font-weight="700" class="avalanche-number ${l?"inverse":""}"
              >${e}</text>`:V}
      ${t.layers.map(e=>q`<path fill=${e.fill} fill-rule="evenodd" d=${e.d} />`)}
    `}
  </svg>`}const at="https://www.snowsure.ai",ot="Data by SnowSure.ai";function nt(e){const t=new Map;for(const a of e){const e=a?.attributes.sources;if(Array.isArray(e))for(const a of e){if(!a||"string"!=typeof a.text||!a.text)continue;const e=a.name||a.text;t.has(e)||t.set(e,a)}}return[...t.values()]}class it extends de{constructor(){super(...arguments),this.credits=[],this.label="Sources",this._open=!1,this._onOutside=e=>{e.composedPath().includes(this)||this._setOpen(!1)},this._onKey=e=>{"Escape"===e.key&&(e.preventDefault(),this._setOpen(!1))}}disconnectedCallback(){super.disconnectedCallback(),this._setOpen(!1)}_setOpen(e){this._open=e;const t=e?"addEventListener":"removeEventListener";window[t]("click",this._onOutside,!0),window[t]("keydown",this._onKey)}render(){return this.credits.length?K`<button
        aria-label=${this.label}
        aria-expanded=${this._open?"true":"false"}
        aria-controls="sources"
        @click=${()=>this._setOpen(!this._open)}
      >
        <ha-icon icon="mdi:information-outline"></ha-icon>
      </button>
      <div id="sources" class="popover ${this._open?"open":""}">
        <div class="title">${this.label}</div>
        <ul>
          ${this.credits.map(e=>K`<li>
                ${e.url?.startsWith("https://")?K`<a href=${e.url} target="_blank" rel="noopener noreferrer">${e.text}</a>`:e.text}${e.license?K` <span class="license">· ${e.license}</span>`:V}
              </li>`)}
        </ul>
      </div>`:V}}it.styles=s`
    :host {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    button {
      display: inline-flex;
      padding: 0;
      border: none;
      background: none;
      color: var(--secondary-text-color);
      cursor: pointer;
      --mdc-icon-size: 16px;
    }

    button:hover,
    button[aria-expanded='true'] {
      color: var(--primary-color);
    }

    .popover {
      display: none;
      position: absolute;
      right: -4px;
      bottom: calc(100% + 8px);
      z-index: 10;
      box-sizing: border-box;
      width: max-content;
      /* Never wider than the card: both cards are size containers. */
      max-width: min(340px, calc(100cqw - 16px));
      padding: 8px 12px;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      background: var(--card-background-color, var(--ha-card-background, #fff));
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
      color: var(--primary-text-color);
      font-size: 0.7rem;
      line-height: 1.4;
      text-align: left;
      white-space: normal;
    }

    /* Bridges the gap to the icon, so the mouse can reach the links. */
    .popover::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 100%;
      height: 8px;
    }

    .popover.open {
      display: block;
    }

    /* Only real hover: on touch screens a tap would otherwise stick it open. */
    @media (hover: hover) {
      :host(:hover) .popover {
        display: block;
      }
    }

    .title {
      margin-bottom: 4px;
      font-weight: 500;
    }

    ul {
      display: flex;
      flex-direction: column;
      gap: 3px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    a {
      color: var(--primary-color);
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }

    .license {
      color: var(--secondary-text-color);
    }
  `,e([me({attribute:!1})],it.prototype,"credits",void 0),e([me()],it.prototype,"label",void 0),e([fe()],it.prototype,"_open",void 0),customElements.get("snowsure-credits")||customElements.define("snowsure-credits",it);const rt=18,st=86,lt=60,ct=[[22,st],[28,82],[33,76],[37,77],[42,66],[46,63],[50,54],[53,50],[56,36],[lt,rt]],dt=[[lt,rt],[63,26],[65,25],[69,36],[73,44],[76,42],[82,55],[90,62],[100,66]],ht=e=>e.map(([e,t])=>`${e},${t}`).join(" L"),pt=`M0,100 L0,87 L${ht([...ct,...dt.slice(1)])} L100,100 Z`,ut=`M60,18 L${ht(dt.slice(1))} L100,100 L47,100 L51,82 L54,64 L58,40 Z`;function mt(e){for(let t=ct.length-1;t>0;t--){const[a,o]=ct[t],[n,i]=ct[t-1];if(e>=Math.min(i,o)&&e<=Math.max(i,o))return i===o?n:n+(e-i)/(o-i)*(a-n)}return e>=st?22:lt}const ft=s`:host{display:block}ha-card{position:relative;height:100%;box-sizing:border-box;container:card/inline-size}.card-content{display:flex;flex-direction:column;gap:16px}.block{display:flex;flex-direction:column;gap:16px;min-width:0}.forecast-block{container:forecast/inline-size}.block:empty{display:none}@container card (min-width: 640px){.card-content{display:grid;grid-template-columns:minmax(0, 1fr) minmax(0, 1.15fr);grid-template-areas:"weather forecast" "stats forecast" "avalanche forecast" "mountain mountain" "webcams webcams" "footer footer";grid-template-rows:auto auto 1fr auto auto auto;column-gap:24px;row-gap:16px;align-items:start}.weather{grid-area:weather}.stats{grid-area:stats}.forecast-block{grid-area:forecast}.avalanche{grid-area:avalanche}.mountain{grid-area:mountain}.webcams-block{grid-area:webcams}.footer{grid-area:footer}}.hint{color:var(--secondary-text-color)}button{font:inherit;color:inherit;background:none;border:none;padding:0;margin:0;cursor:pointer;text-align:inherit}.header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:16px 16px 0;border-radius:var(--ha-card-border-radius, 12px) var(--ha-card-border-radius, 12px) 0 0}.header.with-image{height:152px;box-sizing:border-box;overflow:hidden;padding-bottom:16px;margin-bottom:0;color:#fff;background:linear-gradient(to bottom, rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.2) 45%, rgba(0, 0, 0, 0.7)),var(--hero) center/cover no-repeat}.header.with-image .tagline,.header.with-image .season,.header.with-image .score-rating{color:rgba(255,255,255,.85)}.header.with-image .name,.header.with-image .tagline,.header.with-image .season,.header.with-image .score-value,.header.with-image .score-rating{text-shadow:0 1px 3px rgba(0,0,0,.7)}.header.with-image .score{background:rgba(0,0,0,.35)}.header.with-image .chip{background:rgba(0,0,0,.55)}.header.with-image .trend{background:#1c1c1c;box-shadow:0 0 0 2px rgba(0,0,0,.35)}.badges{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.season{font-size:.8rem;color:var(--secondary-text-color)}.title{display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0}.name{font-size:1.3rem;font-weight:500;line-height:1.3;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden}.tagline{color:var(--secondary-text-color);font-size:.9rem;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden}.chip{font-size:.75rem;font-weight:500;padding:2px 10px;border-radius:12px;text-transform:uppercase;letter-spacing:.04em}.chip.open{background:rgba(var(--rgb-success-color, 67, 160, 71), 0.15);color:var(--success-color, #43a047)}.chip.closed{background:rgba(var(--rgb-error-color, 219, 68, 55), 0.15);color:var(--error-color, #db4437)}.score{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;width:72px;height:72px;border-radius:50%;border:4px solid var(--score-color);box-sizing:border-box;text-align:center}.score-value{font-size:1.5rem;font-weight:600;line-height:1}.score-rating{max-width:56px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.5rem;color:var(--secondary-text-color);margin-top:2px}.score{position:relative}.score-rings{display:none;position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}.score-rings circle{fill:none}.score-rings .track{opacity:.2}.score-rings .arc{stroke-linecap:round}.score-details{position:absolute;top:96px;right:12px;z-index:10;box-sizing:border-box;width:max-content;max-width:calc(100% - 24px);padding:10px 12px;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color, var(--ha-card-background, #fff));box-shadow:0 4px 16px rgba(0,0,0,.25);color:var(--primary-text-color);font-size:.8rem}.score-details .title{margin-bottom:6px;font-weight:500}.score-details ul{margin:0;padding:0;list-style:none}.score-details li{display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid var(--divider-color)}.score-details .dot{flex:none;width:10px;height:10px;border-radius:2px}.score-details .label{flex:1}.score-details .points{margin-left:16px;font-weight:600;font-variant-numeric:tabular-nums}.score-details .history{margin-top:6px;padding:0;border:none;background:none;color:var(--primary-color);font:inherit;cursor:pointer}@container card (min-width: 420px){.score-details{top:128px}.score.with-rings{width:104px;height:104px;border:none}.score.with-rings .score-rings{display:block}}.trend{position:absolute;bottom:-6px;right:-6px;display:flex;align-items:center;justify-content:center;width:24px;height:24px;box-sizing:border-box;border-radius:50%;--mdc-icon-size: 16px;background:var(--card-background-color, #fff);box-shadow:0 0 0 2px var(--card-background-color, #fff);color:var(--secondary-text-color)}.trend.improving{color:var(--success-color, #43a047)}.trend.declining,.trend.worsening{color:var(--error-color, #db4437)}.weather{display:flex;align-items:center;gap:8px;width:100%}.weather ha-icon{color:var(--state-icon-color, var(--paper-item-icon-color))}.weather-text{flex:1;min-width:0}.weather-temps{display:flex;gap:12px;color:var(--secondary-text-color);font-size:.9rem;white-space:nowrap}.stats{container:stats/inline-size;display:grid;grid-template-columns:repeat(var(--stat-columns, 4), minmax(0, 1fr));gap:8px}.stat{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:98px;box-sizing:border-box;padding:8px 4px;border-radius:12px;background:var(--secondary-background-color);text-align:center}.stat ha-icon,.stat .depth-icon{--mdc-icon-size: 20px;color:var(--state-icon-color, var(--paper-item-icon-color))}.depth-icon{width:20px;height:20px;fill:currentColor}.stat-value{font-size:1.05rem;font-weight:500;white-space:nowrap}.stat-label{font-size:.75rem;color:var(--secondary-text-color);hyphens:auto;overflow-wrap:anywhere}@container stats (max-width: 400px){.stats>.stat{min-height:84px;padding:6px 2px;border-radius:10px}.stats>.stat ha-icon,.stats>.stat .depth-icon{--mdc-icon-size: 18px;width:18px;height:18px}.stat-value{font-size:.92rem}.stat-label{font-size:.68rem;line-height:1.2}.stat-extra{font-size:.62rem}}@container forecast (max-width: 420px){.band-label-text,.band-height{display:none}}.stat-extra{font-size:.7rem;color:var(--secondary-text-color);opacity:.8}.section-title{display:flex;align-items:baseline;gap:12px;font-weight:500;margin-bottom:-8px;white-space:nowrap;min-width:0}.section-title .secondary{font-weight:400;min-width:0;overflow:hidden;text-overflow:ellipsis}.confidence{margin-left:auto;font-size:.7rem;font-weight:500;padding:1px 8px;border-radius:10px;background:var(--secondary-background-color);color:var(--secondary-text-color)}.confidence.low{color:var(--warning-color, #ffa600)}.confidence.high{color:var(--success-color, #43a047)}.band-switch{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:-8px}.band-label{display:inline-flex;align-items:center;gap:4px;margin-right:2px;font-size:.75rem;color:var(--info-color, #039be5)}.band-label ha-icon{--mdc-icon-size: 16px}.band{display:inline-flex;align-items:baseline;gap:4px;padding:3px 10px;border-radius:12px;border:1px solid rgba(var(--rgb-info-color, 3, 155, 229), 0.35);color:var(--secondary-text-color)}.band.active{background:rgba(var(--rgb-info-color, 3, 155, 229), 0.22);border-color:rgba(0,0,0,0);color:var(--primary-text-color)}.band-name{font-size:.78rem;font-weight:500}.band-height{font-size:.7rem;opacity:.75}.band-temp{--mdc-icon-size: 13px;display:inline-flex;align-self:center;height:13px;margin:-2px -5px -2px -3px;opacity:.75}.forecast{--weekday-height: 20px;--chart-height: 120px;position:relative;display:grid;grid-template-columns:repeat(var(--days), minmax(0, 1fr));width:100%;font-size:.75rem}.day{display:flex;width:100%;box-sizing:border-box;border-radius:0;flex-direction:column;align-items:center;min-width:0}.day+.day{border-left:1px solid rgba(127,127,127,.12)}.weekday{height:var(--weekday-height);line-height:var(--weekday-height);color:var(--secondary-text-color);text-transform:uppercase;font-size:.7rem;letter-spacing:.04em}.bar-track{display:flex;width:100%;height:var(--chart-height);display:flex;align-items:flex-end;justify-content:center}.bar{display:block;width:55%;max-width:28px;background:rgba(var(--rgb-info-color, 3, 155, 229), var(--bar-alpha, 0.25));border-radius:4px 4px 0 0}.day.today{border-radius:8px;background:rgba(var(--rgb-info-color, 3, 155, 229), 0.08)}.day.today .weekday{color:var(--info-color, #039be5);font-weight:600}.amount{height:1.3em;line-height:1.3em;padding-top:4px;font-weight:500;color:var(--info-color, #039be5)}.temp-chart{position:absolute;left:0;right:0;top:var(--weekday-height);height:var(--chart-height);pointer-events:none}.temp-chart svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.temp-line{fill:none;stroke-width:2.5;stroke-linecap:round;vector-effect:non-scaling-stroke}.temp-line.min{stroke-width:2;stroke-dasharray:5 4}.temp-dot{position:absolute;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:var(--temp-color)}.temp-label{position:absolute;font-size:.72rem;font-weight:500;white-space:nowrap;color:var(--temp-color);color:color-mix(in srgb, var(--temp-color) 70%, var(--primary-text-color));text-shadow:0 0 2px var(--card-background-color, #fff),0 0 4px var(--card-background-color, #fff)}.temp-label.max{transform:translate(-50%, calc(-100% - 5px))}.temp-label.min{transform:translate(-50%, 5px)}.webcams{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 16px)/3);gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin}.webcam{scroll-snap-align:start;position:relative;overflow:hidden;border-radius:10px;aspect-ratio:16/9;background:var(--secondary-background-color)}.webcam img{width:100%;height:100%;object-fit:cover;display:block}.panorama-badge{display:none;position:absolute;top:6px;right:6px;padding:3px;border-radius:50%;--mdc-icon-size: 16px;color:#fff;background:rgba(0,0,0,.45)}.webcam.panorama .panorama-badge{display:inline-flex}.webcam-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:.75rem;color:var(--secondary-text-color);cursor:default}.webcam-name{position:absolute;left:0;right:0;bottom:0;padding:12px 8px 4px;font-size:.7rem;color:#fff;background:linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.7));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.webcam-credit{display:block;font-size:.6rem;opacity:.8;overflow:hidden;text-overflow:ellipsis}.avalanche{display:flex;align-items:center;gap:12px;width:100%;min-height:42px}.avalanche.none{gap:8px;color:var(--secondary-text-color);font-size:.85rem}.avalanche a{margin-left:auto;color:var(--secondary-text-color)}.level{flex:none;display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:6px;background:var(--level-color);color:#000;font-weight:700}.avalanche.expired .level{opacity:.5}.secondary.expired{color:var(--warning-color, #ffa600)}.avalanche-text .secondary{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.avalanche-text{display:flex;flex-direction:column;min-width:0}.secondary{font-size:.8rem;color:var(--secondary-text-color)}.links{display:flex;gap:12px}.meta{display:flex;align-items:center;gap:6px;margin-left:auto}.footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:.75rem;color:var(--secondary-text-color)}.footer a{color:var(--primary-color);text-decoration:none}.card-content.no-data{display:flex;align-items:stretch}.outage{display:flex;align-items:center;gap:16px;padding:16px;border-radius:12px;background:rgba(127,127,127,.12);color:var(--secondary-text-color)}.outage ha-icon{flex:none;--mdc-icon-size: 32px}.outage strong{display:block;font-weight:500;color:var(--primary-text-color)}dialog{width:min(1200px,95vw);height:min(1000px,90vh);max-width:none;max-height:none;padding:0;border:none;border-radius:var(--ha-dialog-border-radius, 24px);background:var(--card-background-color, var(--ha-card-background, #fff));color:var(--primary-text-color);overflow:hidden}dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:rgba(0,0,0,.6)}dialog iframe{flex:1;width:100%;border:none;background:var(--secondary-background-color)}dialog .map-view{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:0 16px 16px;overflow:auto;cursor:zoom-in}dialog .map-view img{max-width:100%;max-height:100%;object-fit:contain;border-radius:8px}dialog .map-view.zoomed{display:block;cursor:zoom-out}dialog .map-view.zoomed img{max-width:none;max-height:none}@media(max-width: 600px){dialog{width:100vw;height:100dvh;border-radius:0}}dialog.webcam-dialog{height:fit-content;max-height:90vh}@media(max-width: 600px){dialog.webcam-dialog{height:100dvh;max-height:none}}.cam-body{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center}.cam-stage{position:relative;min-height:0;display:flex}.cam-view{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;padding:0 16px 16px;outline:none}.cam-view img{max-width:100%;max-height:calc(90vh - 120px);object-fit:contain;border-radius:8px;user-select:none}.panorama .cam-view{padding-bottom:12px;justify-content:flex-start;overflow-x:auto;overflow-y:hidden;cursor:grab;overscroll-behavior-x:contain;scrollbar-width:none}.panorama .cam-view:active{cursor:grabbing}.panorama .cam-view img{flex:none;height:min(60vh,560px);max-width:none;max-height:none}.cam-arrow{display:none;position:absolute;top:calc(50% - 6px);translate:0 -50%;width:44px;height:44px;align-items:center;justify-content:center;border-radius:50%;color:#fff;background:rgba(0,0,0,.45);--mdc-icon-size: 28px}.cam-arrow:hover,.cam-arrow:focus-visible{background:rgba(0,0,0,.65)}.cam-arrow.start{left:24px}.cam-arrow.end{right:24px}.panorama:not(.at-start) .cam-arrow.start,.panorama:not(.at-end) .cam-arrow.end{display:inline-flex}.cam-overview{display:none;position:relative;align-self:center;max-width:calc(100% - 32px);margin:0 16px 16px;padding:0;overflow:hidden;border-radius:6px;cursor:grab;touch-action:none;user-select:none}.cam-overview:active{cursor:grabbing}.panorama .cam-overview{display:block}.cam-overview img{display:block;height:44px;max-width:100%;object-fit:cover}.cam-window{position:absolute;top:0;bottom:0;left:var(--window-left, 0);width:var(--window-width, 100%);border:2px solid #fff;border-radius:6px;box-sizing:border-box;box-shadow:0 0 0 100vw rgba(0,0,0,.45);pointer-events:none}.dialog-subtitle{display:block;font-size:.8rem;font-weight:normal;color:var(--secondary-text-color);overflow:hidden;text-overflow:ellipsis}.dialog-header{display:flex;align-items:center;gap:4px;padding:8px 8px 8px 20px}.map-tabs{display:flex;gap:8px;padding:0 16px 12px;overflow-x:auto;scrollbar-width:none}.map-tab{flex:none;padding:6px 14px;border-radius:16px;font-size:.85rem;white-space:nowrap;border:1px solid var(--divider-color, rgba(127, 127, 127, 0.3));color:var(--secondary-text-color)}.map-tab.active{border-color:rgba(0,0,0,0);background:rgba(var(--rgb-primary-color, 3, 169, 244), 0.18);color:var(--primary-color)}.dialog-title{flex:1;min-width:0;font-size:1.1rem;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.icon-button{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;color:var(--secondary-text-color);text-align:center}.icon-button:hover,.icon-button:focus-visible{background:rgba(127,127,127,.15)}.mountain{container:mountain/inline-size;position:relative;height:200px;border-radius:12px;overflow:hidden;background:linear-gradient(to bottom, color-mix(in srgb, #4a8fd4 30%, transparent), color-mix(in srgb, #4a8fd4 6%, transparent));--mountain-text: var(--primary-text-color);--mountain-halo: var(--card-background-color, var(--ha-card-background, #fff))}.mountain-art{position:absolute;inset:0;width:100%;height:100%}.mountain-back{fill:color-mix(in srgb, #6f8fb8 30%, transparent)}.mountain-rock{fill:#8796ab}.mountain-snow{fill:#f7faff}.mountain-shadow{fill:rgba(44,92,160,.22)}.mountain-edge{fill:none;stroke:color-mix(in srgb, #3c4d66 45%, transparent);stroke-width:1;vector-effect:non-scaling-stroke}.mountain-dot{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:var(--primary-color);box-shadow:0 0 0 2px var(--mountain-halo)}.freezing-line{position:absolute;left:0;right:0;border-top:1.5px dashed #2f80d1;opacity:.8}.freezing-label{position:absolute;right:8px;top:8px;transform:translateY(-50%);padding:2px 8px;border:none;border-radius:10px;background:#2f80d1;color:#fff;font:inherit;font-size:.75rem;font-weight:500;white-space:nowrap;cursor:pointer}.freezing-label.is-above,.freezing-label.is-below{transform:none}.freezing-label.is-below{top:auto;bottom:8px}.mountain-label{position:absolute;display:flex;flex-direction:column;gap:1px;padding:0;border:none;background:none;color:var(--mountain-text);font:inherit;text-align:left;cursor:pointer;text-shadow:0 0 3px var(--mountain-halo),0 0 6px var(--mountain-halo)}.mountain-label.summit,.mountain-label.mid{align-items:flex-end;text-align:right;transform:translateY(-30%)}.mountain-place{font-size:.75rem;color:var(--secondary-text-color);white-space:nowrap}.mountain-value{display:flex;align-items:center;gap:6px;font-size:1.15rem;font-weight:600;white-space:nowrap}.mountain-temp{padding:0 6px;border-radius:8px;font-size:.8rem;font-weight:600;text-shadow:none;color:color-mix(in srgb, var(--temp-color) 70%, #000);background:color-mix(in srgb, var(--temp-color) 22%, var(--mountain-halo))}.mountain-extra{font-size:.75rem;color:var(--secondary-text-color)}.mountain-avalanche{position:absolute;left:10px;top:10px;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:0;border:none;background:none;color:var(--mountain-text);font:inherit;cursor:pointer}.avalanche-icon{height:44px;width:auto;overflow:visible;filter:drop-shadow(0 1px 1px rgba(0, 0, 0, 0.25))}.avalanche-number{fill:#000;font-family:Arial,Helvetica,sans-serif}.avalanche-number.inverse{fill:#fff;stroke:#000;stroke-width:30px;paint-order:stroke}.mountain-avalanche-label{font-size:.7rem;font-weight:500;white-space:nowrap;text-shadow:0 0 3px var(--mountain-halo),0 0 6px var(--mountain-halo)}.mountain-avalanche.none .avalanche-icon{opacity:.6}.mountain-avalanche.none .mountain-avalanche-label{color:var(--secondary-text-color)}.mountain-avalanche.expired .avalanche-icon{opacity:.45}.mountain-avalanche.expired .mountain-avalanche-label{color:var(--warning-color, #ffa600)}.forecast.pick-days .day{cursor:pointer}.forecast.pick-days .day:focus-visible{outline:2px solid var(--primary-color);outline-offset:-2px}.band:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}.forecast .day.picked{background:color-mix(in srgb, var(--primary-color) 16%, transparent);box-shadow:inset 0 0 0 1.5px var(--primary-color)}.mountain-day{position:absolute;left:10px;top:10px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:5px 8px;border:none;border-radius:10px;background:color-mix(in srgb, var(--mountain-halo) 85%, transparent);color:var(--mountain-text);font:inherit;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.12)}.mountain-day-date{display:flex;align-items:center;gap:4px;font-size:.8rem;font-weight:600;white-space:nowrap}.mountain-day-date ha-icon{--mdc-icon-size: 14px;color:var(--secondary-text-color)}.mountain-day-sub{font-size:.75rem;color:var(--secondary-text-color);white-space:nowrap}.mountain-day-values{display:flex;align-items:center;gap:4px;font-size:.75rem;color:var(--secondary-text-color);white-space:nowrap}.mountain.day-view .mountain-value{color:var(--primary-color)}@container mountain (max-width: 420px){.mountain-day{padding:3px 6px}.mountain-day-values{display:none}}.forecast-trend{display:inline-flex;align-items:center;flex:none;gap:1px;padding:1px 6px 1px 3px;border-radius:10px;font-size:.75rem;font-weight:500;white-space:nowrap}.forecast-trend ha-icon{--mdc-icon-size: 14px}.forecast-trend.up{color:var(--success-color, #2e7d32);background:color-mix(in srgb, var(--success-color, #2e7d32) 14%, transparent)}.forecast-trend.down{color:var(--warning-color, #ef6c00);background:color-mix(in srgb, var(--warning-color, #ef6c00) 14%, transparent)}@container forecast (max-width: 420px){.forecast-trend{padding:1px 3px}.trend-amount{display:none}.section-title:has(.forecast-trend) .total-days{display:none}}.forecast .day.bluebird{background:linear-gradient(to bottom, color-mix(in srgb, #e0a100 18%, transparent), transparent 70%)}.bluebird-icon{--mdc-icon-size: 12px;margin-left:2px;color:#e0a100;vertical-align:-1px}.chip.bluebird,.header.with-image .chip.bluebird{display:inline-flex;align-items:center;gap:3px;color:#3d2c00;background:color-mix(in srgb, #e0a100 85%, #fff)}.chip.bluebird ha-icon,.header.with-image .chip.bluebird ha-icon{--mdc-icon-size: 14px}.mountain-day-bluebird{display:flex;align-items:center;gap:3px;font-size:.75rem;font-weight:600;color:#8a6200;white-space:nowrap}.mountain-day-bluebird ha-icon{--mdc-icon-size: 14px;color:#e0a100}.mountain.bluebird{background:linear-gradient(to bottom, #6fb0ef, color-mix(in srgb, #6fb0ef 20%, transparent))}.mountain.bluebird .mountain-value{color:var(--primary-text-color)}@container mountain (max-width: 420px){.mountain-day-bluebird .bluebird-text{display:none}}`
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,gt=2;let bt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,a){this._$Ct=e,this._$AM=t,this._$Ci=a}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:_t}=se,wt=e=>e,vt=()=>document.createComment(""),yt=(e,t,a)=>{const o=e._$AA.parentNode,n=void 0===t?e._$AB:t._$AA;if(void 0===a){const t=o.insertBefore(vt(),n),i=o.insertBefore(vt(),n);a=new _t(t,i,e,e.options)}else{const t=a._$AB.nextSibling,i=a._$AM,r=i!==e;if(r){let t;a._$AQ?.(e),a._$AM=e,void 0!==a._$AP&&(t=e._$AU)!==i._$AU&&a._$AP(t)}if(t!==n||r){let e=a._$AA;for(;e!==t;){const t=wt(e).nextSibling;wt(o).insertBefore(e,n),e=t}}}return a},xt=(e,t,a=e)=>(e._$AI(t,a),e),Ct={},$t=(e,t=Ct)=>e._$AH=t,kt=e=>{e._$AR(),e._$AA.remove()},St=(e,t,a)=>{const o=new Map;for(let n=t;n<=a;n++)o.set(e[n],n);return o},zt=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends bt{constructor(e){if(super(e),e.type!==gt)throw Error("repeat() can only be used in text expressions")}dt(e,t,a){let o;void 0===a?a=t:void 0!==t&&(o=t);const n=[],i=[];let r=0;for(const t of e)n[r]=o?o(t,r):r,i[r]=a(t,r),r++;return{values:i,keys:n}}render(e,t,a){return this.dt(e,t,a).values}update(e,[t,a,o]){const n=(e=>e._$AH)(e),{values:i,keys:r}=this.dt(t,a,o);if(!Array.isArray(n))return this.ut=r,i;const s=this.ut??=[],l=[];let c,d,h=0,p=n.length-1,u=0,m=i.length-1;for(;h<=p&&u<=m;)if(null===n[h])h++;else if(null===n[p])p--;else if(s[h]===r[u])l[u]=xt(n[h],i[u]),h++,u++;else if(s[p]===r[m])l[m]=xt(n[p],i[m]),p--,m--;else if(s[h]===r[m])l[m]=xt(n[h],i[m]),yt(e,l[m+1],n[h]),h++,m--;else if(s[p]===r[u])l[u]=xt(n[p],i[u]),yt(e,n[h],n[p]),p--,u++;else if(void 0===c&&(c=St(r,u,m),d=St(s,h,p)),c.has(s[h]))if(c.has(s[p])){const t=d.get(r[u]),a=void 0!==t?n[t]:null;if(null===a){const t=yt(e,n[h]);xt(t,i[u]),l[u]=t}else l[u]=xt(a,i[u]),yt(e,n[h],a),n[t]=null;u++}else kt(n[p]),p--;else kt(n[h]),h++;for(;u<=m;){const t=yt(e,l[m+1]);xt(t,i[u]),l[u++]=t}for(;h<=p;){const e=n[h++];null!==e&&kt(e)}return this.ut=r,$t(e,l),G}}),At=s`:host{display:block}ha-card{padding:12px 16px 8px;container-type:inline-size}.head{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 8px;margin-bottom:8px;min-width:0}.title{font-size:1.15rem;font-weight:500;white-space:nowrap}.secondary{font-size:.8rem;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.band-switch{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:6px}.band-label{display:inline-flex;align-items:center;gap:4px;margin-right:2px;font-size:.75rem;color:var(--info-color, #039be5)}.band-label ha-icon{--mdc-icon-size: 16px}.band{padding:3px 10px;border-radius:12px;border:1px solid rgba(var(--rgb-info-color, 3, 155, 229), 0.35);background:none;color:var(--secondary-text-color);font:inherit;font-size:.78rem;font-weight:500;cursor:pointer}.band.active{background:rgba(var(--rgb-info-color, 3, 155, 229), 0.22);border-color:rgba(0,0,0,0);color:var(--primary-text-color)}.rows{list-style:none;margin:0;padding:0}.rows li+li{border-top:1px solid rgba(127,127,127,.14)}.row{display:grid;grid-template-columns:20px minmax(0, 1fr) minmax(70px, 34%) 34px;align-items:center;gap:10px;width:100%;padding:8px 0;border:none;background:none;color:var(--primary-text-color);font:inherit;text-align:left;cursor:pointer}@container (max-width: 400px){.row{grid-template-columns:20px minmax(0, 1fr) minmax(64px, 22%) 34px}}.rank{font-size:.85rem;font-weight:600;color:var(--secondary-text-color);text-align:center}.resort{display:flex;flex-direction:column;gap:2px;min-width:0}.name{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.facts{display:flex;align-items:center;flex-wrap:wrap;gap:2px 6px;font-size:.75rem;color:var(--secondary-text-color);white-space:nowrap}.status{font-weight:500}.status.open{color:var(--success-color, #2e7d32)}.status.closed{color:var(--error-color, #c62828)}.avalanche-icon{height:18px;width:auto;flex:none}.avalanche-number{fill:#000;font-family:Arial,Helvetica,sans-serif}.avalanche-number.inverse{fill:#fff}.snow{display:flex;flex-direction:column;align-items:flex-end;gap:3px}.amount{font-weight:600;white-space:nowrap}.track{width:100%;height:6px;border-radius:3px;background:color-mix(in srgb, var(--primary-color) 12%, transparent);overflow:hidden}.bar{display:block;height:100%;border-radius:3px;background:var(--primary-color);transition:width 400ms cubic-bezier(0.2, 0, 0, 1)}.rows li{position:relative;background:var(--ha-card-background, var(--card-background-color, #fff))}@media(prefers-reduced-motion: reduce){.bar{transition:none}}.score{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;border:3px solid var(--score-color);box-sizing:border-box;font-size:.8rem;font-weight:700}.score.empty{border:none}.empty{padding:12px 0;color:var(--secondary-text-color)}.footer{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding-top:6px;font-size:.75rem}.footer a{color:var(--primary-color);text-decoration:none}`,Mt="snowsure-compare-card",Et=`${Mt}-editor`,Tt=["snowfall","score","depth"],Lt={days:3,sort:"snowfall"};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Pt extends de{static async getConfigElement(){return document.createElement(Et)}static getStubConfig(){return{}}setConfig(e){if(!e||"object"!=typeof e)throw new Error("Invalid configuration");const t=Be(e.days);this._config={...e,devices:Array.isArray(e.devices)?e.devices.filter(e=>"string"==typeof e):void 0,days:null===t?Lt.days:Math.min(Math.max(Math.round(t),1),14),band:_e.includes(e.band)?e.band:void 0,sort:Tt.includes(e.sort)?e.sort:Lt.sort},this._band=void 0}get _activeBand(){return this._band??this._config?.band}getCardSize(){return 1+(this._config?.devices?.length||4)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_rows(){const e=this.hass,t=this._config,a=(t.devices?.length?t.devices:ke(e)).map(a=>function(e,t,a,o){const{byKey:n}=$e(e,t),i=n.forecast_7d;if(!i&&!n.score)return null;const r=i?.attributes.daily??[],s=i?.attributes.point_band??"mid",l=o??s,c=r.slice(0,a).map(e=>Be(e[`snowfall_${l}`])??(l===s?Be(e.snowfall):null)).filter(e=>null!==e),d=e=>Se(e)?Be(e.state):null,h=e.devices?.[t];return{device:t,name:h?.name_by_user||h?.name||t,snowfall:c.length?c.reduce((e,t)=>e+t,0):null,score:d(n.score),scoreColor:n.score?.attributes.rating_color,depth:d(n.depth_summit),open:Se(n.open)?"on"===n.open.state:void 0,avalanche:d(n.avalanche_level),point:s,forecast:i,depthEntity:n.depth_summit,inches:"in"===i?.attributes.unit_of_measurement}}(e,a,t.days,this._activeBand)).filter(e=>null!==e);return function(e,t){const a=e=>"score"===t?e.score:"depth"===t?e.depth:e.snowfall;return[...e].sort((e,t)=>{const[o,n]=[a(e),a(t)];return null===o&&null===n?e.name.localeCompare(t.name):null===o?1:null===n?-1:n-o||e.name.localeCompare(t.name)})}(a,t.sort)}shouldUpdate(e){return Ae(e,this.hass)}willUpdate(e){this._tops=e.has("_band")?this._rowTops():void 0}updated(){const e=this._tops;if(this._tops=void 0,e?.size&&!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)for(const[t,a]of this._rowTops()){const o=this.shadowRoot.querySelector(`li[data-device="${CSS.escape(t)}"]`),n=e.get(t);o&&void 0!==n&&n!==a&&"function"==typeof o.animate&&o.animate([{transform:`translateY(${n-a}px)`},{transform:"none"}],{duration:400,easing:"cubic-bezier(0.2, 0, 0, 1)"})}}_rowTops(){const e=new Map;return this.shadowRoot?.querySelectorAll("li[data-device]").forEach(t=>{e.set(t.dataset.device,t.getBoundingClientRect().top)}),e}render(){if(!this.hass||!this._config)return V;const e=this.hass,t=this._config,a=this._rows(),o=Math.max(...a.map(e=>e.snowfall??0),5),n=t.title??Pe(e,"compare.title"),i=nt(a.map(t=>$e(e,t.device).byKey.updated_at));return K`
      <ha-card>
        <div class="head">
          <span class="title">${n}</span>
          <span class="secondary"
            >${Pe(e,"snowfall"===t.sort&&1===t.days?"compare.sort_snowfall_today":`compare.sort_${t.sort}`,{days:t.days})}</span
          >
        </div>
        ${this._renderBandSwitch(a)}
        ${0===a.length?K`<div class="empty">${Pe(e,"compare.empty")}</div>`:K`<ol class="rows">
                ${zt(a,e=>e.device,(e,t)=>this._renderRow(e,t,o))}
              </ol>`}
        <div class="footer">
          <a href=${at} target="_blank" rel="noopener noreferrer">${ot}</a>
          <snowsure-credits .credits=${i} .label=${Pe(e,"card.sources")}></snowsure-credits>
        </div>
      </ha-card>
    `}_renderBandSwitch(e){const t=this.hass,a=new Set(e.map(e=>e.point)),o=this._activeBand??(1===a.size?[...a][0]:void 0);return K`
      <div class="band-switch" role="group" aria-label=${Pe(t,"card.snowfall_at")}>
        <span class="band-label"
          ><ha-icon icon="mdi:snowflake"></ha-icon><span>${Pe(t,"card.snowfall_at")}</span></span
        >
        ${_e.map(e=>K`
            <button
              type="button"
              class="band ${e===o?"active":""}"
              aria-pressed=${e===o?"true":"false"}
              @click=${()=>this._band=e}
            >
              ${Pe(t,`card.band.${e}`)}
            </button>
          `)}
      </div>
    `}_renderRow(e,t,a){const o=this.hass,n=e.inches?"in":"cm",i=null===e.snowfall?"–":`${Oe((r=e.snowfall,e.inches?r/2.54:r),o,{maximumFractionDigits:e.snowfall<10?1:0})} ${n}`;var r;const s=e.depthEntity?.attributes.unit_of_measurement??"cm",l=null===e.depth?null:`${Oe(e.depth,o,{maximumFractionDigits:0})} ${s}`;return K`
      <li data-device=${e.device}>
        <button
          class="row"
          @click=${()=>e.forecast&&Ze(this,"hass-more-info",{entityId:e.forecast.entity_id})}
        >
          <span class="rank">${t+1}</span>
          <span class="resort">
            <span class="name">${e.name}</span>
            <span class="facts">
              ${void 0!==e.open?K`<span class="status ${e.open?"open":"closed"}"
                      >${Pe(o,e.open?"card.open":"card.closed")}</span
                    >`:V}
              ${l?K`<span>${Pe(o,"card.summit")} ${l}</span>`:V}
              ${null!==e.avalanche?tt(e.avalanche):V}
            </span>
          </span>
          <span class="snow">
            <span class="amount">${i}</span>
            <span class="track"
              ><span class="bar" style="width: ${Math.round((e.snowfall??0)/a*100)}%"></span
            ></span>
          </span>
          ${null!==e.score?K`<span class="score" style="--score-color: ${e.scoreColor||"var(--primary-color)"}"
                  >${Oe(e.score,o,{maximumFractionDigits:0})}</span
                >`:K`<span class="score empty"></span>`}
        </button>
      </li>
    `}}Pt.styles=r(At),e([me({attribute:!1})],Pt.prototype,"hass",void 0),e([fe()],Pt.prototype,"_config",void 0),e([fe()],Pt.prototype,"_band",void 0);class Dt extends de{constructor(){super(...arguments),this._computeLabel=e=>Pe(this.hass,`compare.editor.${e.name}`)}setConfig(e){this._config={...Lt,...e}}schema(){const e=this.hass;return[{name:"title",selector:{text:{}}},{name:"devices",selector:{device:{multiple:!0,filter:[{integration:"snowsure"}]}}},{name:"sort",selector:{select:{mode:"dropdown",options:Tt.map(t=>({value:t,label:Pe(e,`compare.editor.sort_${t}`)}))}}},{name:"days",selector:{number:{min:1,max:14,step:1,mode:"slider"}}},{name:"band",selector:{select:{mode:"dropdown",options:[{value:"auto",label:Pe(e,"editor.band_auto")},..._e.map(t=>({value:t,label:Pe(e,`card.band.${t}`)}))]}}}]}_valueChanged(e){if(e.stopPropagation(),!this._config)return;const t={...this._config,...e.detail.value};t.band&&"auto"!==t.band||delete t.band,t.title||delete t.title,t.devices?.length||delete t.devices,t.days===Lt.days&&delete t.days,t.sort===Lt.sort&&delete t.sort,this._config=t,Ze(this,"config-changed",{config:t})}render(){return this.hass&&this._config?K`
      <ha-form
        .hass=${this.hass}
        .data=${{...Lt,...this._config,band:this._config.band??"auto"}}
        .schema=${this.schema()}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:V}}e([me({attribute:!1})],Dt.prototype,"hass",void 0),e([fe()],Dt.prototype,"_config",void 0),customElements.get(Mt)||customElements.define(Mt,Pt),customElements.get(Et)||customElements.define(Et,Dt),window.customCards=window.customCards||[],window.customCards.some(e=>e.type===Mt)||window.customCards.push({type:Mt,name:"SnowSure Compare",description:"Several SnowSure ski resorts ranked by the new snow of the next days, score or snow depth.",documentationURL:"https://github.com/timmaurice/snowsure",preview:!0});const Ot=s`﻿:host{display:block}button{margin:0;border:none;font:inherit;color:inherit;cursor:pointer}.info{display:flex;flex-direction:column;min-width:0;text-align:start}.name,.fact{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.facts{display:flex;flex-wrap:wrap;height:16px;overflow:hidden}.fact{display:flex;align-items:center;max-width:100%}.fact ha-icon,.fact svg{width:14px;height:14px;margin-inline-end:3px;fill:currentColor;color:var(--secondary-text-color);--mdc-icon-size: 14px}.fact+.fact::before{content:" · ";white-space:pre}ha-card{overflow:hidden}.row{display:flex;align-items:center;gap:10px;box-sizing:border-box;width:100%;height:calc(56px - 2*var(--ha-card-border-width, 1px));padding:0 10px;background:none}.row.hint{color:var(--secondary-text-color)}.row:focus-visible{outline:2px solid var(--primary-color);outline-offset:-2px;border-radius:var(--ha-card-border-radius, 12px)}.row .name{font-size:14px;font-weight:500;line-height:20px;color:var(--primary-text-color)}.row .facts{font-size:12px;line-height:16px;color:var(--secondary-text-color)}.score{flex:none;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:color-mix(in srgb, var(--score-color, var(--disabled-color, #bdbdbd)) 20%, transparent);color:color-mix(in srgb, var(--score-color, var(--secondary-text-color)) 50%, var(--primary-text-color));font-size:14px;font-weight:700;--mdc-icon-size: 20px}.badge{display:flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;height:var(--ha-badge-size, 36px);max-width:100%;padding:0 12px 0 8px;border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));border-radius:var(--ha-badge-border-radius, 18px);background:var(--ha-card-background, var(--card-background-color, #fff));box-shadow:var(--ha-card-box-shadow, none);font-size:12px;font-weight:500;color:var(--primary-text-color)}.badge>ha-icon{flex:none;color:var(--secondary-text-color);--mdc-icon-size: var(--ha-badge-icon-size, 18px)}.badge .score{width:26px;height:26px;margin-inline-start:-3px;font-size:11px;--mdc-icon-size: 16px}.badge:focus-visible{outline:2px solid var(--primary-color)}.badge .name{font-size:10px;line-height:12px;color:var(--secondary-text-color)}.badge .facts{line-height:16px}dialog{width:min(1000px,95vw);max-width:none;max-height:95vh;max-height:95dvh;padding:0;border:none;background:none;color:var(--primary-text-color);overflow:hidden auto;overscroll-behavior:contain}dialog::backdrop{background:rgba(0,0,0,.6)}@media(max-width: 600px){dialog{width:100vw;height:100dvh;max-height:none;--ha-card-border-radius: 0}}.bar{position:sticky;top:0;z-index:10;display:flex;justify-content:flex-end;padding:4px;pointer-events:none}.close{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;pointer-events:auto}.close:focus-visible{outline:2px solid #fff;outline-offset:-4px}`,Bt="snowsure-tile-card",Nt="snowsure-badge",Rt=["depth_summit","snowfall_24h"],jt=["depth_summit"],Ut="https://github.com/timmaurice/snowsure";class Wt extends de{constructor(){super(...arguments),this._cardName="",this._close=()=>{const e=this.shadowRoot?.querySelector("dialog");e?.open&&"function"==typeof e.close&&e.close(),this._card=void 0}}setConfig(e){if(!e||"object"!=typeof e)throw new Error("Invalid configuration");this._config=e}shouldUpdate(e){return Boolean(this._card)||Ae(e,this.hass)}willUpdate(){this._card&&(this._card.hass=this.hass)}render(){return this.hass&&this._config?K`${this._renderContent()}${this._card?this._renderDialog():V}`:V}_resort(e){const t=this.hass,a=$e(t,e),{byKey:o}=a;if(!Object.keys(o).length)return;const{name:n,stats:i}=this._config,r=t.devices?.[e],s=n||r?.name_by_user||r?.name||"SnowSure",{score:l}=o,c=this._status(o),d=(Array.isArray(i)?i:this._defaultStats).filter(e=>we.includes(e)&&Se(o[e])).map(e=>({key:e,value:Ge(t,e,o[e])})),h=[je(a)&&[Pe(t,"outage.title"),Fe(t,e,this)].filter(Boolean).join(". "),c,...d.map(({key:e,value:a})=>`${Pe(t,`card.${e}`)} ${a}`)];return{device:e,name:s,open:Se(o.open)?"on"===o.open.state:void 0,status:c,values:d,score:Se(l)?Be(l.state):null,color:Se(l)?l.attributes.rating_color:void 0,label:`${s}: ${h.filter(Boolean).join(", ")||Pe(t,"launcher.unavailable")} · ${ot}`}}_status(e){if(!Se(e.open))return"";if("on"===e.open.state)return Pe(this.hass,"card.open");const t=Ve(e);return t?Pe(this.hass,"card.season_opens",{date:Re(t,this.hass)}):Pe(this.hass,"card.closed")}_renderScore({score:e}){return K`<span class="score"
      >${null===e?K`<ha-icon icon="mdi:image-filter-hdr"></ha-icon>`:Oe(e,this.hass,{maximumFractionDigits:0})}</span
    >`}_renderFacts({values:e,status:t,open:a}){const o=!1===a;return K`<span class="facts"
      >${o?K`<span class="fact">${t}</span>`:V}${e.map(({key:e,value:t})=>K`<span class="fact">${Qe(e)}${t}</span>`)}${o||e.length?V:t||Pe(this.hass,"launcher.unavailable")}</span
    >`}_open({device:e,name:t}){this._cardName=t;const{name:a,card:o}=this._config,n=document.createElement(ge);n.setConfig({title:a,...o,type:`custom:${ge}`,device:e}),this._card=n}_renderDialog(){return K`<dialog
      aria-label=${this._cardName}
      @close=${this._close}
      @hass-more-info=${this._close}
      @click=${e=>!e.composedPath().includes(this._card)&&this._close()}
    >
      <div class="bar">
        <button
          class="close"
          title=${Pe(this.hass,"card.close")}
          aria-label=${Pe(this.hass,"card.close")}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      ${this._card}
    </dialog>`}updated(){const e=this.shadowRoot?.querySelector("dialog");e&&!e.open&&("function"==typeof e.showModal?e.showModal():e.setAttribute("open",""))}disconnectedCallback(){super.disconnectedCallback(),this._close()}}Wt.styles=r(Ot),e([me({attribute:!1})],Wt.prototype,"hass",void 0),e([fe()],Wt.prototype,"_config",void 0),e([fe()],Wt.prototype,"_card",void 0);class Ht extends Wt{constructor(){super(...arguments),this._defaultStats=Rt}static getStubConfig(){return{}}static async getConfigElement(){return document.createElement(`${Bt}-editor`)}get _devices(){const e=this._config?.devices;return Array.isArray(e)&&e.length?e:ke(this.hass)}getCardSize(){return Math.max(this._devices.length,1)}getGridOptions(){return{columns:6,min_columns:3,rows:"auto",min_rows:1}}_renderContent(){const e=this._devices.map(e=>this._resort(e));return K`<ha-card>
      ${e.map(e=>e?this._renderRow(e):K`<div class="row hint">${Pe(this.hass,"launcher.not_found")}</div>`)}
      ${e.length?V:K`<div class="row hint">${Pe(this.hass,"compare.empty")}</div>`}
    </ha-card>`}_renderRow(e){const{name:t,open:a,color:o,label:n}=e;return K`<button
      class="row"
      style=${o&&!1!==a?`--score-color: ${o}`:V}
      title=${n}
      aria-label=${n}
      aria-haspopup="dialog"
      @click=${()=>this._open(e)}
    >
      ${this._renderScore(e)}
      <span class="info"><span class="name">${t}</span>${this._renderFacts(e)}</span>
    </button>`}}class Ft extends Wt{constructor(){super(...arguments),this._defaultStats=jt}static async getConfigElement(){return document.createElement(`${Nt}-editor`)}static getStubConfig(e,t){const[a]=ke(e,t);return a?{device:a}:{}}_renderContent(){const{device:e,show_name:t}=this._config,a=e?this._resort(e):void 0;if(!a){const t=Pe(this.hass,e?"launcher.not_found":"launcher.select");return K`<div class="badge"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${t}</div>`}return K`<button
      class="badge"
      style=${a.color&&!1!==a.open?`--score-color: ${a.color}`:V}
      title=${a.label}
      aria-label=${a.label}
      aria-haspopup="dialog"
      @click=${()=>this._open(a)}
    >
      ${this._renderScore(a)}
      <span class="info"
        >${!1===t?V:K`<span class="name">${a.name}</span>`}${this._renderFacts(a)}</span
      >
    </button>`}}const It=Object.keys(ye).filter(e=>e.startsWith("show_"));class Kt extends de{constructor(){super(...arguments),this._computeLabel=({name:e})=>{if("devices"===e)return Pe(this.hass,"compare.editor.devices");const t=["name","show_name","stats","card"].includes(e);return Pe(this.hass,`${t?"launcher.editor":"editor"}.${e}`)}}setConfig(e){this._config=e}schema(){const e=e=>Pe(this.hass,e);return[...this._badge?[{name:"device",selector:{device:{filter:[{integration:"snowsure"}]}}},{name:"name",selector:{text:{}}},{name:"show_name",selector:{boolean:{}}}]:[{name:"devices",selector:{device:{multiple:!0,filter:[{integration:"snowsure"}]}}}],{name:"stats",selector:{select:{multiple:!0,reorder:!0,mode:"dropdown",options:we.map(t=>({value:t,label:e(`card.${t}`)}))}}},{type:"expandable",name:"card",title:e("launcher.editor.card"),icon:"mdi:arrow-expand-all",schema:It.map(e=>({name:e,selector:{boolean:{}}}))}]}_valueChanged(e){if(e.stopPropagation(),!this._config)return;const t={...this._config,...e.detail.value};t.device||delete t.device,t.devices?.length||delete t.devices,t.name||delete t.name,!1!==t.show_name&&delete t.show_name,t.stats?.join()===this._defaultStats.join()&&delete t.stats;const a=xe({...t.card});Object.keys(a).length?t.card=a:delete t.card,this._config=t,Ze(this,"config-changed",{config:t})}render(){if(!this.hass||!this._config)return V;const e={...this._badge?{show_name:!0}:{},stats:this._defaultStats,...this._config,card:{...ye,...this._config.card}};return K`<ha-form
      .hass=${this.hass}
      .data=${e}
      .schema=${this.schema()}
      .computeLabel=${this._computeLabel}
      @value-changed=${this._valueChanged}
    ></ha-form>`}}e([me({attribute:!1})],Kt.prototype,"hass",void 0),e([fe()],Kt.prototype,"_config",void 0);class qt extends Kt{constructor(){super(...arguments),this._defaultStats=Rt,this._badge=!1}}class Gt extends Kt{constructor(){super(...arguments),this._defaultStats=jt,this._badge=!0}}for(const[e,t]of[[Bt,Ht],[Nt,Ft],[`${Bt}-editor`,qt],[`${Nt}-editor`,Gt]])customElements.get(e)||customElements.define(e,t);function Vt(e){return e<=4?Math.max(e,1):5===e||6===e||9===e?3:4}window.customCards=window.customCards||[],window.customCards.some(e=>e.type===Bt)||window.customCards.push({type:Bt,name:"SnowSure Tile",description:"SnowSure ski resorts, one short row each; a tap opens the full card in a wide dialog.",documentationURL:Ut,preview:!0}),window.customBadges=window.customBadges||[],window.customBadges.some(e=>e.type===Nt)||window.customBadges.push({type:Nt,name:"SnowSure Badge",description:"A SnowSure ski resort with its snow depth; a tap opens the full card in a wide dialog.",documentationURL:Ut,preview:!0});const Zt=[[-20,"#7c4dff"],[-10,"#2979ff"],[-4,"#29b6f6"],[0,"#4dd0e1"],[4,"#ffd54f"],[10,"#ffa726"],[20,"#ef5350"]];function Xt(e){const t=Zt;if(e<=t[0][0])return t[0][1];for(let a=1;a<t.length;a++){const[o,n]=t[a];if(e>o)continue;const[i,r]=t[a-1],s=(e-i)/(o-i),l=(e,t)=>parseInt(e.slice(t,t+2),16);return`#${[1,3,5].map(e=>Math.round(l(r,e)+(l(n,e)-l(r,e))*s)).map(e=>e.toString(16).padStart(2,"0")).join("")}`}return t[t.length-1][1]}const Yt={improving:"mdi:trending-up",stable:"mdi:trending-neutral",declining:"mdi:trending-down",worsening:"mdi:trending-down"};function Jt(e){return e.naturalHeight>0&&e.naturalWidth>=2.5*e.naturalHeight}const Qt=[["recent","var(--light-blue-color, #03a9f4)"],["forecast","var(--blue-color, #2196f3)"],["historic","var(--amber-color, #ffc107)"],["seasonTotal","var(--purple-color, #926bc7)"],["depth","var(--red-color, #f44336)"]],ea=["depth_base","depth_mid","depth_summit","temperature_base","temperature_summit"];class ta extends de{constructor(){super(...arguments),this._scoreOpen=!1,this._renderedAt=0,this._onOutsideScore=e=>{const t=this.renderRoot.querySelectorAll(".score, .score-details");e.composedPath().some(e=>[...t].includes(e))||this._setScoreOpen(!1)},this._onScoreKey=e=>{"Escape"===e.key&&(e.preventDefault(),this._setScoreOpen(!1))}}static async getConfigElement(){return await Promise.resolve().then(function(){return ia}),document.createElement(be)}static getStubConfig(e,t){const[a]=ke(e,t);return a?{device:a}:{}}static getEntitySuggestion(e,t){const a=e?.entities?.[t];return"snowsure"===a?.platform&&a.device_id?{config:{type:`custom:${ge}`,...ta.getStubConfig(e,[t])}}:null}setConfig(e){if(!e||"object"!=typeof e)throw new Error("Invalid configuration");const t=Be(e.forecast_days),a=Array.isArray(e.stats)?e.stats.filter(e=>we.includes(e)):ve;this._config={...ye,...e,stats:a,forecast_days:null===t?ye.forecast_days:Math.min(Math.max(Math.round(t),1),14),forecast_band:_e.includes(e.forecast_band)?e.forecast_band:void 0},this._band=void 0,this._day=void 0}getCardSize(){if(!this._config)return 3;const e=this._config;return e.compact?5:2+(e.show_weather?1:0)+(e.show_stats?Math.ceil((e.stats?.length??0)/3):0)+(e.show_forecast?2:0)+(e.show_avalanche?1:0)+(e.show_webcams?2:0)}getGridOptions(){return{columns:"full",min_columns:6,rows:"auto",min_rows:2}}_moreInfo(e){e&&Ze(this,"hass-more-info",{entityId:e.entity_id})}shouldUpdate(e){return Ae(e,this.hass)||Date.now()-this._renderedAt>=6e4}render(){if(this._renderedAt=Date.now(),!this._config||!this.hass)return V;const e=$e(this.hass,this._config.device),t=this._config.device?this.hass.devices?.[this._config.device]:void 0,a=this._config.title||t?.name_by_user||t?.name||"SnowSure";if(!this._config.device||0===Object.keys(e.byKey).length){const e=this._config.device?"card.resort_not_found":"card.select_resort";return K`<ha-card .header=${this._config.title}>
        <div class="card-content hint">${Pe(this.hass,e)}</div>
      </ha-card>`}if(je(e))return K`<ha-card>
        ${this._renderHeader(a,e)}
        <div class="card-content no-data">
          <div class="outage" role="status">
            <ha-icon icon="mdi:cloud-off-outline"></ha-icon>
            <span
              ><strong>${Pe(this.hass,"outage.title")}</strong>${Fe(this.hass,this._config.device,this)}</span
            >
          </div>
          ${this._renderFooter(t?.configuration_url,e)}
        </div>
      </ha-card>`;const o=this._config,n=o.show_mountain||o.compact?this._renderMountain(e):V;return o.compact?K`
        <ha-card class="compact">
          ${this._renderHeader(a,e)}
          <div class="card-content">
            ${n===V?this._renderStats(e):n}
            ${this._renderFooter(t?.configuration_url,e)}
          </div>
          ${this._trailMap?this._renderTrailMap(a,e,this._trailMap):V}
        </ha-card>
      `:K`
      <ha-card>
        ${this._renderHeader(a,e)}
        <div class="card-content">
          ${o.show_weather?this._renderWeather(e,n!==V):V} ${n}
          ${o.show_stats?this._renderStats(e,n!==V):V}
          ${o.show_forecast?K`<div class="block forecast-block">${this._renderForecast(e,n!==V)}</div>`:V}
          ${o.show_avalanche&&n===V?this._renderAvalanche(e):V}
          ${o.show_webcams?K`<div class="block webcams-block">${this._renderWebcams(e)}</div>`:V}
          ${this._renderFooter(t?.configuration_url,e)}
        </div>
        ${this._trailMap?this._renderTrailMap(a,e,this._trailMap):V}
        ${void 0!==this._webcam?this._renderWebcamDialog(e,this._webcam):V}
      </ha-card>
    `}updated(){for(const e of this.shadowRoot?.querySelectorAll("dialog")??[])e.open||("function"==typeof e.showModal?e.showModal():e.setAttribute("open",""));const e=this.shadowRoot?.querySelector("dialog.trail-map");if(!e)return;const t=this._zoomFocus,a=e.querySelector(".map-view.zoomed");if(t&&a){this._zoomFocus=void 0;const e=a.querySelector("img"),o=()=>a.scrollTo(t.x*a.scrollWidth-a.clientWidth/2,t.y*a.scrollHeight-a.clientHeight/2);e&&!e.complete?e.addEventListener("load",o,{once:!0}):o()}}_openTrailMap(e){0!==e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||(e.preventDefault(),this._trailMap={index:0,zoom:!1})}_closeTrailMap(){const e=this.shadowRoot?.querySelector("dialog.trail-map");e?.open&&"function"==typeof e.close&&e.close(),this._trailMap=void 0}_toggleZoom(e){if(!this._trailMap)return;const t=e.currentTarget instanceof HTMLElement?e.currentTarget.querySelector("img"):null;if(!this._trailMap.zoom&&t){const a=t.getBoundingClientRect();a.width>0&&a.height>0&&(this._zoomFocus={x:Math.min(1,Math.max(0,(e.clientX-a.left)/a.width)),y:Math.min(1,Math.max(0,(e.clientY-a.top)/a.height))})}this._trailMap={...this._trailMap,zoom:!this._trailMap.zoom}}_trailMaps(e){return e.trailMaps.filter(e=>Se(e)&&e.attributes.entity_picture)}_trailMapPdf(e,t){return[t?.attributes.pdf_url,e.byKey.open?.attributes.trail_map].find(e=>"string"==typeof e&&e.startsWith("https://"))}_renderTrailMap(e,t,a){const o=this.hass,n=this._trailMaps(t),i=n[Math.min(a.index,n.length-1)],r=this._trailMapPdf(t,i),s=r??i?.attributes.entity_picture,l=`${Pe(o,"card.trail_map")} · ${e}`,c=e=>String(e.attributes.label??e.attributes.friendly_name??"");return K`
      <dialog
        class="trail-map"
        aria-label=${l}
        @close=${this._closeTrailMap}
        @click=${e=>{e.target===e.currentTarget&&this._closeTrailMap()}}
      >
        <div class="dialog-header">
          <span class="dialog-title">${l}</span>
          ${s?K`<a
                  class="icon-button"
                  href=${s}
                  target="_blank"
                  rel="noopener noreferrer"
                  title=${Pe(o,"card.open_in_new_tab")}
                  ><ha-icon icon="mdi:open-in-new"></ha-icon
                ></a>`:V}
          <button class="icon-button close" title=${Pe(o,"card.close")} @click=${this._closeTrailMap}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${n.length>1?K`<div class="map-tabs" role="tablist">
                ${n.map((e,t)=>K`<button
                      role="tab"
                      class="map-tab ${e===i?"active":""}"
                      aria-selected=${e===i?"true":"false"}
                      @click=${()=>this._trailMap={index:t,zoom:!1}}
                    >
                      ${c(e)}
                    </button>`)}
              </div>`:V}
        ${i?K`<div
                class="map-view ${a.zoom?"zoomed":""}"
                title=${Pe(o,a.zoom?"card.zoom_out":"card.zoom_in")}
                @click=${this._toggleZoom}
              >
                <img src=${i.attributes.entity_picture} alt=${c(i)} />
              </div>`:r?K`<iframe src=${r} title=${l} referrerpolicy="no-referrer"></iframe>`:V}
      </dialog>
    `}_scoreParts(e){const t=e.breakdown,a=e.breakdown_max;return Qt.filter(([e])=>"number"==typeof t?.[e]&&(a?.[e]??0)>0).map(([e,o])=>({key:e,color:o,points:t[e],max:a[e]}))}_renderScoreRings(e,t){const a=(e,t,a,o)=>q`
      <circle class="track" cx="50" cy="50" r=${e} stroke=${a} stroke-width=${t}></circle>
      <circle class="arc" cx="50" cy="50" r=${e} stroke=${a} stroke-width=${t}
        pathLength="100" stroke-dasharray="${Math.round(1e3*Math.min(Math.max(o,0),1))/10} 100"></circle>`;return K`<svg class="score-rings" viewBox="0 0 100 100" aria-hidden="true">
      ${a(47.5,4.5,"var(--score-color)",e/100)}
      ${t.map((e,t)=>a(42-3.6*t,2.6,e.color,e.points/e.max))}
    </svg>`}_renderScoreDetails(e,t){const a=this.hass,o=e=>Oe(e,a,{maximumFractionDigits:1});return K`<div class="score-details" role="dialog" aria-label=${Pe(a,"card.score_details")}>
      <div class="title">${Pe(a,"card.score_details")}</div>
      <ul>
        ${t.map(e=>K`<li>
              <span class="dot" style="background: ${e.color}"></span>
              <span class="label">${Pe(a,`card.score_part.${e.key}`)}</span>
              <span class="points">${o(e.points)} / ${o(e.max)}</span>
            </li>`)}
      </ul>
      <button
        class="history"
        @click=${()=>{this._setScoreOpen(!1),this._moreInfo(e)}}
      >
        ${Pe(a,"card.history")}
      </button>
    </div>`}_setScoreOpen(e){this._scoreOpen=e;const t=e?"addEventListener":"removeEventListener";window[t]("click",this._onOutsideScore,!0),window[t]("keydown",this._onScoreKey)}disconnectedCallback(){super.disconnectedCallback(),this._setScoreOpen(!1),this._closeWebcam(),this._closeTrailMap()}_renderHeader(e,t){const a=this.hass,{open:o,score:n,resort_image:i}=t.byKey,r=Se(n)?Be(n.state):null,s=n?.attributes.rating_color||"var(--primary-color)",l=this._config.show_score&&null!==r,c=n?.attributes.trend,d=l?this._scoreParts(n.attributes):[],h=i?.attributes.entity_picture,p=this._config.show_image&&Se(i)&&h?h:void 0,u=Ve(t.byKey);return K`
      <div class="header ${p?"with-image":""}" style=${p?`--hero: url("${p}")`:""}>
        <div class="title">
          <div class="name">${e}</div>
          <div class="badges">
            ${Se(o)?K`<button
                    class="chip ${"on"===o.state?"open":"closed"}"
                    @click=${()=>this._moreInfo(o)}
                  >
                    ${Pe(a,"on"===o.state?"card.open":"card.closed")}
                  </button>`:V}
            ${this._renderBluebirdChip(t)}
            ${u?K`<span class="season"
                    >${Pe(a,"card.season_opens",{date:Re(u,a)})}</span
                  >`:V}
          </div>
          ${l&&n?.attributes.tagline?K`<div class="tagline">${n.attributes.tagline}</div>`:V}
        </div>
        ${l?K`<button
                class="score ${d.length?"with-rings":""}"
                style="--score-color: ${s}"
                title=${Pe(a,"card.score")}
                aria-expanded=${d.length?String(this._scoreOpen):V}
                @click=${()=>d.length?this._setScoreOpen(!this._scoreOpen):this._moreInfo(n)}
              >
                ${d.length?this._renderScoreRings(r,d):V}
                <span class="score-value">${Oe(r,a,{maximumFractionDigits:0})}</span>
                <span class="score-rating"
                  >${function(e,t){return t?Le(e,`card.rating_values.${Ie(t)}`)??t:""}(this.hass,n?.attributes.rating)}</span
                >
                ${c&&Yt[c]?K`<ha-icon
                        class="trend ${c}"
                        .icon=${Yt[c]}
                        title=${Pe(a,`card.trend.${c}`)}
                      ></ha-icon>`:V}
              </button>`:V}
      </div>
      ${this._scoreOpen&&d.length?this._renderScoreDetails(n,d):V}
    `}_renderWeather(e,t=!1){const a=this.hass,{weather:o,temperature_base:n,temperature_summit:i}=e.byKey;if(!Se(o)&&!Se(n)&&!Se(i))return V;return K`
      <button class="weather" @click=${()=>this._moreInfo(o??i)}>
        <ha-icon .icon=${function(e){const t=Ie(e);return t.includes("hail")?"mdi:weather-hail":t.includes("thunder")?"mdi:weather-lightning-rainy":t.includes("freezing")?"mdi:weather-snowy-rainy":t.startsWith("heavy_snow")||"heavy_snowfall"===t?"mdi:weather-snowy-heavy":t.includes("snow")?"mdi:weather-snowy":t.startsWith("heavy")||t.startsWith("violent")?"mdi:weather-pouring":t.includes("rain")||t.includes("drizzle")?"mdi:weather-rainy":t.includes("fog")?"mdi:weather-fog":"overcast"===t?"mdi:weather-cloudy":"clear_sky"===t?"mdi:weather-sunny":t?"mdi:weather-partly-cloudy":"mdi:weather-cloudy-alert"}(Se(o)?o.state:void 0)}></ha-icon>
        <span class="weather-text">${Se(o)?Ke(a,o.state):""}</span>
        <span class="weather-temps"> ${t?V:this._weatherTemps(n,i,e=>{if(!Se(e))return"–";const t=Be(e.state);return null===t?"–":`${Oe(t,a,{maximumFractionDigits:0})}°`})} </span>
      </button>
    `}_weatherTemps(e,t,a){const o=this.hass;return K`
      ${e?K`<span>${Pe(o,"card.valley")} ${a(e)}</span>`:V}
      ${t?K`<span>${Pe(o,"card.summit")} ${a(t)}</span>`:V}
    `}_renderStats(e,t=!1){const a=this.hass,o=(this._config.stats??ve).filter(a=>e.byKey[a]&&!(t&&ea.includes(a)));return 0===o.length?V:K`
      <div class="stats" style="--stat-columns: ${Vt(o.length)}">
        ${o.map(t=>{const o=e.byKey[t],n="depth_base"===t?Be(o?.attributes.vs_average_pct):null;return K`
            <button class="stat" @click=${()=>this._moreInfo(o)}>
              ${Qe(t)}
              <span class="stat-value">${Ge(a,t,o)}</span>
              <span class="stat-label">${Pe(a,`card.${t}`)}</span>
              ${null!==n?K`<span class="stat-extra"
                      >${Pe(a,"card.vs_average",{pct:Oe(n,a,{maximumFractionDigits:0})})}</span
                    >`:V}
            </button>
          `})}
      </div>
    `}_renderForecast(e,t=!1){const a=this.hass,{forecast_7d:o,temperature_summit:n,forecast_confidence:i}=e.byKey,r=o?.attributes.daily??[];if(!Array.isArray(r)||0===r.length)return V;const s=r.slice(0,this._config.forecast_days),l="in"===o?.attributes.unit_of_measurement,c="°F"===n?.attributes.unit_of_measurement,d=e=>l?e/2.54:e,h=l?"in":"cm",p=o?.attributes.band_elevations??{},u=o?.attributes.point_band??"mid",m=_e.filter(e=>null!==Be(p[e])&&s.some(t=>null!==Be(t[`snowfall_${e}`]))),f=this._band??this._config.forecast_band??u,g=m.includes(f)?f:m.includes(u)?u:void 0,b=s.map(e=>(g?Be(e[`snowfall_${g}`]):null)??(g!==u&&g?null:Be(e.snowfall))??0),_=b.reduce((e,t)=>e+t,0),w=Math.min(Math.max(...b,20),50),v=Se(i)?i.state:void 0,y=this._bluebirdDays(e),x=K`${s.map((e,o)=>{const n=b[o],i=Be(e.freezing_level),r=[Ke(a,e.conditions),null!==i?Pe(a,"card.freezing_max",{elevation:`${Oe(i,a,{maximumFractionDigits:0})} m`}):""].filter(Boolean).join(" · "),s=0===o,c=y.get(e.date),p=`day ${s?"today":""} ${t&&this._day===o?"picked":""} ${c?"bluebird":""}`,u=c?`${this._bluebirdTitle(c)} · ${r}`:r,m=[s?Pe(a,"card.today"):Ne(e.date,a),n>0?`${Oe(d(n),a,{maximumFractionDigits:l||d(n)<1?1:0})} ${h}`:"",r].filter(Boolean).join(", "),f=K`
        <span class="weekday"
          >${s?Pe(a,"card.today"):Ne(e.date,a)}${c?K`<ha-icon class="bluebird-icon" icon="mdi:white-balance-sunny"></ha-icon>`:V}</span
        >
        <span class="bar-track">
          <span
            class="bar"
            style="height: ${Math.round(100*Math.min(n/w,1))}%; --bar-alpha: ${g=n,g>=50?.9:g>=25?.65:g>=10?.45:.25}"
          ></span>
        </span>
        <span class="amount"
          >${n>0?Oe(d(n),a,{maximumFractionDigits:l||d(n)<1?1:0}):""}</span
        >
      `;var g;return t?K`<button
            type="button"
            class=${p}
            data-index=${o}
            title=${u}
            aria-label=${m}
            aria-pressed=${this._day===o?"true":"false"}
            @click=${()=>this._day=this._day===o?void 0:o}
          >
            ${f}
          </button>`:K`<div class=${p} data-index=${o} title=${u}>${f}</div>`})}`,C=this._renderTemperatureChart(s,e=>c?9*e/5+32:e);return K`
      <div class="section-title">
        <span>${Pe(a,"card.forecast")}</span>
        <span class="secondary"
          >${Oe(d(_),a,{maximumFractionDigits:1})} ${h}<span class="total-days">
            ${Pe(a,"card.forecast_days",{days:s.length})}</span
          ></span
        >
        ${this._renderTrend(o,d,h)}
        ${v?K`<button class="confidence ${v}" @click=${()=>this._moreInfo(i)}>
                ${Pe(a,`card.confidence.${v}`)}
              </button>`:V}
      </div>
      ${t?K`<div
              class="forecast pick-days"
              role="group"
              style="--days: ${s.length}"
              aria-label=${Pe(a,"card.pick_day")}
              title=${Pe(a,"card.pick_day")}
              @click=${e=>this._forecastClick(e,o)}
            >
              ${x} ${C}
            </div>`:K`<button
              type="button"
              class="forecast"
              style="--days: ${s.length}"
              @click=${()=>this._moreInfo(o)}
            >
              ${x} ${C}
            </button>`}
      ${m.length>1?this._renderBandSwitch(m,g,u,p,l):V}
    `}_renderTrend(e,t,a){const o=this.hass,n=Be(e?.attributes.change_24h);if(null===n||Math.abs(n)<.5)return V;const i=`${Oe(t(Math.abs(n)),o,{maximumFractionDigits:1})} ${a}`,r=n>0;return K`<span
      class="forecast-trend ${r?"up":"down"}"
      title=${Pe(o,r?"card.trend_more":"card.trend_less",{value:i})}
      ><ha-icon .icon=${r?"mdi:arrow-up":"mdi:arrow-down"}></ha-icon
      ><span class="trend-amount">${i}</span></span
    >`}_forecastClick(e,t){e.target?.closest?.(".day")||this._moreInfo(t)}_renderBandSwitch(e,t,a,o,n){const i=this.hass,r=e=>n?`${Oe(3.28084*e,i,{maximumFractionDigits:0})} ft`:`${Oe(e,i,{maximumFractionDigits:0})} m`;return K`
      <div class="band-switch" role="group" aria-label=${Pe(i,"card.snowfall_at")}>
        <span class="band-label" title=${Pe(i,"card.snowfall_at")}
          ><ha-icon icon="mdi:snowflake"></ha-icon
          ><span class="band-label-text">${Pe(i,"card.snowfall_at")}</span></span
        >
        ${e.map(e=>{const n=e===a?Pe(i,"card.temperatures_at",{height:r(o[e])}):"",s=[`${Pe(i,`card.band.${e}`)} ${r(o[e])}`,n].filter(Boolean).join(" · ");return K`
            <button
              type="button"
              class="band ${e===t?"active":""}"
              title=${s}
              aria-label=${s}
              aria-pressed=${e===t?"true":"false"}
              @click=${()=>this._band=e}
            >
              <span class="band-name">${Pe(i,`card.band.${e}`)}</span>
              <span class="band-height">${r(o[e])}</span>
              ${n?K`<ha-icon class="band-temp" icon="mdi:thermometer"></ha-icon>`:V}
            </button>
          `})}
      </div>
    `}_renderTemperatureChart(e,t){const a=this.hass,o=t=>e.map(e=>Be(t(e))),n=o(e=>e.temp_max),i=o(e=>e.temp_min),r=[...n,...i].filter(e=>null!==e);if(0===r.length)return V;const s=Math.max(...r),l=Math.min(...r),c=e=>s===l?50:22+(s-e)/(s-l)*56,d=e=>{const t=e.map((e,t)=>null===e?null:{x:100*(t+.5),y:c(e)}).filter(e=>null!==e);if(t.length<2)return"";const a=t.slice(1).map((e,a)=>(e.y-t[a].y)/(e.x-t[a].x)),o=t.map((e,o)=>{if(0===o)return a[0];if(o===t.length-1)return a[o-1];const[n,i]=[a[o-1],a[o]];return n*i<=0?0:2*n*i/(n+i)});let n=`M${t[0].x} ${t[0].y}`;for(let e=0;e<t.length-1;e++){const[a,i]=[t[e],t[e+1]],r=(i.x-a.x)/3;n+=` C${a.x+r} ${a.y+o[e]*r} ${i.x-r} ${i.y-o[e+1]*r} ${i.x} ${i.y}`}return n},h=[s,...Zt.map(([e])=>e).filter(e=>e<s&&e>l),l].map(e=>({offset:s===l?.5:c(e)/100,color:Xt(e)})).sort((e,t)=>e.offset-t.offset),p=(o,n)=>o.map((o,i)=>{if(null===o)return V;const r=`left: ${(t=>(t+.5)/e.length*100)(i)}%; top: ${c(o)}%; --temp-color: ${Xt(o)}`;return K`<span class="temp-dot ${n}" style=${r}></span
          ><span class="temp-label ${n}" style=${r}>${(e=>{const o=t(e);return`${Oe(Math.abs(o)<.5?0:o,a,{maximumFractionDigits:0})}°`})(o)}</span>`});return K`
      <div class="temp-chart" aria-hidden="true">
        <svg viewBox="0 0 ${100*e.length} 100" preserveAspectRatio="none">
          ${q`<defs>
              <linearGradient id="temp-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
                ${h.map(e=>q`<stop offset=${e.offset} stop-color=${e.color} />`)}
              </linearGradient>
            </defs>
            <path class="temp-line max" stroke="url(#temp-gradient)" d=${d(n)} />
            <path class="temp-line min" stroke="url(#temp-gradient)" d=${d(i)} />`}
        </svg>
        ${p(n,"max")} ${p(i,"min")}
      </div>
    `}_bluebirdDays(e){const t=e.byKey.bluebird,a=Se(t)?t.attributes.days:void 0;return new Map((Array.isArray(a)?a:[]).map(e=>[e.date,e]))}_renderBluebirdChip(e){const t=this.hass,a=e.byKey.forecast_7d?.attributes.daily??[],o=this._bluebirdDays(e),n=[0,1].find(e=>a[e]&&o.has(a[e].date));return void 0===n?V:K`<button
      class="chip bluebird"
      title=${this._bluebirdTitle(o.get(a[n].date))}
      @click=${()=>this._moreInfo(e.byKey.bluebird)}
    >
      <ha-icon icon="mdi:white-balance-sunny"></ha-icon>${Pe(t,0===n?"card.bluebird_today":"card.bluebird_tomorrow")}
    </button>`}_bluebirdTitle(e){const t=this.hass,a=Be(e?.fresh_snow);return null===a?Pe(t,"card.bluebird"):Pe(t,"card.bluebird_after",{value:`${Oe(a,t,{maximumFractionDigits:0})} cm`})}_bulletin(e){const t=Se(e)?Be(e.state):null;if(null===t)return null;const a=Le(this.hass,`card.avalanche_levels.${t}`)??Pe(this.hass,"card.avalanche_level",{level:t}),o=e.attributes.valid_until;return{level:t,label:a,validUntil:o,expired:Boolean(o)&&new Date(o).getTime()<Date.now()}}_renderAvalanche(e){const t=this.hass,a=e.byKey.avalanche_level;if(!a)return V;const o=this._bulletin(a);if(!o)return K`<div class="avalanche none">
        <ha-icon icon="mdi:alert-octagon-outline"></ha-icon>${Pe(t,"card.no_bulletin")}
      </div>`;const{level:n,label:i,validUntil:r,expired:s}=o,l=a.attributes.link;return K`
      <button class="avalanche ${s?"expired":""}" @click=${()=>this._moreInfo(a)}>
        <span class="level" style="--level-color: ${et[n]??"var(--disabled-color)"}"
          >${Oe(n,t)}</span
        >
        <span class="avalanche-text">
          <span class="avalanche-title">${Pe(t,"card.avalanche")}: ${i}</span>
          ${r?K`<span class="secondary ${s?"expired":""}"
                  >${Pe(t,s?"card.avalanche_expired":"card.avalanche_valid_until",{date:Re(r,t)})}</span
                >`:V}
        </span>
        ${l?K`<a
                href=${l}
                target="_blank"
                rel="noopener noreferrer"
                @click=${e=>e.stopPropagation()}
                ><ha-icon icon="mdi:open-in-new"></ha-icon
              ></a>`:V}
      </button>
    `}_renderMountain(e){const t=this.hass,{depth_base:a,depth_mid:o,depth_summit:n,temperature_base:i,temperature_summit:r,forecast_7d:s}=e.byKey,l=s?.attributes.band_elevations??{},c=(e,t)=>Be(e?.attributes.elevation)??Be(l[t]),d=c(a,"base"),h=c(n,"summit");if(null===d||null===h||h<=d)return V;const p=c(o,"mid"),u=e=>{const t=Se(e)?Be(e.state):null;return null===t?null:"°F"===e.attributes.unit_of_measurement?5*(t-32)/9:t},m=e=>Se(e)?Be(e.state):null,f=e=>`${Oe(e,t,{maximumFractionDigits:0})} m`,g=e=>function(e,t,a){const o=(e-t)/(a-t);return st-68*Math.min(Math.max(o,0),1)}(e,d,h),b=s?.attributes.daily??[],_=void 0!==this._day?b[this._day]:void 0,w=_?(()=>{const e=Be(_?.freezing_level);return null===e?null:e>=h?{kind:"above"}:e<=d?{kind:"below"}:{kind:"forecast",elevation:10*Math.round(e/10)}})():function(e,t,a){const{celsius:o}=e,{celsius:n}=t;if(null===o||null===n)return null===a?null:{kind:"forecast",elevation:a};if(o<=0&&n<=0)return{kind:"below"};if(o>=0&&n>=0)return{kind:"above"};const i=o/(o-n),r=e.elevation+i*(t.elevation-e.elevation);return{kind:"between",elevation:10*Math.round(r/10)}}({elevation:d,celsius:u(i)},{elevation:h,celsius:u(r)},Be(b[0]?.freezing_level)),v="in"===s?.attributes.unit_of_measurement,y=s?.attributes.point_band??"mid",x=e=>{const a=Be(_?.[`snowfall_${e}`])??(e===y?Be(_?.snowfall):null);if(null===a)return"–";const o=v?a/2.54:a;return`+${Oe(o,t,{maximumFractionDigits:v||o<1?1:0})} ${v?"in":"cm"}`},C=(m(a)??0)>0?101:null!==p&&(m(o)??0)>0?g(p)+3:(m(n)??0)>0?41.8:null,$=e=>{const a=Se(e)?Be(e.state):null;if(null===a)return V;const o=Math.abs(a)<.5?0:a;return K`<span class="mountain-temp" style="--temp-color: ${Xt(u(e))}"
        >${Oe(o,t,{maximumFractionDigits:0})}°</span
      >`},k=Be(a?.attributes.vs_average_pct);return K`
      <div
        class="block mountain ${_?"day-view":""} ${_&&this._bluebirdDays(e).has(_.date)?"bluebird":""}"
      >
        <svg class="mountain-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <clipPath id="mountain-clip"><path d=${pt}></path></clipPath>
          </defs>
          <path class="mountain-back" d=${"M0,100 L0,66 L9,58 L15,62 L24,50 L33,60 L40,56 L48,62 L60,48 L70,38 L77,44 L86,32 L93,38 L100,34 L100,100 Z"}></path>
          <path class="mountain-rock" d=${pt}></path>
          ${null===C?V:q`<path class="mountain-snow" clip-path="url(#mountain-clip)" d=${function(e){const t=[0,2,-1.5,2.5,-1,1.5,-2,2,0,1.5,-1],a=100/(t.length-1);return`M0,0 L100,0 L${t.map((t,o)=>`${(o*a).toFixed(1)},${(e+t).toFixed(1)}`).reverse().join(" L")} Z`}(C)}></path>`}
          <path class="mountain-shadow" d=${ut}></path>
          <path class="mountain-edge" d=${pt}></path>
        </svg>
        ${"between"===w?.kind||"forecast"===w?.kind?K`<div class="freezing-line" style="top: ${g(w.elevation)}%"></div>`:V}
        ${w?K`<button
                class="freezing-label is-${w.kind}"
                style=${"between"===w.kind||"forecast"===w.kind?`top: ${g(w.elevation)}%`:""}
                @click=${()=>this._moreInfo(r??s)}
              >
                ${"between"===w.kind||"forecast"===w.kind?Pe(t,"card.freezing_level",{elevation:f(w.elevation)}):Pe(t,`card.freezing_${w.kind}`)}
              </button>`:V}
        ${_?this._renderMountainDay(_,"°F"===r?.attributes.unit_of_measurement,this._bluebirdDays(e).get(_.date)):this._config.show_avalanche?this._renderMountainAvalanche(e.byKey.avalanche_level):V}
        <span class="mountain-dot" style="left: ${lt}%; top: ${rt}%"></span>
        <span class="mountain-dot" style="left: ${22}%; top: ${st}%"></span>
        ${null!==p&&(_?void 0!==_.snowfall_mid&&null!==_.snowfall_mid:o)?K`<span class="mountain-dot" style="left: ${mt(g(p))}%; top: ${g(p)}%"></span>
                <button
                  class="mountain-label mid"
                  style="right: ${100-mt(g(p))+3}%; top: ${g(p)}%"
                  @click=${()=>this._moreInfo(o)}
                >
                  <span class="mountain-place">${Pe(t,"card.band.mid")} · ${f(p)}</span>
                  <span class="mountain-value">${_?x("mid"):qe(t,o)}</span>
                </button>`:V}
        <button
          class="mountain-label summit"
          style="right: ${44}%; top: ${rt}%"
          @click=${()=>this._moreInfo(n)}
        >
          <span class="mountain-place">${Pe(t,"card.summit")} · ${f(h)}</span>
          <span class="mountain-value"
            >${_?x("summit"):K`${Se(n)?qe(t,n):V}
                  ${$(r)}`}</span
          >
        </button>
        <button
          class="mountain-label valley"
          style="left: 3%; bottom: ${19}%"
          @click=${()=>this._moreInfo(a)}
        >
          <span class="mountain-place">${Pe(t,"card.valley")} · ${f(d)}</span>
          <span class="mountain-value"
            >${_?x("base"):K`${Se(a)?qe(t,a):V}
                  ${$(i)}`}</span
          >
          ${null===k||_?V:K`<span class="mountain-extra"
                  >${Pe(t,"card.vs_average",{pct:Oe(k,t,{maximumFractionDigits:0})})}</span
                >`}
        </button>
      </div>
    `}_renderMountainDay(e,t,a){const o=this.hass,n=e=>{if(null==e)return V;const a=t?9*e/5+32:Math.abs(e)<.5?0:e;return K`<span class="mountain-temp" style="--temp-color: ${Xt(e)}"
        >${Oe(a,o,{maximumFractionDigits:0})}°</span
      >`};return K`<button
      class="mountain-day"
      title=${Pe(o,"card.back_to_now")}
      @click=${()=>this._day=void 0}
    >
      <span class="mountain-day-date"
        >${0===this._day?Pe(o,"card.today"):Ne(e.date,o)}<ha-icon
          icon="mdi:close"
        ></ha-icon
      ></span>
      <span class="mountain-day-sub">${Re(e.date,o)}</span>
      ${a?K`<span class="mountain-day-bluebird" title=${this._bluebirdTitle(a)}
              ><ha-icon icon="mdi:white-balance-sunny"></ha-icon
              ><span class="bluebird-text">${Pe(o,"card.bluebird")}</span></span
            >`:V}
      <span class="mountain-day-values"
        >${Ke(o,e.conditions)} ${n(e.temp_max)} ${n(e.temp_min)}</span
      >
    </button>`}_renderMountainAvalanche(e){if(!e)return V;const t=this.hass,a=this._bulletin(e);if(!a)return K`<button
        class="mountain-avalanche none"
        title=${Pe(t,"card.no_bulletin")}
        aria-label=${Pe(t,"card.no_bulletin")}
        @click=${()=>this._moreInfo(e)}
      >
        ${tt(0)}
        <span class="mountain-avalanche-label">${Pe(t,"card.no_bulletin_short")}</span>
      </button>`;const{level:o,label:n,validUntil:i,expired:r}=a,s=[`${Pe(t,"card.avalanche")}: ${n}`,i?Pe(t,r?"card.avalanche_expired":"card.avalanche_valid_until",{date:Re(i,t)}):""].filter(Boolean).join(" · ");return K`<button
      class="mountain-avalanche ${r?"expired":""}"
      title=${s}
      aria-label=${s}
      @click=${()=>this._moreInfo(e)}
    >
      ${tt(o)}
      <span class="mountain-avalanche-label">${r?Pe(t,"card.avalanche_old"):n}</span>
    </button>`}_renderWebcams(e){const t=this.hass,a=this._webcams(e);return K`
      <div class="section-title"><span>${Pe(t,"card.webcams")}</span></div>
      <div class="webcams">
        ${0===a.length?K`<div class="webcam webcam-empty">
                <ha-icon icon="mdi:webcam-off"></ha-icon><span>${Pe(t,"card.no_webcams")}</span>
              </div>`:V}
        ${a.map((e,t)=>K`
            <button class="webcam" @click=${()=>this._webcam=t}>
              <img src=${e.attributes.entity_picture} alt="" loading="lazy" @load=${this._onTileLoad} />
              <ha-icon class="panorama-badge" icon="mdi:panorama-variant-outline"></ha-icon>
              <span class="webcam-name"
                >${e.attributes.camera??""}${e.attributes.credit?K`<span class="webcam-credit">${e.attributes.credit}</span>`:V}</span
              >
            </button>
          `)}
      </div>
    `}_webcams(e){return e.webcams.filter(e=>Se(e)&&e.attributes.entity_picture)}_onTileLoad(e){const t=e.currentTarget;t.parentElement?.classList.toggle("panorama",Jt(t))}_closeWebcam(){const e=this.shadowRoot?.querySelector("dialog.webcam-dialog");e?.open&&"function"==typeof e.close&&e.close(),this._webcam=void 0,this._pan=void 0,this._centred=void 0}_onCamLoad(e,t){const a=e.currentTarget,o=a.parentElement,n=o?.closest(".cam-body");if(!o||!n)return;const i=Jt(a);n.classList.toggle("panorama",i),this._centred!==t&&(o.scrollLeft=i?(o.scrollWidth-o.clientWidth)/2:0),this._centred=t,this._syncPanorama(o)}_syncPanorama(e){const t=e.closest(".cam-body");if(!t||e.scrollWidth<=0)return;const a=e.scrollWidth-e.clientWidth;t.classList.toggle("at-start",e.scrollLeft<=1),t.classList.toggle("at-end",e.scrollLeft>=a-1),t.style.setProperty("--window-left",e.scrollLeft/e.scrollWidth*100+"%"),t.style.setProperty("--window-width",e.clientWidth/e.scrollWidth*100+"%")}_camView(e){return e?.closest(".cam-body")?.querySelector(".cam-view")}_lookAround(e,t){const a=this._camView(e.currentTarget);a?.scrollBy({left:t*a.clientWidth*.8,behavior:"smooth"})}_onStripDown(e){const t=e.currentTarget,a=this._camView(t),o=t.getBoundingClientRect();if(0!==e.button||!a||o.width<=0||a.scrollWidth<=0)return;t.setPointerCapture?.(e.pointerId);const n=o.width/a.scrollWidth,i=o.left+a.scrollLeft*n,r=a.clientWidth*n,s=e.clientX>=i&&e.clientX<=i+r;this._stripGrab=s?e.clientX-(i+r/2):0,this._centreAt(t,e.clientX)}_onStripMove(e){void 0!==this._stripGrab&&this._centreAt(e.currentTarget,e.clientX)}_centreAt(e,t){const a=this._camView(e),o=e.getBoundingClientRect();if(!a||o.width<=0)return;const n=(t-(this._stripGrab??0)-o.left)/o.width;a.scrollLeft=n*a.scrollWidth-a.clientWidth/2}_onPanStart(e){const t=e.currentTarget,a=t.closest(".cam-body")?.classList.contains("panorama");"mouse"===e.pointerType&&0===e.button&&a&&(this._pan={x:e.clientX,left:t.scrollLeft},t.setPointerCapture?.(e.pointerId))}_onPanMove(e){this._pan&&(e.currentTarget.scrollLeft=this._pan.left-(e.clientX-this._pan.x))}_onPanWheel(e){const t=e.currentTarget,a=t.closest(".cam-body")?.classList.contains("panorama");!a||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||(e.preventDefault(),t.scrollLeft+=e.deltaY)}_renderWebcamDialog(e,t){const a=this.hass,o=this._webcams(e),n=o[Math.min(t,o.length-1)];if(!n)return V;const i=e=>String(e.attributes.camera??e.attributes.friendly_name??""),r=n.attributes.credit,s=n.attributes.page_url;return K`
      <dialog
        class="webcam-dialog"
        aria-label=${i(n)}
        @close=${this._closeWebcam}
        @click=${e=>{e.target===e.currentTarget&&this._closeWebcam()}}
      >
        <div class="dialog-header">
          <span class="dialog-title"
            >${i(n)}${r?K`<span class="dialog-subtitle">${r}</span>`:V}</span
          >
          ${"string"==typeof s&&s.startsWith("https://")?K`<a
                  class="icon-button"
                  href=${s}
                  target="_blank"
                  rel="noopener noreferrer"
                  title=${Pe(a,"card.open_in_new_tab")}
                  ><ha-icon icon="mdi:open-in-new"></ha-icon
                ></a>`:V}
          <button
            class="icon-button history"
            title=${Pe(a,"card.history")}
            @click=${()=>{this._closeWebcam(),this._moreInfo(n)}}
          >
            <ha-icon icon="mdi:chart-box-outline"></ha-icon>
          </button>
          <button class="icon-button close" title=${Pe(a,"card.close")} @click=${this._closeWebcam}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${o.length>1?K`<div class="map-tabs" role="tablist">
                ${o.map((e,t)=>K`<button
                      role="tab"
                      class="map-tab ${e===n?"active":""}"
                      aria-selected=${e===n?"true":"false"}
                      @click=${()=>this._webcam=t}
                    >
                      ${i(e)}
                    </button>`)}
              </div>`:V}
        <div class="cam-body">
          <div class="cam-stage">
            <div
              class="cam-view"
              tabindex="0"
              @scroll=${e=>this._syncPanorama(e.currentTarget)}
              @pointerdown=${this._onPanStart}
              @pointermove=${this._onPanMove}
              @pointerup=${()=>this._pan=void 0}
              @pointercancel=${()=>this._pan=void 0}
              @wheel=${this._onPanWheel}
            >
              <img
                src=${n.attributes.entity_picture}
                alt=${i(n)}
                draggable="false"
                @load=${e=>this._onCamLoad(e,n.entity_id)}
              />
            </div>
            <button
              class="cam-arrow start"
              title=${Pe(a,"card.look_left")}
              @click=${e=>this._lookAround(e,-1)}
            >
              <ha-icon icon="mdi:chevron-left"></ha-icon>
            </button>
            <button
              class="cam-arrow end"
              title=${Pe(a,"card.look_right")}
              @click=${e=>this._lookAround(e,1)}
            >
              <ha-icon icon="mdi:chevron-right"></ha-icon>
            </button>
          </div>
          <div
            class="cam-overview"
            aria-hidden="true"
            title=${Pe(a,"card.panorama_overview")}
            @pointerdown=${this._onStripDown}
            @pointermove=${this._onStripMove}
            @pointerup=${()=>this._stripGrab=void 0}
            @pointercancel=${()=>this._stripGrab=void 0}
          >
            <img src=${n.attributes.entity_picture} alt="" draggable="false" />
            <span class="cam-window"></span>
          </div>
        </div>
      </dialog>
    `}_renderFooter(e,t){const a=this.hass,o=t.byKey.updated_at,n=this._trailMaps(t),i=this._trailMapPdf(t,n[0])??n[0]?.attributes.entity_picture,r=e&&e.startsWith(at)?e:at,s=nt([o]);return K`
      <div class="footer">
        <span class="links">
          <a href=${r} target="_blank" rel="noopener noreferrer">${ot}</a>
          ${i?K`<a href=${i} target="_blank" rel="noopener noreferrer" @click=${this._openTrailMap}
                  >${Pe(a,"card.trail_map")}</a
                >`:V}
        </span>
        <span class="meta">
          ${Se(o)?K`<span>${Pe(a,"card.updated",{date:Re(o.state,a)})}</span>`:V}
          <snowsure-credits .credits=${s} .label=${Pe(a,"card.sources")}></snowsure-credits>
        </span>
      </div>
    `}}ta.styles=r(ft),e([me({attribute:!1})],ta.prototype,"hass",void 0),e([fe()],ta.prototype,"_config",void 0),e([fe()],ta.prototype,"_band",void 0),e([fe()],ta.prototype,"_day",void 0),e([fe()],ta.prototype,"_scoreOpen",void 0),e([fe()],ta.prototype,"_trailMap",void 0),e([fe()],ta.prototype,"_webcam",void 0),customElements.get(ge)||customElements.define(ge,ta),window.customCards=window.customCards||[],window.customCards.some(e=>e.type===ge)||window.customCards.push({type:ge,name:"SnowSure Card",description:"Snow depth, new snow, forecast, avalanche danger and webcams for a SnowSure ski resort.",documentationURL:"https://github.com/timmaurice/snowsure",preview:!0,getEntitySuggestion:(e,t)=>ta.getEntitySuggestion(e,t)});const aa=s`:host{display:block}`,oa="auto";class na extends de{constructor(){super(...arguments),this._computeLabel=e=>e.name?Pe(this.hass,`editor.${e.name}`):"",this._computeHelper=e=>"show_webcams"===e.name?Pe(this.hass,"editor.webcams_helper"):""}setConfig(e){this._config={...ye,stats:ve,...e}}schema(){const e=this.hass,t={...ye,...this._config},a=(t,a,o)=>({type:"expandable",title:Pe(e,`editor.section.${t}`),icon:a,schema:o}),o=e=>({name:e,selector:{boolean:{}}}),n=[o("show_stats")];t.show_stats&&n.push({name:"stats",selector:{select:{multiple:!0,reorder:!0,mode:"dropdown",options:we.map(t=>({value:t,label:Pe(e,`card.${t}`)}))}}});const i=[o("show_forecast")];if(t.show_forecast){const t=this._forecastInfo();i.push({name:"forecast_days",selector:{number:{min:1,max:t.maxDays,step:1,mode:"slider"}}});const a=t.bands??_e;if(a.length>1){const o=t=>Pe(e,`card.band.${t}`);i.push({name:"forecast_band",selector:{select:{mode:"dropdown",options:[{value:oa,label:t.point?Pe(e,"editor.band_auto_named",{band:o(t.point)}):Pe(e,"editor.band_auto")},...a.map(a=>{const n=t.elevations?.[a];return{value:a,label:void 0===n?o(a):`${o(a)} · ${Oe(n,e,{maximumFractionDigits:0})} m`}})]}}})}}const r=[o("show_score"),o("show_image"),o("show_weather"),o("show_mountain")],s=[];(t.show_mountain?r:s).push(o("show_avalanche")),s.push(o("show_webcams"));const l=[{name:"device",selector:{device:{filter:[{integration:"snowsure"}]}}},{name:"title",selector:{text:{}}},o("compact")];return t.compact?[...l,a("header","mdi:image-filter-hdr",[o("show_score"),o("show_image"),o("show_avalanche")])]:[...l,a("header","mdi:image-filter-hdr",r),a("stats","mdi:view-grid-outline",n),a("forecast","mdi:weather-snowy-heavy",i),a(t.show_mountain?"webcams":"more","mdi:webcam",s)]}_forecastInfo(){const e=this.hass?$e(this.hass,this._config?.device).byKey.forecast_7d:void 0;if(!e)return{maxDays:14};const t=e.attributes,a=Array.isArray(t.daily)?t.daily.length:0,o=t.band_elevations??{},n={};for(const e of _e){const t=Be(o[e]);null!==t&&(n[e]=t)}const i=_e.find(e=>e===t.point_band),r=_e.filter(e=>e in n);return{maxDays:a>0?Math.min(a,14):14,point:i,bands:r.length?r:void 0,elevations:n}}_valueChanged(e){if(e.stopPropagation(),!this._config)return;const t={...this._config,...e.detail.value};t.forecast_band&&t.forecast_band!==oa||delete t.forecast_band,this._config=t,Ze(this,"config-changed",{config:xe(this._config)})}render(){return this.hass&&this._config?K`
      <ha-form
        .hass=${this.hass}
        .data=${{...this._config,forecast_band:this._config.forecast_band??oa}}
        .schema=${this.schema()}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:V}}na.styles=r(aa),e([me({attribute:!1})],na.prototype,"hass",void 0),e([fe()],na.prototype,"_config",void 0),customElements.get(be)||customElements.define(be,na);var ia=Object.freeze({__proto__:null,AUTO_BAND:oa,SnowsureCardEditor:na});export{ta as SnowsureCard,Vt as statColumns,Xt as temperatureColor};
