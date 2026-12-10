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
const t$1=globalThis,e$2=t$1.ShadowRoot&&(void 0===t$1.ShadyCSS||t$1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$3=new WeakMap;let n$2 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$3.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$3.set(s,t));}return t}toString(){return this.cssText}};const r$2=t=>new n$2("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$2(o,t,s$2)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$1.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$2(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$1,getOwnPropertySymbols:o$2,getPrototypeOf:n$1}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$1(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$1(t),...o$2(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i$1=t=>t,s$1=t.trustedTypes,e=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$1=`lit$${Math.random().toFixed(9).slice(2)}$`,n="?"+o$1,r=`<${n}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),w=x(2),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$1+x):s+o$1+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$1),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$1)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$1),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$1,t+1));)d.push({type:7,index:l}),t+=o$1.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t.litHtmlPolyfillSupport;B?.(S,k),(t.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o=s.litElementPolyfillSupport;o?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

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
    function source(value, path) {
        const obj = typeof value === 'string' ? { entity: value } : object(value, path);
        const entity = text(obj.entity, `${path}.entity`);
        entities.add(entity);
        return { entity, attribute: optional(obj.attribute, `${path}.attribute`) };
    }
    function mapping(value, path) {
        if (value === undefined)
            return;
        const m = object(value, path);
        const states = (key) => m[key] === undefined ? [] : list(m[key], `${path}.${key}`).map(s => text(s, `${path}.${key}`));
        const online = states('online'), offline = states('offline');
        if (online.some(s => offline.includes(s)))
            fail(path, 'online and offline values overlap');
        return { ...source(m, path), online, offline };
    }
    return { entities, source, mapping };
}

function parseConfig(input) {
    const config = object(input, 'config');
    const views = list(config.views, 'views');
    if (views.length !== 1)
        fail('views', 'expected exactly one building view per card');
    const v = object(views[0], 'views[0]');
    if (v.layout !== 'building')
        fail('layout', 'expected building');
    const { entities, source, mapping } = bindings();
    function entries(key) {
        return list(v[key] ?? [], key).map((item, i) => object(item, `${key}[${i}]`));
    }
    function device(d) {
        return {
            id: text(d.id, 'device.id'), name: text(d.name, 'device.name'), type: text(d.type, 'device.type'),
            floor: optional(d.floor, 'floor'), parent: optional(d.parent, 'parent'), icon: optional(d.icon, 'icon'),
            ip: optional(d.ip, 'ip'), domain: optional(d.domain, 'domain'),
            detail_entity: optional(d.detail_entity, 'detail_entity'),
            ip_entity: d.ip_entity === undefined ? undefined : source(d.ip_entity, 'ip_entity'),
            status: mapping(d.status, 'status'),
            metrics: d.metrics === undefined ? undefined : list(d.metrics, 'metrics').map((item, index) => {
                const path = `metrics[${index}]`, metric = object(item, path);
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
        id: text(g.id, 'group.id'), name: text(g.name, 'group.name'), floor: optional(g.floor, 'group.floor'),
        parent: optional(g.parent, 'group.parent')
    }));
    const devices = entries('devices').map(device);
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
        return { source: from, target: to, type: c.type };
    });
    const clients = entries('clients').map(c => {
        const id = text(c.id, 'client.id');
        if (groups.some(g => g.id === id))
            fail(id, 'client ID belongs to a group');
        const base = devices.find(d => d.id === id);
        const client = device({ ...base, ...c, name: c.name ?? base?.name ?? id, type: c.type ?? base?.type ?? 'client' });
        if (base?.parent || client.parent || base?.type === 'access-point' || client.type === 'access-point' ||
            nodes.some(n => n.parent === id))
            fail(id, 'roaming clients must be independent endpoints');
        const ap_map = Object.fromEntries(Object.entries(object(c.ap_map, 'ap_map')).map(([key, val]) => {
            const ap = text(val, 'ap_map');
            if (!devices.some(d => d.id === ap && d.type === 'access-point'))
                fail(id, `unknown access point "${ap}"`);
            return [key, ap];
        }));
        return { ...client,
            ap: source(c.ap, 'client.ap'), ap_map, presence: mapping(c.presence, 'presence') };
    });
    unique(clients.map(c => c.id), 'clients');
    let wan;
    if (v.wan !== undefined) {
        const w = object(v.wan, 'wan'), from = text(w.source, 'wan.source');
        if (!deviceIds.has(from) || w.type !== 'copper')
            fail('wan', 'expected a device source and copper type');
        wan = { source: from, label: optional(w.label, 'wan.label') ?? 'Copper / DSL' };
    }
    const unknown_ap = v.unknown_ap ?? 'unassigned';
    function visible(key) {
        if (v[key] === undefined)
            return true;
        if (typeof v[key] !== 'boolean')
            fail(key, 'expected a boolean');
        return v[key];
    }
    if (unknown_ap !== 'unassigned' && unknown_ap !== 'omit')
        fail('unknown_ap', 'expected unassigned or omit');
    return { id: text(v.id, 'view.id'), name: text(v.name, 'view.name'), title: optional(v.title, 'title') ?? 'HOME NETWORK',
        floors, devices, groups, connections, clients, unknown_ap, wan, entities,
        show_address: visible('show_address'), show_status: visible('show_status'), show_connections: visible('show_connections') };
}

