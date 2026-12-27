var Vt=Object.defineProperty;var zt=Object.getOwnPropertyDescriptor;var v=(i,e,t,r)=>{for(var n=r>1?void 0:r?zt(e,t):e,a=i.length-1,s;a>=0;a--)(s=i[a])&&(n=(r?s(e,t,n):s(n))||n);return r&&n&&Vt(e,t,n),n};var me=globalThis,fe=me.ShadowRoot&&(me.ShadyCSS===void 0||me.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Me=Symbol(),Je=new WeakMap,te=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==Me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(fe&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=Je.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Je.set(t,e))}return e}toString(){return this.cssText}},Ze=i=>new te(typeof i=="string"?i:i+"",void 0,Me),H=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((r,n,a)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[a+1],i[0]);return new te(t,i,Me)},et=(i,e)=>{if(fe)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let r=document.createElement("style"),n=me.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=t.cssText,i.appendChild(r)}},Ce=fe?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return Ze(t)})(i):i;var{is:Ft,defineProperty:qt,getOwnPropertyDescriptor:Kt,getOwnPropertyNames:jt,getOwnPropertySymbols:Gt,getPrototypeOf:Yt}=Object,ge=globalThis,tt=ge.trustedTypes,Xt=tt?tt.emptyScript:"",Qt=ge.reactiveElementPolyfillSupport,ie=(i,e)=>i,re={toAttribute(i,e){switch(e){case Boolean:i=i?Xt:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},be=(i,e)=>!Ft(i,e),it={attribute:!0,type:String,converter:re,reflect:!1,useDefault:!1,hasChanged:be};Symbol.metadata??=Symbol("metadata"),ge.litPropertyMetadata??=new WeakMap;var N=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=it){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let r=Symbol(),n=this.getPropertyDescriptor(e,r,t);n!==void 0&&qt(this.prototype,e,n)}}static getPropertyDescriptor(e,t,r){let{get:n,set:a}=Kt(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:n,set(s){let o=n?.call(this);a?.call(this,s),this.requestUpdate(e,o,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??it}static _$Ei(){if(this.hasOwnProperty(ie("elementProperties")))return;let e=Yt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ie("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ie("properties"))){let t=this.properties,r=[...jt(t),...Gt(t)];for(let n of r)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,n]of t)this.elementProperties.set(r,n)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let n=this._$Eu(t,r);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let n of r)t.unshift(Ce(n))}else e!==void 0&&t.push(Ce(e));return t}static _$Eu(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return et(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){let r=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,r);if(n!==void 0&&r.reflect===!0){let a=(r.converter?.toAttribute!==void 0?r.converter:re).toAttribute(t,r.type);this._$Em=e,a==null?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(e,t){let r=this.constructor,n=r._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let a=r.getPropertyOptions(n),s=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:re;this._$Em=n;let o=s.fromAttribute(t,a.type);this[n]=o??this._$Ej?.get(n)??o,this._$Em=null}}requestUpdate(e,t,r,n=!1,a){if(e!==void 0){let s=this.constructor;if(n===!1&&(a=this[e]),r??=s.getPropertyOptions(e),!((r.hasChanged??be)(a,t)||r.useDefault&&r.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:n,wrapped:a},s){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),a!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,a]of this._$Ep)this[n]=a;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[n,a]of r){let{wrapped:s}=a,o=this[n];s!==!0||this._$AL.has(n)||o===void 0||this.C(n,void 0,a,o)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};N.elementStyles=[],N.shadowRootOptions={mode:"open"},N[ie("elementProperties")]=new Map,N[ie("finalized")]=new Map,Qt?.({ReactiveElement:N}),(ge.reactiveElementVersions??=[]).push("2.1.2");var Re=globalThis,rt=i=>i,_e=Re.trustedTypes,nt=_e?_e.createPolicy("lit-html",{createHTML:i=>i}):void 0,dt="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,pt="?"+L,Jt=`<${pt}>`,F=document,se=()=>F.createComment(""),ae=i=>i===null||typeof i!="object"&&typeof i!="function",Oe=Array.isArray,Zt=i=>Oe(i)||typeof i?.[Symbol.iterator]=="function",Pe=`[ 	
\f\r]`,ne=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,st=/-->/g,at=/>/g,V=RegExp(`>|${Pe}(?:([^\\s"'>=/]+)(${Pe}*=${Pe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ot=/'/g,lt=/"/g,ht=/^(?:script|style|textarea|title)$/i,We=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),b=We(1),Ki=We(2),ji=We(3),q=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),ct=new WeakMap,z=F.createTreeWalker(F,129);function ut(i,e){if(!Oe(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return nt!==void 0?nt.createHTML(e):e}var ei=(i,e)=>{let t=i.length-1,r=[],n,a=e===2?"<svg>":e===3?"<math>":"",s=ne;for(let o=0;o<t;o++){let l=i[o],c,d,h=-1,m=0;for(;m<l.length&&(s.lastIndex=m,d=s.exec(l),d!==null);)m=s.lastIndex,s===ne?d[1]==="!--"?s=st:d[1]!==void 0?s=at:d[2]!==void 0?(ht.test(d[2])&&(n=RegExp("</"+d[2],"g")),s=V):d[3]!==void 0&&(s=V):s===V?d[0]===">"?(s=n??ne,h=-1):d[1]===void 0?h=-2:(h=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?V:d[3]==='"'?lt:ot):s===lt||s===ot?s=V:s===st||s===at?s=ne:(s=V,n=void 0);let f=s===V&&i[o+1].startsWith("/>")?" ":"";a+=s===ne?l+Jt:h>=0?(r.push(c),l.slice(0,h)+dt+l.slice(h)+L+f):l+L+(h===-2?o:f)}return[ut(i,a+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},oe=class i{constructor({strings:e,_$litType$:t},r){let n;this.parts=[];let a=0,s=0,o=e.length-1,l=this.parts,[c,d]=ei(e,t);if(this.el=i.createElement(c,r),z.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(n=z.nextNode())!==null&&l.length<o;){if(n.nodeType===1){if(n.hasAttributes())for(let h of n.getAttributeNames())if(h.endsWith(dt)){let m=d[s++],f=n.getAttribute(h).split(L),p=/([.?@])?(.*)/.exec(m);l.push({type:1,index:a,name:p[2],strings:f,ctor:p[1]==="."?Ne:p[1]==="?"?Ie:p[1]==="@"?De:X}),n.removeAttribute(h)}else h.startsWith(L)&&(l.push({type:6,index:a}),n.removeAttribute(h));if(ht.test(n.tagName)){let h=n.textContent.split(L),m=h.length-1;if(m>0){n.textContent=_e?_e.emptyScript:"";for(let f=0;f<m;f++)n.append(h[f],se()),z.nextNode(),l.push({type:2,index:++a});n.append(h[m],se())}}}else if(n.nodeType===8)if(n.data===pt)l.push({type:2,index:a});else{let h=-1;for(;(h=n.data.indexOf(L,h+1))!==-1;)l.push({type:7,index:a}),h+=L.length-1}a++}}static createElement(e,t){let r=F.createElement("template");return r.innerHTML=e,r}};function Y(i,e,t=i,r){if(e===q)return e;let n=r!==void 0?t._$Co?.[r]:t._$Cl,a=ae(e)?void 0:e._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),a===void 0?n=void 0:(n=new a(i),n._$AT(i,t,r)),r!==void 0?(t._$Co??=[])[r]=n:t._$Cl=n),n!==void 0&&(e=Y(i,n._$AS(i,e.values),n,r)),e}var Te=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:r}=this._$AD,n=(e?.creationScope??F).importNode(t,!0);z.currentNode=n;let a=z.nextNode(),s=0,o=0,l=r[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new le(a,a.nextSibling,this,e):l.type===1?c=new l.ctor(a,l.name,l.strings,this,e):l.type===6&&(c=new Le(a,this,e)),this._$AV.push(c),l=r[++o]}s!==l?.index&&(a=z.nextNode(),s++)}return z.currentNode=F,n}p(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},le=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,n){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Y(this,e,t),ae(e)?e===g||e==null||e===""?(this._$AH!==g&&this._$AR(),this._$AH=g):e!==this._$AH&&e!==q&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Zt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==g&&ae(this._$AH)?this._$AA.nextSibling.data=e:this.T(F.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:r}=e,n=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=oe.createElement(ut(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===n)this._$AH.p(t);else{let a=new Te(n,this),s=a.u(this.options);a.p(t),this.T(s),this._$AH=a}}_$AC(e){let t=ct.get(e.strings);return t===void 0&&ct.set(e.strings,t=new oe(e)),t}k(e){Oe(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,n=0;for(let a of e)n===t.length?t.push(r=new i(this.O(se()),this.O(se()),this,this.options)):r=t[n],r._$AI(a),n++;n<t.length&&(this._$AR(r&&r._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let r=rt(e).nextSibling;rt(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},X=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,n,a){this.type=1,this._$AH=g,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=a,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=g}_$AI(e,t=this,r,n){let a=this.strings,s=!1;if(a===void 0)e=Y(this,e,t,0),s=!ae(e)||e!==this._$AH&&e!==q,s&&(this._$AH=e);else{let o=e,l,c;for(e=a[0],l=0;l<a.length-1;l++)c=Y(this,o[r+l],t,l),c===q&&(c=this._$AH[l]),s||=!ae(c)||c!==this._$AH[l],c===g?e=g:e!==g&&(e+=(c??"")+a[l+1]),this._$AH[l]=c}s&&!n&&this.j(e)}j(e){e===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ne=class extends X{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===g?void 0:e}},Ie=class extends X{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==g)}},De=class extends X{constructor(e,t,r,n,a){super(e,t,r,n,a),this.type=5}_$AI(e,t=this){if((e=Y(this,e,t,0)??g)===q)return;let r=this._$AH,n=e===g&&r!==g||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,a=e!==g&&(r===g||n);n&&this.element.removeEventListener(this.name,this,r),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Le=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){Y(this,e)}};var ti=Re.litHtmlPolyfillSupport;ti?.(oe,le),(Re.litHtmlVersions??=[]).push("3.3.3");var mt=(i,e,t)=>{let r=t?.renderBefore??e,n=r._$litPart$;if(n===void 0){let a=t?.renderBefore??null;r._$litPart$=n=new le(e.insertBefore(se(),a),a,void 0,t??{})}return n._$AI(i),n};var Ue=globalThis,P=class extends N{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=mt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};P._$litElement$=!0,P.finalized=!0,Ue.litElementHydrateSupport?.({LitElement:P});var ii=Ue.litElementPolyfillSupport;ii?.({LitElement:P});(Ue.litElementVersions??=[]).push("4.2.2");var ye=i=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(i,e)}):customElements.define(i,e)};var ri={attribute:!0,type:String,converter:re,reflect:!1,hasChanged:be},ni=(i=ri,e,t)=>{let{kind:r,metadata:n}=t,a=globalThis.litPropertyMetadata.get(n);if(a===void 0&&globalThis.litPropertyMetadata.set(n,a=new Map),r==="setter"&&((i=Object.create(i)).wrapped=!0),a.set(t.name,i),r==="accessor"){let{name:s}=t;return{set(o){let l=e.get.call(this);e.set.call(this,o),this.requestUpdate(s,l,i,!0,o)},init(o){return o!==void 0&&this.C(s,void 0,i,o),o}}}if(r==="setter"){let{name:s}=t;return function(o){let l=this[s];e.call(this,o),this.requestUpdate(s,l,i,!0,o)}}throw Error("Unsupported decorator location: "+r)};function K(i){return(e,t)=>typeof t=="object"?ni(i,e,t):((r,n,a)=>{let s=n.hasOwnProperty(a);return n.constructor.createProperty(a,r),s?Object.getOwnPropertyDescriptor(n,a):void 0})(i,e,t)}function x(i){return K({...i,state:!0,attribute:!1})}var He="smarthome-tv-kiosk-css",si=`
  app-header,
  ha-top-app-bar-fixed,
  .header,
  sl-tab-group,
  hui-sections-view::part(header),
  notification-manager,
  ha-toast,
  mwc-snackbar,
  ha-connection-status,
  ha-notification-manager {
    display: none !important;
    height: 0 !important;
    min-height: 0 !important;
    max-height: 0 !important;
    opacity: 0 !important;
    visibility: hidden !important;
    pointer-events: none !important;
  }
  body,
  home-assistant {
    background: oklch(0.11 0.02 260) !important;
  }
`,ai=`
  :host {
    --header-height: 0px !important;
    --mdc-top-app-bar-height: 0px !important;
  }
  app-header,
  ha-top-app-bar-fixed,
  .header,
  sl-tab-group,
  hui-sections-view::part(header),
  notification-manager,
  ha-toast,
  mwc-snackbar,
  ha-connection-status,
  ha-notification-manager {
    display: none !important;
    height: 0 !important;
    min-height: 0 !important;
    max-height: 0 !important;
    opacity: 0 !important;
    visibility: hidden !important;
    pointer-events: none !important;
  }
  #view,
  .view-container {
    min-height: 100vh !important;
    height: 100vh !important;
    padding-top: 0 !important;
    margin-top: 0 !important;
  }
  home-assistant,
  home-assistant-main,
  ha-panel-lovelace,
  hui-root {
    background: oklch(0.11 0.02 260) !important;
  }
`,oi=["home-assistant","home-assistant-main","ha-panel-lovelace","hui-root","notification-manager","ha-notification-manager"],xe=new Map,we=0;function j(i=typeof window<"u"?window.location?.search??"":""){if(!i)return!1;try{let e=new URLSearchParams(i);return e.has("edit")?e.get("edit")!=="0":!1}catch{return i.includes("edit=1")}}function gt(i){return i.nodeType===9}function li(i){return!!(i&&i.nodeType===11&&"host"in i)}function bt(i){let e=i,t=0;for(;e&&t<16;){if(e.nodeType===1){let n=e.tagName.toLowerCase();if(n==="hui-panel-view")return!0;if(n==="hui-sections-view"||n==="hui-masonry-view")return!1}let r=e.getRootNode?.();li(r)?e=r.host:e=e.parentNode,t+=1}return!1}function ft(i,e){try{let t=i.querySelector(`#${He}`);if(t&&t.tagName.toLowerCase()==="style"){xe.set(i,t);return}let r=gt(i),a=(r?i:i.ownerDocument??document).createElement("style");a.id=He,a.textContent=e;let s=r?i.head??i.documentElement:i;if(!s)return;s.appendChild(a),xe.set(i,a)}catch{}}function Ve(i,e,t){if(t>8||e.has(i))return;e.add(i),gt(i)?ft(i,si):ft(i,ai);for(let n of oi){let a;try{a=i.querySelectorAll(n)}catch{continue}for(let s of Array.from(a))s.shadowRoot&&Ve(s.shadowRoot,e,t+1)}let r=["partial-panel-resolver","ha-drawer","hui-view"];for(let n of r){let a;try{a=i.querySelectorAll(n)}catch{continue}for(let s of Array.from(a))s.shadowRoot&&Ve(s.shadowRoot,e,t+1)}}function Be(i=document){return j(i.defaultView?.location?.search??"")?(ze(),!1):(Ve(i,new Set,0),!0)}function Fe(i=document){if(j(i.defaultView?.location?.search??""))return()=>{};we+=1,Be(i);let e=0,t=12,r=window.setInterval(()=>{if(e+=1,j(i.defaultView?.location?.search??"")){ze(),window.clearInterval(r);return}Be(i),e>=t&&window.clearInterval(r)},500),n;typeof MutationObserver<"u"&&i.body&&(n=new MutationObserver(()=>{j(i.defaultView?.location?.search??"")||Be(i)}),n.observe(i.body,{childList:!0,subtree:!0}),window.setTimeout(()=>n?.disconnect(),1e4));let a=!1;return()=>{a||(a=!0,window.clearInterval(r),n?.disconnect(),we=Math.max(0,we-1),we===0&&ze())}}function ze(){for(let[,i]of xe)try{i.remove()}catch{}xe.clear();try{document.getElementById(He)?.remove()}catch{}}function Ae(i){if(!i)return!1;if(i.media_type==="video")return!0;let e=i.url.toLowerCase().split("?")[0];return e.endsWith(".mp4")||e.endsWith(".webm")}function _t(i,e,t,r,n){return!i||!e||t||n||!Ae(i)?!1:!r.has(i.url)}function yt(i){let e=i.filter(t=>!Ae(t));return e.length?e:i}function vt(i,e,t,r=!1){let n=Math.min(.95,Math.max(.08,i));if(r)return n;if(t)return Math.max(n,.62);if(e<10)return n;let a=Math.max(n,.58),s=Math.min(1,(e-10)/20);return Number((n+(a-n)*s).toFixed(2))}function wt(i,e){return""}function ce(i,e){return""}var Ke={1:{size:21,totalData:16,ecPerBlock:10,blocks:[16],align:[]},2:{size:25,totalData:28,ecPerBlock:16,blocks:[28],align:[6,18]},3:{size:29,totalData:44,ecPerBlock:26,blocks:[44],align:[6,22]},4:{size:33,totalData:64,ecPerBlock:18,blocks:[32,32],align:[6,26]},5:{size:37,totalData:86,ecPerBlock:24,blocks:[43,43],align:[6,30]},6:{size:41,totalData:108,ecPerBlock:16,blocks:[27,27,27,27],align:[6,34]},7:{size:45,totalData:124,ecPerBlock:18,blocks:[31,31,31,31],align:[6,22,38]},8:{size:49,totalData:154,ecPerBlock:22,blocks:[38,38,39,39],align:[6,24,42]},9:{size:53,totalData:182,ecPerBlock:22,blocks:[36,36,36,37,37],align:[6,26,46]},10:{size:57,totalData:216,ecPerBlock:26,blocks:[43,43,43,43,44],align:[6,28,50]}},ci=[21522,20773,24188,23371,17913,16590,20375,19104],di={7:31892,8:34236,9:39577,10:42195},de=new Uint8Array(512),qe=new Uint8Array(256);(()=>{let i=1;for(let e=0;e<255;e++)de[e]=i,qe[i]=e,i<<=1,i&256&&(i^=285);for(let e=255;e<512;e++)de[e]=de[e-255]})();function xt(i,e){return i===0||e===0?0:de[qe[i]+qe[e]]}function pi(i){let e=new Uint8Array([1]);for(let t=0;t<i;t++){let r=new Uint8Array(e.length+1),n=de[t];for(let a=0;a<e.length;a++)r[a]^=e[a],r[a+1]^=xt(e[a],n);e=r}return e}function hi(i,e){let t=pi(e),r=new Uint8Array(e);for(let n of i){let a=n^r[0];r.copyWithin(0,1),r[e-1]=0;for(let s=0;s<e;s++)r[s]^=xt(t[s+1],a)}return r}function ui(i){for(let e=1;e<=10;e++){let t=e>=10?20:12,r=Math.floor((Ke[e].totalData*8-t)/8);if(i<=r)return e}return 0}function mi(i,e){let t=Ke[e],r=[],n=(p,u)=>{for(let w=u-1;w>=0;w--)r.push(p>>>w&1)};n(4,4),n(i.length,e>=10?16:8);for(let p of i)n(p,8);let a=t.totalData*8;for(let p=0;p<4&&r.length<a;p++)r.push(0);for(;r.length%8!==0;)r.push(0);let s=new Uint8Array(t.totalData),o=r.length/8;for(let p=0;p<o;p++){let u=0;for(let w=0;w<8;w++)u=u<<1|r[p*8+w];s[p]=u}let l=[236,17];for(let p=o,u=0;p<t.totalData;p++,u=u+1&1)s[p]=l[u];let c=[],d=[],h=0;for(let p of t.blocks){let u=s.subarray(h,h+p);c.push(u),d.push(hi(u,t.ecPerBlock)),h+=p}let m=[],f=Math.max(...t.blocks);for(let p=0;p<f;p++)for(let u of c)p<u.length&&m.push(u[p]);for(let p=0;p<t.ecPerBlock;p++)for(let u of d)m.push(u[p]);return new Uint8Array(m)}function fi(i){let{size:e,align:t}=Ke[i],r=Array.from({length:e},()=>new Int8Array(e)),n=Array.from({length:e},()=>new Array(e).fill(!1)),a=(o,l,c)=>{o<0||l<0||o>=e||l>=e||(r[o][l]=c?1:0,n[o][l]=!0)},s=(o,l)=>{for(let c=-1;c<=7;c++)for(let d=-1;d<=7;d++){let h=o+c,m=l+d;if(h<0||m<0||h>=e||m>=e)continue;let f=c>=0&&c<=6&&d>=0&&d<=6&&(c===0||c===6||d===0||d===6||c>=2&&c<=4&&d>=2&&d<=4);a(h,m,f)}};s(0,0),s(0,e-7),s(e-7,0);for(let o=8;o<e-8;o++)a(6,o,o%2===0),a(o,6,o%2===0);for(let o of t)for(let l of t)if(!(o<=8&&l<=8||o<=8&&l>=e-9||o>=e-9&&l<=8))for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){let h=Math.max(Math.abs(c),Math.abs(d))!==1;a(o+c,l+d,h)}a(e-8,8,!0);for(let o=0;o<=8;o++)o!==6&&(n[8][o]=!0,n[o][8]=!0);for(let o=0;o<8;o++)n[8][e-1-o]=!0;for(let o=0;o<7;o++)n[e-1-o][8]=!0;if(i>=7){let o=di[i];for(let l=0;l<18;l++){let c=(o>>>l&1)===1,d=Math.floor(l/3),h=l%3;a(d,e-11+h,c),a(e-11+h,d,c)}}return{grid:r,reserved:n}}function gi(i,e){let t=i.length,r=ci[e];for(let n=0;n<=5;n++)i[8][n]=r>>>n&1;i[8][7]=r>>>6&1,i[8][8]=r>>>7&1,i[7][8]=r>>>8&1;for(let n=9;n<15;n++)i[14-n][8]=r>>>n&1;for(let n=0;n<7;n++)i[t-1-n][8]=r>>>n&1;for(let n=7;n<15;n++)i[8][t-15+n]=r>>>n&1}function bi(i,e,t){let r=i.length,n=0,a=t.length*8,s=!0;for(let o=r-1;o>=1;o-=2){o===6&&(o=5);for(let l=0;l<r;l++){let c=s?r-1-l:l;for(let d=0;d<2;d++){let h=o-d;if(e[c][h])continue;let m=!1;n<a&&(m=(t[n>>>3]>>>7-(n&7)&1)===1,n++),i[c][h]=m?1:0}}s=!s}}function _i(i,e,t){switch(i){case 0:return(e+t)%2===0;case 1:return e%2===0;case 2:return t%3===0;case 3:return(e+t)%3===0;case 4:return(Math.floor(e/2)+Math.floor(t/3))%2===0;case 5:return e*t%2+e*t%3===0;case 6:return(e*t%2+e*t%3)%2===0;default:return((e+t)%2+e*t%3)%2===0}}function yi(i){let e=i.length,t=0;for(let r=0;r<e;r++){let n=1;for(let a=1;a<e;a++)i[r][a]===i[r][a-1]?n++:(n>=5&&(t+=3+(n-5)),n=1);n>=5&&(t+=3+(n-5))}for(let r=0;r<e;r++){let n=1;for(let a=1;a<e;a++)i[a][r]===i[a-1][r]?n++:(n>=5&&(t+=3+(n-5)),n=1);n>=5&&(t+=3+(n-5))}return t}function At(i){let e=new TextEncoder().encode(i),t=ui(e.length);if(t===0)return"";let r=mi(e,t),{grid:n,reserved:a}=fi(t);bi(n,a,r);let s=n.length,o=0,l=Number.POSITIVE_INFINITY,c=n;for(let p=0;p<8;p++){let u=n.map(y=>Int8Array.from(y));for(let y=0;y<s;y++)for(let k=0;k<s;k++)!a[y][k]&&_i(p,y,k)&&(u[y][k]^=1);gi(u,p);let w=yi(u);w<l&&(l=w,o=p,c=u)}let d=2,h=s+d*2,m=[];for(let p=0;p<s;p++)for(let u=0;u<s;u++)c[p][u]&&m.push(`M${u+d},${p+d}h1v1h-1z`);let f=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${h} ${h}" shape-rendering="crispEdges"><rect width="${h}" height="${h}" fill="#fff"/><path d="${m.join("")}" fill="#000"/></svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(f)}`}var G=["ambient","media","morning","night-clock","energy","news"],vi={ambient:"AMBIENT",media:"MEDIA PLAYBACK",morning:"MORNING","night-clock":"NIGHT CLOCK",energy:"ENERGY",news:"NEWS & BRIEFING"},wi={ambient:"AMBIENT",media:"MEDIA PLAYBACK",morning:"MORGEN & PENDELN","night-clock":"NACHTUHR",energy:"ENERGIE & HAUS",news:"NEWS & BRIEFING"};function St(i,e){return(e?wi:vi)[i]}var xi=300*1e3;function je(i){let e=Math.max(0,Math.floor(i||0)),t=Math.floor(e/3600),r=Math.floor(e%3600/60),n=e%60,a=s=>String(s).padStart(2,"0");return t>0?`${t}:${a(r)}:${a(n)}`:`${a(r)}:${a(n)}`}var $e=new Map;function kt(i){if(!i||!/^https?:\/\//i.test(i))return"";let e=$e.get(i);if(e)return e;try{let t=At(i);return t?($e.size>40&&$e.clear(),$e.set(i,t),t):""}catch{return""}}function Ai(i,e){let t=i.attributes??{},r=typeof t.paused_at=="string"&&t.paused_at||typeof t.media_position_updated_at=="string"&&t.media_position_updated_at||i.last_changed||i.last_updated;if(!r)return!0;let n=Date.parse(r);return Number.isNaN(n)?!0:e-n<=xi}function $t(i,e){let t=e.attributes??{},r=String(t.media_title??t.friendly_name??i),n=typeof t.media_artist=="string"?t.media_artist.trim():"",s=[typeof t.media_series_title=="string"?t.media_series_title.trim():typeof t.series_title=="string"?t.series_title.trim():"",n,t.media_album_name].filter(m=>typeof m=="string"&&m.trim().length>0),o=Math.max(0,Math.floor(Number(t.media_duration??0)||0)),l=Math.max(0,Math.floor(Number(t.media_position??0)||0)),c=o>0?Math.min(100,Math.max(0,l/o*100)):0,d=typeof t.entity_picture=="string"&&t.entity_picture.trim()?t.entity_picture.trim():typeof t.entity_picture_local=="string"&&t.entity_picture_local.trim()?t.entity_picture_local.trim():void 0,h=typeof t.entity_picture_local=="string"&&t.entity_picture_local.trim()?t.entity_picture_local.trim():d;return{entity_id:i,title:r,artist:n,subtitle:s.join(" \u2022 ")||String(t.app_name??t.friendly_name??""),source:String(t.app_name??t.source??t.friendly_name??i.replace("media_player.","")),state:e.state,picture:d,backdrop:h,progressPct:c,positionSec:l,durationSec:o}}function Et(i,e,t=[],r=Date.now()){let n=new Set,a=[];for(let o of[...t,...e]){let l=typeof o=="string"?o.trim():"";l&&!n.has(l)&&(n.add(l),a.push(l))}if(!i?.states||!a.length)return null;let s=null;for(let o of a){let l=i.states[o];if(l){if(l.state==="playing")return $t(o,l);l.state==="paused"&&!s&&Ai(l,r)&&(s={id:o,st:l})}}return s?$t(s.id,s.st):null}function $i(i,e){let t=i?.entities?.[e];return!!(t?.hidden||t?.hidden_by)}function Mt(i,e=[]){if(!i?.states)return[];let t=new Set(e.map(r=>r.toLowerCase()));return Object.entries(i.states).filter(([r,n])=>!(!r.startsWith("light.")||n.state!=="on"||t.has(r.toLowerCase())||$i(i,r)||r.endsWith("_all")||r.includes("_segment_"))).map(([r,n])=>typeof n.attributes?.friendly_name=="string"?n.attributes.friendly_name:r.replace("light.",""))}var Si=["restm\xFCll","restmuell","gelber sack","gelbe tonne","papier","papiertonne","biom\xFCll","biomuell","biotonne","m\xFCll","muell","abfuhr","sperrm\xFCll","tonne","trash","waste","recycling"];function ki(i){let e=i.trim().toLowerCase();return Si.some(t=>e.includes(t))}function pe(i,e){let t=new Date(i);return t.getFullYear()===e.getFullYear()&&t.getMonth()===e.getMonth()&&t.getDate()===e.getDate()}function Ei(i,e=!1,t=!1){let r=i.trim();if(!r)return{label:"",isAllDay:e,sortMs:Number.MAX_SAFE_INTEGER};let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(r),a=/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?/.exec(r);if(n){let[,s,o,l]=n,c=new Date(Number(s),Number(o)-1,Number(l)).getTime();return{label:t?`${l}.${o}.${s}`:`${s}-${o}-${l}`,isAllDay:!0,sortMs:c}}if(a){let[,s,o,l,c,d]=a,m=e||c==="00"&&d==="00",f=new Date(Number(s),Number(o)-1,Number(l),Number(c),Number(d)).getTime(),p=t?`${l}.${o}.${s}`:`${s}-${o}-${l}`,u=t?`${c}:${d} Uhr`:`${c}:${d}`;return{label:m?p:`${p} \xB7 ${u}`,isAllDay:m,sortMs:f}}return{label:r,isAllDay:e,sortMs:Number.MAX_SAFE_INTEGER}}function Ct(i,e,t=new Date,r=!1){if(!i?.states||!e.length)return[];let n=new Date(t);n.setDate(t.getDate()+1);let a=t.getHours(),s=[];for(let o of e){let l=i.states[o],c=l?.attributes?.message;if(!l||l.state==="unknown"||l.state==="unavailable"||typeof c!="string"||!c.trim())continue;let d=c.trim(),h=typeof l.attributes?.start_time=="string"?l.attributes.start_time:"",m=!!l.attributes?.all_day,{label:f,isAllDay:p,sortMs:u}=Ei(h,m,r),w=ki(d);if(w&&u!==Number.MAX_SAFE_INTEGER&&pe(u,t)&&a>=9)continue;let y=typeof l.attributes?.description=="string"?l.attributes.description.trim():"",T=[typeof l.attributes?.location=="string"?l.attributes.location.trim():"",y].filter(Boolean).join(" \xB7 "),M=new Date(t.getFullYear(),t.getMonth(),t.getDate()),E=new Date(M);E.setDate(M.getDate()+1);let I=p&&u!==Number.MAX_SAFE_INTEGER?pe(u,M)?r?"Heute":"Today":pe(u,E)?r?"Morgen":"Tomorrow":f:f,S=p?r?"KALENDER \u2022 GANZT\xC4GIG":"CALENDAR \u2022 ALL DAY":r?"KALENDER":"CALENDAR",A=[p?`${I||(r?"Heute":"Today")} \xB7 ${r?"Ganzt\xE4gig":"All day"}`:I||o.replace("calendar.",""),T].filter(Boolean).join(" \xB7 "),$="oklch(0.76 0.14 295)";w&&u!==Number.MAX_SAFE_INTEGER&&pe(u,t)&&a<9?(S=r?"HEUTE FR\xDCH \u2022 ABFUHR":"TODAY MORNING \u2022 PICKUP",A=r?`Abholung heute Morgen \xB7 ${f}`:`Pickup this morning \xB7 ${f}`,$="oklch(0.72 0.18 45)"):w&&u!==Number.MAX_SAFE_INTEGER&&pe(u,n)&&a>=17&&(S=r?"MORGEN FR\xDCH \u2022 ABFUHR":"TOMORROW \u2022 PICKUP",A=r?`Tonne rausstellen \xB7 ${f}`:`Put bin out \xB7 ${f}`,$="oklch(0.76 0.16 55)"),s.push({category:S,icon:"\u{1F4C5}",title:d,subtitle:A,accent_hex:$,isAllDay:p,sortMs:u})}return s.sort((o,l)=>o.isAllDay!==l.isAllDay?o.isAllDay?1:-1:o.sortMs-l.sortMs),s}function Pt(i){return i.manual&&i.manual!=="auto"&&G.includes(i.manual)?{scenario:i.manual,isAuto:!1}:i.layoutMode!=="auto_scenarios"?{scenario:"ambient",isAuto:!0}:i.hasWarning?{scenario:"ambient",isAuto:!0}:i.hasMedia?{scenario:"media",isAuto:!0}:i.hour>=23||i.hour<6?{scenario:"night-clock",isAuto:!0}:(i.appliancesCount??0)>0||(i.powerWatts??0)>=1800?{scenario:"energy",isAuto:!0}:i.hour>=6&&i.hour<10?{scenario:"morning",isAuto:!0}:{scenario:"ambient",isAuto:!0}}var Ge="faserf-ha-offline-change",Mi="HA restarting / unreachable (last state)";function Nt(i){return i?"HA startet neu / nicht erreichbar (letzter Stand)":Mi}var R=[{url:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=85",title:"Yosemite Valley Mist",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=85",title:"Alpine Peaks",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1920&q=85",title:"Forest Morning Fog",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=85",title:"Highland Valley Glow",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=85",title:"Tropical Sunset Horizon",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=85",title:"Orbital Earth Night",source:"NASA / Curated",media_type:"image"},{url:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=85",title:"Starry Snow Peaks",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1920&q=85",title:"Metropolitan Twilight",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=85",title:"Mountain Lake Reflection",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=85",title:"Sunlit Deep Forest",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=1920&q=85",title:"Rain Drops on Glass",source:"Curated 4K",media_type:"image"},{url:"https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1920&q=85",title:"Dramatic Storm Clouds",source:"Curated 4K",media_type:"image"}],Ci={sunny:["\u2600\uFE0F","Sonnig","Sunny"],"clear-night":["\u{1F319}","Sternenklar","Clear night"],clear:["\u2600\uFE0F","Klar","Clear"],partlycloudy:["\u26C5","Teilw. bew\xF6lkt","Partly cloudy"],cloudy:["\u2601\uFE0F","Bew\xF6lkt","Cloudy"],fog:["\u{1F32B}\uFE0F","Nebel","Fog"],rainy:["\u{1F327}\uFE0F","Regen","Rain"],pouring:["\u{1F327}\uFE0F","Starkregen","Heavy rain"],snowy:["\u{1F328}\uFE0F","Schnee","Snow"],"snowy-rainy":["\u{1F328}\uFE0F","Schneeregen","Sleet"],hail:["\u{1F328}\uFE0F","Hagel","Hail"],lightning:["\u26C8\uFE0F","Gewitter","Thunderstorm"],"lightning-rainy":["\u26C8\uFE0F","Gewitter","Thunderstorm"],windy:["\u{1F4A8}","Windig","Windy"],"windy-variant":["\u{1F4A8}","Windig","Windy"]};function Ye(i){let e=(i??"").trim().toLowerCase();return e?e.startsWith("de"):!0}function Pi(i,e){let t=i?Ci[i]:void 0;return t?[t[0],e?t[1]:t[2]]:["\u{1F324}\uFE0F",i??""]}function Q(i,e){if(!e||!i?.states)return;let t=i.states[e];return t&&t.state!=="unknown"&&t.state!=="unavailable"?t.state:void 0}function Tt(i,e){let t=Q(i,e)?.toLowerCase();return t==="on"||t==="true"||t==="yes"}function ke(i,e){return i?.connected===!1||e?.__faserfHaOffline===!0}function It(i=""){if(!i)return!1;try{return new URLSearchParams(i).has("kiosk")}catch{return i.includes("kiosk")}}function Ti(i,e,t){if(t&&t!=="auto")return t;let r=Q(e,i.mode_helper_entity);if(r&&r!=="auto")return r;if(i.mode&&i.mode!=="auto")return i.mode}function Ni(i,e,t){if(!e||!i?.states)return{hasWarning:!1};let r=i.states[e];if(!r||r.state==="unknown"||r.state==="unavailable")return{hasWarning:!1};let n=typeof r.attributes?.warning_1_name=="string"?r.attributes.warning_1_name.trim():"";if(n)return{warning:n,hasWarning:!0};let a=typeof r.attributes?.warning_1_headline=="string"?r.attributes.warning_1_headline.trim():"";if(a)return{warning:a,hasWarning:!0};let s=r.state.trim(),o=s.toLowerCase();if(!s||o==="0"||o==="none"||o==="off"||o==="level 0")return{hasWarning:!1};if(/^\d+$/.test(s)){let l=Number(s);return l<=0?{hasWarning:!1}:{warning:t?`Wetterwarnung (Stufe ${l})`:`Weather warning (Level ${l})`,hasWarning:!0}}return{warning:s,hasWarning:!0}}function Ii(i){return i?.length?i.map(e=>typeof e=="string"?{url:e,title:"",source:""}:e).filter(e=>!!e.url):[]}function Dt(i,e,t,r){let n=new Set,a=[],s=o=>{let l=o?.url?.trim();!l||n.has(l)||(n.add(l),a.push({...o,url:l}))};for(let o of Ii(i))s(o);e&&s({url:e,title:"",source:"Custom"});for(let o of t??[])s(o);for(let o of r??[])s(o);if(a.length<2)for(let o of R)s(o);return a.length>0?a:R}function Se(i){if(i==null||typeof i=="boolean")return;let e=typeof i=="number"?i:Number(String(i).trim().replace(",","."));return Number.isFinite(e)?Math.round(e):void 0}function Di(i,e,t,r){let n=Se(Q(i,t));if(n!==void 0)return Math.max(0,n);for(let a of[e,r]){if(!a||!i?.states)continue;let s=i.states[a]?.attributes;if(!s)continue;for(let l of["delay_minutes","delayDeparture","delay"]){let c=Se(s[l]);if(c!==void 0)return Math.max(0,c)}let o=s.next_departures;if(Array.isArray(o)&&o.length>0&&o[0]&&typeof o[0]=="object"){let l=o[0];for(let c of["delay","delayDeparture","dep_delay"]){let d=Se(l[c]);if(d!==void 0)return Math.max(0,d)}}}return 0}function Xe(i,e,t,r,n=[]){let a=typeof navigator<"u"?navigator.language:void 0,s=Ye(i.locale??e?.language??a),o=Et(e,i.media_entities??[],n,t.getTime()),{warning:l,hasWarning:c}=Ni(e,i.warning_entity,s),d=i.power_entity??i.energy_entity,h=Q(e,d),m=d?String(e?.states[d]?.attributes?.unit_of_measurement??"W"):"W",f=h!==void 0&&!Number.isNaN(Number(h))?Math.round(Number(h)):null,p=Ti(i,e,r),{scenario:u,isAuto:w}=Pt({manual:p,hasMedia:o!==null,hasWarning:c,hour:t.getHours(),powerWatts:f??0,layoutMode:i.layout_mode}),y=i.weather_entity?e?.states[i.weather_entity]:void 0,k;if(y&&y.state!=="unknown"&&y.state!=="unavailable"){let[U,C]=Pi(y.state,s),B=i.location_label??(typeof y.attributes?.friendly_name=="string"?y.attributes.friendly_name:"");k={temp:typeof y.attributes?.temperature=="number"||typeof y.attributes?.temperature=="string"?y.attributes.temperature:void 0,state:y.state,condition:typeof y.attributes?.condition=="string"?y.attributes.condition:void 0,icon:U,label:C,locationLabel:B}}let T=i.rain_entity??i.precipitation_entity,M=Q(e,T),E=T?String(e?.states[T]?.attributes?.unit_of_measurement??"%"):"%",I=i.commute_entity??i.transit_entities?.[0],S=Q(e,I)?.trim(),W=I?String(e?.states[I]?.attributes?.unit_of_measurement??"").trim():"",A=Di(e,I,i.commute_delay_minutes_entity,i.commute_departures_entity),$=Tt(e,i.commute_delay_entity)||A>2,D=Tt(e,i.commute_cancel_entity),J=(i.commute_target_label??i.commute_label??"").trim()||(s?"Pendeln":"Commute"),he;if(S!==void 0||$||D){let U=Se(S),C=U!==void 0?`\u2192 ${J}: ${U} min`:S?`\u2192 ${J}: ${S}${W?` ${W}`:""}`:`\u2192 ${J}`,B=D?`${C} \xB7 ${s?"Ausfall":"Cancelled"}`:A>2?`${C} (+${A})`:C;he={value:S??(D?"Cancelled":"Delayed"),unit:W,formatted:B,delayed:$,cancelled:D,delayMinutes:A}}let ue=Ct(e,i.calendar_entities??[],t,s),Z=ue[0],ee=Mt(e,i.excluded_lights??[]);return{weather:k,rain:M!==void 0?{value:M,unit:E}:void 0,warning:l,hasWarning:c,commute:he,energy:h!==void 0?{value:h,unit:m,watts:f}:void 0,media:o,calendar:Z?{title:Z.title,startTime:Z.subtitle}:void 0,calendarEvents:ue,activeLights:ee,lightsCount:ee.length,scenario:u,isAuto:w,updatedAt:t.getTime()}}function Lt(i,e,t,r){let n=[];i.hasWarning&&i.warning&&n.push({category:t?"WETTERWARNUNG":"WEATHER WARNING",icon:"\u26A0\uFE0F",title:i.warning,subtitle:t?"Aktuelle Warnlage aktiv \xB7 QR f\xFCr Details":"Active weather warning \xB7 Scan QR for details",accent_hex:"oklch(0.66 0.21 25)",qr_url:"https://www.wettergefahren.de/"});for(let o of e?.insights??[]){let l=o.qr_url??(o.category?.toUpperCase().includes("NEWS")?t?"https://news.google.com/?hl=de&gl=DE&ceid=DE:de":"https://news.google.com/":void 0);n.push(l?{...o,qr_url:l}:o)}let a=i.calendarEvents.filter(o=>!o.isAllDay),s=i.calendarEvents.filter(o=>o.isAllDay);return n.splice(Math.min(n.length,1),0,...a),n.push(...s),n}function Rt(i,e,t){let r=[];if(t.showSmarthome){if(i.energy){let o=i.energy.watts!==null&&i.energy.unit==="W"?`${i.energy.watts} W`:`${i.energy.value} ${i.energy.unit}`.trim();r.push(`\u26A1 ${o}`)}let s=t.isDe?i.lightsCount===1?"Licht":"Lichter":i.lightsCount===1?"Light":"Lights";r.push(`\u{1F4A1} ${i.lightsCount} ${s}`)}i.commute?.formatted&&r.push(`\u{1F686} ${i.commute.formatted}`),t.showMedia&&i.media&&r.push(`\u{1F3B5} ${i.media.title.slice(0,26)}`);let n=[],a=["\u26A1","\u{1F4A1}","\u{1F686}","\u{1F3B5}"];for(let s of e?.kpis??[])!a.some(o=>s.startsWith(o))&&!n.includes(s)&&n.push(s);return{pinned:r,secondary:n}}function Li(i,e=!1,t=!1){let r=i.state==="paused",n=r?e?"Pausiert":"Paused":e?"Wiedergabe":"Playing",a=i.durationSec>0||i.progressPct>0,s=ce("media",t&&!r);return b`
    <div class="media-hero ${r?"is-paused":"is-playing"}">
      ${i.picture?b`<img class="media-art" src=${i.picture} alt=${i.title} />`:g}
      <div class="media-meta">
        <div class="media-badges">
          <span class="media-src"><span class=${s}>🎬</span> ${i.source}</span>
          <span class="media-status ${r?"paused":"playing"}">
            <span class="status-dot"></span>${n}
          </span>
        </div>
        <div class="media-title">${i.title}</div>
        ${i.subtitle?b`<div class="media-sub">${i.subtitle}</div>`:g}
        ${a?b`
              <div class="media-progress">
                <div class="progress-wrap">
                  <div class="progress-fill" style=${`width:${i.progressPct}%`}></div>
                </div>
                ${i.durationSec>0?b`
                      <div class="progress-times">
                        <span>${je(i.positionSec)}</span>
                        <span>${je(i.durationSec)}</span>
                      </div>
                    `:g}
              </div>
            `:g}
      </div>
    </div>
  `}function Ri(i,e,t=!1){let r=i.energy?i.energy.watts!==null&&i.energy.unit==="W"?`${i.energy.watts} W`:`${i.energy.value} ${i.energy.unit}`.trim():"\u2014",n=e?i.lightsCount===1?"aktive Lampe":"aktive Lampen":i.lightsCount===1?"active light":"active lights";return b`
    <div class="energy-grid">
      <div class="card" style="border-color:rgba(52,211,153,.45)">
        <div class="cat" style="color:var(--ambient-ok)"><span class=${ce("energy",t)}>⚡</span> ${e?"ENERGIE LIVE":"ENERGY LIVE"}</div>
        <div class="power-big">${r}</div>
        <div class="csub">${i.lightsCount} ${n}</div>
      </div>
      <div class="card" style="border-color:rgba(251,191,36,.4)">
        <div class="cat" style="color:var(--ambient-warn)">
          <span class=${ce("light",t)}>💡</span> ${e?"AKTIVE LICHTER & GER\xC4TE":"ACTIVE LIGHTS & DEVICES"}
        </div>
        <div class="list-pills">
          ${i.activeLights.length?i.activeLights.slice(0,10).map(a=>b`<span class="chip">${a}</span>`):b`<span class="csub">
                ${e?"Alle Lichter sind ausgeschaltet.":"All lights are turned off."}
              </span>`}
        </div>
      </div>
    </div>
  `}function Oi(i){let{snap:e,showMedia:t,cards:r}=i,n=e.alerts?.[0],a=!!n||t&&!!e.media;return!a&&r.length===0?g:b`
    ${a?b`
          <div class="mid">
            ${n?b`<div class="pill alert ${n.severity==="critical"?"critical":""}">
                  ⚠️ ${n.title}${n.detail?` \u2014 ${n.detail}`:""}
                </div>`:g}
            ${t&&e.media?b`<div class="pill media">🎵 ${e.media.title}</div>`:g}
          </div>
        `:g}
    ${r.length>0?b`<div class="insights ${i.hasPinnedAlert&&r.length>1?"split":""}">
      ${r.map((s,o)=>{let l=kt(s.qr_url),c=s.triage_tier==="urgent"||s.triage_tier==="critical"||s.kind==="camera_alert",d=typeof s.live_card?.progress=="number"?Math.max(0,Math.min(100,s.live_card.progress)):null;return b`
          <div class="card ${c?"urgent":""}" style=${`border-color:${s.accent_hex||"rgba(255,255,255,0.16)"}`}>
            <div class="card-row">
              ${s.image_url?b`<img class="snap-thumb" src=${s.image_url} alt=${s.title} />`:g}
              <div class="card-body">
                <div class="cat" style=${`color:${s.accent_hex||"var(--ambient-accent)"}`}>
                  ${s.icon||"\u2728"} ${s.category}${s.live_card?.eta_text?` \xB7 ${s.live_card.eta_text}`:""}
                </div>
                <div class="ctitle">${s.title}</div>
                <div class="csub">${s.subtitle}</div>
                ${o===r.length-1&&(i.rotationCount??0)>1?b`<div class="rot-dots">${Array.from({length:Math.min(7,i.rotationCount)},(h,m)=>b`<span class="rot-dot ${m===(i.rotationIndex??0)%Math.min(7,i.rotationCount)?"active":""}"></span>`)}</div>`:g}
              </div>
              ${l?b`<div class="qr-box">
                    <img class="qr-img" src=${l} alt="QR" />
                    <span class="qr-lbl">${s.qr_caption||"Scan"}</span>
                  </div>`:g}
            </div>
            ${d!==null?b`<div class="live-track"><div class="live-fill" style=${`width:${d}%;background:${s.accent_hex||"var(--ambient-accent)"}`}></div></div>`:g}
          </div>
        `})}
    </div>`:g}
  `}function Ot(i){let{snap:e,isDe:t,offline:r,hhmm:n,sec:a,showSeconds:s,dateStr:o,showWeather:l,hourly:c,payload:d}=i,h=e.isAuto?"AUTO":t?"MANUELL":"MANUAL",m=i.spatialMode??"subtle",f=m!=="off"?`--spatial-intensity:${i.spatialIntensity??1}`:"";return b`
    <div class="stage" data-spatial=${m} style=${f}>
      <div
        class="bg ${i.showingA?"show":""} ${i.kb?"kb":""} ${i.useMediaBg?"dim-art":""}"
        style=${`background-image:url('${i.bgA}')`}
      ></div>
      <div
        class="bg ${i.showingA?"":"show"} ${i.kb?"kb":""} ${i.useMediaBg?"dim-art":""}"
        style=${`background-image:url('${i.bgB}')`}
      ></div>
      ${i.liveVideoUrl&&!i.useMediaBg?b`<video
            class="bg-video"
            src=${i.liveVideoUrl}
            poster=${i.livePosterUrl||i.bgA||""}
            autoplay
            muted
            loop
            playsinline
            preload="auto"
            @error=${()=>i.onVideoError?.()}
          ></video>`:g}
      <div class="vignette ${e.scenario==="night-clock"?"night":""}"></div>
      <div class="dim" style=${`opacity:${i.dimOpacity}`}></div>

      <div class="content" style=${`transform:translate(${i.shift.x}px, ${i.shift.y}px)`}>
        <div class="top">
          <div>
            <div class="badge-row">
              <span class="mode-badge">
                ${h} • ${St(e.scenario,t)}
              </span>
              ${r?b`<span class="offline-pill" role="status" aria-live="polite">
                    <span class="offline-dot"></span>${Nt(t)}
                  </span>`:g}
            </div>
            ${e.scenario!=="night-clock"?b`
                  <div class="clock-wrap">
                    <span class="clock">${n}</span>
                    ${s?b`<span class="sec">${a}</span>`:g}
                  </div>
                  <div class="date">${o}</div>
                `:g}
          </div>

          ${l&&e.weather?b`
                <div class="weather">
                  <div class="w-main">
                    <span class=${wt(e.weather.condition??e.weather.state,!!i.liveVideoUrl)}>${e.weather.icon}</span>
                    ${e.weather.temp!==void 0?`${e.weather.temp}\xB0C`:d?.weather_formatted||e.weather.label||"\u2014"}
                  </div>
                  <div class="w-sub">
                    ${[e.weather.label,e.weather.locationLabel,e.rain?`\u{1F4A7} ${e.rain.value}${e.rain.unit}`:""].filter(Boolean).join(" \xB7 ")}
                  </div>
                  <div class="chips">
                    ${c.map(p=>b`<span class="chip">${p.time} ${p.icon} ${p.temp}</span>`)}
                    ${e.hasWarning&&e.warning?b`<span class="chip warn"><span class=${ce("warn",!!i.liveVideoUrl)}>⚠️</span> ${e.warning}</span>`:g}
                  </div>
                </div>
              `:g}
        </div>

        ${e.scenario==="night-clock"?b`
              <div class="night-center">
                <div class="clock hero">${n}</div>
                <div class="date">${o}</div>
              </div>
            `:e.scenario==="media"&&e.media?Li(e.media,t,!!i.liveVideoUrl):e.scenario==="energy"?Ri(e,t,!!i.liveVideoUrl):Oi(i)}

        <div class="bottom">
          <div class="kpi-groups">
            <div class="kpis">${i.pinned.map(p=>b`<span class="kpi pinned">${p}</span>`)}</div>
            ${i.secSlice.length&&e.scenario!=="night-clock"?b`<div class="kpis">${i.secSlice.map(p=>b`<span class="kpi">${p}</span>`)}</div>`:g}
          </div>
          <div class="credit">${i.creditText}</div>
        </div>
      </div>
    </div>
  `}var Qe="faserf-spatial-depth-change";function Wi(i){let e=typeof i=="string"?i.trim().toLowerCase():"";return e==="off"||e==="none"||e==="false"||e==="0"?"off":e==="cinema"||e==="cinematic"||e==="high"||e==="strong"?"cinema":"subtle"}function Wt(i){let e=i.bridge?.mode??i.configuredMode,t=Wi(e);if(t==="off"||i.reducedMotion)return{mode:"off",intensity:0};let r=Math.max(0,Math.min(1,1-Math.max(0,Math.min(1,i.dimOpacity)))),n=typeof i.bridge?.dimFactor=="number"&&Number.isFinite(i.bridge.dimFactor)?Math.max(0,Math.min(1,i.bridge.dimFactor)):1,a=Math.min(r,n),s=i.scenario==="night-clock"||i.bridge?.nightFlat?.18:.25,o=Math.max(s,Math.min(1,a));return{mode:t,intensity:Number(o.toFixed(3))}}var Ut=H`
  .stage[data-spatial="subtle"] {
    --sp-amp: var(--spatial-intensity, 1);
    --sp-sway: calc(1.5deg * var(--sp-amp));
    --sp-cover: calc(2.5deg * var(--sp-amp));
    --sp-drift: calc(10px * var(--sp-amp));
    --sp-shadow-card: var(
      --faserf-shadow-spatial-card,
      0 2px 6px oklch(0 0 0 / 0.2),
      0 14px 34px oklch(0 0 0 / 0.34),
      inset 0 1px 0 oklch(1 0 0 / 0.16)
    );
    --sp-shadow-hero: var(
      --faserf-shadow-spatial-hero,
      0 4px 12px oklch(0 0 0 / 0.28),
      0 24px 60px oklch(0 0 0 / 0.46),
      inset 0 1px 0 oklch(1 0 0 / 0.2)
    );
    perspective: var(--faserf-spatial-perspective, 1200px);
  }
  .stage[data-spatial="cinema"] {
    --sp-amp: var(--spatial-intensity, 1);
    --sp-sway: calc(2.4deg * var(--sp-amp));
    --sp-cover: calc(4.5deg * var(--sp-amp));
    --sp-drift: calc(18px * var(--sp-amp));
    --sp-shadow-card: 0 3px 10px oklch(0 0 0 / 0.28), 0 20px 48px oklch(0 0 0 / 0.46), inset 0 1px 0 oklch(1 0 0 / 0.22);
    --sp-shadow-hero: 0 6px 18px oklch(0 0 0 / 0.36), 0 30px 72px oklch(0 0 0 / 0.56), inset 0 1px 0 oklch(1 0 0 / 0.26);
    perspective: var(--faserf-spatial-perspective, 1200px);
  }
  .stage[data-spatial="off"] {
    --sp-amp: 0;
    --sp-sway: 0deg;
    --sp-cover: 0deg;
    --sp-drift: 0px;
  }

  /* Layer 0: Subtle opposing backdrop drift paired harmoniously with Ken Burns */
  .stage[data-spatial="subtle"] .bg.kb,
  .stage[data-spatial="cinema"] .bg.kb {
    animation: sp-bg-kb-drift var(--faserf-spatial-drift-duration, 34s) ease-in-out infinite alternate;
  }
  @keyframes sp-bg-kb-drift {
    0% { transform: scale(1.03) translate3d(calc(var(--sp-drift) * -1), calc(var(--sp-drift) * -0.45), 0); }
    50% { transform: scale(1.06) translate3d(0, calc(var(--sp-drift) * 0.35), 0); }
    100% { transform: scale(1.08) translate3d(var(--sp-drift), calc(var(--sp-drift) * -0.25), 0); }
  }

  /* Layer 1: Atmospheric depth halo & floating typography dual shadows */
  .stage[data-spatial="subtle"] .vignette::after,
  .stage[data-spatial="cinema"] .vignette::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse 78% 58% at 50% 18%,
      oklch(0.75 0.08 235 / calc(0.11 * var(--sp-amp))),
      transparent 70%
    );
    pointer-events: none;
  }
  .stage[data-spatial="subtle"] .clock,
  .stage[data-spatial="cinema"] .clock {
    text-shadow: 0 3px 10px oklch(0 0 0 / 0.42), 0 14px 36px oklch(0 0 0 / 0.62);
  }
  .stage[data-spatial="subtle"] .w-main,
  .stage[data-spatial="cinema"] .w-main {
    text-shadow: 0 2px 8px oklch(0 0 0 / 0.42), 0 10px 26px oklch(0 0 0 / 0.56);
  }

  /* Layer 2: Crisp, flat floating glass cards & KPI pills (no 3D card wobble) */
  .stage[data-spatial="subtle"] .card,
  .stage[data-spatial="cinema"] .card {
    position: relative;
    overflow: hidden;
    box-shadow: var(--sp-shadow-card);
  }
  .stage[data-spatial="subtle"] .card::before,
  .stage[data-spatial="cinema"] .card::before,
  .stage[data-spatial="subtle"] .media-hero::before,
  .stage[data-spatial="cinema"] .media-hero::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(165deg, oklch(1 0 0 / 0.12) 0%, oklch(1 0 0 / 0.02) 26%, transparent 52%);
    pointer-events: none;
  }
  .stage[data-spatial="subtle"] .kpi,
  .stage[data-spatial="cinema"] .kpi,
  .stage[data-spatial="subtle"] .chip,
  .stage[data-spatial="cinema"] .chip,
  .stage[data-spatial="subtle"] .pill,
  .stage[data-spatial="cinema"] .pill {
    box-shadow: 0 2px 6px oklch(0 0 0 / 0.18), 0 8px 20px oklch(0 0 0 / 0.24), inset 0 1px 0 oklch(1 0 0 / 0.12);
  }

  /* Layer 3: Media-Hero stage (level, crisp, subtle depth shadow) */
  .stage[data-spatial="subtle"] .media-hero,
  .stage[data-spatial="cinema"] .media-hero {
    position: relative;
    box-shadow: var(--sp-shadow-hero);
  }
  .stage[data-spatial="subtle"] .media-art,
  .stage[data-spatial="cinema"] .media-art {
    box-shadow:
      0 8px 20px oklch(0 0 0 / 0.45),
      0 22px 48px oklch(0 0 0 / 0.62),
      0 12px 32px oklch(0.68 0.16 285 / calc(0.28 * var(--sp-amp)));
  }

  @media (prefers-reduced-motion: reduce) {
    .stage[data-spatial] .bg.kb,
    .stage[data-spatial] .card,
    .stage[data-spatial] .media-hero,
    .stage[data-spatial] .media-art {
      animation: none !important;
      transform: none !important;
    }
  }
`;var Bt=H`
  :host {
    display: block;
    color: var(--ambient-fg, oklch(0.985 0.005 250));
    font-family: var(--faserf-font-sans, system-ui, -apple-system, "Segoe UI", sans-serif);
    overflow: hidden;
    background: var(--ambient-bg, oklch(0.11 0.02 260));
    --ambient-bg: oklch(0.11 0.02 260);
    --ambient-fg: oklch(0.985 0.005 250);
    --ambient-fg-muted: oklch(0.86 0.015 255);
    --ambient-surface: oklch(0.17 0.025 260 / 0.46);
    --ambient-border: oklch(1 0 0 / 0.14);
    --ambient-accent: var(--faserf-info, oklch(0.75 0.14 235));
    --ambient-ok: var(--faserf-ok, oklch(0.76 0.15 160));
    --ambient-warn: var(--faserf-warn, oklch(0.82 0.15 80));
    --ambient-media: oklch(0.76 0.14 295);
    --ambient-pure-white: oklch(1 0 0);
    --ambient-pure-black: oklch(0 0 0);
  }
  :host([panel]),
  :host(.kiosk) {
    position: fixed;
    inset: 0;
    z-index: 9;
    width: 100vw;
    height: 100vh;
  }
  .stage {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 360px;
    overflow: hidden;
    background: var(--ambient-bg);
  }
  :host([panel]) .stage,
  :host(.kiosk) .stage {
    min-height: 100vh;
  }
  .bg {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0;
    transition: opacity 1.4s ease-in-out;
    will-change: transform, opacity;
  }
  .bg.show { opacity: 1; }
  .bg-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; transition: opacity 1.2s ease-in-out; }
  .bg.kb { animation: kb 34s linear infinite alternate; }
  .live-icon { display: inline-block; }
  .bg.dim-art {
    filter: blur(8px) brightness(0.58) saturate(1.15);
    transform: scale(1.06);
  }
  @keyframes kb {
    from { transform: scale(1); }
    to { transform: scale(1.06); }
  }
  .vignette {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(2, 6, 23, 0.44) 0%, rgba(2, 6, 23, 0.14) 42%, rgba(2, 6, 23, 0.66) 100%);
    pointer-events: none;
  }
  .vignette.night {
    background: radial-gradient(circle at 50% 45%, rgba(2, 6, 23, 0.55) 0%, rgba(2, 6, 23, 0.92) 85%);
  }
  .dim {
    position: absolute;
    inset: 0;
    background: var(--ambient-pure-black);
    pointer-events: none;
    transition: opacity 1s ease;
  }
  .content {
    position: relative;
    z-index: 2;
    height: 100%;
    box-sizing: border-box;
    padding: 2.6rem 3.4rem 1.8rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1rem;
    transition: transform 2s ease-in-out;
  }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 2rem;
  }
  .badge-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.55rem;
    margin-bottom: 0.55rem;
  }
  .mode-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    font-weight: 700;
    text-transform: uppercase;
    color: rgba(226, 232, 240, 0.85);
    background: rgba(15, 23, 42, 0.17);
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 999px;
    padding: 0.22rem 0.7rem;
    backdrop-filter: blur(10px);
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
  }
  .offline-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.22rem 0.75rem;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.74);
    border: 1px solid rgba(251, 191, 36, 0.45);
    color: var(--ambient-warn);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    backdrop-filter: blur(10px);
  }
  .offline-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: var(--ambient-warn);
    box-shadow: 0 0 8px rgba(251, 191, 36, 0.8);
    animation: pulse-dot 2s ease-in-out infinite;
  }
  @keyframes pulse-dot {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.35; }
  }
  .clock-wrap {
    display: flex;
    align-items: baseline;
    gap: 0.25rem;
    line-height: 0.94;
    font-variant-numeric: tabular-nums;
  }
  .clock {
    font-size: clamp(4.2rem, 8.2vw, 7.2rem);
    font-weight: 700;
    letter-spacing: -0.04em;
    text-shadow: 0 4px 22px rgba(0, 0, 0, 0.55);
  }
  .clock.hero {
    font-size: clamp(6rem, 13vw, 11rem);
    font-weight: 300;
    letter-spacing: -0.05em;
  }
  .sec {
    font-size: clamp(1.8rem, 3vw, 2.8rem);
    font-weight: 500;
    color: rgba(203, 213, 225, 0.85);
  }
  .date {
    font-size: clamp(1.15rem, 1.9vw, 1.65rem);
    color: rgba(226, 232, 240, 0.92);
    margin-top: 0.4rem;
    font-weight: 500;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  }
  .weather { text-align: right; max-width: 46%; }
  .w-main {
    font-size: clamp(2rem, 3.6vw, 3.1rem);
    font-weight: 700;
    text-shadow: 0 4px 18px rgba(0, 0, 0, 0.55);
  }
  .w-sub {
    font-size: clamp(0.96rem, 1.35vw, 1.2rem);
    color: rgba(226, 232, 240, 0.9);
    margin-top: 0.2rem;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.45rem;
    margin-top: 0.55rem;
  }
  .chip {
    background: rgba(24, 28, 36, 0.50);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    padding: 0.34rem 0.78rem;
    border-radius: 999px;
    font-size: 0.94rem;
    color: var(--ambient-fg);
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
  }
  .warn {
    background: rgba(185, 28, 28, 0.76);
    border-color: rgba(248, 113, 113, 0.78);
    color: var(--ambient-pure-white);
    font-weight: 700;
  }
  .mid {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    align-items: center;
    margin: auto 0 0.25rem;
  }
  .pill {
    background: rgba(11, 17, 32, 0.18);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(56, 189, 248, 0.26);
    border-radius: 14px;
    padding: 0.7rem 1.25rem;
    font-size: clamp(1rem, 1.45vw, 1.22rem);
    font-weight: 600;
    color: var(--ambient-fg);
    max-width: 48vw;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
  }
  .pill.media { border-color: rgba(167, 139, 250, 0.55); }
  .pill.energy { border-color: rgba(52, 211, 153, 0.5); }
  .pill.alert {
    border-color: rgba(251, 191, 36, 0.65);
    background: rgba(120, 53, 15, 0.52);
  }
  .pill.alert.critical {
    border-color: rgba(248, 113, 113, 0.78);
    background: rgba(127, 29, 29, 0.62);
  }
  .insights {
    display: grid;
    grid-template-columns: minmax(0, 760px);
    gap: 1rem;
    margin-top: auto;
    margin-bottom: 0.45rem;
  }
  .mid + .insights { margin-top: 0; }
  .insights.split { grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); }
  .card {
    position: relative;
    overflow: hidden;
    background: linear-gradient(155deg, rgba(24, 28, 36, 0.56), rgba(18, 21, 28, 0.44));
    backdrop-filter: blur(18px) saturate(1.12);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 24px;
    padding: 1.1rem 1.4rem;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }
  .card.urgent { background: linear-gradient(155deg, rgba(69, 10, 10, 0.42), rgba(28, 12, 18, 0.30)); border-color: rgba(248, 113, 113, 0.45); }
  .snap-thumb { width: 92px; height: 68px; border-radius: 10px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(255, 255, 255, 0.18); }
  .live-track { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(255, 255, 255, 0.1); }
  .live-fill { height: 100%; background: var(--ambient-accent); transition: width 0.6s ease; }
  .rot-dots { display: flex; gap: 5px; margin-top: 0.45rem; align-items: center; }
  .rot-dot { width: 5px; height: 4px; border-radius: 999px; background: rgba(255, 255, 255, 0.28); }
  .rot-dot.active { width: 14px; background: var(--ambient-accent); }
  .card-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .card-body { flex: 1; min-width: 0; }
  .qr-box {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
  }
  .qr-img {
    width: 68px;
    height: 68px;
    border-radius: 8px;
    background: var(--ambient-pure-white);
    padding: 2px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
    image-rendering: pixelated;
  }
  .qr-lbl {
    font-size: 0.62rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: rgba(226, 232, 240, 0.72);
    font-weight: 700;
  }
  .cat {
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    font-weight: 800;
    text-transform: uppercase;
    font-family: inherit;
  }
  .ctitle {
    font-size: clamp(1.12rem, 1.65vw, 1.5rem);
    font-weight: 700;
    margin: 0.35rem 0 0.3rem;
    color: var(--ambient-pure-white);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .csub {
    font-size: clamp(0.9rem, 1.15vw, 1.06rem);
    color: rgba(226, 232, 240, 0.88);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .media-hero {
    display: flex;
    align-items: center;
    gap: 2.4rem;
    margin: auto 0;
    background: rgba(11, 17, 32, 0.34);
    backdrop-filter: blur(18px);
    border: 1.2px solid rgba(167, 139, 250, 0.48);
    border-radius: 26px;
    padding: 2rem 2.4rem;
    max-width: 82vw;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
  }
  .media-hero.is-paused {
    border-color: rgba(251, 191, 36, 0.45);
  }
  .media-art {
    width: clamp(150px, 16vw, 230px);
    height: clamp(150px, 21vw, 290px);
    border-radius: 18px;
    object-fit: cover;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.62);
    flex-shrink: 0;
  }
  .media-meta { flex: 1; min-width: 0; }
  .media-badges {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-bottom: 0.6rem;
  }
  .media-src {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: var(--ambient-media);
    background: rgba(167, 139, 250, 0.16);
    border: 1px solid rgba(167, 139, 250, 0.35);
    border-radius: 999px;
    padding: 0.24rem 0.78rem;
    font-weight: 700;
  }
  .media-status {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-weight: 700;
    border-radius: 999px;
    padding: 0.24rem 0.78rem;
    border: 1px solid rgba(255, 255, 255, 0.16);
  }
  .media-status.playing {
    color: var(--ambient-ok);
    background: rgba(52, 211, 153, 0.16);
    border-color: rgba(52, 211, 153, 0.4);
  }
  .media-status.paused {
    color: var(--ambient-warn);
    background: rgba(251, 191, 36, 0.16);
    border-color: rgba(251, 191, 36, 0.42);
  }
  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: currentColor;
  }
  .media-title {
    font-size: clamp(1.7rem, 3vw, 2.7rem);
    font-weight: 800;
    color: var(--ambient-pure-white);
    line-height: 1.12;
  }
  .media-sub {
    font-size: clamp(1.05rem, 1.5vw, 1.38rem);
    color: var(--ambient-fg-muted);
    margin-top: 0.45rem;
  }
  .media-progress { margin-top: 1.2rem; }
  .progress-wrap {
    height: 7px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--ambient-accent), var(--ambient-media));
    border-radius: 999px;
    transition: width 1s linear;
  }
  .progress-times {
    display: flex;
    justify-content: space-between;
    margin-top: 0.42rem;
    font-size: 0.85rem;
    font-variant-numeric: tabular-nums;
    color: var(--ambient-fg-muted);
    font-weight: 600;
  }
  .night-center { margin: auto; text-align: center; }
  .energy-grid {
    display: grid;
    grid-template-columns: 1.1fr 1.6fr;
    gap: 1.4rem;
    margin: auto 0;
  }
  .power-big {
    font-size: clamp(3rem, 5.8vw, 5rem);
    font-weight: 800;
    color: var(--ambient-ok);
    line-height: 1;
    margin: 0.5rem 0;
  }
  .list-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.7rem;
  }
  .bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .kpi-groups {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    flex-wrap: wrap;
  }
  .kpis {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    align-items: center;
  }
  .kpi {
    background: rgba(11, 17, 32, 0.16);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 11px;
    padding: 0.4rem 0.85rem;
    font-size: 0.98rem;
    font-weight: 600;
    color: var(--ambient-fg);
    white-space: nowrap;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
  }
  .kpi.pinned {
    border-color: rgba(56, 189, 248, 0.26);
    background: rgba(11, 17, 32, 0.20);
  }
  .credit {
    font-size: 0.8rem;
    color: rgba(226, 232, 240, 0.72);
    white-space: nowrap;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.6);
  }
  @media (max-width: 900px) {
    .content { padding: 1.4rem; }
    .insights, .insights.wide, .energy-grid { grid-template-columns: 1fr; }
    .weather { max-width: 100%; text-align: left; }
    .chips { justify-content: flex-start; }
    .top, .media-hero { flex-direction: column; max-width: 100%; }
  }
