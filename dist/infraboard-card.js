/*
MIT License

Copyright (c) 2026 Dominik Richstein

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

BSD 3-Clause License

Copyright (c) 2017 Google LLC. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,e$3=t$2.ShadowRoot&&(void 0===t$2.ShadyCSS||t$2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$3&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$2=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$6=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$3)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$2.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$3?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$2(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$5,defineProperty:e$2,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$1,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$2=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$5(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$2(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$1(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$2?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,i$4=t=>t,s$1=t$1.trustedTypes,e$1=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m$1=/>/g,p$1=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),w=x(2),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e$1?e$1.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m$1:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p$1):void 0!==u[3]&&(c=p$1):c===p$1?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p$1:'"'===u[3]?$:g):c===$||c===g?c=p$1:c===_||c===m$1?c=v:(c=p$1,n=void 0);const x=c===p$1&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$4(t).nextSibling;i$4(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$1.litHtmlPolyfillSupport;B?.(S,k),(t$1.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;let i$3 = class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}};i$3._$litElement$=true,i$3["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i$3});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i$3});(s.litElementVersions??=[]).push("4.2.2");

function trackerId(entity) {
    return entity.replace(/^device_tracker\./, '');
}
function metricLabel(entity) {
    const labels = { cpu_usage: 'CPU', memory_usage: 'RAM', battery_charge: 'Battery',
        temperature: 'Temperature', free_space: 'Free', clients: 'Clients', uptime: 'Uptime' };
    const key = Object.keys(labels).find(k => entity.toLowerCase().includes(k));
    return key ? labels[key] : undefined;
}
function flag(value, path, fallback = false) {
    if (value === undefined)
        return fallback;
    if (typeof value !== 'boolean')
        fail(path, 'expected a boolean');
    return value;
}
function fail(path, message) { throw new Error(`InfraBoard: ${path}: ${message}`); }
function object(value, path) {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        fail(path, 'expected a mapping');
    return value;
}
function list(value, path) {
    if (!Array.isArray(value))
        fail(path, 'expected a list');
    return value;
}
function text(value, path) {
    if (typeof value !== 'string' || !value.trim())
        fail(path, 'expected non-empty text');
    return value;
}
function optional(value, path) { return value === undefined ? undefined : text(value, path); }
function displayName(node, path) {
    const name = node.name;
    if (name == null || (typeof name === 'string' && !name.trim()))
        return text(node.id, `${path}.id`);
    return text(name, `${path}.name`);
}
function unique(ids, path) {
    const seen = new Set();
    for (const id of ids) {
        if (seen.has(id))
            fail(path, `duplicate ID "${id}"`);
        seen.add(id);
    }
    return seen;
}
function bindings() {
    const entities = new Set();
    function tracker(input) {
        const entity = optional(input, 'tracker');
        if (entity) {
            if (!/^device_tracker\.[a-z0-9_]+$/.test(entity))
                fail('tracker', 'expected a device_tracker entity ID');
            entities.add(entity);
        }
        return entity;
    }
    function source(value, path) {
        const obj = typeof value === 'string' ? { entity: value } : object(value, path);
        const entity = text(obj.entity, `${path}.entity`);
        entities.add(entity);
        return { entity, attribute: optional(obj.attribute, `${path}.attribute`) };
    }
    function mapping(value, path) {
        if (value === undefined)
            return;
        const m = typeof value === 'string' ? { entity: value } : object(value, path);
        const states = (key) => m[key] === undefined ? [] : list(m[key], `${path}.${key}`).map(s => text(s, `${path}.${key}`));
        const online = states('online'), offline = states('offline');
        if (online.some(s => offline.includes(s)))
            fail(path, 'online and offline values overlap');
        return { ...source(m, path), online, offline, automatic: m.online === undefined && m.offline === undefined,
            invert: flag(m.invert, `${path}.invert`) };
    }
    return { entities, source, mapping, tracker };
}

const deviceWidths = {
    lan_width: { min: 180, max: 500, initial: 300 },
    wlan_width: { min: 140, max: 400, initial: 200 }
};
function normalizeMac(input) {
    if (typeof input !== 'string')
        return;
    const mac = input.trim().toLowerCase();
    if (/^(?:[0-9a-f]{12}|(?:[0-9a-f]{2}:){5}[0-9a-f]{2}|(?:[0-9a-f]{2}-){5}[0-9a-f]{2})$/.test(mac)) {
        return mac.match(/[0-9a-f]{2}/g)?.join(':');
    }
}
function parseConfig(input) {
    const config = object(input, 'config');
    const views = list(config.views, 'views');
    if (views.length !== 1)
        fail('views', 'expected exactly one building view per card');
    const v = object(views[0], 'views[0]');
    if (v.layout !== 'building')
        fail('layout', 'expected building');
    const { entities, source, mapping, tracker: bindTracker } = bindings();
    function entries(key) {
        return list(v[key] ?? [], key).map((item, i) => object(item, `${key}[${i}]`));
    }
    function device(d) {
        const tracker = bindTracker(d.tracker);
        const id = text(d.id ?? (tracker && trackerId(tracker)), 'device.id');
        const ap = d.type === 'access-point';
        const mac = (input) => normalizeMac(input) ?? fail('device.mac', 'expected a 48-bit MAC address');
        return {
            mac: ap && d.mac !== undefined ? mac(d.mac) : undefined,
            macs: ap && d.macs !== undefined ? list(d.macs, 'device.macs').map(mac) : undefined,
            mac_entity: ap && d.mac_entity !== undefined ? source(d.mac_entity, 'device.mac_entity') :
                ap && tracker && !d.mac ? { entity: tracker, attribute: 'mac' } : undefined,
            id, tracker, autoName: !!tracker && !d.name, name: displayName({ ...d, id }, 'device'), type: text(d.type ?? (tracker && 'client'), 'device.type'),
            floor: optional(d.floor, 'floor'), parent: optional(d.parent, 'parent'), icon: optional(d.icon, 'icon'),
            ip: optional(d.ip, 'ip'), domain: optional(d.domain, 'domain'),
            ip_entity: d.ip_entity === undefined ? undefined : source(d.ip_entity, 'ip_entity'),
            status: mapping(d.status ?? tracker, 'status'),
            metrics: d.metrics === undefined ? undefined : list(d.metrics, 'metrics').map((item, index) => {
                const path = `metrics[${index}]`;
                if (typeof item === 'string')
                    return { ...source(item, path), label: metricLabel(item) };
                const metric = object(item, path);
                return { ...source(metric, path), label: optional(metric.label, `${path}.label`), unit: optional(metric.unit, `${path}.unit`) };
            })
        };
    }
    const floors = list(v.floors, 'floors').map((item) => {
        if (typeof item === 'string')
            return { id: text(item, 'floor'), label: item };
        const floor = object(item, 'floor'), id = text(floor.id, 'floor.id');
        function size(key) {
            const value = floor[key];
            if (value === undefined)
                return;
            if (typeof value !== 'number' || !Number.isFinite(value) || value < 0)
                fail(`floor.${key}`, 'expected a nonnegative number');
            return value;
        }
        return { id, label: optional(floor.label, 'floor.label') ?? id,
            min_height: size('min_height'), lan_gap: size('lan_gap'), wlan_gap: size('wlan_gap') };
    });
    if (!floors.length)
        fail('floors', 'expected at least one floor');
    const floorIds = unique(floors.map(f => f.id), 'floors');
    const groups = entries('groups').map(g => ({
        id: text(g.id, 'group.id'), name: displayName(g, 'group'), floor: optional(g.floor, 'group.floor'),
        parent: optional(g.parent, 'group.parent')
    }));
    const rawDevices = entries('devices');
    const devices = rawDevices.map(device);
    const originals = new Map(devices.map((d, i) => [d.id, rawDevices[i]]));
    const nodes = [...groups, ...devices];
    unique(nodes.map(n => n.id), 'groups/devices');
    const byId = new Map(nodes.map(n => [n.id, n]));
    for (const g of groups) {
        if (g.parent && !groups.some(parent => parent.id === g.parent))
            fail(g.id, 'a group parent must be a group');
    }
    for (const node of nodes) {
        let current = node;
        const seen = new Set([node.id]);
        while (current.parent) {
            const parent = byId.get(current.parent) ?? fail(node.id, `unknown parent "${current.parent}"`);
            if (seen.has(parent.id))
                fail(node.id, 'containment cycle');
            seen.add(parent.id);
            current = parent;
        }
        if (!current.floor || !floorIds.has(current.floor))
            fail(node.id, 'unknown or missing floor');
        if (node.floor && node.floor !== current.floor)
            fail(node.id, 'floor conflicts with parent');
        node.floor = current.floor;
    }
    const deviceIds = new Set(devices.map(d => d.id));
    const connections = entries('connections').map((c) => {
        const from = text(c.source, 'connection.source'), to = text(c.target, 'connection.target');
        if (from === to || !deviceIds.has(from) || !deviceIds.has(to))
            fail('connection', `invalid endpoints ${from} → ${to}`);
        if (c.type !== 'lan' && c.type !== 'wlan')
            fail('connection.type', 'expected lan or wlan');
        function port(value) {
            return typeof value === 'number' && Number.isInteger(value) ? String(value) : optional(value, 'connection.port');
        }
        if (c.poe !== undefined && typeof c.poe !== 'boolean')
            fail('connection.poe', 'expected a boolean');
        if (c.poe && c.type !== 'lan')
            fail('connection.poe', 'requires a LAN connection');
        return { source: from, target: to, type: c.type, poe: c.poe, source_port: port(c.source_port), target_port: port(c.target_port) };
    });
    const clients = entries('clients').map(c => {
        const tracker = optional(c.tracker, 'client.tracker');
        const id = text(c.id ?? (tracker && trackerId(tracker)), 'client.id');
        if (groups.some(g => g.id === id))
            fail(id, 'client ID belongs to a group');
        const base = originals.get(id);
        if (base && c.id === undefined)
            fail(id, 'set client.id explicitly to replace a static device');
        const client = device({ ...base, ...c, id, type: c.type ?? base?.type ?? 'client' });
        if (base?.parent || client.parent || base?.type === 'access-point' || client.type === 'access-point' ||
            nodes.some(n => n.parent === id))
            fail(id, 'roaming clients must be independent endpoints');
        const ap_map = Object.fromEntries(Object.entries(object(c.ap_map ?? {}, 'ap_map')).map(([key, val]) => {
            const ap = text(val, 'ap_map');
            if (!devices.some(d => d.id === ap && d.type === 'access-point'))
                fail(id, `unknown access point "${ap}"`);
            return [key, ap];
        }));
        return { ...client, ap: source(c.ap ?? (client.tracker && { entity: client.tracker, attribute: 'ap_mac' }), 'client.ap'),
            ap_map, presence: mapping(c.presence, 'presence') };
    });
    unique(clients.map(c => c.id), 'clients');
    let wan;
    if (v.wan !== undefined) {
        const w = object(v.wan, 'wan'), from = text(w.source, 'wan.source');
        if (!deviceIds.has(from) || w.type !== 'copper')
            fail('wan', 'expected a device source and copper type');
        const inherit = flag(w.inherit_status, 'wan.inherit_status');
        wan = { source: from, label: optional(w.label, 'wan.label') ?? 'Copper / DSL',
            status: inherit ? devices.find(d => d.id === from)?.status : mapping(w.status, 'wan.status') };
    }
    const unknown_ap = v.unknown_ap ?? 'unassigned';
    function width(key) {
        const { min, max, initial } = deviceWidths[key];
        const n = v[key] === undefined ? initial : v[key];
        if (typeof n !== 'number' || n < min || n > max || n % 10 !== 0)
            fail(key, `expected ${min}–${max} in steps of 10`);
        return n;
    }
    function visible(key, fallback = true) {
        if (v[key] === undefined)
            return fallback;
        if (typeof v[key] !== 'boolean')
            fail(key, 'expected a boolean');
        return v[key];
    }
    if (unknown_ap !== 'unassigned' && unknown_ap !== 'omit')
        fail('unknown_ap', 'expected unassigned or omit');
    return { id: text(v.id, 'view.id'), name: displayName(v, 'view'), title: optional(v.title, 'title') ?? 'HOME NETWORK',
        floors, devices, groups, connections, clients, unknown_ap, wan, entities, show_offline_clients: visible('show_offline_clients', false),
        lan_width: width('lan_width'), wlan_width: width('wlan_width'),
        subnet: optional(v.subnet, 'subnet'), show_subnet: visible('show_subnet'),
        show_address: visible('show_address'), show_status: visible('show_status'), show_connections: visible('show_connections') };
}

function parseTopology(view) {
    const { entities, source, mapping, tracker: bindTracker } = bindings();
    const ids = [];
    function node(input, path) {
        const n = object(input, path);
        if (n.id !== undefined)
            ids.push(text(n.id, `${path}.id`));
        const field = (key) => optional(n[key], `${path}.${key}`);
        let containers;
        if (n.containers !== undefined) {
            const c = object(n.containers, `${path}.containers`);
            containers = { ...source(c, 'containers'), name_key: optional(c.name_key, 'name_key') ?? 'name',
                domain_key: optional(c.domain_key, 'domain_key') };
            if (!containers.attribute)
                fail('containers.attribute', 'expected an HA attribute containing a list');
        }
        const tracker = bindTracker(n.tracker);
        return { tracker, autoName: !!tracker && !n.name, name: displayName(n, path), icon: field('icon'), hostname: field('hostname'),
            ip: field('ip'), domain: field('domain'), subnet: field('subnet'),
            ip_entity: n.ip_entity === undefined ? undefined : source(n.ip_entity, 'ip_entity'),
            status: mapping(n.status ?? tracker, 'status'), containers,
            summary: list(n.summary ?? [], 'summary').map(s => text(s, 'summary')),
            children: list(n.children ?? [], 'children').map((child, i) => node(child, `${path}.children[${i}]`)) };
    }
    const hosts = list(view.devices ?? [], 'devices').map((input, i) => {
        const n = object(input, `devices[${i}]`);
        if (n.type !== 'building' && n.type !== 'server')
            fail('type', 'expected building or server');
        return { ...node(n, `devices[${i}]`), id: text(n.id, 'device.id'), type: n.type };
    });
    const mobiles = list(view.mobiles ?? [], 'mobiles').map((input, i) => {
        const n = object(input, `mobiles[${i}]`);
        return { ...node(n, `mobiles[${i}]`), id: text(n.id, 'mobile.id'),
            presence: mapping(n.presence ?? n.tracker, 'presence') ?? fail('mobile.presence', 'expected a tracker or presence mapping'),
            network: n.network === undefined ? undefined : source(n.network, 'network') };
    });
    unique(ids, 'topology devices');
    return { id: text(view.id, 'view.id'), name: displayName(view, 'view'), hosts, mobiles, entities };
}

const defaultColors = { lan: '#3788d8', poe: '#facc15', wlan: '#8995a5', wan: '#d97706', online: '#42e58b', offline: '#ff6363' };
function parseCard(input) {
    const c = object(input, 'config');
    const views = list(c.views, 'views').map((raw, i) => {
        const v = object(raw, `views[${i}]`), icon = optional(v.icon, 'view.icon');
        if (v.layout === 'topology')
            return { layout: 'topology', config: parseTopology(v), icon };
        return { layout: 'building', config: parseConfig({ views: [v] }), icon };
    });
    if (!views.length)
        fail('views', 'expected at least one view');
    const ids = unique(views.map(v => v.config.id), 'views');
    const appearance = object(c.appearance ?? {}, 'appearance');
    const defaultView = optional(appearance.default_view, 'default_view') ?? views[0].config.id;
    if (!ids.has(defaultView))
        fail('default_view', 'unknown view ID');
    const tabs = appearance.tabs === undefined ? true : appearance.tabs;
    if (typeof tabs !== 'boolean')
        fail('appearance.tabs', 'expected a boolean');
    const palette = object(appearance.colors ?? {}, 'appearance.colors');
    const colors = {};
    for (const key of Object.keys(defaultColors)) {
        const color = optional(palette[key], `colors.${key}`);
        if (color && !/^#[0-9a-f]{6}$/i.test(color))
            fail(`colors.${key}`, 'expected #RRGGBB');
        if (color)
            colors[key] = color;
    }
    const animations = appearance.animations === undefined ? true : appearance.animations;
    if (typeof animations !== 'boolean')
        fail('appearance.animations', 'expected a boolean');
    return { views, defaultView, tabs, colors, animations, language: optional(appearance.language, 'language'),
        internetLabel: optional(appearance.internet_label, 'internet_label') ?? 'Internet' };
}

function rawValue(source, states) {
    if (!source)
        return;
    const entity = states[source.entity];
    if (!entity || ['unavailable', 'unknown'].includes(entity.state))
        return;
    return source.attribute ? entity.attributes[source.attribute] : entity.state;
}
function value(source, states) {
    const raw = rawValue(source, states);
    if (!['string', 'number', 'boolean'].includes(typeof raw))
        return;
    const result = String(raw).trim();
    return result && !['unavailable', 'unknown'].includes(result) ? result : undefined;
}
const metricFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2, useGrouping: false });
function metricValue(source, states) {
    const text = value(source, states);
    if (!text || !/^[+-]?(?:\d+[.,]\d+|[.,]\d+|\d+)(?:e[+-]?\d+)?$/i.test(text))
        return text;
    const number = Number(text.replace(',', '.'));
    if (!Number.isFinite(number))
        return text;
    const rounded = metricFormat.format(number);
    if (rounded === '-0')
        return '0';
    return text.includes(',') ? rounded.replace('.', ',') : rounded;
}
const positive = new Set(['on', 'online', 'running', 'connected', 'home', 'active', 'up', 'true']);
const negative = new Set(['off', 'offline', 'stopped', 'disconnected', 'not_home', 'inactive', 'down', 'false', 'suspended']);
function mapped(mapping, states) {
    const state = value(mapping, states);
    if (!mapping || state === undefined)
        return;
    if (mapping.automatic) {
        const key = state.toLowerCase();
        if (positive.has(key))
            return !mapping.invert;
        if (negative.has(key))
            return !!mapping.invert;
    }
    else {
        if (mapping.online.includes(state))
            return !mapping.invert;
        if (mapping.offline.includes(state))
            return !!mapping.invert;
    }
}
function trackerInfo(entity, states) {
    const attr = (attribute) => value({ entity, attribute }, states);
    const hostname = attr('host_name');
    return { hostname, name: attr('friendly_name') ?? hostname, ip: attr('ip'), mac: attr('mac'),
        ap: attr('ap_mac'), network: attr('essid'), radio: attr('radio_proto'),
        guest: attr('is_guest') ?? attr('is_guest_by_uap'),
        online: mapped({ entity, automatic: true, online: [], offline: [] }, states) };
}
function accessPoints(config, states) {
    const aps = new Map(config.devices.filter(d => d.type === 'access-point').map(d => [d.id, d]));
    const owners = new Map();
    for (const ap of aps.values()) {
        const live = rawValue(ap.mac_entity, states);
        for (const raw of [ap.mac, ...(ap.macs ?? []), ...(Array.isArray(live) ? live : [live])]) {
            const mac = normalizeMac(raw);
            if (!mac)
                continue;
            const ids = owners.get(mac) ?? new Set();
            ids.add(ap.id);
            owners.set(mac, ids);
        }
    }
    function match(client) {
        const key = value(client.ap, states);
        if (!key)
            return;
        if (Object.hasOwn(client.ap_map, key))
            return aps.get(client.ap_map[key]);
        const mac = normalizeMac(key);
        if (!mac)
            return;
        const override = Object.keys(client.ap_map).find(k => normalizeMac(k) === mac);
        if (override)
            return aps.get(client.ap_map[override]);
        const ids = owners.get(mac);
        if (ids?.size === 1)
            return aps.get([...ids][0]);
    }
    return { match, duplicates: [...owners].filter(([, ids]) => ids.size > 1) };
}
function resolve(config, states) {
    const aps = accessPoints(config, states);
    const wirelessIds = new Set([...config.connections.filter(c => c.type === 'wlan').map(c => c.target), ...config.clients.map(c => c.id)]);
    const live = (d) => {
        const info = d.tracker ? trackerInfo(d.tracker, states) : undefined;
        const wireless = wirelessIds.has(d.id);
        return {
            ...d, wireless, hostname: info?.hostname, name: d.autoName ? info?.name ?? d.name : d.name,
            address: value(d.ip_entity, states) ?? d.ip ?? info?.ip, online: mapped(d.status, states),
            readings: wireless ? [] : (d.metrics ?? []).flatMap(metric => {
                const reading = metricValue(metric, states);
                if (!reading)
                    return [];
                const unit = metric.unit ?? (!metric.attribute ? states[metric.entity]?.attributes.unit_of_measurement : undefined);
                const measurement = typeof unit === 'string' && unit ? `${reading} ${unit}` : reading;
                return [{ entity: metric.entity, text: metric.label ? `${metric.label}: ${measurement}` : measurement }];
            })
        };
    };
    const roaming = new Set(config.clients.map(c => c.id));
    const devices = config.devices.filter(d => !roaming.has(d.id)).map(live);
    const connections = config.connections.filter(c => !roaming.has(c.target) && !roaming.has(c.source));
    const floors = [...config.floors];
    let unassigned = 'unassigned';
    while (floors.some(f => f.id === unassigned))
        unassigned += '-';
    for (const client of config.clients) {
        const present = mapped(client.presence, states);
        if (client.presence && present !== true && !(config.show_offline_clients && present === false))
            continue;
        const ap = aps.match(client);
        const resolved = live(client);
        if (present === false)
            resolved.online = false;
        if (resolved.online === undefined && !client.status)
            resolved.online = present;
        if ((resolved.online === false && !config.show_offline_clients) || (!ap && config.unknown_ap === 'omit'))
            continue;
        if (!ap && !floors.some(f => f.id === unassigned))
            floors.push({ id: unassigned, label: 'Unassigned' });
        devices.push({ ...resolved, floor: ap?.floor ?? unassigned });
        if (ap)
            connections.push({ source: ap.id, target: client.id, type: 'wlan' });
    }
    const hidden = new Set(devices.filter(d => !config.show_offline_clients && d.wireless && d.online === false).map(d => d.id));
    // Keep containment and cable endpoints consistent if a wireless host disappears.
    for (const id of hidden)
        for (const d of devices)
            if (d.parent === id)
                hidden.add(d.id);
    return { ...config, floors, wanOnline: mapped(config.wan?.status, states), devices: devices.filter(d => !hidden.has(d.id)),
        connections: connections.filter(c => !hidden.has(c.source) && !hidden.has(c.target)) };
}

const metricLineHeight = 15;
const textContext = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
function labelWidth(text, bold) {
    if (!textContext)
        return text.length * (bold ? 8 : 7);
    textContext.font = bold ? 'bold 13px Arial' : '12px Arial';
    return Math.ceil(textContext.measureText(text).width);
}
// Pack complete readings first. Only split text if one reading exceeds a full line.
function wrapMetrics(readings, available) {
    const lines = [];
    const separator = readings.length > 1 ? labelWidth('·', false) + 8 : 0;
    let used = 0;
    for (const reading of readings) {
        const width = labelWidth(reading.text, false);
        if (width > available) {
            const parts = [];
            let part = '';
            for (const char of reading.text) {
                if (part && labelWidth(part + char, false) > available) {
                    parts.push(part);
                    part = '';
                }
                part += char;
            }
            parts.push(part);
            lines.push([{ ...reading, text: parts.join('\n') }]);
            used = available;
        }
        else if (lines.length && used + separator + width <= available) {
            lines[lines.length - 1].push(reading);
            used += separator + width;
        }
        else {
            lines.push([reading]);
            used = width;
        }
    }
    return lines;
}
function layout(model) {
    const rows = new Map();
    const floors = [], groups = [];
    const paths = [];
    const addPath = (d, ink = 'lan') => paths.push({ d, ink });
    const devices = model.devices;
    const byId = new Map(devices.map(d => [d.id, d]));
    const priority = (type) => type === 'switch' ? 2 : type === 'access-point' ? 1 : 0;
    const connections = model.connections.map(c => {
        if (c.type === 'lan' && priority(byId.get(c.target)?.type) > priority(byId.get(c.source)?.type)) {
            return { ...c, link: c, source: c.target, target: c.source, reversed: true };
        }
        return { ...c, link: c, reversed: false };
    });
    const cable = (d, c) => paths.push({ d, ink: 'lan', link: c.link, flow: c.poe ? (c.reversed ? 'reverse' : 'forward') : undefined });
    const children = (id) => devices.filter(d => d.parent === id);
    const sameRack = (a, b) => a.parent && a.parent === b.parent;
    const apBranch = (a, b) => a.type === 'access-point' && a.floor === b.floor && !a.parent && !b.parent && b.type !== 'access-point';
    const localLinks = new Set();
    const branched = new Set();
    const wireless = connections.filter(c => c.type === 'wlan');
    for (const c of connections) {
        const a = byId.get(c.source), b = byId.get(c.target);
        if (c.type === 'lan' && a && b && apBranch(a, b) && !branched.has(b.id) && !wireless.some(link => link.target === b.id)) {
            localLinks.add(c);
            branched.add(b.id);
        }
    }
    const shaftLinks = connections.filter(c => {
        const a = byId.get(c.source), b = byId.get(c.target);
        return c.type === 'lan' && !localLinks.has(c) && a && b && !sameRack(a, b);
    });
    const shift = Math.max(0, shaftLinks.length - 7) * 5;
    const left = 62 + shift;
    const wiredWidth = model.lan_width;
    const wiredRight = left + wiredWidth;
    const wirelessLeft = wiredRight + 33;
    const wirelessRight = wirelessLeft + model.wlan_width;
    const width = wirelessRight + 16;
    function row(device, x, y, w, headerHeight, style) {
        const address = model.show_address ? device.address ?? (device.wireless ? undefined : device.domain) : undefined;
        const textInset = style === 'child' ? 23 : style === 'rack' ? 30 : 35;
        const rightInset = model.show_status && (!device.wireless || device.online !== undefined) ? 20 : 10;
        const available = Math.max(12, w - textInset - rightInset);
        const addressWidth = address ? labelWidth(address, false) : 0;
        const stackedAddress = Boolean(address && available - addressWidth - 4 < 38);
        const nameSpace = !address || stackedAddress ? available : available - addressWidth - 4;
        const headerLines = Math.max(1, Math.ceil(labelWidth(device.name, true) / nameSpace))
            + (stackedAddress ? Math.ceil(addressWidth / available) : 0);
        headerHeight += (headerLines - 1) * 17;
        const metricLines = wrapMetrics(device.readings, available);
        const lineCount = metricLines.reduce((count, line) => count + line[0].text.split('\n').length, 0);
        const h = headerHeight + (lineCount ? lineCount * metricLineHeight + 7 : 0);
        rows.set(device.id, { device, x, y, w, h, style, metricLines, headerHeight, stackedAddress, address, textInset, rightInset });
        return y + h;
    }
    const collator = new Intl.Collator('en', { numeric: true });
    function sorted(items) {
        return [...items].sort((a, b) => Number(!a.address) - Number(!b.address) ||
            collator.compare(a.address ?? '', b.address ?? '') || collator.compare(a.id, b.id));
    }
    function logical(parent, x, y, right) {
        let next = y;
        for (const child of sorted(children(parent.id))) {
            const bottom = row(child, x + 20, next, right - x - 20, 20, 'child');
            addPath(`M${x + 10} ${y} V${(next + bottom) / 2} H${x + 20}`, 'logical');
            next = logical(child, x + 12, bottom, right);
        }
        return next;
    }
    function group(id, label, x, top, right) {
        const frame = { id, x, y: top, w: right - x, h: 0, label };
        groups.push(frame);
        let y = top + 22;
        const members = sorted(children(id));
        const laneCount = connections.filter(c => members.some(d => d.id === c.source) && members.some(d => d.id === c.target)).length;
        const rowEnd = right - 13 - Math.max(10, (laneCount - 1) * 5);
        for (const d of members) {
            const bottom = row(d, x + 13, y, rowEnd - x - 13, 25, 'rack');
            y = logical(d, x + 13, bottom + (children(d.id).length ? 2 : 0), rowEnd) + 2;
        }
        for (const nested of model.groups.filter(g => g.parent === id)) {
            const child = group(nested.id, nested.name, x + 8, y, right - 8);
            y = child.y + child.h + 4;
        }
        frame.h = y - top + 4;
        return frame;
    }
    let top = 65;
    const waves = [];
    for (const floor of model.floors) {
        let y = top + 25, wirelessY = y;
        const members = devices.filter(d => d.floor === floor.id && !d.parent);
        const placeWireless = (d) => {
            const bottom = row(d, wirelessLeft, wirelessY, wirelessRight - wirelessLeft, 28, 'card');
            wirelessY = logical(d, wirelessLeft, bottom, wirelessRight) + (floor.wlan_gap ?? 8);
        };
        for (const ap of members.filter(d => d.type === 'access-point')) {
            y = Math.max(y, wirelessY);
            wirelessY = y;
            const clients = members.filter(d => wireless.some(c => c.source === ap.id && c.target === d.id));
            for (const d of clients)
                placeWireless(d);
            const bottom = row(ap, left, y, wiredWidth, 30, 'ap');
            waves.push({ x: left + wiredWidth + 16, y: (y + bottom) / 2, active: clients.some(d => d.online !== false) });
            y = logical(ap, left, bottom, wiredRight);
            const wiredClients = [...localLinks].filter(c => c.source === ap.id);
            for (const c of wiredClients) {
                const d = byId.get(c.target);
                if (rows.has(d.id))
                    continue;
                y += 5;
                const clientBottom = row(d, left + 26, y, wiredWidth - 26, 30, 'card');
                cable(`M${left + 11} ${bottom} V${(y + clientBottom) / 2} H${left + 26}`, c);
                y = logical(d, left + 26, clientBottom, wiredRight) + 2;
            }
            y += floor.lan_gap ?? (wiredClients.length ? 7 : 13);
        }
        for (const d of members.filter(d => !rows.has(d.id) && d.wireless))
            placeWireless(d);
        for (const d of members.filter(d => !rows.has(d.id))) {
            const bottom = row(d, left, y, wiredWidth, 30, 'card');
            y = logical(d, left, bottom, wiredRight) + 7;
        }
        const racks = model.groups.filter(g => g.floor === floor.id && !g.parent);
        let end = Math.max(y + 3, wirelessY + 8, top + (floor.min_height ?? 80));
        for (const rack of racks) {
            const rackTop = Math.max(y, wirelessY) + 10;
            y = rackTop + group(rack.id, rack.name, left, rackTop, wiredRight).h + 5;
            end = Math.max(end, y + 6);
        }
        floors.push({ id: floor.id, x: 5, y: top, w: width - 10, h: end - top, label: floor.label });
        top = end;
    }
    const center = (r) => Math.floor(r.y + r.h / 2);
    const usedPorts = new Map();
    function port(r) {
        const count = shaftLinks.filter(c => c.source === r.device.id || c.target === r.device.id).length;
        const index = usedPorts.get(r.device.id) ?? 0;
        usedPorts.set(r.device.id, index + 1);
        return center(r) + (index - (count - 1) / 2) * Math.min(2, (r.h - 4) / Math.max(count - 1, 1));
    }
    shaftLinks.sort((a, b) => center(rows.get(a.target)) - center(rows.get(b.target)));
    shaftLinks.forEach((c, i) => {
        const a = rows.get(c.source), b = rows.get(c.target);
        cable(`M${a.x} ${port(a)} H${17 + i * 5} V${port(b)} H${b.x}`, c);
    });
    // Nearest siblings use the inner lane on each side of the switch.
    for (const device of devices) {
        const a = rows.get(device.id);
        if (!a)
            continue;
        const siblings = connections.filter(c => c.type === 'lan' && c.source === device.id && sameRack(device, byId.get(c.target)))
            .map(link => ({ link, row: rows.get(link.target) })).sort((p, q) => Math.abs(p.row.y - a.y) - Math.abs(q.row.y - a.y));
        for (const above of [true, false]) {
            const side = siblings.filter(b => (b.row.y < a.y) === above);
            side.forEach(({ link, row: b }, i) => {
                const edge = a.x + a.w, sign = above ? -1 : 1;
                const start = center(a) + sign * 5 * (1 - i / Math.max(side.length - 1, 1));
                const finish = center(b) + (above ? 5 : 0);
                cable(`M${edge} ${start} H${edge + (i + 1) * 5} V${finish} H${b.x + b.w}`, link);
            });
        }
    }
    const router = model.wan && rows.get(model.wan.source);
    function routeWan(source, label) {
        // Outer frames are added first, so nested sources also clear the whole rack.
        const rack = groups.find(f => source.y >= f.y && source.y + source.h <= f.y + f.h && source.x >= f.x && source.x < f.x + f.w);
        const x = width - 30, startY = center(source) - 4;
        let y = startY;
        if (rack) {
            for (const r of rows.values()) {
                if (r.y >= rack.y && r.y + r.h <= rack.y + rack.h && r.x >= rack.x && r.x < rack.x + rack.w)
                    y = Math.max(y, center(r));
            }
        }
        const bend = rack ? rack.x + rack.w + 14 : source.x + source.w;
        const middle = (bend + x - 13) / 2;
        const start = `M${source.x + source.w} ${startY}` + (rack ? ` H${bend} V${y}` : '');
        const gap = model.wanOnline === false ? ` H${middle - 10} M${middle + 10} ${y}` : '';
        const d = `${start}${gap} H${x - 13}`;
        addPath(d, 'wan');
        return { x, y, label, middle, d, online: model.wanOnline };
    }
    const wan = router && model.wan ? routeWan(router, model.wan.label) : undefined;
    return { width, height: top + 8, labelX: left - 4, title: model.title, floors, groups, rows: [...rows.values()],
        showAddress: model.show_address, showStatus: model.show_status, subnet: model.show_subnet ? model.subnet : undefined,
        paths: model.show_connections ? paths : [], waves: model.show_connections ? waves : [], wan: model.show_connections ? wan : undefined };
}

const icons = {
    'nintendo-switch': 'mdi:nintendo-switch', television: 'mdi:television', client: 'mdi:devices',
    'access-point': 'mdi:access-point', router: 'mdi:router-wireless', switch: 'mdi:switch',
    server: 'mdi:server', service: 'mdi:cube-outline', ups: 'mdi:battery-charging',
    nas: 'mdi:nas', desktop: 'mdi:desktop-classic', camera: 'mdi:cctv', doorbell: 'mdi:doorbell-video',
    speaker: 'mdi:speaker', laptop: 'mdi:laptop', phone: 'mdi:cellphone', vm: 'mdi:desktop-classic', container: 'mdi:docker'
};
const styles = i$6 `
  :host { display:flex; flex-direction:column; height:100%; min-width:0; color:var(--primary-text-color); }
  .scene, ha-card { display:flex; flex-direction:column; flex:1 1 auto; min-height:0; min-width:0; }
  nav { flex:none; }
  ha-card { overflow:hidden; }
  ha-card > svg { flex:1 1 auto; min-height:0; width:100%; height:auto; display:block; font-family:var(--paper-font-body1_-_font-family, Arial,sans-serif); }
  text { fill:currentColor; }
  .secondary { fill:var(--secondary-text-color,var(--infraboard-wlan,#8995a5)); }
  .frame { stroke:#64748b; stroke-opacity:.6; }
  [data-preview] [data-edit] { cursor:pointer; }
  [data-preview] [data-edit]:hover { --edit-outline:#8bd5ff; }
  [data-preview] [data-edit][data-selected] { --edit-outline:#20d6bf; }
  [data-preview] [data-edit]:is(:hover,[data-selected]) > :is(rect,path,.frame) {
    stroke:var(--edit-outline); stroke-width:2; stroke-opacity:1;
  }
  [data-preview] .wire:is(:hover,[data-selected]) > path { stroke-width:3; }
  [data-preview] .wire > .hit { stroke:transparent !important; stroke-width:5 !important; }
  .wan-pulse { pointer-events:none; }
  .status-dot { stroke:#101820; stroke-opacity:.45; stroke-width:1; }
  .status-dot.online { fill:var(--infraboard-online,#42e58b); }
  .status-dot.offline { fill:var(--infraboard-offline,#ff6363); }
  .device-lines { font:13px/1.2 Arial,sans-serif; color:var(--primary-text-color); }
  .device-header,.metric-line { display:flex; align-items:center; gap:4px; white-space:nowrap; }
  .device-header strong,.device-header span { white-space:normal; word-break:break-all; }
  .device-header span { margin-inline-start:auto; flex-shrink:0; max-width:100%; font-size:12px; }
  .device-header.stacked { flex-direction:column; align-items:stretch; justify-content:center; gap:1px; }
  .device-header.stacked span { text-align:right; }
  .metric-line,.device-header span { color:var(--secondary-text-color,#8995a5); }
  .metric-line { font-size:12px; }
  .metric-line button { font:inherit; color:inherit; padding:0; border:0; background:none; cursor:pointer; white-space:pre-line; text-align:start; }
  .metric-line button:hover, .metric-line button:focus-visible { text-decoration:underline; }
  .poe { stroke:var(--infraboard-poe,#facc15); stroke-dasharray:4 8; pointer-events:none; }
  .wan-pulse { display:none; fill:none; stroke:#fff; stroke-width:1.7; stroke-dasharray:4 48; stroke-linejoin:round; }
  @media (prefers-reduced-motion:no-preference) {
    .animated { --flow-period:1.4s; }
    .animated .poe { animation:ib-power var(--flow-period) linear infinite; }
    .animated .poe.reverse { animation-direction:reverse; }
    .animated .wan-pulse { display:inline; animation:ib-wan 5.45s linear infinite; }
    .animated .wan-pulse.reverse { animation-direction:reverse; animation-delay:-2.725s; }
    .animated .wlan-active path { animation:ib-radio var(--flow-period) linear infinite; }
    .animated .wlan-active path:nth-of-type(2) { animation-delay:calc(var(--flow-period) / 4); }
    .animated .wlan-active path:nth-of-type(3) { animation-delay:calc(var(--flow-period) / 2); }
  }
  @keyframes ib-power { to { stroke-dashoffset:-12; } }
  @keyframes ib-wan { to { stroke-dashoffset:-52; } }
  @keyframes ib-radio {
    0%, 50%, 100% { stroke:var(--infraboard-wlan,#8995a5); }
    25% { stroke:var(--infraboard-lan,#3788d8); }
  }
  nav { display:flex; flex-wrap:wrap; gap:4px; padding:4px; }
  nav button { font:inherit; border:0; color:inherit; background:none; padding:8px; cursor:pointer; }
  nav button[aria-pressed=true] { color:var(--primary-color); border-bottom:2px solid currentColor; }
`;
function renderRow(r, g, target) {
    const { x, y, w: w$1, h, device: d } = r;
    const inline = r.style === 'rack' || r.style === 'child';
    const ap = r.style === 'ap';
    const size = inline ? 14 : 18;
    const iconX = x + (r.style === 'child' ? 3 : 10);
    const textX = x + r.textInset;
    const inset = r.rightInset;
    return w `<g aria-label=${d.name} data-edit=${target ?? A}>
    <title>${d.hostname ?? d.id}</title>
    <rect class=${r.style === 'child' ? '' : 'frame'} x=${x} y=${y} width=${w$1} height=${h} rx="4"
      fill=${ap || d.type === 'switch' ? 'var(--infraboard-lan,#3788d8)' : '#64748b'} fill-opacity=${r.style === 'child' ? 0 : ap ? .09 : .12}/>
    <foreignObject x=${iconX} y=${y + (h - size) / 2} width=${size} height=${size}>
      ${b `<ha-icon style=${`display:block;--mdc-icon-size:${size}px;line-height:${size}px`}
        .icon=${d.icon ?? icons[d.type] ?? 'mdi:devices'}></ha-icon>`}
    </foreignObject>
    <foreignObject x=${textX} y=${y} width=${Math.max(1, x + w$1 - textX - inset)} height=${h}>
      ${b `<div class="device-lines" title=${d.hostname ?? d.id}><div class=${r.stackedAddress ? 'device-header stacked' : 'device-header'} style=${`height:${r.headerHeight}px`}>
        <strong>${d.name}</strong>${r.address ? b `<span>${r.address}</span>` : A}
      </div>${r.metricLines.map(line => b `<div class="metric-line" style=${`line-height:${metricLineHeight}px`}>
        ${line.map((m, i) => b `${i ? b `<span aria-hidden="true">·</span>` : A}
          <button type="button" @click=${(e) => e.currentTarget?.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: m.entity }, bubbles: true, composed: true }))}>${m.text}</button>`)}
      </div>`)}</div>`}
    </foreignObject>
    ${!g.showStatus || d.online === undefined ? A : w `<circle cx=${x + w$1 - 10} cy=${r.headerHeight / 2 + y}
      r="4" class=${d.online ? 'status-dot online' : 'status-dot offline'}><title>${d.online ? 'Online' : 'Offline'}</title></circle>`}
  </g>`;
}
function diagram(g, internetLabel = 'Internet', animations = true, config) {
    const targets = new Map();
    if (config) {
        for (const key of ['devices', 'groups', 'clients']) {
            config[key].forEach((item, i) => targets.set(item.id, `${key}/${i}`));
        }
    }
    const colors = { lan: 'var(--infraboard-lan,#3788d8)', logical: 'var(--infraboard-wlan,#8995a5)',
        wan: g.wan?.online === false ? 'var(--infraboard-offline,#dc4545)' : 'var(--infraboard-wan,#d97706)' };
    return b `<ha-card><svg class=${animations ? 'animated' : ''} viewBox=${`0 0 ${g.width} ${g.height}`} role="group" aria-label=${g.title}>
    <g data-edit="settings"><path d=${`M5 65 L${g.width / 2} 5 L${g.width - 5} 65 Z`} fill="transparent" stroke="#64748b"/>
    <text x=${g.width / 2} y=${g.subnet ? 40 : 46} font-size="13" font-weight="bold" text-anchor="middle">${g.title}</text>
    ${g.subnet ? w `<text class="secondary" x=${g.width / 2} y="56" font-size="10" text-anchor="middle">${g.subnet}</text>` : A}
    </g>
    ${g.floors.map((f, i) => w `<g data-edit=${config?.floors[i] ? `floors/${i}` : A}>
      <rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} fill="#64748b" fill-opacity=".04"/>
      <text x=${g.labelX} y=${f.y + 18} font-size="12" font-weight="bold">${f.label}</text></g>`)}
    ${g.groups.map(f => w `<g data-edit=${targets.get(f.id) ?? A}><rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} rx="4" fill="#64748b" fill-opacity=".12"/>
      <text x=${f.x + 13} y=${f.y + 15} font-size="10" font-weight="bold">${f.label}</text></g>`)}
    ${g.paths.map(p => {
        const index = config && p.link ? config.connections.indexOf(p.link) : -1;
        const target = p.ink === 'wan' ? 'wan' : index >= 0 ? `connections/${index}` : A;
        return w `<g class="wire" data-edit=${target} fill="none">
        <path d=${p.d} stroke=${colors[p.ink]} stroke-width=${p.ink === 'logical' ? 1 : 1.7} stroke-linejoin="round"/>
        ${config && target !== A ? w `<path class="hit" d=${p.d}/>` : A}</g>`;
    })}
    ${g.paths.filter(p => p.flow).map(p => w `<path class=${`poe ${p.flow}`} d=${p.d} fill="none" stroke-width="1.7" stroke-linejoin="round"/>`)}
    ${g.waves.map(p => w `<g class=${p.active ? 'wlan-active' : ''} transform=${`translate(${p.x} ${p.y}) rotate(90)`} fill="none" stroke="var(--infraboard-wlan,#8995a5)" stroke-width="1.7">
      <path d="M-3 5 Q0 2 3 5"/><path d="M-7 0 Q0 -7 7 0"/><path d="M-11 -5 Q0 -15 11 -5"/>
      <circle cy="9" r="1.2" fill="var(--infraboard-wlan,#8995a5)"/></g>`)}
    ${g.wan?.online ? w `<path class="wan-pulse" d=${g.wan.d}/>
      <path class="wan-pulse reverse" d=${g.wan.d}/>` : A}
    ${g.wan?.online === false ? w `<path data-edit="wan" transform=${`translate(${g.wan.middle} ${g.wan.y})`}
      d="M-5 -5 L5 5 M-5 5 L5 -5" stroke=${colors.wan} stroke-width="2.5" stroke-linecap="round"/>` : A}
    ${g.rows.map(r => renderRow(r, g, targets.get(r.device.id)))}
    ${g.wan ? w `<g data-edit="wan" transform=${`translate(${g.wan.x} ${g.wan.y})`}>
      <rect x="-13" y="-13" width="26" height="26" rx="5" fill="transparent"/>
      <g fill="none" stroke="var(--infraboard-wan,#d97706)" stroke-width="1.4"><circle r="11"/><ellipse rx="5" ry="11"/><path d="M-11 0 H11 M-9 -6 H9 M-9 6 H9"/></g>
      <text y="-16" font-size="10" text-anchor="middle">${internetLabel}</text>
      <text x=${g.wan.middle - g.wan.x} y="16" style="fill:var(--infraboard-wan,#d97706)" font-size="9" text-anchor="middle">${g.wan.label}</text></g>` : A}
  </svg></ha-card>`;
}

function resolveTopology(config, states) {
    function resolve(n, target, icon, home = false) {
        const children = n.children.map((child, i) => resolve(child, `${target}/children/${i}`, 'mdi:cube-outline'));
        if (n.containers) {
            const items = rawValue(n.containers, states);
            if (Array.isArray(items)) {
                for (const item of items) {
                    const name = typeof item === 'string' ? item : item?.[n.containers.name_key];
                    if (typeof name !== 'string' || !name.trim())
                        continue;
                    const domain = n.containers.domain_key && item?.[n.containers.domain_key];
                    children.push({ target, name, icon: 'mdi:cube-outline', labels: typeof domain === 'string' && domain ? [domain] : [], summary: [], children: [] });
                }
            }
        }
        const info = n.tracker ? trackerInfo(n.tracker, states) : undefined;
        const address = value(n.ip_entity, states) ?? n.ip ?? (home ? undefined : info?.ip);
        const name = n.autoName ? info?.name ?? n.name : n.name;
        const labels = [n.hostname ?? (info?.hostname !== name ? info?.hostname : undefined), home ? undefined : address, n.domain].filter((s) => !!s);
        return { target, name, icon: n.icon ?? icon, online: mapped(n.status, states),
            labels, summary: n.summary, children, subnet: n.subnet, externalIp: home ? address : undefined };
    }
    return { title: config.name,
        homes: config.hosts.filter(n => n.type === 'building').map(n => resolve(n, `devices/${config.hosts.indexOf(n)}`, 'mdi:home-outline', true)),
        servers: config.hosts.filter(n => n.type === 'server').map(n => resolve(n, `devices/${config.hosts.indexOf(n)}`, 'mdi:server')),
        mobiles: config.mobiles.filter(n => mapped(n.presence, states) === false).map(n => {
            const mobile = resolve(n, `mobiles/${config.mobiles.indexOf(n)}`, 'mdi:cellphone');
            const network = value(n.network, states);
            if (network)
                mobile.labels.push(network);
            return mobile;
        }) };
}

function panel(n, x, y, w$1, house = false) {
    const top = y + (house ? 36 : 0);
    let cursor = top + 28;
    const ipTop = cursor;
    if (n.externalIp)
        cursor += 30;
    const labels = n.labels.map(line => {
        const baseline = cursor + 8;
        cursor += 14;
        return w `<text class="secondary" x="12" y=${baseline - y}>${line}</text>`;
    });
    const summaryTop = cursor;
    cursor += Math.ceil(n.summary.length / 2) * 21;
    const subnetTop = cursor;
    if (n.subnet)
        cursor += 21;
    const childrenTop = cursor;
    const contents = n.children.map(child => {
        const inset = Math.min(10, Math.max(0, (w$1 - 100) / 2));
        const block = panel(child, inset, cursor - y, w$1 - 2 * inset);
        const branch = w `<path d=${`M${inset / 2} ${childrenTop - y} V${cursor - y + 16} H${inset}`}
      fill="none" stroke="var(--infraboard-wlan,#8995a5)" stroke-width="1"/>`;
        cursor = y + block.bottom + 5;
        return w `${branch}${block.graphic}`;
    });
    const bottom = cursor + 6;
    return { bottom, graphic: w `<svg x=${x} y=${y} width=${w$1} height=${bottom - y}>
    <g data-edit=${n.target ?? 'mobiles'}>
    ${house ? w `<path class="frame" fill="transparent" d=${`M1 36 L${w$1 / 2} 1 L${w$1 - 1} 36 Z`}/>` : A}
      <title>${[n.name, n.externalIp, ...n.labels, n.subnet].filter(Boolean).join(' · ')}</title>
      <rect x="1" y=${top - y} width=${w$1 - 2} height=${bottom - top - 1} rx="4" class="frame" fill="#64748b" fill-opacity=".09"/>
      <foreignObject x="10" y=${top - y + 6} width="16" height="16">
        ${b `<ha-icon style="--mdc-icon-size:16px" .icon=${n.icon}></ha-icon>`}
      </foreignObject>
      <svg x="32" y=${top - y} width=${w$1 - 48} height="25"><text y="17" font-size="12" font-weight="bold">${n.name}</text></svg>
      ${labels}
      ${n.externalIp ? w `<text class="secondary" x="12" y=${ipTop - y + 6} font-size="9">EXTERNAL IP</text>
        <text x="12" y=${ipTop - y + 22} font-weight="bold">${n.externalIp}</text>` : A}
      ${n.summary.map((s, i) => w `<svg x=${10 + (i % 2) * (w$1 / 2)} y=${summaryTop - y + Math.floor(i / 2) * 21}
        width=${w$1 / 2 - 12} height="20"><text y="13">• ${s}</text></svg>`)}
      ${n.subnet ? w `<rect x="10" y=${subnetTop - y} width=${w$1 - 20} height="18" rx="4" fill="var(--infraboard-lan,#3788d8)" fill-opacity=".09"/>
        <text x=${w$1 / 2} y=${subnetTop - y + 13} text-anchor="middle">${n.subnet}</text>` : A}
      ${n.online === undefined ? A : w `<circle cx=${w$1 - 10} cy=${top - y + 12} r="4" class=${n.online ? 'status-dot online' : 'status-dot offline'}><title>${n.online ? 'Online' : 'Offline'}</title></circle>`}
    </g>${contents}
  </svg>` };
}
function topologyDiagram(scene, internetLabel = 'Internet') {
    const blocks = [], cables = [];
    function column(nodes, x, top, house) {
        let y = top;
        for (const [i, n] of nodes.entries()) {
            const block = panel(n, x, y, 204, house);
            blocks.push(block.graphic);
            const center = x + 102;
            cables.push(i === 0 ? `M240 60 V84 H${center} V${y}` :
                `M240 84 V${y + (house ? 48 : 16)} H${x < 240 ? x + 204 : x}`);
            y = block.bottom + 14;
        }
        return y;
    }
    const left = column(scene.homes, 8, 105, true);
    const right = column(scene.servers, 268, 108, false);
    let bottom = Math.max(left, right);
    if (scene.mobiles.length) {
        const y = left + 10;
        const mobilePanel = panel({ name: 'Mobile devices · away', icon: 'mdi:cellphone', labels: [], summary: [], children: scene.mobiles }, 8, y, 204);
        cables.push(`M240 60 V${y - 8} H110 V${y}`);
        blocks.push(mobilePanel.graphic);
        bottom = Math.max(bottom, mobilePanel.bottom + 12);
    }
    return { width: 480, height: bottom, content: b `<ha-card><svg viewBox=${`0 0 480 ${bottom}`} role="group" aria-label=${scene.title} font-size="10">
    ${cables.map(d => w `<path d=${d} fill="none" stroke="var(--infraboard-lan,#3788d8)" stroke-width="1.7" stroke-linejoin="round"/>`)}
    <g data-edit="appearance"><rect x="165" y="12" width="150" height="48" rx="4" class="frame" fill="#64748b" fill-opacity=".1"/>
    <foreignObject x="183" y="23" width="24" height="24">${b `<ha-icon .icon=${'mdi:web'}></ha-icon>`}</foreignObject>
    <text x="215" y="34" font-size="12" font-weight="bold">${internetLabel}</text><text x="215" y="48" class="secondary">WAN</text>
    </g>${blocks}</svg></ha-card>` };
}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t={ATTRIBUTE:1},e=t=>(...e)=>({_$litDirective$:t,values:e});let i$2 = class i{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i;}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};

/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const m={},p=(o,t=m)=>o._$AH=t;

/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const i$1=e(class extends i$2{constructor(){super(...arguments),this.key=A;}render(r,t){return this.key=r,t}update(r,[t,e]){return t!==this.key&&(p(r),this.key=t),e}});

// Edit the original YAML-shaped data, never the normalized renderer model.
const record = (v) => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const items = (v) => Array.isArray(v) ? v : [];
const str = (v) => typeof v === 'string' || typeof v === 'number' ? String(v) : '';
const idOf = (v) => typeof v === 'string' ? v : str(record(v).id ?? trackerId(str(record(v).tracker)));
const labelOf = (v) => str(record(v).name ?? record(v).label) || idOf(v);
function at(root, path) {
    let value = root;
    for (const key of path)
        value = Array.isArray(value) ? value[Number(key)] : record(value)[key];
    return value;
}
function write(root, path, value) {
    let parent = root;
    for (const [i, key] of path.slice(0, -1).entries()) {
        let child = Array.isArray(parent) ? parent[Number(key)] : parent[key];
        if (!child || typeof child !== 'object') {
            if (typeof child === 'string' && path[i - 1] === 'metrics') {
                const label = metricLabel(child);
                child = label ? { entity: child, label } : { entity: child };
            }
            else if (typeof child === 'string' && ['status', 'presence'].includes(String(key)))
                child = { entity: child };
            else
                child = typeof path[i + 1] === 'number' ? [] : {};
            if (Array.isArray(parent))
                parent[Number(key)] = child;
            else
                parent[key] = child;
        }
        parent = child;
    }
    const key = path[path.length - 1];
    if (Array.isArray(parent)) {
        if (value === undefined)
            parent.splice(Number(key), 1);
        else
            parent[Number(key)] = value;
    }
    else if (value === undefined)
        delete parent[key];
    else
        Object.defineProperty(parent, key, { value, configurable: true, enumerable: true, writable: true });
}
function buildings(view) {
    return [...items(view.groups), ...items(view.devices)].map(record);
}
function location(view, node) {
    const parents = new Map(buildings(view).map(n => [n.id, n]));
    const seen = new Set();
    while (node.parent && !seen.has(node)) {
        seen.add(node);
        const parent = parents.get(node.parent);
        if (!parent)
            return '';
        node = parent;
    }
    return str(node.floor);
}
function descendants(view, id) {
    const found = new Set([id]);
    const nodes = buildings(view);
    for (const parent of found) {
        for (const n of nodes)
            if (parent && n.parent === parent)
                found.add(idOf(n));
    }
    return found;
}
function place(view, node, key, target) {
    const branch = descendants(view, idOf(node));
    if (key === 'parent' && branch.has(target))
        throw new Error('Parent cycle');
    for (const n of buildings(view))
        if (branch.has(idOf(n)))
            delete n.floor;
    delete node.parent;
    node[key] = target;
}
function rename(root, path, next) {
    const node = at(root, path), previous = idOf(node);
    if (next === previous)
        return;
    if (!next.trim())
        throw new Error('ID required');
    const view = record(at(root, path.slice(0, 2)));
    const collection = path[path.length - 2];
    const peers = items(at(root, path.slice(0, -1)));
    const building = view.layout === 'building' && ['groups', 'devices', 'clients'].includes(String(collection));
    const occupied = building ? [...buildings(view), ...items(view.clients)] : peers;
    const canBindStatic = collection === 'clients' && !previous;
    if (occupied.some(v => v !== node && idOf(v) === next && !(canBindStatic && items(view.devices).includes(v)))) {
        throw new Error(`Duplicate ID: ${next}`);
    }
    const replace = (n, key) => { if (previous && (key === 'id' ? idOf(n) : n[key]) === previous)
        n[key] = next; };
    if (collection === 'views')
        replace(record(root.appearance), 'default_view');
    if (collection === 'floors')
        for (const n of buildings(view))
            replace(n, 'floor');
    if (building && previous) {
        for (const n of buildings(view))
            replace(n, 'parent');
        for (const c of items(view.connections).map(record)) {
            replace(c, 'source');
            replace(c, 'target');
        }
        replace(record(view.wan), 'source');
        for (const c of items(view.clients).map(record)) {
            replace(c, 'id');
            const map = record(c.ap_map);
            for (const key of Object.keys(map))
                replace(map, key);
        }
        // A roaming entry can share its identity with a static device.
        if (collection === 'clients')
            for (const d of items(view.devices).map(record))
                replace(d, 'id');
    }
    if (typeof node === 'string')
        write(root, path, next);
    else
        record(node).id = next;
}
function removeNode(view, node, cascade) {
    const id = idOf(node);
    if (!id)
        return;
    const removed = cascade ? descendants(view, id) : new Set([id]);
    if (!cascade)
        for (const child of buildings(view).filter(n => n.parent === id)) {
            place(view, child, node.parent ? 'parent' : 'floor', str(node.parent ?? node.floor));
        }
    for (const key of ['devices', 'groups', 'clients']) {
        if (Array.isArray(view[key]))
            view[key] = items(view[key]).filter(n => !removed.has(idOf(n)));
    }
    if (Array.isArray(view.connections))
        view.connections = view.connections.filter(c => !removed.has(str(record(c).source)) && !removed.has(str(record(c).target)));
    if (removed.has(str(record(view.wan).source)))
        delete view.wan;
    for (const c of items(view.clients).map(record)) {
        const map = record(c.ap_map);
        for (const [key, ap] of Object.entries(map))
            if (removed.has(str(ap)))
                delete map[key];
    }
}
function linkConflict(view) {
    const links = new Set(), ports = new Set();
    for (const c of items(view.connections).map(record)) {
        if (!c.source || !c.target)
            continue;
        const ends = [str(c.source), str(c.target)].sort();
        const edge = JSON.stringify([c.type, ...ends]);
        if (links.has(edge))
            return `${ends.join(' ↔ ')} (×2)`;
        links.add(edge);
        for (const key of ['source', 'target']) {
            const port = str(c[`${key}_port`]);
            if (!port)
                continue;
            const endpoint = JSON.stringify([c[key], port]);
            if (ports.has(endpoint))
                return `${c[key]} · ${port} (×2)`;
            ports.add(endpoint);
        }
    }
    return '';
}
function outsideSubnet(address, subnet) {
    const ipv4 = (s) => /^\d{1,3}(\.\d{1,3}){3}$/.test(s) && s.split('.').every(p => Number(p) < 256)
        ? s.split('.').reduce((n, p) => n * 256 + Number(p), 0) : undefined;
    const [base, prefix] = subnet.split('/');
    const ip = ipv4(address), network = ipv4(base);
    if (ip === undefined || network === undefined || !/^\d+$/.test(prefix) || Number(prefix) > 32)
        return false;
    const block = 2 ** (32 - Number(prefix));
    return Math.floor(ip / block) !== Math.floor(network / block);
}

// Operate on a copy: only apply the exact removals shown in the preview.
function simplify(config) {
    const draft = structuredClone(config), changes = [];
    function remove(node, path, key) {
        if (node[key] === undefined)
            return;
        changes.push(`${path}.${key}: ${JSON.stringify(node[key])}`);
        delete node[key];
    }
    function defaults(node, path, values) {
        for (const [key, value] of Object.entries(values)) {
            if (node[key] === value)
                remove(node, path, key);
        }
    }
    defaults(record(draft.appearance), 'appearance', { tabs: true, animations: true });
    items(draft.views).map(record).forEach((view, index) => {
        const root = `views[${index}]`;
        if (view.layout === 'topology') {
            remove(view, root, 'floors');
            return;
        }
        for (const key of ['wide_layout', 'compact_layout', 'expand_metrics', 'shorten_ip'])
            remove(view, root, key);
        defaults(view, root, { show_status: true, show_address: true, show_connections: true, show_subnet: true,
            show_offline_clients: false, unknown_ap: 'unassigned', lan_width: deviceWidths.lan_width.initial, wlan_width: deviceWidths.wlan_width.initial });
        for (const section of ['devices', 'clients']) {
            items(view[section]).map(record).forEach((node, i) => {
                const path = `${root}.${section}[${i}]`;
                for (const key of ['detail_entity', 'expand_metrics'])
                    remove(node, path, key);
                if (section === 'devices' && Array.isArray(node.metrics) && !node.metrics.length)
                    remove(node, path, 'metrics');
                if (section === 'clients' && node.ap_map && !Object.keys(record(node.ap_map)).length)
                    remove(node, path, 'ap_map');
            });
        }
    });
    return { draft, changes };
}

function trackerPreview(entity, states, t) {
    const info = trackerInfo(entity, states);
    const protocol = info.radio === 'ax' ? 'Wi-Fi 6 (ax)' : info.radio;
    const rows = [['Hostname', info.hostname], ['Name', info.name], ['IP', info.ip], ['MAC', info.mac],
        ['AP MAC', info.ap], ['Wireless', info.network], ['Radio', protocol], ['Guest', info.guest]];
    return b `<section class="panel"><strong>${t('Detected automatically')}</strong>
    <p>${entity} · ${info.online === undefined ? t('Unknown') : b `<span class=${info.online ? 'online' : 'offline'}>● ${info.online ? 'Online' : 'Offline'}</span>`}</p>
    <table>${rows.map(([key, v]) => v ? b `<tr><td>${t(key)}</td><td>${v}</td></tr>` : A)}</table>
  </section>`;
}
class TrackerImport {
    chosen = new Set();
    query = '';
    online = true;
    guests = false;
    hideExisting = true;
    render(view, states, t, refresh, apply) {
        const nodes = [...buildings(view), ...items(view.clients).map(record)];
        const ids = new Set(nodes.map(idOf));
        const configured = new Set(nodes.flatMap(n => [n.tracker, ...[n.ap, n.ip_entity, n.mac_entity].map(s => typeof s === 'string' ? s : record(s).entity)]));
        const candidates = Object.entries(states).flatMap(([entity, state]) => {
            if (!entity.startsWith('device_tracker.') || !state ||
                !['ap_mac', 'essid', 'radio_proto'].some(k => Object.hasOwn(state.attributes, k)))
                return [];
            const info = trackerInfo(entity, states);
            const used = configured.has(entity) || ids.has(trackerId(entity));
            if ((used && this.hideExisting) || (this.online && info.online !== true) || (!this.guests && info.guest === 'true'))
                return [];
            const label = [info.name, info.ip, entity].filter(Boolean).join(' · ');
            return [{ entity, label, used }];
        }).sort((a, b) => a.label.localeCompare(b.label));
        const rows = candidates.filter(r => r.label.toLowerCase().includes(this.query.toLowerCase()));
        const available = rows.filter(r => !r.used);
        const selected = candidates.filter(r => !r.used && this.chosen.has(r.entity));
        const toggle = (key, label) => b `<label class="check">
      <input type="checkbox" .checked=${this[key]} @change=${() => { this[key] = !this[key]; refresh(); }}>${t(label)}</label>`;
        return b `<label>${t('Search')}<input type="search" .value=${this.query}
      @input=${(e) => { this.query = e.target.value; refresh(); }}></label>
      ${toggle('hideExisting', 'Hide configured devices')}${toggle('guests', 'Show guests')}${toggle('online', 'Connected only')}
      <div class="actions"><button @click=${() => { for (const r of available)
            this.chosen.add(r.entity); refresh(); }}>${t('Select all')}</button>
      <button @click=${() => { this.chosen.clear(); refresh(); }}>${t('Clear selection')}</button>
      <button ?disabled=${!selected.length} @click=${() => apply(selected.map(({ entity }) => ({ tracker: entity })))}>
        ${t('Import selection')} (${selected.length})</button></div>
      ${rows.length ? rows.map(r => b `<label class="check">
        <input type="checkbox" ?disabled=${r.used} .checked=${!r.used && this.chosen.has(r.entity)}
          @change=${() => { if (this.chosen.has(r.entity))
            this.chosen.delete(r.entity);
        else
            this.chosen.add(r.entity); refresh(); }}>
        ${r.label} ${r.used ? t('Existing ID') : A}</label>`) : t('No entries')}`;
    }
}

class Controls {
    data;
    ha;
    t;
    set;
    constructor(data, ha, t, set) {
        this.data = data;
        this.ha = ha;
        this.t = t;
        this.set = set;
    }
    input(path, label, type = 'text', onChange) {
        const parent = path.at(-1) === 'label' && path.at(-3) === 'metrics' ? at(this.data, path.slice(0, -1)) : undefined;
        const current = typeof parent === 'string' ? metricLabel(parent) : at(this.data, path);
        return b `<label>${this.t(label)}<input type=${type} ?required=${path.at(-1) === 'id'} .value=${str(current)}
      @change=${(event) => {
            const el = event.target;
            if (onChange) {
                const accepted = onChange(el.value.trim());
                if (accepted !== undefined)
                    el.value = accepted;
            }
            else
                this.set(path, el.value === '' ? undefined : type === 'number' ? el.valueAsNumber : el.value.trim());
        }}></label>`;
    }
    pick(label, selected, options, change, blank = true) {
        const all = [...options];
        if (selected && !all.some(([v]) => v === selected))
            all.unshift([selected, selected]);
        return b `<label>${this.t(label)}<select @change=${(e) => change(e.target.value)}>
      ${blank ? b `<option value="" .selected=${!selected}>—</option>` : A}
      ${all.map(([v, name]) => b `<option value=${v} .selected=${selected === v}>${name}</option>`)}
    </select></label>`;
    }
    toggle(path, label, fallback = true) {
        return b `<label class="check"><input type="checkbox" .checked=${Boolean(at(this.data, path) ?? fallback)}
      @change=${(e) => this.set(path, e.target.checked)}>${this.t(label)}</label>`;
    }
    entity(id, label, change, domain) {
        const picker = customElements.get('ha-selector') ? b `<ha-selector .hass=${this.ha}
      .selector=${{ entity: domain ? { domain } : {} }} .value=${id || undefined} .label=${this.t(label)}
      @value-changed=${(e) => { e.stopPropagation(); if ((e.detail.value ?? '') !== id)
            change(e.detail.value ?? ''); }}></ha-selector>`
            : b `<label>${this.t(label)}<input list="ib-entities" .value=${id}
        @change=${(e) => change(e.target.value.trim())}></label>`;
        return b `${picker}${id && !this.ha.states[id] ? b `<small class="warning">${this.t('Entity missing')}: ${id}</small>` : A}`;
    }
    icon(path) {
        if (!customElements.get('ha-selector'))
            return this.input(path, 'Icon');
        return b `<ha-selector .hass=${this.ha} .selector=${{ icon: {} }} .value=${str(at(this.data, path)) || undefined}
      .label=${this.t('Icon')} @value-changed=${(e) => {
            e.stopPropagation();
            if (str(e.detail.value) !== str(at(this.data, path)))
                this.set(path, str(e.detail.value) || undefined);
        }}></ha-selector>`;
    }
    values(path, label, suggestion) {
        const list = items(at(this.data, path)).map(str);
        const append = (v) => { if (v && !list.includes(v))
            this.set(path, [...list, v]); };
        return b `<fieldset><legend>${this.t(label)}</legend>
      ${list.map((v, i) => b `<button title=${this.t('Remove')} @click=${() => this.set(path, list.filter((_, n) => n !== i))}>${v} ×</button>`)}
      <label>${this.t('Add value')}<input @change=${(e) => { const el = e.target; append(el.value.trim()); el.value = ''; }}></label>
      ${suggestion && !list.includes(suggestion) ? b `<button @click=${() => append(suggestion)}>${this.t('Use current value')}: ${suggestion}</button>` : A}
    </fieldset>`;
    }
    source(path, label, kind = 'source', extras) {
        const raw = at(this.data, path), obj = typeof raw === 'string' ? { entity: raw } : record(raw);
        const id = str(obj.entity), attribute = str(obj.attribute);
        const binding = { entity: id, attribute: attribute || undefined };
        const reading = kind === 'metric' ? metricValue(binding, this.ha.states) : value(binding, this.ha.states);
        const update = (key, v) => {
            const next = { ...obj };
            if (key === 'attribute' && typeof raw === 'string' && suggestion)
                next.label = suggestion;
            if (v)
                next[key] = v;
            else
                delete next[key];
            this.set(path, next);
        };
        const attrs = Object.keys(this.ha.states[id]?.attributes ?? {});
        const automatic = obj.online === undefined && obj.offline === undefined;
        const online = kind === 'mapping' ? mapped({ ...binding, automatic, invert: obj.invert === true, online: items(obj.online).map(str), offline: items(obj.offline).map(str) }, this.ha.states) : undefined;
        const suggestion = kind === 'metric' ? metricLabel(id) : undefined;
        return b `<details><summary>${this.t(label)} <small>${id}</small>
      ${online === undefined ? A : b `<span class=${online ? 'online' : 'offline'}>●</span>`}</summary>
      ${this.entity(id, 'Entity', v => {
            if (!v && kind !== 'metric')
                this.set(path, undefined);
            else if (v && (kind === 'mapping' || kind === 'metric') && Object.keys(obj).every(k => k === 'entity'))
                this.set(path, v);
            else
                update('entity', v);
        })}
      ${this.pick('Attribute', attribute, attrs.map(a => [a, a]), v => update('attribute', v))}
      ${id ? b `<small>${this.t('Current value')}: ${reading ?? '—'}</small>` : A}
      ${kind === 'mapping' ? b `<p>${this.t('Status preview')}: ${online === undefined ? this.t('No status dot') : online ? '🟢 Online' : '🔴 Offline'}</p>` : A}
      ${kind === 'mapping' && id ? b `${this.toggle([...path, 'invert'], 'Invert status', false)}
        <details><summary>${this.t('Manual values')} · ${this.t(automatic ? 'Automatic' : 'Manual')}</summary>
        ${!automatic ? b `<button @click=${() => {
            const next = { ...obj };
            delete next.online;
            delete next.offline;
            this.set(path, next);
        }}>${this.t('Automatic')}</button>` : A}
        ${this.values([...path, 'online'], 'Online values', reading)}${this.values([...path, 'offline'], 'Offline values', reading)}</details>` : A}
      ${suggestion && !obj.label ? b `<button @click=${() => update('label', this.t(suggestion))}>${this.t('Label')}: ${this.t(suggestion)}</button>` : A}
      ${extras ?? A}
      ${raw !== undefined ? b `<button @click=${() => this.set(path, undefined)}>${this.t('Remove')}</button>` : A}
    </details>`;
    }
}

const german = {
    'nintendo-switch': 'Nintendo Switch', television: 'Fernseher', client: 'Endgerät',
    'Advanced settings': 'Erweiterte Einstellungen', 'Device tracker': 'Gerätetracker',
    'Use existing tracker': 'Vorhandenen Tracker übernehmen',
    'Add device tracker': 'Gerätetracker hinzufügen', 'Add manually': 'Manuell hinzufügen',
    'Detected automatically': 'Automatisch erkannt', 'Show offline WLAN devices': 'Offline-WLAN-Geräte anzeigen',
    'Use router status': 'Status vom Router übernehmen', 'Invert status': 'Status invertieren',
    Manual: 'Manuell', 'Manual values': 'Eigene Werte', 'Radio': 'WLAN-Standard', Guest: 'Gastgerät',
    'Import WLAN devices': 'WLAN-Geräte importieren', 'Hide configured devices': 'Bereits konfigurierte ausblenden',
    'Show guests': 'Gastgeräte anzeigen', 'Connected only': 'Nur verbundene Geräte anzeigen',
    'Import selection': 'Auswahl importieren', 'Select all': 'Alle auswählen', 'Clear selection': 'Auswahl aufheben',
    'Simplify configuration': 'Konfiguration vereinfachen', 'Nothing to simplify': 'Keine überflüssigen Felder gefunden',
    'Remove these fields from all views?': 'Diese Felder aus den aufgeführten Ansichten entfernen?',
    'Apply changes': 'Änderungen übernehmen', Temperature: 'Temperatur', Free: 'Frei', Uptime: 'Betriebszeit',
    'AP MAC address': 'MAC-Adresse des Access Points', 'AP MAC from entity': 'AP-MAC aus Entität',
    'Additional MAC addresses / BSSIDs': 'Weitere MAC-Adressen / BSSIDs',
    'Detected AP': 'Erkannter AP', 'Duplicate AP MAC': 'Doppelte AP-MAC', 'Manual AP overrides': 'Manuelle AP-Zuordnungen',
    'Device widths': 'Gerätebreiten', 'LAN devices': 'LAN-Geräte', 'WLAN devices': 'WLAN-Geräte', 'Reset widths': 'Standardbreiten wiederherstellen',
    'Show subnet in roof': 'Subnetz im Dach anzeigen',
    Animations: 'Animationen',
    General: 'Allgemein', Views: 'Ansichten', Building: 'Gebäude', Topology: 'Topologie', Floors: 'Stockwerke',
    Groups: 'Gruppen / Racks', Devices: 'Geräte', Connections: 'Verbindungen', Clients: 'Dynamische Clients',
    Mobiles: 'Mobilgeräte', Services: 'Dienste', Appearance: 'Darstellung', Network: 'Netzwerkübersicht',
    'Default view': 'Standardansicht', Tabs: 'Ansichtswechsel anzeigen', Language: 'Sprache', Automatic: 'Automatisch',
    'Display name (optional)': 'Anzeigename (optional)', 'Hostname / ID *': 'Hostname / ID *', Type: 'Typ',
    Icon: 'Symbol', Floor: 'Stockwerk', Parent: 'Übergeordnetes Gerät / Gruppe', Location: 'Standort',
    'Roof label': 'Dachbeschriftung', 'Internet label': 'Internetbeschriftung', Subnet: 'Subnetz',
    'Minimum height': 'Mindesthöhe', 'Wired spacing': 'LAN-Abstand', 'Wireless spacing': 'WLAN-Abstand',
    'Show addresses': 'Adressen anzeigen', 'Show status': 'Status anzeigen', 'Show connections': 'Verbindungen anzeigen',
    'Reset colors': 'Standardfarben', 'Static IP': 'Statische IP', 'Live IP': 'IP aus Entität',
    Attributes: 'Attribute', Attribute: 'Attribut', Entity: 'Entität',
    'Entity state': 'Entitätszustand', 'Current value': 'Aktueller Wert', 'Entity missing': 'Entität fehlt',
    'Not mapped': 'Nicht zugeordnet', 'Use current value': 'Aktuellen Wert übernehmen',
    'Online values': 'Online-Werte', 'Offline values': 'Offline-Werte', Metrics: 'Messwerte', Unit: 'Einheit',
    Label: 'Beschriftung', Presence: 'Anwesenheit', 'AP association': 'AP-Zuordnung', 'Observed AP': 'Beobachteter AP',
    'Unknown AP': 'Unbekannter AP', Unassigned: 'Nicht zugeordnet', Omit: 'Ausblenden', Containers: 'Container',
    'Name field': 'Namensfeld', 'Domain field': 'Domainfeld', Summary: 'Übersicht', 'Network label': 'Netzbeschriftung',
    Add: 'Hinzufügen', Remove: 'Entfernen', Duplicate: 'Duplizieren', Back: 'Zurück', Search: 'Suchen',
    'Move up': 'Nach oben', 'Move down': 'Nach unten', 'Add child': 'Untergerät hinzufügen',
    'Add connection': 'Verbindung hinzufügen', From: 'Von', To: 'Nach', Port: 'Port', Ports: 'Portbelegung',
    'View settings': 'Ansichtseinstellungen', 'Display settings': 'Anzeigeoptionen', 'Device template': 'Gerätevorlage',
    'Use HA device': 'HA-Gerät übernehmen', 'Device registry unavailable': 'Kein Geräteverzeichnis im Frontend verfügbar',
    'Review device': 'Gerät prüfen', 'Use entity': 'Entität übernehmen', 'Entity suggestions': 'Entitätsvorschläge',
    'New device': 'Neues Gerät', 'Addresses': 'Adressen', 'Duplicate address': 'Doppelte Adresse',
    'Outside subnet': 'Außerhalb des Subnetzes', 'Port or link conflict': 'Port- oder Verbindungskonflikt',
    'Validation': 'Konfiguration prüfen', 'No entries': 'Keine Einträge', 'No warnings': 'Keine Hinweise',
    'Last valid configuration remains in the preview': 'Die Vorschau zeigt die letzte gültige Konfiguration',
    'Delete item?': 'Eintrag löschen?', 'Delete and keep children': 'Löschen und Kinder verschieben',
    'Delete subtree': 'Mit Untergeräten löschen', Cancel: 'Abbrechen', Confirm: 'Bestätigen',
    'Linked cables and mappings will be removed': 'Zugehörige Kabel und Zuordnungen werden entfernt',
    'Move devices off this floor first': 'Zuerst Geräte und Gruppen auf ein anderes Stockwerk verschieben',
    'Apply device': 'Gerät übernehmen', 'Select a device': 'Gerät auswählen', 'Add value': 'Wert hinzufügen',
    'Linked entities': 'Zugehörige Entitäten', 'Add field': 'Feld hinzufügen', 'Add view': 'Ansicht hinzufügen',
    server: 'Server', router: 'Router', switch: 'Switch', 'access-point': 'Access Point', nas: 'NAS', ups: 'USV',
    camera: 'Kamera', phone: 'Smartphone', desktop: 'Desktop', service: 'Dienst', speaker: 'Lautsprecher',
    doorbell: 'Türklingel', laptop: 'Laptop', vm: 'VM', container: 'Container', custom: 'Benutzerdefiniert',
    'Home Assistant area': 'HA-Bereich', 'Source port': 'Quellport', 'Target port': 'Zielport',
    'Connected device': 'Verbundenes Gerät', 'Keep children at the previous location': 'Kinder am bisherigen Standort behalten',
    'Optional fallback when live IP is unavailable': 'Optionaler Ersatz bei fehlender Live-IP', 'Select': 'Auswählen',
    'IP address': 'IP-Adresse', 'No connection': 'Keine Verbindung', 'Device details': 'Gerätedetails',
    'Existing ID': 'ID bereits vorhanden', 'Custom type': 'Eigener Typ', 'Floor label': 'Stockwerksname',
    'Relocate': 'Verschieben', 'Order': 'Reihenfolge', 'Child services': 'Untergeordnete Dienste',
    'Area': 'Bereich', 'Model': 'Modell', 'Manufacturer': 'Hersteller', 'Unknown': 'Unbekannt',
    'View': 'Ansicht', 'Device': 'Gerät', 'Unset': 'Nicht gesetzt', 'Port conflict': 'Portkonflikt',
    'Edit': 'Bearbeiten', 'Group': 'Gruppe', 'Show': 'Anzeigen', 'Wireless': 'WLAN', 'Wired': 'LAN',
    'Set as Internet gateway': 'Als Internet-Gateway verwenden', 'Reset spacing': 'Standardabstände',
    'Connected to': 'Verbunden mit', 'Status preview': 'Statusvorschau', 'No status dot': 'Kein Statuspunkt',
    Throughput: 'Durchsatz', 'Active ports': 'Aktive Ports', Battery: 'Akkustand', Runtime: 'Laufzeit', Memory: 'Arbeitsspeicher',
    Storage: 'Speicherbelegung'
};
const english = { 'nintendo-switch': 'Nintendo Switch', television: 'Television', client: 'Client' };
const translator = (language) => (key) => (language?.toLowerCase().startsWith('de') ? german : english)[key] ?? key;

function networkPanel(view, states, t) {
    const rows = [], warnings = [];
    try {
        const parsed = parseCard({ views: [view] }).views[0];
        for (const id of parsed.config.entities)
            if (!states[id])
                warnings.push(`${t('Entity missing')}: ${id}`);
        if (parsed.layout === 'building') {
            const scene = resolve(parsed.config, states);
            const aps = accessPoints(parsed.config, states);
            for (const [mac, ids] of aps.duplicates)
                warnings.push(`${t('Duplicate AP MAC')}: ${mac} (${[...ids].join(', ')})`);
            for (const client of parsed.config.clients) {
                const key = value(client.ap, states);
                if (key && !aps.match(client))
                    warnings.push(`${t('Unknown AP')}: ${client.id} · ${key}`);
            }
            for (const d of scene.devices)
                rows.push({ id: d.id, address: d.address ?? '', place: d.parent ?? d.floor ?? '' });
        }
        else {
            const scene = resolveTopology(parsed.config, states);
            const visit = (node, parent) => {
                rows.push({ id: node.name, address: node.externalIp ?? node.labels.join(' · '), place: parent });
                node.children.forEach(child => visit(child, node.name));
            };
            [...scene.homes, ...scene.servers, ...scene.mobiles].forEach(n => visit(n, ''));
        }
    }
    catch (e) {
        warnings.push(String(e));
        for (const d of items(view.devices).map(record))
            rows.push({ id: idOf(d), address: str(d.ip), place: location(view, d) });
    }
    const seen = new Set();
    for (const { id, address } of rows) {
        if (!address)
            continue;
        if (seen.has(address))
            warnings.push(`${t('Duplicate address')}: ${address}`);
        seen.add(address);
        if (outsideSubnet(address, str(view.subnet)))
            warnings.push(`${t('Outside subnet')}: ${id} · ${address}`);
    }
    const conflict = linkConflict(view);
    if (conflict)
        warnings.push(`${t('Port or link conflict')}: ${conflict}`);
    const ports = items(view.connections).map(record).filter(c => c.source_port || c.target_port);
    return b `<h3>${t('Addresses')} <small>${view.subnet}</small></h3><div class="scroll"><table>
    <tr><th>IP</th><th>${t('Device')}</th><th>${t('Location')}</th></tr>
    ${rows.sort((a, b) => a.address.localeCompare(b.address, 'en', { numeric: true })).map(r => b `<tr><td>${r.address || '—'}</td><td>${r.id}</td><td>${r.place}</td></tr>`)}
    </table></div><h3>${t('Ports')}</h3>${ports.length ? ports.map(c => b `<p>${c.source} [${c.source_port ?? '—'}] ↔ ${c.target} [${c.target_port ?? '—'}]</p>`) : t('No entries')}
    <h3>${t('Validation')}</h3>${warnings.length ? warnings.map(w => b `<p class="warning">${w}</p>`) : t('No warnings')}`;
}

const editorStyles = i$6 `
  :host{display:block;color:var(--primary-text-color);font:inherit;--edge:var(--divider-color,#8885);--bg:var(--card-background-color,#fff)}
  *{box-sizing:border-box}header,.toolbar,.actions,.tile,.check{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .check,.panel,code{overflow-wrap:anywhere}
  header{margin:8px 0 16px}header strong{font-size:1.15em} h3{margin:14px 0 8px}small{color:var(--secondary-text-color);overflow-wrap:anywhere}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:8px;margin:12px 0}
  button,input,select{font:inherit;color:inherit;background:var(--bg);border:1px solid var(--edge);border-radius:8px;max-width:100%;padding:8px}
  button,select,summary{cursor:pointer}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--primary-color)}
  button:hover,.tile:focus-within{border-color:var(--primary-color)}button:disabled{opacity:.55}
  .tile{padding:12px;text-align:start;min-height:44px}.tile ha-icon{color:var(--primary-color)}.tile small{margin-inline-start:auto}
  label{display:grid;gap:3px;margin:8px 0;font-size:.92em}input,select{width:100%;min-width:0}input[type=checkbox]{width:auto}
  ha-selector{display:block;margin:8px 0}.check{margin:12px 0}fieldset,details,.panel{min-width:0;margin:10px 0;border:1px solid var(--edge);border-radius:10px;padding:10px}
  summary{font-weight:500;overflow-wrap:anywhere}summary small{font-weight:400}.row{display:flex;align-items:center;gap:4px;padding:3px 0}
  .row .entry{flex:1;min-width:0;text-align:start;overflow-wrap:anywhere}.row button{min-height:36px}.row[draggable=true]{cursor:grab}
  .warning,[role=alert]{color:var(--error-color,#b00020);overflow-wrap:anywhere}.online{color:#22a06b}.offline{color:#dc4545}
  table{width:100%;border-collapse:collapse;font-size:.9em}td,th{text-align:start;padding:5px;border-bottom:1px solid var(--edge);overflow-wrap:anywhere}
  .scroll{overflow:auto}.actions,.toolbar{margin:8px 0}.actions button:first-child{color:var(--primary-color)}
`;

// Templates suggest a label and unit; only the user selects an HA data source.
const metricTemplates = {
    router: [{ label: 'Throughput', unit: 'Mbit/s' }], switch: [{ label: 'Active ports' }],
    'access-point': [{ label: 'Clients' }], ups: [{ label: 'Battery', unit: '%' }, { label: 'Runtime', unit: 'min' }],
    server: [{ label: 'CPU', unit: '%' }, { label: 'Memory', unit: '%' }], vm: [{ label: 'CPU', unit: '%' }],
    container: [{ label: 'Memory', unit: '%' }], nas: [{ label: 'Storage', unit: '%' }], phone: [{ label: 'Battery', unit: '%' }]
};

const dialogs = new WeakMap();
function bridge(node) {
    let current = node;
    while (current) {
        if (current instanceof Element && current.localName === 'hui-dialog-edit-card') {
            let channel = dialogs.get(current);
            if (!channel) {
                channel = { listeners: new Set() };
                dialogs.set(current, channel);
            }
            return channel;
        }
        current = current instanceof ShadowRoot ? current.host : current.parentNode;
    }
}
function attachEditor(node, open) {
    const channel = bridge(node);
    if (!channel)
        return;
    channel.editor = open;
    function publish(selection) {
        if (!channel || channel.editor !== open)
            return;
        channel.selection = selection;
        for (const listener of channel.listeners)
            listener(selection);
    }
    return { publish, disconnect() {
            if (channel?.editor === open) {
                publish();
                delete channel.editor;
            }
        } };
}
function attachPreview(node, listener) {
    const channel = bridge(node);
    if (!channel)
        return;
    channel.listeners.add(listener);
    listener(channel.selection);
    return { open(selection) { channel.editor?.(selection); },
        disconnect() { channel.listeners.delete(listener); } };
}

const stubConfig = () => ({ type: 'custom:infraboard-card', views: [{ id: 'home', name: 'Home', layout: 'building', floors: ['Ground floor'] }] });
const sections = {
    trackers: ['Import WLAN devices', 'mdi:wifi-plus'], simplify: ['Simplify configuration', 'mdi:broom'],
    views: ['Views', 'mdi:view-dashboard'], settings: ['View settings', 'mdi:tune'], floors: ['Floors', 'mdi:layers'],
    groups: ['Groups', 'mdi:server'], devices: ['Devices', 'mdi:devices'], connections: ['Connections', 'mdi:lan-connect'],
    clients: ['Clients', 'mdi:wifi'], wan: ['WAN', 'mdi:web'], mobiles: ['Mobiles', 'mdi:cellphone'],
    network: ['Network', 'mdi:ip-network'], appearance: ['Appearance', 'mdi:palette'], general: ['General', 'mdi:cog']
};
const options = (values) => values.map(v => [idOf(v), labelOf(v) === idOf(v) ? idOf(v) : `${labelOf(v)} (${idOf(v)})`]);
class InfraBoardEditor extends i$3 {
    static styles = editorStyles;
    draft = stubConfig();
    ha = { states: {} };
    section = 'home';
    viewIndex = 0;
    selected;
    search = '';
    template = 'server';
    addressMode;
    error = '';
    pendingDelete = false;
    drag;
    importing = false;
    trackerImport = new TrackerImport();
    registryId = '';
    importEntity = '';
    importData = {};
    lastValid = '';
    previewLink;
    connectedCallback() {
        super.connectedCallback();
        this.previewLink = attachEditor(this, selection => this.openPreviewTarget(selection));
        this.requestUpdate();
    }
    disconnectedCallback() {
        this.previewLink?.disconnect();
        super.disconnectedCallback();
    }
    updated() {
        if (!this.previewLink || this.error)
            return;
        const editingView = this.selected?.length === 2 && this.selected[0] === 'views';
        const view = editingView ? idOf(at(this.draft, this.selected)) : idOf(this.view);
        const target = editingView ? 'settings' : this.selected?.slice(2).join('/') ?? this.section;
        this.previewLink.publish({ view, target });
    }
    async openPreviewTarget({ view, target, metric }) {
        if (this.error)
            return;
        const index = items(this.draft.views).findIndex(v => idOf(v) === view);
        if (index < 0)
            return;
        const [section, ...rest] = target.split('/');
        const path = ['views', index, section, ...rest.map((key, i) => i % 2 ? key : Number(key))];
        if (rest.length && at(this.draft, path) === undefined)
            return;
        this.viewIndex = index;
        this.nav(section, rest.length ? path : undefined);
        await this.updateComplete;
        const details = this.renderRoot.querySelector('details.metrics');
        if (metric && details)
            details.open = true;
        const anchor = metric && details ? details : this.renderRoot.querySelector('header');
        anchor?.scrollIntoView({ block: 'nearest' });
    }
    set hass(ha) { this.ha = ha; this.requestUpdate(); }
    setConfig(config) {
        const snapshot = JSON.stringify(config);
        if (snapshot === this.lastValid)
            return;
        this.draft = structuredClone(config);
        this.lastValid = snapshot;
        const initial = items(config.views).findIndex(v => idOf(v) === record(config.appearance).default_view);
        this.viewIndex = initial < 0 ? 0 : initial;
        this.error = '';
        this.nav('home');
        try {
            parseCard(config);
        }
        catch (e) {
            this.error = String(e);
        }
    }
    get viewPath() { return ['views', this.viewIndex]; }
    get view() { return record(at(this.draft, this.viewPath)); }
    get t() { return translator(str(record(this.draft.appearance).language) || this.ha.locale?.language || this.ha.language); }
    get controls() { return new Controls(this.draft, this.ha, this.t, (p, v) => this.set(p, v)); }
    nav(section, path) {
        this.section = section;
        this.selected = path;
        this.pendingDelete = false;
        this.importing = false;
        this.addressMode = undefined;
        this.search = '';
        this.requestUpdate();
    }
    edit(fn) {
        const next = structuredClone(this.draft);
        try {
            fn(next);
            this.draft = next;
            parseCard(next);
            for (const v of items(next.views)) {
                const conflict = linkConflict(record(v));
                if (conflict)
                    throw new Error(`${this.t('Port or link conflict')}: ${conflict}`);
            }
            this.error = '';
            this.lastValid = JSON.stringify(next);
            this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: structuredClone(next) }, bubbles: true, composed: true }));
        }
        catch (e) {
            this.error = e instanceof Error ? e.message : String(e);
        }
        this.requestUpdate();
    }
    set(path, value) { this.edit(d => write(d, path, value)); }
    listPath() { return this.section === 'views' ? ['views'] : [...this.viewPath, this.section]; }
    add(path, item) {
        const index = items(at(this.draft, path)).length;
        this.nav(this.section, [...path, index]);
        this.set(this.selected, item);
    }
    newItem(kind, parent) {
        const floor = idOf(items(this.view.floors)[0]);
        switch (kind) {
            case 'views': return { id: '', layout: 'building', floors: ['Ground floor'] };
            case 'connections': return { source: parent ?? '', target: '', type: 'lan' };
            case 'groups': return { id: '', floor };
            case 'devices': return this.view.layout === 'topology' ? { id: '', type: 'server' } :
                { id: '', type: parent ? 'service' : this.template, ...(parent ? { parent } : { floor }) };
            case 'mobiles': return { id: '' };
            case 'clients': return {};
            default: return { id: '' };
        }
    }
    button(label, fn, icon) {
        return b `<button type="button" @click=${fn}>${icon ? b `<ha-icon .icon=${icon}></ha-icon>` : A}${this.t(label)}</button>`;
    }
    selectView() {
        return this.controls.pick('View', String(this.viewIndex), items(this.draft.views).map((v, i) => [String(i), labelOf(v) || '—']), s => { this.viewIndex = Number(s); this.nav('home'); }, false);
    }
    home() {
        const keys = this.view.layout === 'topology' ? ['settings', 'devices', 'mobiles'] :
            ['settings', 'floors', 'groups', 'devices', 'connections', 'clients', 'wan'];
        return b `${this.selectView()}<div class="grid">${[...keys, 'network', 'appearance', 'views', 'general', 'simplify'].map(key => {
            const [name, icon] = sections[key];
            return b `<button class="tile" @click=${() => this.nav(key)}><ha-icon .icon=${icon}></ha-icon>
        ${this.t(name)} <small>${Array.isArray(this.view[key]) ? items(this.view[key]).length : ''}</small></button>`;
        })}</div>`;
    }
    reorder(path, index) {
        const listPath = path.slice(0, -1), from = Number(path.at(-1)), list = [...items(at(this.draft, listPath))];
        if (index < 0 || index >= list.length || index === from)
            return;
        const selectedView = items(this.draft.views)[this.viewIndex];
        list.splice(index, 0, list.splice(from, 1)[0]);
        if (listPath.length === 1 && listPath[0] === 'views')
            this.viewIndex = list.indexOf(selectedView);
        this.set(listPath, list);
    }
    drop(target, locationKey) {
        const from = this.drag;
        this.drag = undefined;
        if (!from)
            return;
        if (locationKey) {
            const dest = idOf(at(this.draft, target));
            if (from.at(-2) === 'groups' && locationKey === 'parent' && target.at(-2) !== 'groups')
                return;
            this.edit(d => place(record(at(d, this.viewPath)), record(at(d, from)), locationKey, dest));
        }
        else if (JSON.stringify(from.slice(0, -1)) === JSON.stringify(target.slice(0, -1))) {
            this.reorder(from, Number(target.at(-1)));
        }
    }
    itemRow(path, label, icon, open, relocation = false, status) {
        return b `<div class="row" draggable="true" @dragstart=${(e) => {
            this.drag = path;
            e.dataTransfer?.setData('text/plain', label);
        }} @dragend=${() => { this.drag = undefined; }} @dragover=${(e) => e.preventDefault()}
      @drop=${(e) => { e.preventDefault(); e.stopPropagation(); this.drop(path, relocation ? 'parent' : undefined); }}>
      <button class="entry" @click=${open}><ha-icon .icon=${icon}></ha-icon> ${label || this.t('New device')}
        ${status === undefined ? A : b `<span class=${status ? 'online' : 'offline'}>●</span>`}</button>
      ${relocation ? A : b `<button title=${this.t('Move up')} @click=${() => this.reorder(path, Number(path.at(-1)) - 1)}>↑</button>
        <button title=${this.t('Move down')} @click=${() => this.reorder(path, Number(path.at(-1)) + 1)}>↓</button>`}</div>`;
    }
    deviceTree() {
        const view = this.view, nodes = buildings(view), floors = items(view.floors);
        const visible = new Set();
        for (const node of nodes) {
            if (!`${this.deviceLabel(node)} ${idOf(node)} ${node.tracker ?? ''}`.toLowerCase().includes(this.search.toLowerCase()))
                continue;
            let n = node;
            while (n && !visible.has(n)) {
                visible.add(n);
                n = n.parent ? nodes.find(p => p.id === n.parent) : undefined;
            }
        }
        const visited = new Set();
        const tree = (n) => {
            visited.add(n);
            const group = items(view.groups).includes(n), section = group ? 'groups' : 'devices';
            const path = [...this.viewPath, section, items(view[section]).indexOf(n)];
            const status = this.status(n);
            return b `${this.itemRow(path, this.deviceLabel(n), str(n.icon) || icons[str(n.type)] || 'mdi:server', () => this.nav(section, path), true, status)}
        <div style="padding-inline-start:12px">${nodes.filter(c => c.parent && c.parent === n.id && visible.has(c) && !visited.has(c)).map(tree)}</div>`;
        };
        return b `${floors.map((f, i) => b `<section class="panel" @dragover=${(e) => e.preventDefault()}
      @drop=${(e) => { e.preventDefault(); this.drop([...this.viewPath, 'floors', i], 'floor'); }}>
      <strong>${labelOf(f)}</strong>${nodes.filter(n => !n.parent && n.floor === idOf(f) && visible.has(n)).map(tree)}</section>`)}
      ${nodes.filter(n => !visited.has(n) && visible.has(n)).map(n => visited.has(n) ? A : tree(n))}`;
    }
    deviceLabel(n) {
        return n.tracker && !n.name ? trackerInfo(str(n.tracker), this.ha.states).name ?? idOf(n) : labelOf(n);
    }
    status(n) {
        try {
            return mapped(bindings().mapping(n.status ?? n.tracker, 'status'), this.ha.states);
        }
        catch {
            return undefined;
        }
    }
    listing() {
        const path = this.listPath(), list = items(at(this.draft, path));
        const physical = this.section === 'devices' && this.view.layout === 'building';
        const name = (v) => {
            const c = record(v);
            if (c.tracker)
                return this.deviceLabel(c);
            return this.section === 'connections' ? `${c.source || '…'} → ${c.target || '…'} · ${c.poe ? 'LAN (PoE)' : c.type}` : labelOf(v);
        };
        const row = (v, i) => this.itemRow([...path, i], name(v), icons[str(record(v).type)] ?? sections[this.section][1], () => this.nav(this.section, [...path, i]), false, this.section === 'clients' ? this.status(record(v)) : undefined);
        const matches = (v) => name(v).toLowerCase().includes(this.search.toLowerCase());
        const sources = new Set(list.map(c => str(record(c).source)));
        return b `${this.section === 'clients' ? this.controls.entity('', 'Add device tracker', entity => {
            if (entity)
                this.add(path, { tracker: entity });
        }, 'device_tracker') : A}<div class="toolbar">
      ${physical ? this.controls.pick('Device template', this.template, Object.keys(icons).concat('custom').map(k => [k, this.t(k)]), v => { this.template = v; this.requestUpdate(); }, false) : A}
      ${this.button(this.section === 'clients' ? 'Add manually' : 'Add', () => this.add(path, this.newItem(this.section)), 'mdi:plus')}
      ${this.section === 'clients' ? this.button('Import WLAN devices', () => { this.trackerImport = new TrackerImport(); this.nav('trackers'); }, 'mdi:wifi-plus') : A}
      ${physical ? this.button('Use HA device', () => {
            this.importing = true;
            this.registryId = '';
            this.importEntity = '';
            this.importData = this.newItem('devices');
            this.requestUpdate();
        }) : A}
      </div><label>${this.t('Search')}<input type="search" .value=${this.search} @input=${(e) => { this.search = e.target.value; this.requestUpdate(); }}></label>
      ${physical ? this.deviceTree() : this.section === 'connections' ? [...sources].map(s => b `<section><h3>${s}</h3>
        ${list.map((v, i) => str(record(v).source) === s && matches(v) ? row(v, i) : A)}</section>`) :
            list.map((v, i) => matches(v) ? row(v, i) : A)}
      ${!list.length ? b `<small>${this.t('No entries')}</small>` : A}`;
    }
    registry() {
        const registry = Object.values(this.ha.devices ?? {});
        const device = registry.find(d => d.id === this.registryId);
        const linked = Object.entries(this.ha.entities ?? {}).filter(([, e]) => e.device_id === device?.id && device);
        const name = device?.name_by_user || device?.name || str(this.ha.states[this.importEntity]?.attributes.friendly_name);
        const form = new Controls(this.importData, this.ha, this.t, (p, v) => { write(this.importData, p, v); this.requestUpdate(); });
        const chooseEntity = (id) => { this.importEntity = id; this.requestUpdate(); };
        const setBinding = (field) => {
            if (field === 'metrics')
                this.importData.metrics = [...items(this.importData.metrics), { entity: this.importEntity }];
            else
                this.importData[field] = { entity: this.importEntity };
            this.requestUpdate();
        };
        return b `<h3>${this.t('Review device')}</h3>
      ${registry.length ? this.controls.pick('Select a device', this.registryId, registry.map(d => [d.id, d.name_by_user || d.name || d.id]), v => { this.registryId = v; this.importEntity = ''; this.importData = this.newItem('devices'); this.requestUpdate(); }) : this.t('Device registry unavailable')}
      ${device ? b `<p>${[device.manufacturer, device.model, this.ha.areas?.[device.area_id ?? '']?.name].filter(Boolean).join(' · ')}</p>` : A}
      ${linked.length ? form.pick('Linked entities', this.importEntity, linked.map(([id]) => [id, id]), chooseEntity)
            : form.entity(this.importEntity, 'Use entity', chooseEntity)}
      ${this.importEntity ? b `<div class="actions">${[['status', 'Status'], ['ip_entity', 'Live IP'], ['metrics', 'Metrics']]
            .map(([k, l]) => this.button(l, () => setBinding(k)))}</div>` : A}
      ${form.input(['id'], 'Hostname / ID *')}${form.input(['name'], 'Display name (optional)')}
      ${name ? b `<button @click=${() => { this.importData.name = name; this.requestUpdate(); }}>${name}</button>` : A}
      ${form.pick('Floor', str(this.importData.floor), options(items(this.view.floors)), v => { this.importData.floor = v; this.requestUpdate(); })}
      ${this.importData.status ? form.source(['status'], 'Status', 'mapping') : A}
      ${this.importData.ip_entity ? form.source(['ip_entity'], 'Live IP') : A}
      ${items(this.importData.metrics).map((_, i) => form.source(['metrics', i], 'Metrics', 'metric', b `
        ${form.input(['metrics', i, 'label'], 'Label')}${form.input(['metrics', i, 'unit'], 'Unit')}`))}
      <div class="actions"><button ?disabled=${(!device && !this.importEntity) || !this.importData.id} @click=${() => {
            this.add(this.listPath(), structuredClone(this.importData));
        }}>${this.t('Apply device')}</button>${this.button('Cancel', () => this.nav('devices'))}</div>`;
    }
    general() {
        const p = ['appearance'], app = record(this.draft.appearance), c = this.controls;
        return b `${c.pick('Default view', str(app.default_view), options(items(this.draft.views)), v => this.set([...p, 'default_view'], v || undefined))}
      ${c.toggle([...p, 'tabs'], 'Tabs')}
      ${c.toggle([...p, 'animations'], 'Animations')}
      ${c.pick('Language', str(app.language), [['', 'Auto'], ['en', 'English'], ['de', 'Deutsch']], v => this.set([...p, 'language'], v || undefined), false)}`;
    }
    appearance() {
        const c = this.controls, path = this.viewPath, colors = record(record(this.draft.appearance).colors);
        return b `${this.view.layout === 'building' ? b `
      <fieldset><legend>${this.t('Device widths')}</legend>
        ${Object.keys(deviceWidths).map(key => {
            const { initial, min, max } = deviceWidths[key];
            const value = Number(this.view[key] ?? initial);
            return b `<label>${this.t(key === 'lan_width' ? 'LAN devices' : 'WLAN devices')}: ${value}
            <input type="range" min=${min} max=${max} step="10" .value=${String(value)}
              @input=${(e) => this.set([...path, key], e.target.valueAsNumber)}>
          </label>`;
        })}
        ${this.button('Reset widths', () => this.edit(d => {
            const view = record(at(d, path));
            delete view.lan_width;
            delete view.wlan_width;
        }))}
      </fieldset>
      ${c.toggle([...path, 'show_offline_clients'], 'Show offline WLAN devices', false)}
      ${c.toggle([...path, 'show_address'], 'Show addresses')}
      ${c.toggle([...path, 'show_subnet'], 'Show subnet in roof')}
      ${c.toggle([...path, 'show_status'], 'Show status')}${c.toggle([...path, 'show_connections'], 'Show connections')}` : A}
      ${c.input(['appearance', 'internet_label'], 'Internet label')}
      <div class="grid">${Object.entries(defaultColors).map(([key, fallback]) => b `<label>${key.toUpperCase()}
        <input type="color" .value=${str(colors[key]) || fallback} @change=${(e) => this.set(['appearance', 'colors', key], e.target.value)}></label>`)}</div>
      ${this.button('Reset colors', () => this.set(['appearance', 'colors'], undefined))}`;
    }
    identity(path, label = 'Display name (optional)') {
        const c = this.controls;
        return b `${c.input([...path, 'id'], 'Hostname / ID *', 'text', v => {
            this.edit(d => rename(d, path, v));
            return idOf(at(this.draft, path));
        })}
      ${c.input([...path, 'name'], label)}`;
    }
    settings(path) {
        const view = record(at(this.draft, path)), c = this.controls;
        return b `${this.identity(path)}
      ${c.pick('Type', str(view.layout), [['building', this.t('Building')], ['topology', this.t('Topology')]], v => this.set([...path, 'layout'], v), false)}
      ${c.icon([...path, 'icon'])}
      ${view.layout === 'building' ? b `${c.input([...path, 'title'], 'Roof label')}${c.input([...path, 'subnet'], 'Subnet')}` : A}`;
    }
    placement(path, group) {
        const node = record(at(this.draft, path)), view = this.view, exclusions = descendants(view, idOf(node));
        const parents = (group ? items(view.groups) : buildings(view)).filter(v => !exclusions.has(idOf(v)));
        const choices = [...options(items(view.floors)).map(([id, label]) => [`floor:${id}`, `${this.t('Floor')} · ${label}`]),
            ...options(parents).map(([id, label]) => [`parent:${id}`, `${this.t('Parent')} · ${label}`])];
        return this.controls.pick('Location', node.parent ? `parent:${node.parent}` : `floor:${node.floor ?? ''}`, choices, v => {
            const key = v.startsWith('parent:') ? 'parent' : 'floor';
            this.edit(d => place(record(at(d, this.viewPath)), record(at(d, path)), key, v.slice(key.length + 1)));
        }, false);
    }
    connection(path) {
        const c = this.controls, node = record(at(this.draft, path)), devices = options(items(this.view.devices));
        return b `${c.pick('From', str(node.source), devices.filter(([v]) => v !== node.target), v => this.set([...path, 'source'], v))}
      ${c.input([...path, 'source_port'], 'Source port')}
      ${c.pick('To', str(node.target), devices.filter(([v]) => v !== node.source), v => this.set([...path, 'target'], v))}
      ${c.input([...path, 'target_port'], 'Target port')}
      ${c.pick('Type', node.poe ? 'poe' : str(node.type), [['lan', 'LAN'], ['poe', 'LAN (PoE)'], ['wlan', 'WLAN']], v => this.edit(d => {
            const link = record(at(d, path));
            link.type = v === 'poe' ? 'lan' : v;
            if (v === 'poe')
                link.poe = true;
            else
                delete link.poe;
        }), false)}`;
    }
    metrics(path) {
        const c = this.controls, list = items(at(this.draft, path));
        const type = str(record(at(this.draft, path.slice(0, -1))).type);
        return b `<details class="metrics"><summary>${this.t('Metrics')} (${list.length})</summary>${list.map((v, i) => {
            const p = [...path, i];
            const label = typeof v === 'string' ? metricLabel(v) : str(record(v).label);
            return b `<div draggable="true" @dragstart=${(e) => { this.drag = p; e.dataTransfer?.setData('text/plain', String(i)); }}
        @dragover=${(e) => e.preventDefault()} @drop=${(e) => { e.preventDefault(); this.drop(p); }}
        @dragend=${() => { this.drag = undefined; }}>
        ${c.source(p, label || 'Entity', 'metric', b `${c.input([...p, 'label'], 'Label')}${c.input([...p, 'unit'], 'Unit')}
          ${this.button('Move up', () => this.reorder(p, i - 1))}${this.button('Move down', () => this.reorder(p, i + 1))}`)}</div>`;
        })}<div class="actions">${this.button('Add', () => this.set(path, [...list, { entity: '' }]))}
      ${(metricTemplates[type] ?? []).map(m => this.button(m.label, () => this.set(path, [...list, { ...m, label: this.t(m.label), entity: '' }])))}
      </div></details>`;
    }
    trackerField(path) {
        const n = record(at(this.draft, path));
        const tracker = str(n.tracker);
        const selectTracker = (entity) => {
            this.addressMode = undefined;
            this.edit(d => {
                const node = record(at(d, path));
                if (tracker && !node.id)
                    node.id = idOf(n);
                if (entity) {
                    if (!node.id && (this.view.layout === 'topology' || path.at(-2) !== 'clients'))
                        node.id = trackerId(entity);
                    node.tracker = entity;
                }
                else
                    delete node.tracker;
            });
        };
        const ap = record(n.ap);
        const legacy = str(ap.entity);
        const canConvert = !tracker && path.at(-2) === 'clients' && legacy.startsWith('device_tracker.') &&
            ap.attribute === 'ap_mac' && Object.keys(ap).length === 2;
        return b `${this.controls.entity(tracker, 'Device tracker', selectTracker, 'device_tracker')}
      ${canConvert ? this.button('Use existing tracker', () => this.edit(d => {
            const node = record(at(d, path)), ip = record(node.ip_entity);
            node.tracker = legacy;
            delete node.ap;
            if (ip.entity === legacy && ip.attribute === 'ip' && Object.keys(ip).length === 2)
                delete node.ip_entity;
            if (node.ap_map && !Object.keys(record(node.ap_map)).length)
                delete node.ap_map;
        })) : A}
      ${tracker ? trackerPreview(tracker, this.ha.states, this.t) : A}`;
    }
    device(path, client = false) {
        const raw = record(at(this.draft, path)), c = this.controls;
        const n = { ...raw, id: idOf(raw), type: raw.type ?? 'client' };
        const tracker = str(n.tracker);
        const types = Object.keys(icons).concat('custom');
        const isCustom = !types.includes(str(n.type)) || n.type === 'custom';
        const links = items(this.view.connections).map(record).filter(link => link.source === n.id || link.target === n.id);
        const linked = () => {
            const id = idOf(n);
            this.nav('connections');
            this.add(this.listPath(), this.newItem('connections', id));
        };
        const overrides = b `${this.address(path)}
      ${!client && n.type === 'access-point' ? b `<section class="panel">
        ${c.input([...path, 'mac'], 'AP MAC address')}
        ${c.source([...path, 'mac_entity'], 'AP MAC from entity')}
        ${c.values([...path, 'macs'], 'Additional MAC addresses / BSSIDs')}
        ${this.apPreview(idOf(n), false)}
      </section>` : A}
      ${c.input([...path, 'domain'], 'Domain')}${c.source([...path, 'status'], 'Status', 'mapping')}
      ${client ? this.roaming(path) : A}`;
        return b `${this.trackerField(path)}
      ${tracker ? b `${client ? this.apPreview(idOf(n), true) : A}
        ${c.input([...path, 'name'], 'Display name (optional)')}` : this.identity(path)}
      ${c.pick('Type', isCustom ? 'custom' : str(n.type), types.filter(v => !client || v !== 'access-point').map(v => [v, this.t(v)]), v => this.set([...path, 'type'], v), false)}
      ${isCustom ? c.input([...path, 'type'], 'Custom type') : A}
      ${!client ? this.placement(path, false) : A}${c.icon([...path, 'icon'])}
      ${tracker ? b `<details><summary>${this.t('Advanced settings')} · IP: ${this.t(n.ip || n.ip_entity ? 'Manual' : 'Automatic')}
        · Status: ${this.t(n.status ? 'Manual' : 'Automatic')}${client ? b ` · AP: ${this.t(n.ap ? 'Manual' : 'Automatic')}` : A}</summary>
        <label>Hostname / ID<input .value=${idOf(n)} @change=${(e) => this.edit(d => rename(d, path, e.target.value.trim()))}></label>
        ${overrides}</details>` : overrides}
      ${this.metrics([...path, 'metrics'])}
      ${n.type === 'router' && n.id && !client ? this.button('Set as Internet gateway', () => this.set([...this.viewPath, 'wan'], { ...record(this.view.wan), type: 'copper', source: n.id })) : A}
      ${client ? A : b `<p>${this.t('Connections')}: ${links.map(l => l.source === n.id ? l.target : l.source).join(', ') || '—'}</p>
        ${n.id ? c.pick('Connected to', '', options(items(this.view.devices).filter(v => idOf(v) !== n.id &&
            !links.some(l => l.source === idOf(v) || l.target === idOf(v)))), v => {
            if (v)
                this.set([...this.viewPath, 'connections'], [...items(this.view.connections), { source: v, target: idOf(n), type: 'lan' }]);
        }) : A}
        <div class="actions"><button ?disabled=${!n.id} @click=${linked}>${this.t('Add connection')}</button>
        <button ?disabled=${!n.id} @click=${() => this.add(this.listPath(), this.newItem('devices', idOf(n)))}>${this.t('Add child')}</button></div>`}`;
    }
    address(path) {
        const node = record(at(this.draft, path)), c = this.controls;
        const mode = this.addressMode ?? (node.ip_entity ? 'entity' : node.ip ? 'static' : 'none');
        return b `${c.pick('IP address', mode, [['none', this.t(node.tracker ? 'Automatic' : 'Unset')], ['static', this.t('Static IP')], ['entity', this.t('Live IP')]], v => {
            this.addressMode = v;
            this.edit(d => {
                const n = record(at(d, path));
                if (v !== 'entity')
                    delete n.ip_entity;
                if (v === 'none')
                    delete n.ip;
            });
        }, false)}
      ${mode === 'entity' ? c.source([...path, 'ip_entity'], 'Live IP') : A}
      ${mode !== 'none' ? c.input([...path, 'ip'], mode === 'entity' ? 'Optional fallback when live IP is unavailable' : 'Static IP') : A}`;
    }
    apPreview(id, client) {
        if (!id)
            return A;
        let view;
        try {
            view = parseConfig({ views: [this.view] });
        }
        catch {
            return A;
        } // Incomplete drafts already show a validation error.
        const aps = accessPoints(view, this.ha.states);
        if (!client)
            return aps.duplicates.filter(([, ids]) => ids.has(id)).map(([mac, ids]) => b `<p class="warning">${this.t('Duplicate AP MAC')}: ${mac} (${[...ids].join(', ')})</p>`);
        const entry = view.clients.find(c => c.id === id);
        const ap = entry && aps.match(entry);
        const floor = ap && view.floors.find(f => f.id === ap.floor);
        return b `<p>${this.t('Detected AP')}: <strong>${ap?.name ?? this.t('Not mapped')}</strong>
      ${floor ? b ` · ${this.t('Floor')}: ${floor.label}` : A}</p>`;
    }
    roaming(path) {
        const c = this.controls, n = record(at(this.draft, path)), map = record(n.ap_map);
        const aps = options(items(this.view.devices).filter(v => record(v).type === 'access-point'));
        return b `${c.source([...path, 'ap'], 'AP association')}${n.tracker ? A : this.apPreview(idOf(n), true)}
      ${c.source([...path, 'presence'], 'Presence', 'mapping')}
      <details ?open=${Object.keys(map).length > 0}><summary>${this.t('Manual AP overrides')}</summary>
      ${Object.entries(map).map(([key, v]) => b `${c.pick(key, str(v), aps, ap => this.set([...path, 'ap_map', key], ap))}
        ${this.button('Remove', () => this.set([...path, 'ap_map', key], undefined))}`)}
        <label>${this.t('Observed AP')}<input @change=${(e) => {
            const el = e.target, key = el.value.trim();
            if (key && !Object.hasOwn(map, key))
                this.set([...path, 'ap_map', key], aps[0]?.[0] ?? '');
            el.value = '';
        }}></label></details>
      ${c.pick('Unknown AP', str(this.view.unknown_ap) || 'unassigned', [['unassigned', this.t('Unassigned')], ['omit', this.t('Omit')]], v => this.set([...this.viewPath, 'unknown_ap'], v), false)}`;
    }
    topology(path, kind) {
        const n = record(at(this.draft, path)), c = this.controls, kids = items(n.children);
        return b `${this.trackerField(path)}${this.identity(path)}${kind === 'devices' ? c.pick('Type', str(n.type), [['building', this.t('Building')], ['server', this.t('server')]], v => this.set([...path, 'type'], v), false) : A}
      ${['icon', 'hostname', 'ip', 'domain', 'subnet'].map((key, i) => c.input([...path, key], ['Icon', 'Hostname', 'Static IP', 'Domain', 'Subnet'][i]))}
      ${c.source([...path, 'ip_entity'], 'Live IP')}${c.source([...path, 'status'], 'Status', 'mapping')}
      ${c.values([...path, 'summary'], 'Summary')}${kind === 'mobiles' ? b `${c.source([...path, 'presence'], 'Presence', 'mapping')}
        ${c.source([...path, 'network'], 'Network label')}` : A}
      ${c.source([...path, 'containers'], 'Containers', 'containers', b `${c.input([...path, 'containers', 'name_key'], 'Name field')}
        ${c.input([...path, 'containers', 'domain_key'], 'Domain field')}`)}
      <h3>${this.t('Child services')}</h3>${kids.map((k, i) => this.itemRow([...path, 'children', i], labelOf(k), 'mdi:cube-outline', () => this.nav(this.section, [...path, 'children', i])))}
      ${this.button('Add child', () => this.add([...path, 'children'], { id: '' }))}`;
    }
    wan() {
        const p = [...this.viewPath, 'wan'], n = record(this.view.wan), c = this.controls;
        return b `${c.pick('From', str(n.source), options(items(this.view.devices)), v => this.set(p, v ? { ...n, type: 'copper', source: v } : undefined))}
      ${n.source ? b `${c.input([...p, 'label'], 'Label')}
        ${c.toggle([...p, 'inherit_status'], 'Use router status', false)}
        ${n.inherit_status ? A : c.source([...p, 'status'], 'Status', 'mapping')}` : A}`;
    }
    duplicate(path) {
        const original = at(this.draft, path);
        const copy = typeof original === 'string' ? { id: original } : structuredClone(record(original));
        const peers = items(at(this.draft, path.slice(0, -1)));
        const occupied = new Set([...peers, ...buildings(this.view), ...items(this.view.clients)].map(idOf));
        let id = `${idOf(copy) || 'device'}-copy`;
        while (occupied.has(id))
            id += '-copy';
        copy.id = id;
        this.add(path.slice(0, -1), copy);
    }
    deleteItem(path, cascade) {
        const kind = String(path.at(-2)), node = at(this.draft, path);
        if (kind === 'floors' && buildings(this.view).some(d => location(this.view, d) === idOf(node))) {
            this.error = this.t('Move devices off this floor first');
            this.pendingDelete = false;
            this.requestUpdate();
            return;
        }
        const parent = kind === 'children' ? path.slice(0, -2) : undefined;
        this.nav(this.section, parent);
        this.edit(d => {
            const view = record(at(d, this.viewPath));
            if (view.layout === 'building' && ['devices', 'groups'].includes(kind) && idOf(node))
                removeNode(view, record(at(d, path)), cascade);
            else {
                if (kind === 'views' && record(d.appearance).default_view === idOf(node))
                    delete record(d.appearance).default_view;
                write(d, path, undefined);
            }
        });
        this.viewIndex = Math.max(0, Math.min(this.viewIndex, items(this.draft.views).length - 1));
    }
    detail(path) {
        const kind = String(path.at(-2)), n = at(this.draft, path); this.controls;
        let fields;
        switch (kind) {
            case 'views':
                fields = this.settings(path);
                break;
            case 'floors': {
                const floor = typeof n === 'string' ? { id: n } : record(n);
                const field = (key, label, type = 'text') => b `<label>${this.t(label)}<input type=${type} .value=${str(floor[key])}
          @change=${(e) => {
                    const v = e.target.value, obj = { ...floor };
                    if (v)
                        obj[key] = type === 'number' ? Number(v) : v;
                    else
                        delete obj[key];
                    this.set(path, obj);
                }}></label>`;
                fields = b `<label>ID *<input .value=${idOf(n)} @change=${(e) => this.edit(d => rename(d, path, e.target.value.trim()))}></label>
          ${field('label', 'Floor label')}${field('min_height', 'Minimum height', 'number')}
          ${field('lan_gap', 'Wired spacing', 'number')}${field('wlan_gap', 'Wireless spacing', 'number')}
          ${this.button('Reset spacing', () => { const copy = { ...floor }; delete copy.lan_gap; delete copy.wlan_gap; delete copy.min_height; this.set(path, copy); })}`;
                break;
            }
            case 'groups':
                fields = b `${this.identity(path)}${this.placement(path, true)}`;
                break;
            case 'connections':
                fields = this.connection(path);
                break;
            case 'clients':
                fields = this.device(path, true);
                break;
            default: fields = this.view.layout === 'topology' ? this.topology(path, kind) : this.device(path);
        }
        const hasChildren = idOf(n) && buildings(this.view).some(child => child.parent === idOf(n));
        return b `${fields}<div class="actions">${kind === 'connections' ? A : this.button('Duplicate', () => this.duplicate(path))}
      <button ?disabled=${kind === 'views' && items(this.draft.views).length < 2} @click=${() => { this.pendingDelete = true; this.requestUpdate(); }}>${this.t('Remove')}</button></div>
      ${this.pendingDelete ? b `<section class="panel"><strong>${this.t('Delete item?')}</strong><p>${this.t('Linked cables and mappings will be removed')}</p>
        ${this.button(hasChildren ? 'Delete and keep children' : 'Confirm', () => this.deleteItem(path, false))}
        ${hasChildren ? this.button('Delete subtree', () => this.deleteItem(path, true)) : A}
        ${this.button('Cancel', () => { this.pendingDelete = false; this.requestUpdate(); })}</section>` : A}`;
    }
    back() {
        if (this.section === 'trackers')
            return this.nav('clients');
        if (this.selected?.at(-2) === 'children')
            this.nav(this.section, this.selected.slice(0, -2));
        else
            this.nav(this.selected || this.importing ? this.section : 'home');
    }
    render() {
        let body;
        if (this.selected)
            body = i$1(JSON.stringify(this.selected), this.detail(this.selected));
        else if (this.importing)
            body = this.registry();
        else
            switch (this.section) {
                case 'trackers':
                    body = this.trackerImport.render(this.view, this.ha.states, this.t, () => this.requestUpdate(), clients => {
                        this.set([...this.viewPath, 'clients'], [...items(this.view.clients), ...clients]);
                        this.nav('clients');
                    });
                    break;
                case 'simplify': {
                    const { draft, changes } = simplify(this.draft);
                    body = changes.length ? b `<p>${this.t('Remove these fields from all views?')}</p>
          <ul>${changes.map(change => b `<li><code>${change}</code></li>`)}</ul>
          <div class="actions">${this.button('Apply changes', () => { this.edit(d => Object.assign(d, draft)); this.nav('home'); })}
          ${this.button('Cancel', () => this.nav('home'))}</div>` : this.t('Nothing to simplify');
                    break;
                }
                case 'home':
                    body = this.home();
                    break;
                case 'general':
                    body = this.general();
                    break;
                case 'appearance':
                    body = this.appearance();
                    break;
                case 'network':
                    body = networkPanel(this.view, this.ha.states, this.t);
                    break;
                case 'settings':
                    body = this.settings(this.viewPath);
                    break;
                case 'wan':
                    body = this.wan();
                    break;
                default: body = this.listing();
            }
        return b `<header>${this.section !== 'home' ? this.button('Back', () => this.back(), 'mdi:arrow-left') : A}
      <strong>${this.section === 'home' ? 'InfraBoard' : this.t(sections[this.section][0])}</strong>
      <small>${this.selected ? labelOf(at(this.draft, this.selected)) : labelOf(this.view)}</small></header>
      ${body}${this.error ? b `<p role="alert">${this.error}<br>${this.t('Last valid configuration remains in the preview')}</p>` : A}
      ${!customElements.get('ha-selector') ? b `<datalist id="ib-entities">${Object.entries(this.ha.states).map(([id, e]) => b `<option value=${id}>${e?.attributes.friendly_name}</option>`)}</datalist>` : A}`;
    }
}
if (!customElements.get('infraboard-editor'))
    customElements.define('infraboard-editor', InfraBoardEditor);

/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const n="important",i=" !"+n,o=e(class extends i$2{constructor(t$1){if(super(t$1),t$1.type!==t.ATTRIBUTE||"style"!==t$1.name||t$1.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,r)=>{const s=t[r];return null==s?e:e+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(e,[r]){const{style:s}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(r)),this.render(r);for(const t of this.ft)null==r[t]&&(this.ft.delete(t),t.includes("-")?s.removeProperty(t):s[t]=null);for(const t in r){const e=r[t];if(null!=e){this.ft.add(t);const r="string"==typeof e&&e.endsWith(i);t.includes("-")||r?s.setProperty(t,r?e.slice(0,-11):e,r?n:""):s[t]=e;}}return E}});

class InfraBoardCard extends i$3 {
    static styles = styles;
    static getConfigElement() { return document.createElement('infraboard-editor'); }
    static getStubConfig() { return stubConfig(); }
    config;
    active;
    states = {};
    scene;
    previewLink;
    selection;
    connectedCallback() {
        super.connectedCallback();
        this.previewLink = attachPreview(this, selection => {
            if (selection?.view === this.selection?.view && selection?.target === this.selection?.target)
                return;
            this.selection = selection;
            this.active = this.config?.views.find(v => v.config.id === selection?.view) ?? this.active;
            this.refresh();
        });
        if (this.previewLink)
            this.addEventListener('click', this.previewClick, true);
    }
    disconnectedCallback() {
        this.previewLink?.disconnect();
        this.removeEventListener('click', this.previewClick, true);
        if (this.selection) {
            this.selection = undefined;
            this.refresh();
        }
        super.disconnectedCallback();
    }
    previewClick = (event) => {
        if (!this.selection || !this.active)
            return;
        const path = event.composedPath();
        const hit = path.find(el => el instanceof Element && el.hasAttribute('data-edit'));
        if (!(hit instanceof Element) || !this.renderRoot.contains(hit))
            return;
        event.stopPropagation();
        this.previewLink?.open({ view: this.active.config.id, target: hit.getAttribute('data-edit'),
            metric: path.some(el => el instanceof Element && el.classList.contains('metric-line')) });
    };
    updated() {
        if (!this.selection)
            return;
        const selected = this.selection?.view === this.active?.config.id ? this.selection?.target : undefined;
        this.renderRoot.querySelectorAll('[data-edit]').forEach(el => el.toggleAttribute('data-selected', el.getAttribute('data-edit') === selected));
    }
    setConfig(input) {
        const config = parseCard(input);
        const selected = this.config?.defaultView === config.defaultView && config.tabs ? this.active?.config.id : undefined;
        this.active = config.views.find(v => v.config.id === (this.selection?.view ?? selected)) ?? config.views.find(v => v.config.id === config.defaultView);
        this.config = config;
        this.refresh();
    }
    set hass(hass) {
        const previous = this.states;
        this.states = hass.states;
        if (this.active && [...this.active.config.entities].some(id => previous[id] !== this.states[id]))
            this.refresh();
    }
    refresh() {
        if (!this.active)
            return;
        if (this.active.layout === 'building') {
            const g = layout(resolve(this.active.config, this.states));
            this.scene = { width: g.width, height: g.height,
                content: diagram(g, this.config?.internetLabel, this.config?.animations, this.selection ? this.active.config : undefined) };
        }
        else
            this.scene = topologyDiagram(resolveTopology(this.active.config, this.states), this.config?.internetLabel);
        this.requestUpdate();
    }
    getGridOptions() {
        return { columns: 12, rows: 12, min_columns: 6, min_rows: 4 };
    }
    getCardSize() {
        if (!this.scene)
            return 1;
        const width = this.clientWidth || this.scene.width;
        const nav = this.config?.tabs && this.config.views.length > 1 ? 44 : 0;
        return Math.ceil((this.scene.height * width / this.scene.width + nav) / 50);
    }
    render() {
        if (!this.config || !this.scene)
            return A;
        return b `${this.config.tabs && this.config.views.length > 1 ? b `<nav aria-label="Infrastructure views">
      ${this.config.views.map(v => b `<button aria-pressed=${v === this.active} @click=${() => {
            if (this.selection)
                this.previewLink?.open({ view: v.config.id, target: 'home' });
            else {
                this.active = v;
                this.refresh();
            }
        }}>
        ${v.icon ? b `<ha-icon .icon=${v.icon}></ha-icon>` : A}${v.config.name}</button>`)}</nav>` : A}
      <div class="scene" ?data-preview=${!!this.selection} style=${o(Object.fromEntries(Object.entries(this.config.colors).map(([k, v]) => [`--infraboard-${k}`, v])))}>${this.scene.content}</div>`;
    }
}
if (!customElements.get('infraboard-card'))
    customElements.define('infraboard-card', InfraBoardCard);
const dashboard = window;
dashboard.customCards ??= [];
if (!dashboard.customCards.some(card => card.type === 'infraboard-card')) {
    dashboard.customCards.push({ type: 'infraboard-card', name: 'InfraBoard', description: 'Building and global infrastructure views' });
}

export { InfraBoardCard };
