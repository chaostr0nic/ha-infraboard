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

Copyright Eemeli Aro <eemeli@gmail.com>

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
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
const counters = ['online', 'offline', 'lan', 'wlan', 'aps'];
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
    function traffic(node) {
        function rate(key) {
            const input = node[key];
            if (input === undefined)
                return;
            return { ...source(input, key), unit: typeof input === 'string' ? undefined : optional(object(input, key).unit, key + '.unit') };
        }
        return { download: rate('download'), upload: rate('upload') };
    }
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
            band: d.band === undefined ? undefined : source(d.band, 'band'),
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
        return { source: from, target: to, type: c.type, poe: c.poe, source_port: port(c.source_port), target_port: port(c.target_port), ...traffic(c) };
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
        wan = { source: from, label: optional(w.label, 'wan.label') ?? 'Copper / DSL', ...traffic(w),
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
    const roof = v.roof === undefined ? {} : object(v.roof, 'roof');
    return { id: text(v.id, 'view.id'), name: displayName(v, 'view'), title: optional(v.title, 'title') ?? 'HOME NETWORK',
        roof: counters.filter(key => flag(roof[key], `roof.${key}`)), show_band: visible('show_band', false),
        floors, devices, groups, connections, clients, unknown_ap, wan, entities, show_offline_clients: visible('show_offline_clients', false),
        lan_width: width('lan_width'), wlan_width: width('wlan_width'),
        subnet: optional(v.subnet, 'subnet'), show_subnet: visible('show_subnet'),
        show_address: visible('show_address'), show_status: visible('show_status'), show_connections: visible('show_connections') };
}

function parseTopology(view, buildings = new Map()) {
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
        const viewId = field('from_view'), deviceId = field('from_device');
        const building = viewId ? buildings.get(viewId) ?? fail(path, `unknown building ${viewId}`) : undefined;
        if (building)
            for (const entity of building.entities)
                entities.add(entity);
        if (deviceId && n.type === 'building')
            fail(path, 'a building summary references a view, not a device');
        const origin = deviceId ? [...(building?.clients ?? []), ...(building?.devices ?? [])].find(d => d.id === deviceId)
            ?? fail(path, `unknown building device ${deviceId}`) : undefined;
        if (building && !origin && n.type !== 'building')
            fail(path, 'select a source device');
        const tracker = bindTracker(n.tracker ?? origin?.tracker);
        return { building: origin ? undefined : building, origin, tracker, autoName: !!tracker && !n.name && (!origin || origin.autoName),
            name: n.name ? displayName(n, path) : origin?.name ?? building?.name ?? displayName(n, path),
            icon: field('icon') ?? origin?.icon, hostname: field('hostname'),
            ip: field('ip') ?? origin?.ip, domain: field('domain') ?? origin?.domain, subnet: field('subnet') ?? (!origin ? building?.subnet : undefined),
            ip_entity: n.ip_entity === undefined ? n.ip ? undefined : origin?.ip_entity : source(n.ip_entity, 'ip_entity'),
            status: mapping(n.status, 'status') ?? origin?.status ?? mapping(tracker, 'status') ?? (origin ? undefined : building?.wan?.status), containers,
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
        const resolved = node(n, `mobiles[${i}]`);
        const client = buildings.get(String(n.from_view))?.clients.find(d => d.id === n.from_device);
        const tracker = resolved.tracker ?? (client?.ap.entity.startsWith('device_tracker.') ? client.ap.entity : undefined);
        return { ...resolved, id: text(n.id, 'mobile.id'),
            presence: mapping(n.presence, 'presence') ?? client?.presence ??
                mapping(tracker, 'presence') ?? fail('mobile.presence', 'expected a tracker or presence mapping'),
            network: n.network === undefined ? undefined : source(n.network, 'network') };
    });
    unique(ids, 'topology devices');
    const vpns = list(view.vpns ?? [], 'vpns').map((input, i) => {
        const v = object(input, `vpns[${i}]`), from = text(v.source, 'vpn.source'), to = text(v.target, 'vpn.target');
        if (!hosts.some(h => h.id === from && h.type === 'building') || !hosts.some(h => h.id === to && h.type === 'server'))
            fail('vpn', 'select a building and a server');
        return { source: from, target: to, name: optional(v.name, 'vpn.name') ?? 'VPN', status: mapping(v.status, 'vpn.status') };
    });
    return { id: text(view.id, 'view.id'), name: displayName(view, 'view'), hosts, mobiles, entities, vpns };
}