function parseTopology(view) {
    const { entities, source, mapping } = bindings();
    function node(input, path) {
        const n = object(input, path);
        const field = (key) => optional(n[key], `${path}.${key}`);
        let containers;
        if (n.containers !== undefined) {
            const c = object(n.containers, `${path}.containers`);
            containers = { ...source(c, 'containers'), name_key: optional(c.name_key, 'name_key') ?? 'name',
                domain_key: optional(c.domain_key, 'domain_key') };
            if (!containers.attribute)
                fail('containers.attribute', 'expected an HA attribute containing a list');
        }
        return { name: text(n.name, `${path}.name`), icon: field('icon'), hostname: field('hostname'),
            ip: field('ip'), domain: field('domain'), subnet: field('subnet'), detail_entity: field('detail_entity'),
            ip_entity: n.ip_entity === undefined ? undefined : source(n.ip_entity, 'ip_entity'),
            status: mapping(n.status, 'status'), containers,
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
            presence: mapping(n.presence, 'presence') ?? fail('mobile.presence', 'expected an explicit presence mapping'),
            network: n.network === undefined ? undefined : source(n.network, 'network') };
    });
    unique([...hosts, ...mobiles].map(n => n.id), 'topology devices');
    return { id: text(view.id, 'view.id'), name: text(view.name, 'view.name'), hosts, mobiles, entities };
}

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
    return { views, defaultView, tabs };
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
function mapped(mapping, states) {
    const state = value(mapping, states);
    if (!mapping || state === undefined)
        return;
    if (mapping.online.includes(state))
        return true;
    if (mapping.offline.includes(state))
        return false;
}
function resolve(config, states) {
    const live = (d) => ({
        ...d, address: value(d.ip_entity, states) ?? d.ip, online: mapped(d.status, states),
        metricLines: (d.metrics ?? []).flatMap(metric => {
            const reading = value(metric, states);
            if (!reading)
                return [];
            const measurement = metric.unit ? `${reading} ${metric.unit}` : reading;
            return metric.label ? `${metric.label}: ${measurement}` : measurement;
        })
    });
    const roaming = new Set(config.clients.map(c => c.id));
    const devices = config.devices.filter(d => !roaming.has(d.id)).map(live);
    const connections = config.connections.filter(c => !roaming.has(c.target) && !roaming.has(c.source));
    const floors = [...config.floors];
    let unassigned = 'unassigned';
    while (floors.some(f => f.id === unassigned))
        unassigned += '-';
    for (const client of config.clients) {
        if (client.presence && mapped(client.presence, states) !== true)
            continue;
        const key = value(client.ap, states);
        const ap = key && Object.hasOwn(client.ap_map, key) ? devices.find(d => d.id === client.ap_map[key]) : undefined;
        if (!ap && config.unknown_ap === 'omit')
            continue;
        if (!ap && !floors.some(f => f.id === unassigned))
            floors.push({ id: unassigned, label: 'Unassigned' });
        devices.push({ ...live(client), floor: ap?.floor ?? unassigned });
        if (ap)
            connections.push({ source: ap.id, target: client.id, type: 'wlan' });
    }
    return { ...config, floors, devices, connections };
}