`;var Ht="smarthome_tv_ambient_v1",Bi="faserf-ambient-ready",_=class extends P{constructor(){super(...arguments);this.panel=!1;this._cfg={};this._settings={};this._now=new Date;this._offline=!1;this._bgIdx=0;this._showingA=!0;this._urlA=R[0].url;this._urlB="";this._deckIdx=0;this._shift={x:0,y:0};this._integrationMediaEntities=[];this._snapshotWallpapers=[];this._manualPauseUntilMs=0;this._timers=[];this._loadedOnce=!1;this._legacyPayloadUnsupported=!1;this._loadedWallpapers=new Set;this._failedVideoUrls=new Set;this._sessionStartedMs=Date.now();this._wallpaperReady=!1;this._readyDispatched=!1;this._onOfflineChange=t=>{this._offline=t.detail?.offline??ke(this.hass,window)};this._onSpatialChange=t=>{this._spatialBridge=t.detail??window.__faserfSpatialDepth};this._onStepEvent=t=>{this._stepSpotlight(t.detail?.dir??1)};this._onKeyDown=t=>{if(t.key==="ArrowRight")t.preventDefault(),this._stepSpotlight(1);else if(t.key==="ArrowLeft")t.preventDefault(),this._stepSpotlight(-1);else if(t.key==="Enter"){let n=this._serverSnapshot?.spotlight_stage?.primary_card;n?.id&&(n.kind==="notification"||n.kind==="camera_alert")&&(t.preventDefault(),this.hass?.callWS({type:"smarthome_launcher/ambient_action",action:"dismiss",id:n.id}))}};this._onCycle=t=>{let r=t.detail?.dir??1,n=this._manualScenario&&G.includes(this._manualScenario)?G.indexOf(this._manualScenario):-1;this._manualScenario=G[(n+r+G.length)%G.length]}}_stepSpotlight(t){this._deckIdx=Math.max(0,this._deckIdx+t),this._manualPauseUntilMs=Date.now()+2e4}setConfig(t){this._cfg={...t??{}},this._bgIdx=0;let r=this._pool();r[0]?.url&&(this._urlA=r[0].url,this._showingA=!0,this._ensureWallpaperLoaded(this._urlA)),this._resetDynamicTimers()}getCardSize(){return this._isKiosk()?10:6}connectedCallback(){super.connectedCallback(),this._offline=ke(this.hass,window),this._hydrateCache(),this._syncKioskClass(),this._shouldHideChrome()&&(this._releaseChrome=Fe(document)),window.addEventListener(Ge,this._onOfflineChange),window.addEventListener(Qe,this._onSpatialChange),window.__faserfSpatialDepth&&(this._spatialBridge=window.__faserfSpatialDepth),window.addEventListener("smarthome-tv-cycle-scenario",this._onCycle),window.addEventListener("hermes-tv-cycle-scenario",this._onCycle),window.addEventListener("faserf-ambient-step",this._onStepEvent),window.addEventListener("keydown",this._onKeyDown),this._timers.push(window.setInterval(()=>{this._now=new Date},1e3),window.setInterval(()=>{Date.now()<this._manualPauseUntilMs||(this._deckIdx+=1)},18e3),window.setInterval(()=>{(this._payload?.settings?.oled_shift??!0)&&(this._shift={x:Math.round((Math.random()-.5)*10),y:Math.round((Math.random()-.5)*6)})},6e4)),this._resetDynamicTimers(),this._ensureWallpaperLoaded(this._urlA),this.hass&&!this._loadedOnce&&this._fetchPayload()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(Ge,this._onOfflineChange),window.removeEventListener(Qe,this._onSpatialChange),window.removeEventListener("smarthome-tv-cycle-scenario",this._onCycle),window.removeEventListener("hermes-tv-cycle-scenario",this._onCycle),window.removeEventListener("faserf-ambient-step",this._onStepEvent),window.removeEventListener("keydown",this._onKeyDown),this._timers.forEach(t=>window.clearInterval(t)),this._timers=[],this._clearDynamicTimers(),this._releaseChrome?.(),this._releaseChrome=void 0}updated(t){super.updated(t),this._syncKioskClass(),t.has("hass")&&this.hass&&!this._loadedOnce&&!this._isOffline()&&this._fetchPayload(),t.has("panel")&&(this._shouldHideChrome()&&!this._releaseChrome?this._releaseChrome=Fe(document):!this._shouldHideChrome()&&this._releaseChrome&&(this._releaseChrome(),this._releaseChrome=void 0));let r=this._showingA?this._urlA:this._urlB;r&&this._ensureWallpaperLoaded(r),this._maybeMarkReady()}willUpdate(t){super.willUpdate(t);let r=!this._isOffline()&&this.hass?this.hass:void 0;(r||!this._lastSnapshot)&&(this._lastSnapshot=Xe(this._cfg,r,this._now,this._manualScenario,this._integrationMediaEntities),r&&this._persistCache())}_isKiosk(){let t=typeof window<"u"?window.location?.search??"":"";return this.panel||It(t)||bt(this)}_shouldHideChrome(){let t=typeof window<"u"?window.location?.search??"":"";return!j(t)&&this._isKiosk()}_syncKioskClass(){let t=this._isKiosk()&&!j(window.location?.search??"");this.classList.toggle("kiosk",t)}_isOffline(){return this._offline||ke(this.hass,window)}_dimOpacity(){if(this._cfg.dim_level!==void 0){let t=Number(this._cfg.dim_level);if(!Number.isNaN(t))return Math.min(.95,Math.max(0,t>1?t/100:t))}return this._settings.dim_level!==void 0?Math.min(.95,Math.max(0,Number(this._settings.dim_level)||0)):this._payload?.settings?.dim_percent!==void 0?Math.min(.65,Math.max(.08,this._payload.settings.dim_percent/100))*.42:.14}_pool(){let t=Dt(this._cfg.wallpapers,this._settings.custom_url,this._snapshotWallpapers,this._payload?.wallpapers);return this._isLiveTimedOut()||this._settings.wallpaper_type!=="live"?yt(t):t}_isLiveTimedOut(){let t=Number(this._settings.live_wallpaper_timeout_minutes??15);return t>0&&Date.now()-this._sessionStartedMs>=t*6e4}_clearDynamicTimers(){this._refreshTimer!==void 0&&window.clearInterval(this._refreshTimer),this._wallpaperTimer!==void 0&&window.clearInterval(this._wallpaperTimer),this._refreshTimer=this._wallpaperTimer=void 0,this._activeRefreshSec=this._activeWpSec=void 0}_resetDynamicTimers(){if(!this.isConnected)return this._clearDynamicTimers();let t=Math.max(10,Number(this._cfg.refresh_sec??45)||45);(this._refreshTimer===void 0||t!==this._activeRefreshSec)&&(this._refreshTimer!==void 0&&window.clearInterval(this._refreshTimer),this._activeRefreshSec=t,this._refreshTimer=window.setInterval(()=>!this._isOffline()&&void this._fetchPayload(),t*1e3));let r=Math.max(10,Number(this._cfg.wallpaper_interval_sec??this._settings.interval_seconds??this._payload?.settings?.interval_seconds??60)||60);(this._wallpaperTimer===void 0||r!==this._activeWpSec)&&(this._wallpaperTimer!==void 0&&window.clearInterval(this._wallpaperTimer),this._activeWpSec=r,this._wallpaperTimer=window.setInterval(()=>this._rotateWallpaper(),r*1e3))}_preload(t){if(!t||typeof Image>"u")return;let r=new Image;r.onload=()=>{this._loadedWallpapers.add(t)},r.src=t}_ensureWallpaperLoaded(t){if(!t)return;if(this._loadedWallpapers.has(t)||typeof Image>"u"){this._wallpaperReady=!0,this._maybeMarkReady();return}let r=new Image,n=()=>{this._loadedWallpapers.add(t),this._wallpaperReady=!0,this._maybeMarkReady()};r.onload=n,r.onerror=n,r.src=t,r.complete&&n()}_maybeMarkReady(){this._readyDispatched||!this._wallpaperReady||!this._lastSnapshot||(this._readyDispatched=!0,typeof window<"u"&&(window.__faserfAmbientReady=!0,window.dispatchEvent(new CustomEvent(Bi,{detail:{scenario:this._lastSnapshot.scenario,hasMedia:!!this._lastSnapshot.media}}))))}_rotateWallpaper(){let t=this._pool();if(t.length<=1)return;this._bgIdx=(this._bgIdx+1)%t.length;let r=t[this._bgIdx].url;this._preload(t[(this._bgIdx+1)%t.length].url),this._showingA?this._urlB=r:this._urlA=r,this._showingA=!this._showingA}_hydrateCache(){try{let t=window.localStorage.getItem(Ht);if(!t)return;let r=JSON.parse(t);r.settings&&(this._settings=r.settings),r.payload?.ok&&(this._payload=r.payload,r.payload.wallpapers?.[0]?.url&&(this._urlA=r.payload.wallpapers[0].url),r.payload.wallpapers?.[1]?.url&&this._preload(r.payload.wallpapers[1].url)),r.snapshot&&!this._lastSnapshot&&(this._lastSnapshot=r.snapshot),r.snapshotWallpapers?.length&&(this._snapshotWallpapers=r.snapshotWallpapers),Array.isArray(r.mediaEntities)&&(this._integrationMediaEntities=r.mediaEntities)}catch{}}_persistCache(){try{window.localStorage.setItem(Ht,JSON.stringify({payload:this._payload,settings:this._settings,snapshot:this._lastSnapshot,snapshotWallpapers:this._snapshotWallpapers,mediaEntities:this._integrationMediaEntities}))}catch{}}async _fetchPayload(){if(!this.hass||this._isOffline())return;this._loadedOnce=!0;let t=!1;try{let r=await this.hass.callWS({type:"smarthome_launcher/ambient_snapshot"});r?.ok&&(t=!0,this._serverSnapshot=r,r.settings&&(this._settings=r.settings,this._integrationMediaEntities=[...r.settings.primary_media_player?[r.settings.primary_media_player]:[],...r.settings.linked_media_players??[]],this._resetDynamicTimers()),r.wallpapers?.length&&(this._snapshotWallpapers=r.wallpapers,(!this._urlA||this._urlA===R[0].url)&&(this._urlA=r.wallpapers[0].url,this._ensureWallpaperLoaded(this._urlA))))}catch{}if(!t)try{let r=await this.hass.callWS({type:"smarthome_launcher/ambient_config"});r?.settings&&(this._settings=r.settings,this._resetDynamicTimers())}catch{}if(!this._legacyPayloadUnsupported)try{let r=await this.hass.callWS({type:"hermes_agent/tv_screensaver"});if(r?.ok){this._payload=r;let n=r.wallpapers?.[0]?.url;n&&(!this._urlA||this._urlA===R[0].url)&&(this._urlA=n),r.wallpapers?.[1]?.url&&this._preload(r.wallpapers[1].url)}}catch(r){r?.code==="unknown_command"&&(this._legacyPayloadUnsupported=!0)}this._persistCache()}render(){let t=this._cfg.force_locale||this._settings.force_locale,r=t==="de"||t==="en"?t:this._cfg.locale||this.hass?.language||(typeof navigator<"u"?navigator.language:"")||"en",n=Ye(r),a=(this._cfg.time_format??this._settings.time_format)==="12h",s=this._lastSnapshot??Xe(this._cfg,this.hass,this._now,this._manualScenario,this._integrationMediaEntities),o=this._cfg.show_seconds??this._settings.show_seconds??this._payload?.settings?.show_seconds??!1,l=this._settings.show_weather??this._payload?.settings?.show_weather??!0,c=this._settings.show_energy??this._payload?.settings?.show_smarthome??!0,d=this._settings.show_media??this._payload?.settings?.show_media??!0,h=this._cfg.wallpaper_motion??this._settings.wallpaper_motion??!0,m=this._pool(),f=m[this._bgIdx%m.length],p=(Date.now()-this._sessionStartedMs)/6e4,u=typeof document<"u"&&document.hidden,w=_t(f,this._settings.wallpaper_type==="live",this._isLiveTimedOut(),this._failedVideoUrls,u),y=typeof window<"u"&&!!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,k=h&&!w&&!y&&s.scenario!=="night-clock",T=s.media?.backdrop||s.media?.picture,M=s.scenario==="media"&&!!T,E=this._serverSnapshot?.spotlight_stage,S=(E?.items?.length?E.items:Lt(s,this._payload,n,this._cfg.commute_label)).filter(C=>{let B=(C.category??"").toUpperCase();return!B.includes("COMMUTE")&&!B.includes("PENDEL")&&!B.includes("TRANSIT")}),W=!!E?.has_pinned_alert,A=W?E?.primary_card??S[0]:void 0,$=A?S.filter(C=>C.id!==A.id&&C.title!==A.title):S,D=$.length>0?this._deckIdx%$.length:0,J=A?$.length>0?[A,$[D]]:[A]:$.length>0?[$[D]]:[],{pinned:he,secondary:ue}=Rt(s,this._payload,{showSmarthome:c,showMedia:d,isDe:n}),Z=E?.status_pills?.length?E.status_pills:[...he,...ue].slice(0,3),ee=vt(this._dimOpacity(),p,s.scenario==="night-clock",!!this._spatialBridge),U=Wt({configuredMode:this._cfg.spatial_depth_mode??this._settings.spatial_depth_mode??this._payload?.settings?.spatial_depth_mode,bridge:this._spatialBridge,scenario:s.scenario,dimOpacity:ee,reducedMotion:y});return Ot({snap:s,isDe:n,offline:this._isOffline(),hhmm:this._now.toLocaleTimeString(r,a?{hour:"2-digit",minute:"2-digit",hour12:!0}:{hour:"2-digit",minute:"2-digit",hour12:!1,hourCycle:"h23"}),sec:`:${String(this._now.getSeconds()).padStart(2,"0")}`,showSeconds:o,dateStr:this._now.toLocaleDateString(r,{weekday:"long",day:"numeric",month:"long"}),showWeather:l,showMedia:d,bgA:M?T:Ae(f)?f.poster_url||R[0].url:this._urlA,bgB:M?T:this._urlB,showingA:this._showingA,liveVideoUrl:w?f?.url:void 0,livePosterUrl:w?f?.poster_url||R[0].url:void 0,onVideoError:()=>{f?.url&&(this._failedVideoUrls.add(f.url),this._rotateWallpaper())},kb:k,useMediaBg:M,dimOpacity:ee,shift:this._shift,payload:this._payload,cards:J,hasPinnedAlert:W,rotationCount:$.length,rotationIndex:D,pinned:Z.slice(0,3),secSlice:[],creditText:[f?.reason,f?.title,f?.source].filter(Boolean).join(" \u2022 "),hourly:(this._payload?.hourly_forecast??[]).slice(0,s.scenario==="morning"?5:4),spatialMode:U.mode,spatialIntensity:U.intensity})}};_.styles=[Bt,Ut],v([K({attribute:!1})],_.prototype,"hass",2),v([K({type:Boolean,reflect:!0})],_.prototype,"panel",2),v([x()],_.prototype,"_cfg",2),v([x()],_.prototype,"_settings",2),v([x()],_.prototype,"_payload",2),v([x()],_.prototype,"_now",2),v([x()],_.prototype,"_offline",2),v([x()],_.prototype,"_bgIdx",2),v([x()],_.prototype,"_showingA",2),v([x()],_.prototype,"_urlA",2),v([x()],_.prototype,"_urlB",2),v([x()],_.prototype,"_deckIdx",2),v([x()],_.prototype,"_shift",2),v([x()],_.prototype,"_manualScenario",2),v([x()],_.prototype,"_integrationMediaEntities",2),v([x()],_.prototype,"_snapshotWallpapers",2),v([x()],_.prototype,"_serverSnapshot",2),v([x()],_.prototype,"_spatialBridge",2),v([x()],_.prototype,"_manualPauseUntilMs",2),_=v([ye("smarthome-launcher-ambient-card")],_);var Ee=class extends _{};typeof customElements<"u"&&!customElements.get("hermes-tv-ambient-card")&&customElements.define("hermes-tv-ambient-card",Ee);var O=class extends P{constructor(){super(...arguments);this._cfg={remote_entity:""}}setConfig(t){if(!t.remote_entity)throw new Error("remote_entity is required");this._cfg={...t}}async _send(t){!this.hass||!this._cfg.remote_entity||await this.hass.callService("remote","send_command",{entity_id:this._cfg.remote_entity,command:t})}async _launch(t){if(this.hass){if(this._cfg.media_player_entity){await this.hass.callService("media_player","select_source",{entity_id:this._cfg.media_player_entity,source:t});return}await this.hass.callService("remote","turn_on",{entity_id:this._cfg.remote_entity,activity:t})}}render(){return b`
      <div class="card">
        ${this._cfg.title?b`<div class="title">${this._cfg.title}</div>`:""}
        <div class="row">
          <button @click=${()=>this._send("POWER")}>Power</button>
          <button @click=${()=>this._send("HOME")}>Home</button>
          <button @click=${()=>this._send("BACK")}>Back</button>
        </div>
        <div class="dpad">
          <div></div>
          <button @click=${()=>this._send("DPAD_UP")}>▲</button>
          <div></div>
          <button @click=${()=>this._send("DPAD_LEFT")}>◀</button>
          <button class="ok" @click=${()=>this._send("DPAD_CENTER")}>OK</button>
          <button @click=${()=>this._send("DPAD_RIGHT")}>▶</button>
          <div></div>
          <button @click=${()=>this._send("DPAD_DOWN")}>▼</button>
          <div></div>
        </div>
        <div class="row">
          <button @click=${()=>this._send("VOLUME_DOWN")}>Vol -</button>
          <button @click=${()=>this._send("MUTE")}>Mute</button>
          <button @click=${()=>this._send("VOLUME_UP")}>Vol +</button>
        </div>
        <div class="row">
          <button @click=${()=>this._send("MEDIA_PREVIOUS")}>Prev</button>
          <button @click=${()=>this._send("MEDIA_PLAY_PAUSE")}>Play/Pause</button>
          <button @click=${()=>this._send("MEDIA_NEXT")}>Next</button>
        </div>
        ${this._cfg.apps?.length?b`<div class="row">
              ${this._cfg.apps.map(t=>b`<button @click=${()=>this._launch(t.package)}>${t.label}</button>`)}
            </div>`:""}
      </div>
    `}};O.styles=H`
    :host {
      display: block;
    }
    .card {
      background: var(--ha-card-background, var(--faserf-surface));
      color: var(--faserf-text);
      border: 1px solid var(--faserf-border);
      border-radius: var(--faserf-radius-lg, 16px);
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .title {
      font-weight: 600;
      font-size: 1rem;
    }
    .dpad {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      max-width: 240px;
      margin: 0 auto;
    }
    .row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
    }
    button {
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.06);
      color: inherit;
      padding: 10px 14px;
      cursor: pointer;
      font-weight: 500;
    }
    button:hover {
      background: rgba(255, 255, 255, 0.14);
    }
    .ok {
      background: var(--faserf-accent, var(--primary-color));
      color: var(--faserf-on-accent);
      border-color: transparent;
      font-weight: 700;
    }
  `,v([K({attribute:!1})],O.prototype,"hass",2),v([x()],O.prototype,"_cfg",2),O=v([ye("smarthome-launcher-remote-card")],O);window.customCards=window.customCards||[];window.customCards.push({type:"smarthome-launcher-ambient-card",name:"Smart Home Launcher Ambient Card",description:"Generic 10-foot ambient kiosk card with configurable entities and scenarios."},{type:"smarthome-launcher-remote-card",name:"Smart Home Launcher Remote Card",description:"Responsive D-Pad, media, volume, and app launcher remote card."});export{Ee as HermesTvAmbientCard,_ as SmartHomeLauncherAmbientCard,O as SmartHomeLauncherRemoteCard};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