const defaultColors = { lan: '#3788d8', poe: '#facc15', wlan: '#8995a5', wan: '#d97706', online: '#42e58b', offline: '#ff6363' };
function parseCard(input) {
    const c = object(input, 'config');
    const raw = list(c.views, 'views').map((v, i) => object(v, `views[${i}]`));
    const buildings = new Map();
    for (const v of raw)
        if (v.layout !== 'topology') {
            const config = parseConfig({ views: [v] });
            buildings.set(config.id, config);
        }
    const views = raw.map((v) => {
        const icon = optional(v.icon, 'view.icon');
        if (v.layout === 'topology')
            return { layout: 'topology', config: parseTopology(v, buildings), icon };
        return { layout: 'building', config: buildings.get(text(v.id, 'view.id')), icon };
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

function rate(source, raw, unit) {
    if (!source || !raw)
        return;
    const match = raw.trim().match(/^(\d+(?:[.,]\d+)?(?:e[+-]?\d+)?)\s*(.*)$/i);
    if (!match)
        return;
    const suffix = source.unit || match[2] || (typeof unit === 'string' ? unit : '');
    const parsed = suffix.replace(/\s/g, '').match(/^([kKmMgGtT]?)(i?)(b|B|bit|bits|byte|bytes)(?:\/s|ps|\/sec)$/);
    if (!parsed)
        return;
    const power = 'kmgt'.indexOf(parsed[1].toLowerCase()) + 1;
    const bps = Number(match[1].replace(',', '.')) * (parsed[1] ? (parsed[2] ? 1024 : 1000) ** power : 1) *
        (parsed[3] === 'B' || parsed[3].startsWith('byte') ? 8 : 1);
    if (!Number.isFinite(bps))
        return;
    const scale = Math.min(4, Math.max(0, Math.floor(Math.log10(bps || 1) / 3)));
    const text = `${Number((bps / 1000 ** scale).toFixed(2))} ${['', 'k', 'M', 'G', 'T'][scale]}bit/s`;
    return { bps, text, entity: source.entity };
}
function bandText(raw) {
    if (!raw)
        return;
    const key = raw.toLowerCase().replace(/\s|[gm]hz/g, '').replace(',', '.');
    if (['ng', '2g', '2.4g', '2.4', '2'].includes(key))
        return '2.4 GHz';
    if (['na', '5g', '5'].includes(key))
        return '5 GHz';
    if (['6e', '6g', '6'].includes(key))
        return '6 GHz';
    const mhz = Number(key) * (Number(key) < 10 ? 1000 : 1);
    if (mhz >= 2400 && mhz < 2500)
        return '2.4 GHz';
    if (mhz >= 4900 && mhz < 5925)
        return '5 GHz';
    if (mhz >= 5925 && mhz <= 7125)
        return '6 GHz';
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
function wirelessBand(d, states, association) {
    const tracker = d.tracker ?? (association?.entity.startsWith('device_tracker.') ? association.entity : undefined);
    const entity = d.band?.entity ?? tracker;
    if (!entity)
        return;
    const text = d.band ? bandText(value(d.band, states)) :
        ['band', 'frequency', 'radio'].map(attribute => bandText(value({ entity, attribute }, states))).find(Boolean);
    if (text)
        return { text, entity };
}
function resolve(config, states) {
    const readRate = (s) => rate(s, value(s, states), s && !s.attribute ? states[s.entity]?.attributes.unit_of_measurement : undefined);
    const rates = (t) => ({ download: readRate(t.download), upload: readRate(t.upload) });
    const traffic = new Map(config.connections.filter(c => c.type === 'lan' && (c.download || c.upload)).map(c => [c, rates(c)]));
    const aps = accessPoints(config, states);
    const wirelessIds = new Set([...config.connections.filter(c => c.type === 'wlan').map(c => c.target), ...config.clients.map(c => c.id)]);
    const live = (d, association) => {
        const info = d.tracker ? trackerInfo(d.tracker, states) : undefined;
        const wireless = wirelessIds.has(d.id);
        const readings = [];
        if (wireless && config.show_band) {
            const band = wirelessBand(d, states, association);
            if (band)
                readings.push(band);
        }
        return {
            ...d, wireless, hostname: info?.hostname, name: d.autoName ? info?.name ?? d.name : d.name,
            address: value(d.ip_entity, states) ?? d.ip ?? info?.ip, online: mapped(d.status, states),
            readings: wireless ? readings : (d.metrics ?? []).flatMap(metric => {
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
    const devices = config.devices.filter(d => !roaming.has(d.id)).map(d => live(d));
    const connections = config.connections.filter(c => !roaming.has(c.target) && !roaming.has(c.source));
    const floors = [...config.floors];
    const inventory = [...devices];
    let unassigned = 'unassigned';
    while (floors.some(f => f.id === unassigned))
        unassigned += '-';
    for (const client of config.clients) {
        const present = mapped(client.presence, states);
        const resolved = live(client, client.ap);
        if (present === false)
            resolved.online = false;
        if (resolved.online === undefined && !client.status)
            resolved.online = present;
        if (client.presence && present === undefined)
            resolved.online = undefined;
        inventory.push(resolved);
        if (client.presence && present !== true && !(config.show_offline_clients && present === false))
            continue;
        const ap = aps.match(client);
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
    for (const [link, r] of traffic) {
        const target = devices.find(d => d.id === link.target);
        if (!target || !config.show_connections || !connections.includes(link))
            continue;
        for (const [arrow, reading] of [['↓', r.download], ['↑', r.upload]]) {
            if (reading)
                target.readings.push({ text: `${arrow} ${reading.text}`, entity: reading.entity });
        }
    }
    const counts = { online: 0, offline: 0, lan: 0, wlan: 0, aps: 0 };
    const deviceIds = new Set(config.devices.map(d => d.id));
    for (const device of inventory) {
        if (device.wireless)
            counts.wlan++;
        else if (!device.parent || !deviceIds.has(device.parent))
            counts.lan++;
        if (device.online === true)
            counts.online++;
        if (device.online === false)
            counts.offline++;
        if (device.type === 'access-point' && device.online === true)
            counts.aps++;
    }
    return { ...config, floors, counts, traffic, wanRates: config.wan && rates(config.wan), wanOnline: mapped(config.wan?.status, states), devices: devices.filter(d => !hidden.has(d.id)),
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
    const cable = (d, c) => paths.push({ d, ink: 'lan', link: c.link, reversed: c.reversed, flow: c.poe ? (c.reversed ? 'reverse' : 'forward') : undefined });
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
    const roofHeight = model.roof.length ? 91 : 65;
    let top = roofHeight;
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
        if (model.show_connections && (model.wan?.download || model.wan?.upload) &&
            members.some(d => d.id === model.wan?.source))
            end += 52;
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
        const floor = floors.find(f => source.y >= f.y && source.y < f.y + f.h);
        const detour = !rack && floor && (model.wan?.download || model.wan?.upload);
        if (detour && floor)
            y = floor.y + floor.h - 22;
        const bend = rack ? rack.x + rack.w + 14 : detour ? wiredRight + 14 : source.x + source.w;
        const middle = (bend + x - 13) / 2;
        const start = `M${source.x + source.w} ${startY}` + (rack || detour ? ` H${bend} V${y}` : '');
        const gap = model.wanOnline === false ? ` H${middle - 10} M${middle + 10} ${y}` : '';
        const d = `${start}${gap} H${x - 13}`;
        addPath(d, 'wan');
        return { x, y, label, middle, d, online: model.wanOnline };
    }
    const wan = router && model.wan ? routeWan(router, model.wan.label) : undefined;
    return { width, height: top + 8, labelX: left - 4, title: model.title, floors, groups, rows: [...rows.values()],
        roofHeight, roof: model.roof, counts: model.counts, traffic: model.traffic, wanRates: model.wanRates,
        measured: !!(model.wan?.download || model.wan?.upload),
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
  .roof-count { display:flex; align-items:center; justify-content:center; gap:4px; height:100%; font-size:10px; white-space:nowrap; }
  .roof-count ha-icon { --mdc-icon-size:14px; line-height:14px; }
  .roof-count i { width:7px; height:7px; border-radius:50%; box-shadow:0 0 0 .6px #10182070; }
  .roof-count .online { background:var(--infraboard-online,#42e58b); }
  .roof-count .offline { background:var(--infraboard-offline,#ff6363); }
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
function pulse(d, r, reverse, measured = true) {
    if (measured && !r?.bps)
        return A;
    const duration = r ? Math.max(.65, 8 - 1.6 * Math.log10(1 + r.bps / 100000)) : 5.45;
    return w `<path class=${reverse ? 'wan-pulse reverse' : 'wan-pulse'} d=${d}
    style=${`animation-duration:${duration}s;animation-delay:${reverse ? -duration / 2 : 0}s`}/>`;
}
const roofLabels = { online: 'Online', offline: 'Offline', lan: 'LAN', wlan: 'WLAN', aps: 'APs' };
const roofIcons = { lan: 'mdi:lan', wlan: 'mdi:wifi', aps: 'mdi:access-point' };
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
    <g data-edit="settings"><path d=${`M5 ${g.roofHeight} L${g.width / 2} 5 L${g.width - 5} ${g.roofHeight} Z`} fill="transparent" stroke="#64748b"/>
    <text x=${g.width / 2} y=${g.subnet ? 40 : 46} font-size="13" font-weight="bold" text-anchor="middle">${g.title}</text>
    ${g.subnet ? w `<text class="secondary" x=${g.width / 2} y="56" font-size="10" text-anchor="middle">${g.subnet}</text>` : A}
    ${g.roof.map((key, i) => {
        const step = Math.min(80, (g.width - 85) / g.roof.length);
        return w `<foreignObject x=${g.width / 2 + (i - g.roof.length / 2) * step} y="64" width=${step} height="20">
        ${b `<div class="roof-count">${key === 'online' || key === 'offline' ? b `<i class=${key}></i>` :
            b `<ha-icon .icon=${roofIcons[key]}></ha-icon>`}${roofLabels[key]} ${g.counts[key]}</div>`}
      </foreignObject>`;
    })}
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
    ${g.paths.map(p => {
        const rates = p.link && g.traffic.get(p.link);
        return rates ? w `${pulse(p.d, rates.download, !!p.reversed)}${pulse(p.d, rates.upload, !p.reversed)}` : A;
    })}
    ${g.wan && g.wan.online !== false && (g.measured || g.wan.online) ?
        w `${pulse(g.wan.d, g.wanRates?.upload, false, g.measured)}${pulse(g.wan.d, g.wanRates?.download, true, g.measured)}` : A}
    ${g.wan?.online === false ? w `<path data-edit="wan" transform=${`translate(${g.wan.middle} ${g.wan.y})`}
      d="M-5 -5 L5 5 M-5 5 L5 -5" stroke=${colors.wan} stroke-width="2.5" stroke-linecap="round"/>` : A}
    ${g.rows.map(r => renderRow(r, g, targets.get(r.device.id)))}
    ${g.wan ? w `<g data-edit="wan" transform=${`translate(${g.wan.x} ${g.wan.y})`}>
      <rect x="-13" y="-13" width="26" height="26" rx="5" fill="transparent"/>
      <g fill="none" stroke="var(--infraboard-wan,#d97706)" stroke-width="1.4"><circle r="11"/><ellipse rx="5" ry="11"/><path d="M-11 0 H11 M-9 -6 H9 M-9 6 H9"/></g>
      <text y="-16" font-size="10" text-anchor="middle">${internetLabel}</text>
      ${g.wan.online === false ? A : [g.wanRates?.download, g.wanRates?.upload].map((r, i) => r ?
        w `<text x=${g.wan.middle - g.wan.x} y=${i ? -6 : -19} font-size="10" text-anchor="middle">${i ? '↑' : '↓'} ${r.text}</text>` : A)}
      <text x=${g.wan.middle - g.wan.x} y="16" style="fill:var(--infraboard-wan,#d97706)" font-size="9" text-anchor="middle">${g.wan.label}</text></g>` : A}
  </svg></ha-card>`;
}

function resolveTopology(config, states) {
    function resolve$1(n, target, icon, home = false) {
        const children = n.children.map((child, i) => resolve$1(child, `${target}/children/${i}`, 'mdi:cube-outline'));
        if (n.containers) {
            const items = rawValue(n.containers, states);
            if (Array.isArray(items)) {
                for (const item of items) {
                    const name = typeof item === 'string' ? item : item?.[n.containers.name_key] ??
                        (n.containers.name_key === 'name' ? item?.Name ?? item?.Names?.[0] : undefined);
                    if (typeof name !== 'string' || !name.trim())
                        continue;
                    const domain = n.containers.domain_key && item?.[n.containers.domain_key];
                    const state = item?.State ?? item?.state;
                    children.push({ target, name: name.replace(/^\//, ''), icon: 'mdi:docker',
                        online: state === 'running' ? true : ['stopped', 'exited', 'dead', 'paused'].includes(state) ? false : undefined,
                        labels: typeof domain === 'string' && domain ? [domain] : [], summary: [], children: [] });
                }
            }
        }
        const info = n.tracker ? trackerInfo(n.tracker, states) : undefined;
        const address = value(n.ip_entity, states) ?? n.ip ?? (home ? undefined : info?.ip);
        const name = n.autoName ? info?.name ?? n.name : n.name;
        const labels = [n.hostname ?? (info?.hostname !== name ? info?.hostname : undefined), home ? undefined : address, n.domain].filter((s) => !!s);
        const counts = n.building && resolve(n.building, states).counts;
        const summary = counts ? [`Online ${counts.online}`, `Offline ${counts.offline}`, `LAN ${counts.lan}`, `WLAN ${counts.wlan}`, `APs ${counts.aps}`, ...n.summary] : n.summary;
        return { target, name, icon: n.icon ?? icon, online: mapped(n.status, states),
            labels, summary, children, subnet: n.subnet, externalIp: home ? address : undefined };
    }
    return { title: config.name,
        vpns: config.vpns.map(v => ({ ...v, online: mapped(v.status, states),
            from: `devices/${config.hosts.findIndex(h => h.id === v.source)}`, to: `devices/${config.hosts.findIndex(h => h.id === v.target)}` })),
        homes: config.hosts.filter(n => n.type === 'building').map(n => resolve$1(n, `devices/${config.hosts.indexOf(n)}`, 'mdi:home-outline', true)),
        servers: config.hosts.filter(n => n.type === 'server').map(n => resolve$1(n, `devices/${config.hosts.indexOf(n)}`, 'mdi:server')),
        mobiles: config.mobiles.filter(n => mapped(n.presence, states) === false).map(n => {
            const mobile = resolve$1(n, `mobiles/${config.mobiles.indexOf(n)}`, 'mdi:cellphone');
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
    const ports = new Map();
    const offset = scene.vpns.length * 20;
    function column(nodes, x, top, house) {
        let y = top;
        for (const [i, n] of nodes.entries()) {
            const block = panel(n, x, y, 204, house);
            if (n.target)
                ports.set(n.target, y + (house ? 60 : 28));
            blocks.push(block.graphic);
            const center = x + 102;
            cables.push(i === 0 ? `M240 60 V${84 + offset} H${center} V${y}` :
                `M240 ${84 + offset} V${y + (house ? 48 : 16)} H${x < 240 ? x + 204 : x}`);
            y = block.bottom + 14;
        }
        return y;
    }
    const left = column(scene.homes, 8, 105 + offset, true);
    const right = column(scene.servers, 268, 108 + offset, false);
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
    </g>${blocks}
    ${scene.vpns.map((vpn, i) => {
            const color = vpn.online === undefined ? '#8995a5' : vpn.online ? 'var(--infraboard-online,#42e58b)' : 'var(--infraboard-offline,#ff6363)';
            const lane = 218 + 18 * (i + 1) / (scene.vpns.length + 1);
            return w `<g data-edit=${`vpns/${i}`}>
        <title>${vpn.name}: ${vpn.source} → ${vpn.target}</title>
        <path d=${`M212 ${ports.get(vpn.from)} H${lane} V${ports.get(vpn.to)} H268`} fill="none" stroke=${color} stroke-dasharray="4 3" stroke-width="1.8"/>
        <rect x="10" y=${63 + i * 20} width="220" height="18" rx="4" fill=${color} fill-opacity=".12"/>
        <svg x="14" y=${63 + i * 20} width="210" height="18"><text y="13">${vpn.name} · ${vpn.source} → ${vpn.target}</text></svg>
        ${vpn.online === undefined ? A : w `<circle cx="224" cy=${72 + i * 20} r="3" fill=${color}/>`}
      </g>`;
        })}</svg></ha-card>` };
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
            else if (typeof child === 'string' && ['status', 'presence', 'upload', 'download'].includes(String(key)))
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
    if (previous && (collection === 'views' || building)) {
        function updateReferences(n) {
            if (collection === 'views')
                replace(n, 'from_view');
            else if (n.from_view === view.id)
                replace(n, 'from_device');
            items(n.children).map(record).forEach(updateReferences);
        }
        for (const other of items(root.views).map(record))
            if (other.layout === 'topology') {
                [...items(other.devices), ...items(other.mobiles)].map(record).forEach(updateReferences);
            }
    }
    if (collection === 'devices' && view.layout === 'topology')
        for (const vpn of items(view.vpns).map(record)) {
            replace(vpn, 'source');
            replace(vpn, 'target');
        }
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
    items(draft.device_templates).map(record).forEach((template, i) => {
        if (template.layout === 'building')
            remove(record(template.device), `device_templates[${i}].device`, 'signal');
    });
    items(draft.views).map(record).forEach((view, index) => {
        const root = `views[${index}]`;
        if (view.layout === 'topology') {
            remove(view, root, 'floors');
            return;
        }
        for (const key of ['wide_layout', 'compact_layout', 'expand_metrics', 'shorten_ip', 'show_signal'])
            remove(view, root, key);
        defaults(view, root, { show_status: true, show_address: true, show_connections: true, show_subnet: true,
            show_offline_clients: false, unknown_ap: 'unassigned', lan_width: deviceWidths.lan_width.initial, wlan_width: deviceWidths.wlan_width.initial });
        for (const section of ['devices', 'clients']) {
            items(view[section]).map(record).forEach((node, i) => {
                const path = `${root}.${section}[${i}]`;
                for (const key of ['detail_entity', 'expand_metrics', 'signal'])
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

const ALIAS = Symbol.for('yaml.alias');
const DOC = Symbol.for('yaml.document');
const MAP = Symbol.for('yaml.map');
const PAIR = Symbol.for('yaml.pair');
const SCALAR$1 = Symbol.for('yaml.scalar');
const SEQ = Symbol.for('yaml.seq');
const NODE_TYPE = Symbol.for('yaml.node.type');
const isAlias = (node) => !!node && typeof node === 'object' && node[NODE_TYPE] === ALIAS;
const isDocument = (node) => !!node && typeof node === 'object' && node[NODE_TYPE] === DOC;
const isMap = (node) => !!node && typeof node === 'object' && node[NODE_TYPE] === MAP;
const isPair = (node) => !!node && typeof node === 'object' && node[NODE_TYPE] === PAIR;
const isScalar = (node) => !!node && typeof node === 'object' && node[NODE_TYPE] === SCALAR$1;
const isSeq = (node) => !!node && typeof node === 'object' && node[NODE_TYPE] === SEQ;
function isCollection(node) {
    if (node && typeof node === 'object')
        switch (node[NODE_TYPE]) {
            case MAP:
            case SEQ:
                return true;
        }
    return false;
}
function isNode(node) {
    if (node && typeof node === 'object')
        switch (node[NODE_TYPE]) {
            case ALIAS:
            case MAP:
            case SCALAR$1:
            case SEQ:
                return true;
        }
    return false;
}
const hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;

const BREAK = Symbol('break visit');
const SKIP = Symbol('skip children');
const REMOVE = Symbol('remove node');
/**
 * Apply a visitor to an AST node or document.
 *
 * Walks through the tree (depth-first) starting from `node`, calling a
 * `visitor` function with three arguments:
 *   - `key`: For sequence values and map `Pair`, the node's index in the
 *     collection. Within a `Pair`, `'key'` or `'value'`, correspondingly.
 *     `null` for the root node.
 *   - `node`: The current node.
 *   - `path`: The ancestry of the current node.
 *
 * The return value of the visitor may be used to control the traversal:
 *   - `undefined` (default): Do nothing and continue
 *   - `visit.SKIP`: Do not visit the children of this node, continue with next
 *     sibling
 *   - `visit.BREAK`: Terminate traversal completely
 *   - `visit.REMOVE`: Remove the current node, then continue with the next one
 *   - `Node`: Replace the current node, then continue by visiting it
 *   - `number`: While iterating the items of a sequence or map, set the index
 *     of the next step. This is useful especially if the index of the current
 *     node has changed.
 *
 * If `visitor` is a single function, it will be called with all values
 * encountered in the tree, including e.g. `null` values. Alternatively,
 * separate visitor functions may be defined for each `Map`, `Pair`, `Seq`,
 * `Alias` and `Scalar` node. To define the same visitor function for more than
 * one node type, use the `Collection` (map and seq), `Value` (map, seq & scalar)
 * and `Node` (alias, map, seq & scalar) targets. Of all these, only the most
 * specific defined one will be used for each node.
 */
function visit(node, visitor) {
    const visitor_ = initVisitor(visitor);
    if (isDocument(node)) {
        const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
            node.contents = null;
    }
    else
        visit_(null, node, visitor_, Object.freeze([]));
}
// Without the `as symbol` casts, TS declares these in the `visit`
// namespace using `var`, but then complains about that because
// `unique symbol` must be `const`.
/** Terminate visit traversal completely */
visit.BREAK = BREAK;
/** Do not visit the children of the current node */
visit.SKIP = SKIP;
/** Remove the current node */
visit.REMOVE = REMOVE;
function visit_(key, node, visitor, path) {
    const ctrl = callVisitor(key, node, visitor, path);
    if (isNode(ctrl) || isPair(ctrl)) {
        replaceNode(key, path, ctrl);
        return visit_(key, ctrl, visitor, path);
    }
    if (typeof ctrl !== 'symbol') {
        if (isCollection(node)) {
            path = Object.freeze(path.concat(node));
            for (let i = 0; i < node.items.length; ++i) {
                const ci = visit_(i, node.items[i], visitor, path);
                if (typeof ci === 'number')
                    i = ci - 1;
                else if (ci === BREAK)
                    return BREAK;
                else if (ci === REMOVE) {
                    node.items.splice(i, 1);
                    i -= 1;
                }
            }
        }
        else if (isPair(node)) {
            path = Object.freeze(path.concat(node));
            const ck = visit_('key', node.key, visitor, path);
            if (ck === BREAK)
                return BREAK;
            else if (ck === REMOVE)
                node.key = null;
            const cv = visit_('value', node.value, visitor, path);
            if (cv === BREAK)
                return BREAK;
            else if (cv === REMOVE)
                node.value = null;
        }
    }
    return ctrl;
}
function initVisitor(visitor) {
    if (typeof visitor === 'object' &&
        (visitor.Collection || visitor.Node || visitor.Value)) {
        return Object.assign({
            Alias: visitor.Node,
            Map: visitor.Node,
            Scalar: visitor.Node,
            Seq: visitor.Node
        }, visitor.Value && {
            Map: visitor.Value,
            Scalar: visitor.Value,
            Seq: visitor.Value
        }, visitor.Collection && {
            Map: visitor.Collection,
            Seq: visitor.Collection
        }, visitor);
    }
    return visitor;
}
function callVisitor(key, node, visitor, path) {
    if (typeof visitor === 'function')
        return visitor(key, node, path);
    if (isMap(node))
        return visitor.Map?.(key, node, path);
    if (isSeq(node))
        return visitor.Seq?.(key, node, path);
    if (isPair(node))
        return visitor.Pair?.(key, node, path);
    if (isScalar(node))
        return visitor.Scalar?.(key, node, path);
    if (isAlias(node))
        return visitor.Alias?.(key, node, path);
    return undefined;
}
function replaceNode(key, path, node) {
    const parent = path[path.length - 1];
    if (isCollection(parent)) {
        parent.items[key] = node;
    }
    else if (isPair(parent)) {
        if (key === 'key')
            parent.key = node;
        else
            parent.value = node;
    }
    else if (isDocument(parent)) {
        parent.contents = node;
    }
    else {
        const pt = isAlias(parent) ? 'alias' : 'scalar';
        throw new Error(`Cannot replace node with ${pt} parent`);
    }
}

const escapeChars = {
    '!': '%21',
    ',': '%2C',
    '[': '%5B',
    ']': '%5D',
    '{': '%7B',
    '}': '%7D'
};
const escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, ch => escapeChars[ch]);
class Directives {
    constructor(yaml, tags) {
        /**
         * The directives-end/doc-start marker `---`. If `null`, a marker may still be
         * included in the document's stringified representation.
         */
        this.docStart = null;
        /** The doc-end marker `...`.  */
        this.docEnd = false;
        this.yaml = Object.assign({}, Directives.defaultYaml, yaml);
        this.tags = Object.assign({}, Directives.defaultTags, tags);
    }
    clone() {
        const copy = new Directives(this.yaml, this.tags);
        copy.docStart = this.docStart;
        return copy;
    }
    /**
     * During parsing, get a Directives instance for the current document and
     * update the stream state according to the current version's spec.
     */
    atDocument() {
        const res = new Directives(this.yaml, this.tags);
        switch (this.yaml.version) {
            case '1.1':
                this.atNextDocument = true;
                break;
            case '1.2':
                this.atNextDocument = false;
                this.yaml = {
                    explicit: Directives.defaultYaml.explicit,
                    version: '1.2'
                };
                this.tags = Object.assign({}, Directives.defaultTags);
                break;
        }
        return res;
    }
    /**
     * @param onError - May be called even if the action was successful
     * @returns `true` on success
     */
    add(line, onError) {
        if (this.atNextDocument) {
            this.yaml = { explicit: Directives.defaultYaml.explicit, version: '1.1' };
            this.tags = Object.assign({}, Directives.defaultTags);
            this.atNextDocument = false;
        }
        const parts = line.trim().split(/[ \t]+/);
        const name = parts.shift();
        switch (name) {
            case '%TAG': {
                if (parts.length !== 2) {
                    onError(0, '%TAG directive should contain exactly two parts');
                    if (parts.length < 2)
                        return false;
                }
                const [handle, prefix] = parts;
                this.tags[handle] = prefix;
                return true;
            }
            case '%YAML': {
                this.yaml.explicit = true;
                if (parts.length !== 1) {
                    onError(0, '%YAML directive should contain exactly one part');
                    return false;
                }
                const [version] = parts;
                if (version === '1.1' || version === '1.2') {
                    this.yaml.version = version;
                    return true;
                }
                else {
                    const isValid = /^\d+\.\d+$/.test(version);
                    onError(6, `Unsupported YAML version ${version}`, isValid);
                    return false;
                }
            }
            default:
                onError(0, `Unknown directive ${name}`, true);
                return false;
        }
    }
    /**
     * Resolves a tag, matching handles to those defined in %TAG directives.
     *
     * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
     *   `'!local'` tag, or `null` if unresolvable.
     */
    tagName(source, onError) {
        if (source === '!')
            return '!'; // non-specific tag
        if (source[0] !== '!') {
            onError(`Not a valid tag: ${source}`);
            return null;
        }
        if (source[1] === '<') {
            const verbatim = source.slice(2, -1);
            if (verbatim === '!' || verbatim === '!!') {
                onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
                return null;
            }
            if (source[source.length - 1] !== '>')
                onError('Verbatim tags must end with a >');
            return verbatim;
        }
        const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
        if (!suffix)
            onError(`The ${source} tag has no suffix`);
        const prefix = this.tags[handle];
        if (prefix) {
            try {
                return prefix + decodeURIComponent(suffix);
            }
            catch (error) {
                onError(String(error));
                return null;
            }
        }
        if (handle === '!')
            return source; // local tag
        onError(`Could not resolve tag: ${source}`);
        return null;
    }
    /**
     * Given a fully resolved tag, returns its printable string form,
     * taking into account current tag prefixes and defaults.
     */
    tagString(tag) {
        for (const [handle, prefix] of Object.entries(this.tags)) {
            if (tag.startsWith(prefix))
                return handle + escapeTagName(tag.substring(prefix.length));
        }
        return tag[0] === '!' ? tag : `!<${tag}>`;
    }
    toString(doc) {
        const lines = this.yaml.explicit
            ? [`%YAML ${this.yaml.version || '1.2'}`]
            : [];
        const tagEntries = Object.entries(this.tags);
        let tagNames;
        if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
            const tags = {};
            visit(doc.contents, (_key, node) => {
                if (isNode(node) && node.tag)
                    tags[node.tag] = true;
            });
            tagNames = Object.keys(tags);
        }
        else
            tagNames = [];
        for (const [handle, prefix] of tagEntries) {
            if (handle === '!!' && prefix === 'tag:yaml.org,2002:')
                continue;
            if (!doc || tagNames.some(tn => tn.startsWith(prefix)))
                lines.push(`%TAG ${handle} ${prefix}`);
        }
        return lines.join('\n');
    }
}
Directives.defaultYaml = { explicit: false, version: '1.2' };
Directives.defaultTags = { '!!': 'tag:yaml.org,2002:' };

/**
 * Verify that the input string is a valid anchor.
 *
 * Will throw on errors.
 */
function anchorIsValid(anchor) {
    if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
        const sa = JSON.stringify(anchor);
        const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
        throw new Error(msg);
    }
    return true;
}
function anchorNames(root) {
    const anchors = new Set();
    visit(root, {
        Value(_key, node) {
            if (node.anchor)
                anchors.add(node.anchor);
        }
    });
    return anchors;
}
/** Find a new anchor name with the given `prefix` and a one-indexed suffix. */
function findNewAnchor(prefix, exclude) {
    for (let i = 1; true; ++i) {
        const name = `${prefix}${i}`;
        if (!exclude.has(name))
            return name;
    }
}
function createNodeAnchors(doc, prefix) {
    const aliasObjects = [];
    const sourceObjects = new Map();
    let prevAnchors = null;
    return {
        onAnchor: (source) => {
            aliasObjects.push(source);
            prevAnchors ?? (prevAnchors = anchorNames(doc));
            const anchor = findNewAnchor(prefix, prevAnchors);
            prevAnchors.add(anchor);
            return anchor;
        },
        /**
         * With circular references, the source node is only resolved after all
         * of its child nodes are. This is why anchors are set only after all of
         * the nodes have been created.
         */
        setAnchors: () => {
            for (const source of aliasObjects) {
                const ref = sourceObjects.get(source);
                if (typeof ref === 'object' &&
                    ref.anchor &&
                    (isScalar(ref.node) || isCollection(ref.node))) {
                    ref.node.anchor = ref.anchor;
                }
                else {
                    const error = new Error('Failed to resolve repeated object (this should not happen)');
                    error.source = source;
                    throw error;
                }
            }
        },
        sourceObjects
    };
}

/**
 * Applies the JSON.parse reviver algorithm as defined in the ECMA-262 spec,
 * in section 24.5.1.1 "Runtime Semantics: InternalizeJSONProperty" of the
 * 2021 edition: https://tc39.es/ecma262/#sec-json.parse
 *
 * Includes extensions for handling Map and Set objects.
 */
function applyReviver(reviver, obj, key, val) {
    if (val && typeof val === 'object') {
        if (Array.isArray(val)) {
            for (let i = 0, len = val.length; i < len; ++i) {
                const v0 = val[i];
                const v1 = applyReviver(reviver, val, String(i), v0);
                // eslint-disable-next-line @typescript-eslint/no-array-delete
                if (v1 === undefined)
                    delete val[i];
                else if (v1 !== v0)
                    val[i] = v1;
            }
        }
        else if (val instanceof Map) {
            for (const k of Array.from(val.keys())) {
                const v0 = val.get(k);
                const v1 = applyReviver(reviver, val, k, v0);
                if (v1 === undefined)
                    val.delete(k);
                else if (v1 !== v0)
                    val.set(k, v1);
            }
        }
        else if (val instanceof Set) {
            for (const v0 of Array.from(val)) {
                const v1 = applyReviver(reviver, val, v0, v0);
                if (v1 === undefined)
                    val.delete(v0);
                else if (v1 !== v0) {
                    val.delete(v0);
                    val.add(v1);
                }
            }
        }
        else {
            for (const [k, v0] of Object.entries(val)) {
                const v1 = applyReviver(reviver, val, k, v0);
                if (v1 === undefined)
                    delete val[k];
                else if (v1 !== v0)
                    val[k] = v1;
            }
        }
    }
    return reviver.call(obj, key, val);
}

/**
 * Recursively convert any node or its contents to native JavaScript
 *
 * @param value - The input value
 * @param arg - If `value` defines a `toJSON()` method, use this
 *   as its first argument
 * @param ctx - Conversion context, originally set in Document#toJS(). If
 *   `{ keep: true }` is not set, output should be suitable for JSON
 *   stringification.
 */
function toJS(value, arg, ctx) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    if (Array.isArray(value))
        return value.map((v, i) => toJS(v, String(i), ctx));
    if (value && typeof value.toJSON === 'function') {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call
        if (!ctx || !hasAnchor(value))
            return value.toJSON(arg, ctx);
        const data = { aliasCount: 0, count: 1, res: undefined };
        ctx.anchors.set(value, data);
        ctx.onCreate = res => {
            data.res = res;
            delete ctx.onCreate;
        };
        const res = value.toJSON(arg, ctx);
        if (ctx.onCreate)
            ctx.onCreate(res);
        return res;
    }
    if (typeof value === 'bigint' && !ctx?.keep)
        return Number(value);
    return value;
}

class NodeBase {
    constructor(type) {
        Object.defineProperty(this, NODE_TYPE, { value: type });
    }
    /** Create a copy of this node.  */
    clone() {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (this.range)
            copy.range = this.range.slice();
        return copy;
    }
    /** A plain JavaScript representation of this node. */
    toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        if (!isDocument(doc))
            throw new TypeError('A document argument is required');
        const ctx = {
            anchors: new Map(),
            doc,
            keep: true,
            mapAsMap: mapAsMap === true,
            mapKeyWarned: false,
            maxAliasCount: typeof maxAliasCount === 'number' ? maxAliasCount : 100
        };
        const res = toJS(this, '', ctx);
        if (typeof onAnchor === 'function')
            for (const { count, res } of ctx.anchors.values())
                onAnchor(res, count);
        return typeof reviver === 'function'
            ? applyReviver(reviver, { '': res }, '', res)
            : res;
    }
}

class Alias extends NodeBase {
    constructor(source) {
        super(ALIAS);
        this.source = source;
        Object.defineProperty(this, 'tag', {
            set() {
                throw new Error('Alias nodes cannot have tags');
            }
        });
    }
    /**
     * Resolve the value of this alias within `doc`, finding the last
     * instance of the `source` anchor before this node.
     */
    resolve(doc, ctx) {
        if (ctx?.maxAliasCount === 0)
            throw new ReferenceError('Alias resolution is disabled');
        let nodes;
        if (ctx?.aliasResolveCache) {
            nodes = ctx.aliasResolveCache;
        }
        else {
            nodes = [];
            visit(doc, {
                Node: (_key, node) => {
                    if (isAlias(node) || hasAnchor(node))
                        nodes.push(node);
                }
            });
            if (ctx)
                ctx.aliasResolveCache = nodes;
        }
        let found = undefined;
        for (const node of nodes) {
            if (node === this)
                break;
            if (node.anchor === this.source)
                found = node;
        }
        if (found && ctx) {
            const { anchors, doc, maxAliasCount } = ctx;
            let data = anchors.get(found);
            if (!data) {
                // Resolve anchors for Node.prototype.toJS()
                toJS(found, null, ctx);
                data = anchors.get(found);
            }
            /* istanbul ignore if */
            if (data?.res === undefined) {
                const msg = 'This should not happen: Alias anchor was not resolved?';
                throw new ReferenceError(msg);
            }
            if (maxAliasCount >= 0) {
                data.count += 1;
                if (data.aliasCount === 0)
                    data.aliasCount = getAliasCount(doc, found, anchors);
                if (data.count * data.aliasCount > maxAliasCount) {
                    const msg = 'Excessive alias count indicates a resource exhaustion attack';
                    throw new ReferenceError(msg);
                }
            }
        }
        return found;
    }
    toJSON(_arg, ctx) {
        if (!ctx)
            return { source: this.source };
        const source = this.resolve(ctx.doc, ctx);
        if (!source) {
            const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new ReferenceError(msg);
        }
        return ctx.anchors.get(source).res;
    }
    toString(ctx, _onComment, _onChompKeep) {
        const src = `*${this.source}`;
        if (ctx) {
            anchorIsValid(this.source);
            if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
                const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
                throw new Error(msg);
            }
            if (ctx.implicitKey)
                return `${src} `;
        }
        return src;
    }
}
function getAliasCount(doc, node, anchors) {
    if (isAlias(node)) {
        const source = node.resolve(doc);
        const anchor = anchors && source && anchors.get(source);
        return anchor ? anchor.count * anchor.aliasCount : 0;
    }
    else if (isCollection(node)) {
        let count = 0;
        for (const item of node.items) {
            const c = getAliasCount(doc, item, anchors);
            if (c > count)
                count = c;
        }
        return count;
    }
    else if (isPair(node)) {
        const kc = getAliasCount(doc, node.key, anchors);
        const vc = getAliasCount(doc, node.value, anchors);
        return Math.max(kc, vc);
    }
    return 1;
}

const isScalarValue = (value) => !value || (typeof value !== 'function' && typeof value !== 'object');
class Scalar extends NodeBase {
    constructor(value) {
        super(SCALAR$1);
        this.value = value;
    }
    toJSON(arg, ctx) {
        return ctx?.keep ? this.value : toJS(this.value, arg, ctx);
    }
    toString() {
        return String(this.value);
    }
}
Scalar.BLOCK_FOLDED = 'BLOCK_FOLDED';
Scalar.BLOCK_LITERAL = 'BLOCK_LITERAL';
Scalar.PLAIN = 'PLAIN';
Scalar.QUOTE_DOUBLE = 'QUOTE_DOUBLE';
Scalar.QUOTE_SINGLE = 'QUOTE_SINGLE';

const defaultTagPrefix = 'tag:yaml.org,2002:';
function findTagObject(value, tagName, tags) {
    if (tagName) {
        const match = tags.filter(t => t.tag === tagName);
        const tagObj = match.find(t => !t.format) ?? match[0];
        if (!tagObj)
            throw new Error(`Tag ${tagName} not found`);
        return tagObj;
    }
    return tags.find(t => t.identify?.(value) && !t.format);
}
function createNode(value, tagName, ctx) {
    if (isDocument(value))
        value = value.contents;
    if (isNode(value))
        return value;
    if (isPair(value)) {
        const map = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
        map.items.push(value);
        return map;
    }
    if (value instanceof String ||
        value instanceof Number ||
        value instanceof Boolean ||
        (typeof BigInt !== 'undefined' && value instanceof BigInt) // not supported everywhere
    ) {
        // https://tc39.es/ecma262/#sec-serializejsonproperty
        value = value.valueOf();
    }
    const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
    // Detect duplicate references to the same object & use Alias nodes for all
    // after first. The `ref` wrapper allows for circular references to resolve.
    let ref = undefined;
    if (aliasDuplicateObjects && value && typeof value === 'object') {
        ref = sourceObjects.get(value);
        if (ref) {
            ref.anchor ?? (ref.anchor = onAnchor(value));
            return new Alias(ref.anchor);
        }
        else {
            ref = { anchor: null, node: null };
            sourceObjects.set(value, ref);
        }
    }
    if (tagName?.startsWith('!!'))
        tagName = defaultTagPrefix + tagName.slice(2);
    let tagObj = findTagObject(value, tagName, schema.tags);
    if (!tagObj) {
        if (value && typeof value.toJSON === 'function') {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-call
            value = value.toJSON();
        }
        if (!value || typeof value !== 'object') {
            const node = new Scalar(value);
            if (ref)
                ref.node = node;
            return node;
        }
        tagObj =
            value instanceof Map
                ? schema[MAP]
                : Symbol.iterator in Object(value)
                    ? schema[SEQ]
                    : schema[MAP];
    }
    if (onTagObj) {
        onTagObj(tagObj);
        delete ctx.onTagObj;
    }
    const node = tagObj?.createNode
        ? tagObj.createNode(ctx.schema, value, ctx)
        : typeof tagObj?.nodeClass?.from === 'function'
            ? tagObj.nodeClass.from(ctx.schema, value, ctx)
            : new Scalar(value);
    if (tagName)
        node.tag = tagName;
    else if (!tagObj.default)
        node.tag = tagObj.tag;
    if (ref)
        ref.node = node;
    return node;
}

function collectionFromPath(schema, path, value) {
    let v = value;
    for (let i = path.length - 1; i >= 0; --i) {
        const k = path[i];
        if (typeof k === 'number' && Number.isInteger(k) && k >= 0) {
            const a = [];
            a[k] = v;
            v = a;
        }
        else {
            v = new Map([[k, v]]);
        }
    }
    return createNode(v, undefined, {
        aliasDuplicateObjects: false,
        keepUndefined: false,
        onAnchor: () => {
            throw new Error('This should not happen, please report a bug.');
        },
        schema,
        sourceObjects: new Map()
    });
}
// Type guard is intentionally a little wrong so as to be more useful,
// as it does not cover untypable empty non-string iterables (e.g. []).
const isEmptyPath = (path) => path == null ||
    (typeof path === 'object' && !!path[Symbol.iterator]().next().done);
class Collection extends NodeBase {
    constructor(type, schema) {
        super(type);
        Object.defineProperty(this, 'schema', {
            value: schema,
            configurable: true,
            enumerable: false,
            writable: true
        });
    }
    /**
     * Create a copy of this collection.
     *
     * @param schema - If defined, overwrites the original's schema
     */
    clone(schema) {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (schema)
            copy.schema = schema;
        copy.items = copy.items.map(it => isNode(it) || isPair(it) ? it.clone(schema) : it);
        if (this.range)
            copy.range = this.range.slice();
        return copy;
    }
    /**
     * Adds a value to the collection. For `!!map` and `!!omap` the value must
     * be a Pair instance or a `{ key, value }` object, which may not have a key
     * that already exists in the map.
     */
    addIn(path, value) {
        if (isEmptyPath(path))
            this.add(value);
        else {
            const [key, ...rest] = path;
            const node = this.get(key, true);
            if (isCollection(node))
                node.addIn(rest, value);
            else if (node === undefined && this.schema)
                this.set(key, collectionFromPath(this.schema, rest, value));
            else
                throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
    }
    /**
     * Removes a value from the collection.
     * @returns `true` if the item was found and removed.
     */
    deleteIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
            return this.delete(key);
        const node = this.get(key, true);
        if (isCollection(node))
            return node.deleteIn(rest);
        else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
    /**
     * Returns item at `key`, or `undefined` if not found. By default unwraps
     * scalar values from their surrounding node; to disable set `keepScalar` to
     * `true` (collections are always returned intact).
     */
    getIn(path, keepScalar) {
        const [key, ...rest] = path;
        const node = this.get(key, true);
        if (rest.length === 0)
            return !keepScalar && isScalar(node) ? node.value : node;
        else
            return isCollection(node) ? node.getIn(rest, keepScalar) : undefined;
    }
    hasAllNullValues(allowScalar) {
        return this.items.every(node => {
            if (!isPair(node))
                return false;
            const n = node.value;
            return (n == null ||
                (allowScalar &&
                    isScalar(n) &&
                    n.value == null &&
                    !n.commentBefore &&
                    !n.comment &&
                    !n.tag));
        });
    }
    /**
     * Checks if the collection includes a value with the key `key`.
     */
    hasIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
            return this.has(key);
        const node = this.get(key, true);
        return isCollection(node) ? node.hasIn(rest) : false;
    }
    /**
     * Sets a value in this collection. For `!!set`, `value` needs to be a
     * boolean to add/remove the item from the set.
     */
    setIn(path, value) {
        const [key, ...rest] = path;
        if (rest.length === 0) {
            this.set(key, value);
        }
        else {
            const node = this.get(key, true);
            if (isCollection(node))
                node.setIn(rest, value);
            else if (node === undefined && this.schema)
                this.set(key, collectionFromPath(this.schema, rest, value));
            else
                throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
    }
}

/**
 * Stringifies a comment.
 *
 * Empty comment lines are left empty,
 * lines consisting of a single space are replaced by `#`,
 * and all other lines are prefixed with a `#`.
 */
const stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, '#');
function indentComment(comment, indent) {
    if (/^\n+$/.test(comment))
        return comment.substring(1);
    return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
}
const lineComment = (str, indent, comment) => str.endsWith('\n')
    ? indentComment(comment, indent)
    : comment.includes('\n')
        ? '\n' + indentComment(comment, indent)
        : (str.endsWith(' ') ? '' : ' ') + comment;

const FOLD_FLOW = 'flow';
const FOLD_BLOCK = 'block';
const FOLD_QUOTED = 'quoted';
/**
 * Tries to keep input at up to `lineWidth` characters, splitting only on spaces
 * not followed by newlines or spaces unless `mode` is `'quoted'`. Lines are
 * terminated with `\n` and started with `indent`.
 */
function foldFlowLines(text, indent, mode = 'flow', { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
    if (!lineWidth || lineWidth < 0)
        return text;
    if (lineWidth < minContentWidth)
        minContentWidth = 0;
    const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
    if (text.length <= endStep)
        return text;
    const folds = [];
    const escapedFolds = {};
    let end = lineWidth - indent.length;
    if (typeof indentAtStart === 'number') {
        if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
            folds.push(0);
        else
            end = lineWidth - indentAtStart;
    }
    let split = undefined;
    let prev = undefined;
    let overflow = false;
    let i = -1;
    let escStart = -1;
    let escEnd = -1;
    if (mode === FOLD_BLOCK) {
        i = consumeMoreIndentedLines(text, i, indent.length);
        if (i !== -1)
            end = i + endStep;
    }
    for (let ch; (ch = text[(i += 1)]);) {
        if (mode === FOLD_QUOTED && ch === '\\') {
            escStart = i;
            switch (text[i + 1]) {
                case 'x':
                    i += 3;
                    break;
                case 'u':
                    i += 5;
                    break;
                case 'U':
                    i += 9;
                    break;
                default:
                    i += 1;
            }
            escEnd = i;
        }
        if (ch === '\n') {
            if (mode === FOLD_BLOCK)
                i = consumeMoreIndentedLines(text, i, indent.length);
            end = i + indent.length + endStep;
            split = undefined;
        }
        else {
            if (ch === ' ' &&
                prev &&
                prev !== ' ' &&
                prev !== '\n' &&
                prev !== '\t') {
                // space surrounded by non-space can be replaced with newline + indent
                const next = text[i + 1];
                if (next && next !== ' ' && next !== '\n' && next !== '\t')
                    split = i;
            }
            if (i >= end) {
                if (split) {
                    folds.push(split);
                    end = split + endStep;
                    split = undefined;
                }
                else if (mode === FOLD_QUOTED) {
                    // white-space collected at end may stretch past lineWidth
                    while (prev === ' ' || prev === '\t') {
                        prev = ch;
                        ch = text[(i += 1)];
                        overflow = true;
                    }
                    // Account for newline escape, but don't break preceding escape
                    const j = i > escEnd + 1 ? i - 2 : escStart - 1;
                    // Bail out if lineWidth & minContentWidth are shorter than an escape string
                    if (escapedFolds[j])
                        return text;
                    folds.push(j);
                    escapedFolds[j] = true;
                    end = j + endStep;
                    split = undefined;
                }
                else {
                    overflow = true;
                }
            }
        }
        prev = ch;
    }
    if (overflow && onOverflow)
        onOverflow();
    if (folds.length === 0)
        return text;
    if (onFold)
        onFold();
    let res = text.slice(0, folds[0]);
    for (let i = 0; i < folds.length; ++i) {
        const fold = folds[i];
        const end = folds[i + 1] || text.length;
        if (fold === 0)
            res = `\n${indent}${text.slice(0, end)}`;
        else {
            if (mode === FOLD_QUOTED && escapedFolds[fold])
                res += `${text[fold]}\\`;
            res += `\n${indent}${text.slice(fold + 1, end)}`;
        }
    }
    return res;
}
/**
 * Presumes `i + 1` is at the start of a line
 * @returns index of last newline in more-indented block
 */
function consumeMoreIndentedLines(text, i, indent) {
    let end = i;
    let start = i + 1;
    let ch = text[start];
    while (ch === ' ' || ch === '\t') {
        if (i < start + indent) {
            ch = text[++i];
        }
        else {
            do {
                ch = text[++i];
            } while (ch && ch !== '\n');
            end = i;
            start = i + 1;
            ch = text[start];
        }
    }
    return end;
}

const getFoldOptions = (ctx, isBlock) => ({
    indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
    lineWidth: ctx.options.lineWidth,
    minContentWidth: ctx.options.minContentWidth
});
// Also checks for lines starting with %, as parsing the output as YAML 1.1 will
// presume that's starting a new document.
const containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
function lineLengthOverLimit(str, lineWidth, indentLength) {
    if (!lineWidth || lineWidth < 0)
        return false;
    const limit = lineWidth - indentLength;
    const strLen = str.length;
    if (strLen <= limit)
        return false;
    for (let i = 0, start = 0; i < strLen; ++i) {
        if (str[i] === '\n') {
            if (i - start > limit)
                return true;
            start = i + 1;
            if (strLen - start <= limit)
                return false;
        }
    }
    return true;
}
function doubleQuotedString(value, ctx) {
    const json = JSON.stringify(value);
    if (ctx.options.doubleQuotedAsJSON)
        return json;
    const { implicitKey } = ctx;
    const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
    const indent = ctx.indent || (containsDocumentMarker(value) ? '  ' : '');
    let str = '';
    let start = 0;
    for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
        if (ch === ' ' && json[i + 1] === '\\' && json[i + 2] === 'n') {
            // space before newline needs to be escaped to not be folded
            str += json.slice(start, i) + '\\ ';
            i += 1;
            start = i;
            ch = '\\';
        }
        if (ch === '\\')
            switch (json[i + 1]) {
                case 'u':
                    {
                        str += json.slice(start, i);
                        const code = json.substr(i + 2, 4);
                        switch (code) {
                            case '0000':
                                str += '\\0';
                                break;
                            case '0007':
                                str += '\\a';
                                break;
                            case '000b':
                                str += '\\v';
                                break;
                            case '001b':
                                str += '\\e';
                                break;
                            case '0085':
                                str += '\\N';
                                break;
                            case '00a0':
                                str += '\\_';
                                break;
                            case '2028':
                                str += '\\L';
                                break;
                            case '2029':
                                str += '\\P';
                                break;
                            default:
                                if (code.substr(0, 2) === '00')
                                    str += '\\x' + code.substr(2);
                                else
                                    str += json.substr(i, 6);
                        }
                        i += 5;
                        start = i + 1;
                    }
                    break;
                case 'n':
                    if (implicitKey ||
                        json[i + 2] === '"' ||
                        json.length < minMultiLineLength) {
                        i += 1;
                    }
                    else {
                        // folding will eat first newline
                        str += json.slice(start, i) + '\n\n';
                        while (json[i + 2] === '\\' &&
                            json[i + 3] === 'n' &&
                            json[i + 4] !== '"') {
                            str += '\n';
                            i += 2;
                        }
                        str += indent;
                        // space after newline needs to be escaped to not be folded
                        if (json[i + 2] === ' ')
                            str += '\\';
                        i += 1;
                        start = i + 1;
                    }
                    break;
                default:
                    i += 1;
            }
    }
    str = start ? str + json.slice(start) : json;
    return implicitKey
        ? str
        : foldFlowLines(str, indent, FOLD_QUOTED, getFoldOptions(ctx, false));
}
function singleQuotedString(value, ctx) {
    if (ctx.options.singleQuote === false ||
        (ctx.implicitKey && value.includes('\n')) ||
        /[ \t]\n|\n[ \t]/.test(value) // single quoted string can't have leading or trailing whitespace around newline
    )
        return doubleQuotedString(value, ctx);
    const indent = ctx.indent || (containsDocumentMarker(value) ? '  ' : '');
    const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&\n${indent}`) + "'";
    return ctx.implicitKey
        ? res
        : foldFlowLines(res, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function quotedString(value, ctx) {
    const { singleQuote } = ctx.options;
    let qs;
    if (singleQuote === false)
        qs = doubleQuotedString;
    else {
        const hasDouble = value.includes('"');
        const hasSingle = value.includes("'");
        if (hasDouble && !hasSingle)
            qs = singleQuotedString;
        else if (hasSingle && !hasDouble)
            qs = doubleQuotedString;
        else
            qs = singleQuote ? singleQuotedString : doubleQuotedString;
    }
    return qs(value, ctx);
}
// The negative lookbehind avoids a polynomial search,
// but isn't supported yet on Safari: https://caniuse.com/js-regexp-lookbehind
let blockEndNewlines;
try {
    blockEndNewlines = new RegExp('(^|(?<!\n))\n+(?!\n|$)', 'g');
}
catch {
    blockEndNewlines = /\n+(?!\n|$)/g;
}
function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
    const { blockQuote, commentString, lineWidth } = ctx.options;
    // 1. Block can't end in whitespace unless the last line is non-empty.
    // 2. Strings consisting of only whitespace are best rendered explicitly.
    if (!blockQuote || /\n[\t ]+$/.test(value)) {
        return quotedString(value, ctx);
    }
    const indent = ctx.indent ||
        (ctx.forceBlockIndent || containsDocumentMarker(value) ? '  ' : '');
    const literal = blockQuote === 'literal'
        ? true
        : blockQuote === 'folded' || type === Scalar.BLOCK_FOLDED
            ? false
            : type === Scalar.BLOCK_LITERAL
                ? true
                : !lineLengthOverLimit(value, lineWidth, indent.length);
    if (!value)
        return literal ? '|\n' : '>\n';
    // determine chomping from whitespace at value end
    let chomp;
    let endStart;
    for (endStart = value.length; endStart > 0; --endStart) {
        const ch = value[endStart - 1];
        if (ch !== '\n' && ch !== '\t' && ch !== ' ')
            break;
    }
    let end = value.substring(endStart);
    const endNlPos = end.indexOf('\n');
    if (endNlPos === -1) {
        chomp = '-'; // strip
    }
    else if (value === end || endNlPos !== end.length - 1) {
        chomp = '+'; // keep
        if (onChompKeep)
            onChompKeep();
    }
    else {
        chomp = ''; // clip
    }
    if (end) {
        value = value.slice(0, -end.length);
        if (end[end.length - 1] === '\n')
            end = end.slice(0, -1);
        end = end.replace(blockEndNewlines, `$&${indent}`);
    }
    // determine indent indicator from whitespace at value start
    let startWithSpace = false;
    let startEnd;
    let startNlPos = -1;
    for (startEnd = 0; startEnd < value.length; ++startEnd) {
        const ch = value[startEnd];
        if (ch === ' ')
            startWithSpace = true;
        else if (ch === '\n')
            startNlPos = startEnd;
        else
            break;
    }
    let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
    if (start) {
        value = value.substring(start.length);
        start = start.replace(/\n+/g, `$&${indent}`);
    }
    const indentSize = indent ? '2' : '1'; // root is at -1
    // Leading | or > is added later
    let header = (startWithSpace ? indentSize : '') + chomp;
    if (comment) {
        header += ' ' + commentString(comment.replace(/ ?[\r\n]+/g, ' '));
        if (onComment)
            onComment();
    }
    if (!literal) {
        const foldedValue = value
            .replace(/\n+/g, '\n$&')
            .replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, '$1$2') // more-indented lines aren't folded
            //                ^ more-ind. ^ empty     ^ capture next empty lines only at end of indent
            .replace(/\n+/g, `$&${indent}`);
        let literalFallback = false;
        const foldOptions = getFoldOptions(ctx, true);
        if (blockQuote !== 'folded' && type !== Scalar.BLOCK_FOLDED) {
            foldOptions.onOverflow = () => {
                literalFallback = true;
            };
        }
        const body = foldFlowLines(`${start}${foldedValue}${end}`, indent, FOLD_BLOCK, foldOptions);
        if (!literalFallback)
            return `>${header}\n${indent}${body}`;
    }
    value = value.replace(/\n+/g, `$&${indent}`);
    return `|${header}\n${indent}${start}${value}${end}`;
}
function plainString(item, ctx, onComment, onChompKeep) {
    const { type, value } = item;
    const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
    if ((implicitKey && value.includes('\n')) ||
        (inFlow && /[[\]{},]/.test(value))) {
        return quotedString(value, ctx);
    }
    if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
        // not allowed:
        // - '-' or '?'
        // - start with an indicator character (except [?:-]) or /[?-] /
        // - '\n ', ': ' or ' \n' anywhere
        // - '#' not preceded by a non-space char
        // - end with ' ' or ':'
        return implicitKey || inFlow || !value.includes('\n')
            ? quotedString(value, ctx)
            : blockString(item, ctx, onComment, onChompKeep);
    }
    if (!implicitKey &&
        !inFlow &&
        type !== Scalar.PLAIN &&
        value.includes('\n')) {
        // Where allowed & type not set explicitly, prefer block style for multiline strings
        return blockString(item, ctx, onComment, onChompKeep);
    }
    if (containsDocumentMarker(value)) {
        if (indent === '') {
            ctx.forceBlockIndent = true;
            return blockString(item, ctx, onComment, onChompKeep);
        }
        else if (implicitKey && indent === indentStep) {
            return quotedString(value, ctx);
        }
    }
    const str = value.replace(/\n+/g, `$&\n${indent}`);
    // Verify that output will be parsed as a string, as e.g. plain numbers and
    // booleans get parsed with those types in v1.2 (e.g. '42', 'true' & '0.9e-3'),
    // and others in v1.1.
    if (actualString) {
        const test = (tag) => tag.default && tag.tag !== 'tag:yaml.org,2002:str' && tag.test?.test(str);
        const { compat, tags } = ctx.doc.schema;
        if (tags.some(test) || compat?.some(test))
            return quotedString(value, ctx);
    }
    return implicitKey
        ? str
        : foldFlowLines(str, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function stringifyString(item, ctx, onComment, onChompKeep) {
    const { implicitKey, inFlow } = ctx;
    const ss = typeof item.value === 'string'
        ? item
        : Object.assign({}, item, { value: String(item.value) });
    let { type } = item;
    if (type !== Scalar.QUOTE_DOUBLE) {
        // force double quotes on control characters & unpaired surrogates
        if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
            type = Scalar.QUOTE_DOUBLE;
    }
    const _stringify = (_type) => {
        switch (_type) {
            case Scalar.BLOCK_FOLDED:
            case Scalar.BLOCK_LITERAL:
                return implicitKey || inFlow
                    ? quotedString(ss.value, ctx) // blocks are not valid inside flow containers
                    : blockString(ss, ctx, onComment, onChompKeep);
            case Scalar.QUOTE_DOUBLE:
                return doubleQuotedString(ss.value, ctx);
            case Scalar.QUOTE_SINGLE:
                return singleQuotedString(ss.value, ctx);
            case Scalar.PLAIN:
                return plainString(ss, ctx, onComment, onChompKeep);
            default:
                return null;
        }
    };
    let res = _stringify(type);
    if (res === null) {
        const { defaultKeyType, defaultStringType } = ctx.options;
        const t = (implicitKey && defaultKeyType) || defaultStringType;
        res = _stringify(t);
        if (res === null)
            throw new Error(`Unsupported default string type ${t}`);
    }
    return res;
}

function createStringifyContext(doc, options) {
    const opt = Object.assign({
        blockQuote: true,
        commentString: stringifyComment,
        defaultKeyType: null,
        defaultStringType: 'PLAIN',
        directives: null,
        doubleQuotedAsJSON: false,
        doubleQuotedMinMultiLineLength: 40,
        falseStr: 'false',
        flowCollectionPadding: true,
        indentSeq: true,
        lineWidth: 80,
        minContentWidth: 20,
        nullStr: 'null',
        simpleKeys: false,
        singleQuote: null,
        trailingComma: false,
        trueStr: 'true',
        verifyAliasOrder: true
    }, doc.schema.toStringOptions, options);
    let inFlow;
    switch (opt.collectionStyle) {
        case 'block':
            inFlow = false;
            break;
        case 'flow':
            inFlow = true;
            break;
        default:
            inFlow = null;
    }
    return {
        anchors: new Set(),
        doc,
        flowCollectionPadding: opt.flowCollectionPadding ? ' ' : '',
        indent: '',
        indentStep: typeof opt.indent === 'number' ? ' '.repeat(opt.indent) : '  ',
        inFlow,
        options: opt
    };
}
function getTagObject(tags, item) {
    if (item.tag) {
        const match = tags.filter(t => t.tag === item.tag);
        if (match.length > 0)
            return match.find(t => t.format === item.format) ?? match[0];
    }
    let tagObj = undefined;
    let obj;
    if (isScalar(item)) {
        obj = item.value;
        let match = tags.filter(t => t.identify?.(obj));
        if (match.length > 1) {
            const testMatch = match.filter(t => t.test);
            if (testMatch.length > 0)
                match = testMatch;
        }
        tagObj =
            match.find(t => t.format === item.format) ?? match.find(t => !t.format);
    }
    else {
        obj = item;
        tagObj = tags.find(t => t.nodeClass && obj instanceof t.nodeClass);
    }
    if (!tagObj) {
        const name = obj?.constructor?.name ?? (obj === null ? 'null' : typeof obj);
        throw new Error(`Tag not resolved for ${name} value`);
    }
    return tagObj;
}
// needs to be called before value stringifier to allow for circular anchor refs
function stringifyProps(node, tagObj, { anchors, doc }) {
    if (!doc.directives)
        return '';
    const props = [];
    const anchor = (isScalar(node) || isCollection(node)) && node.anchor;
    if (anchor && anchorIsValid(anchor)) {
        anchors.add(anchor);
        props.push(`&${anchor}`);
    }
    const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
    if (tag)
        props.push(doc.directives.tagString(tag));
    return props.join(' ');
}
function stringify$1(item, ctx, onComment, onChompKeep) {
    if (isPair(item))
        return item.toString(ctx, onComment, onChompKeep);
    if (isAlias(item)) {
        if (ctx.doc.directives)
            return item.toString(ctx);
        if (ctx.resolvedAliases?.has(item)) {
            throw new TypeError(`Cannot stringify circular structure without alias nodes`);
        }
        else {
            if (ctx.resolvedAliases)
                ctx.resolvedAliases.add(item);
            else
                ctx.resolvedAliases = new Set([item]);
            item = item.resolve(ctx.doc);
        }
    }
    let tagObj = undefined;
    const node = isNode(item)
        ? item
        : ctx.doc.createNode(item, { onTagObj: o => (tagObj = o) });
    tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
    const props = stringifyProps(node, tagObj, ctx);
    if (props.length > 0)
        ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
    const str = typeof tagObj.stringify === 'function'
        ? tagObj.stringify(node, ctx, onComment, onChompKeep)
        : isScalar(node)
            ? stringifyString(node, ctx, onComment, onChompKeep)
            : node.toString(ctx, onComment, onChompKeep);
    if (!props)
        return str;
    return isScalar(node) || str[0] === '{' || str[0] === '['
        ? `${props} ${str}`
        : `${props}\n${ctx.indent}${str}`;
}

function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
    const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
    let keyComment = (isNode(key) && key.comment) || null;
    if (simpleKeys) {
        if (keyComment) {
            throw new Error('With simple keys, key nodes cannot have comments');
        }
        if (isCollection(key) || (!isNode(key) && typeof key === 'object')) {
            const msg = 'With simple keys, collection cannot be used as a key value';
            throw new Error(msg);
        }
    }
    let explicitKey = !simpleKeys &&
        (!key ||
            (keyComment && value == null && !ctx.inFlow) ||
            isCollection(key) ||
            (isScalar(key)
                ? key.type === Scalar.BLOCK_FOLDED || key.type === Scalar.BLOCK_LITERAL
                : typeof key === 'object'));
    ctx = Object.assign({}, ctx, {
        allNullValues: false,
        implicitKey: !explicitKey && (simpleKeys || !allNullValues),
        indent: indent + indentStep
    });
    let keyCommentDone = false;
    let chompKeep = false;
    let str = stringify$1(key, ctx, () => (keyCommentDone = true), () => (chompKeep = true));
    if (!explicitKey && !ctx.inFlow && str.length > 1024) {
        if (simpleKeys)
            throw new Error('With simple keys, single line scalar must not span more than 1024 characters');
        explicitKey = true;
    }
    if (ctx.inFlow) {
        if (allNullValues || value == null) {
            if (keyCommentDone && onComment)
                onComment();
            return str === '' ? '?' : explicitKey ? `? ${str}` : str;
        }
    }
    else if ((allNullValues && !simpleKeys) || (value == null && explicitKey)) {
        str = `? ${str}`;
        if (keyComment && !keyCommentDone) {
            str += lineComment(str, ctx.indent, commentString(keyComment));
        }
        else if (chompKeep && onChompKeep)
            onChompKeep();
        return str;
    }
    if (keyCommentDone)
        keyComment = null;
    if (explicitKey) {
        if (keyComment)
            str += lineComment(str, ctx.indent, commentString(keyComment));
        str = `? ${str}\n${indent}:`;
    }
    else {
        str = `${str}:`;
        if (keyComment)
            str += lineComment(str, ctx.indent, commentString(keyComment));
    }
    let vsb, vcb, valueComment;
    if (isNode(value)) {
        vsb = !!value.spaceBefore;
        vcb = value.commentBefore;
        valueComment = value.comment;
    }
    else {
        vsb = false;
        vcb = null;
        valueComment = null;
        if (value && typeof value === 'object')
            value = doc.createNode(value);
    }
    ctx.implicitKey = false;
    if (!explicitKey && !keyComment && isScalar(value))
        ctx.indentAtStart = str.length + 1;
    chompKeep = false;
    if (!indentSeq &&
        indentStep.length >= 2 &&
        !ctx.inFlow &&
        !explicitKey &&
        isSeq(value) &&
        !value.flow &&
        !value.tag &&
        !value.anchor) {
        // If indentSeq === false, consider '- ' as part of indentation where possible
        ctx.indent = ctx.indent.substring(2);
    }
    let valueCommentDone = false;
    const valueStr = stringify$1(value, ctx, () => (valueCommentDone = true), () => (chompKeep = true));
    let ws = ' ';
    if (keyComment || vsb || vcb) {
        ws = vsb ? '\n' : '';
        if (vcb) {
            const cs = commentString(vcb);
            ws += `\n${indentComment(cs, ctx.indent)}`;
        }
        if (valueStr === '' && !ctx.inFlow) {
            if (ws === '\n' && valueComment)
                ws = '\n\n';
        }
        else {
            ws += `\n${ctx.indent}`;
        }
    }
    else if (!explicitKey && isCollection(value)) {
        const vs0 = valueStr[0];
        const nl0 = valueStr.indexOf('\n');
        const hasNewline = nl0 !== -1;
        const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
        if (hasNewline || !flow) {
            let hasPropsLine = false;
            if (hasNewline && (vs0 === '&' || vs0 === '!')) {
                let sp0 = valueStr.indexOf(' ');
                if (vs0 === '&' &&
                    sp0 !== -1 &&
                    sp0 < nl0 &&
                    valueStr[sp0 + 1] === '!') {
                    sp0 = valueStr.indexOf(' ', sp0 + 1);
                }
                if (sp0 === -1 || nl0 < sp0)
                    hasPropsLine = true;
            }
            if (!hasPropsLine)
                ws = `\n${ctx.indent}`;
        }
    }
    else if (valueStr === '' || valueStr[0] === '\n') {
        ws = '';
    }
    str += ws + valueStr;
    if (ctx.inFlow) {
        if (valueCommentDone && onComment)
            onComment();
    }
    else if (valueComment && !valueCommentDone) {
        str += lineComment(str, ctx.indent, commentString(valueComment));
    }
    else if (chompKeep && onChompKeep) {
        onChompKeep();
    }
    return str;
}

function warn(logLevel, warning) {
    if (logLevel === 'debug' || logLevel === 'warn') {
        console.warn(warning);
    }
}

// If the value associated with a merge key is a single mapping node, each of
// its key/value pairs is inserted into the current mapping, unless the key
// already exists in it. If the value associated with the merge key is a
// sequence, then this sequence is expected to contain mapping nodes and each
// of these nodes is merged in turn according to its order in the sequence.
// Keys in mapping nodes earlier in the sequence override keys specified in
// later mapping nodes. -- http://yaml.org/type/merge.html
const MERGE_KEY = '<<';
const merge = {
    identify: value => value === MERGE_KEY ||
        (typeof value === 'symbol' && value.description === MERGE_KEY),
    default: 'key',
    tag: 'tag:yaml.org,2002:merge',
    test: /^<<$/,
    resolve: () => Object.assign(new Scalar(Symbol(MERGE_KEY)), {
        addToJSMap: addMergeToJSMap
    }),
    stringify: () => MERGE_KEY
};
const isMergeKey = (ctx, key) => (merge.identify(key) ||
    (isScalar(key) &&
        (!key.type || key.type === Scalar.PLAIN) &&
        merge.identify(key.value))) &&
    ctx?.doc.schema.tags.some(tag => tag.tag === merge.tag && tag.default);
function addMergeToJSMap(ctx, map, value) {
    const source = resolveAliasValue(ctx, value);
    if (isSeq(source))
        for (const it of source.items)
            mergeValue(ctx, map, it);
    else if (Array.isArray(source))
        for (const it of source)
            mergeValue(ctx, map, it);
    else
        mergeValue(ctx, map, source);
}
function mergeValue(ctx, map, value) {
    const source = resolveAliasValue(ctx, value);
    if (!isMap(source))
        throw new Error('Merge sources must be maps or map aliases');
    const srcMap = source.toJSON(null, ctx, Map);
    for (const [key, value] of srcMap) {
        if (map instanceof Map) {
            if (!map.has(key))
                map.set(key, value);
        }
        else if (map instanceof Set) {
            map.add(key);
        }
        else if (!Object.prototype.hasOwnProperty.call(map, key)) {
            Object.defineProperty(map, key, {
                value,
                writable: true,
                enumerable: true,
                configurable: true
            });
        }
    }
    return map;
}
function resolveAliasValue(ctx, value) {
    return ctx && isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
}

function addPairToJSMap(ctx, map, { key, value }) {
    if (isNode(key) && key.addToJSMap)
        key.addToJSMap(ctx, map, value);
    // TODO: Should drop this special case for bare << handling
    else if (isMergeKey(ctx, key))
        addMergeToJSMap(ctx, map, value);
    else {
        const jsKey = toJS(key, '', ctx);
        if (map instanceof Map) {
            map.set(jsKey, toJS(value, jsKey, ctx));
        }
        else if (map instanceof Set) {
            map.add(jsKey);
        }
        else {
            const stringKey = stringifyKey(key, jsKey, ctx);
            const jsValue = toJS(value, stringKey, ctx);
            if (stringKey in map)
                Object.defineProperty(map, stringKey, {
                    value: jsValue,
                    writable: true,
                    enumerable: true,
                    configurable: true
                });
            else
                map[stringKey] = jsValue;
        }
    }
    return map;
}
function stringifyKey(key, jsKey, ctx) {
    if (jsKey === null)
        return '';
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    if (typeof jsKey !== 'object')
        return String(jsKey);
    if (isNode(key) && ctx?.doc) {
        const strCtx = createStringifyContext(ctx.doc, {});
        strCtx.anchors = new Set();
        for (const node of ctx.anchors.keys())
            strCtx.anchors.add(node.anchor);
        strCtx.inFlow = true;
        strCtx.inStringifyKey = true;
        const strKey = key.toString(strCtx);
        if (!ctx.mapKeyWarned) {
            let jsonStr = JSON.stringify(strKey);
            if (jsonStr.length > 40)
                jsonStr = jsonStr.substring(0, 36) + '..."';
            warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
            ctx.mapKeyWarned = true;
        }
        return strKey;
    }
    return JSON.stringify(jsKey);
}

function createPair(key, value, ctx) {
    const k = createNode(key, undefined, ctx);
    const v = createNode(value, undefined, ctx);
    return new Pair(k, v);
}
class Pair {
    constructor(key, value = null) {
        Object.defineProperty(this, NODE_TYPE, { value: PAIR });
        this.key = key;
        this.value = value;
    }
    clone(schema) {
        let { key, value } = this;
        if (isNode(key))
            key = key.clone(schema);
        if (isNode(value))
            value = value.clone(schema);
        return new Pair(key, value);
    }
    toJSON(_, ctx) {
        const pair = ctx?.mapAsMap ? new Map() : {};
        return addPairToJSMap(ctx, pair, this);
    }
    toString(ctx, onComment, onChompKeep) {
        return ctx?.doc
            ? stringifyPair(this, ctx, onComment, onChompKeep)
            : JSON.stringify(this);
    }
}

function stringifyCollection(collection, ctx, options) {
    const flow = ctx.inFlow ?? collection.flow;
    const stringify = flow ? stringifyFlowCollection : stringifyBlockCollection;
    return stringify(collection, ctx, options);
}
function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
    const { indent, options: { commentString } } = ctx;
    const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
    let chompKeep = false; // flag for the preceding node's status
    const lines = [];
    for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment = null;
        if (isNode(item)) {
            if (!chompKeep && item.spaceBefore)
                lines.push('');
            addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
            if (item.comment)
                comment = item.comment;
        }
        else if (isPair(item)) {
            const ik = isNode(item.key) ? item.key : null;
            if (ik) {
                if (!chompKeep && ik.spaceBefore)
                    lines.push('');
                addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
            }
        }
        chompKeep = false;
        let str = stringify$1(item, itemCtx, () => (comment = null), () => (chompKeep = true));
        if (comment)
            str += lineComment(str, itemIndent, commentString(comment));
        if (chompKeep && comment)
            chompKeep = false;
        lines.push(blockItemPrefix + str);
    }
    let str;
    if (lines.length === 0) {
        str = flowChars.start + flowChars.end;
    }
    else {
        str = lines[0];
        for (let i = 1; i < lines.length; ++i) {
            const line = lines[i];
            str += line ? `\n${indent}${line}` : '\n';
        }
    }
    if (comment) {
        str += '\n' + indentComment(commentString(comment), indent);
        if (onComment)
            onComment();
    }
    else if (chompKeep && onChompKeep)
        onChompKeep();
    return str;
}
function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
    const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
    itemIndent += indentStep;
    const itemCtx = Object.assign({}, ctx, {
        indent: itemIndent,
        inFlow: true,
        type: null
    });
    let reqNewline = false;
    let linesAtValue = 0;
    const lines = [];
    for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment = null;
        if (isNode(item)) {
            if (item.spaceBefore)
                lines.push('');
            addCommentBefore(ctx, lines, item.commentBefore, false);
            if (item.comment)
                comment = item.comment;
        }
        else if (isPair(item)) {
            const ik = isNode(item.key) ? item.key : null;
            if (ik) {
                if (ik.spaceBefore)
                    lines.push('');
                addCommentBefore(ctx, lines, ik.commentBefore, false);
                if (ik.comment)
                    reqNewline = true;
            }
            const iv = isNode(item.value) ? item.value : null;
            if (iv) {
                if (iv.comment)
                    comment = iv.comment;
                if (iv.commentBefore)
                    reqNewline = true;
            }
            else if (item.value == null && ik?.comment) {
                comment = ik.comment;
            }
        }
        if (comment)
            reqNewline = true;
        let str = stringify$1(item, itemCtx, () => (comment = null));
        reqNewline || (reqNewline = lines.length > linesAtValue || str.includes('\n'));
        if (i < items.length - 1) {
            str += ',';
        }
        else if (ctx.options.trailingComma) {
            if (ctx.options.lineWidth > 0) {
                reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) +
                    (str.length + 2) >
                    ctx.options.lineWidth);
            }
            if (reqNewline) {
                str += ',';
            }
        }
        if (comment)
            str += lineComment(str, itemIndent, commentString(comment));
        lines.push(str);
        linesAtValue = lines.length;
    }
    const { start, end } = flowChars;
    if (lines.length === 0) {
        return start + end;
    }
    else {
        if (!reqNewline) {
            const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
            reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
        }
        if (reqNewline) {
            let str = start;
            for (const line of lines)
                str += line ? `\n${indentStep}${indent}${line}` : '\n';
            return `${str}\n${indent}${end}`;
        }
        else {
            return `${start}${fcPadding}${lines.join(' ')}${fcPadding}${end}`;
        }
    }
}
function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
    if (comment && chompKeep)
        comment = comment.replace(/^\n+/, '');
    if (comment) {
        const ic = indentComment(commentString(comment), indent);
        lines.push(ic.trimStart()); // Avoid double indent on first line
    }
}

function findPair(items, key) {
    const k = isScalar(key) ? key.value : key;
    for (const it of items) {
        if (isPair(it)) {
            if (it.key === key || it.key === k)
                return it;
            if (isScalar(it.key) && it.key.value === k)
                return it;
        }
    }
    return undefined;
}
class YAMLMap extends Collection {
    static get tagName() {
        return 'tag:yaml.org,2002:map';
    }
    constructor(schema) {
        super(MAP, schema);
        this.items = [];
    }
    /**
     * A generic collection parsing method that can be extended
     * to other node classes that inherit from YAMLMap
     */
    static from(schema, obj, ctx) {
        const { keepUndefined, replacer } = ctx;
        const map = new this(schema);
        const add = (key, value) => {
            if (typeof replacer === 'function')
                value = replacer.call(obj, key, value);
            else if (Array.isArray(replacer) && !replacer.includes(key))
                return;
            if (value !== undefined || keepUndefined)
                map.items.push(createPair(key, value, ctx));
        };
        if (obj instanceof Map) {
            for (const [key, value] of obj)
                add(key, value);
        }
        else if (obj && typeof obj === 'object') {
            for (const key of Object.keys(obj))
                add(key, obj[key]);
        }
        if (typeof schema.sortMapEntries === 'function') {
            map.items.sort(schema.sortMapEntries);
        }
        return map;
    }
    /**
     * Adds a value to the collection.
     *
     * @param overwrite - If not set `true`, using a key that is already in the
     *   collection will throw. Otherwise, overwrites the previous value.
     */
    add(pair, overwrite) {
        let _pair;
        if (isPair(pair))
            _pair = pair;
        else if (!pair || typeof pair !== 'object' || !('key' in pair)) {
            // In TypeScript, this never happens.
            _pair = new Pair(pair, pair?.value);
        }
        else
            _pair = new Pair(pair.key, pair.value);
        const prev = findPair(this.items, _pair.key);
        const sortEntries = this.schema?.sortMapEntries;
        if (prev) {
            if (!overwrite)
                throw new Error(`Key ${_pair.key} already set`);
            // For scalars, keep the old node & its comments and anchors
            if (isScalar(prev.value) && isScalarValue(_pair.value))
                prev.value.value = _pair.value;
            else
                prev.value = _pair.value;
        }
        else if (sortEntries) {
            const i = this.items.findIndex(item => sortEntries(_pair, item) < 0);
            if (i === -1)
                this.items.push(_pair);
            else
                this.items.splice(i, 0, _pair);
        }
        else {
            this.items.push(_pair);
        }
    }
    delete(key) {
        const it = findPair(this.items, key);
        if (!it)
            return false;
        const del = this.items.splice(this.items.indexOf(it), 1);
        return del.length > 0;
    }
    get(key, keepScalar) {
        const it = findPair(this.items, key);
        const node = it?.value;
        return (!keepScalar && isScalar(node) ? node.value : node) ?? undefined;
    }
    has(key) {
        return !!findPair(this.items, key);
    }
    set(key, value) {
        this.add(new Pair(key, value), true);
    }
    /**
     * @param ctx - Conversion context, originally set in Document#toJS()
     * @param {Class} Type - If set, forces the returned collection type
     * @returns Instance of Type, Map, or Object
     */
    toJSON(_, ctx, Type) {
        const map = Type ? new Type() : ctx?.mapAsMap ? new Map() : {};
        if (ctx?.onCreate)
            ctx.onCreate(map);
        for (const item of this.items)
            addPairToJSMap(ctx, map, item);
        return map;
    }
    toString(ctx, onComment, onChompKeep) {
        if (!ctx)
            return JSON.stringify(this);
        for (const item of this.items) {
            if (!isPair(item))
                throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
        }
        if (!ctx.allNullValues && this.hasAllNullValues(false))
            ctx = Object.assign({}, ctx, { allNullValues: true });
        return stringifyCollection(this, ctx, {
            blockItemPrefix: '',
            flowChars: { start: '{', end: '}' },
            itemIndent: ctx.indent || '',
            onChompKeep,
            onComment
        });
    }
}

const map = {
    collection: 'map',
    default: true,
    nodeClass: YAMLMap,
    tag: 'tag:yaml.org,2002:map',
    resolve(map, onError) {
        if (!isMap(map))
            onError('Expected a mapping for this tag');
        return map;
    },
    createNode: (schema, obj, ctx) => YAMLMap.from(schema, obj, ctx)
};

class YAMLSeq extends Collection {
    static get tagName() {
        return 'tag:yaml.org,2002:seq';
    }
    constructor(schema) {
        super(SEQ, schema);
        this.items = [];
    }
    add(value) {
        this.items.push(value);
    }
    /**
     * Removes a value from the collection.
     *
     * `key` must contain a representation of an integer for this to succeed.
     * It may be wrapped in a `Scalar`.
     *
     * @returns `true` if the item was found and removed.
     */
    delete(key) {
        const idx = asItemIndex(key);
        if (typeof idx !== 'number')
            return false;
        const del = this.items.splice(idx, 1);
        return del.length > 0;
    }
    get(key, keepScalar) {
        const idx = asItemIndex(key);
        if (typeof idx !== 'number')
            return undefined;
        const it = this.items[idx];
        return !keepScalar && isScalar(it) ? it.value : it;
    }
    /**
     * Checks if the collection includes a value with the key `key`.
     *
     * `key` must contain a representation of an integer for this to succeed.
     * It may be wrapped in a `Scalar`.
     */
    has(key) {
        const idx = asItemIndex(key);
        return typeof idx === 'number' && idx < this.items.length;
    }
    /**
     * Sets a value in this collection. For `!!set`, `value` needs to be a
     * boolean to add/remove the item from the set.
     *
     * If `key` does not contain a representation of an integer, this will throw.
     * It may be wrapped in a `Scalar`.
     */
    set(key, value) {
        const idx = asItemIndex(key);
        if (typeof idx !== 'number')
            throw new Error(`Expected a valid index, not ${key}.`);
        const prev = this.items[idx];
        if (isScalar(prev) && isScalarValue(value))
            prev.value = value;
        else
            this.items[idx] = value;
    }
    toJSON(_, ctx) {
        const seq = [];
        if (ctx?.onCreate)
            ctx.onCreate(seq);
        let i = 0;
        for (const item of this.items)
            seq.push(toJS(item, String(i++), ctx));
        return seq;
    }
    toString(ctx, onComment, onChompKeep) {
        if (!ctx)
            return JSON.stringify(this);
        return stringifyCollection(this, ctx, {
            blockItemPrefix: '- ',
            flowChars: { start: '[', end: ']' },
            itemIndent: (ctx.indent || '') + '  ',
            onChompKeep,
            onComment
        });
    }
    static from(schema, obj, ctx) {
        const { replacer } = ctx;
        const seq = new this(schema);
        if (obj && Symbol.iterator in Object(obj)) {
            let i = 0;
            for (let it of obj) {
                if (typeof replacer === 'function') {
                    const key = obj instanceof Set ? it : String(i++);
                    it = replacer.call(obj, key, it);
                }
                seq.items.push(createNode(it, undefined, ctx));
            }
        }
        return seq;
    }
}
function asItemIndex(key) {
    let idx = isScalar(key) ? key.value : key;
    if (idx && typeof idx === 'string')
        idx = Number(idx);
    return typeof idx === 'number' && Number.isInteger(idx) && idx >= 0
        ? idx
        : null;
}

const seq = {
    collection: 'seq',
    default: true,
    nodeClass: YAMLSeq,
    tag: 'tag:yaml.org,2002:seq',
    resolve(seq, onError) {
        if (!isSeq(seq))
            onError('Expected a sequence for this tag');
        return seq;
    },
    createNode: (schema, obj, ctx) => YAMLSeq.from(schema, obj, ctx)
};

const string = {
    identify: value => typeof value === 'string',
    default: true,
    tag: 'tag:yaml.org,2002:str',
    resolve: str => str,
    stringify(item, ctx, onComment, onChompKeep) {
        ctx = Object.assign({ actualString: true }, ctx);
        return stringifyString(item, ctx, onComment, onChompKeep);
    }
};

const nullTag = {
    identify: value => value == null,
    createNode: () => new Scalar(null),
    default: true,
    tag: 'tag:yaml.org,2002:null',
    test: /^(?:~|[Nn]ull|NULL)?$/,
    resolve: () => new Scalar(null),
    stringify: ({ source }, ctx) => typeof source === 'string' && nullTag.test.test(source)
        ? source
        : ctx.options.nullStr
};

const boolTag = {
    identify: value => typeof value === 'boolean',
    default: true,
    tag: 'tag:yaml.org,2002:bool',
    test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
    resolve: str => new Scalar(str[0] === 't' || str[0] === 'T'),
    stringify({ source, value }, ctx) {
        if (source && boolTag.test.test(source)) {
            const sv = source[0] === 't' || source[0] === 'T';
            if (value === sv)
                return source;
        }
        return value ? ctx.options.trueStr : ctx.options.falseStr;
    }
};

function stringifyNumber({ format, minFractionDigits, tag, value }) {
    if (typeof value === 'bigint')
        return String(value);
    const num = typeof value === 'number' ? value : Number(value);
    if (!isFinite(num))
        return isNaN(num) ? '.nan' : num < 0 ? '-.inf' : '.inf';
    let n = Object.is(value, -0) ? '-0' : JSON.stringify(value);
    if (!format &&
        minFractionDigits &&
        (!tag || tag === 'tag:yaml.org,2002:float') &&
        /^-?\d/.test(n) &&
        !n.includes('e')) {
        let i = n.indexOf('.');
        if (i < 0) {
            i = n.length;
            n += '.';
        }
        let d = minFractionDigits - (n.length - i - 1);
        while (d-- > 0)
            n += '0';
    }
    return n;
}

const floatNaN$1 = {
    identify: value => typeof value === 'number',
    default: true,
    tag: 'tag:yaml.org,2002:float',
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: str => str.slice(-3).toLowerCase() === 'nan'
        ? NaN
        : str[0] === '-'
            ? Number.NEGATIVE_INFINITY
            : Number.POSITIVE_INFINITY,
    stringify: stringifyNumber
};
const floatExp$1 = {
    identify: value => typeof value === 'number',
    default: true,
    tag: 'tag:yaml.org,2002:float',
    format: 'EXP',
    test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
    resolve: str => parseFloat(str),
    stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber(node);
    }
};
const float$1 = {
    identify: value => typeof value === 'number',
    default: true,
    tag: 'tag:yaml.org,2002:float',
    test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
    resolve(str) {
        const node = new Scalar(parseFloat(str));
        const dot = str.indexOf('.');
        if (dot !== -1 && str[str.length - 1] === '0')
            node.minFractionDigits = str.length - dot - 1;
        return node;
    },
    stringify: stringifyNumber
};

const intIdentify$2 = (value) => typeof value === 'bigint' || Number.isInteger(value);
const intResolve$1 = (str, offset, radix, { intAsBigInt }) => (intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix));
function intStringify$1(node, radix, prefix) {
    const { value } = node;
    if (intIdentify$2(value) && value >= 0)
        return prefix + value.toString(radix);
    return stringifyNumber(node);
}
const intOct$1 = {
    identify: value => intIdentify$2(value) && value >= 0,
    default: true,
    tag: 'tag:yaml.org,2002:int',
    format: 'OCT',
    test: /^0o[0-7]+$/,
    resolve: (str, _onError, opt) => intResolve$1(str, 2, 8, opt),
    stringify: node => intStringify$1(node, 8, '0o')
};
const int$1 = {
    identify: intIdentify$2,
    default: true,
    tag: 'tag:yaml.org,2002:int',
    test: /^[-+]?[0-9]+$/,
    resolve: (str, _onError, opt) => intResolve$1(str, 0, 10, opt),
    stringify: stringifyNumber
};
const intHex$1 = {
    identify: value => intIdentify$2(value) && value >= 0,
    default: true,
    tag: 'tag:yaml.org,2002:int',
    format: 'HEX',
    test: /^0x[0-9a-fA-F]+$/,
    resolve: (str, _onError, opt) => intResolve$1(str, 2, 16, opt),
    stringify: node => intStringify$1(node, 16, '0x')
};

const schema$2 = [
    map,
    seq,
    string,
    nullTag,
    boolTag,
    intOct$1,
    int$1,
    intHex$1,
    floatNaN$1,
    floatExp$1,
    float$1
];

function intIdentify$1(value) {
    return typeof value === 'bigint' || Number.isInteger(value);
}
const stringifyJSON = ({ value }) => JSON.stringify(value);
const jsonScalars = [
    {
        identify: value => typeof value === 'string',
        default: true,
        tag: 'tag:yaml.org,2002:str',
        resolve: str => str,
        stringify: stringifyJSON
    },
    {
        identify: value => value == null,
        createNode: () => new Scalar(null),
        default: true,
        tag: 'tag:yaml.org,2002:null',
        test: /^null$/,
        resolve: () => null,
        stringify: stringifyJSON
    },
    {
        identify: value => typeof value === 'boolean',
        default: true,
        tag: 'tag:yaml.org,2002:bool',
        test: /^true$|^false$/,
        resolve: str => str === 'true',
        stringify: stringifyJSON
    },
    {
        identify: intIdentify$1,
        default: true,
        tag: 'tag:yaml.org,2002:int',
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
        stringify: ({ value }) => intIdentify$1(value) ? value.toString() : JSON.stringify(value)
    },
    {
        identify: value => typeof value === 'number',
        default: true,
        tag: 'tag:yaml.org,2002:float',
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: str => parseFloat(str),
        stringify: stringifyJSON
    }
];
const jsonError = {
    default: true,
    tag: '',
    test: /^/,
    resolve(str, onError) {
        onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
        return str;
    }
};
const schema$1 = [map, seq].concat(jsonScalars, jsonError);

const binary = {
    identify: value => value instanceof Uint8Array, // Buffer inherits from Uint8Array
    default: false,
    tag: 'tag:yaml.org,2002:binary',
    /**
     * Returns a Buffer in node and an Uint8Array in browsers
     *
     * To use the resulting buffer as an image, you'll want to do something like:
     *
     *   const blob = new Blob([buffer], { type: 'image/jpeg' })
     *   document.querySelector('#photo').src = URL.createObjectURL(blob)
     */
    resolve(src, onError) {
        if (typeof atob === 'function') {
            // On IE 11, atob() can't handle newlines
            const str = atob(src.replace(/[\n\r]/g, ''));
            const buffer = new Uint8Array(str.length);
            for (let i = 0; i < str.length; ++i)
                buffer[i] = str.charCodeAt(i);
            return buffer;
        }
        else {
            onError('This environment does not support reading binary tags; either Buffer or atob is required');
            return src;
        }
    },
    stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
        if (!value)
            return '';
        const buf = value; // checked earlier by binary.identify()
        let str;
        if (typeof btoa === 'function') {
            let s = '';
            for (let i = 0; i < buf.length; ++i)
                s += String.fromCharCode(buf[i]);
            str = btoa(s);
        }
        else {
            throw new Error('This environment does not support writing binary tags; either Buffer or btoa is required');
        }
        type ?? (type = Scalar.BLOCK_LITERAL);
        if (type !== Scalar.QUOTE_DOUBLE) {
            const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
            const n = Math.ceil(str.length / lineWidth);
            const lines = new Array(n);
            for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
                lines[i] = str.substr(o, lineWidth);
            }
            str = lines.join(type === Scalar.BLOCK_LITERAL ? '\n' : ' ');
        }
        return stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
    }
};

function resolvePairs(seq, onError) {
    if (isSeq(seq)) {
        for (let i = 0; i < seq.items.length; ++i) {
            let item = seq.items[i];
            if (isPair(item))
                continue;
            else if (isMap(item)) {
                if (item.items.length > 1)
                    onError('Each pair must have its own sequence indicator');
                const pair = item.items[0] || new Pair(new Scalar(null));
                if (item.commentBefore)
                    pair.key.commentBefore = pair.key.commentBefore
                        ? `${item.commentBefore}\n${pair.key.commentBefore}`
                        : item.commentBefore;
                if (item.comment) {
                    const cn = pair.value ?? pair.key;
                    cn.comment = cn.comment
                        ? `${item.comment}\n${cn.comment}`
                        : item.comment;
                }
                item = pair;
            }
            seq.items[i] = isPair(item) ? item : new Pair(item);
        }
    }
    else
        onError('Expected a sequence for this tag');
    return seq;
}
function createPairs(schema, iterable, ctx) {
    const { replacer } = ctx;
    const pairs = new YAMLSeq(schema);
    pairs.tag = 'tag:yaml.org,2002:pairs';
    let i = 0;
    if (iterable && Symbol.iterator in Object(iterable))
        for (let it of iterable) {
            if (typeof replacer === 'function')
                it = replacer.call(iterable, String(i++), it);
            let key, value;
            if (Array.isArray(it)) {
                if (it.length === 2) {
                    key = it[0];
                    value = it[1];
                }
                else
                    throw new TypeError(`Expected [key, value] tuple: ${it}`);
            }
            else if (it && it instanceof Object) {
                const keys = Object.keys(it);
                if (keys.length === 1) {
                    key = keys[0];
                    value = it[key];
                }
                else {
                    throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
                }
            }
            else {
                key = it;
            }
            pairs.items.push(createPair(key, value, ctx));
        }
    return pairs;
}
const pairs = {
    collection: 'seq',
    default: false,
    tag: 'tag:yaml.org,2002:pairs',
    resolve: resolvePairs,
    createNode: createPairs
};

class YAMLOMap extends YAMLSeq {
    constructor() {
        super();
        this.add = YAMLMap.prototype.add.bind(this);
        this.delete = YAMLMap.prototype.delete.bind(this);
        this.get = YAMLMap.prototype.get.bind(this);
        this.has = YAMLMap.prototype.has.bind(this);
        this.set = YAMLMap.prototype.set.bind(this);
        this.tag = YAMLOMap.tag;
    }
    /**
     * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
     * but TypeScript won't allow widening the signature of a child method.
     */
    toJSON(_, ctx) {
        if (!ctx)
            return super.toJSON(_);
        const map = new Map();
        if (ctx?.onCreate)
            ctx.onCreate(map);
        for (const pair of this.items) {
            let key, value;
            if (isPair(pair)) {
                key = toJS(pair.key, '', ctx);
                value = toJS(pair.value, key, ctx);
            }
            else {
                key = toJS(pair, '', ctx);
            }
            if (map.has(key))
                throw new Error('Ordered maps must not include duplicate keys');
            map.set(key, value);
        }
        return map;
    }
    static from(schema, iterable, ctx) {
        const pairs = createPairs(schema, iterable, ctx);
        const omap = new this();
        omap.items = pairs.items;
        return omap;
    }
}
YAMLOMap.tag = 'tag:yaml.org,2002:omap';
const omap = {
    collection: 'seq',
    identify: value => value instanceof Map,
    nodeClass: YAMLOMap,
    default: false,
    tag: 'tag:yaml.org,2002:omap',
    resolve(seq, onError) {
        const pairs = resolvePairs(seq, onError);
        const seenKeys = [];
        for (const { key } of pairs.items) {
            if (isScalar(key)) {
                if (seenKeys.includes(key.value)) {
                    onError(`Ordered maps must not include duplicate keys: ${key.value}`);
                }
                else {
                    seenKeys.push(key.value);
                }
            }
        }
        return Object.assign(new YAMLOMap(), pairs);
    },
    createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
};

function boolStringify({ value, source }, ctx) {
    const boolObj = value ? trueTag : falseTag;
    if (source && boolObj.test.test(source))
        return source;
    return value ? ctx.options.trueStr : ctx.options.falseStr;
}
const trueTag = {
    identify: value => value === true,
    default: true,
    tag: 'tag:yaml.org,2002:bool',
    test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
    resolve: () => new Scalar(true),
    stringify: boolStringify
};
const falseTag = {
    identify: value => value === false,
    default: true,
    tag: 'tag:yaml.org,2002:bool',
    test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
    resolve: () => new Scalar(false),
    stringify: boolStringify
};

const floatNaN = {
    identify: value => typeof value === 'number',
    default: true,
    tag: 'tag:yaml.org,2002:float',
    test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
    resolve: (str) => str.slice(-3).toLowerCase() === 'nan'
        ? NaN
        : str[0] === '-'
            ? Number.NEGATIVE_INFINITY
            : Number.POSITIVE_INFINITY,
    stringify: stringifyNumber
};
const floatExp = {
    identify: value => typeof value === 'number',
    default: true,
    tag: 'tag:yaml.org,2002:float',
    format: 'EXP',
    test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
    resolve: (str) => parseFloat(str.replace(/_/g, '')),
    stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber(node);
    }
};
const float = {
    identify: value => typeof value === 'number',
    default: true,
    tag: 'tag:yaml.org,2002:float',
    test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
    resolve(str) {
        const node = new Scalar(parseFloat(str.replace(/_/g, '')));
        const dot = str.indexOf('.');
        if (dot !== -1) {
            const f = str.substring(dot + 1).replace(/_/g, '');
            if (f[f.length - 1] === '0')
                node.minFractionDigits = f.length;
        }
        return node;
    },
    stringify: stringifyNumber
};

const intIdentify = (value) => typeof value === 'bigint' || Number.isInteger(value);
function intResolve(str, offset, radix, { intAsBigInt }) {
    const sign = str[0];
    if (sign === '-' || sign === '+')
        offset += 1;
    str = str.substring(offset).replace(/_/g, '');
    if (intAsBigInt) {
        switch (radix) {
            case 2:
                str = `0b${str}`;
                break;
            case 8:
                str = `0o${str}`;
                break;
            case 16:
                str = `0x${str}`;
                break;
        }
        const n = BigInt(str);
        return sign === '-' ? BigInt(-1) * n : n;
    }
    const n = parseInt(str, radix);
    return sign === '-' ? -1 * n : n;
}
function intStringify(node, radix, prefix) {
    const { value } = node;
    if (intIdentify(value)) {
        const str = value.toString(radix);
        return value < 0 ? '-' + prefix + str.substr(1) : prefix + str;
    }
    return stringifyNumber(node);
}
const intBin = {
    identify: intIdentify,
    default: true,
    tag: 'tag:yaml.org,2002:int',
    format: 'BIN',
    test: /^[-+]?0b[0-1_]+$/,
    resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
    stringify: node => intStringify(node, 2, '0b')
};
const intOct = {
    identify: intIdentify,
    default: true,
    tag: 'tag:yaml.org,2002:int',
    format: 'OCT',
    test: /^[-+]?0[0-7_]+$/,
    resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
    stringify: node => intStringify(node, 8, '0')
};
const int = {
    identify: intIdentify,
    default: true,
    tag: 'tag:yaml.org,2002:int',
    test: /^[-+]?[0-9][0-9_]*$/,
    resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
    stringify: stringifyNumber
};
const intHex = {
    identify: intIdentify,
    default: true,
    tag: 'tag:yaml.org,2002:int',
    format: 'HEX',
    test: /^[-+]?0x[0-9a-fA-F_]+$/,
    resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
    stringify: node => intStringify(node, 16, '0x')
};

class YAMLSet extends YAMLMap {
    constructor(schema) {
        super(schema);
        this.tag = YAMLSet.tag;
    }
    add(key) {
        let pair;
        if (isPair(key))
            pair = key;
        else if (key &&
            typeof key === 'object' &&
            'key' in key &&
            'value' in key &&
            key.value === null)
            pair = new Pair(key.key, null);
        else
            pair = new Pair(key, null);
        const prev = findPair(this.items, pair.key);
        if (!prev)
            this.items.push(pair);
    }
    /**
     * If `keepPair` is `true`, returns the Pair matching `key`.
     * Otherwise, returns the value of that Pair's key.
     */
    get(key, keepPair) {
        const pair = findPair(this.items, key);
        return !keepPair && isPair(pair)
            ? isScalar(pair.key)
                ? pair.key.value
                : pair.key
            : pair;
    }
    set(key, value) {
        if (typeof value !== 'boolean')
            throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
        const prev = findPair(this.items, key);
        if (prev && !value) {
            this.items.splice(this.items.indexOf(prev), 1);
        }
        else if (!prev && value) {
            this.items.push(new Pair(key));
        }
    }
    toJSON(_, ctx) {
        return super.toJSON(_, ctx, Set);
    }
    toString(ctx, onComment, onChompKeep) {
        if (!ctx)
            return JSON.stringify(this);
        if (this.hasAllNullValues(true))
            return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
        else
            throw new Error('Set items must all have null values');
    }
    static from(schema, iterable, ctx) {
        const { replacer } = ctx;
        const set = new this(schema);
        if (iterable && Symbol.iterator in Object(iterable))
            for (let value of iterable) {
                if (typeof replacer === 'function')
                    value = replacer.call(iterable, value, value);
                set.items.push(createPair(value, null, ctx));
            }
        return set;
    }
}
YAMLSet.tag = 'tag:yaml.org,2002:set';
const set = {
    collection: 'map',
    identify: value => value instanceof Set,
    nodeClass: YAMLSet,
    default: false,
    tag: 'tag:yaml.org,2002:set',
    createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
    resolve(map, onError) {
        if (isMap(map)) {
            if (map.hasAllNullValues(true))
                return Object.assign(new YAMLSet(), map);
            else
                onError('Set items must all have null values');
        }
        else
            onError('Expected a mapping for this tag');
        return map;
    }
};

/** Internal types handle bigint as number, because TS can't figure it out. */
function parseSexagesimal(str, asBigInt) {
    const sign = str[0];
    const parts = sign === '-' || sign === '+' ? str.substring(1) : str;
    const num = (n) => asBigInt ? BigInt(n) : Number(n);
    const res = parts
        .replace(/_/g, '')
        .split(':')
        .reduce((res, p) => res * num(60) + num(p), num(0));
    return (sign === '-' ? num(-1) * res : res);
}
/**
 * hhhh:mm:ss.sss
 *
 * Internal types handle bigint as number, because TS can't figure it out.
 */
function stringifySexagesimal(node) {
    let { value } = node;
    let num = (n) => n;
    if (typeof value === 'bigint')
        num = n => BigInt(n);
    else if (isNaN(value) || !isFinite(value))
        return stringifyNumber(node);
    let sign = '';
    if (value < 0) {
        sign = '-';
        value *= num(-1);
    }
    const _60 = num(60);
    const parts = [value % _60]; // seconds, including ms
    if (value < 60) {
        parts.unshift(0); // at least one : is required
    }
    else {
        value = (value - parts[0]) / _60;
        parts.unshift(value % _60); // minutes
        if (value >= 60) {
            value = (value - parts[0]) / _60;
            parts.unshift(value); // hours
        }
    }
    return (sign +
        parts
            .map(n => String(n).padStart(2, '0'))
            .join(':')
            .replace(/000000\d*$/, '') // % 60 may introduce error
    );
}
const intTime = {
    identify: value => typeof value === 'bigint' || Number.isInteger(value),
    default: true,
    tag: 'tag:yaml.org,2002:int',
    format: 'TIME',
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
    resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
    stringify: stringifySexagesimal
};
const floatTime = {
    identify: value => typeof value === 'number',
    default: true,
    tag: 'tag:yaml.org,2002:float',
    format: 'TIME',
    test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
    resolve: str => parseSexagesimal(str, false),
    stringify: stringifySexagesimal
};
const timestamp = {
    identify: value => value instanceof Date,
    default: true,
    tag: 'tag:yaml.org,2002:timestamp',
    // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
    // may be omitted altogether, resulting in a date format. In such a case, the time part is
    // assumed to be 00:00:00Z (start of day, UTC).
    test: RegExp('^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})' + // YYYY-Mm-Dd
        '(?:' + // time is optional
        '(?:t|T|[ \\t]+)' + // t | T | whitespace
        '([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)' + // Hh:Mm:Ss(.ss)?
        '(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?' + // Z | +5 | -03:30
        ')?$'),
    resolve(str) {
        const match = str.match(timestamp.test);
        if (!match)
            throw new Error('!!timestamp expects a date, starting with yyyy-mm-dd');
        const [, year, month, day, hour, minute, second] = match.map(Number);
        const millisec = match[7] ? Number((match[7] + '00').substr(1, 3)) : 0;
        let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
        const tz = match[8];
        if (tz && tz !== 'Z') {
            let d = parseSexagesimal(tz, false);
            if (Math.abs(d) < 30)
                d *= 60;
            date -= 60000 * d;
        }
        return new Date(date);
    },
    stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, '') ?? ''
};

const schema = [
    map,
    seq,
    string,
    nullTag,
    trueTag,
    falseTag,
    intBin,
    intOct,
    int,
    intHex,
    floatNaN,
    floatExp,
    float,
    binary,
    merge,
    omap,
    pairs,
    set,
    intTime,
    floatTime,
    timestamp
];

const schemas = new Map([
    ['core', schema$2],
    ['failsafe', [map, seq, string]],
    ['json', schema$1],
    ['yaml11', schema],
    ['yaml-1.1', schema]
]);
const tagsByName = {
    binary,
    bool: boolTag,
    float: float$1,
    floatExp: floatExp$1,
    floatNaN: floatNaN$1,
    floatTime,
    int: int$1,
    intHex: intHex$1,
    intOct: intOct$1,
    intTime,
    map,
    merge,
    null: nullTag,
    omap,
    pairs,
    seq,
    set,
    timestamp
};
const coreKnownTags = {
    'tag:yaml.org,2002:binary': binary,
    'tag:yaml.org,2002:merge': merge,
    'tag:yaml.org,2002:omap': omap,
    'tag:yaml.org,2002:pairs': pairs,
    'tag:yaml.org,2002:set': set,
    'tag:yaml.org,2002:timestamp': timestamp
};
function getTags(customTags, schemaName, addMergeTag) {
    const schemaTags = schemas.get(schemaName);
    if (schemaTags && !customTags) {
        return addMergeTag && !schemaTags.includes(merge)
            ? schemaTags.concat(merge)
            : schemaTags.slice();
    }
    let tags = schemaTags;
    if (!tags) {
        if (Array.isArray(customTags))
            tags = [];
        else {
            const keys = Array.from(schemas.keys())
                .filter(key => key !== 'yaml11')
                .map(key => JSON.stringify(key))
                .join(', ');
            throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
        }
    }
    if (Array.isArray(customTags)) {
        for (const tag of customTags)
            tags = tags.concat(tag);
    }
    else if (typeof customTags === 'function') {
        tags = customTags(tags.slice());
    }
    if (addMergeTag)
        tags = tags.concat(merge);
    return tags.reduce((tags, tag) => {
        const tagObj = typeof tag === 'string' ? tagsByName[tag] : tag;
        if (!tagObj) {
            const tagName = JSON.stringify(tag);
            const keys = Object.keys(tagsByName)
                .map(key => JSON.stringify(key))
                .join(', ');
            throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
        }
        if (!tags.includes(tagObj))
            tags.push(tagObj);
        return tags;
    }, []);
}

const sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
class Schema {
    constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
        this.compat = Array.isArray(compat)
            ? getTags(compat, 'compat')
            : compat
                ? getTags(null, compat)
                : null;
        this.name = (typeof schema === 'string' && schema) || 'core';
        this.knownTags = resolveKnownTags ? coreKnownTags : {};
        this.tags = getTags(customTags, this.name, merge);
        this.toStringOptions = toStringDefaults ?? null;
        Object.defineProperty(this, MAP, { value: map });
        Object.defineProperty(this, SCALAR$1, { value: string });
        Object.defineProperty(this, SEQ, { value: seq });
        // Used by createMap()
        this.sortMapEntries =
            typeof sortMapEntries === 'function'
                ? sortMapEntries
                : sortMapEntries === true
                    ? sortMapEntriesByKey
                    : null;
    }
    clone() {
        const copy = Object.create(Schema.prototype, Object.getOwnPropertyDescriptors(this));
        copy.tags = this.tags.slice();
        return copy;
    }
}

function stringifyDocument(doc, options) {
    const lines = [];
    let hasDirectives = options.directives === true;
    if (options.directives !== false && doc.directives) {
        const dir = doc.directives.toString(doc);
        if (dir) {
            lines.push(dir);
            hasDirectives = true;
        }
        else if (doc.directives.docStart)
            hasDirectives = true;
    }
    if (hasDirectives)
        lines.push('---');
    const ctx = createStringifyContext(doc, options);
    const { commentString } = ctx.options;
    if (doc.commentBefore) {
        if (lines.length !== 1)
            lines.unshift('');
        const cs = commentString(doc.commentBefore);
        lines.unshift(indentComment(cs, ''));
    }
    let chompKeep = false;
    let contentComment = null;
    if (doc.contents) {
        if (isNode(doc.contents)) {
            if (doc.contents.spaceBefore && hasDirectives)
                lines.push('');
            if (doc.contents.commentBefore) {
                const cs = commentString(doc.contents.commentBefore);
                lines.push(indentComment(cs, ''));
            }
            // top-level block scalars need to be indented if followed by a comment
            ctx.forceBlockIndent = !!doc.comment;
            contentComment = doc.contents.comment;
        }
        const onChompKeep = contentComment ? undefined : () => (chompKeep = true);
        let body = stringify$1(doc.contents, ctx, () => (contentComment = null), onChompKeep);
        if (contentComment)
            body += lineComment(body, '', commentString(contentComment));
        if ((body[0] === '|' || body[0] === '>') &&
            lines[lines.length - 1] === '---') {
            // Top-level block scalars with a preceding doc marker ought to use the
            // same line for their header.
            lines[lines.length - 1] = `--- ${body}`;
        }
        else
            lines.push(body);
    }
    else {
        lines.push(stringify$1(doc.contents, ctx));
    }
    if (doc.directives?.docEnd) {
        if (doc.comment) {
            const cs = commentString(doc.comment);
            if (cs.includes('\n')) {
                lines.push('...');
                lines.push(indentComment(cs, ''));
            }
            else {
                lines.push(`... ${cs}`);
            }
        }
        else {
            lines.push('...');
        }
    }
    else {
        let dc = doc.comment;
        if (dc && chompKeep)
            dc = dc.replace(/^\n+/, '');
        if (dc) {
            if ((!chompKeep || contentComment) && lines[lines.length - 1] !== '')
                lines.push('');
            lines.push(indentComment(commentString(dc), ''));
        }
    }
    return lines.join('\n') + '\n';
}

let Document$1 = class Document {
    constructor(value, replacer, options) {
        /** A comment before this Document */
        this.commentBefore = null;
        /** A comment immediately after this Document */
        this.comment = null;
        /** Errors encountered during parsing. */
        this.errors = [];
        /** Warnings encountered during parsing. */
        this.warnings = [];
        Object.defineProperty(this, NODE_TYPE, { value: DOC });
        let _replacer = null;
        if (typeof replacer === 'function' || Array.isArray(replacer)) {
            _replacer = replacer;
        }
        else if (options === undefined && replacer) {
            options = replacer;
            replacer = undefined;
        }
        const opt = Object.assign({
            intAsBigInt: false,
            keepSourceTokens: false,
            logLevel: 'warn',
            prettyErrors: true,
            strict: true,
            stringKeys: false,
            uniqueKeys: true,
            version: '1.2'
        }, options);
        this.options = opt;
        let { version } = opt;
        if (options?._directives) {
            this.directives = options._directives.atDocument();
            if (this.directives.yaml.explicit)
                version = this.directives.yaml.version;
        }
        else
            this.directives = new Directives({ version });
        this.setSchema(version, options);
        // @ts-expect-error We can't really know that this matches Contents.
        this.contents =
            value === undefined ? null : this.createNode(value, _replacer, options);
    }
    /**
     * Create a deep copy of this Document and its contents.
     *
     * Custom Node values that inherit from `Object` still refer to their original instances.
     */
    clone() {
        const copy = Object.create(Document.prototype, {
            [NODE_TYPE]: { value: DOC }
        });
        copy.commentBefore = this.commentBefore;
        copy.comment = this.comment;
        copy.errors = this.errors.slice();
        copy.warnings = this.warnings.slice();
        copy.options = Object.assign({}, this.options);
        if (this.directives)
            copy.directives = this.directives.clone();
        copy.schema = this.schema.clone();
        // @ts-expect-error We can't really know that this matches Contents.
        copy.contents = isNode(this.contents)
            ? this.contents.clone(copy.schema)
            : this.contents;
        if (this.range)
            copy.range = this.range.slice();
        return copy;
    }
    /** Adds a value to the document. */
    add(value) {
        if (assertCollection(this.contents))
            this.contents.add(value);
    }
    /** Adds a value to the document. */
    addIn(path, value) {
        if (assertCollection(this.contents))
            this.contents.addIn(path, value);
    }
    /**
     * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
     *
     * If `node` already has an anchor, `name` is ignored.
     * Otherwise, the `node.anchor` value will be set to `name`,
     * or if an anchor with that name is already present in the document,
     * `name` will be used as a prefix for a new unique anchor.
     * If `name` is undefined, the generated anchor will use 'a' as a prefix.
     */
    createAlias(node, name) {
        if (!node.anchor) {
            const prev = anchorNames(this);
            node.anchor =
                // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
                !name || prev.has(name) ? findNewAnchor(name || 'a', prev) : name;
        }
        return new Alias(node.anchor);
    }
    createNode(value, replacer, options) {
        let _replacer = undefined;
        if (typeof replacer === 'function') {
            value = replacer.call({ '': value }, '', value);
            _replacer = replacer;
        }
        else if (Array.isArray(replacer)) {
            const keyToStr = (v) => typeof v === 'number' || v instanceof String || v instanceof Number;
            const asStr = replacer.filter(keyToStr).map(String);
            if (asStr.length > 0)
                replacer = replacer.concat(asStr);
            _replacer = replacer;
        }
        else if (options === undefined && replacer) {
            options = replacer;
            replacer = undefined;
        }
        const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
        const { onAnchor, setAnchors, sourceObjects } = createNodeAnchors(this,
        // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
        anchorPrefix || 'a');
        const ctx = {
            aliasDuplicateObjects: aliasDuplicateObjects ?? true,
            keepUndefined: keepUndefined ?? false,
            onAnchor,
            onTagObj,
            replacer: _replacer,
            schema: this.schema,
            sourceObjects
        };
        const node = createNode(value, tag, ctx);
        if (flow && isCollection(node))
            node.flow = true;
        setAnchors();
        return node;
    }
    /**
     * Convert a key and a value into a `Pair` using the current schema,
     * recursively wrapping all values as `Scalar` or `Collection` nodes.
     */
    createPair(key, value, options = {}) {
        const k = this.createNode(key, null, options);
        const v = this.createNode(value, null, options);
        return new Pair(k, v);
    }
    /**
     * Removes a value from the document.
     * @returns `true` if the item was found and removed.
     */
    delete(key) {
        return assertCollection(this.contents) ? this.contents.delete(key) : false;
    }
    /**
     * Removes a value from the document.
     * @returns `true` if the item was found and removed.
     */
    deleteIn(path) {
        if (isEmptyPath(path)) {
            if (this.contents == null)
                return false;
            // @ts-expect-error Presumed impossible if Strict extends false
            this.contents = null;
            return true;
        }
        return assertCollection(this.contents)
            ? this.contents.deleteIn(path)
            : false;
    }
    /**
     * Returns item at `key`, or `undefined` if not found. By default unwraps
     * scalar values from their surrounding node; to disable set `keepScalar` to
     * `true` (collections are always returned intact).
     */
    get(key, keepScalar) {
        return isCollection(this.contents)
            ? this.contents.get(key, keepScalar)
            : undefined;
    }
    /**
     * Returns item at `path`, or `undefined` if not found. By default unwraps
     * scalar values from their surrounding node; to disable set `keepScalar` to
     * `true` (collections are always returned intact).
     */
    getIn(path, keepScalar) {
        if (isEmptyPath(path))
            return !keepScalar && isScalar(this.contents)
                ? this.contents.value
                : this.contents;
        return isCollection(this.contents)
            ? this.contents.getIn(path, keepScalar)
            : undefined;
    }
    /**
     * Checks if the document includes a value with the key `key`.
     */
    has(key) {
        return isCollection(this.contents) ? this.contents.has(key) : false;
    }
    /**
     * Checks if the document includes a value at `path`.
     */
    hasIn(path) {
        if (isEmptyPath(path))
            return this.contents !== undefined;
        return isCollection(this.contents) ? this.contents.hasIn(path) : false;
    }
    /**
     * Sets a value in this document. For `!!set`, `value` needs to be a
     * boolean to add/remove the item from the set.
     */
    set(key, value) {
        if (this.contents == null) {
            // @ts-expect-error We can't really know that this matches Contents.
            this.contents = collectionFromPath(this.schema, [key], value);
        }
        else if (assertCollection(this.contents)) {
            this.contents.set(key, value);
        }
    }
    /**
     * Sets a value in this document. For `!!set`, `value` needs to be a
     * boolean to add/remove the item from the set.
     */
    setIn(path, value) {
        if (isEmptyPath(path)) {
            // @ts-expect-error We can't really know that this matches Contents.
            this.contents = value;
        }
        else if (this.contents == null) {
            // @ts-expect-error We can't really know that this matches Contents.
            this.contents = collectionFromPath(this.schema, Array.from(path), value);
        }
        else if (assertCollection(this.contents)) {
            this.contents.setIn(path, value);
        }
    }
    /**
     * Change the YAML version and schema used by the document.
     * A `null` version disables support for directives, explicit tags, anchors, and aliases.
     * It also requires the `schema` option to be given as a `Schema` instance value.
     *
     * Overrides all previously set schema options.
     */
    setSchema(version, options = {}) {
        if (typeof version === 'number')
            version = String(version);
        let opt;
        switch (version) {
            case '1.1':
                if (this.directives)
                    this.directives.yaml.version = '1.1';
                else
                    this.directives = new Directives({ version: '1.1' });
                opt = { resolveKnownTags: false, schema: 'yaml-1.1' };
                break;
            case '1.2':
            case 'next':
                if (this.directives)
                    this.directives.yaml.version = version;
                else
                    this.directives = new Directives({ version });
                opt = { resolveKnownTags: true, schema: 'core' };
                break;
            case null:
                if (this.directives)
                    delete this.directives;
                opt = null;
                break;
            default: {
                const sv = JSON.stringify(version);
                throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
            }
        }
        // Not using `instanceof Schema` to allow for duck typing
        if (options.schema instanceof Object)
            this.schema = options.schema;
        else if (opt)
            this.schema = new Schema(Object.assign(opt, options));
        else
            throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
    }
    // json & jsonArg are only used from toJSON()
    toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        const ctx = {
            anchors: new Map(),
            doc: this,
            keep: !json,
            mapAsMap: mapAsMap === true,
            mapKeyWarned: false,
            maxAliasCount: typeof maxAliasCount === 'number' ? maxAliasCount : 100
        };
        const res = toJS(this.contents, jsonArg ?? '', ctx);
        if (typeof onAnchor === 'function')
            for (const { count, res } of ctx.anchors.values())
                onAnchor(res, count);
        return typeof reviver === 'function'
            ? applyReviver(reviver, { '': res }, '', res)
            : res;
    }
    /**
     * A JSON representation of the document `contents`.
     *
     * @param jsonArg Used by `JSON.stringify` to indicate the array index or
     *   property name.
     */
    toJSON(jsonArg, onAnchor) {
        return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
    }
    /** A YAML representation of the document. */
    toString(options = {}) {
        if (this.errors.length > 0)
            throw new Error('Document with errors cannot be stringified');
        if ('indent' in options &&
            (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
            const s = JSON.stringify(options.indent);
            throw new Error(`"indent" option must be a positive integer, not ${s}`);
        }
        return stringifyDocument(this, options);
    }
};
function assertCollection(contents) {
    if (isCollection(contents))
        return true;
    throw new Error('Expected a YAML collection as document contents');
}

class YAMLError extends Error {
    constructor(name, pos, code, message) {
        super();
        this.name = name;
        this.code = code;
        this.message = message;
        this.pos = pos;
    }
}
class YAMLParseError extends YAMLError {
    constructor(pos, code, message) {
        super('YAMLParseError', pos, code, message);
    }
}
class YAMLWarning extends YAMLError {
    constructor(pos, code, message) {
        super('YAMLWarning', pos, code, message);
    }
}
const prettifyError = (src, lc) => (error) => {
    if (error.pos[0] === -1)
        return;
    error.linePos = error.pos.map(pos => lc.linePos(pos));
    const { line, col } = error.linePos[0];
    error.message += ` at line ${line}, column ${col}`;
    let ci = col - 1;
    let lineStr = src
        .substring(lc.lineStarts[line - 1], lc.lineStarts[line])
        .replace(/[\n\r]+$/, '');
    // Trim to max 80 chars, keeping col position near the middle
    if (ci >= 60 && lineStr.length > 80) {
        const trimStart = Math.min(ci - 39, lineStr.length - 79);
        lineStr = '…' + lineStr.substring(trimStart);
        ci -= trimStart - 1;
    }
    if (lineStr.length > 80)
        lineStr = lineStr.substring(0, 79) + '…';
    // Include previous line in context if pointing at line start
    if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
        // Regexp won't match if start is trimmed
        let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
        if (prev.length > 80)
            prev = prev.substring(0, 79) + '…\n';
        lineStr = prev + lineStr;
    }
    if (/[^ ]/.test(lineStr)) {
        let count = 1;
        const end = error.linePos[1];
        if (end?.line === line && end.col > col) {
            count = Math.max(1, Math.min(end.col - col, 80 - ci));
        }
        const pointer = ' '.repeat(ci) + '^'.repeat(count);
        error.message += `:\n\n${lineStr}\n${pointer}\n`;
    }
};

function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
    let spaceBefore = false;
    let atNewline = startOnNewline;
    let hasSpace = startOnNewline;
    let comment = '';
    let commentSep = '';
    let hasNewline = false;
    let reqSpace = false;
    let tab = null;
    let anchor = null;
    let tag = null;
    let newlineAfterProp = null;
    let comma = null;
    let found = null;
    let start = null;
    for (const token of tokens) {
        if (reqSpace) {
            if (token.type !== 'space' &&
                token.type !== 'newline' &&
                token.type !== 'comma')
                onError(token.offset, 'MISSING_CHAR', 'Tags and anchors must be separated from the next token by white space');
            reqSpace = false;
        }
        if (tab) {
            if (atNewline && token.type !== 'comment' && token.type !== 'newline') {
                onError(tab, 'TAB_AS_INDENT', 'Tabs are not allowed as indentation');
            }
            tab = null;
        }
        switch (token.type) {
            case 'space':
                // At the doc level, tabs at line start may be parsed
                // as leading white space rather than indentation.
                // In a flow collection, only the parser handles indent.
                if (!flow &&
                    (indicator !== 'doc-start' || next?.type !== 'flow-collection') &&
                    token.source.includes('\t')) {
                    tab = token;
                }
                hasSpace = true;
                break;
            case 'comment': {
                if (!hasSpace)
                    onError(token, 'MISSING_CHAR', 'Comments must be separated from other tokens by white space characters');
                const cb = token.source.substring(1) || ' ';
                if (!comment)
                    comment = cb;
                else
                    comment += commentSep + cb;
                commentSep = '';
                atNewline = false;
                break;
            }
            case 'newline':
                if (atNewline) {
                    if (comment)
                        comment += token.source;
                    else if (!found || indicator !== 'seq-item-ind')
                        spaceBefore = true;
                }
                else
                    commentSep += token.source;
                atNewline = true;
                hasNewline = true;
                if (anchor || tag)
                    newlineAfterProp = token;
                hasSpace = true;
                break;
            case 'anchor':
                if (anchor)
                    onError(token, 'MULTIPLE_ANCHORS', 'A node can have at most one anchor');
                if (token.source.endsWith(':'))
                    onError(token.offset + token.source.length - 1, 'BAD_ALIAS', 'Anchor ending in : is ambiguous', true);
                anchor = token;
                start ?? (start = token.offset);
                atNewline = false;
                hasSpace = false;
                reqSpace = true;
                break;
            case 'tag': {
                if (tag)
                    onError(token, 'MULTIPLE_TAGS', 'A node can have at most one tag');
                tag = token;
                start ?? (start = token.offset);
                atNewline = false;
                hasSpace = false;
                reqSpace = true;
                break;
            }
            case indicator:
                // Could here handle preceding comments differently
                if (anchor || tag)
                    onError(token, 'BAD_PROP_ORDER', `Anchors and tags must be after the ${token.source} indicator`);
                if (found)
                    onError(token, 'UNEXPECTED_TOKEN', `Unexpected ${token.source} in ${flow ?? 'collection'}`);
                found = token;
                atNewline =
                    indicator === 'seq-item-ind' || indicator === 'explicit-key-ind';
                hasSpace = false;
                break;
            case 'comma':
                if (flow) {
                    if (comma)
                        onError(token, 'UNEXPECTED_TOKEN', `Unexpected , in ${flow}`);
                    comma = token;
                    atNewline = false;
                    hasSpace = false;
                    break;
                }
            // else fallthrough
            default:
                onError(token, 'UNEXPECTED_TOKEN', `Unexpected ${token.type} token`);
                atNewline = false;
                hasSpace = false;
        }
    }
    const last = tokens[tokens.length - 1];
    const end = last ? last.offset + last.source.length : offset;
    if (reqSpace &&
        next &&
        next.type !== 'space' &&
        next.type !== 'newline' &&
        next.type !== 'comma' &&
        (next.type !== 'scalar' || next.source !== '')) {
        onError(next.offset, 'MISSING_CHAR', 'Tags and anchors must be separated from the next token by white space');
    }
    if (tab &&
        ((atNewline && tab.indent <= parentIndent) ||
            next?.type === 'block-map' ||
            next?.type === 'block-seq'))
        onError(tab, 'TAB_AS_INDENT', 'Tabs are not allowed as indentation');
    return {
        comma,
        found,
        spaceBefore,
        comment,
        hasNewline,
        anchor,
        tag,
        newlineAfterProp,
        end,
        start: start ?? end
    };
}

function containsNewline(key) {
    if (!key)
        return null;
    switch (key.type) {
        case 'alias':
        case 'scalar':
        case 'double-quoted-scalar':
        case 'single-quoted-scalar':
            if (key.source.includes('\n'))
                return true;
            if (key.end)
                for (const st of key.end)
                    if (st.type === 'newline')
                        return true;
            return false;
        case 'flow-collection':
            for (const it of key.items) {
                for (const st of it.start)
                    if (st.type === 'newline')
                        return true;
                if (it.sep)
                    for (const st of it.sep)
                        if (st.type === 'newline')
                            return true;
                if (containsNewline(it.key) || containsNewline(it.value))
                    return true;
            }
            return false;
        default:
            return true;
    }
}

function flowIndentCheck(indent, fc, onError) {
    if (fc?.type === 'flow-collection') {
        const end = fc.end[0];
        if (end.indent === indent &&
            (end.source === ']' || end.source === '}') &&
            containsNewline(fc)) {
            const msg = 'Flow end indicator should be more indented than parent';
            onError(end, 'BAD_INDENT', msg, true);
        }
    }
}

function mapIncludes(ctx, items, search) {
    const { uniqueKeys } = ctx.options;
    if (uniqueKeys === false)
        return false;
    const isEqual = typeof uniqueKeys === 'function'
        ? uniqueKeys
        : (a, b) => a === b || (isScalar(a) && isScalar(b) && a.value === b.value);
    return items.some(pair => isEqual(pair.key, search));
}

const startColMsg = 'All mapping items must start at the same column';
function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
    const NodeClass = tag?.nodeClass ?? YAMLMap;
    const map = new NodeClass(ctx.schema);
    if (ctx.atRoot)
        ctx.atRoot = false;
    let offset = bm.offset;
    let commentEnd = null;
    for (const collItem of bm.items) {
        const { start, key, sep, value } = collItem;
        // key properties
        const keyProps = resolveProps(start, {
            indicator: 'explicit-key-ind',
            next: key ?? sep?.[0],
            offset,
            onError,
            parentIndent: bm.indent,
            startOnNewline: true
        });
        const implicitKey = !keyProps.found;
        if (implicitKey) {
            if (key) {
                if (key.type === 'block-seq')
                    onError(offset, 'BLOCK_AS_IMPLICIT_KEY', 'A block sequence may not be used as an implicit map key');
                else if ('indent' in key && key.indent !== bm.indent)
                    onError(offset, 'BAD_INDENT', startColMsg);
            }
            if (!keyProps.anchor && !keyProps.tag && !sep) {
                commentEnd = keyProps.end;
                if (keyProps.comment) {
                    if (map.comment)
                        map.comment += '\n' + keyProps.comment;
                    else
                        map.comment = keyProps.comment;
                }
                continue;
            }
            if (keyProps.newlineAfterProp || containsNewline(key)) {
                onError(key ?? start[start.length - 1], 'MULTILINE_IMPLICIT_KEY', 'Implicit keys need to be on a single line');
            }
        }
        else if (keyProps.found?.indent !== bm.indent) {
            onError(offset, 'BAD_INDENT', startColMsg);
        }
        // key value
        ctx.atKey = true;
        const keyStart = keyProps.end;
        const keyNode = key
            ? composeNode(ctx, key, keyProps, onError)
            : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
        if (ctx.schema.compat)
            flowIndentCheck(bm.indent, key, onError);
        ctx.atKey = false;
        if (mapIncludes(ctx, map.items, keyNode))
            onError(keyStart, 'DUPLICATE_KEY', 'Map keys must be unique');
        // value properties
        const valueProps = resolveProps(sep ?? [], {
            indicator: 'map-value-ind',
            next: value,
            offset: keyNode.range[2],
            onError,
            parentIndent: bm.indent,
            startOnNewline: !key || key.type === 'block-scalar'
        });
        offset = valueProps.end;
        if (valueProps.found) {
            if (implicitKey) {
                if (value?.type === 'block-map' && !valueProps.hasNewline)
                    onError(offset, 'BLOCK_AS_IMPLICIT_KEY', 'Nested mappings are not allowed in compact mappings');
                if (ctx.options.strict &&
                    keyProps.start < valueProps.found.offset - 1024)
                    onError(keyNode.range, 'KEY_OVER_1024_CHARS', 'The : indicator must be at most 1024 chars after the start of an implicit block mapping key');
            }
            // value value
            const valueNode = value
                ? composeNode(ctx, value, valueProps, onError)
                : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
            if (ctx.schema.compat)
                flowIndentCheck(bm.indent, value, onError);
            offset = valueNode.range[2];
            const pair = new Pair(keyNode, valueNode);
            if (ctx.options.keepSourceTokens)
                pair.srcToken = collItem;
            map.items.push(pair);
        }
        else {
            // key with no value
            if (implicitKey)
                onError(keyNode.range, 'MISSING_CHAR', 'Implicit map keys need to be followed by map values');
            if (valueProps.comment) {
                if (keyNode.comment)
                    keyNode.comment += '\n' + valueProps.comment;
                else
                    keyNode.comment = valueProps.comment;
            }
            const pair = new Pair(keyNode);
            if (ctx.options.keepSourceTokens)
                pair.srcToken = collItem;
            map.items.push(pair);
        }
    }
    if (commentEnd && commentEnd < offset)
        onError(commentEnd, 'IMPOSSIBLE', 'Map comment with trailing content');
    map.range = [bm.offset, offset, commentEnd ?? offset];
    return map;
}

function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
    const NodeClass = tag?.nodeClass ?? YAMLSeq;
    const seq = new NodeClass(ctx.schema);
    if (ctx.atRoot)
        ctx.atRoot = false;
    if (ctx.atKey)
        ctx.atKey = false;
    let offset = bs.offset;
    let commentEnd = null;
    for (const { start, value } of bs.items) {
        const props = resolveProps(start, {
            indicator: 'seq-item-ind',
            next: value,
            offset,
            onError,
            parentIndent: bs.indent,
            startOnNewline: true
        });
        if (!props.found) {
            if (props.anchor || props.tag || value) {
                if (value?.type === 'block-seq')
                    onError(props.end, 'BAD_INDENT', 'All sequence items must start at the same column');
                else
                    onError(offset, 'MISSING_CHAR', 'Sequence item without - indicator');
            }
            else {
                commentEnd = props.end;
                if (props.comment)
                    seq.comment = props.comment;
                continue;
            }
        }
        const node = value
            ? composeNode(ctx, value, props, onError)
            : composeEmptyNode(ctx, props.end, start, null, props, onError);
        if (ctx.schema.compat)
            flowIndentCheck(bs.indent, value, onError);
        offset = node.range[2];
        seq.items.push(node);
    }
    seq.range = [bs.offset, offset, commentEnd ?? offset];
    return seq;
}

function resolveEnd(end, offset, reqSpace, onError) {
    let comment = '';
    if (end) {
        let hasSpace = false;
        let sep = '';
        for (const token of end) {
            const { source, type } = token;
            switch (type) {
                case 'space':
                    hasSpace = true;
                    break;
                case 'comment': {
                    if (reqSpace && !hasSpace)
                        onError(token, 'MISSING_CHAR', 'Comments must be separated from other tokens by white space characters');
                    const cb = source.substring(1) || ' ';
                    if (!comment)
                        comment = cb;
                    else
                        comment += sep + cb;
                    sep = '';
                    break;
                }
                case 'newline':
                    if (comment)
                        sep += source;
                    hasSpace = true;
                    break;
                default:
                    onError(token, 'UNEXPECTED_TOKEN', `Unexpected ${type} at node end`);
            }
            offset += source.length;
        }
    }
    return { comment, offset };
}

const blockMsg = 'Block collections are not allowed within flow collections';
const isBlock = (token) => token && (token.type === 'block-map' || token.type === 'block-seq');
function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
    const isMap = fc.start.source === '{';
    const fcName = isMap ? 'flow map' : 'flow sequence';
    const NodeClass = (tag?.nodeClass ?? (isMap ? YAMLMap : YAMLSeq));
    const coll = new NodeClass(ctx.schema);
    coll.flow = true;
    const atRoot = ctx.atRoot;
    if (atRoot)
        ctx.atRoot = false;
    if (ctx.atKey)
        ctx.atKey = false;
    let offset = fc.offset + fc.start.source.length;
    for (let i = 0; i < fc.items.length; ++i) {
        const collItem = fc.items[i];
        const { start, key, sep, value } = collItem;
        const props = resolveProps(start, {
            flow: fcName,
            indicator: 'explicit-key-ind',
            next: key ?? sep?.[0],
            offset,
            onError,
            parentIndent: fc.indent,
            startOnNewline: false
        });
        if (!props.found) {
            if (!props.anchor && !props.tag && !sep && !value) {
                if (i === 0 && props.comma)
                    onError(props.comma, 'UNEXPECTED_TOKEN', `Unexpected , in ${fcName}`);
                else if (i < fc.items.length - 1)
                    onError(props.start, 'UNEXPECTED_TOKEN', `Unexpected empty item in ${fcName}`);
                if (props.comment) {
                    if (coll.comment)
                        coll.comment += '\n' + props.comment;
                    else
                        coll.comment = props.comment;
                }
                offset = props.end;
                continue;
            }
            if (!isMap && ctx.options.strict && containsNewline(key))
                onError(key, // checked by containsNewline()
                'MULTILINE_IMPLICIT_KEY', 'Implicit keys of flow sequence pairs need to be on a single line');
        }
        if (i === 0) {
            if (props.comma)
                onError(props.comma, 'UNEXPECTED_TOKEN', `Unexpected , in ${fcName}`);
        }
        else {
            if (!props.comma)
                onError(props.start, 'MISSING_CHAR', `Missing , between ${fcName} items`);
            if (props.comment) {
                let prevItemComment = '';
                loop: for (const st of start) {
                    switch (st.type) {
                        case 'comma':
                        case 'space':
                            break;
                        case 'comment':
                            prevItemComment = st.source.substring(1);
                            break loop;
                        default:
                            break loop;
                    }
                }
                if (prevItemComment) {
                    let prev = coll.items[coll.items.length - 1];
                    if (isPair(prev))
                        prev = prev.value ?? prev.key;
                    if (prev.comment)
                        prev.comment += '\n' + prevItemComment;
                    else
                        prev.comment = prevItemComment;
                    props.comment = props.comment.substring(prevItemComment.length + 1);
                }
            }
        }
        if (!isMap && !sep && !props.found) {
            // item is a value in a seq
            // → key & sep are empty, start does not include ? or :
            const valueNode = value
                ? composeNode(ctx, value, props, onError)
                : composeEmptyNode(ctx, props.end, sep, null, props, onError);
            coll.items.push(valueNode);
            offset = valueNode.range[2];
            if (isBlock(value))
                onError(valueNode.range, 'BLOCK_IN_FLOW', blockMsg);
        }
        else {
            // item is a key+value pair
            // key value
            ctx.atKey = true;
            const keyStart = props.end;
            const keyNode = key
                ? composeNode(ctx, key, props, onError)
                : composeEmptyNode(ctx, keyStart, start, null, props, onError);
            if (isBlock(key))
                onError(keyNode.range, 'BLOCK_IN_FLOW', blockMsg);
            ctx.atKey = false;
            // value properties
            const valueProps = resolveProps(sep ?? [], {
                flow: fcName,
                indicator: 'map-value-ind',
                next: value,
                offset: keyNode.range[2],
                onError,
                parentIndent: fc.indent,
                startOnNewline: false
            });
            if (valueProps.found) {
                if (!isMap && !props.found && ctx.options.strict) {
                    if (sep)
                        for (const st of sep) {
                            if (st === valueProps.found)
                                break;
                            if (st.type === 'newline') {
                                onError(st, 'MULTILINE_IMPLICIT_KEY', 'Implicit keys of flow sequence pairs need to be on a single line');
                                break;
                            }
                        }
                    if (props.start < valueProps.found.offset - 1024)
                        onError(valueProps.found, 'KEY_OVER_1024_CHARS', 'The : indicator must be at most 1024 chars after the start of an implicit flow sequence key');
                }
            }
            else if (value) {
                if ('source' in value && value.source?.[0] === ':')
                    onError(value, 'MISSING_CHAR', `Missing space after : in ${fcName}`);
                else
                    onError(valueProps.start, 'MISSING_CHAR', `Missing , or : between ${fcName} items`);
            }
            // value value
            const valueNode = value
                ? composeNode(ctx, value, valueProps, onError)
                : valueProps.found
                    ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError)
                    : null;
            if (valueNode) {
                if (isBlock(value))
                    onError(valueNode.range, 'BLOCK_IN_FLOW', blockMsg);
            }
            else if (valueProps.comment) {
                if (keyNode.comment)
                    keyNode.comment += '\n' + valueProps.comment;
                else
                    keyNode.comment = valueProps.comment;
            }
            const pair = new Pair(keyNode, valueNode);
            if (ctx.options.keepSourceTokens)
                pair.srcToken = collItem;
            if (isMap) {
                const map = coll;
                if (mapIncludes(ctx, map.items, keyNode))
                    onError(keyStart, 'DUPLICATE_KEY', 'Map keys must be unique');
                map.items.push(pair);
            }
            else {
                const map = new YAMLMap(ctx.schema);
                map.flow = true;
                map.items.push(pair);
                const endRange = (valueNode ?? keyNode).range;
                map.range = [keyNode.range[0], endRange[1], endRange[2]];
                coll.items.push(map);
            }
            offset = valueNode ? valueNode.range[2] : valueProps.end;
        }
    }
    const expectedEnd = isMap ? '}' : ']';
    const [ce, ...ee] = fc.end;
    let cePos = offset;
    if (ce?.source === expectedEnd)
        cePos = ce.offset + ce.source.length;
    else {
        const name = fcName[0].toUpperCase() + fcName.substring(1);
        const msg = atRoot
            ? `${name} must end with a ${expectedEnd}`
            : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
        onError(offset, atRoot ? 'MISSING_CHAR' : 'BAD_INDENT', msg);
        if (ce && ce.source.length !== 1)
            ee.unshift(ce);
    }
    if (ee.length > 0) {
        const end = resolveEnd(ee, cePos, ctx.options.strict, onError);
        if (end.comment) {
            if (coll.comment)
                coll.comment += '\n' + end.comment;
            else
                coll.comment = end.comment;
        }
        coll.range = [fc.offset, cePos, end.offset];
    }
    else {
        coll.range = [fc.offset, cePos, cePos];
    }
    return coll;
}

function resolveCollection(CN, ctx, token, onError, tagName, tag) {
    const coll = token.type === 'block-map'
        ? resolveBlockMap(CN, ctx, token, onError, tag)
        : token.type === 'block-seq'
            ? resolveBlockSeq(CN, ctx, token, onError, tag)
            : resolveFlowCollection(CN, ctx, token, onError, tag);
    const Coll = coll.constructor;
    // If we got a tagName matching the class, or the tag name is '!',
    // then use the tagName from the node class used to create it.
    if (tagName === '!' || tagName === Coll.tagName) {
        coll.tag = Coll.tagName;
        return coll;
    }
    if (tagName)
        coll.tag = tagName;
    return coll;
}
function composeCollection(CN, ctx, token, props, onError) {
    const tagToken = props.tag;
    const tagName = !tagToken
        ? null
        : ctx.directives.tagName(tagToken.source, msg => onError(tagToken, 'TAG_RESOLVE_FAILED', msg));
    if (token.type === 'block-seq') {
        const { anchor, newlineAfterProp: nl } = props;
        const lastProp = anchor && tagToken
            ? anchor.offset > tagToken.offset
                ? anchor
                : tagToken
            : (anchor ?? tagToken);
        if (lastProp && (!nl || nl.offset < lastProp.offset)) {
            const message = 'Missing newline after block sequence props';
            onError(lastProp, 'MISSING_CHAR', message);
        }
    }
    const expType = token.type === 'block-map'
        ? 'map'
        : token.type === 'block-seq'
            ? 'seq'
            : token.start.source === '{'
                ? 'map'
                : 'seq';
    // shortcut: check if it's a generic YAMLMap or YAMLSeq
    // before jumping into the custom tag logic.
    if (!tagToken ||
        !tagName ||
        tagName === '!' ||
        (tagName === YAMLMap.tagName && expType === 'map') ||
        (tagName === YAMLSeq.tagName && expType === 'seq')) {
        return resolveCollection(CN, ctx, token, onError, tagName);
    }
    let tag = ctx.schema.tags.find(t => t.tag === tagName && t.collection === expType);
    if (!tag) {
        const kt = ctx.schema.knownTags[tagName];
        if (kt?.collection === expType) {
            ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
            tag = kt;
        }
        else {
            if (kt) {
                onError(tagToken, 'BAD_COLLECTION_TYPE', `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? 'scalar'}`, true);
            }
            else {
                onError(tagToken, 'TAG_RESOLVE_FAILED', `Unresolved tag: ${tagName}`, true);
            }
            return resolveCollection(CN, ctx, token, onError, tagName);
        }
    }
    const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
    const res = tag.resolve?.(coll, msg => onError(tagToken, 'TAG_RESOLVE_FAILED', msg), ctx.options) ?? coll;
    const node = isNode(res)
        ? res
        : new Scalar(res);
    node.range = coll.range;
    node.tag = tagName;
    if (tag?.format)
        node.format = tag.format;
    return node;
}

function resolveBlockScalar(ctx, scalar, onError) {
    const start = scalar.offset;
    const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
    if (!header)
        return { value: '', type: null, comment: '', range: [start, start, start] };
    const type = header.mode === '>' ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
    const lines = scalar.source ? splitLines(scalar.source) : [];
    // determine the end of content & start of chomping
    let chompStart = lines.length;
    for (let i = lines.length - 1; i >= 0; --i) {
        const content = lines[i][1];
        if (content === '' || content === '\r')
            chompStart = i;
        else
            break;
    }
    // shortcut for empty contents
    if (chompStart === 0) {
        const value = header.chomp === '+' && lines.length > 0
            ? '\n'.repeat(Math.max(1, lines.length - 1))
            : '';
        let end = start + header.length;
        if (scalar.source)
            end += scalar.source.length;
        return { value, type, comment: header.comment, range: [start, end, end] };
    }
    // find the indentation level to trim from start
    let trimIndent = scalar.indent + header.indent;
    let offset = scalar.offset + header.length;
    let contentStart = 0;
    for (let i = 0; i < chompStart; ++i) {
        const [indent, content] = lines[i];
        if (content === '' || content === '\r') {
            if (header.indent === 0 && indent.length > trimIndent)
                trimIndent = indent.length;
        }
        else {
            if (indent.length < trimIndent) {
                const message = 'Block scalars with more-indented leading empty lines must use an explicit indentation indicator';
                onError(offset + indent.length, 'MISSING_CHAR', message);
            }
            if (header.indent === 0)
                trimIndent = indent.length;
            contentStart = i;
            if (trimIndent === 0 && !ctx.atRoot) {
                const message = 'Block scalar values in collections must be indented';
                onError(offset, 'BAD_INDENT', message);
            }
            break;
        }
        offset += indent.length + content.length + 1;
    }
    // include trailing more-indented empty lines in content
    for (let i = lines.length - 1; i >= chompStart; --i) {
        if (lines[i][0].length > trimIndent)
            chompStart = i + 1;
    }
    let value = '';
    let sep = '';
    let prevMoreIndented = false;
    // leading whitespace is kept intact
    for (let i = 0; i < contentStart; ++i)
        value += lines[i][0].slice(trimIndent) + '\n';
    for (let i = contentStart; i < chompStart; ++i) {
        let [indent, content] = lines[i];
        offset += indent.length + content.length + 1;
        const crlf = content[content.length - 1] === '\r';
        if (crlf)
            content = content.slice(0, -1);
        /* istanbul ignore if already caught in lexer */
        if (content && indent.length < trimIndent) {
            const src = header.indent
                ? 'explicit indentation indicator'
                : 'first line';
            const message = `Block scalar lines must not be less indented than their ${src}`;
            onError(offset - content.length - (crlf ? 2 : 1), 'BAD_INDENT', message);
            indent = '';
        }
        if (type === Scalar.BLOCK_LITERAL) {
            value += sep + indent.slice(trimIndent) + content;
            sep = '\n';
        }
        else if (indent.length > trimIndent || content[0] === '\t') {
            // more-indented content within a folded block
            if (sep === ' ')
                sep = '\n';
            else if (!prevMoreIndented && sep === '\n')
                sep = '\n\n';
            value += sep + indent.slice(trimIndent) + content;
            sep = '\n';
            prevMoreIndented = true;
        }
        else if (content === '') {
            // empty line
            if (sep === '\n')
                value += '\n';
            else
                sep = '\n';
        }
        else {
            value += sep + content;
            sep = ' ';
            prevMoreIndented = false;
        }
    }
    switch (header.chomp) {
        case '-':
            break;
        case '+':
            for (let i = chompStart; i < lines.length; ++i)
                value += '\n' + lines[i][0].slice(trimIndent);
            if (value[value.length - 1] !== '\n')
                value += '\n';
            break;
        default:
            value += '\n';
    }
    const end = start + header.length + scalar.source.length;
    return { value, type, comment: header.comment, range: [start, end, end] };
}
function parseBlockScalarHeader({ offset, props }, strict, onError) {
    /* istanbul ignore if should not happen */
    if (props[0].type !== 'block-scalar-header') {
        onError(props[0], 'IMPOSSIBLE', 'Block scalar header not found');
        return null;
    }
    const { source } = props[0];
    const mode = source[0];
    let indent = 0;
    let chomp = '';
    let error = -1;
    for (let i = 1; i < source.length; ++i) {
        const ch = source[i];
        if (!chomp && (ch === '-' || ch === '+'))
            chomp = ch;
        else {
            const n = Number(ch);
            if (!indent && n)
                indent = n;
            else if (error === -1)
                error = offset + i;
        }
    }
    if (error !== -1)
        onError(error, 'UNEXPECTED_TOKEN', `Block scalar header includes extra characters: ${source}`);
    let hasSpace = false;
    let comment = '';
    let length = source.length;
    for (let i = 1; i < props.length; ++i) {
        const token = props[i];
        switch (token.type) {
            case 'space':
                hasSpace = true;
            // fallthrough
            case 'newline':
                length += token.source.length;
                break;
            case 'comment':
                if (strict && !hasSpace) {
                    const message = 'Comments must be separated from other tokens by white space characters';
                    onError(token, 'MISSING_CHAR', message);
                }
                length += token.source.length;
                comment = token.source.substring(1);
                break;
            case 'error':
                onError(token, 'UNEXPECTED_TOKEN', token.message);
                length += token.source.length;
                break;
            /* istanbul ignore next should not happen */
            default: {
                const message = `Unexpected token in block scalar header: ${token.type}`;
                onError(token, 'UNEXPECTED_TOKEN', message);
                const ts = token.source;
                if (ts && typeof ts === 'string')
                    length += ts.length;
            }
        }
    }
    return { mode, indent, chomp, comment, length };
}
/** @returns Array of lines split up as `[indent, content]` */
function splitLines(source) {
    const split = source.split(/\n( *)/);
    const first = split[0];
    const m = first.match(/^( *)/);
    const line0 = m?.[1]
        ? [m[1], first.slice(m[1].length)]
        : ['', first];
    const lines = [line0];
    for (let i = 1; i < split.length; i += 2)
        lines.push([split[i], split[i + 1]]);
    return lines;
}

function resolveFlowScalar(scalar, strict, onError) {
    const { offset, type, source, end } = scalar;
    let _type;
    let value;
    const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
    switch (type) {
        case 'scalar':
            _type = Scalar.PLAIN;
            value = plainValue(source, _onError);
            break;
        case 'single-quoted-scalar':
            _type = Scalar.QUOTE_SINGLE;
            value = singleQuotedValue(source, _onError);
            break;
        case 'double-quoted-scalar':
            _type = Scalar.QUOTE_DOUBLE;
            value = doubleQuotedValue(source, _onError);
            break;
        /* istanbul ignore next should not happen */
        default:
            onError(scalar, 'UNEXPECTED_TOKEN', `Expected a flow scalar value, but found: ${type}`);
            return {
                value: '',
                type: null,
                comment: '',
                range: [offset, offset + source.length, offset + source.length]
            };
    }
    const valueEnd = offset + source.length;
    const re = resolveEnd(end, valueEnd, strict, onError);
    return {
        value,
        type: _type,
        comment: re.comment,
        range: [offset, valueEnd, re.offset]
    };
}
function plainValue(source, onError) {
    let badChar = '';
    switch (source[0]) {
        /* istanbul ignore next should not happen */
        case '\t':
            badChar = 'a tab character';
            break;
        case ',':
            badChar = 'flow indicator character ,';
            break;
        case '%':
            badChar = 'directive indicator character %';
            break;
        case '|':
        case '>': {
            badChar = `block scalar indicator ${source[0]}`;
            break;
        }
        case '@':
        case '`': {
            badChar = `reserved character ${source[0]}`;
            break;
        }
    }
    if (badChar)
        onError(0, 'BAD_SCALAR_START', `Plain value cannot start with ${badChar}`);
    return unfoldLines(source);
}
function singleQuotedValue(source, onError) {
    if (source[source.length - 1] !== "'" || source.length === 1)
        onError(source.length, 'MISSING_CHAR', "Missing closing 'quote");
    return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
}
function unfoldLines(source) {
    const line = /(.*?)\r?\n/sy;
    let match = line.exec(source);
    if (!match)
        return source;
    /**
     * The negative lookbehinds in these RegExps are to
     * prevent causing a polynomial search time in certain cases.
     *
     * The try-catch is for Safari < 16.4 and other old browsers:
     * https://caniuse.com/js-regexp-lookbehind
     */
    let trimEnd, trimBoth;
    try {
        trimEnd = new RegExp('(?<![ \t])[ \t]+$');
        trimBoth = new RegExp('^[ \t]+|(?<![ \t])[ \t]+$', 'g');
    }
    catch {
        trimEnd = /[ \t]+$/;
        trimBoth = /^[ \t]+|[ \t]+$/g;
    }
    let res = match[1].replace(trimEnd, '');
    let sep = ' ';
    let pos = line.lastIndex;
    while ((match = line.exec(source))) {
        const lm = match[1].replace(trimBoth, '');
        if (lm === '') {
            if (sep === '\n')
                res += sep;
            else
                sep = '\n';
        }
        else {
            res += sep + lm;
            sep = ' ';
        }
        pos = line.lastIndex;
    }
    const last = /[ \t]*(.*)/sy;
    last.lastIndex = pos;
    match = last.exec(source);
    return res + sep + (match?.[1] ?? '');
}
function doubleQuotedValue(source, onError) {
    let res = '';
    for (let i = 1; i < source.length - 1; ++i) {
        const ch = source[i];
        if (ch === '\r' && source[i + 1] === '\n')
            continue;
        if (ch === '\n') {
            const { fold, offset } = foldNewline(source, i);
            res += fold;
            i = offset;
        }
        else if (ch === '\\') {
            let next = source[++i];
            const cc = escapeCodes[next];
            if (cc)
                res += cc;
            else if (next === '\n') {
                // skip escaped newlines, but still trim the following line
                next = source[i + 1];
                while (next === ' ' || next === '\t')
                    next = source[++i + 1];
            }
            else if (next === '\r' && source[i + 1] === '\n') {
                // skip escaped CRLF newlines, but still trim the following line
                next = source[++i + 1];
                while (next === ' ' || next === '\t')
                    next = source[++i + 1];
            }
            else if (next === 'x' || next === 'u' || next === 'U') {
                const length = next === 'x' ? 2 : next === 'u' ? 4 : 8;
                res += parseCharCode(source, i + 1, length, onError);
                i += length;
            }
            else {
                const raw = source.substr(i - 1, 2);
                onError(i - 1, 'BAD_DQ_ESCAPE', `Invalid escape sequence ${raw}`);
                res += raw;
            }
        }
        else if (ch === ' ' || ch === '\t') {
            // trim trailing whitespace
            const wsStart = i;
            let next = source[i + 1];
            while (next === ' ' || next === '\t')
                next = source[++i + 1];
            if (next !== '\n' && !(next === '\r' && source[i + 2] === '\n'))
                res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
        }
        else {
            res += ch;
        }
    }
    if (source[source.length - 1] !== '"' || source.length === 1)
        onError(source.length, 'MISSING_CHAR', 'Missing closing "quote');
    return res;
}
/**
 * Fold a single newline into a space, multiple newlines to N - 1 newlines.
 * Presumes `source[offset] === '\n'`
 */
function foldNewline(source, offset) {
    let fold = '';
    let ch = source[offset + 1];
    while (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
        if (ch === '\r' && source[offset + 2] !== '\n')
            break;
        if (ch === '\n')
            fold += '\n';
        offset += 1;
        ch = source[offset + 1];
    }
    if (!fold)
        fold = ' ';
    return { fold, offset };
}
const escapeCodes = {
    '0': '\0', // null character
    a: '\x07', // bell character
    b: '\b', // backspace
    e: '\x1b', // escape character
    f: '\f', // form feed
    n: '\n', // line feed
    r: '\r', // carriage return
    t: '\t', // horizontal tab
    v: '\v', // vertical tab
    N: '\u0085', // Unicode next line
    _: '\u00a0', // Unicode non-breaking space
    L: '\u2028', // Unicode line separator
    P: '\u2029', // Unicode paragraph separator
    ' ': ' ',
    '"': '"',
    '/': '/',
    '\\': '\\',
    '\t': '\t'
};
function parseCharCode(source, offset, length, onError) {
    const cc = source.substr(offset, length);
    const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
    const code = ok ? parseInt(cc, 16) : NaN;
    try {
        return String.fromCodePoint(code);
    }
    catch {
        const raw = source.substr(offset - 2, length + 2);
        onError(offset - 2, 'BAD_DQ_ESCAPE', `Invalid escape sequence ${raw}`);
        return raw;
    }
}

function composeScalar(ctx, token, tagToken, onError) {
    const { value, type, comment, range } = token.type === 'block-scalar'
        ? resolveBlockScalar(ctx, token, onError)
        : resolveFlowScalar(token, ctx.options.strict, onError);
    const tagName = tagToken
        ? ctx.directives.tagName(tagToken.source, msg => onError(tagToken, 'TAG_RESOLVE_FAILED', msg))
        : null;
    let tag;
    if (ctx.options.stringKeys && ctx.atKey) {
        tag = ctx.schema[SCALAR$1];
    }
    else if (tagName)
        tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
    else if (token.type === 'scalar')
        tag = findScalarTagByTest(ctx, value, token, onError);
    else
        tag = ctx.schema[SCALAR$1];
    let scalar;
    try {
        const res = tag.resolve(value, msg => onError(tagToken ?? token, 'TAG_RESOLVE_FAILED', msg), ctx.options);
        scalar = isScalar(res) ? res : new Scalar(res);
    }
    catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        onError(tagToken ?? token, 'TAG_RESOLVE_FAILED', msg);
        scalar = new Scalar(value);
    }
    scalar.range = range;
    scalar.source = value;
    if (type)
        scalar.type = type;
    if (tagName)
        scalar.tag = tagName;
    if (tag.format)
        scalar.format = tag.format;
    if (comment)
        scalar.comment = comment;
    return scalar;
}
function findScalarTagByName(schema, value, tagName, tagToken, onError) {
    if (tagName === '!')
        return schema[SCALAR$1]; // non-specific tag
    const matchWithTest = [];
    for (const tag of schema.tags) {
        if (!tag.collection && tag.tag === tagName) {
            if (tag.default && tag.test)
                matchWithTest.push(tag);
            else
                return tag;
        }
    }
    for (const tag of matchWithTest)
        if (tag.test?.test(value))
            return tag;
    const kt = schema.knownTags[tagName];
    if (kt && !kt.collection) {
        // Ensure that the known tag is available for stringifying,
        // but does not get used by default.
        schema.tags.push(Object.assign({}, kt, { default: false, test: undefined }));
        return kt;
    }
    onError(tagToken, 'TAG_RESOLVE_FAILED', `Unresolved tag: ${tagName}`, tagName !== 'tag:yaml.org,2002:str');
    return schema[SCALAR$1];
}
function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
    const tag = schema.tags.find(tag => (tag.default === true || (atKey && tag.default === 'key')) &&
        tag.test?.test(value)) || schema[SCALAR$1];
    if (schema.compat) {
        const compat = schema.compat.find(tag => tag.default && tag.test?.test(value)) ??
            schema[SCALAR$1];
        if (tag.tag !== compat.tag) {
            const ts = directives.tagString(tag.tag);
            const cs = directives.tagString(compat.tag);
            const msg = `Value may be parsed as either ${ts} or ${cs}`;
            onError(token, 'TAG_RESOLVE_FAILED', msg, true);
        }
    }
    return tag;
}

function emptyScalarPosition(offset, before, pos) {
    if (before) {
        pos ?? (pos = before.length);
        for (let i = pos - 1; i >= 0; --i) {
            let st = before[i];
            switch (st.type) {
                case 'space':
                case 'comment':
                case 'newline':
                    offset -= st.source.length;
                    continue;
            }
            // Technically, an empty scalar is immediately after the last non-empty
            // node, but it's more useful to place it after any whitespace.
            st = before[++i];
            while (st?.type === 'space') {
                offset += st.source.length;
                st = before[++i];
            }
            break;
        }
    }
    return offset;
}

const CN = { composeNode, composeEmptyNode };
function composeNode(ctx, token, props, onError) {
    const atKey = ctx.atKey;
    const { spaceBefore, comment, anchor, tag } = props;
    let node;
    let isSrcToken = true;
    switch (token.type) {
        case 'alias':
            node = composeAlias(ctx, token, onError);
            if (anchor || tag)
                onError(token, 'ALIAS_PROPS', 'An alias node must not specify any properties');
            break;
        case 'scalar':
        case 'single-quoted-scalar':
        case 'double-quoted-scalar':
        case 'block-scalar':
            node = composeScalar(ctx, token, tag, onError);
            if (anchor)
                node.anchor = anchor.source.substring(1);
            break;
        case 'block-map':
        case 'block-seq':
        case 'flow-collection':
            try {
                node = composeCollection(CN, ctx, token, props, onError);
                if (anchor)
                    node.anchor = anchor.source.substring(1);
            }
            catch (error) {
                // Almost certainly here due to a stack overflow
                const message = error instanceof Error ? error.message : String(error);
                onError(token, 'RESOURCE_EXHAUSTION', message);
            }
            break;
        default: {
            const message = token.type === 'error'
                ? token.message
                : `Unsupported token (type: ${token.type})`;
            onError(token, 'UNEXPECTED_TOKEN', message);
            isSrcToken = false;
        }
    }
    node ?? (node = composeEmptyNode(ctx, token.offset, undefined, null, props, onError));
    if (anchor && node.anchor === '')
        onError(anchor, 'BAD_ALIAS', 'Anchor cannot be an empty string');
    if (atKey &&
        ctx.options.stringKeys &&
        (!isScalar(node) ||
            typeof node.value !== 'string' ||
            (node.tag && node.tag !== 'tag:yaml.org,2002:str'))) {
        const msg = 'With stringKeys, all keys must be strings';
        onError(tag ?? token, 'NON_STRING_KEY', msg);
    }
    if (spaceBefore)
        node.spaceBefore = true;
    if (comment) {
        if (token.type === 'scalar' && token.source === '')
            node.comment = comment;
        else
            node.commentBefore = comment;
    }
    // @ts-expect-error Type checking misses meaning of isSrcToken
    if (ctx.options.keepSourceTokens && isSrcToken)
        node.srcToken = token;
    return node;
}
function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
    const token = {
        type: 'scalar',
        offset: emptyScalarPosition(offset, before, pos),
        indent: -1,
        source: ''
    };
    const node = composeScalar(ctx, token, tag, onError);
    if (anchor) {
        node.anchor = anchor.source.substring(1);
        if (node.anchor === '')
            onError(anchor, 'BAD_ALIAS', 'Anchor cannot be an empty string');
    }
    if (spaceBefore)
        node.spaceBefore = true;
    if (comment) {
        node.comment = comment;
        node.range[2] = end;
    }
    return node;
}
function composeAlias({ options }, { offset, source, end }, onError) {
    const alias = new Alias(source.substring(1));
    if (alias.source === '')
        onError(offset, 'BAD_ALIAS', 'Alias cannot be an empty string');
    if (alias.source.endsWith(':'))
        onError(offset + source.length - 1, 'BAD_ALIAS', 'Alias ending in : is ambiguous', true);
    const valueEnd = offset + source.length;
    const re = resolveEnd(end, valueEnd, options.strict, onError);
    alias.range = [offset, valueEnd, re.offset];
    if (re.comment)
        alias.comment = re.comment;
    return alias;
}

function composeDoc(options, directives, { offset, start, value, end }, onError) {
    const opts = Object.assign({ _directives: directives }, options);
    const doc = new Document$1(undefined, opts);
    const ctx = {
        atKey: false,
        atRoot: true,
        directives: doc.directives,
        options: doc.options,
        schema: doc.schema
    };
    const props = resolveProps(start, {
        indicator: 'doc-start',
        next: value ?? end?.[0],
        offset,
        onError,
        parentIndent: 0,
        startOnNewline: true
    });
    if (props.found) {
        doc.directives.docStart = true;
        if (value &&
            (value.type === 'block-map' || value.type === 'block-seq') &&
            !props.hasNewline)
            onError(props.end, 'MISSING_CHAR', 'Block collection cannot start on same line with directives-end marker');
    }
    // @ts-expect-error If Contents is set, let's trust the user
    doc.contents = value
        ? composeNode(ctx, value, props, onError)
        : composeEmptyNode(ctx, props.end, start, null, props, onError);
    const contentEnd = doc.contents.range[2];
    const re = resolveEnd(end, contentEnd, false, onError);
    if (re.comment)
        doc.comment = re.comment;
    doc.range = [offset, contentEnd, re.offset];
    return doc;
}

function getErrorPos(src) {
    if (typeof src === 'number')
        return [src, src + 1];
    if (Array.isArray(src))
        return src.length === 2 ? src : [src[0], src[1]];
    const { offset, source } = src;
    return [offset, offset + (typeof source === 'string' ? source.length : 1)];
}
function parsePrelude(prelude) {
    let comment = '';
    let atComment = false;
    let afterEmptyLine = false;
    for (let i = 0; i < prelude.length; ++i) {
        const source = prelude[i];
        switch (source[0]) {
            case '#':
                comment +=
                    (comment === '' ? '' : afterEmptyLine ? '\n\n' : '\n') +
                        (source.substring(1) || ' ');
                atComment = true;
                afterEmptyLine = false;
                break;
            case '%':
                if (prelude[i + 1]?.[0] !== '#')
                    i += 1;
                atComment = false;
                break;
            default:
                // This may be wrong after doc-end, but in that case it doesn't matter
                if (!atComment)
                    afterEmptyLine = true;
                atComment = false;
        }
    }
    return { comment, afterEmptyLine };
}
/**
 * Compose a stream of CST nodes into a stream of YAML Documents.
 *
 * ```ts
 * import { Composer, Parser } from 'yaml'
 *
 * const src: string = ...
 * const tokens = new Parser().parse(src)
 * const docs = new Composer().compose(tokens)
 * ```
 */
class Composer {
    constructor(options = {}) {
        this.doc = null;
        this.atDirectives = false;
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
        this.onError = (source, code, message, warning) => {
            const pos = getErrorPos(source);
            if (warning)
                this.warnings.push(new YAMLWarning(pos, code, message));
            else
                this.errors.push(new YAMLParseError(pos, code, message));
        };
        // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
        this.directives = new Directives({ version: options.version || '1.2' });
        this.options = options;
    }
    decorate(doc, afterDoc) {
        const { comment, afterEmptyLine } = parsePrelude(this.prelude);
        //console.log({ dc: doc.comment, prelude, comment })
        if (comment) {
            const dc = doc.contents;
            if (afterDoc) {
                doc.comment = doc.comment ? `${doc.comment}\n${comment}` : comment;
            }
            else if (afterEmptyLine || doc.directives.docStart || !dc) {
                doc.commentBefore = comment;
            }
            else if (isCollection(dc) && !dc.flow && dc.items.length > 0) {
                let it = dc.items[0];
                if (isPair(it))
                    it = it.key;
                const cb = it.commentBefore;
                it.commentBefore = cb ? `${comment}\n${cb}` : comment;
            }
            else {
                const cb = dc.commentBefore;
                dc.commentBefore = cb ? `${comment}\n${cb}` : comment;
            }
        }
        if (afterDoc) {
            for (let i = 0; i < this.errors.length; ++i)
                doc.errors.push(this.errors[i]);
            for (let i = 0; i < this.warnings.length; ++i)
                doc.warnings.push(this.warnings[i]);
        }
        else {
            doc.errors = this.errors;
            doc.warnings = this.warnings;
        }
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
    }
    /**
     * Current stream status information.
     *
     * Mostly useful at the end of input for an empty stream.
     */
    streamInfo() {
        return {
            comment: parsePrelude(this.prelude).comment,
            directives: this.directives,
            errors: this.errors,
            warnings: this.warnings
        };
    }
    /**
     * Compose tokens into documents.
     *
     * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
     * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
     */
    *compose(tokens, forceDoc = false, endOffset = -1) {
        for (const token of tokens)
            yield* this.next(token);
        yield* this.end(forceDoc, endOffset);
    }
    /** Advance the composer by one CST token. */
    *next(token) {
        switch (token.type) {
            case 'directive':
                this.directives.add(token.source, (offset, message, warning) => {
                    const pos = getErrorPos(token);
                    pos[0] += offset;
                    this.onError(pos, 'BAD_DIRECTIVE', message, warning);
                });
                this.prelude.push(token.source);
                this.atDirectives = true;
                break;
            case 'document': {
                const doc = composeDoc(this.options, this.directives, token, this.onError);
                if (this.atDirectives && !doc.directives.docStart)
                    this.onError(token, 'MISSING_CHAR', 'Missing directives-end/doc-start indicator line');
                this.decorate(doc, false);
                if (this.doc)
                    yield this.doc;
                this.doc = doc;
                this.atDirectives = false;
                break;
            }
            case 'byte-order-mark':
            case 'space':
                break;
            case 'comment':
            case 'newline':
                this.prelude.push(token.source);
                break;
            case 'error': {
                const msg = token.source
                    ? `${token.message}: ${JSON.stringify(token.source)}`
                    : token.message;
                const error = new YAMLParseError(getErrorPos(token), 'UNEXPECTED_TOKEN', msg);
                if (this.atDirectives || !this.doc)
                    this.errors.push(error);
                else
                    this.doc.errors.push(error);
                break;
            }
            case 'doc-end': {
                if (!this.doc) {
                    const msg = 'Unexpected doc-end without preceding document';
                    this.errors.push(new YAMLParseError(getErrorPos(token), 'UNEXPECTED_TOKEN', msg));
                    break;
                }
                this.doc.directives.docEnd = true;
                const end = resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
                this.decorate(this.doc, true);
                if (end.comment) {
                    const dc = this.doc.comment;
                    this.doc.comment = dc ? `${dc}\n${end.comment}` : end.comment;
                }
                this.doc.range[2] = end.offset;
                break;
            }
            default:
                this.errors.push(new YAMLParseError(getErrorPos(token), 'UNEXPECTED_TOKEN', `Unsupported token ${token.type}`));
        }
    }
    /**
     * Call at end of input to yield any remaining document.
     *
     * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
     * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
     */
    *end(forceDoc = false, endOffset = -1) {
        if (this.doc) {
            this.decorate(this.doc, true);
            yield this.doc;
            this.doc = null;
        }
        else if (forceDoc) {
            const opts = Object.assign({ _directives: this.directives }, this.options);
            const doc = new Document$1(undefined, opts);
            if (this.atDirectives)
                this.onError(endOffset, 'MISSING_CHAR', 'Missing directives-end indicator line');
            doc.range = [0, endOffset, endOffset];
            this.decorate(doc, false);
            yield doc;
        }
    }
}

/** The byte order mark */
const BOM = '\u{FEFF}';
/** Start of doc-mode */
const DOCUMENT = '\x02'; // C0: Start of Text
/** Unexpected end of flow-mode */
const FLOW_END = '\x18'; // C0: Cancel
/** Next token is a scalar value */
const SCALAR = '\x1f'; // C0: Unit Separator
/** Identify the type of a lexer token. May return `null` for unknown tokens. */
function tokenType(source) {
    switch (source) {
        case BOM:
            return 'byte-order-mark';
        case DOCUMENT:
            return 'doc-mode';
        case FLOW_END:
            return 'flow-error-end';
        case SCALAR:
            return 'scalar';
        case '---':
            return 'doc-start';
        case '...':
            return 'doc-end';
        case '':
        case '\n':
        case '\r\n':
            return 'newline';
        case '-':
            return 'seq-item-ind';
        case '?':
            return 'explicit-key-ind';
        case ':':
            return 'map-value-ind';
        case '{':
            return 'flow-map-start';
        case '}':
            return 'flow-map-end';
        case '[':
            return 'flow-seq-start';
        case ']':
            return 'flow-seq-end';
        case ',':
            return 'comma';
    }
    switch (source[0]) {
        case ' ':
        case '\t':
            return 'space';
        case '#':
            return 'comment';
        case '%':
            return 'directive-line';
        case '*':
            return 'alias';
        case '&':
            return 'anchor';
        case '!':
            return 'tag';
        case "'":
            return 'single-quoted-scalar';
        case '"':
            return 'double-quoted-scalar';
        case '|':
        case '>':
            return 'block-scalar-header';
    }
    return null;
}

/*
START -> stream

stream
  directive -> line-end -> stream
  indent + line-end -> stream
  [else] -> line-start

line-end
  comment -> line-end
  newline -> .
  input-end -> END

line-start
  doc-start -> doc
  doc-end -> stream
  [else] -> indent -> block-start

block-start
  seq-item-start -> block-start
  explicit-key-start -> block-start
  map-value-start -> block-start
  [else] -> doc

doc
  line-end -> line-start
  spaces -> doc
  anchor -> doc
  tag -> doc
  flow-start -> flow -> doc
  flow-end -> error -> doc
  seq-item-start -> error -> doc
  explicit-key-start -> error -> doc
  map-value-start -> doc
  alias -> doc
  quote-start -> quoted-scalar -> doc
  block-scalar-header -> line-end -> block-scalar(min) -> line-start
  [else] -> plain-scalar(false, min) -> doc

flow
  line-end -> flow
  spaces -> flow
  anchor -> flow
  tag -> flow
  flow-start -> flow -> flow
  flow-end -> .
  seq-item-start -> error -> flow
  explicit-key-start -> flow
  map-value-start -> flow
  alias -> flow
  quote-start -> quoted-scalar -> flow
  comma -> flow
  [else] -> plain-scalar(true, 0) -> flow

quoted-scalar
  quote-end -> .
  [else] -> quoted-scalar

block-scalar(min)
  newline + peek(indent < min) -> .
  [else] -> block-scalar(min)

plain-scalar(is-flow, min)
  scalar-end(is-flow) -> .
  peek(newline + (indent < min)) -> .
  [else] -> plain-scalar(min)
*/
function isEmpty(ch) {
    switch (ch) {
        case undefined:
        case ' ':
        case '\n':
        case '\r':
        case '\t':
            return true;
        default:
            return false;
    }
}
const hexDigits = new Set('0123456789ABCDEFabcdef');
const tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
const flowIndicatorChars = new Set(',[]{}');
const invalidAnchorChars = new Set(' ,[]{}\n\r\t');
const isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
/**
 * Splits an input string into lexical tokens, i.e. smaller strings that are
 * easily identifiable by `tokens.tokenType()`.
 *
 * Lexing starts always in a "stream" context. Incomplete input may be buffered
 * until a complete token can be emitted.
 *
 * In addition to slices of the original input, the following control characters
 * may also be emitted:
 *
 * - `\x02` (Start of Text): A document starts with the next token
 * - `\x18` (Cancel): Unexpected end of flow-mode (indicates an error)
 * - `\x1f` (Unit Separator): Next token is a scalar value
 * - `\u{FEFF}` (Byte order mark): Emitted separately outside documents
 */
class Lexer {
    constructor() {
        /**
         * Flag indicating whether the end of the current buffer marks the end of
         * all input
         */
        this.atEnd = false;
        /**
         * Explicit indent set in block scalar header, as an offset from the current
         * minimum indent, so e.g. set to 1 from a header `|2+`. Set to -1 if not
         * explicitly set.
         */
        this.blockScalarIndent = -1;
        /**
         * Block scalars that include a + (keep) chomping indicator in their header
         * include trailing empty lines, which are otherwise excluded from the
         * scalar's contents.
         */
        this.blockScalarKeep = false;
        /** Current input */
        this.buffer = '';
        /**
         * Flag noting whether the map value indicator : can immediately follow this
         * node within a flow context.
         */
        this.flowKey = false;
        /** Count of surrounding flow collection levels. */
        this.flowLevel = 0;
        /**
         * Minimum level of indentation required for next lines to be parsed as a
         * part of the current scalar value.
         */
        this.indentNext = 0;
        /** Indentation level of the current line. */
        this.indentValue = 0;
        /** Position of the next \n character. */
        this.lineEndPos = null;
        /** Stores the state of the lexer if reaching the end of incpomplete input */
        this.next = null;
        /** A pointer to `buffer`; the current position of the lexer. */
        this.pos = 0;
    }
    /**
     * Generate YAML tokens from the `source` string. If `incomplete`,
     * a part of the last line may be left as a buffer for the next call.
     *
     * @returns A generator of lexical tokens
     */
    *lex(source, incomplete = false) {
        if (source) {
            if (typeof source !== 'string')
                throw TypeError('source is not a string');
            this.buffer = this.buffer ? this.buffer + source : source;
            this.lineEndPos = null;
        }
        this.atEnd = !incomplete;
        let next = this.next ?? 'stream';
        while (next && (incomplete || this.hasChars(1)))
            next = yield* this.parseNext(next);
    }
    atLineEnd() {
        let i = this.pos;
        let ch = this.buffer[i];
        while (ch === ' ' || ch === '\t')
            ch = this.buffer[++i];
        if (!ch || ch === '#' || ch === '\n')
            return true;
        if (ch === '\r')
            return this.buffer[i + 1] === '\n';
        return false;
    }
    charAt(n) {
        return this.buffer[this.pos + n];
    }
    continueScalar(offset) {
        let ch = this.buffer[offset];
        if (this.indentNext > 0) {
            let indent = 0;
            while (ch === ' ')
                ch = this.buffer[++indent + offset];
            if (ch === '\r') {
                const next = this.buffer[indent + offset + 1];
                if (next === '\n' || (!next && !this.atEnd))
                    return offset + indent + 1;
            }
            return ch === '\n' || indent >= this.indentNext || (!ch && !this.atEnd)
                ? offset + indent
                : -1;
        }
        if (ch === '-' || ch === '.') {
            const dt = this.buffer.substr(offset, 3);
            if ((dt === '---' || dt === '...') && isEmpty(this.buffer[offset + 3]))
                return -1;
        }
        return offset;
    }
    getLine() {
        let end = this.lineEndPos;
        if (typeof end !== 'number' || (end !== -1 && end < this.pos)) {
            end = this.buffer.indexOf('\n', this.pos);
            this.lineEndPos = end;
        }
        if (end === -1)
            return this.atEnd ? this.buffer.substring(this.pos) : null;
        if (this.buffer[end - 1] === '\r')
            end -= 1;
        return this.buffer.substring(this.pos, end);
    }
    hasChars(n) {
        return this.pos + n <= this.buffer.length;
    }
    setNext(state) {
        this.buffer = this.buffer.substring(this.pos);
        this.pos = 0;
        this.lineEndPos = null;
        this.next = state;
        return null;
    }
    peek(n) {
        return this.buffer.substr(this.pos, n);
    }
    *parseNext(next) {
        switch (next) {
            case 'stream':
                return yield* this.parseStream();
            case 'line-start':
                return yield* this.parseLineStart();
            case 'block-start':
                return yield* this.parseBlockStart();
            case 'doc':
                return yield* this.parseDocument();
            case 'flow':
                return yield* this.parseFlowCollection();
            case 'quoted-scalar':
                return yield* this.parseQuotedScalar();
            case 'block-scalar':
                return yield* this.parseBlockScalar();
            case 'plain-scalar':
                return yield* this.parsePlainScalar();
        }
    }
    *parseStream() {
        let line = this.getLine();
        if (line === null)
            return this.setNext('stream');
        if (line[0] === BOM) {
            yield* this.pushCount(1);
            line = line.substring(1);
        }
        if (line[0] === '%') {
            let dirEnd = line.length;
            let cs = line.indexOf('#');
            while (cs !== -1) {
                const ch = line[cs - 1];
                if (ch === ' ' || ch === '\t') {
                    dirEnd = cs - 1;
                    break;
                }
                else {
                    cs = line.indexOf('#', cs + 1);
                }
            }
            while (true) {
                const ch = line[dirEnd - 1];
                if (ch === ' ' || ch === '\t')
                    dirEnd -= 1;
                else
                    break;
            }
            const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
            yield* this.pushCount(line.length - n); // possible comment
            this.pushNewline();
            return 'stream';
        }
        if (this.atLineEnd()) {
            const sp = yield* this.pushSpaces(true);
            yield* this.pushCount(line.length - sp);
            yield* this.pushNewline();
            return 'stream';
        }
        yield DOCUMENT;
        return yield* this.parseLineStart();
    }
    *parseLineStart() {
        const ch = this.charAt(0);
        if (!ch && !this.atEnd)
            return this.setNext('line-start');
        if (ch === '-' || ch === '.') {
            if (!this.atEnd && !this.hasChars(4))
                return this.setNext('line-start');
            const s = this.peek(3);
            if ((s === '---' || s === '...') && isEmpty(this.charAt(3))) {
                yield* this.pushCount(3);
                this.indentValue = 0;
                this.indentNext = 0;
                return s === '---' ? 'doc' : 'stream';
            }
        }
        this.indentValue = yield* this.pushSpaces(false);
        if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
            this.indentNext = this.indentValue;
        return yield* this.parseBlockStart();
    }
    *parseBlockStart() {
        const [ch0, ch1] = this.peek(2);
        if (!ch1 && !this.atEnd)
            return this.setNext('block-start');
        if ((ch0 === '-' || ch0 === '?' || ch0 === ':') && isEmpty(ch1)) {
            const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
            this.indentNext = this.indentValue + 1;
            this.indentValue += n;
            return 'block-start';
        }
        return 'doc';
    }
    *parseDocument() {
        yield* this.pushSpaces(true);
        const line = this.getLine();
        if (line === null)
            return this.setNext('doc');
        let n = yield* this.pushIndicators();
        switch (line[n]) {
            case '#':
                yield* this.pushCount(line.length - n);
            // fallthrough
            case undefined:
                yield* this.pushNewline();
                return yield* this.parseLineStart();
            case '{':
            case '[':
                yield* this.pushCount(1);
                this.flowKey = false;
                this.flowLevel = 1;
                return 'flow';
            case '}':
            case ']':
                // this is an error
                yield* this.pushCount(1);
                return 'doc';
            case '*':
                yield* this.pushUntil(isNotAnchorChar);
                return 'doc';
            case '"':
            case "'":
                return yield* this.parseQuotedScalar();
            case '|':
            case '>':
                n += yield* this.parseBlockScalarHeader();
                n += yield* this.pushSpaces(true);
                yield* this.pushCount(line.length - n);
                yield* this.pushNewline();
                return yield* this.parseBlockScalar();
            default:
                return yield* this.parsePlainScalar();
        }
    }
    *parseFlowCollection() {
        let nl, sp;
        let indent = -1;
        do {
            nl = yield* this.pushNewline();
            if (nl > 0) {
                sp = yield* this.pushSpaces(false);
                this.indentValue = indent = sp;
            }
            else {
                sp = 0;
            }
            sp += yield* this.pushSpaces(true);
        } while (nl + sp > 0);
        const line = this.getLine();
        if (line === null)
            return this.setNext('flow');
        if ((indent !== -1 && indent < this.indentNext && line[0] !== '#') ||
            (indent === 0 &&
                (line.startsWith('---') || line.startsWith('...')) &&
                isEmpty(line[3]))) {
            // Allowing for the terminal ] or } at the same (rather than greater)
            // indent level as the initial [ or { is technically invalid, but
            // failing here would be surprising to users.
            const atFlowEndMarker = indent === this.indentNext - 1 &&
                this.flowLevel === 1 &&
                (line[0] === ']' || line[0] === '}');
            if (!atFlowEndMarker) {
                // this is an error
                this.flowLevel = 0;
                yield FLOW_END;
                return yield* this.parseLineStart();
            }
        }
        let n = 0;
        while (line[n] === ',') {
            n += yield* this.pushCount(1);
            n += yield* this.pushSpaces(true);
            this.flowKey = false;
        }
        n += yield* this.pushIndicators();
        switch (line[n]) {
            case undefined:
                return 'flow';
            case '#':
                yield* this.pushCount(line.length - n);
                return 'flow';
            case '{':
            case '[':
                yield* this.pushCount(1);
                this.flowKey = false;
                this.flowLevel += 1;
                return 'flow';
            case '}':
            case ']':
                yield* this.pushCount(1);
                this.flowKey = true;
                this.flowLevel -= 1;
                return this.flowLevel ? 'flow' : 'doc';
            case '*':
                yield* this.pushUntil(isNotAnchorChar);
                return 'flow';
            case '"':
            case "'":
                this.flowKey = true;
                return yield* this.parseQuotedScalar();
            case ':': {
                const next = this.charAt(1);
                if (this.flowKey || isEmpty(next) || next === ',') {
                    this.flowKey = false;
                    yield* this.pushCount(1);
                    yield* this.pushSpaces(true);
                    return 'flow';
                }
            }
            // fallthrough
            default:
                this.flowKey = false;
                return yield* this.parsePlainScalar();
        }
    }
    *parseQuotedScalar() {
        const quote = this.charAt(0);
        let end = this.buffer.indexOf(quote, this.pos + 1);
        if (quote === "'") {
            while (end !== -1 && this.buffer[end + 1] === "'")
                end = this.buffer.indexOf("'", end + 2);
        }
        else {
            // double-quote
            while (end !== -1) {
                let n = 0;
                while (this.buffer[end - 1 - n] === '\\')
                    n += 1;
                if (n % 2 === 0)
                    break;
                end = this.buffer.indexOf('"', end + 1);
            }
        }
        // Only looking for newlines within the quotes
        const qb = this.buffer.substring(0, end);
        let nl = qb.indexOf('\n', this.pos);
        if (nl !== -1) {
            while (nl !== -1) {
                const cs = this.continueScalar(nl + 1);
                if (cs === -1)
                    break;
                nl = qb.indexOf('\n', cs);
            }
            if (nl !== -1) {
                // this is an error caused by an unexpected unindent
                end = nl - (qb[nl - 1] === '\r' ? 2 : 1);
            }
        }
        if (end === -1) {
            if (!this.atEnd)
                return this.setNext('quoted-scalar');
            end = this.buffer.length;
        }
        yield* this.pushToIndex(end + 1, false);
        return this.flowLevel ? 'flow' : 'doc';
    }
    *parseBlockScalarHeader() {
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        let i = this.pos;
        while (true) {
            const ch = this.buffer[++i];
            if (ch === '+')
                this.blockScalarKeep = true;
            else if (ch > '0' && ch <= '9')
                this.blockScalarIndent = Number(ch) - 1;
            else if (ch !== '-')
                break;
        }
        return yield* this.pushUntil(ch => isEmpty(ch) || ch === '#');
    }
    *parseBlockScalar() {
        let nl = this.pos - 1; // may be -1 if this.pos === 0
        let indent = 0;
        let ch;
        loop: for (let i = this.pos; (ch = this.buffer[i]); ++i) {
            switch (ch) {
                case ' ':
                    indent += 1;
                    break;
                case '\n':
                    nl = i;
                    indent = 0;
                    break;
                case '\r': {
                    const next = this.buffer[i + 1];
                    if (!next && !this.atEnd)
                        return this.setNext('block-scalar');
                    if (next === '\n')
                        break;
                } // fallthrough
                default:
                    break loop;
            }
        }
        if (!ch && !this.atEnd)
            return this.setNext('block-scalar');
        if (indent >= this.indentNext) {
            if (this.blockScalarIndent === -1)
                this.indentNext = indent;
            else {
                this.indentNext =
                    this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
            }
            do {
                const cs = this.continueScalar(nl + 1);
                if (cs === -1)
                    break;
                nl = this.buffer.indexOf('\n', cs);
            } while (nl !== -1);
            if (nl === -1) {
                if (!this.atEnd)
                    return this.setNext('block-scalar');
                nl = this.buffer.length;
            }
        }
        // Trailing insufficiently indented tabs are invalid.
        // To catch that during parsing, we include them in the block scalar value.
        let i = nl + 1;
        ch = this.buffer[i];
        while (ch === ' ')
            ch = this.buffer[++i];
        if (ch === '\t') {
            while (ch === '\t' || ch === ' ' || ch === '\r' || ch === '\n')
                ch = this.buffer[++i];
            nl = i - 1;
        }
        else if (!this.blockScalarKeep) {
            do {
                let i = nl - 1;
                let ch = this.buffer[i];
                if (ch === '\r')
                    ch = this.buffer[--i];
                const lastChar = i; // Drop the line if last char not more indented
                while (ch === ' ')
                    ch = this.buffer[--i];
                if (ch === '\n' && i >= this.pos && i + 1 + indent > lastChar)
                    nl = i;
                else
                    break;
            } while (true);
        }
        yield SCALAR;
        yield* this.pushToIndex(nl + 1, true);
        return yield* this.parseLineStart();
    }
    *parsePlainScalar() {
        const inFlow = this.flowLevel > 0;
        let end = this.pos - 1;
        let i = this.pos - 1;
        let ch;
        while ((ch = this.buffer[++i])) {
            if (ch === ':') {
                const next = this.buffer[i + 1];
                if (isEmpty(next) || (inFlow && flowIndicatorChars.has(next)))
                    break;
                end = i;
            }
            else if (isEmpty(ch)) {
                let next = this.buffer[i + 1];
                if (ch === '\r') {
                    if (next === '\n') {
                        i += 1;
                        ch = '\n';
                        next = this.buffer[i + 1];
                    }
                    else
                        end = i;
                }
                if (next === '#' || (inFlow && flowIndicatorChars.has(next)))
                    break;
                if (ch === '\n') {
                    const cs = this.continueScalar(i + 1);
                    if (cs === -1)
                        break;
                    i = Math.max(i, cs - 2); // to advance, but still account for ' #'
                }
            }
            else {
                if (inFlow && flowIndicatorChars.has(ch))
                    break;
                end = i;
            }
        }
        if (!ch && !this.atEnd)
            return this.setNext('plain-scalar');
        yield SCALAR;
        yield* this.pushToIndex(end + 1, true);
        return inFlow ? 'flow' : 'doc';
    }
    *pushCount(n) {
        if (n > 0) {
            yield this.buffer.substr(this.pos, n);
            this.pos += n;
            return n;
        }
        return 0;
    }
    *pushToIndex(i, allowEmpty) {
        const s = this.buffer.slice(this.pos, i);
        if (s) {
            yield s;
            this.pos += s.length;
            return s.length;
        }
        else if (allowEmpty)
            yield '';
        return 0;
    }
    *pushIndicators() {
        let n = 0;
        loop: while (true) {
            switch (this.charAt(0)) {
                case '!':
                    n += yield* this.pushTag();
                    n += yield* this.pushSpaces(true);
                    continue loop;
                case '&':
                    n += yield* this.pushUntil(isNotAnchorChar);
                    n += yield* this.pushSpaces(true);
                    continue loop;
                case '-': // this is an error
                case '?': // this is an error outside flow collections
                case ':': {
                    const inFlow = this.flowLevel > 0;
                    const ch1 = this.charAt(1);
                    if (isEmpty(ch1) || (inFlow && flowIndicatorChars.has(ch1))) {
                        if (!inFlow)
                            this.indentNext = this.indentValue + 1;
                        else if (this.flowKey)
                            this.flowKey = false;
                        n += yield* this.pushCount(1);
                        n += yield* this.pushSpaces(true);
                        continue loop;
                    }
                }
            }
            break loop;
        }
        return n;
    }
    *pushTag() {
        if (this.charAt(1) === '<') {
            let i = this.pos + 2;
            let ch = this.buffer[i];
            while (!isEmpty(ch) && ch !== '>')
                ch = this.buffer[++i];
            return yield* this.pushToIndex(ch === '>' ? i + 1 : i, false);
        }
        else {
            let i = this.pos + 1;
            let ch = this.buffer[i];
            while (ch) {
                if (tagChars.has(ch))
                    ch = this.buffer[++i];
                else if (ch === '%' &&
                    hexDigits.has(this.buffer[i + 1]) &&
                    hexDigits.has(this.buffer[i + 2])) {
                    ch = this.buffer[(i += 3)];
                }
                else
                    break;
            }
            return yield* this.pushToIndex(i, false);
        }
    }
    *pushNewline() {
        const ch = this.buffer[this.pos];
        if (ch === '\n')
            return yield* this.pushCount(1);
        else if (ch === '\r' && this.charAt(1) === '\n')
            return yield* this.pushCount(2);
        else
            return 0;
    }
    *pushSpaces(allowTabs) {
        let i = this.pos - 1;
        let ch;
        do {
            ch = this.buffer[++i];
        } while (ch === ' ' || (allowTabs && ch === '\t'));
        const n = i - this.pos;
        if (n > 0) {
            yield this.buffer.substr(this.pos, n);
            this.pos = i;
        }
        return n;
    }
    *pushUntil(test) {
        let i = this.pos;
        let ch = this.buffer[i];
        while (!test(ch))
            ch = this.buffer[++i];
        return yield* this.pushToIndex(i, false);
    }
}

/**
 * Tracks newlines during parsing in order to provide an efficient API for
 * determining the one-indexed `{ line, col }` position for any offset
 * within the input.
 */
class LineCounter {
    constructor() {
        this.lineStarts = [];
        /**
         * Should be called in ascending order. Otherwise, call
         * `lineCounter.lineStarts.sort()` before calling `linePos()`.
         */
        this.addNewLine = (offset) => this.lineStarts.push(offset);
        /**
         * Performs a binary search and returns the 1-indexed { line, col }
         * position of `offset`. If `line === 0`, `addNewLine` has never been
         * called or `offset` is before the first known newline.
         */
        this.linePos = (offset) => {
            let low = 0;
            let high = this.lineStarts.length;
            while (low < high) {
                const mid = (low + high) >> 1; // Math.floor((low + high) / 2)
                if (this.lineStarts[mid] < offset)
                    low = mid + 1;
                else
                    high = mid;
            }
            if (this.lineStarts[low] === offset)
                return { line: low + 1, col: 1 };
            if (low === 0)
                return { line: 0, col: offset };
            const start = this.lineStarts[low - 1];
            return { line: low, col: offset - start + 1 };
        };
    }
}

function includesToken(list, type) {
    for (let i = 0; i < list.length; ++i)
        if (list[i].type === type)
            return true;
    return false;
}
function findNonEmptyIndex(list) {
    for (let i = 0; i < list.length; ++i) {
        switch (list[i].type) {
            case 'space':
            case 'comment':
            case 'newline':
                break;
            default:
                return i;
        }
    }
    return -1;
}
function isFlowToken(token) {
    switch (token?.type) {
        case 'alias':
        case 'scalar':
        case 'single-quoted-scalar':
        case 'double-quoted-scalar':
        case 'flow-collection':
            return true;
        default:
            return false;
    }
}
function getPrevProps(parent) {
    switch (parent.type) {
        case 'document':
            return parent.start;
        case 'block-map': {
            const it = parent.items[parent.items.length - 1];
            return it.sep ?? it.start;
        }
        case 'block-seq':
            return parent.items[parent.items.length - 1].start;
        /* istanbul ignore next should not happen */
        default:
            return [];
    }
}
/** Note: May modify input array */
function getFirstKeyStartProps(prev) {
    if (prev.length === 0)
        return [];
    let i = prev.length;
    loop: while (--i >= 0) {
        switch (prev[i].type) {
            case 'doc-start':
            case 'explicit-key-ind':
            case 'map-value-ind':
            case 'seq-item-ind':
            case 'newline':
                break loop;
        }
    }
    while (prev[++i]?.type === 'space') {
        /* loop */
    }
    return prev.splice(i, prev.length);
}
function arrayPushArray(target, source) {
    // May exhaust call stack with large `source` array
    if (source.length < 1e5)
        Array.prototype.push.apply(target, source);
    else
        for (let i = 0; i < source.length; ++i)
            target.push(source[i]);
}
function fixFlowSeqItems(fc) {
    if (fc.start.type === 'flow-seq-start') {
        for (const it of fc.items) {
            if (it.sep &&
                !it.value &&
                !includesToken(it.start, 'explicit-key-ind') &&
                !includesToken(it.sep, 'map-value-ind')) {
                if (it.key)
                    it.value = it.key;
                delete it.key;
                if (isFlowToken(it.value)) {
                    if (it.value.end)
                        arrayPushArray(it.value.end, it.sep);
                    else
                        it.value.end = it.sep;
                }
                else
                    arrayPushArray(it.start, it.sep);
                delete it.sep;
            }
        }
    }
}
/**
 * A YAML concrete syntax tree (CST) parser
 *
 * ```ts
 * const src: string = ...
 * for (const token of new Parser().parse(src)) {
 *   // token: Token
 * }
 * ```
 *
 * To use the parser with a user-provided lexer:
 *
 * ```ts
 * function* parse(source: string, lexer: Lexer) {
 *   const parser = new Parser()
 *   for (const lexeme of lexer.lex(source))
 *     yield* parser.next(lexeme)
 *   yield* parser.end()
 * }
 *
 * const src: string = ...
 * const lexer = new Lexer()
 * for (const token of parse(src, lexer)) {
 *   // token: Token
 * }
 * ```
 */
class Parser {
    /**
     * @param onNewLine - If defined, called separately with the start position of
     *   each new line (in `parse()`, including the start of input).
     */
    constructor(onNewLine) {
        /** If true, space and sequence indicators count as indentation */
        this.atNewLine = true;
        /** If true, next token is a scalar value */
        this.atScalar = false;
        /** Current indentation level */
        this.indent = 0;
        /** Current offset since the start of parsing */
        this.offset = 0;
        /** On the same line with a block map key */
        this.onKeyLine = false;
        /** Top indicates the node that's currently being built */
        this.stack = [];
        /** The source of the current token, set in parse() */
        this.source = '';
        /** The type of the current token, set in parse() */
        this.type = '';
        // Must be defined after `next()`
        this.lexer = new Lexer();
        this.onNewLine = onNewLine;
    }
    /**
     * Parse `source` as a YAML stream.
     * If `incomplete`, a part of the last line may be left as a buffer for the next call.
     *
     * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
     *
     * @returns A generator of tokens representing each directive, document, and other structure.
     */
    *parse(source, incomplete = false) {
        if (this.onNewLine && this.offset === 0)
            this.onNewLine(0);
        for (const lexeme of this.lexer.lex(source, incomplete))
            yield* this.next(lexeme);
        if (!incomplete)
            yield* this.end();
    }
    /**
     * Advance the parser by the `source` of one lexical token.
     */
    *next(source) {
        this.source = source;
        if (this.atScalar) {
            this.atScalar = false;
            yield* this.step();
            this.offset += source.length;
            return;
        }
        const type = tokenType(source);
        if (!type) {
            const message = `Not a YAML token: ${source}`;
            yield* this.pop({ type: 'error', offset: this.offset, message, source });
            this.offset += source.length;
        }
        else if (type === 'scalar') {
            this.atNewLine = false;
            this.atScalar = true;
            this.type = 'scalar';
        }
        else {
            this.type = type;
            yield* this.step();
            switch (type) {
                case 'newline':
                    this.atNewLine = true;
                    this.indent = 0;
                    if (this.onNewLine)
                        this.onNewLine(this.offset + source.length);
                    break;
                case 'space':
                    if (this.atNewLine && source[0] === ' ')
                        this.indent += source.length;
                    break;
                case 'explicit-key-ind':
                case 'map-value-ind':
                case 'seq-item-ind':
                    if (this.atNewLine)
                        this.indent += source.length;
                    break;
                case 'doc-mode':
                case 'flow-error-end':
                    return;
                default:
                    this.atNewLine = false;
            }
            this.offset += source.length;
        }
    }
    /** Call at end of input to push out any remaining constructions */
    *end() {
        while (this.stack.length > 0)
            yield* this.pop();
    }
    get sourceToken() {
        const st = {
            type: this.type,
            offset: this.offset,
            indent: this.indent,
            source: this.source
        };
        return st;
    }
    *step() {
        const top = this.peek(1);
        if (this.type === 'doc-end' && top?.type !== 'doc-end') {
            while (this.stack.length > 0)
                yield* this.pop();
            this.stack.push({
                type: 'doc-end',
                offset: this.offset,
                source: this.source
            });
            return;
        }
        if (!top)
            return yield* this.stream();
        switch (top.type) {
            case 'document':
                return yield* this.document(top);
            case 'alias':
            case 'scalar':
            case 'single-quoted-scalar':
            case 'double-quoted-scalar':
                return yield* this.scalar(top);
            case 'block-scalar':
                return yield* this.blockScalar(top);
            case 'block-map':
                return yield* this.blockMap(top);
            case 'block-seq':
                return yield* this.blockSequence(top);
            case 'flow-collection':
                return yield* this.flowCollection(top);
            case 'doc-end':
                return yield* this.documentEnd(top);
        }
        /* istanbul ignore next should not happen */
        yield* this.pop();
    }
    peek(n) {
        return this.stack[this.stack.length - n];
    }
    *pop(error) {
        const token = error ?? this.stack.pop();
        /* istanbul ignore if should not happen */
        if (!token) {
            const message = 'Tried to pop an empty stack';
            yield { type: 'error', offset: this.offset, source: '', message };
        }
        else if (this.stack.length === 0) {
            yield token;
        }
        else {
            const top = this.peek(1);
            if (token.type === 'block-scalar') {
                // Block scalars use their parent rather than header indent
                token.indent = 'indent' in top ? top.indent : 0;
            }
            else if (token.type === 'flow-collection' && top.type === 'document') {
                // Ignore all indent for top-level flow collections
                token.indent = 0;
            }
            if (token.type === 'flow-collection')
                fixFlowSeqItems(token);
            switch (top.type) {
                case 'document':
                    top.value = token;
                    break;
                case 'block-scalar':
                    top.props.push(token); // error
                    break;
                case 'block-map': {
                    const it = top.items[top.items.length - 1];
                    if (it.value) {
                        top.items.push({ start: [], key: token, sep: [] });
                        this.onKeyLine = true;
                        return;
                    }
                    else if (it.sep) {
                        it.value = token;
                    }
                    else {
                        Object.assign(it, { key: token, sep: [] });
                        this.onKeyLine = !it.explicitKey;
                        return;
                    }
                    break;
                }
                case 'block-seq': {
                    const it = top.items[top.items.length - 1];
                    if (it.value)
                        top.items.push({ start: [], value: token });
                    else
                        it.value = token;
                    break;
                }
                case 'flow-collection': {
                    const it = top.items[top.items.length - 1];
                    if (!it || it.value)
                        top.items.push({ start: [], key: token, sep: [] });
                    else if (it.sep)
                        it.value = token;
                    else
                        Object.assign(it, { key: token, sep: [] });
                    return;
                }
                /* istanbul ignore next should not happen */
                default:
                    yield* this.pop();
                    yield* this.pop(token);
            }
            if ((top.type === 'document' ||
                top.type === 'block-map' ||
                top.type === 'block-seq') &&
                (token.type === 'block-map' || token.type === 'block-seq')) {
                const last = token.items[token.items.length - 1];
                if (last &&
                    !last.sep &&
                    !last.value &&
                    last.start.length > 0 &&
                    findNonEmptyIndex(last.start) === -1 &&
                    (token.indent === 0 ||
                        last.start.every(st => st.type !== 'comment' || st.indent < token.indent))) {
                    if (top.type === 'document')
                        top.end = last.start;
                    else
                        top.items.push({ start: last.start });
                    token.items.splice(-1, 1);
                }
            }
        }
    }
    *stream() {
        switch (this.type) {
            case 'directive-line':
                yield { type: 'directive', offset: this.offset, source: this.source };
                return;
            case 'byte-order-mark':
            case 'space':
            case 'comment':
            case 'newline':
                yield this.sourceToken;
                return;
            case 'doc-mode':
            case 'doc-start': {
                const doc = {
                    type: 'document',
                    offset: this.offset,
                    start: []
                };
                if (this.type === 'doc-start')
                    doc.start.push(this.sourceToken);
                this.stack.push(doc);
                return;
            }
        }
        yield {
            type: 'error',
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML stream`,
            source: this.source
        };
    }
    *document(doc) {
        if (doc.value)
            return yield* this.lineEnd(doc);
        switch (this.type) {
            case 'doc-start': {
                if (findNonEmptyIndex(doc.start) !== -1) {
                    yield* this.pop();
                    yield* this.step();
                }
                else
                    doc.start.push(this.sourceToken);
                return;
            }
            case 'anchor':
            case 'tag':
            case 'space':
            case 'comment':
            case 'newline':
                doc.start.push(this.sourceToken);
                return;
        }
        const bv = this.startBlockValue(doc);
        if (bv)
            this.stack.push(bv);
        else {
            yield {
                type: 'error',
                offset: this.offset,
                message: `Unexpected ${this.type} token in YAML document`,
                source: this.source
            };
        }
    }
    *scalar(scalar) {
        if (this.type === 'map-value-ind') {
            const prev = getPrevProps(this.peek(2));
            const start = getFirstKeyStartProps(prev);
            let sep;
            if (scalar.end) {
                sep = scalar.end;
                sep.push(this.sourceToken);
                delete scalar.end;
            }
            else
                sep = [this.sourceToken];
            const map = {
                type: 'block-map',
                offset: scalar.offset,
                indent: scalar.indent,
                items: [{ start, key: scalar, sep }]
            };
            this.onKeyLine = true;
            this.stack[this.stack.length - 1] = map;
        }
        else
            yield* this.lineEnd(scalar);
    }
    *blockScalar(scalar) {
        switch (this.type) {
            case 'space':
            case 'comment':
            case 'newline':
                scalar.props.push(this.sourceToken);
                return;
            case 'scalar':
                scalar.source = this.source;
                // block-scalar source includes trailing newline
                this.atNewLine = true;
                this.indent = 0;
                if (this.onNewLine) {
                    let nl = this.source.indexOf('\n') + 1;
                    while (nl !== 0) {
                        this.onNewLine(this.offset + nl);
                        nl = this.source.indexOf('\n', nl) + 1;
                    }
                }
                yield* this.pop();
                break;
            /* istanbul ignore next should not happen */
            default:
                yield* this.pop();
                yield* this.step();
        }
    }
    *blockMap(map) {
        const it = map.items[map.items.length - 1];
        // it.sep is true-ish if pair already has key or : separator
        switch (this.type) {
            case 'newline':
                this.onKeyLine = false;
                if (it.value) {
                    const end = 'end' in it.value ? it.value.end : undefined;
                    const last = Array.isArray(end) ? end[end.length - 1] : undefined;
                    if (last?.type === 'comment')
                        end?.push(this.sourceToken);
                    else
                        map.items.push({ start: [this.sourceToken] });
                }
                else if (it.sep) {
                    it.sep.push(this.sourceToken);
                }
                else {
                    it.start.push(this.sourceToken);
                }
                return;
            case 'space':
            case 'comment':
                if (it.value) {
                    map.items.push({ start: [this.sourceToken] });
                }
                else if (it.sep) {
                    it.sep.push(this.sourceToken);
                }
                else {
                    if (this.atIndentedComment(it.start, map.indent)) {
                        const prev = map.items[map.items.length - 2];
                        const end = prev?.value?.end;
                        if (Array.isArray(end)) {
                            arrayPushArray(end, it.start);
                            end.push(this.sourceToken);
                            map.items.pop();
                            return;
                        }
                    }
                    it.start.push(this.sourceToken);
                }
                return;
        }
        if (this.indent >= map.indent) {
            const atMapIndent = !this.onKeyLine && this.indent === map.indent;
            const atNextItem = atMapIndent &&
                (it.sep || it.explicitKey) &&
                this.type !== 'seq-item-ind';
            // For empty nodes, assign newline-separated not indented empty tokens to following node
            let start = [];
            if (atNextItem && it.sep && !it.value) {
                const nl = [];
                for (let i = 0; i < it.sep.length; ++i) {
                    const st = it.sep[i];
                    switch (st.type) {
                        case 'newline':
                            nl.push(i);
                            break;
                        case 'space':
                            break;
                        case 'comment':
                            if (st.indent > map.indent)
                                nl.length = 0;
                            break;
                        default:
                            nl.length = 0;
                    }
                }
                if (nl.length >= 2)
                    start = it.sep.splice(nl[1]);
            }
            switch (this.type) {
                case 'anchor':
                case 'tag':
                    if (atNextItem || it.value) {
                        start.push(this.sourceToken);
                        map.items.push({ start });
                        this.onKeyLine = true;
                    }
                    else if (it.sep) {
                        it.sep.push(this.sourceToken);
                    }
                    else {
                        it.start.push(this.sourceToken);
                    }
                    return;
                case 'explicit-key-ind':
                    if (!it.sep && !it.explicitKey) {
                        it.start.push(this.sourceToken);
                        it.explicitKey = true;
                    }
                    else if (atNextItem || it.value) {
                        start.push(this.sourceToken);
                        map.items.push({ start, explicitKey: true });
                    }
                    else {
                        this.stack.push({
                            type: 'block-map',
                            offset: this.offset,
                            indent: this.indent,
                            items: [{ start: [this.sourceToken], explicitKey: true }]
                        });
                    }
                    this.onKeyLine = true;
                    return;
                case 'map-value-ind':
                    if (it.explicitKey) {
                        if (!it.sep) {
                            if (includesToken(it.start, 'newline')) {
                                Object.assign(it, { key: null, sep: [this.sourceToken] });
                            }
                            else {
                                const start = getFirstKeyStartProps(it.start);
                                this.stack.push({
                                    type: 'block-map',
                                    offset: this.offset,
                                    indent: this.indent,
                                    items: [{ start, key: null, sep: [this.sourceToken] }]
                                });
                            }
                        }
                        else if (it.value) {
                            map.items.push({ start: [], key: null, sep: [this.sourceToken] });
                        }
                        else if (includesToken(it.sep, 'map-value-ind')) {
                            this.stack.push({
                                type: 'block-map',
                                offset: this.offset,
                                indent: this.indent,
                                items: [{ start, key: null, sep: [this.sourceToken] }]
                            });
                        }
                        else if (isFlowToken(it.key) &&
                            !includesToken(it.sep, 'newline')) {
                            const start = getFirstKeyStartProps(it.start);
                            const key = it.key;
                            const sep = it.sep;
                            sep.push(this.sourceToken);
                            // @ts-expect-error type guard is wrong here
                            delete it.key;
                            // @ts-expect-error type guard is wrong here
                            delete it.sep;
                            this.stack.push({
                                type: 'block-map',
                                offset: this.offset,
                                indent: this.indent,
                                items: [{ start, key, sep }]
                            });
                        }
                        else if (start.length > 0) {
                            // Not actually at next item
                            it.sep = it.sep.concat(start, this.sourceToken);
                        }
                        else {
                            it.sep.push(this.sourceToken);
                        }
                    }
                    else {
                        if (!it.sep) {
                            Object.assign(it, { key: null, sep: [this.sourceToken] });
                        }
                        else if (it.value || atNextItem) {
                            map.items.push({ start, key: null, sep: [this.sourceToken] });
                        }
                        else if (includesToken(it.sep, 'map-value-ind')) {
                            this.stack.push({
                                type: 'block-map',
                                offset: this.offset,
                                indent: this.indent,
                                items: [{ start: [], key: null, sep: [this.sourceToken] }]
                            });
                        }
                        else {
                            it.sep.push(this.sourceToken);
                        }
                    }
                    this.onKeyLine = true;
                    return;
                case 'alias':
                case 'scalar':
                case 'single-quoted-scalar':
                case 'double-quoted-scalar': {
                    const fs = this.flowScalar(this.type);
                    if (atNextItem || it.value) {
                        map.items.push({ start, key: fs, sep: [] });
                        this.onKeyLine = true;
                    }
                    else if (it.sep) {
                        this.stack.push(fs);
                    }
                    else {
                        Object.assign(it, { key: fs, sep: [] });
                        this.onKeyLine = true;
                    }
                    return;
                }
                default: {
                    const bv = this.startBlockValue(map);
                    if (bv) {
                        if (bv.type === 'block-seq') {
                            if (!it.explicitKey &&
                                it.sep &&
                                !includesToken(it.sep, 'newline')) {
                                yield* this.pop({
                                    type: 'error',
                                    offset: this.offset,
                                    message: 'Unexpected block-seq-ind on same line with key',
                                    source: this.source
                                });
                                return;
                            }
                        }
                        else if (atMapIndent) {
                            map.items.push({ start });
                        }
                        this.stack.push(bv);
                        return;
                    }
                }
            }
        }
        yield* this.pop();
        yield* this.step();
    }
    *blockSequence(seq) {
        const it = seq.items[seq.items.length - 1];
        switch (this.type) {
            case 'newline':
                if (it.value) {
                    const end = 'end' in it.value ? it.value.end : undefined;
                    const last = Array.isArray(end) ? end[end.length - 1] : undefined;
                    if (last?.type === 'comment')
                        end?.push(this.sourceToken);
                    else
                        seq.items.push({ start: [this.sourceToken] });
                }
                else
                    it.start.push(this.sourceToken);
                return;
            case 'space':
            case 'comment':
                if (it.value)
                    seq.items.push({ start: [this.sourceToken] });
                else {
                    if (this.atIndentedComment(it.start, seq.indent)) {
                        const prev = seq.items[seq.items.length - 2];
                        const end = prev?.value?.end;
                        if (Array.isArray(end)) {
                            arrayPushArray(end, it.start);
                            end.push(this.sourceToken);
                            seq.items.pop();
                            return;
                        }
                    }
                    it.start.push(this.sourceToken);
                }
                return;
            case 'anchor':
            case 'tag':
                if (it.value || this.indent <= seq.indent)
                    break;
                it.start.push(this.sourceToken);
                return;
            case 'seq-item-ind':
                if (this.indent !== seq.indent)
                    break;
                if (it.value || includesToken(it.start, 'seq-item-ind'))
                    seq.items.push({ start: [this.sourceToken] });
                else
                    it.start.push(this.sourceToken);
                return;
        }
        if (this.indent > seq.indent) {
            const bv = this.startBlockValue(seq);
            if (bv) {
                this.stack.push(bv);
                return;
            }
        }
        yield* this.pop();
        yield* this.step();
    }
    *flowCollection(fc) {
        const it = fc.items[fc.items.length - 1];
        if (this.type === 'flow-error-end') {
            let top;
            do {
                yield* this.pop();
                top = this.peek(1);
            } while (top?.type === 'flow-collection');
        }
        else if (fc.end.length === 0) {
            switch (this.type) {
                case 'comma':
                case 'explicit-key-ind':
                    if (!it || it.sep)
                        fc.items.push({ start: [this.sourceToken] });
                    else
                        it.start.push(this.sourceToken);
                    return;
                case 'map-value-ind':
                    if (!it || it.value)
                        fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
                    else if (it.sep)
                        it.sep.push(this.sourceToken);
                    else
                        Object.assign(it, { key: null, sep: [this.sourceToken] });
                    return;
                case 'space':
                case 'comment':
                case 'newline':
                case 'anchor':
                case 'tag':
                    if (!it || it.value)
                        fc.items.push({ start: [this.sourceToken] });
                    else if (it.sep)
                        it.sep.push(this.sourceToken);
                    else
                        it.start.push(this.sourceToken);
                    return;
                case 'alias':
                case 'scalar':
                case 'single-quoted-scalar':
                case 'double-quoted-scalar': {
                    const fs = this.flowScalar(this.type);
                    if (!it || it.value)
                        fc.items.push({ start: [], key: fs, sep: [] });
                    else if (it.sep)
                        this.stack.push(fs);
                    else
                        Object.assign(it, { key: fs, sep: [] });
                    return;
                }
                case 'flow-map-end':
                case 'flow-seq-end':
                    fc.end.push(this.sourceToken);
                    return;
            }
            const bv = this.startBlockValue(fc);
            /* istanbul ignore else should not happen */
            if (bv)
                this.stack.push(bv);
            else {
                yield* this.pop();
                yield* this.step();
            }
        }
        else {
            const parent = this.peek(2);
            if (parent.type === 'block-map' &&
                ((this.type === 'map-value-ind' && parent.indent === fc.indent) ||
                    (this.type === 'newline' &&
                        !parent.items[parent.items.length - 1].sep))) {
                yield* this.pop();
                yield* this.step();
            }
            else if (this.type === 'map-value-ind' &&
                parent.type !== 'flow-collection') {
                const prev = getPrevProps(parent);
                const start = getFirstKeyStartProps(prev);
                fixFlowSeqItems(fc);
                const sep = fc.end.splice(1, fc.end.length);
                sep.push(this.sourceToken);
                const map = {
                    type: 'block-map',
                    offset: fc.offset,
                    indent: fc.indent,
                    items: [{ start, key: fc, sep }]
                };
                this.onKeyLine = true;
                this.stack[this.stack.length - 1] = map;
            }
            else {
                yield* this.lineEnd(fc);
            }
        }
    }
    flowScalar(type) {
        if (this.onNewLine) {
            let nl = this.source.indexOf('\n') + 1;
            while (nl !== 0) {
                this.onNewLine(this.offset + nl);
                nl = this.source.indexOf('\n', nl) + 1;
            }
        }
        return {
            type,
            offset: this.offset,
            indent: this.indent,
            source: this.source
        };
    }
    startBlockValue(parent) {
        switch (this.type) {
            case 'alias':
            case 'scalar':
            case 'single-quoted-scalar':
            case 'double-quoted-scalar':
                return this.flowScalar(this.type);
            case 'block-scalar-header':
                return {
                    type: 'block-scalar',
                    offset: this.offset,
                    indent: this.indent,
                    props: [this.sourceToken],
                    source: ''
                };
            case 'flow-map-start':
            case 'flow-seq-start':
                return {
                    type: 'flow-collection',
                    offset: this.offset,
                    indent: this.indent,
                    start: this.sourceToken,
                    items: [],
                    end: []
                };
            case 'seq-item-ind':
                return {
                    type: 'block-seq',
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: [this.sourceToken] }]
                };
            case 'explicit-key-ind': {
                this.onKeyLine = true;
                const prev = getPrevProps(parent);
                const start = getFirstKeyStartProps(prev);
                start.push(this.sourceToken);
                return {
                    type: 'block-map',
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start, explicitKey: true }]
                };
            }
            case 'map-value-ind': {
                this.onKeyLine = true;
                const prev = getPrevProps(parent);
                const start = getFirstKeyStartProps(prev);
                return {
                    type: 'block-map',
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start, key: null, sep: [this.sourceToken] }]
                };
            }
        }
        return null;
    }
    atIndentedComment(start, indent) {
        if (this.type !== 'comment')
            return false;
        if (this.indent <= indent)
            return false;
        return start.every(st => st.type === 'newline' || st.type === 'space');
    }
    *documentEnd(docEnd) {
        if (this.type !== 'doc-mode') {
            if (docEnd.end)
                docEnd.end.push(this.sourceToken);
            else
                docEnd.end = [this.sourceToken];
            if (this.type === 'newline')
                yield* this.pop();
        }
    }
    *lineEnd(token) {
        switch (this.type) {
            case 'comma':
            case 'doc-start':
            case 'doc-end':
            case 'flow-seq-end':
            case 'flow-map-end':
            case 'map-value-ind':
                yield* this.pop();
                yield* this.step();
                break;
            case 'newline':
                this.onKeyLine = false;
            // fallthrough
            case 'space':
            case 'comment':
            default:
                // all other values are errors
                if (token.end)
                    token.end.push(this.sourceToken);
                else
                    token.end = [this.sourceToken];
                if (this.type === 'newline')
                    yield* this.pop();
        }
    }
}

function parseOptions(options) {
    const prettyErrors = options.prettyErrors !== false;
    const lineCounter = options.lineCounter || (prettyErrors && new LineCounter()) || null;
    return { lineCounter, prettyErrors };
}
/** Parse an input string into a single YAML.Document */
function parseDocument(source, options = {}) {
    const { lineCounter, prettyErrors } = parseOptions(options);
    const parser = new Parser(lineCounter?.addNewLine);
    const composer = new Composer(options);
    // `doc` is always set by compose.end(true) at the very latest
    let doc = null;
    for (const _doc of composer.compose(parser.parse(source), true, source.length)) {
        if (!doc)
            doc = _doc;
        else if (doc.options.logLevel !== 'silent') {
            doc.errors.push(new YAMLParseError(_doc.range.slice(0, 2), 'MULTIPLE_DOCS', 'Source contains multiple documents; please use YAML.parseAllDocuments()'));
            break;
        }
    }
    if (prettyErrors && lineCounter) {
        doc.errors.forEach(prettifyError(source, lineCounter));
        doc.warnings.forEach(prettifyError(source, lineCounter));
    }
    return doc;
}
function parse(src, reviver, options) {
    let _reviver = undefined;
    if (typeof reviver === 'function') {
        _reviver = reviver;
    }
    else if (options === undefined && reviver && typeof reviver === 'object') {
        options = reviver;
    }
    const doc = parseDocument(src, options);
    if (!doc)
        return null;
    doc.warnings.forEach(warning => warn(doc.options.logLevel, warning));
    if (doc.errors.length > 0) {
        if (doc.options.logLevel !== 'silent')
            throw doc.errors[0];
        else
            doc.errors = [];
    }
    return doc.toJS(Object.assign({ reviver: _reviver }, options));
}
function stringify(value, replacer, options) {
    let _replacer = null;
    if (Array.isArray(replacer)) {
        _replacer = replacer;
    }
    if (value === undefined) {
        const { keepUndefined } = {};
        if (!keepUndefined)
            return undefined;
    }
    if (isDocument(value) && !_replacer)
        return value.toString(options);
    return new Document$1(value, _replacer, options).toString(options);
}

const options$1 = (list) => list.map(v => [idOf(v), labelOf(v)]);
const normalize = (key) => key.toLowerCase().replace(/[^a-z0-9]+/g, '_');
function suggestions(node, c, apply, metrics) {
    const registry = c.ha.entities ?? {};
    const device = registry[str(node.tracker)]?.device_id;
    const key = normalize(idOf(node));
    if (!device && key.length < 3)
        return { status: A, metrics: A };
    const existing = new Set(items(node.metrics).map(m => typeof m === 'string' ? m : record(m).entity));
    const rows = Object.entries(c.ha.states).flatMap(([entity, state]) => {
        if (!state || existing.has(entity) || entity === node.tracker)
            return [];
        const [domain, name] = entity.split('.');
        if (!name || !['sensor', 'binary_sensor', 'device_tracker'].includes(domain))
            return [];
        const related = device && registry[entity]?.device_id === device;
        if (!related && (key.length < 3 || !`_${normalize(name)}_`.includes(`_${key}_`)))
            return [];
        const status = domain !== 'sensor' || /(status|state|connection|online|active|running|available)/.test(name);
        if (!status && !metrics)
            return [];
        return [{ entity, state: state.state, status, related }];
    }).sort((a, b) => Number(!!b.related) - Number(!!a.related) || Number(b.status) - Number(a.status));
    function group(entries, kind) {
        return entries.length ? b `<details><summary>${c.t('Entity suggestions')} (${entries.length})</summary>
      ${entries.map(r => b `<button class="suggestion" @click=${() => apply(kind, r.entity)}>
        ${r.entity} · ${r.state}<small>${c.t(kind === 'status' ? 'Use for status' : 'Add metric')}</small></button>`)}</details>` : A;
    }
    return { status: group(rows.filter(r => r.status), 'status'), metrics: metrics ? group(rows, 'metrics') : A };
}
class DeviceTools {
    section = 'devices';
    selected = new Set();
    yaml = '';
    template = '';
    target = '';
    type = '';
    floor = '';
    icon = '';
    error = '';
    render(c, index, refresh, apply) {
        const views = items(c.data.views).map(record), view = views[index], building = view.layout === 'building';
        const section = this.section, list = items(view[section]).map(record), t = c.t;
        const selected = list.filter((_, i) => this.selected.has(i));
        const templates = items(c.data.device_templates).map(record);
        const target = views.find(v => v.id === this.target);
        const destinations = views.filter(v => v !== view);
        const change = (fn) => {
            this.error = '';
            if (apply(fn)) {
                this.selected.clear();
                this.floor = '';
                this.type = '';
                this.icon = '';
            }
        };
        const insert = (dest, key, entries) => {
            const taken = new Set([...buildings(dest), ...items(dest.clients), ...items(dest.mobiles)].map(idOf));
            for (const entry of entries) {
                const id = idOf(entry);
                if (!id || taken.has(id))
                    throw new Error(`${t('Existing ID')}: ${id}`);
                taken.add(id);
            }
            dest[key] = [...items(dest[key]), ...entries];
        };
        const copy = () => change(d => {
            const dest = items(d.views).map(record).find(v => v.id === this.target);
            if (building && dest.layout === 'topology') {
                const key = section === 'clients' ? 'mobiles' : 'devices';
                insert(dest, key, selected.map(n => ({ id: idOf(n), from_view: view.id, from_device: idOf(n),
                    ...(key === 'devices' ? { type: 'server' } : {}) })));
            }
            else if (!building && dest.layout === 'building') {
                const mobile = section === 'mobiles';
                const copies = selected.map(node => {
                    const home = views.find(v => v.id === node.from_view);
                    const origin = home && [...items(home.clients), ...items(home.devices)].find(n => idOf(n) === node.from_device);
                    const copy = { ...record(origin), id: idOf(node), type: record(origin).type ?? (mobile ? 'phone' : 'server') };
                    for (const field of ['name', 'icon', 'tracker', 'status', 'domain', 'ip', 'ip_entity', 'presence']) {
                        if (node[field] !== undefined)
                            copy[field] = node[field];
                    }
                    delete copy.parent;
                    if (!mobile)
                        copy.floor = idOf(items(dest.floors)[0]);
                    return copy;
                });
                insert(dest, mobile ? 'clients' : 'devices', copies);
            }
            else {
                const copies = structuredClone(selected);
                if (building && section === 'devices')
                    for (const n of copies) {
                        if (n.parent && copies.some(parent => idOf(parent) === n.parent)) {
                            delete n.floor;
                            continue;
                        }
                        delete n.parent;
                        if (!items(dest.floors).some(f => idOf(f) === n.floor))
                            n.floor = idOf(items(dest.floors)[0]);
                    }
                insert(dest, section, copies);
            }
        });
        const load = (data) => { this.yaml = stringify(data); this.error = ''; refresh(); };
        const importYaml = () => {
            try {
                const input = parse(this.yaml, { maxAliasCount: 0 });
                const entries = Array.isArray(input) ? input : [input];
                if (!entries.length || entries.some(v => !v || typeof v !== 'object' || Array.isArray(v)))
                    throw new Error(t('Expected device YAML'));
                change(d => insert(record(items(d.views)[index]), section, entries));
            }
            catch (e) {
                this.error = String(e);
                refresh();
            }
        };
        return b `${c.pick('Group', section, [['devices', t('Devices')], building ? ['clients', t('Clients')] : ['mobiles', t('Mobiles')]], v => {
            this.section = v;
            this.selected.clear();
            this.type = '';
            this.floor = '';
            this.yaml = '';
            refresh();
        }, false)}
    <div class="actions"><button @click=${() => { this.selected = new Set(list.keys()); refresh(); }}>${t('Select all')}</button>
      <button @click=${() => { this.selected.clear(); refresh(); }}>${t('Clear selection')}</button></div>
    <div class="scroll batch">${list.map((n, i) => b `<label class="check"><input type="checkbox" .checked=${this.selected.has(i)}
      @change=${() => { if (this.selected.has(i))
            this.selected.delete(i);
        else
            this.selected.add(i); refresh(); }}>${labelOf(n)} · ${idOf(n)}</label>`)}</div>
    <fieldset><legend>${t('Batch edit')} (${selected.length})</legend>
      ${building ? c.pick('Type', this.type, Object.keys(icons).filter(k => section === 'devices' || k !== 'access-point').map(k => [k, t(k)]), v => { this.type = v; refresh(); }) : A}
      ${building && section === 'devices' ? c.pick('Floor', this.floor, options$1(items(view.floors)), v => { this.floor = v; refresh(); }) : A}
      <label>${t('Icon')}<input .value=${this.icon} @input=${(e) => { this.icon = e.target.value.trim(); refresh(); }}></label>
      <button ?disabled=${!selected.length || !(this.floor || this.type || this.icon)} @click=${() => change(d => {
            const dest = record(items(d.views)[index]);
            items(dest[section]).map(record).forEach((n, i) => {
                if (!this.selected.has(i))
                    return;
                if (this.type)
                    n.type = this.type;
                if (this.icon)
                    n.icon = this.icon;
                if (this.floor)
                    place(dest, n, 'floor', this.floor);
            });
        })}>${t('Apply changes')}</button>
    </fieldset>
    ${destinations.length ? b `<fieldset><legend>${t('Copy to view')}</legend>
      ${c.pick('View', this.target, options$1(destinations), v => { this.target = v; refresh(); })}
      <button ?disabled=${!selected.length || !target || (!building && target.layout === 'building' && selected.some(v => v.type === 'building'))}
        @click=${copy}>${t(building && target?.layout === 'topology' ? 'Link selection' : 'Copy selection')}</button>
      ${building && target?.layout === 'topology' ? b `<button @click=${() => change(d => {
            const dest = items(d.views).map(record).find(v => v.id === this.target);
            insert(dest, 'devices', [{ id: view.id, type: 'building', from_view: view.id }]);
        })}>${t('Link building summary')}</button>` : A}</fieldset>` : A}
    <fieldset><legend>YAML</legend>
      <button ?disabled=${!selected.length} @click=${() => load(selected.length === 1 ? selected[0] : selected)}>${t('Export selection')}</button>
      <textarea rows="9" aria-label="YAML" .value=${this.yaml} @input=${(e) => { this.yaml = e.target.value; }}></textarea>
      <button @click=${importYaml}>${t('Import YAML')}</button>
      ${this.error ? b `<p role="alert">${this.error}</p>` : A}
    </fieldset>
    <fieldset><legend>${t('Device templates')}</legend>
      <label>${t('Name')}<input .value=${this.template} @input=${(e) => { this.template = e.target.value; refresh(); }}></label>
      <button ?disabled=${selected.length !== 1 || !this.template.trim()} @click=${() => change(d => {
            d.device_templates = [...templates, { name: this.template.trim(), layout: view.layout, section, device: structuredClone(selected[0]) }];
        })}>${t('Save template')}</button>
      ${templates.map((v, i) => v.layout === view.layout && v.section === section ? b `<p>${v.name}</p>
        <button @click=${() => load(record(v.device))}>${t('Load into YAML')}</button>
        <button @click=${() => change(d => { d.device_templates = templates.filter((_, j) => i !== j); })}>${t('Remove')}</button>` : A)}
    </fieldset>`;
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
    source(path, label, kind = 'source', extras, inline = false) {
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
        const fields = b `
      ${this.entity(id, 'Entity', v => {
            if (!v && kind !== 'metric')
                this.set(path, undefined);
            else if (v && (kind === 'mapping' || kind === 'metric') && Object.keys(obj).every(k => k === 'entity'))
                this.set(path, v);
            else
                update('entity', v);
        })}
      ${id ? this.pick('Attribute', attribute, attrs.map(a => [a, a]), v => update('attribute', v)) : A}
      ${id ? b `<small>${this.t('Current value')}: ${reading ?? '—'}</small>` : A}
      ${kind === 'mapping' && !inline ? b `<p>${this.t('Status preview')}: ${online === undefined ? this.t('No status dot') : online ? '🟢 Online' : '🔴 Offline'}</p>` : A}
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
      ${raw !== undefined ? b `<button @click=${() => this.set(path, undefined)}>${this.t('Remove')}</button>` : A}`;
        if (inline)
            return fields;
        return b `<details><summary>${this.t(label)} <small>${id}</small>
      ${online === undefined ? A : b `<span class=${online ? 'online' : 'offline'}>●</span>`}</summary>${fields}</details>`;
    }
}

const german = {
    'Device tools': 'Gerätewerkzeuge', 'Batch edit': 'Mehrfachbearbeitung', 'Copy to view': 'In Ansicht kopieren',
    'Link selection': 'Auswahl verknüpfen', 'Copy selection': 'Auswahl kopieren', 'Link building summary': 'Gebäudeübersicht verknüpfen',
    'Export selection': 'Auswahl exportieren', 'Import YAML': 'YAML importieren', 'Expected device YAML': 'Gerät oder Geräteliste als YAML erwartet',
    'Device templates': 'Gerätevorlagen', 'Save template': 'Als Vorlage speichern', 'Load into YAML': 'In YAML laden',
    'Undo': 'Rückgängig', 'Redo': 'Wiederholen', 'Source view': 'Quellansicht', 'Source device': 'Quellgerät',
    'Live traffic': 'Live-Datenverkehr', 'Rate unit override': 'Einheit überschreiben (z. B. Mbit/s)',
    'WLAN band': 'WLAN-Frequenzband', 'Roof summary': 'Netzwerkübersicht im Dach',
    'Children': 'Untergeräte', 'Network settings': 'Netzwerk',
    'Active APs': 'Aktive Access Points', 'Use for status': 'Als Status übernehmen', 'Add metric': 'Messwert hinzufügen',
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

function networkPanel(view, states, t, root = { views: [view] }) {
    const rows = [], warnings = [];
    try {
        const card = parseCard(root);
        const parsed = card.views.find(v => v.config.id === idOf(view));
        const seenEntities = new Set();
        for (const { config } of card.views)
            for (const id of config.entities) {
                if (seenEntities.has(id))
                    continue;
                seenEntities.add(id);
                const state = states[id]?.state;
                if (!state || ['unknown', 'unavailable'].includes(state))
                    warnings.push(`${config.name} · ${state || t('Entity missing')}: ${id}`);
            }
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
  .device-heading{display:flex;align-items:center;gap:12px;padding:12px;background:var(--secondary-background-color,#8881);border-radius:12px}
  .device-heading ha-icon{color:var(--primary-color);--mdc-icon-size:26px}
  .device-heading div{flex:1;min-width:0;overflow-wrap:anywhere}
  .device-heading small,.suggestion small{display:block;margin-top:3px}
  .device-heading span{font-size:.85em;white-space:nowrap}
  .suggestion{width:100%;margin-top:6px;overflow-wrap:anywhere;text-align:start}
  details.device-section{padding:0 12px;margin:7px 0}
  details.device-section[open]{padding-bottom:12px}
  .device-section>summary{padding:12px 0}
  .device-section>summary::after{content:'';display:block;clear:both}
  .device-section>summary small{float:right;max-width:56%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .device-section[open]>summary{border-bottom:1px solid var(--edge);margin-bottom:10px}
  .device-section>button{margin:3px;overflow-wrap:anywhere}
  .batch{max-height:240px}textarea{width:100%;margin:8px 0;box-sizing:border-box;color:inherit;background:var(--bg);border:1px solid var(--edge);font:13px monospace}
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
    vpns: ['VPN', 'mdi:vpn'], tools: ['Device tools', 'mdi:tools'],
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
    tools = new DeviceTools();
    registryId = '';
    importEntity = '';
    importData = {};
    lastValid = '';
    undo = [];
    redo = [];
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
        const details = this.renderRoot.querySelector('details.wireless,details.metrics');
        if (metric && details)
            details.open = true;
        const anchor = metric && details ? details.querySelector('summary') : this.renderRoot.querySelector('header');
        anchor?.scrollIntoView({ block: 'nearest' });
    }
    set hass(ha) { this.ha = ha; this.requestUpdate(); }
    setConfig(config) {
        const snapshot = JSON.stringify(config);
        if (snapshot === this.lastValid)
            return;
        this.undo = [];
        this.redo = [];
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
        if (section === 'tools')
            this.tools = new DeviceTools();
        this.section = section;
        this.selected = path;
        this.pendingDelete = false;
        this.importing = false;
        this.addressMode = undefined;
        this.search = '';
        this.requestUpdate();
    }
    restore(back) {
        const dirty = !!this.error || JSON.stringify(this.draft) !== this.lastValid;
        const snapshot = back && dirty ? this.lastValid : (back ? this.undo : this.redo).pop();
        if (!snapshot)
            return;
        if (!dirty)
            (back ? this.redo : this.undo).push(this.lastValid);
        this.lastValid = snapshot;
        this.draft = JSON.parse(snapshot);
        this.error = '';
        this.viewIndex = Math.min(this.viewIndex, items(this.draft.views).length - 1);
        this.nav('home');
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: structuredClone(this.draft) }, bubbles: true, composed: true }));
    }
    edit(fn, atomic = false) {
        const next = structuredClone(this.draft);
        try {
            fn(next);
            if (!atomic)
                this.draft = next;
            parseCard(next);
            for (const v of items(next.views)) {
                const conflict = linkConflict(record(v));
                if (conflict)
                    throw new Error(`${this.t('Port or link conflict')}: ${conflict}`);
            }
            this.error = '';
            this.draft = next;
            if (JSON.stringify(next) === this.lastValid) {
                this.requestUpdate();
                return;
            }
            this.undo.push(this.lastValid);
            if (this.undo.length > 50)
                this.undo.shift();
            this.redo = [];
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
            case 'vpns': return { name: 'VPN', source: '', target: '' };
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
        const keys = this.view.layout === 'topology' ? ['settings', 'devices', 'mobiles', 'vpns'] :
            ['settings', 'floors', 'groups', 'devices', 'connections', 'clients', 'wan'];
        return b `${this.selectView()}<div class="grid">${[...keys, 'tools', 'network', 'appearance', 'views', 'general', 'simplify'].map(key => {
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
      ${c.toggle([...path, 'show_band'], 'WLAN band', false)}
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
      ${view.layout === 'building' ? b `${c.input([...path, 'title'], 'Roof label')}${c.input([...path, 'subnet'], 'Subnet')}
        <fieldset><legend>${this.t('Roof summary')}</legend>${counters.map((key, i) => c.toggle([...path, 'roof', key], ['Online', 'Offline', 'LAN', 'WLAN', 'Active APs'][i], false))}</fieldset>` : A}`;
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
    traffic(path) {
        const c = this.controls;
        return b `<fieldset><legend>${this.t('Live traffic')}</legend>
      ${['download', 'upload'].map((key, i) => c.source([...path, key], i ? 'Upload' : 'Download', 'source', b `${c.input([...path, key, 'unit'], 'Rate unit override')}`))}</fieldset>`;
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
        }), false)}${node.type === 'lan' ? this.traffic(path) : A}`;
    }
    metrics(path, choices) {
        const c = this.controls, list = items(at(this.draft, path));
        const type = str(record(at(this.draft, path.slice(0, -1))).type);
        return b `<details class="device-section metrics"><summary>${this.t('Metrics')}<small>${list.length}</small></summary>${list.map((v, i) => {
            const p = [...path, i];
            const label = typeof v === 'string' ? metricLabel(v) : str(record(v).label);
            return b `<div draggable="true" @dragstart=${(e) => { this.drag = p; e.dataTransfer?.setData('text/plain', String(i)); }}
        @dragover=${(e) => e.preventDefault()} @drop=${(e) => { e.preventDefault(); this.drop(p); }}
        @dragend=${() => { this.drag = undefined; }}>
        ${c.source(p, label || 'Entity', 'metric', b `${c.input([...p, 'label'], 'Label')}${c.input([...p, 'unit'], 'Unit')}
          ${this.button('Move up', () => this.reorder(p, i - 1))}${this.button('Move down', () => this.reorder(p, i + 1))}`)}</div>`;
        })}<div class="actions">${this.button('Add', () => this.set(path, [...list, { entity: '' }]))}
      ${(metricTemplates[type] ?? []).map(m => this.button(m.label, () => this.set(path, [...list, { ...m, label: this.t(m.label), entity: '' }])))}
      </div>${choices}</details>`;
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
        })) : A}`;
    }
    panel(title, hint, content, kind = '') {
        return b `<details class=${`device-section ${kind}`} ?open=${kind === 'general'}>
      <summary>${this.t(title)}<small>${hint}</small></summary>${content}</details>`;
    }
    deviceHeading(n, name, address, online, icon) {
        const tracker = n.tracker ? trackerInfo(str(n.tracker), this.ha.states) : undefined;
        const caption = [str(n.hostname) || tracker?.hostname || idOf(n), address].filter(Boolean).join(' · ');
        return b `<div class="device-heading">
      <ha-icon .icon=${str(n.icon) || icon}></ha-icon>
      <div><strong>${name || this.t('New device')}</strong><small>${caption}</small></div>
      ${online === undefined ? A : b `<span class=${online ? 'online' : 'offline'}>● ${online ? 'Online' : 'Offline'}</span>`}
    </div>`;
    }
    deviceId(path) {
        const id = idOf(at(this.draft, path));
        return b `<label>${this.t('Hostname / ID *')}<input .value=${id} @change=${(e) => {
            const el = e.target;
            this.edit(d => rename(d, path, el.value.trim()));
            el.value = idOf(at(this.draft, path));
        }}></label>`;
    }
    advanced(path, n) {
        if (!idOf(n) && !n.tracker)
            return A;
        return this.panel('Advanced settings', idOf(n), b `
      ${idOf(n) ? this.deviceId(path) : A}
      ${n.tracker ? trackerPreview(str(n.tracker), this.ha.states, this.t) : A}`);
    }
    device(path, client = false) {
        const raw = record(at(this.draft, path)), c = this.controls;
        const n = { ...raw, id: idOf(raw), type: raw.type ?? 'client' };
        const id = idOf(n), states = this.ha.states;
        const types = Object.keys(icons).concat('custom');
        const isCustom = !types.includes(str(n.type)) || n.type === 'custom';
        const links = items(this.view.connections).map(record).filter(link => link.source === n.id || link.target === n.id);
        const wlan = links.find(l => l.type === 'wlan' && l.target === id);
        const wireless = client || !!wlan;
        const children = items(this.view.devices).map(record).filter(d => id && d.parent === id);
        const canHost = children.length > 0 || ['server', 'nas', 'desktop', 'vm', 'service', 'container', 'custom'].includes(str(n.type)) || isCustom;
        const peer = (key) => items(this.view.devices).map(record).find(d => idOf(d) === key);
        const peerName = (link) => {
            const key = link.source === id ? link.target : link.source;
            const device = peer(key);
            return device ? this.deviceLabel(device) : str(key);
        };
        const choices = suggestions(n, c, (key, entity) => this.set([...path, key], key === 'metrics' ? [...items(n.metrics), entity] : entity), !wireless);
        let address = str(n.ip) || (n.tracker ? trackerInfo(str(n.tracker), states).ip : undefined);
        let status = this.status(n), name = this.deviceLabel(n);
        let association = wlan ? peerName(wlan) : '', band = '', floor = '', duplicate = '';
        try {
            const view = parseConfig({ views: [this.view] });
            const roaming = client ? view.clients.find(d => d.id === id) : undefined;
            const device = roaming ?? view.devices.find(d => d.id === id);
            if (device) {
                const info = device.tracker ? trackerInfo(device.tracker, states) : undefined;
                address = value(device.ip_entity, states) ?? device.ip ?? info?.ip;
                name = device.autoName ? info?.name ?? device.name : device.name;
                status = mapped(device.status, states);
                if (wireless)
                    band = wirelessBand(device, states, roaming?.ap)?.text ?? '';
                if (roaming) {
                    const present = mapped(roaming.presence, states);
                    if (roaming.presence && (present !== true || !device.status))
                        status = present;
                    const ap = accessPoints(view, states).match(roaming);
                    association = ap?.name ?? this.t('Not mapped');
                    floor = view.floors.find(f => f.id === ap?.floor)?.label ?? '';
                }
                if (device.type === 'access-point')
                    duplicate = accessPoints(view, states).duplicates
                        .filter(([, ids]) => ids.has(id)).map(([mac]) => mac).join(', ');
            }
        }
        catch { /* The editor already displays validation errors for incomplete drafts. */ }
        const linked = () => {
            this.nav('connections');
            this.add(this.listPath(), this.newItem('connections', id));
        };
        const network = b `${this.address(path)}
      ${!client && n.type === 'access-point' ? b `<section class="panel">
        ${c.input([...path, 'mac'], 'AP MAC address')}
        ${c.source([...path, 'mac_entity'], 'AP MAC from entity')}
        ${c.values([...path, 'macs'], 'Additional MAC addresses / BSSIDs')}
        ${duplicate ? b `<p class="warning">${this.t('Duplicate AP MAC')}: ${duplicate}</p>` : A}
      </section>` : A}
      ${!wireless || n.domain ? c.input([...path, 'domain'], 'Domain') : A}
      ${n.type === 'router' && id && !client ? this.button('Set as Internet gateway', () => this.set([...this.viewPath, 'wan'], { ...record(this.view.wan), type: 'copper', source: id })) : A}`;
        const general = b `${this.trackerField(path)}
      ${!id ? this.deviceId(path) : A}
      ${c.input([...path, 'name'], 'Display name (optional)')}
      ${c.pick('Type', isCustom ? 'custom' : str(n.type), types.filter(v => !client || v !== 'access-point').map(v => [v, this.t(v)]), v => this.set([...path, 'type'], v), false)}
      ${isCustom ? c.input([...path, 'type'], 'Custom type') : A}
      ${!client ? this.placement(path, false) : A}${c.icon([...path, 'icon'])}`;
        return b `${this.deviceHeading(n, name, address, status, icons[str(n.type)] || 'mdi:devices')}
      ${this.panel('General', this.t(str(n.type)), general, 'general')}
      ${this.panel('Network settings', address || str(n.domain) || '—', network)}
      ${wireless ? this.panel('Wireless', [association, band].filter(Boolean).join(' · '), b `
        ${floor ? b `<p>${this.t('Floor')}: ${floor}</p>` : A}
        ${c.source([...path, 'band'], 'WLAN band')}${client ? this.roaming(path) : A}`, 'wireless') : A}
      ${this.panel('Status', status === undefined ? this.t('Unknown') : status ? 'Online' : 'Offline', b `
        ${!n.status && n.tracker ? b `<small>${this.t('Automatic')} · ${n.tracker}</small>` : A}
        ${c.source([...path, 'status'], 'Status', 'mapping', undefined, true)}${choices.status}`)}
      ${!wireless || items(n.metrics).length ? this.metrics([...path, 'metrics'], choices.metrics) : A}
      ${client ? A : this.panel('Connections', links.length === 1 ? peerName(links[0]) : links.length, b `
        ${links.map(l => this.button(peerName(l), () => this.nav('connections', [...this.viewPath, 'connections', items(this.view.connections).indexOf(l)]), 'mdi:lan-connect'))}
        ${n.id ? c.pick('Connected to', '', options(items(this.view.devices).filter(v => idOf(v) !== n.id &&
            !links.some(l => l.source === idOf(v) || l.target === idOf(v)))), v => {
            if (v)
                this.set([...this.viewPath, 'connections'], [...items(this.view.connections), { source: v, target: idOf(n), type: 'lan' }]);
        }) : A}
        <button ?disabled=${!id} @click=${linked}>${this.t('Add connection')}</button>`)}
      ${!client && canHost ? this.panel('Children', children.length, b `
        ${children.map(child => this.button(this.deviceLabel(child), () => this.nav('devices', [...this.viewPath, 'devices', items(this.view.devices).indexOf(child)]), str(child.icon) || icons[str(child.type)] || 'mdi:devices'))}
        <button ?disabled=${!id} @click=${() => this.add(this.listPath(), this.newItem('devices', id))}>${this.t('Add child')}</button>`) : A}
      ${this.advanced(path, n)}`;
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
    roaming(path) {
        const c = this.controls, n = record(at(this.draft, path)), map = record(n.ap_map);
        const aps = options(items(this.view.devices).filter(v => record(v).type === 'access-point'));
        return b `${c.source([...path, 'ap'], 'AP association')}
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
        const homes = items(this.draft.views).filter(v => record(v).layout === 'building');
        const home = record(homes.find(v => idOf(v) === n.from_view));
        const sourceDevices = [...items(home.clients), ...items(home.devices)];
        const linked = record(n.from_device ? sourceDevices.find(v => idOf(v) === n.from_device) : n.type === 'building' ? home : undefined);
        const effective = { ...linked, ...n };
        const mobile = kind === 'mobiles', house = n.type === 'building';
        const icon = house ? 'mdi:home-outline' : mobile ? 'mdi:cellphone' : kind === 'children' ? 'mdi:cube-outline' : 'mdi:server';
        const status = this.status(effective);
        let address = str(effective.ip);
        if (!address && !house && effective.tracker)
            address = trackerInfo(str(effective.tracker), this.ha.states).ip ?? '';
        const source = n.ip_entity ?? (n.ip ? undefined : linked.ip_entity);
        if (source) {
            try {
                address = value(bindings().source(source, 'ip_entity'), this.ha.states) ?? address;
            }
            catch { /* Incomplete mapping; keep the fallback. */ }
        }
        const general = b `${kind === 'devices' ? c.pick('Type', str(n.type), [['building', this.t('Building')], ['server', this.t('server')]], v => this.edit(d => { const node = record(at(d, path)); node.type = v; if (v === 'building')
            delete node.from_device; }), false) : A}
      ${homes.length ? c.pick('Source view', str(n.from_view), options(homes), v => this.edit(d => {
            const item = record(at(d, path));
            delete item.from_device;
            if (v) {
                item.from_view = v;
                if (item.type === 'building' && !item.id)
                    item.id = v;
            }
            else
                delete item.from_view;
        })) : A}
      ${n.from_view && n.type !== 'building' ? c.pick('Source device', str(n.from_device), options(sourceDevices), v => this.edit(d => {
            const item = record(at(d, path));
            if (v) {
                item.from_device = v;
                if (!item.id)
                    item.id = v;
            }
            else
                delete item.from_device;
        })) : A}
      ${this.trackerField(path)}${!idOf(n) ? this.deviceId(path) : A}
      ${c.input([...path, 'name'], 'Display name (optional)')}${c.icon([...path, 'icon'])}`;
        return b `${this.deviceHeading(effective, this.deviceLabel(effective), address, status, icon)}
      ${this.panel('General', str(n.from_view), general, 'general')}
      ${this.panel('Network settings', address || str(effective.domain), b `
        ${c.input([...path, 'hostname'], 'Hostname')}${this.address(path)}${c.input([...path, 'domain'], 'Domain')}
        ${house || n.subnet ? c.input([...path, 'subnet'], 'Subnet') : A}
        ${mobile ? c.source([...path, 'network'], 'Network label') : A}`)}
      ${this.panel('Status', status === undefined ? this.t('Unknown') : status ? 'Online' : 'Offline', b `
        ${c.source([...path, 'status'], 'Status', 'mapping', undefined, true)}
        ${mobile ? c.source([...path, 'presence'], 'Presence', 'mapping') : A}
        ${suggestions(n, c, (key, entity) => this.set([...path, key], entity), false).status}`)}
      ${!mobile || n.summary ? this.panel('Summary', items(n.summary).length, b `${c.values([...path, 'summary'], 'Summary')}`) : A}
      ${!mobile || kids.length || n.containers ? this.panel('Child services', kids.length, b `
        ${c.source([...path, 'containers'], 'Containers', 'containers', b `${c.input([...path, 'containers', 'name_key'], 'Name field')}
          ${c.input([...path, 'containers', 'domain_key'], 'Domain field')}`)}
        ${kids.map((k, i) => this.itemRow([...path, 'children', i], labelOf(k), 'mdi:cube-outline', () => this.nav(this.section, [...path, 'children', i])))}
        ${this.button('Add child', () => this.add([...path, 'children'], { id: '' }))}`) : A}
      ${this.advanced(path, n)}`;
    }
    wan() {
        const p = [...this.viewPath, 'wan'], n = record(this.view.wan), c = this.controls;
        return b `${c.pick('From', str(n.source), options(items(this.view.devices)), v => this.set(p, v ? { ...n, type: 'copper', source: v } : undefined))}
      ${n.source ? b `${c.input([...p, 'label'], 'Label')}
        ${c.toggle([...p, 'inherit_status'], 'Use router status', false)}
        ${n.inherit_status ? A : c.source([...p, 'status'], 'Status', 'mapping')}${this.traffic(p)}` : A}`;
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
                if (kind === 'devices' && view.layout === 'topology' && view.vpns) {
                    view.vpns = items(view.vpns).filter(v => record(v).source !== idOf(node) && record(v).target !== idOf(node));
                }
                if (kind === 'views' && record(d.appearance).default_view === idOf(node))
                    delete record(d.appearance).default_view;
                write(d, path, undefined);
            }
        }, true);
        this.viewIndex = Math.max(0, Math.min(this.viewIndex, items(this.draft.views).length - 1));
    }
    detail(path) {
        const kind = String(path.at(-2)), n = at(this.draft, path), c = this.controls;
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
            case 'vpns': {
                const hosts = (type) => options(items(this.view.devices).filter(v => record(v).type === type));
                fields = b `${c.input([...path, 'name'], 'Label')}
          ${c.pick('Building', str(record(n).source), hosts('building'), v => this.set([...path, 'source'], v))}
          ${c.pick('server', str(record(n).target), hosts('server'), v => this.set([...path, 'target'], v))}
          ${c.source([...path, 'status'], 'Status', 'mapping')}`;
                break;
            }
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
                case 'tools':
                    body = this.tools.render(this.controls, this.viewIndex, () => this.requestUpdate(), change => {
                        this.edit(change, true);
                        return !this.error;
                    });
                    break;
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
                    body = networkPanel(this.view, this.ha.states, this.t, this.draft);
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
      <small>${this.selected ? labelOf(at(this.draft, this.selected)) : labelOf(this.view)}</small>
      <button title=${this.t('Undo')} ?disabled=${!this.undo.length && !this.error} @click=${() => this.restore(true)}><ha-icon .icon=${'mdi:undo'}></ha-icon></button>
      <button title=${this.t('Redo')} ?disabled=${!this.redo.length || !!this.error} @click=${() => this.restore(false)}><ha-icon .icon=${'mdi:redo'}></ha-icon></button></header>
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