const metricLineHeight = 12;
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
            return { ...c, source: c.target, target: c.source };
        }
        return c;
    });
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
    // Extend the content area when nested groups or many rack cables would
    // otherwise consume the space reserved for device labels.
    const parents = new Map([...model.groups, ...devices].map(n => [n.id, n.parent]));
    const groupIds = new Set(model.groups.map(g => g.id));
    function extraWidth(node) {
        let parent = node.parent, inset = 0;
        while (parent) {
            inset += groupIds.has(parent) ? 16 : 12;
            parent = parents.get(parent);
        }
        const peers = connections.filter(c => c.type === 'lan' && node.parent &&
            byId.get(c.source)?.parent === node.parent && byId.get(c.target)?.parent === node.parent).length;
        return Math.max(0, inset - 28) + Math.max(0, peers - 3) * 5;
    }
    const extra = [...model.groups, ...devices].reduce((max, node) => Math.max(max, extraWidth(node)), 0);
    const width = 480 + shift + 2 * extra;
    function row(device, x, y, w, h, style) {
        if (style === 'ap' || style === 'card')
            h += metricLineHeight * device.metricLines.length;
        rows.set(device.id, { device, x, y, w, h, style });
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
            row(child, x + 20, next, right - x - 20, 17, 'child');
            addPath(`M${x + 10} ${y} V${next + 9} H${x + 20}`, 'logical');
            next = logical(child, x + 12, next + 17, right);
        }
        return next;
    }
    function group(id, label, x, top, right) {
        const frame = { x, y: top, w: right - x, h: 0, label };
        groups.push(frame);
        let y = top + 22;
        const members = sorted(children(id));
        const laneCount = connections.filter(c => members.some(d => d.id === c.source) && members.some(d => d.id === c.target)).length;
        const rowEnd = right - 13 - Math.max(10, (laneCount - 1) * 5);
        for (const d of members) {
            row(d, x + 13, y, rowEnd - x - 13, 19, 'rack');
            y = logical(d, x + 13, y + 19 + (children(d.id).length ? 2 : 0), rowEnd) + 3;
        }
        for (const nested of model.groups.filter(g => g.parent === id)) {
            y = group(nested.id, nested.name, x + 8, y, right - 8) + 4;
        }
        frame.h = y - top + 4;
        return top + frame.h;
    }
    let top = 65;
    const waves = [];
    for (const floor of model.floors) {
        let y = top + 25, wirelessY = y;
        const members = devices.filter(d => d.floor === floor.id && !d.parent);
        const placeWireless = (d) => {
            const bottom = row(d, left + 221 + extra, wirelessY, 181 + extra, 25, 'card');
            wirelessY = logical(d, left + 221 + extra, bottom, left + 402 + 2 * extra) + (floor.wlan_gap ?? 8);
        };
        for (const ap of members.filter(d => d.type === 'access-point')) {
            y = Math.max(y, wirelessY);
            wirelessY = y;
            for (const d of members.filter(d => wireless.some(c => c.source === ap.id && c.target === d.id)))
                placeWireless(d);
            const bottom = row(ap, left, y, 168 + extra, 40, 'ap');
            waves.push({ x: left + 189 + extra, y: y + 18 });
            y = logical(ap, left, bottom, left + 168 + extra);
            let start = y;
            const wiredClients = [...localLinks].filter(c => c.source === ap.id);
            for (const c of wiredClients) {
                const d = byId.get(c.target);
                if (rows.has(d.id))
                    continue;
                y += 5;
                const bottom = row(d, left + 26, y, 142 + extra, 28, 'card');
                addPath(`M${left + 11} ${start} V${y + 13} H${left + 26}`);
                start = y + 13;
                y = logical(d, left + 26, bottom, left + 168 + extra) + 2;
            }
            y += floor.lan_gap ?? (wiredClients.length ? 7 : 13);
        }
        for (const d of members.filter(d => !rows.has(d.id) && wireless.some(c => c.target === d.id)))
            placeWireless(d);
        for (const d of members.filter(d => !rows.has(d.id))) {
            const bottom = row(d, left, y, 168 + extra, 28, 'card');
            y = logical(d, left, bottom, left + 168 + extra) + 7;
        }
        const racks = model.groups.filter(g => g.floor === floor.id && !g.parent);
        let end = Math.max(y + 3, wirelessY + 8, top + (floor.min_height ?? 80));
        for (const rack of racks) {
            const rackTop = Math.max(y, wirelessY) + 10;
            y = group(rack.id, rack.name, left, rackTop, left + 291 + extra) + 5;
            wirelessY = y;
            end = Math.max(end, y + 6);
        }
        floors.push({ x: 5, y: top, w: width - 10, h: end - top, label: floor.label });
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
        addPath(`M${a.x} ${port(a)} H${17 + i * 5} V${port(b)} H${b.x}`);
    });
    // Nearest siblings use the inner lane on each side of the switch.
    for (const device of devices) {
        const a = rows.get(device.id);
        if (!a)
            continue;
        const siblings = connections.filter(c => c.type === 'lan' && c.source === device.id && sameRack(device, byId.get(c.target)))
            .map(c => rows.get(c.target)).sort((p, q) => Math.abs(p.y - a.y) - Math.abs(q.y - a.y));
        for (const above of [true, false]) {
            const side = siblings.filter(b => (b.y < a.y) === above);
            side.forEach((b, i) => {
                const edge = a.x + a.w, sign = above ? -1 : 1;
                const start = center(a) + sign * 5 * (1 - i / Math.max(side.length - 1, 1));
                const finish = center(b) + (above ? 5 : 0);
                addPath(`M${edge} ${start} H${edge + (i + 1) * 5} V${finish} H${b.x + b.w}`);
            });
        }
    }
    const router = model.wan && rows.get(model.wan.source);
    const wan = router && model.wan ? { x: width - 30, y: center(router) - 4, label: model.wan.label } : undefined;
    if (router && wan)
        addPath(`M${router.x + router.w} ${wan.y} H${wan.x - 13}`, 'wan');
    return { width, height: top + 8, labelX: left - 4, title: model.title, floors, groups, rows: [...rows.values()],
        showAddress: model.show_address, showStatus: model.show_status,
        paths: model.show_connections ? paths : [], waves: model.show_connections ? waves : [], wan: model.show_connections ? wan : undefined,
        shaft: model.show_connections && shaftLinks.length ? { x: 12, y: 65, w: 37 + shift, h: Math.max(...shaftLinks.flatMap(c => [rows.get(c.source), rows.get(c.target)].map(r => center(r) + r.h / 2))) - 65 } : undefined };
}

const icons = {
    'access-point': 'mdi:access-point', router: 'mdi:router-wireless', switch: 'mdi:switch',
    server: 'mdi:server', service: 'mdi:cube-outline', ups: 'mdi:battery-charging',
    nas: 'mdi:nas', desktop: 'mdi:desktop-classic', camera: 'mdi:cctv', doorbell: 'mdi:doorbell-video',
    speaker: 'mdi:speaker', laptop: 'mdi:laptop', phone: 'mdi:cellphone'
};
const styles = i$3 `
  :host { display:block; color:var(--primary-text-color); }
  ha-card { overflow:hidden; }
  ha-card > svg { width:100%; height:auto; display:block; font-family:var(--paper-font-body1_-_font-family, Arial,sans-serif); }
  text { fill:currentColor; }
  .secondary { fill:var(--secondary-text-color,#8995a5); }
  .frame { stroke:#64748b; stroke-opacity:.6; }
  [data-detail] { cursor:pointer; }
  nav { display:flex; flex-wrap:wrap; gap:4px; padding:4px; }
  nav button { font:inherit; border:0; color:inherit; background:none; padding:8px; cursor:pointer; }
  nav button[aria-pressed=true] { color:var(--primary-color); border-bottom:2px solid currentColor; }
`;
function renderRow(r, g) {
    const { x, y, w: w$1, h, device: d } = r;
    const inline = r.style === 'rack' || r.style === 'child';
    const ap = r.style === 'ap';
    const size = inline ? 14 : 18;
    const iconX = x + (r.style === 'child' ? 1 : 7);
    const textX = x + (r.style === 'child' ? 20 : inline ? 26 : 30);
    const baseline = inline ? y + h / 2 + 3.5 : y + (ap ? 16 : 11);
    const address = g.showAddress ? d.address ?? d.domain : undefined;
    const metrics = inline ? [] : d.metricLines;
    const secondaryY = ap ? 30 : 22;
    return w `<g data-detail=${d.detail_entity ?? A} role=${d.detail_entity ? 'button' : A}
    tabindex=${d.detail_entity ? '0' : A} aria-label=${d.detail_entity ? `Details: ${d.name}` : A}>
    <title>${[d.name, address, ...metrics].filter(Boolean).join(' · ')}</title>
    ${r.style === 'child' ? A : w `<rect class="frame" x=${x} y=${y} width=${w$1} height=${h} rx="4"
      fill=${ap || d.type === 'switch' ? '#3788d8' : '#64748b'} fill-opacity=${ap ? .09 : .12}/>`}
    <foreignObject x=${iconX} y=${y + (h - size) / 2} width=${size} height=${size}>
      ${b `<ha-icon style=${`display:block;--mdc-icon-size:${size}px;line-height:${size}px`}
        .icon=${d.icon ?? icons[d.type] ?? 'mdi:devices'}></ha-icon>`}
    </foreignObject>
    <svg x=${textX} y=${y} width=${Math.max(1, x + w$1 - textX - (inline && address ? 95 : 12))} height=${h}>
      <text y=${baseline - y} font-size=${ap ? 11 : inline ? 10 : 10.5} font-weight=${ap ? 'bold' : 'normal'}>${d.name}</text>
    </svg>
    ${address || metrics.length ? w `<svg x=${inline ? Math.max(x, x + w$1 - 95) : textX} y=${y}
      width=${inline ? Math.min(w$1, 95) : Math.max(1, x + w$1 - textX - 4)} height=${h}>
      ${address ? w `<text class="secondary" x=${inline ? Math.min(w$1, 95) - 17 : 0} y=${inline ? baseline - y : secondaryY}
        font-size=${inline ? 10 : 9.5} text-anchor=${inline ? 'end' : 'start'}>${address}</text>` : A}
      ${metrics.map((line, i) => w `<text class="secondary" y=${secondaryY + (i + Number(Boolean(address))) * metricLineHeight}
        font-size="9.5">${line}</text>`)}</svg>` : A}
    ${!g.showStatus || d.online === undefined ? A : w `<circle cx=${x + w$1 - 8} cy=${inline ? y + h / 2 : y + 7}
      r="2.7" fill=${d.online ? '#22a06b' : '#dc4545'}><title>${d.online ? 'Online' : 'Offline'}</title></circle>`}
  </g>`;
}
function diagram(g) {
    const colors = { lan: '#3788d8', logical: '#8995a5', wan: '#d97706' };
    return b `<ha-card><svg viewBox=${`0 0 ${g.width} ${g.height}`} role="group" aria-label=${g.title}>
    <path d=${`M5 65 L${g.width / 2} 5 L${g.width - 5} 65 Z`} fill="none" stroke="#64748b"/>
    <text x=${g.width / 2} y="46" font-size="13" font-weight="bold" text-anchor="middle">${g.title}</text>
    ${g.floors.map(f => w `<rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} fill="#64748b" fill-opacity=".04"/>
      <text x=${g.labelX} y=${f.y + 18} font-size="12" font-weight="bold">${f.label}</text>`)}
    ${g.shaft ? w `<rect x=${g.shaft.x} y=${g.shaft.y} width=${g.shaft.w} height=${g.shaft.h} fill="#3788d8" fill-opacity=".07"/>` : A}
    ${g.groups.map(f => w `<rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} rx="4" fill="#64748b" fill-opacity=".12"/>
      <text x=${f.x + 13} y=${f.y + 15} font-size="10" font-weight="bold">${f.label}</text>`)}
    ${g.paths.map(p => w `<path d=${p.d} fill="none" stroke=${colors[p.ink]} stroke-width=${p.ink === 'logical' ? 1 : 1.7} stroke-linejoin="round"/>`)}
    ${g.waves.map(p => w `<g transform=${`translate(${p.x} ${p.y}) rotate(90)`}>
      <path d="M-11 -5 Q0 -15 11 -5 M-7 0 Q0 -7 7 0 M-3 5 Q0 2 3 5" fill="none" stroke="#8995a5" stroke-width="1.7"/>
      <circle cy="9" r="1.2" fill="#8995a5"/></g>`)}
    ${g.rows.map(r => renderRow(r, g))}
    ${g.wan ? w `<g transform=${`translate(${g.wan.x} ${g.wan.y})`}>
      <g fill="none" stroke="#d97706" stroke-width="1.4"><circle r="11"/><ellipse rx="5" ry="11"/><path d="M-11 0 H11 M-9 -6 H9 M-9 6 H9"/></g>
      <text y="-16" font-size="10" text-anchor="middle">Internet</text>
      <text x="-47" y="13" style="fill:#d97706" font-size="9" text-anchor="middle">${g.wan.label}</text></g>` : A}
  </svg></ha-card>`;
}

function resolveTopology(config, states) {
    function resolve(n, icon, home = false) {
        const children = n.children.map(child => resolve(child, 'mdi:cube-outline'));
        if (n.containers) {
            const items = rawValue(n.containers, states);
            if (Array.isArray(items)) {
                for (const item of items) {
                    const name = typeof item === 'string' ? item : item?.[n.containers.name_key];
                    if (typeof name !== 'string' || !name.trim())
                        continue;
                    const domain = n.containers.domain_key && item?.[n.containers.domain_key];
                    children.push({ name, icon: 'mdi:cube-outline', labels: typeof domain === 'string' && domain ? [domain] : [], summary: [], children: [] });
                }
            }
        }
        const address = value(n.ip_entity, states) ?? n.ip;
        const labels = [n.hostname, home ? undefined : address, n.domain].filter((s) => !!s);
        return { name: n.name, icon: n.icon ?? icon, online: mapped(n.status, states), detail: n.detail_entity,
            labels, summary: n.summary, children, subnet: n.subnet, externalIp: home ? address : undefined };
    }
    return { title: config.name,
        homes: config.hosts.filter(n => n.type === 'building').map(n => resolve(n, 'mdi:home-outline', true)),
        servers: config.hosts.filter(n => n.type === 'server').map(n => resolve(n, 'mdi:server')),
        mobiles: config.mobiles.filter(n => mapped(n.presence, states) === false).map(n => {
            const mobile = resolve(n, 'mdi:cellphone');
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
      fill="none" stroke="#8995a5" stroke-width="1"/>`;
        cursor = y + block.bottom + 5;
        return w `${branch}${block.graphic}`;
    });
    const bottom = cursor + 6;
    return { bottom, graphic: w `<svg x=${x} y=${y} width=${w$1} height=${bottom - y}>
    ${house ? w `<path class="frame" fill="none" d=${`M1 36 L${w$1 / 2} 1 L${w$1 - 1} 36 Z`}/>` : A}
    <g data-detail=${n.detail ?? A} role=${n.detail ? 'button' : A} tabindex=${n.detail ? '0' : A}
       aria-label=${n.detail ? `Details: ${n.name}` : A}>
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
      ${n.subnet ? w `<rect x="10" y=${subnetTop - y} width=${w$1 - 20} height="18" rx="4" fill="#3788d8" fill-opacity=".09"/>
        <text x=${w$1 / 2} y=${subnetTop - y + 13} text-anchor="middle">${n.subnet}</text>` : A}
      ${n.online === undefined ? A : w `<circle cx=${w$1 - 10} cy=${top - y + 12} r="2.7" fill=${n.online ? '#22a06b' : '#dc4545'}/>`}
    </g>${contents}
  </svg>` };
}
function topologyDiagram(scene) {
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
    ${cables.map(d => w `<path d=${d} fill="none" stroke="#3788d8" stroke-width="1.7" stroke-linejoin="round"/>`)}
    <rect x="165" y="12" width="150" height="48" rx="4" class="frame" fill="#64748b" fill-opacity=".1"/>
    <foreignObject x="183" y="23" width="24" height="24">${b `<ha-icon .icon=${'mdi:web'}></ha-icon>`}</foreignObject>
    <text x="215" y="34" font-size="12" font-weight="bold">Internet</text><text x="215" y="48" class="secondary">WAN</text>
    ${blocks}</svg></ha-card>` };
}

const named = { id: 'text', name: 'text' };
const source = { entity: 'entity', attribute: 'text' };
const view = { ...named, icon: 'text', layout: 'layout' };
const device = { ...named, type: 'text', floor: 'text', parent: 'text', icon: 'text', ip: 'text', domain: 'text',
    ip_entity: 'source', status: 'mapping', detail_entity: 'entity', metrics: 'metric[]' };
const node = { name: 'text', hostname: 'text', ip: 'text', domain: 'text', subnet: 'text', icon: 'text',
    summary: 'text[]', children: 'node[]', containers: 'containers', ip_entity: 'source', status: 'mapping', detail_entity: 'entity' };
const fields = {
    card: { views: 'view[]', appearance: 'appearance' }, appearance: { default_view: 'text', tabs: 'boolean' },
    building: { ...view, title: 'text', floors: 'floor[]', devices: 'device[]', groups: 'group[]', connections: 'connection[]',
        clients: 'client[]', unknown_ap: 'unknown_ap', wan: 'wan', show_address: 'boolean', show_connections: 'boolean', show_status: 'boolean' },
    topology: { ...view, devices: 'host[]', mobiles: 'mobile[]' }, device, node,
    host: { ...node, ...named, type: 'hostType' }, mobile: { ...node, ...named, presence: 'mapping', network: 'source' },
    floor: { id: 'text', label: 'text', min_height: 'number', lan_gap: 'number', wlan_gap: 'number' },
    group: { ...named, floor: 'text', parent: 'text' }, connection: { source: 'text', target: 'text', type: 'linkType' },
    client: { ...device, ap: 'source', ap_map: 'dictionary', presence: 'mapping' },
    source, mapping: { ...source, online: 'text[]', offline: 'text[]' }, metric: { ...source, label: 'text', unit: 'text' },
    containers: { ...source, name_key: 'text', domain_key: 'text' }, wan: { source: 'text', type: 'wanType', label: 'text' }
};
const choices = { layout: ['building', 'topology'], hostType: ['building', 'server'],
    linkType: ['lan', 'wlan'], unknown_ap: ['unassigned', 'omit'], wanType: ['copper'] };
function initial(kind) {
    if (kind.endsWith('[]'))
        return [];
    if (kind === 'view')
        return { id: 'view', name: 'New view', layout: 'building', floors: ['Floor'] };
    if (kind === 'floor')
        return { id: 'floor', label: 'Floor' };
    if (kind === 'mapping' || kind === 'source' || kind === 'containers' || kind === 'metric')
        return { entity: '' };
    if (kind === 'host')
        return { id: 'host', name: 'Host', type: 'server' };
    if (kind === 'device')
        return { id: 'device', name: 'Device', type: 'server', floor: '' };
    if (kind === 'node')
        return { name: 'Service' };
    if (kind === 'mobile')
        return { id: 'mobile', name: 'Mobile', presence: { entity: '', offline: [] } };
    if (kind === 'boolean')
        return true;
    if (kind === 'number')
        return 0;
    if (kind === 'dictionary' || fields[kind])
        return {};
    return choices[kind]?.[0] ?? '';
}
const stubConfig = () => ({ type: 'custom:infraboard-card', views: [{ id: 'home', name: 'Home', layout: 'building', floors: ['Ground floor'] }] });
class InfraBoardEditor extends i {
    static styles = i$3 `
    :host {display:block;color:var(--primary-text-color);font:inherit}
    fieldset,details {min-width:0;margin:6px 0;padding:6px;border:1px solid var(--divider-color,#8886);border-radius:4px}
    summary,button,select {cursor:pointer} label {display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    input,select,button {font:inherit;color:inherit;background:var(--card-background-color,white);max-width:100%}
    input {flex:1;min-width:5em} input[type=checkbox]{flex:none}
    .row {display:flex;gap:6px;align-items:baseline;margin:6px 0}.field{flex:1;min-width:0}
    [role=alert]{color:var(--error-color,#b00020)}
  `;
    draft = stubConfig();
    message = '';
    states = {};
    set hass(ha) { this.states = ha.states; this.requestUpdate(); }
    setConfig(config) {
        this.draft = structuredClone(config);
        this.message = '';
        this.requestUpdate();
    }
    change(path, value) {
        const draft = structuredClone(this.draft);
        let parent = draft;
        for (const key of path.slice(0, -1))
            parent = parent[key];
        const last = path[path.length - 1];
        if (value !== undefined)
            parent[last] = value;
        else if (Array.isArray(parent))
            parent.splice(Number(last), 1);
        else
            delete parent[last];
        this.draft = draft;
        try {
            parseCard(draft);
            this.message = '';
            this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: structuredClone(draft) }, bubbles: true, composed: true }));
        }
        catch (e) {
            this.message = e instanceof Error ? e.message : String(e);
        }
        this.requestUpdate();
    }
    field(kind, value, path, label) {
        const set = (v) => this.change(path, v);
        if (Array.isArray(value)) {
            const itemKind = kind.replace(/\[\]$/, '');
            return b `<details><summary>${label} (${value.length})</summary>
        ${value.map((item, i) => this.row(itemKind, item, [...path, i], String(i + 1)))}
        <button @click=${() => set([...value, initial(itemKind)])}>Add item</button></details>`;
        }
        if (value !== null && typeof value === 'object') {
            const schema = fields[kind === 'view' ? String(value.layout) : kind] ?? {};
            const available = Object.keys(schema).filter(k => !(k in value));
            const entries = Object.entries(value).filter(([k]) => kind !== 'card' || k !== 'type');
            const body = b `${entries.map(([key, item]) => this.row(schema[key] ?? 'text', item, [...path, key], key))}
        ${available.length ? b `<select aria-label="Add field" @change=${(e) => {
                const el = e.target, key = el.value;
                if (key)
                    this.change([...path, key], initial(schema[key]));
                el.value = '';
            }}><option value="">Add field…</option>${available.map(k => b `<option>${k}</option>`)}</select>` : A}
        ${kind === 'dictionary' ? b `<input placeholder="Observed AP identifier" aria-label="Observed AP identifier"
          @change=${(e) => {
                const el = e.target, key = el.value.trim();
                if (key && !(key in value))
                    this.change([...path, key], '');
                el.value = '';
            }}>` : A}`;
            if (kind === 'card')
                return body;
            return b `<details><summary>${label}${value.name ? ` · ${value.name}` : ''}</summary>${body}</details>`;
        }
        if (choices[kind])
            return b `<label>${label}<select .value=${value} @change=${(e) => set(e.target.value)}>
      ${choices[kind].map(k => b `<option .selected=${value === k}>${k}</option>`)}</select></label>`;
        if (kind === 'boolean')
            return b `<label>${label}<input type="checkbox" .checked=${value} @change=${(e) => set(e.target.checked)}></label>`;
        // Both floor and source accept shorthand strings in existing YAML.
        const entity = kind === 'entity' || kind === 'source';
        return b `<label>${label}<input type=${kind === 'number' ? 'number' : 'text'} list=${entity ? 'entities' : A}
      .value=${String(value)} @change=${(e) => {
            const el = e.target;
            set(kind === 'number' ? el.valueAsNumber : el.value);
        }}></label>`;
    }
    row(kind, value, path, label) {
        const index = path[path.length - 1];
        const promote = () => {
            const parent = path.slice(0, -1);
            let items = this.draft;
            for (const key of parent)
                items = items[key];
            if (!Array.isArray(items) || typeof index !== 'number' || index < 1)
                return;
            const ordered = [...items];
            [ordered[index - 1], ordered[index]] = [ordered[index], ordered[index - 1]];
            this.change(parent, ordered);
        };
        return b `<div class="row"><div class="field">${this.field(kind, value, path, label)}</div>
      ${typeof index === 'number' && index > 0 ? b `<button aria-label=${`Move ${label} up`} @click=${promote}>↑</button>` : A}
      <button aria-label=${`Remove ${label}`} @click=${() => this.change(path)}>×</button></div>`;
    }
    render() {
        return b `${this.field('card', this.draft, [], 'Card')}
      ${this.message ? b `<p role="alert">${this.message}</p>` : A}
      <datalist id="entities">${Object.keys(this.states).sort().map(id => b `<option value=${id}>${this.states[id]?.attributes.friendly_name ?? ''}</option>`)}</datalist>`;
    }
}
if (!customElements.get('infraboard-editor'))
    customElements.define('infraboard-editor', InfraBoardEditor);

class InfraBoardCard extends i {
    static styles = styles;
    static getConfigElement() { return document.createElement('infraboard-editor'); }
    static getStubConfig() { return stubConfig(); }
    config;
    active;
    states = {};
    scene;
    setConfig(input) {
        const config = parseCard(input);
        const selected = this.config?.defaultView === config.defaultView && config.tabs ? this.active?.config.id : undefined;
        this.active = config.views.find(v => v.config.id === selected) ?? config.views.find(v => v.config.id === config.defaultView);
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
            this.scene = { width: g.width, height: g.height, content: diagram(g) };
        }
        else
            this.scene = topologyDiagram(resolveTopology(this.active.config, this.states));
        this.requestUpdate();
    }
    getCardSize() {
        if (!this.scene)
            return 1;
        const width = this.clientWidth || this.scene.width;
        const nav = this.config?.tabs && this.config.views.length > 1 ? 44 : 0;
        return Math.ceil((this.scene.height * width / this.scene.width + nav) / 50);
    }
    details(e) {
        if (e instanceof KeyboardEvent && e.key !== 'Enter' && e.key !== ' ')
            return;
        const node = e.composedPath().find((el) => el instanceof Element && el.hasAttribute('data-detail'));
        if (!node)
            return;
        e.preventDefault();
        this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: node.getAttribute('data-detail') }, bubbles: true, composed: true }));
    }
    render() {
        if (!this.config || !this.scene)
            return A;
        return b `${this.config.tabs && this.config.views.length > 1 ? b `<nav aria-label="Infrastructure views">
      ${this.config.views.map(v => b `<button aria-pressed=${v === this.active} @click=${() => { this.active = v; this.refresh(); }}>
        ${v.icon ? b `<ha-icon .icon=${v.icon}></ha-icon>` : A}${v.config.name}</button>`)}</nav>` : A}
      <div @click=${this.details} @keydown=${this.details}>${this.scene.content}</div>`;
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
