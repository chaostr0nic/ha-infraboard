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
const t$3=globalThis,e$3=t$3.ShadowRoot&&(void 0===t$3.ShadyCSS||t$3.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$3=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$3)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$3&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$2=t=>new n$3("string"==typeof t?t:t+"",void 0,s$3),i$7=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$3)},S$1=(s,o)=>{if(e$3)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$3.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$3=e$3?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$2(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$6,defineProperty:e$2,getOwnPropertyDescriptor:h$2,getOwnPropertyNames:r$1,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$2=a$1.trustedTypes,l$1=c$2?c$2.emptyScript:"",p$2=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$3={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$6(t,s),b$1={attribute:true,type:String,converter:u$3,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$2(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$2(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$1(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$3(s));}else void 0!==s&&i.push(c$3(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$3).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$3;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$2?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,i$5=t=>t,s$2=t$2.trustedTypes,e$1=s$2?s$2.createPolicy("lit-html",{createHTML:t=>t}):void 0,h$1="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r=`<${n$1}>`,l=document,c$1=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u$2=Array.isArray,d=t=>u$2(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v$1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m$1=/>/g,p$1=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),w=x(2),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u$2(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e$1?e$1.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v$1;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v$1?"!--"===u[1]?c=_:void 0!==u[1]?c=m$1:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p$1):void 0!==u[3]&&(c=p$1):c===p$1?">"===u[0]?(c=n??v$1,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p$1:'"'===u[3]?$:g):c===$||c===g?c=p$1:c===_||c===m$1?c=v$1:(c=p$1,n=void 0);const x=c===p$1&&t[i+1].startsWith("/>")?" ":"";l+=c===v$1?s+r:d>=0?(e.push(a),s.slice(0,d)+h$1+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h$1)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$2?s$2.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c$1()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c$1());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M$1(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M$1(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M$1(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u$2(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c$1()),this.O(c$1()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$5(t).nextSibling;i$5(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M$1(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M$1(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M$1(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M$1(this,t);}}const j={I:k},B=t$2.litHtmlPolyfillSupport;B?.(S,k),(t$2.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c$1(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s$1=globalThis;let i$4 = class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}};i$4._$litElement$=true,i$4["finalized"]=true,s$1.litElementHydrateSupport?.({LitElement:i$4});const o$1=s$1.litElementPolyfillSupport;o$1?.({LitElement:i$4});(s$1.litElementVersions??=[]).push("4.2.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1={ATTRIBUTE:1,CHILD:2},e=t=>(...e)=>({_$litDirective$:t,values:e});let i$3 = class i{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i;}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};

/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const n="important",i$2=" !"+n,o=e(class extends i$3{constructor(t){if(super(t),t.type!==t$1.ATTRIBUTE||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,r)=>{const s=t[r];return null==s?e:e+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(e,[r]){const{style:s}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(r)),this.render(r);for(const t of this.ft)null==r[t]&&(this.ft.delete(t),t.includes("-")?s.removeProperty(t):s[t]=null);for(const t in r){const e=r[t];if(null!=e){this.ft.add(t);const r="string"==typeof e&&e.endsWith(i$2);t.includes("-")||r?s.setProperty(t,r?e.slice(0,-11):e,r?n:""):s[t]=e;}}return E}});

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
        return { entity, attribute: optional(obj.attribute, `${path}.attribute`), registry_id: optional(obj.registry_id, `${path}.registry_id`) };
    }
    function mapping(value, path) {
        if (value === undefined)
            return;
        const m = typeof value === 'string' ? { entity: value } : object(value, path);
        const states = (key) => m[key] === undefined ? [] : list(m[key], `${path}.${key}`).map(s => text(s, `${path}.${key}`));
        const online = states('online'), offline = states('offline'), warning = states('warning');
        if (warning.some(s => online.includes(s) || offline.includes(s)))
            fail(path, 'warning values overlap online or offline values');
        if (online.some(s => offline.includes(s)))
            fail(path, 'online and offline values overlap');
        return { ...source(m, path), online, offline, warning, automatic: m.online === undefined && m.offline === undefined,
            invert: flag(m.invert, `${path}.invert`) };
    }
    return { entities, source, mapping };
}

const deviceWidths = { lan_width: { min: 180, max: 500, initial: 300 }, wlan_width: { min: 140, max: 400, initial: 200 } };
const columnLimits = { min: 1, max: 4, initial: 3 };
const counters = ['online', 'offline', 'lan', 'wlan', 'aps'];
function normalizeMac(input) {
    if (typeof input !== 'string')
        return;
    const mac = input.toLowerCase().trim();
    if (/^(?:[0-9a-f]{12}|(?:[0-9a-f]{2}:){5}[0-9a-f]{2}|(?:[0-9a-f]{2}-){5}[0-9a-f]{2})$/.test(mac))
        return mac.match(/[0-9a-f]{2}/g)?.join(':');
}

const integrations = {
    fritz: 'FRITZ!Box Tools', nut: 'Network UPS Tools', proxmoxve: 'Proxmox VE', unifi: 'UniFi Network',
    reolink: 'Reolink', asustor: 'ASUSTOR', alexa_devices: 'Alexa Devices', technitiumdns: 'Technitium DNS',
    hassio: 'Home Assistant Core', omv: 'OpenMediaVault', mobile_app: 'Mobile App', portainer: 'Portainer',
    overkiz: 'Overkiz'
};
const defaultColors = { lan: '#3788d8', poe: '#facc15', wlan: '#8995a5', wan: '#d97706', online: '#42e58b', offline: '#ff6363', unknown: '#8995a5' };
const fontScaleRange = { min: 80, max: 150, step: 5, initial: 100 };
const fritzTimeoutRange = { min: 30, max: 300, initial: 60 };
function fields(input, path, keys) {
    const obj = object(input, path);
    for (const key of Object.keys(obj))
        if (!keys.split(' ').includes(key))
            fail(`${path}.${key}`, 'unsupported property');
    return obj;
}
function choice(input, path, values) {
    const v = text(input, path);
    return values.find(x => x === v) ?? fail(path, `expected ${values.join(', ')}`);
}
function strings(v, path) { return list(v ?? [], path).map(x => text(x, path)); }
function mac(v, path) { return normalizeMac(v) ?? fail(path, 'invalid MAC address'); }
const sourceKeys = 'entity attribute registry_id';
function ref(v, path) {
    if (typeof v !== 'string')
        fields(v, path, sourceKeys);
    return bindings().source(v, path);
}
function status(v, path) {
    if (v !== undefined && typeof v !== 'string')
        fields(v, path, sourceKeys + ' online offline invert' + (path.endsWith('.overrides.status') ? ' warning' : ''));
    return bindings().mapping(v, path);
}
function rate$1(v, path) {
    if (v === undefined)
        return;
    if (typeof v === 'string')
        return ref(v, path);
    const obj = fields(v, path, sourceKeys + ' unit');
    return { ...bindings().source(obj, path), unit: optional(obj.unit, path + '.unit') };
}
function metrics(input, path) {
    const m = fields(input ?? {}, path, 'automatic exclude overrides custom');
    const parse = (v, p, partial = false) => {
        const obj = typeof v === 'string' ? { entity: v } : fields(v, p, sourceKeys + ' label unit');
        const binding = partial && !obj.entity ? { attribute: optional(obj.attribute, p + '.attribute') } : bindings().source(obj, p);
        if (obj.registry_id && !obj.entity)
            fail(p, 'registry_id requires entity');
        return Object.fromEntries(Object.entries({ ...binding, label: optional(obj.label, p + '.label'), unit: optional(obj.unit, p + '.unit') }).filter(([, x]) => x !== undefined));
    };
    return { automatic: flag(m.automatic, path + '.automatic', true), exclude: strings(m.exclude, path + '.exclude'),
        overrides: Object.fromEntries(Object.entries(object(m.overrides ?? {}, path + '.overrides')).map(([k, v]) => [k, parse(v, path + '.' + k, true)])),
        custom: list(m.custom ?? [], path + '.custom').map((v, i) => parse(v, `${path}.custom[${i}]`)) };
}
function device(raw, i) {
    const p = `devices[${i}]`, d = fields(raw, p, 'id id_mode name manual_name type icon parent sources media_player auto_links auto_place overrides metrics local global scope');
    const scope = choice(d.scope ?? (d.global ? d.local ? 'both' : 'global' : 'local'), p + '.scope', ['local', 'global', 'both']);
    if (scope === 'local' && d.global !== undefined || scope === 'global' && d.local !== undefined)
        fail(p + '.scope', 'placement outside device scope');
    const o = fields(d.overrides ?? {}, p + '.overrides', 'ip mac macs hostname domain status internet presence network_status ip_entity hostname_entity mac_entity ap_entity external_ip external_ip_entity network download upload');
    const opt = (key) => optional(o[key], `${p}.overrides.${key}`);
    const source = (key) => o[key] === undefined ? undefined : ref(o[key], `${p}.overrides.${key}`);
    const m = (key) => status(o[key], `${p}.overrides.${key}`);
    const sources = list(d.sources ?? [], p + '.sources').map((raw, j) => {
        const path = `${p}.sources[${j}]`, s = fields(raw, path, 'integration device_id drive_id role entity');
        const integration = choice(s.integration, path + '.integration', Object.keys(integrations));
        if (s.drive_id && integration !== 'omv')
            fail(path, 'drive_id requires omv');
        if (s.role && integration !== 'unifi')
            fail(path, 'role requires unifi');
        if (s.entity !== undefined && (!['unifi', 'mobile_app', 'alexa_devices', 'hassio', 'fritz'].includes(integration) || s.role === 'wlan'))
            fail(path, 'entity only selects a tracker, media player or Core update');
        if (s.entity && typeof s.entity === 'object')
            fields(s.entity, path + '.entity', 'entity registry_id');
        return { integration, device_id: text(s.device_id, path + '.device_id'), drive_id: optional(s.drive_id, path + '.drive_id'),
            entity: s.entity === undefined ? undefined : ref(s.entity, path + '.entity'),
            role: s.role === undefined ? undefined : choice(s.role, path + '.role', ['wlan', 'tracker']) };
    });
    unique(sources.map(s => `${s.integration}:${s.role ?? 'primary'}`), p + '.sources');
    const result = { scope, id: text(d.id, p + '.id'), auto_place: flag(d.auto_place, p + '.auto_place', true), auto_links: flag(d.auto_links, p + '.auto_links', true), name: optional(d.name, p + '.name'), icon: optional(d.icon, p + '.icon'),
        id_mode: d.id_mode === undefined ? undefined : choice(d.id_mode, p + '.id_mode', ['manual', 'generated']),
        manual_name: flag(d.manual_name, p + '.manual_name', false),
        type: text(d.type, p + '.type'), parent: optional(d.parent, p + '.parent'), sources, metrics: metrics(d.metrics, p + '.metrics'),
        overrides: { ip: opt('ip'), mac: o.mac === undefined ? undefined : mac(o.mac, p + '.mac'), macs: strings(o.macs, p + '.macs').map(v => mac(v, p + '.macs')),
            hostname: opt('hostname'), domain: opt('domain'), status: m('status'), internet: m('internet'), presence: m('presence'), network_status: m('network_status'),
            ip_entity: source('ip_entity'), hostname_entity: source('hostname_entity'), mac_entity: source('mac_entity'), ap_entity: source('ap_entity'), external_ip: opt('external_ip'),
            external_ip_entity: source('external_ip_entity'), network: source('network'), download: rate$1(o.download, p + '.download'), upload: rate$1(o.upload, p + '.upload') } };
    if (d.media_player !== undefined) {
        const path = p + '.media_player';
        const player = typeof d.media_player === 'string' ? { entity: d.media_player } : fields(d.media_player, path, 'entity registry_id volume title');
        const ref = bindings().source(player, path);
        if (!/^media_player\.[a-z0-9_]+$/.test(ref.entity))
            fail(path, 'expected media_player entity');
        result.media_player = { ...ref, volume: flag(player.volume, path + '.volume'), title: flag(player.title, path + '.title') };
    }
    if (d.local !== undefined) {
        const l = fields(d.local, p + '.local', 'floor group placement connection ap ap_map');
        const ap_map = Object.fromEntries(Object.entries(object(l.ap_map ?? {}, p + '.ap_map')).map(([k, v]) => [normalizeMac(k) ?? k, text(v, p + '.ap_map')]));
        result.local = { floor: optional(l.floor, p + '.floor'), group: optional(l.group, p + '.group'), ap: optional(l.ap, p + '.ap'), ap_map,
            placement: choice(l.placement ?? (d.parent ? 'parent' : 'fixed'), p + '.placement', ['fixed', 'automatic', 'parent']),
            connection: l.connection === undefined ? undefined : choice(l.connection, p + '.connection', ['lan', 'wlan']) };
    }
    if (d.global !== undefined) {
        const g = fields(d.global, p + '.global', 'placement parent subnet summary containers');
        const c = g.containers === undefined ? undefined : fields(g.containers, p + '.containers', sourceKeys + ' name_key domain_key');
        result.global = { placement: choice(g.placement ?? 'home', p + '.global.placement', ['home', 'mobile', 'server', 'location', 'parent']),
            parent: optional(g.parent, p + '.global.parent'), subnet: optional(g.subnet, p + '.subnet'), summary: strings(g.summary, p + '.summary'),
            containers: c ? { ...bindings().source(c, p + '.containers'), name_key: optional(c.name_key, p + '.name_key') ?? 'name', domain_key: optional(c.domain_key, p + '.domain_key') } : undefined };
        if (c && !result.global.containers?.attribute)
            fail(p + '.containers', 'expected a list attribute');
    }
    return result;
}
function parseCard(input) {
    const raw = object(input, 'config');
    if (raw.views !== undefined || raw.schema !== 2)
        fail('schema', 'InfraBoard 0.9 requires schema: 2 and a central devices list. Convert 0.8 views manually; see README.');
    const c = fields(raw, 'config', 'type schema devices general appearance local global grid_options layout_options visibility card_mod view_layout');
    const general = fields(c.general ?? {}, 'general', 'default_view language animations fritz_timeout');
    const fritzTimeout = general.fritz_timeout ?? fritzTimeoutRange.initial;
    if (typeof fritzTimeout !== 'number' || !Number.isInteger(fritzTimeout) || fritzTimeout < fritzTimeoutRange.min || fritzTimeout > fritzTimeoutRange.max)
        fail('general.fritz_timeout', 'expected 30–300 seconds');
    const a = fields(c.appearance ?? {}, 'appearance', 'colors font_scale show_address show_connections show_offline_wlan');
    const { min, max, step, initial } = fontScaleRange;
    const percent = a.font_scale ?? initial;
    if (typeof percent !== 'number' || percent < min || percent > max || percent % step !== 0)
        fail('appearance.font_scale', `expected ${min}-${max} in steps of ${step}`);
    const colors = fields(a.colors ?? {}, 'colors', Object.keys(defaultColors).join(' '));
    for (const [key, v] of Object.entries(colors))
        if (!/^#[a-f0-9]{6}$/i.test(text(v, key)))
            fail(key, 'expected #RRGGBB');
    const l = fields(c.local ?? {}, 'local', 'name subnet floors groups layout roof connections wan');
    const layout = fields(l.layout ?? {}, 'layout', 'lan_width wlan_width wlan_columns max_wlan_columns show_subnet');
    function columns(key, n) {
        return typeof n === 'number' && Number.isInteger(n) && n >= columnLimits.min && n <= columnLimits.max ?
            n : fail('local.layout.' + key, `expected ${columnLimits.min}-${columnLimits.max}`);
    }
    const mode = layout.wlan_columns ?? 'auto';
    function width(k) {
        const { initial, min, max } = deviceWidths[k], v = layout[k] ?? initial;
        return typeof v === 'number' && v >= min && v <= max && v % 10 === 0 ? v : fail(k, `expected ${min}-${max} in steps of 10`);
    }
    const roof = fields(l.roof ?? {}, 'roof', counters.join(' '));
    const floors = list(l.floors ?? [], 'floors').map((x, i) => {
        const p = `floors[${i}]`, f = typeof x === 'string' ? { id: x } : fields(x, p, 'id name min_height lan_gap wlan_gap');
        function size(k) { const n = f[k]; return n === undefined || typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : fail(p + '.' + k, 'expected nonnegative size'); }
        const id = text(f.id, p + '.id');
        return { id, label: optional(f.name, p + '.name') ?? id, min_height: size('min_height'), lan_gap: size('lan_gap'), wlan_gap: size('wlan_gap') };
    });
    const floorIds = unique(floors.map(f => f.id), 'floors');
    const groups = list(l.groups ?? [], 'groups').map((x, i) => {
        const p = `groups[${i}]`, g = fields(x, p, 'id name floor parent'), id = text(g.id, p + '.id');
        return { id, name: optional(g.name, p + '.name') ?? id, parent: optional(g.parent, p + '.parent'), floor: optional(g.floor, p + '.floor') ?? '' };
    });
    const devices = list(c.devices, 'devices').map(device);
    unique([...groups, ...devices].map(d => d.id), 'devices/groups');
    const index = new Map(devices.map(d => [d.id, d]));
    const groupMap = new Map(groups.map(g => [g.id, g]));
    for (const group of groups) {
        let node = group;
        const seen = new Set([node.id]);
        while (node.parent) {
            node = groupMap.get(node.parent) ?? fail(group.id, 'unknown group parent');
            if (seen.has(node.id))
                fail(group.id, 'group cycle');
            seen.add(node.id);
        }
        if (!floorIds.has(node.floor) || group.floor && node.floor !== group.floor)
            fail(group.id, 'invalid group floor');
        group.floor = node.floor;
    }
    const global = fields(c.global ?? {}, 'global', 'home connections name');
    const home = fields(global.home ?? {}, 'global.home', 'enabled name');
    const enabled = flag(home.enabled, 'home.enabled', true);
    for (const d of devices) {
        for (const mode of ['local', 'global']) {
            let n = d;
            const seen = new Set([d.id]);
            while (true) {
                const parent = mode === 'local' ? n.parent : n.global?.placement === 'parent' ? n.global.parent ?? n.parent : undefined;
                if (!parent)
                    break;
                n = index.get(parent) ?? fail(d.id, 'unknown parent ' + parent);
                if (seen.has(n.id))
                    fail(d.id, 'parent cycle');
                if (d[mode] && !n[mode])
                    fail(d.id, `parent not in ${mode}`);
                seen.add(n.id);
            }
        }
        const p = d.local, g = d.global;
        if (g?.placement === 'parent' && !g.parent && !d.parent)
            fail(d.id, 'missing global parent');
        if (g?.parent && g.placement !== 'parent')
            fail(d.id, 'global.parent requires parent placement');
        if (!enabled && ['home', 'mobile'].includes(g?.placement ?? ''))
            fail(d.id, 'global Home must be enabled');
        if (!p)
            continue;
        if (p.floor && !floorIds.has(p.floor))
            fail(d.id, 'unknown floor');
        if (p.group && (!groupMap.has(p.group) || p.floor))
            fail(d.id, 'select an existing group or floor');
        if (p.placement === 'parent' && (!d.parent || p.group || p.floor))
            fail(d.id, 'parent placement requires a parent and inherits its floor');
        if (p.placement === 'fixed' && !p.floor && !p.group)
            fail(d.id, 'select a floor or group');
        if (p.placement === 'automatic' && (d.type === 'access-point' || p.connection === 'lan' || p.group))
            fail(d.id, 'automatic placement requires WLAN');
        if (p.connection === 'lan' && (p.ap || Object.keys(p.ap_map).length))
            fail(d.id, 'AP bindings require WLAN');
        if (d.parent && p.placement !== 'parent')
            fail(d.id, 'use parent placement for nested devices');
        for (const ap of [p.ap, ...Object.values(p.ap_map)])
            if (ap && (index.get(ap)?.type !== 'access-point' || !index.get(ap)?.local || ap === d.id))
                fail(d.id, 'invalid access point');
    }
    const ports = new Set(), links = new Set();
    const connections = list(l.connections ?? [], 'connections').map((v, i) => {
        const p = `local.connections[${i}]`, link = fields(v, p, 'from to type poe source_port target_port download upload');
        const source = text(link.from, p + '.from'), target = text(link.to, p + '.to');
        const type = choice(link.type ?? 'lan', p, ['lan', 'wlan']);
        if (source === target || !index.get(source)?.local || !index.get(target)?.local)
            fail(p, 'invalid local endpoints');
        const key = JSON.stringify([source, target].sort());
        if (links.has(key))
            fail(p, 'duplicate connection');
        links.add(key);
        const dest = index.get(target).local;
        if (type === 'wlan' && (index.get(source)?.type !== 'access-point' || index.get(target)?.type === 'access-point' || dest.connection === 'lan' || dest.ap && dest.ap !== source))
            fail(p, 'incompatible WLAN endpoints');
        const poe = flag(link.poe, p + '.poe');
        if (poe && type !== 'lan')
            fail(p, 'PoE requires a LAN connection');
        function port(id, v) {
            if (v === undefined)
                return;
            const label = typeof v === 'number' ? String(v) : text(v, p + '.port'), key = JSON.stringify([id, label]);
            if (ports.has(key))
                fail(p, 'port conflict: ' + id + ' ' + label);
            ports.add(key);
            return label;
        }
        return { source, target, type, poe, source_port: port(source, link.source_port), target_port: port(target, link.target_port),
            download: rate$1(link.download, p + '.download'), upload: rate$1(link.upload, p + '.upload') };
    });
    unique(connections.filter(x => x.type === 'wlan').map(x => x.target), 'WLAN targets');
    let wan;
    if (l.wan !== undefined) {
        const w = fields(l.wan, 'local.wan', 'router type label'), source = text(w.router, 'wan.router');
        if (index.get(source)?.type !== 'router' || !index.get(source)?.local)
            fail('wan.router', 'select a local router');
        choice(w.type ?? 'copper', 'wan.type', ['copper']);
        wan = { source, label: optional(w.label, 'wan.label') ?? 'Copper / DSL' };
    }
    const vpn = list(global.connections ?? [], 'global.connections').map((x, i) => {
        const p = `global.connections[${i}]`, v = fields(x, p, 'from to type name status');
        choice(v.type ?? 'vpn', p, ['vpn']);
        const source = text(v.from, p + '.from'), target = text(v.to, p + '.to');
        if ((source === 'home' ? !enabled : index.get(source)?.global?.placement !== 'location') || index.get(target)?.global?.placement !== 'server')
            fail(p, 'expected home or location → global server');
        return { source, target, name: optional(v.name, p + '.name') ?? 'VPN', status: status(v.status, p + '.status') };
    });
    return { devices, colors, defaultView: choice(general.default_view ?? 'local', 'default_view', ['local', 'table', 'global']),
        animations: flag(general.animations, 'animations', true), fontScale: percent / 100, fritzTimeout,
        offline: flag(a.show_offline_wlan, 'show_offline_wlan'), global: { name: optional(global.name, 'global.name') ?? 'Global', home: { enabled, name: optional(home.name, 'home.name') ?? 'Home' }, connections: vpn },
        local: { title: optional(l.name, 'local.name') ?? 'HOME NETWORK', subnet: optional(l.subnet, 'subnet'), floors, groups, connections, wan,
            roof: counters.filter(key => flag(roof[key], 'roof.' + key)), lan_width: width('lan_width'), wlan_width: width('wlan_width'),
            wlan_columns: mode === 'auto' ? 'auto' : columns('wlan_columns', mode),
            max_wlan_columns: columns('max_wlan_columns', layout.max_wlan_columns ?? columnLimits.initial),
            show_subnet: flag(layout.show_subnet, 'show_subnet', true), show_address: flag(a.show_address, 'show_address', true),
            show_connections: flag(a.show_connections, 'show_connections', true) } };
}

const hubs = new WeakMap();
// One cache per authenticated frontend connection, shared by editor and previews.
class Hub {
    connection;
    subscribers = new Map();
    data = {};
    stops = [];
    generation = 0;
    requested = new Set();
    constructor(connection) {
        this.connection = connection;
    }
    start() {
        for (const event of ['device_registry_updated', 'entity_registry_updated']) {
            this.connection.subscribeEvents?.(() => this.reload(), event).then(stop => {
                if (this.subscribers.size)
                    this.stops.push(stop);
                else
                    stop();
            }).catch(() => { });
        }
        this.reload();
    }
    notify() { for (const cb of this.subscribers.keys())
        cb(); }
    async reload() {
        const generation = ++this.generation;
        const read = (type) => this.connection.sendMessagePromise({ type });
        const [devices, entities] = await Promise.allSettled([read('config/device_registry/list'), read('config/entity_registry/list')]);
        if (generation !== this.generation)
            return;
        this.data = { devices: devices.status === 'fulfilled' ? devices.value : undefined, entities: entities.status === 'fulfilled' ? entities.value : undefined,
            links: new Map(), warnings: devices.status === 'rejected' || entities.status === 'rejected' ? ['Registry access limited; using frontend metadata.'] : [] };
        this.requested.clear();
        this.links();
        this.notify();
    }
    links() {
        const data = this.data;
        if (!data.links)
            return;
        for (const id of new Set([...this.subscribers.values()].flat())) {
            if (this.requested.has(id))
                continue;
            this.requested.add(id);
            this.connection.sendMessagePromise({ type: 'config/device_registry/list_linked_devices', device_id: id })
                .then(result => {
                if (data !== this.data)
                    return;
                data.links.set(id, result.linked_devices);
                this.notify();
            }).catch(() => { });
        }
    }
    remove(cb) {
        this.subscribers.delete(cb);
        if (!this.subscribers.size) {
            this.generation++;
            for (const stop of this.stops)
                stop();
            hubs.delete(this.connection);
        }
    }
}
class RegistryAccess {
    changed;
    hub;
    connection;
    constructor(changed) {
        this.changed = changed;
    }
    update(ha, ids) {
        if (ha.connection !== this.connection) {
            this.disconnect();
            const conn = this.connection = ha.connection;
            if (conn?.sendMessagePromise) {
                this.hub = hubs.get(conn);
                if (!this.hub) {
                    this.hub = new Hub(conn);
                    hubs.set(conn, this.hub);
                    this.hub.subscribers.set(this.changed, ids);
                    this.hub.start();
                }
            }
        }
        this.hub?.subscribers.set(this.changed, ids);
        this.hub?.links();
    }
    snapshot() { return this.hub?.data; }
    disconnect() { this.hub?.remove(this.changed); this.hub = undefined; this.connection = undefined; }
}
const deviceName = (d) => d.name_by_user || d.name || d.model || d.id;
class Registry {
    ha;
    data;
    devices = new Map();
    entities = new Map();
    stable = new Map();
    byDevice = new Map();
    hardware = new Map();
    keys = new Map();
    constructor(ha, data = {}) {
        this.ha = ha;
        this.data = data;
        for (const d of data.devices ?? Object.values(ha.devices ?? {}))
            this.devices.set(d.id, d);
        const entries = data.entities ?? Object.entries(ha.entities ?? {}).map(([entity_id, e]) => ({ ...e, entity_id }));
        for (const e of entries) {
            this.entities.set(e.entity_id, e);
            if (e.id)
                this.stable.set(e.id, e);
            if (!e.device_id)
                continue;
            const list = this.byDevice.get(e.device_id) ?? [];
            list.push(e);
            this.byDevice.set(e.device_id, list);
        }
        for (const d of this.devices.values()) {
            if (d.parent_device_id || d.disabled_by)
                continue;
            const keys = (d.identifiers ?? []).map(pair => 'id:' + JSON.stringify(pair));
            for (const [type, val] of d.connections ?? []) {
                if (type !== 'mac')
                    keys.push('connection:' + JSON.stringify([type, val]));
                else if (normalizeMac(val))
                    keys.push('mac:' + normalizeMac(val));
            }
            for (const tracker of this.entries(d.id)) {
                if (!tracker.entity_id.startsWith('device_tracker.') || tracker.disabled_by)
                    continue;
                const state = ha.states[tracker.entity_id];
                const mac = normalizeMac(state?.attributes.mac);
                if (mac && state && !['unknown', 'unavailable'].includes(state.state))
                    keys.push('mac:' + mac);
            }
            for (const key of keys) {
                const ids = this.hardware.get(key) ?? new Set();
                ids.add(d.id);
                this.hardware.set(key, ids);
            }
            this.keys.set(d.id, keys);
        }
    }
    has(d, domain) {
        return !!d.identifiers?.some(([key]) => key === domain) || this.entries(d.id).some(e => e.platform === domain);
    }
    entries(device, domain) {
        const entries = this.byDevice.get(device) ?? [];
        return domain ? entries.filter(e => e.platform === domain || (!e.platform && this.devices.get(device)?.identifiers?.some(([p]) => p === domain))) : entries;
    }
    children(parent, domain) {
        return [...this.devices.values()].filter(d => !d.disabled_by && (d.via_device_id === parent || d.parent_device_id === parent) && this.has(d, domain));
    }
    linked(id) {
        if (!this.keys.has(id))
            return [];
        const ids = new Set(this.data.links?.get(id) ?? []);
        for (const key of this.keys.get(id) ?? [])
            for (const match of this.hardware.get(key) ?? [])
                ids.add(match);
        ids.delete(id);
        return [...ids].map(key => this.devices.get(key)).filter((d) => !!d && !d.disabled_by);
    }
    bind(ref) {
        const entry = ref.registry_id ? this.stable.get(ref.registry_id) : this.entities.get(ref.entity);
        if (!entry && ref.registry_id && this.data.entities)
            return { ...ref, entity: '' };
        if (entry?.disabled_by)
            return { ...ref, entity: '' };
        return entry ? { ...ref, entity: entry.entity_id } : ref;
    }
}

function upsStatus(state) {
    const text = state?.toUpperCase().replace(/[_-]/g, ' ') ?? '';
    if (/\b(OFF|OFFLINE)\b/.test(text))
        return 'offline';
    if (/\b(OB|DISCHRG|LB|RB|ON BATTERY|DISCHARGING|LOW BATTERY|REPLACE BATTERY)\b/.test(text))
        return 'warning';
    if (/\b(OL|ONLINE|CHRG|CHARGING)\b/.test(text))
        return 'online';
    return statusOf(automatic(state));
}
function statusOf(online) { return online === undefined ? 'unknown' : online ? 'online' : 'offline'; }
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
    if (result && !['unavailable', 'unknown'].includes(result.toLowerCase()))
        return result;
}
const positive = new Set(['on', 'online', 'running', 'connected', 'home', 'active', 'up', 'true']);
const negative = new Set(['off', 'offline', 'stopped', 'disconnected', 'not_home', 'inactive', 'down', 'false', 'suspended']);
function automatic(state) {
    if (!state)
        return;
    if (positive.has(state.toLowerCase()))
        return true;
    if (negative.has(state.toLowerCase()))
        return false;
}
function mapped(mapping, states) {
    if (!mapping)
        return;
    const state = value(mapping, states) ?? (!mapping.attribute ? states[mapping.entity]?.state : undefined);
    if (state === undefined)
        return;
    const result = mapping.automatic ? automatic(state) : mapping.online.includes(state) ? true : mapping.offline.includes(state) ? false : undefined;
    return result === undefined ? undefined : mapping.invert ? !result : result;
}
function metricValue(source, states) {
    const text = value(source, states);
    if (!text || !/^[+-]?(?:\d+[.,]\d+|[.,]\d+|\d+)(?:e[+-]?\d+)?$/i.test(text))
        return text;
    const number = Number(text.replace(',', '.'));
    if (!Number.isFinite(number))
        return text;
    const rounded = String(Number(number.toFixed(2)));
    return text.includes(',') ? rounded.replace('.', ',') : rounded;
}

const domainOf = (e) => e.entity_id.split('.')[0];
const keyOf = (e) => e.translation_key ?? '';
const stable = (e) => e.id ?? e.unique_id ?? e.entity_id;
function hasWifi(entries) {
    return entries.some(e => ['wifi_signal', 'wifi_signal_strength'].includes(keyOf(e)));
}
function childType(d) {
    if (d.model === 'VM' || d.identifiers?.some(([p, v]) => p === 'proxmoxve' && v.includes('_vm_')))
        return 'vm';
    if (d.model === 'Container' || d.identifiers?.some(([p, v]) => p === 'proxmoxve' && v.includes('_container_')))
        return 'container';
}
function dockerType(reg, d) {
    if (!reg.has(d, 'portainer'))
        return;
    const keys = new Set(reg.entries(d.id, 'portainer').map(keyOf));
    if (d.model === 'Stack' || keys.has('stack_type'))
        return 'docker-stack';
    if (d.model === 'Container' || keys.has('container_state'))
        return 'docker-container';
    if (d.model === 'Endpoint' || keys.has('docker_version') || keys.has('containers_running'))
        return 'docker';
}
function drives(reg, parent) {
    return reg.children(parent, 'omv').filter(d => reg.entries(d.id, 'omv').some(e => ['disk_free_percent', 'filesystem_free_percent'].includes(keyOf(e))));
}
function compatible(reg, d, domain) {
    if (!reg.has(d, domain))
        return false;
    return domain !== 'hassio' || !!d.identifiers?.some(([k, v]) => k === 'hassio' && v === 'core') ||
        reg.entries(d.id, 'hassio').some(e => e.unique_id?.startsWith('home_assistant_core_'));
}
function linkedTrackers(reg, sources, domain) {
    const found = new Map();
    for (const [sourceIndex, s] of sources.entries()) {
        if (s.role === 'wlan')
            continue;
        const root = reg.devices.get(s.device_id);
        for (const d of [...(root ? [root] : []), ...reg.linked(s.device_id)]) {
            if (!found.has(d.id) && !d.disabled_by && reg.entries(d.id, domain).some(e => domainOf(e) === 'device_tracker')) {
                found.set(d.id, { device: d, sourceIndex });
            }
        }
    }
    return [...found.values()];
}
class AdapterContext {
    reg;
    device;
    source;
    config;
    out;
    entries;
    constructor(reg, device, source, config, out) {
        this.reg = reg;
        this.device = device;
        this.source = source;
        this.config = config;
        this.out = out;
        this.entries = reg.entries(device.id, source.integration);
    }
    warn(message) { this.out.warnings.push(`${this.source.integration}: ${message}`); }
    one(label, matches, optional = false) {
        const active = matches.filter(e => !e.disabled_by);
        if (active.length === 1)
            return active[0];
        if (active.length > 1)
            this.warn(`${label}: ambiguous (${active.map(e => e.entity_id).join(', ')})`);
        else if (matches.length)
            this.warn(`${label}: disabled`);
        else if (!optional)
            this.warn(`${label}: missing`);
    }
    key(key, domain = 'sensor', optional = false) {
        return this.one(key, this.entries.filter(e => domainOf(e) === domain && keyOf(e) === key), optional);
    }
    pick(domain, optional = false) {
        const id = this.source.entity && this.reg.bind(this.source.entity).entity;
        return this.one(domain, this.entries.filter(e => domainOf(e) === domain && (id === undefined || e.entity_id === id)), optional);
    }
    read(e, attribute) {
        if (!e)
            return;
        return value({ entity: e.entity_id, attribute }, this.reg.ha.states);
    }
    metric(key, label, e, format, attribute) {
        if (e)
            this.out.metrics.push({ key, label, entity: e.entity_id, format, attribute });
    }
}
const adapters = {
    overkiz(c) {
        const children = c.reg.children(c.device.id, 'overkiz');
        const shutters = children.filter(child => {
            const covers = c.reg.entries(child.id, 'overkiz').filter(e => domainOf(e) === 'cover');
            for (const cover of covers)
                c.out.dependencies.add(cover.entity_id);
            return /roller[ _-]?shutter/i.test(child.model ?? '') || covers.some(e => (c.reg.ha.states[e.entity_id]?.attributes.device_class ?? e.device_class ?? e.original_device_class) === 'shutter');
        });
        if (children.length) {
            const language = c.reg.ha.language ?? c.reg.ha.locale?.language;
            c.out.metrics.push({ key: 'tahoma.shutters', entity: '', label: language?.startsWith('de') ? 'Rollläden' : 'Shutters',
                literal: String(shutters.length) });
        }
    },
    portainer(c) {
        const type = dockerType(c.reg, c.device);
        if (!type) {
            c.warn('select an endpoint, stack or container');
            return;
        }
        const running = automatic(c.read(c.key('status', 'binary_sensor', true)));
        if (type === 'docker-container') {
            const state = c.read(c.key('container_state', 'sensor', true))?.toLowerCase();
            const health = c.read(c.key('container_health_state', 'sensor', true));
            const restarting = state === 'restarting';
            c.out.status = restarting ? true : state && ['created', 'exited', 'dead', 'paused', 'removing'].includes(state) ?
                false : automatic(state) ?? running;
            c.out.running = restarting ? false : c.out.status;
            if (restarting || health === 'unhealthy')
                c.out.warning = true;
            c.metric('docker.memory', 'RAM', c.key('memory_usage_percentage', 'sensor', true), 'percent');
            return;
        }
        // A Docker endpoint may run inside a VM with its own power state.
        if (!c.config.sources.some(s => s.integration === 'proxmoxve'))
            c.out.status = running;
        if (type === 'docker-stack') {
            c.metric('docker.containers', 'Containers', c.key('stack_containers_count', 'sensor', true));
        }
        else {
            c.metric('docker.running', 'Running', c.key('containers_running', 'sensor', true));
            c.metric('docker.containers', 'Containers', c.key('containers_count', 'sensor', true));
        }
    },
    fritz(c) {
        const tracker = c.pick('device_tracker', c.config.type === 'router');
        if (tracker)
            c.out.fritz = tracker.entity_id;
        // FRITZ!Box Tools registers tracked clients with name=device.hostname.
        // A user-assigned registry alias is only a display name.
        const original = c.device.name?.trim();
        if (original && (c.device.model === 'FRITZ!Box Tracked device' || (tracker &&
            !c.reg.entries(c.device.id).some(e => e.platform && e.platform !== 'fritz'))))
            c.out.hostname = original;
        if (c.config.type !== 'router')
            return;
        c.out.internet = automatic(c.read(c.key('is_connected', 'binary_sensor')));
        c.metric('router.link', 'DSL', c.key('is_linked', 'binary_sensor', true));
        c.out.external = c.read(c.key('external_ip'));
        const down = c.key('kb_s_received'), up = c.key('kb_s_sent');
        if (down)
            c.out.download = { entity: down.entity_id };
        if (up)
            c.out.upload = { entity: up.entity_id };
        c.metric('router.uptime', 'Uptime', c.key('connection_uptime'), 'duration');
        if (c.device.configuration_url) {
            try {
                const host = new URL(c.device.configuration_url).hostname;
                if (/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host) && /^[\d.]+$/.test(host))
                    c.out.localIp = host;
                else if (/^[a-z][\w.-]*$/i.test(host))
                    c.out.hostname = host;
            }
            catch {
                c.warn('invalid configuration URL');
            }
        }
    },
    nut(c) {
        const state = c.read(c.key('ups_status', 'sensor', true)) ?? c.read(c.key('ups_status_display'));
        const status = upsStatus(state);
        if (status === 'warning')
            c.out.warning = true;
        c.out.status = status === 'unknown' ? undefined : status !== 'offline';
        c.metric('ups.self_test', 'Self-test', c.key('ups_test_result'));
        c.metric('ups.battery_charge', 'Battery', c.key('battery_charge'), 'percent');
        c.metric('ups.runtime', 'Runtime', c.key('battery_runtime'), 'minutes');
    },
    proxmoxve(c) {
        c.out.status = automatic(c.read(c.key('status', 'binary_sensor')));
        if (!childType(c.device) && !['vm', 'container'].includes(c.config.type)) {
            c.metric('node.cpu', 'CPU', c.key('node_cpu'), 'percent');
            c.metric('node.memory', 'RAM', c.key('node_memory_percentage'), 'percent');
        }
    },
    unifi(c) {
        const wlan = c.entries.some(e => keyOf(e) === 'wlan_clients');
        if (c.source.role === 'wlan' || (wlan && c.source.role !== 'tracker')) {
            const clients = c.key('wlan_clients');
            if (clients)
                c.out.metrics.push({ entity: clients.entity_id, key: 'wlan.name', label: 'WLAN', literal: c.device.name || deviceName(c.device) });
            c.metric('wlan.clients', 'Clients', clients);
            return;
        }
        const tracker = c.pick('device_tracker', c.config.type === 'access-point');
        if (tracker)
            c.out.unifi = tracker.entity_id;
        if (c.config.type === 'access-point') {
            c.out.status = automatic(c.read(c.key('device_state')));
            c.metric('ap.clients', 'Clients', c.key('device_clients'));
            c.out.mac = normalizeMac(c.read(tracker, 'mac')) ?? normalizeMac(c.device.connections?.find(([k]) => k === 'mac')?.[1]);
        }
    },
    reolink(c) {
        const binary = c.entries.filter(e => domainOf(e) === 'binary_sensor');
        const motion = binary.filter(e => keyOf(e) === 'motion' || e.unique_id?.endsWith('_motion'));
        const fallback = binary.filter(e => (c.reg.ha.states[e.entity_id]?.attributes.device_class ?? e.device_class) === 'motion');
        c.metric('camera.motion', 'Motion', c.one('motion', motion.length ? motion : fallback), 'motion');
        c.out.suggested = hasWifi(c.entries) ? 'wlan' : 'poe';
        const connectivity = c.one('connectivity', c.entries.filter(e => domainOf(e) === 'binary_sensor' &&
            c.reg.ha.states[e.entity_id]?.attributes.device_class === 'connectivity'), true);
        c.out.status = automatic(c.read(connectivity));
    },
    asustor(c) {
        const children = c.reg.children(c.device.id, 'asustor');
        const items = [...c.entries, ...children.flatMap(d => c.reg.entries(d.id, 'asustor'))];
        for (const [key, label] of [['volume_free', 'Free'], ['volume_status', 'Volume'], ['disk_status', 'HDD']]) {
            const matches = items.filter(e => keyOf(e) === key && domainOf(e) === 'sensor');
            if (!matches.length && key !== 'disk_status')
                c.warn(`${key}: missing`);
            matches.forEach((e, i) => {
                if (e.disabled_by) {
                    if (key !== 'disk_status')
                        c.warn(`${e.entity_id}: disabled`);
                    return;
                }
                c.out.dependencies.add(e.entity_id);
                if (key !== 'volume_free' && /\b(degraded|failed|failing|failure|error|critical|faulty|unhealthy|abnormal|crashed)\b/i.test(c.read(e) ?? ''))
                    c.out.warning = true;
                const metric = `nas.${key}.${stable(e)}`;
                if (key !== 'disk_status' || c.config.metrics.overrides[metric])
                    c.metric(metric, matches.length > 1 ? `${label} ${i + 1}` : label, e, key === 'volume_free' ? 'gb' : undefined);
            });
        }
    },
    alexa_devices(c) {
        const player = c.pick('media_player');
        c.metric('speaker.playback', 'Playback', player);
        c.metric('speaker.volume', 'Volume', player, 'volume', 'volume_level');
    },
    technitiumdns(c) {
        for (const key of ['queries', 'refused']) {
            const entity = c.one(key, c.entries.filter(e => domainOf(e) === 'sensor' &&
                (keyOf(e) === key || e.unique_id?.startsWith(`technitiumdns_dns_stats_${key}_`))));
            c.metric('dns.' + key, key === 'queries' ? 'Queries' : 'Refused', entity);
        }
    },
    hassio(c) {
        const entity = c.pick('update');
        c.metric('ha.version', 'Core', entity, undefined, 'installed_version');
    },
    omv(c) {
        const options = drives(c.reg, c.device.id);
        const selection = c.source.drive_id ? options.find(d => d.id === c.source.drive_id) : options.length === 1 ? options[0] : undefined;
        if (!selection) {
            c.warn(options.length ? 'select a drive' : 'no connected drive with free percentage');
            return;
        }
        const entries = c.reg.entries(selection.id, 'omv').filter(e => !e.disabled_by && domainOf(e) === 'sensor');
        const filesystems = entries.filter(e => keyOf(e) === 'filesystem_free_percent');
        const optionsFree = filesystems.length ? filesystems : entries.filter(e => keyOf(e) === 'disk_free_percent');
        if (optionsFree.length > 1) {
            c.out.omvChoices = optionsFree.map(e => e.entity_id);
            const selected = c.config.metrics.overrides['omv.free'];
            if (selected?.entity) {
                const id = c.reg.bind({ ...selected, entity: selected.entity }).entity;
                c.metric('omv.free', 'Free', optionsFree.find(e => e.entity_id === id), 'percent');
                return;
            }
        }
        const e = c.one('free percentage', optionsFree);
        c.metric('omv.free', 'Free', e, 'percent');
    },
    mobile_app(c) {
        const tracker = c.pick('device_tracker');
        if (tracker)
            c.out.mobile = tracker.entity_id;
        const sensor = (...keys) => {
            const matches = c.entries.filter(e => !e.disabled_by && ['sensor', 'binary_sensor'].includes(domainOf(e)) &&
                keys.some(k => keyOf(e) === k || e.unique_id === k || e.unique_id?.endsWith('_' + k) &&
                    !(k === 'network_type' && e.unique_id.endsWith('_data_network_type'))));
            return c.one(keys[0], matches, true);
        };
        c.out.network = c.read(sensor('connection_type', 'network_type'));
        const radio = c.read(sensor('mobile_data_type', 'cellular_technology', 'sim_1_cellular_technology', 'sim_2_cellular_technology', 'sim_1_data_network_type', 'sim_2_data_network_type'));
        if (radio && /^(?:NR(?:_NSA|_SA| \(New Radio\) 5G)?|5G|LTE\+?|[234]G|EDGE|HSPA\+?|UMTS|GPRS)$/i.test(radio)) {
            c.out.cellular = /^NR/i.test(radio) ? '5G' : radio.toUpperCase();
        }
        const level = sensor('battery_level') ?? c.one('battery', c.entries.filter(e => !e.disabled_by && domainOf(e) === 'sensor' &&
            (e.device_class ?? e.original_device_class ?? c.read(e, 'device_class')) === 'battery'), true);
        const battery = Number(c.read(level));
        if (battery >= 0 && battery <= 100)
            c.out.battery = Math.round(battery);
        const state = c.read(sensor('battery_state', 'battery_status'))?.toLowerCase();
        c.out.charging = automatic(c.read(sensor('is_charging'))) ?? (state === 'charging' ? true :
            state === 'discharging' || state === 'not_charging' ? false : undefined);
    }
};
const preferredName = {
    tahoma: 'overkiz',
    docker: 'portainer', 'docker-stack': 'portainer', 'docker-container': 'portainer',
    router: 'fritz', switch: 'fritz', desktop: 'fritz', laptop: 'fritz', 'access-point': 'unifi',
    speaker: 'alexa_devices', camera: 'reolink', doorbell: 'reolink', ups: 'nut', nas: 'asustor',
    server: 'proxmoxve', vm: 'proxmoxve', container: 'proxmoxve', service: 'proxmoxve', phone: 'mobile_app'
};
function discover(config, reg) {
    const out = { metrics: [], warnings: [], links: [], dependencies: new Set() };
    const sources = [...config.sources];
    if (config.scope !== 'global' && config.auto_links && sources.length) {
        for (const integration of ['fritz', 'unifi']) {
            if (integration === 'unifi' && (config.type === 'desktop' || sources.some(s => s.integration === 'reolink' &&
                !hasWifi(reg.entries(s.device_id, 'reolink')))))
                continue;
            if (sources.some(s => s.integration === integration && s.role !== 'wlan'))
                continue;
            const candidates = linkedTrackers(reg, sources, integration);
            if (candidates.length > 1)
                out.warnings.push(`${integration}: select a linked tracker (${candidates.map(x => deviceName(x.device)).join(', ')})`);
            else if (candidates.length === 1) {
                const { device, sourceIndex } = candidates[0];
                const active = reg.entries(device.id, integration).filter(e => !e.disabled_by && domainOf(e) === 'device_tracker');
                if (active.length !== 1) {
                    out.warnings.push(`${integration}: device_tracker: ${active.length ? 'ambiguous' : 'disabled'} (${deviceName(device)})`);
                    continue;
                }
                // A second tracker may have been discovered through the first one.
                const origin = out.links[sourceIndex - config.sources.length]?.sourceIndex ?? sourceIndex;
                out.links.push({ integration, device, sourceIndex: origin });
                sources.push({ integration, device_id: device.id, role: 'tracker' });
            }
        }
    }
    // Imported WLAN clients may have an application source before a type is chosen.
    const priority = [preferredName[config.type], 'alexa_devices', 'reolink', 'nut', 'asustor', 'proxmoxve',
        'mobile_app', 'technitiumdns', 'omv', 'hassio', 'portainer', 'overkiz', 'fritz', 'unifi'];
    let nameRank = Infinity;
    for (const s of sources) {
        const d = reg.devices.get(s.device_id);
        if (!d || d.disabled_by || !compatible(reg, d, s.integration)) {
            out.warnings.push(`${s.integration}: ${d?.disabled_by ? 'disabled' : 'missing or incompatible device'} (${s.device_id})`);
            continue;
        }
        const rank = priority.indexOf(s.integration), name = d.name_by_user?.trim() || d.name?.trim();
        if (name && rank < nameRank && s.role !== 'wlan' && !(s.integration === 'unifi' && !s.role &&
            reg.entries(d.id, 'unifi').some(e => keyOf(e) === 'wlan_clients'))) {
            out.name = name;
            nameRank = rank;
        }
        const ctx = new AdapterContext(reg, d, s, config, out);
        for (const entry of ctx.entries) {
            out.dependencies.add(entry.entity_id);
            if (domainOf(entry) !== 'update' || entry.disabled_by || s.role === 'wlan')
                continue;
            const state = reg.ha.states[entry.entity_id];
            const progress = state?.attributes.in_progress;
            if (state && !['unknown', 'unavailable'].includes(state.state) && (progress === true ||
                typeof progress === 'number' && progress >= 0 && progress < 100))
                out.warning = true;
        }
        adapters[s.integration](ctx);
        if (s.role !== 'wlan')
            out.mac ??= normalizeMac(d.connections?.find(([k]) => k === 'mac')?.[1]);
    }
    for (const metric of out.metrics)
        if (metric.entity)
            out.dependencies.add(metric.entity);
    return out;
}

function format(m, states) {
    let text = m.literal ?? metricValue(m, states);
    if (!text)
        return;
    const native = m.literal || m.attribute ? '' : states[m.entity]?.attributes.unit_of_measurement;
    let unit = typeof native === 'string' ? native : '';
    const n = Number(text.replace(',', '.'));
    const round = (n) => String(Number(n.toFixed(2)));
    if (m.format === 'duration') {
        const minutes = Math.floor((Date.now() - Date.parse(text)) / 60000);
        if (!Number.isFinite(minutes) || minutes < 0)
            return;
        text = `${Math.floor(minutes / 1440)}d ${Math.floor(minutes / 60) % 24}h ${minutes % 60}min`;
        unit = '';
    }
    else if (m.format === 'motion') {
        if (!['on', 'off'].includes(text))
            return;
    }
    else if (m.format) {
        if (!Number.isFinite(n) || n < 0)
            return;
        if (m.format === 'minutes') {
            const factor = new Map([['s', 1 / 60], ['min', 1], ['h', 60], ['d', 1440]]).get(unit);
            if (!factor)
                return;
            text = round(n * factor);
            unit = 'min';
        }
        else if (m.format === 'gb') {
            const match = unit.match(/^([kKMGT]?)(i?)B$/);
            if (!match)
                return;
            text = round(n * (match[2] ? 1024 : 1000) ** (' KMGT'.indexOf(match[1].toUpperCase() || ' ')) / 1e9);
            unit = 'GB';
        }
        else {
            if (n > (m.format === 'volume' ? 1 : 100))
                return;
            text = round(m.format === 'volume' ? n * 100 : n);
            unit = '%';
        }
    }
    unit = m.unit ?? unit;
    const label = m.label ?? metricLabel(m.entity);
    return `${label ? label + ': ' : ''}${text}${unit ? ' ' + unit : ''}`;
}
function readings(config, out, reg) {
    const rows = new Map();
    const defaults = config.automatic ? out.metrics.filter(m => !config.exclude.includes(m.key)) : [];
    for (const [key, override] of Object.entries(config.overrides)) {
        if (!defaults.some(m => m.key === key) && !config.exclude.includes(key)) {
            if (override.entity)
                defaults.push({ key, entity: override.entity });
            else if (config.automatic)
                out.warnings.push(`${key}: unresolved metric`);
        }
    }
    const all = defaults.map(m => {
        const patch = config.overrides[m.key];
        return { ...(patch?.entity || patch?.attribute ? { key: m.key, label: m.label, entity: m.entity } : m), ...patch };
    });
    config.custom.forEach((m, i) => all.push({ ...m, key: `custom.${i}` }));
    for (const item of all) {
        const m = item.entity ? reg.bind(item) : item;
        if (m.entity)
            out.dependencies.add(m.entity);
        const text = format(m, reg.ha.states);
        if (!text) {
            out.warnings.push(`${item.entity}: reading unavailable or invalid unit`);
            continue;
        }
        rows.set(JSON.stringify([m.entity, m.attribute, m.literal]), { text, entity: m.entity, key: m.key });
    }
    return [...rows.values()];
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

function resolveDevice(d, reg, link, zones, now, timeout, previous) {
    const out = discover(d, reg), o = d.overrides, states = reg.ha.states;
    const read = (s) => s ? value(reg.bind(s), states) : undefined;
    const status = (s) => mapped(reg.bind(s), states);
    const attr = (entity, attribute) => entity ? value({ entity, attribute }, states) : undefined;
    const network = (key) => attr(out.fritz, key) ?? attr(out.unifi, key);
    const ip = o.ip ?? (o.ip_entity ? read(o.ip_entity) : network('ip') ?? out.localIp);
    const candidates = d.scope === 'global' ? d.sources.filter(s => !['fritz', 'unifi'].includes(s.integration))
        .flatMap(s => reg.entries(s.device_id, s.integration).flatMap(e => [attr(e.entity_id, 'hostname'), attr(e.entity_id, 'host_name')])) :
        [attr(out.fritz, 'host_name'), attr(out.fritz, 'hostname'), out.hostname];
    const identityHostname = candidates.find(name => name && /^[\p{L}\p{N}_][\p{L}\p{N}_.-]*$/u.test(name) && !ipv4(name) && !/^(unknown|unavailable)$/i.test(name));
    const hostname = o.hostname ?? (o.hostname_entity ? read(o.hostname_entity) : identityHostname ?? attr(out.fritz, 'host_name') ?? attr(out.unifi, 'host_name'));
    const automaticName = out.name ?? hostname;
    const mac = o.mac ?? (o.mac_entity ? normalizeMac(read(o.mac_entity)) : normalizeMac(network('mac')) ?? out.mac);
    const wlanEvidence = attr(out.unifi, 'ap_mac') || attr(out.unifi, 'essid') || o.ap_entity || out.suggested === 'wlan';
    const autoPlace = d.type === 'speaker' || d.type === 'phone' || out.suggested === 'wlan' ||
        (['client', 'laptop'].includes(d.type) && !!(wlanEvidence || previous || d.sources.some(s => s.integration === 'alexa_devices')));
    if (!d.local && d.scope !== 'global' && d.auto_place && !d.parent && autoPlace) {
        d = { ...d, local: { connection: 'wlan', placement: 'automatic', ap_map: {} } };
    }
    const wireless = d.scope !== 'global' && d.type !== 'desktop' && (d.local?.connection ? d.local.connection === 'wlan' :
        !!(link || d.local?.ap || d.local?.placement === 'automatic' || (out.suggested !== 'poe' && wlanEvidence)));
    const fritz = automatic(attr(out.fritz)), unifi = automatic(attr(out.unifi));
    const last = attr(out.fritz, 'last_time_reachable');
    const expiry = fritz === true && last && !o.network_status ? Date.parse(last) + timeout * 1000 : NaN;
    const fritzOffline = !o.network_status && (expiry <= now || fritz === false);
    const networkOnline = o.network_status ? status(o.network_status) : fritzOffline ? false :
        wireless ? unifi ?? fritz : fritz ?? unifi;
    const location = attr(out.mobile);
    const home = o.presence ? status(o.presence) : location ? location === 'home' : undefined;
    // Only expose a registered HA zone, never arbitrary location text or GPS attributes.
    const zone = home === false && location && location !== 'not_home' && location !== 'home' ? zones.get(location.toLowerCase()) : undefined;
    const mobile = d.global?.placement === 'mobile' || ['phone', 'laptop'].includes(d.type) || !!out.mobile;
    const operational = d.sources.some(s => s.integration === 'proxmoxve' || s.integration === 'nut');
    let internet = o.internet ? status(o.internet) : out.internet;
    const manual = read(o.status);
    const ups = d.type === 'ups' && o.status?.automatic ? upsStatus(manual) : undefined;
    const manualWarning = !!manual && !!o.status?.warning?.includes(manual);
    let online = o.status ? status(o.status) : operational ? out.status : out.status ?? (mobile && networkOnline === false ? undefined : networkOnline);
    if (ups && ups !== 'unknown')
        online = (ups !== 'offline') !== !!o.status?.invert;
    if (manualWarning)
        online = true;
    if (!o.status && !mobile && fritzOffline)
        online = false;
    if (d.type === 'router') {
        if (!o.status && internet !== undefined && !fritzOffline)
            online = internet || networkOnline !== false;
        if (online === false)
            internet = false;
    }
    const warning = manualWarning || ups === 'warning' || out.warning || (d.type === 'router' && online && internet === false);
    if (warning && online === undefined && !o.status)
        online = true;
    const displayStatus = warning && online ? 'warning' : statusOf(online);
    const current = d.scope === 'global' ? undefined : o.ap_entity ? read(o.ap_entity) : attr(out.unifi, 'ap_mac');
    const apKey = normalizeMac(current) ?? current;
    const ap = wireless ? d.local?.ap ?? link?.source ?? (apKey && d.local && Object.hasOwn(d.local.ap_map, apKey) ? d.local.ap_map[apKey] : undefined) : undefined;
    const radio = bandText(attr(out.unifi, 'radio'));
    const german = (reg.ha.language ?? reg.ha.locale?.language)?.startsWith('de');
    const band = wireless && d.type !== 'access-point' && d.metrics.automatic && !d.metrics.exclude.includes('wifi.band') && !d.metrics.overrides['wifi.band']
        ? { text: (german ? radio?.replace('.', ',') : radio) ?? '',
            offline: networkOnline === false || displayStatus === 'offline' } : undefined;
    // Keep explicit legacy metric overrides, but don't duplicate the automatic footer.
    if (wireless && out.unifi && radio && d.metrics.overrides['wifi.band']) {
        out.metrics.push({ key: 'wifi.band', entity: out.unifi, attribute: 'radio', label: 'Band', literal: radio });
    }
    if (d.type === 'television' && d.media_player) {
        const { entity, volume, title } = reg.bind(d.media_player);
        const state = attr(entity);
        if (state && !['off', 'standby', 'turning_off'].includes(state)) {
            const source = attr(entity, 'source') ? 'source' : 'app_name';
            if (attr(entity, source))
                out.metrics.push({ key: 'tv.source', entity, attribute: source, label: german ? 'Quelle' : 'Source' });
            if (volume && attr(entity, 'volume_level'))
                out.metrics.push({ key: 'tv.volume', entity, attribute: 'volume_level',
                    label: german ? 'Lautstärke' : 'Volume', format: 'volume' });
            if (title && attr(entity, 'media_title'))
                out.metrics.push({ key: 'tv.title', entity, attribute: 'media_title', label: german ? 'Titel' : 'Title' });
        }
    }
    const metrics = readings(d.metrics, out, reg);
    const origin = (field, staticValue, manual) => {
        if (staticValue)
            return 'Manual';
        if (manual)
            return reg.bind(manual).entity;
        if (attr(out.fritz, field))
            return out.fritz;
        if (attr(out.unifi, field))
            return out.unifi;
        return 'Registry';
    };
    const origins = { ip: origin('ip', o.ip, o.ip_entity), hostname: origin('host_name', o.hostname, o.hostname_entity), mac: origin('mac', o.mac, o.mac_entity) };
    for (const [key, s] of Object.entries(o)) {
        if (s && typeof s === 'object' && 'entity' in s && !read(s))
            out.warnings.push(`${key}: ${s.entity} unavailable`);
    }
    return { config: d, id: d.id, type: d.type, icon: d.icon, name: d.name ?? automaticName ?? d.id, automaticName, identityHostname, hostname, mac, ip, address: ip, domain: o.domain,
        online, running: o.status ? online : out.running, status: displayStatus, home, zone, networkOnline, network: o.network ? read(o.network) : out.network, wireless,
        ap, apKey, band, observedAp: false, origins, parent: d.local?.group ?? d.parent, floor: d.local?.floor, readings: metrics, out,
        expiresAt: expiry > now ? expiry : undefined,
        internet, external: o.external_ip ?? (o.external_ip_entity ? read(o.external_ip_entity) : out.external),
        download: o.download ?? out.download, upload: o.upload ?? out.upload };
}
function zoneLabel(d, t) {
    return `${t('Zone')}: ${d.home === undefined ? t('Unknown') : d.home ? t('home') : d.zone ?? t('Away')}`;
}
function ipv4(address) {
    const parts = address.split('.');
    if (parts.length === 4 && parts.every(p => /^\d{1,3}$/.test(p) && Number(p) < 256))
        return parts.reduce((v, p) => v * 256 + Number(p), 0);
}
function resolve(config, reg, history = new Map()) {
    const l = config.local, states = reg.ha.states;
    const dependencies = new Set();
    if (config.devices.some(d => d.scope !== 'global' && d.sources.length && d.auto_links))
        for (const e of reg.entities.values()) {
            if (e.entity_id.startsWith('device_tracker.') && ['unifi', 'fritz'].includes(e.platform ?? ''))
                dependencies.add(e.entity_id);
        }
    function collect(x) {
        if (!x || typeof x !== 'object')
            return;
        if ('entity' in x && typeof x.entity === 'string')
            dependencies.add(reg.bind(x).entity);
        Object.values(x).forEach(collect);
    }
    collect(config);
    const zones = new Map();
    if (config.devices.some(d => d.sources.some(s => s.integration === 'mobile_app'))) {
        for (const id of Object.keys(states)) {
            if (!id.startsWith('zone.') || id === 'zone.home')
                continue;
            dependencies.add(id);
            const name = states[id]?.attributes.friendly_name;
            const label = typeof name === 'string' && name.trim() ? name.trim() : id.slice(5);
            for (const key of [id, id.slice(5), label])
                zones.set(key.toLowerCase(), label);
        }
    }
    const now = Date.now();
    const inventory = config.devices.map(d => resolveDevice(d, reg, l.connections.find(c => c.type === 'wlan' && c.target === d.id), zones, now, config.fritzTimeout, history.get(d.id)));
    let nextExpiry = Infinity;
    const byId = new Map(inventory.map(d => [d.id, d]));
    // Flatten legacy Portainer imports in the view, retaining their original YAML and IDs.
    const legacy = new Set(inventory.filter(d => d.type === 'docker-stack' && d.config.local && d.config.parent).map(d => d.id));
    const local = inventory.filter(d => d.config.local && !legacy.has(d.id)).map(d => {
        let parent = d.parent;
        while (parent && legacy.has(parent))
            parent = byId.get(parent).config.parent;
        return parent === d.parent ? d : { ...d, parent };
    });
    const aps = local.filter(d => d.type === 'access-point');
    const connections = l.connections.filter(c => c.type !== 'wlan' || byId.get(c.target)?.type !== 'desktop');
    const [base, bits] = l.subnet?.split('/') ?? [];
    const subnet = base && ipv4(base);
    for (const d of inventory) {
        if (d.expiresAt)
            nextExpiry = Math.min(nextExpiry, d.expiresAt);
        d.out.dependencies.forEach(id => dependencies.add(id));
        if (!d.config.local || legacy.has(d.id))
            continue;
        if (d.ip && local.some(x => x !== d && x.ip === d.ip))
            d.out.warnings.push('Duplicate IP');
        const ip = d.ip && ipv4(d.ip);
        if (typeof subnet === 'number' && typeof ip === 'number' && Number(bits) > 0 && Number(bits) <= 32 &&
            (ip >>> (32 - Number(bits))) !== (subnet >>> (32 - Number(bits))))
            d.out.warnings.push('Outside subnet');
        const group = l.groups.find(g => g.id === d.parent);
        if (group)
            d.floor = group.floor;
        if (!d.wireless)
            continue;
        if (!d.ap && d.apKey) {
            const matches = aps.filter(a => [a.mac, ...a.config.overrides.macs].includes(d.apKey));
            if (matches.length === 1)
                d.ap = matches[0].id;
            else if (matches.length > 1)
                d.out.warnings.push('Ambiguous AP');
        }
    }
    for (const d of local) {
        if (!d.wireless)
            continue;
        const previous = history.get(d.id);
        if (d.config.local?.placement === 'automatic') {
            d.observedAp = !!d.ap && !!d.apKey;
            if (!d.ap && previous && (d.networkOnline !== true || !d.apKey)) {
                d.ap = aps.find(a => a.id === previous.ap)?.id;
                if (!d.ap && l.floors.some(f => f.id === previous.floor))
                    d.floor = previous.floor;
            }
            if (d.ap)
                d.floor = byId.get(d.ap)?.floor ?? d.floor;
            if (!d.address && d.networkOnline !== true && !d.config.overrides.ip_entity)
                d.address = previous?.ip;
        }
        if (d.ap && !connections.some(c => c.type === 'wlan' && c.target === d.id))
            connections.push({ source: d.ap, target: d.id, type: 'wlan' });
        if (!d.ap)
            d.out.warnings.push('Unresolved AP');
    }
    const hidden = new Set(local.filter(d => d.wireless && !config.offline && (d.networkOnline ?? d.online) === false).map(d => d.id));
    for (const d of local) {
        let node = d;
        while (node.config.parent) {
            node = byId.get(node.config.parent);
            if (hidden.has(node.id))
                hidden.add(d.id);
        }
        d.floor = node.floor;
    }
    const devices = local.filter(d => !hidden.has(d.id));
    const counts = { online: local.filter(d => d.online === true).length, offline: local.filter(d => d.online === false).length,
        aps: aps.length, wlan: local.filter(d => d.wireless).length, lan: local.filter(d => !d.wireless && !d.config.parent).length };
    function measure(source) {
        const s = source && reg.bind(source);
        return rate(s, value(s, states), s && states[s.entity]?.attributes.unit_of_measurement);
    }
    const rates = (t) => ({ download: measure(t.download), upload: measure(t.upload) });
    const router = l.wan ? byId.get(l.wan.source) : undefined;
    const wan = l.wan && { ...l.wan, download: router?.download, upload: router?.upload };
    const visible = new Set(devices.map(d => d.id));
    return { ...l, config, reg, dependencies, inventory, byId, devices, nextExpiry, counts, router, wan, wanOnline: router?.internet, wanRates: wan && rates(wan),
        connections: connections.filter(c => visible.has(c.source) && visible.has(c.target)), traffic: new Map(connections.map(c => [c, rates(c)])) };
}
// A single deadline per card replaces polling and is rescheduled on fresh HA data.
class ReachabilityTimer {
    refresh;
    timer;
    constructor(refresh) {
        this.refresh = refresh;
    }
    schedule(deadline = Infinity) {
        window.clearTimeout(this.timer);
        if (Number.isFinite(deadline))
            this.timer = window.setTimeout(this.refresh, Math.min(2147483647, Math.max(0, deadline - Date.now())));
    }
}

function identity(device) {
    const source = device.sources.find(s => s.integration === 'unifi' && s.role !== 'wlan');
    return source ? `unifi:${source.device_id}` : `device:${device.id}`;
}
// Keep the last observed association out of dashboard YAML and separate across HA users.
class WlanHistory {
    key = '';
    saved = new Map();
    read(config, user) {
        const key = user ? `infraboard:2:${user}:${location.pathname}:${config.local.title}:wlan` : '';
        if (key !== this.key) {
            this.key = key;
            this.saved.clear();
            try {
                if (key)
                    for (const [id, item] of JSON.parse(localStorage.getItem(key) ?? '[]')) {
                        if (typeof id === 'string' && typeof item?.ap === 'string' && typeof item.floor === 'string' &&
                            (item.ip === undefined || typeof item.ip === 'string'))
                            this.saved.set(id, item);
                    }
            }
            catch { /* Storage is optional. */ }
        }
        const history = new Map();
        for (const device of config.devices) {
            const last = this.saved.get(identity(device));
            if (last)
                history.set(device.id, last);
        }
        return history;
    }
    remember(model, preview) {
        let changed = false;
        for (const d of model.inventory) {
            if (!d.wireless || d.config.local?.placement !== 'automatic' || !d.ap || !d.floor || !d.observedAp)
                continue;
            const id = identity(d.config), last = this.saved.get(id);
            const ip = d.ip ?? last?.ip;
            if (last?.ap === d.ap && last.floor === d.floor && last.ip === ip)
                continue;
            this.saved.set(id, { ap: d.ap, floor: d.floor, ip });
            changed = true;
        }
        if (changed && this.key && !preview) {
            try {
                localStorage.setItem(this.key, JSON.stringify([...this.saved]));
            }
            catch { /* Session only. */ }
        }
    }
}

const compare = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
// Called once per host. Only the displayed names change; IDs and targets stay intact.
function dockerGroups(containers) {
    const prefixes = new Map(), result = [];
    for (const item of containers) {
        const prefix = /^([^-_]+)[-_].+/.exec(item.name)?.[1];
        if (!prefix) {
            result.push(item);
            continue;
        }
        const list = prefixes.get(prefix) ?? [];
        list.push(item);
        prefixes.set(prefix, list);
    }
    for (const [name, list] of prefixes) {
        if (list.length < 2) {
            result.push(list[0]);
            continue;
        }
        const states = list.map(item => item.status ?? statusOf(item.online));
        const status = states.every(s => s === 'offline') ? 'offline' :
            states.includes('warning') || states.includes('offline') && states.includes('online') ? 'warning' :
                states.includes('unknown') ? 'unknown' : 'online';
        const members = list.map(item => ({ ...item, name: item.name.slice(name.length + 1) }));
        members.sort((a, b) => compare.compare(a.name, b.name));
        const running = list.filter(c => c.running ?? c.online ?? (c.status === 'online')).length;
        const count = `${states.includes('unknown') ? '?' : running}/${list.length}`;
        result.push({ name, count, status, members });
    }
    return result.sort((a, b) => compare.compare(a.name, b.name));
}

const context = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
function textWidth(text, size, bold = false) {
    if (!context)
        return Math.ceil(text.length * size * (bold ? .62 : .59));
    context.font = `${bold ? 'bold ' : ''}${size}px Arial`;
    return Math.ceil(context.measureText(text).width);
}
function textLines(text, width, size, bold = false) {
    if (textWidth(text, size, bold) <= width)
        return [text];
    const lines = [];
    let part = '';
    for (const char of text) {
        if (part && textWidth(part + char, size, bold) > width) {
            lines.push(part);
            part = '';
        }
        part += char;
    }
    lines.push(part);
    return lines;
}

// Pack complete readings first. Only split text if one reading exceeds a full line.
function wrapMetrics(readings, available, size) {
    const lines = [];
    const separator = readings.length > 1 ? textWidth('·', size) + 8 : 0;
    let used = 0;
    for (const reading of readings) {
        const width = textWidth(reading.text, size);
        if (width > available) {
            const parts = textLines(reading.text, available, size);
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
    return { lines, used };
}
function layout(model, availableWidth = 0) {
    const scale = model.config.fontScale, metricLineHeight = Math.ceil(15 * scale);
    const extra = Math.max(0, scale - 1);
    const rows = new Map();
    const floors = [], groups = [];
    const paths = [];
    const addPath = (d, ink = 'lan') => paths.push({ d, ink });
    const devices = model.devices.filter(d => d.floor);
    const byId = new Map(devices.map(d => [d.id, d]));
    const priority = (type) => type === 'switch' ? 2 : type === 'access-point' ? 1 : 0;
    const connections = model.connections.filter(c => byId.has(c.source) && byId.has(c.target)).map(c => {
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
    const columnGap = 12, stride = model.wlan_width + columnGap;
    const singleWidth = wirelessLeft + model.wlan_width + 16;
    const capacity = Math.max(1, 1 + Math.floor((availableWidth - singleWidth) / stride));
    // Only allocate extra automatic columns when a single AP (or unassigned floor group) needs them.
    const owners = new Map(wireless.map(c => [c.target, c.source]));
    const batches = new Map();
    let busiest = 1;
    for (const d of devices) {
        if (d.parent || !d.floor || d.type === 'access-point')
            continue;
        const ap = byId.get(owners.get(d.id) ?? '');
        const owner = ap?.type === 'access-point' && !ap.parent && ap.floor === d.floor ? ap : undefined;
        if (!owner && !d.wireless)
            continue;
        const key = owner ?? d.floor;
        const batch = batches.get(key) ?? [];
        batch.push(d);
        batches.set(key, batch);
        busiest = Math.max(busiest, batch.length);
    }
    const columns = model.wlan_columns === 'auto' ? Math.min(capacity, busiest, model.max_wlan_columns) : model.wlan_columns;
    const width = singleWidth + (columns - 1) * stride;
    function row(device, x, y, w, headerHeight, style, count) {
        const address = count ?? (model.show_address ? device.address ?? (device.wireless ? undefined : device.domain) : undefined);
        const textInset = style === 'child' ? 23 : style === 'rack' ? 30 : 35;
        const rightInset = 20;
        const available = Math.max(12, w - textInset - rightInset);
        const addressWidth = address ? textWidth(address, 12 * scale) : 0;
        const stackedAddress = Boolean(address && available - addressWidth - 4 < 38 * scale);
        const nameSpace = !address || stackedAddress ? available : available - addressWidth - 4;
        const headerLines = textLines(device.name, nameSpace, 13 * scale, true).length
            + (stackedAddress && address ? textLines(address, available, 12 * scale).length : 0);
        headerHeight += Math.ceil(17 * extra) + (headerLines - 1) * Math.ceil(17 * scale);
        const { lines: metricLines, used } = wrapMetrics(device.readings, available, 12 * scale);
        let lineCount = metricLines.reduce((count, line) => count + line[0].text.split('\n').length, 0);
        if (device.band && (!lineCount || used + textWidth(device.band.text, 11 * scale) + 14 * scale + 12 > available))
            lineCount++;
        const h = headerHeight + (lineCount ? lineCount * metricLineHeight + 7 : 0);
        rows.set(device.id, { device, x, y, w, h, style, metricLines, headerHeight, stackedAddress, address, textInset, rightInset });
        return y + h;
    }
    const collator = new Intl.Collator('en', { numeric: true });
    function sorted(items, tieBreak = 'id') {
        return [...items].sort((a, b) => Number(!a.address) - Number(!b.address) ||
            collator.compare(a.address ?? '', b.address ?? '') || collator.compare(a[tieBreak], b[tieBreak]));
    }
    function logical(parent, x, y, right, members) {
        let next = y;
        const items = members ?? children(parent.id);
        const containers = items.filter(d => d.type === 'docker-container');
        const others = sorted(items.filter(d => d.type !== 'docker-container'));
        for (const item of members ?? [...others, ...dockerGroups(containers)]) {
            const child = 'members' in item ? { ...parent, id: `stack/${parent.id}/${item.name}`, name: item.name,
                type: 'docker-stack', icon: 'mdi:layers-triple-outline', status: item.status, readings: [],
                address: undefined, domain: undefined, hostname: item.name } : item;
            const bottom = row(child, x + 20, next, right - x - 20, 20, 'child', 'members' in item ? item.count : undefined);
            addPath(`M${x + 10} ${y} V${(next + bottom) / 2} H${x + 20}`, 'logical');
            next = logical(child, x + 12, bottom, right, 'members' in item ? item.members : undefined);
        }
        return next;
    }
    function group(id, label, x, top, right) {
        const frame = { id, x, y: top, w: right - x, h: 0, label };
        groups.push(frame);
        let y = top + 22 + 12 * extra;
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
    const roofHeight = (model.roof.length ? 91 : 65) + 40 * extra;
    let top = roofHeight;
    const waves = [];
    let wanRack;
    const wanClearance = 38 + 24 * extra;
    for (const floor of model.floors) {
        let y = top + 25 + 14 * extra, wirelessY = y;
        const members = devices.filter(d => d.floor === floor.id && !d.parent);
        const placeWireless = (batch) => {
            const clients = sorted(batch, 'name');
            const start = wirelessY;
            let index = 0;
            for (let col = 0; col < columns && index < clients.length; col++) {
                const x = wirelessLeft + col * stride;
                const count = Math.ceil((clients.length - index) / (columns - col));
                let cursor = start;
                for (let i = 0; i < count; i++) {
                    const d = clients[index++];
                    const bottom = row(d, x, cursor, model.wlan_width, 28, 'card');
                    cursor = logical(d, x, bottom, x + model.wlan_width) + (floor.wlan_gap ?? 8);
                }
                wirelessY = Math.max(wirelessY, cursor);
            }
        };
        for (const ap of members.filter(d => d.type === 'access-point')) {
            y = Math.max(y, wirelessY);
            wirelessY = y;
            const clients = batches.get(ap) ?? [];
            placeWireless(clients);
            const bottom = row(ap, left, y, wiredWidth, 30, 'ap');
            waves.push({ x: left + wiredWidth + 16, y: (y + bottom) / 2, active: clients.some(d => (d.networkOnline ?? d.online) === true) });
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
        placeWireless((batches.get(floor.id) ?? []).filter(d => !rows.has(d.id)));
        for (const d of members.filter(d => !rows.has(d.id))) {
            const bottom = row(d, left, y, wiredWidth, 30, 'card');
            y = logical(d, left, bottom, wiredRight) + 7;
        }
        const racks = model.groups.filter(g => g.floor === floor.id && !g.parent);
        let end = Math.max(y + 3, wirelessY + 8, top + (floor.min_height ?? 80));
        for (const rack of racks) {
            const rackTop = Math.max(y, wirelessY) + 10;
            const frame = group(rack.id, rack.name, left, rackTop, wiredRight);
            y = rackTop + frame.h + 5;
            const router = model.show_connections && model.wan && rows.get(model.wan.source);
            if (router && router.y >= rackTop && router.y + router.h <= rackTop + frame.h) {
                wanRack = frame;
                y += wanClearance + 22 + 10 * extra;
            }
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
        const rack = wanRack;
        const shaftCenter = shaftLinks.length ? 17 + (shaftLinks.length - 1) * 2.5 : left / 2;
        const x = rack ? shaftCenter : width - 30, startY = center(source) - 4;
        let y = rack ? rack.y + rack.h + wanClearance : startY;
        const floor = floors.find(f => source.y >= f.y && source.y < f.y + f.h);
        const detour = !rack && floor && (model.wan?.download || model.wan?.upload);
        if (detour && floor)
            y = floor.y + floor.h - 22;
        const bend = rack ? rack.x + rack.w + 14 : detour ? wiredRight + 14 : source.x + source.w;
        const direction = rack ? -1 : 1;
        const finish = x - direction * 13;
        const middle = (bend + finish) / 2;
        const start = `M${source.x + source.w} ${startY}` + (rack || detour ? ` H${bend} V${y}` : '');
        const gap = model.wanOnline === false ? ` H${middle - direction * 10} M${middle + direction * 10} ${y}` : '';
        const d = `${start}${gap} H${finish}`;
        addPath(d, 'wan');
        return { x, y, label, middle, d, online: model.wanOnline, underRack: !!rack };
    }
    const wan = router && model.wan ? routeWan(router, model.wan.label) : undefined;
    return { width, height: top + 8, labelX: left - 4, title: model.title, floors, groups, rows: [...rows.values()],
        scale, extra, metricLineHeight, roofHeight, roof: model.roof, counts: model.counts, traffic: model.traffic, wanRates: model.wanRates,
        measured: !!(model.wan?.download || model.wan?.upload),
        showAddress: model.show_address, subnet: model.show_subnet ? model.subnet : undefined,
        paths: model.show_connections ? paths : [], waves: model.show_connections ? waves : [], wan: model.show_connections ? wan : undefined };
}

const icons = {
    tahoma: 'mdi:window-shutter',
    'nintendo-switch': 'mdi:nintendo-switch', television: 'mdi:television', client: 'mdi:devices',
    'access-point': 'mdi:access-point', router: 'mdi:router-wireless', switch: 'mdi:switch',
    server: 'mdi:server', service: 'mdi:cube-outline', ups: 'mdi:battery-charging',
    nas: 'mdi:nas', desktop: 'mdi:desktop-classic', camera: 'mdi:cctv', doorbell: 'mdi:doorbell-video',
    speaker: 'mdi:speaker', laptop: 'mdi:laptop', phone: 'mdi:cellphone', vm: 'mdi:desktop-classic', container: 'mdi:docker',
    docker: 'mdi:docker', 'docker-stack': 'mdi:layers-triple-outline', 'docker-container': 'mdi:docker'
};
const styles = i$7 `
  :host { display:flex; flex-direction:column; height:100%; min-width:0; min-height:0; color:var(--primary-text-color); }
  .scene { overflow:auto; }
  nav { position:relative;z-index:2; }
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
  .status-dot.unknown { fill:var(--infraboard-unknown,#8995a5); }
  .status-dot.online { fill:var(--infraboard-online,#42e58b); }
  .status-dot.offline { fill:var(--infraboard-offline,#ff6363); }
  .status-dot.warning { fill:#facc15; }
  @keyframes ib-warning { 50% {opacity:.32} }
  @media (prefers-reduced-motion:no-preference) {
    .scene[data-animate] .status-dot.warning { animation:ib-warning 1s ease-in-out infinite; }
  }
  .device-lines { font:calc(13px * var(--ib-font-scale))/1.2 Arial,sans-serif; color:var(--primary-text-color); }
  .device-header,.metric-line { display:flex; align-items:center; gap:4px; white-space:nowrap; }
  .device-header strong,.device-header span { white-space:normal; word-break:break-all; }
  .device-header span { margin-inline-start:auto; flex-shrink:0; max-width:100%; font-size:calc(12px * var(--ib-font-scale)); }
  .device-header.stacked { flex-direction:column; align-items:stretch; justify-content:center; gap:1px; }
  .device-header.stacked span { text-align:right; }
  .metric-line,.device-header span { color:var(--secondary-text-color,#8995a5); }
  .metric-line { font-size:calc(12px * var(--ib-font-scale)); }
  .wifi-band {display:flex;align-items:center;justify-content:flex-end;gap:4px;white-space:nowrap;
    color:var(--secondary-text-color,#8995a5);font:calc(11px * var(--ib-font-scale)) Arial,sans-serif}
  .wifi-band ha-icon {--mdc-icon-size:calc(14px * var(--ib-font-scale));line-height:1}
  .wifi-band.offline {opacity:.55}
  .roof-count { display:flex; align-items:center; justify-content:center; gap:4px; height:100%; font-size:calc(10px * var(--ib-font-scale)); white-space:nowrap; }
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
      </div>${r.metricLines.map(line => b `<div class="metric-line" style=${`line-height:${g.metricLineHeight}px`}>
        ${line.map((m, i) => b `${i ? b `<span aria-hidden="true">·</span>` : A}
          <button type="button" data-metric=${m.key} @click=${(e) => m.entity && e.currentTarget?.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: m.entity }, bubbles: true, composed: true }))}>${m.text}</button>`)}
      </div>`)}</div>`}
    </foreignObject>
    ${d.band ? w `<foreignObject x=${x + 4} y=${y + h - g.metricLineHeight - 7} width=${w$1 - 14} height=${g.metricLineHeight}
        pointer-events="none">
      ${b `<div class=${d.band.offline ? 'wifi-band offline' : 'wifi-band'} style="height:100%">
        <ha-icon .icon=${d.band.offline ? 'mdi:wifi-off' : 'mdi:wifi'}></ha-icon>${d.band.text}
      </div>`}
    </foreignObject>` : A}
    <circle cx=${x + w$1 - 10} cy=${r.headerHeight / 2 + y}
      r="4" class=${`status-dot ${d.status}`}><title>${d.status}</title></circle>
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
        config.groups.forEach((item, i) => targets.set(item.id, `groups/${i}`));
        for (const r of g.rows)
            targets.set(r.device.id, `device/${r.device.config.id}`);
    }
    const colors = { lan: 'var(--infraboard-lan,#3788d8)', logical: 'var(--infraboard-wlan,#8995a5)',
        wan: g.wan?.online === false ? 'var(--infraboard-offline,#dc4545)' : 'var(--infraboard-wan,#d97706)' };
    return b `<ha-card><svg class=${animations ? 'animated' : ''} viewBox=${`0 0 ${g.width} ${g.height}`} role="group" aria-label=${g.title}>
    <g data-edit="settings"><path d=${`M5 ${g.roofHeight} L${g.width / 2} 5 L${g.width - 5} ${g.roofHeight} Z`} fill="transparent" stroke="#64748b"/>
    <text x=${g.width / 2} y=${(g.subnet ? 40 : 46) + 20 * g.extra} font-size=${13 * g.scale} font-weight="bold" text-anchor="middle">${g.title}</text>
    ${g.subnet ? w `<text class="secondary" x=${g.width / 2} y=${56 + 34 * g.extra} font-size=${10 * g.scale} text-anchor="middle">${g.subnet}</text>` : A}
    ${g.roof.map((key, i) => {
        const step = Math.min(80 * (1 + g.extra), (g.width - 85) / g.roof.length);
        return w `<foreignObject x=${g.width / 2 + (i - g.roof.length / 2) * step} y=${g.roofHeight - 27} width=${step} height="20">
        ${b `<div class="roof-count">${key === 'online' || key === 'offline' ? b `<i class=${key}></i>` :
            b `<ha-icon .icon=${roofIcons[key]}></ha-icon>`}${roofLabels[key]} ${g.counts[key]}</div>`}
      </foreignObject>`;
    })}
    </g>
    ${g.floors.map((f, i) => w `<g data-edit=${config?.floors[i] ? `floors/${i}` : A}>
      <rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} fill="#64748b" fill-opacity=".04"/>
      <text x=${g.labelX} y=${f.y + 18 + 12 * g.extra} font-size=${12 * g.scale} font-weight="bold">${f.label}</text></g>`)}
    ${g.groups.map(f => w `<g data-edit=${targets.get(f.id) ?? A}><rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} rx="4" fill="#64748b" fill-opacity=".12"/>
      <text x=${f.x + 13} y=${f.y + 15 + 10 * g.extra} font-size=${10 * g.scale} font-weight="bold">${f.label}</text></g>`)}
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
      <circle cx="10" cy="-9" r="3" class=${`status-dot ${g.wan.online === undefined ? 'unknown' : g.wan.online ? 'online' : 'offline'}`}/>
      <text x=${g.wan.underRack ? Math.max(0, 8 + 19 * g.scale - g.wan.x) : 0} y="-16" font-size=${10 * g.scale} text-anchor="middle">${internetLabel}</text>
      ${g.wan.online === false ? A : [g.wanRates?.download, g.wanRates?.upload].map((r, i) => r ?
        w `<text x=${g.wan.middle - g.wan.x} y=${i ? -6 : -19 - 13 * g.extra} font-size=${10 * g.scale} text-anchor="middle">${i ? '↑' : '↓'} ${r.text}</text>` : A)}
      <text x=${g.wan.middle - g.wan.x} y=${16 + 9 * g.extra} style="fill:var(--infraboard-wan,#d97706)" font-size=${9 * g.scale} text-anchor="middle">${g.wan.label}</text></g>` : A}
  </svg></ha-card>`;
}

function mobileFacts(d, t) {
    const { battery, charging, cellular } = d.out;
    const zone = d.home === undefined ? t('Unknown') : d.home ? t('Home') : d.zone ?? t('Away');
    const facts = [{ icon: 'mdi:map-marker-outline', text: zone }];
    let connection = d.network;
    let icon = 'mdi:network-outline';
    if (connection && /^(wi-?fi|wlan)$/i.test(connection)) {
        icon = 'mdi:wifi';
        connection = t('Wi-Fi');
    }
    else if (connection && /^(mobile|cellular|mobile data)$/i.test(connection)) {
        icon = 'mdi:signal-cellular-outline';
        connection = [t('Cellular'), cellular].filter(Boolean).join(' · ');
    }
    if (connection)
        facts.push({ icon, text: connection });
    if (battery !== undefined || charging) {
        const level = Math.floor((battery ?? 0) / 10) * 10;
        const power = charging ? 'battery-charging' : level === 100 ? 'battery' : level ? `battery-${level}` : 'battery-outline';
        facts.push({ icon: `mdi:${power}`, battery, text: battery === undefined ? t('Charging') : `${battery} %`,
            hint: charging ? t('Charging') : t('Battery') });
    }
    return facts;
}
function resolveTopology(model, t = (key) => key) {
    const { config, reg, inventory, router, show_address } = model;
    const { home, connections } = config.global;
    const homes = [], servers = [], mobiles = [], unknown = [];
    const root = { name: home.name, target: 'home', icon: 'mdi:home', online: router?.internet, labels: [],
        externalIp: show_address ? router?.external : undefined, subnet: model.show_subnet ? model.subnet : undefined,
        summary: [`${model.counts.lan} LAN`, `${model.counts.wlan} WLAN`, `${model.counts.aps} APs`], children: [] };
    if (home.enabled)
        homes.push(root);
    const nodes = new Map();
    for (const d of inventory) {
        const g = d.config.global;
        if (!g)
            continue;
        const mobile = g.placement === 'mobile' || (g.placement === 'home' &&
            (d.type === 'phone' || d.config.sources.some(s => s.integration === 'mobile_app') ||
                d.type === 'laptop' && !!d.config.overrides.presence));
        let readings = d.readings;
        const count = (key) => {
            if (d.config.metrics.overrides[key])
                return;
            const metric = readings.find(r => r.key === key);
            const state = metric && reg.ha.states[metric.entity]?.state;
            return state && /^\d+$/.test(state) ? state : undefined;
        };
        const running = count('docker.running'), total = count('docker.containers');
        let totals;
        if (!mobile && running && total) {
            totals = `${running}/${total} ${t('Running')}`;
            readings = readings.filter(r => !['docker.running', 'docker.containers'].includes(r.key));
        }
        const labels = mobile ? [] : [d.hostname !== d.name ? d.hostname : undefined, d.domain,
            show_address ? d.ip : undefined, ...readings.map(r => r.text)];
        const node = { target: `device/${d.id}`, name: d.name, icon: d.icon ?? icons[d.type] ?? 'mdi:devices',
            container: d.type === 'docker-container', running: d.running, totals, mobile, facts: mobile ? mobileFacts(d, t) : undefined,
            labels: labels.filter((s) => !!s), online: d.online, status: d.status, summary: g.summary, children: [],
            externalIp: show_address ? d.external : undefined, subnet: model.show_subnet ? g.subnet : undefined };
        if (!mobile)
            node.metricKeys = readings.map(r => r.key);
        nodes.set(d, node);
        if (mobile)
            (d.home === undefined ? unknown : d.home ? root.children : mobiles).push(node);
        else if (g.placement === 'home')
            root.children.push(node);
        if (g.containers) {
            const c = reg.bind(g.containers), items = rawValue(c, reg.ha.states);
            if (Array.isArray(items))
                for (const item of items) {
                    const name = typeof item === 'string' ? item : item?.[c.name_key] ?? (c.name_key === 'name' ? item?.Name ?? item?.Names?.[0] : undefined);
                    const domain = c.domain_key && item?.[c.domain_key], state = item?.State ?? item?.state;
                    if (typeof name === 'string' && name.trim())
                        node.children.push({ container: true, target: node.target, name: name.replace(/^\//, ''), icon: 'mdi:docker',
                            labels: typeof domain === 'string' ? [domain] : [], online: typeof state === 'string' ?
                                ['exited', 'dead', 'paused'].includes(state) ? false : automatic(state) : undefined, summary: [], children: [] });
                }
        }
    }
    for (const [d, node] of nodes) {
        const g = d.config.global;
        switch (g.placement) {
            case 'server':
                servers.push(node);
                break;
            case 'location':
                homes.push(node);
                break;
            case 'parent': {
                let parent = model.byId.get((g.parent ?? d.config.parent));
                // Older imports persisted Portainer stack devices. Project their children onto the host.
                while (parent.type === 'docker-stack' && parent.config.global?.placement === 'parent') {
                    parent = model.byId.get((parent.config.global.parent ?? parent.config.parent));
                }
                if (d.type !== 'docker-stack')
                    nodes.get(parent).children.push(node);
            }
        }
    }
    for (const node of nodes.values()) {
        const containers = node.children.filter(n => n.container);
        if (!containers.length)
            continue;
        node.children = node.children.filter(n => !n.container);
        for (const group of dockerGroups(containers)) {
            node.children.push('members' in group ? { target: node.target, name: group.name, count: group.count, status: group.status,
                icon: 'mdi:layers-triple-outline', labels: [], summary: [], children: group.members } : group);
        }
    }
    const vpns = connections.map(v => ({ name: v.name, source: v.source === 'home' ? home.name : model.byId.get(v.source).name,
        target: model.byId.get(v.target).name, from: v.source === 'home' ? 'home' : `device/${v.source}`, to: `device/${v.target}`,
        online: mapped(v.status && reg.bind(v.status), reg.ha.states) }));
    return { homes, servers, mobiles, unknown, vpns, title: config.global.name, showConnections: model.show_connections, scale: config.fontScale,
        online: router?.internet, animations: config.animations };
}

const wanColor = 'var(--infraboard-wan,#d97706)';
const offlineColor = 'var(--infraboard-offline,#ff6363)';
function icon(name, x, y, size, color = 'currentColor') {
    return w `<foreignObject x=${x} y=${y} width=${size} height=${size}>
    ${b `<ha-icon style=${`display:block;--mdc-icon-size:${size}px;line-height:${size}px;color:${color}`} .icon=${name}></ha-icon>`}
  </foreignObject>`;
}
function dot(n, x, y) {
    const status = n.status ?? statusOf(n.online);
    return w `<circle cx=${x} cy=${y} r="4" class=${`status-dot ${status}`}><title>${status}</title></circle>`;
}
// Wrap complete icon/value pairs before splitting a single long zone or address.
function factRows(facts, width, scale) {
    const size = 13 * scale, space = width - 24;
    const rows = [];
    let used = 0;
    for (const fact of facts) {
        for (const text of textLines(fact.text, Math.max(12, space - size - 4), 10 * scale)) {
            const w = size + 4 + textWidth(text, 10 * scale);
            if (!rows.length || used + w > space) {
                rows.push([]);
                used = 0;
            }
            rows[rows.length - 1].push({ fact, text, width: w });
            used += w + 10;
        }
    }
    return rows.map((row, i) => {
        const gap = (space - row.reduce((sum, c) => sum + c.width, 0)) / Math.max(1, row.length - 1);
        let x = 12;
        return w `<g transform=${`translate(0 ${i * 19 * scale})`}>${row.map(c => {
            const { battery, hint } = c.fact, left = x;
            x += c.width + gap;
            const color = battery === undefined ? 'currentColor' : battery <= 20 ? offlineColor : battery <= 50 ? '#facc15' : 'var(--infraboard-online,#42e58b)';
            return w `<g class="secondary"><title>${hint ? `${hint}: ${c.text}` : c.text}</title>
        ${icon(c.fact.icon, left, 0, size, color)}
        <text x=${left + size + 4} y=${10.5 * scale}>${c.text}</text></g>`;
        })}</g>`;
    });
}
function containerRow(n, x, y, w$1, scale) {
    const end = w$1 - 20, line = 14 * scale;
    const names = textLines(n.name, w$1 - 46, 11 * scale, true);
    const labels = n.labels.flatMap((label, i) => textLines(label, w$1 - 36, 10 * scale).map(text => ({
        text, key: n.metricKeys?.[i - n.labels.length + n.metricKeys.length]
    })));
    const inline = names.length === 1 && labels.length === 1 &&
        textWidth(n.name, 11 * scale, true) + textWidth(labels[0].text, 10 * scale) + 54 <= w$1;
    const height = Math.max(24, 10 + line * (names.length + (inline ? 0 : labels.length)));
    const baseline = 5 + 11 * scale;
    return { bottom: y + height, graphic: w `<g transform=${`translate(${x} ${y})`} data-edit=${n.target ?? A}>
    <rect width=${w$1} height=${height} fill="transparent"/>
    ${icon(n.icon, 5, baseline - 11, 13)}
    ${names.map((part, i) => w `<text x="23" y=${baseline + i * line} font-weight="bold" font-size=${11 * scale}>${part}</text>`)}
    ${labels.map((label, i) => w `<text class="secondary" data-metric=${label.key ?? A} text-anchor="end"
      x=${end} y=${baseline + (inline ? 0 : names.length + i) * line}>${label.text}</text>`)}
    ${dot(n, w$1 - 9, baseline - 4 * scale)}
  </g>` };
}
function panel(n, x, y, w$1, scale, t, house = false) {
    if (n.container && !n.children.length && !n.summary.length && !n.subnet && !n.externalIp)
        return containerRow(n, x, y, w$1, scale);
    const top = y + (house ? 36 : 0);
    const extra = Math.max(0, scale - 1);
    const badge = n.count ?? n.totals;
    const badgeWidth = badge ? textWidth(badge, 10 * scale) + 10 : 0;
    const stacked = !!badge && w$1 - 52 - badgeWidth < textWidth(n.name, 12 * scale, true);
    const titleWidth = Math.max(12, w$1 - 52 - (stacked ? 0 : badgeWidth));
    const title = textLines(n.name, titleWidth, 12 * scale, true);
    const titleY = top - y + 17 + 8 * extra;
    let cursor = top + 28 + 10 * extra + (title.length - 1) * 15 * scale;
    const badgeY = stacked ? cursor - y + 7 * scale : titleY;
    if (stacked)
        cursor += 16 * scale;
    const info = [];
    function facts(items) {
        const lines = factRows(items, w$1, scale);
        info.push(w `<g transform=${`translate(0 ${cursor - y})`}>${lines}</g>`);
        cursor += lines.length * 19 * scale;
    }
    if (n.facts)
        facts(n.facts);
    const addresses = [];
    if (n.externalIp)
        addresses.push({ icon: 'mdi:web', text: n.externalIp, hint: t('External IP') });
    if (n.subnet)
        addresses.push({ icon: 'mdi:ip-network-outline', text: n.subnet, hint: t('Subnet') });
    if (addresses.length)
        facts(addresses);
    const labels = n.labels.map((line, i) => {
        const key = n.metricKeys?.[i - n.labels.length + n.metricKeys.length];
        return textLines(line, w$1 - 24, 10 * scale).map(part => {
            const baseline = cursor + 8 * scale;
            cursor += 14 * scale;
            return w `<text class="secondary" data-metric=${key ?? A} x="12" y=${baseline - y}>${part}</text>`;
        });
    });
    const summary = [];
    if (n.target === 'home') {
        const icons = ['mdi:lan', 'mdi:wifi', 'mdi:access-point'];
        facts(n.summary.map((text, i) => ({ text, icon: icons[i] })));
    }
    else
        for (let i = 0; i < n.summary.length; i += 2) {
            const pair = n.summary.slice(i, i + 2).map(s => textLines(`• ${s}`, w$1 / 2 - 12, 10 * scale));
            const baseline = cursor - y + 13 * scale;
            summary.push(pair.map((lines, col) => lines.map((part, j) => w `<text x=${10 + col * w$1 / 2}
      y=${baseline + j * 13 * scale}>${part}</text>`)));
            cursor += (8 + 13 * Math.max(...pair.map(lines => lines.length))) * scale;
        }
    const inset = Math.min(10, Math.max(0, (w$1 - 100) / 2));
    const contents = [];
    function heading(label) {
        const lines = textLines(t(label), w$1 - 24, 10 * scale, true);
        contents.push(w `<path d=${`M10 ${cursor - y + 3} H${w$1 - 10}`} class="frame" fill="none"/>
      ${lines.map((line, i) => w `<text class="secondary" x="12" y=${cursor - y + 4 + 14 * scale * (i + 1)} font-weight="bold">${line}</text>`)}`);
        cursor += 6 + (6 + 14 * lines.length) * scale;
    }
    function list(children) {
        const start = cursor - y;
        for (const child of children) {
            const block = panel(child, inset, cursor - y, w$1 - 2 * inset, scale, t);
            if (!child.mobile)
                contents.push(w `<path d=${`M${inset / 2} ${start} V${cursor - y + 13} H${inset}`}
        fill="none" stroke="var(--infraboard-wlan,#8995a5)" stroke-opacity=".6"/>`);
            contents.push(block.graphic);
            cursor = y + block.bottom + (child.container ? 1 : 6);
        }
    }
    list(n.children.filter(c => !c.container && !c.count && !c.mobile));
    const mobiles = n.children.filter(c => c.mobile);
    if (mobiles.length) {
        heading('Mobile devices');
        list(mobiles);
    }
    const stacks = n.children.filter(c => c.count);
    const lanes = Math.max(1, Math.min(4, stacks.length, Math.floor((w$1 - inset) / (210 * Math.max(1, scale) + inset))));
    const childWidth = (w$1 - inset) / lanes - inset;
    for (let i = 0; i < stacks.length; i += lanes) {
        const row = stacks.slice(i, i + lanes).map((child, j) => {
            const left = inset + j * (childWidth + inset);
            return { left, block: panel(child, left, cursor - y, childWidth, scale, t) };
        });
        const end = Math.max(...row.map(r => r.block.bottom));
        for (const { left, block } of row)
            contents.push(w `<rect class="frame" rx="5" x=${left} y=${cursor - y}
      width=${childWidth} height=${end - cursor + y} fill="#64748b" fill-opacity=".09"/>${block.graphic}`);
        cursor = y + end + 8;
    }
    const containers = n.children.filter(c => c.container);
    if (containers.length && !n.count)
        heading('Standalone containers');
    list(containers);
    const bottom = cursor + 6;
    return { bottom, graphic: w `<svg x=${x} y=${y} width=${w$1} height=${bottom - y}>
    <g data-edit=${n.target ?? 'mobiles'}>
    ${house ? w `<path class="frame" fill="transparent" d=${`M1 36 L${w$1 / 2} 1 L${w$1 - 1} 36 Z`}/>` : A}
      <title>${[n.name, n.externalIp, ...n.labels, n.subnet].filter(Boolean).join(' · ')}</title>
      <rect x="1" y=${top - y} width=${w$1 - 2} height=${bottom - top - 1} rx="5" class=${n.count ? '' : 'frame'} fill="#64748b" fill-opacity=${n.count ? 0 : .09}/>
      ${icon(n.icon, 10, top - y + 6, 16)}
      ${title.map((line, i) => w `<text x="32" y=${titleY + i * 15 * scale} font-size=${12 * scale} font-weight="bold">${line}</text>`)}
      ${badge ? w `<text class="secondary" data-metric=${n.totals ? 'docker.running' : A} x=${w$1 - 20} y=${badgeY} text-anchor="end">${badge}</text>` : A}
      ${info}${labels}${summary}
      ${n.target ? dot(n, w$1 - 10, top - y + 12) : A}
    </g>${contents}
  </svg>` };
}
function topologyDiagram(scene, internetLabel = 'Internet', t = (key) => key, availableWidth = 0) {
    const blocks = [], cables = [];
    const ports = new Map();
    const { scale } = scene;
    // Preserve the 480-unit phone layout. Beyond 125% grow columns, not text and icons.
    const width = Math.max(480, availableWidth / 1.25);
    const center = width / 2, columnWidth = center - 36;
    const leftEdge = center - 28, rightEdge = center + 28;
    let offset = 0;
    const vpns = scene.vpns.map(vpn => {
        const lines = textLines(`${vpn.name} · ${vpn.source} → ${vpn.target}`, columnWidth, 10 * scale);
        const y = 63 + offset, height = (18 + (lines.length - 1) * 13) * scale;
        offset += height + 2 * scale;
        return { vpn, lines, y, height };
    });
    function column(nodes, x, top, house) {
        let y = top;
        for (const [i, n] of nodes.entries()) {
            const block = panel(n, x, y, columnWidth, scale, t, house);
            if (n.target)
                ports.set(n.target, y + (house ? 60 : 28));
            blocks.push(block.graphic);
            cables.push(i === 0 ? `M${center} ${84 + offset} H${x + columnWidth / 2} V${y}` :
                `M${center} ${84 + offset} V${y + (house ? 48 : 16)} H${house ? leftEdge : rightEdge}`);
            y = block.bottom + 14;
        }
        return y;
    }
    const ends = [column(scene.homes, 8, 105 + offset, true), column(scene.servers, rightEdge, 141 + offset, false)];
    // Keep roaming devices clear of the house, server panels and central VPN lanes.
    for (const children of [scene.mobiles, scene.unknown]) {
        const labelled = new Set();
        for (const device of children) {
            const side = ends[0] <= ends[1] ? 0 : 1, x = side ? rightEdge : 8;
            if (!labelled.has(side)) {
                blocks.push(w `<text class="secondary" x=${x + 4} y=${ends[side] + 12 * scale}>${t(children === scene.mobiles ? 'Mobile devices · away' : 'Location unknown')}</text>`);
                ends[side] += 18 * scale;
                labelled.add(side);
            }
            const block = panel(device, x, ends[side], columnWidth, scale, t);
            blocks.push(block.graphic);
            ends[side] = block.bottom + 10;
        }
    }
    const bottom = Math.max(...ends);
    const broken = scene.online === false, wan = broken ? offlineColor : wanColor;
    const cut = 72 + offset;
    if (cables.length)
        cables.unshift(`M${center} 60 ${broken ? `V${cut - 7} M${center} ${cut + 7}` : ''} V${84 + offset}`);
    return { width, height: bottom, content: b `<ha-card><svg class=${scene.animations ? 'animated' : ''} viewBox=${`0 0 ${width} ${bottom}`} role="group" aria-label=${scene.title} font-size=${10 * scale}>
    ${scene.showConnections ? w `<g stroke=${wan} fill="none" stroke-width="1.7" stroke-linejoin="round">
      ${cables.map(d => w `<path d=${d}/>${scene.online ? w `<path class="wan-pulse" d=${d}/>` : A}`)}
      ${broken && cables.length ? w `<path d="M-4 -4 L4 4 M-4 4 L4 -4" transform=${`translate(${center} ${cut})`}/>` : A}
    </g>` : A}
    <g data-edit="appearance" transform=${`translate(${center - 240} 0)`}><rect x="165" y="12" width="150" height="48" rx="4" class="frame" fill="#64748b" fill-opacity=".1"/>
    ${icon('mdi:web', 183, 23, 24, wan)}
    <text x="215" y="33" font-size=${12 * scale} font-weight="bold">${internetLabel}</text><text x="215" y=${35 + 13 * scale} style=${`fill:${wan}`}>WAN</text>
    </g>${blocks}
    ${(scene.showConnections ? vpns : []).map(({ vpn, lines, y, height }, i) => {
            const color = vpn.online === undefined ? '#8995a5' : vpn.online ? 'var(--infraboard-online,#42e58b)' : 'var(--infraboard-offline,#ff6363)';
            const lane = leftEdge + 6 + 18 * (i + 1) / (scene.vpns.length + 1);
            return w `<g data-edit=${`vpns/${i}`}>
        <title>${vpn.name}: ${vpn.source} → ${vpn.target}</title>
        <path d=${`M${leftEdge} ${ports.get(vpn.from)} H${lane} V${ports.get(vpn.to)} H${rightEdge}`} fill="none" stroke=${color} stroke-dasharray="4 3" stroke-width="1.8"/>
        <rect x="10" y=${y} width=${columnWidth + 16} height=${height} rx="4" fill=${color} fill-opacity=".12"/>
        ${lines.map((line, j) => w `<text x="14" y=${y + (j + 1) * 13 * scale}>${line}</text>`)}
        ${vpn.online === undefined ? A : w `<circle cx=${columnWidth + 20} cy=${y + height / 2} r="3" fill=${color}/>`}
      </g>`;
        })}</svg></ha-card>` };
}

const networkStyles = i$7 `
  nav {align-items:center;position:relative;z-index:2}
  nav .secondary-nav {margin-inline-start:auto}
  nav ha-icon {--mdc-icon-size:19px}
  .options {position:absolute;top:100%;right:0;background:var(--card-background-color,#fff);padding:12px;border-radius:10px;box-shadow:0 3px 14px #0004}
  .options label {display:block;padding:6px}
  .network {container-type:inline-size;display:flex;flex-direction:column;min-height:0;max-height:80vh;
    --edge:var(--divider-color,#8884);--surface:var(--ha-card-background,var(--card-background-color,#fff))}
  .network button,.network input,.network select {font:inherit;color:inherit;cursor:pointer;background:none;border:0}
  .tools {display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px;position:relative}
  .tools input[type=search],.tools select,.tools summary {box-sizing:border-box;border:1px solid var(--edge);
    border-radius:8px;padding:8px;background:var(--surface);font-size:calc(13px * var(--ib-font-scale))}
  .tools input[type=search] {flex:1;min-width:100px;cursor:text}
  .tools summary {cursor:pointer;white-space:nowrap}
  .tools details[open] {flex-basis:100%}
  .columns {padding:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:7px;
    max-height:25vh;overflow:auto;font-size:calc(13px * var(--ib-font-scale))}
  .columns input {accent-color:var(--primary-color);vertical-align:middle}
  .columns button {color:var(--primary-color);padding:6px}
  .scroll {overflow:auto;min-height:0}
  .network table {width:100%;font-size:calc(13px * var(--ib-font-scale));border-spacing:0;table-layout:fixed}
  .network th,.network td {box-sizing:border-box;text-align:start;padding:10px 8px;border-bottom:1px solid var(--edge);
    white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
  .network th {position:sticky;top:0;z-index:1;background:var(--card-background-color,#fff);color:var(--secondary-text-color);font-weight:600}
  .network th button {width:100%;text-align:start;padding:0;overflow:hidden;text-overflow:ellipsis}
  .network th[aria-sort]:not([aria-sort=none]) {color:var(--primary-color)}
  .network th.device {width:25%}
  .network th.ip {width:calc(16px + 126px * var(--ib-font-scale))}
  .network th.mac {width:calc(16px + 146px * var(--ib-font-scale))}
  .network th.connection {width:calc(16px + 100px * var(--ib-font-scale))}
  .network td.ip,.network td.mac,.values dd.ip,.values dd.mac {font:calc(12.5px * var(--ib-font-scale)) ui-monospace,Consolas,monospace}
  .network tr.entry {cursor:pointer}
  .network tr.entry:is(:hover,[data-selected],[data-open]) {background:var(--secondary-background-color,#8882)}
  .network .identity {display:flex;align-items:center;gap:7px;width:100%;padding:0;--mdc-icon-size:17px}
  .identity span {overflow:hidden;text-overflow:ellipsis}
  .identity svg,.identity ha-icon {flex:none}
  .network .values {white-space:normal;padding:12px 20px}
  .values dl {margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr));gap:12px}
  .values dt {color:var(--secondary-text-color);font-size:calc(12px * var(--ib-font-scale))}
  .values dd {margin:3px 0;overflow-wrap:anywhere;width:auto}
  .values p {margin:8px 0 0;overflow-wrap:anywhere}
  @container(max-width:850px){.network tr>.hostname {display:none}}
  @container(max-width:700px){.network tr>.ap {display:none}}
  @container(max-width:570px){.network tr>.floor {display:none}}
  @container(max-width:480px){.network tr>.connection {display:none}.network th.device {width:auto}
    .tools{padding:8px;gap:5px}.tools input[type=search]{flex-basis:100%}.network th.ip{width:calc(16px + 118px * var(--ib-font-scale))}}
  @container(max-width:900px){.network tr>:is(.mac,.type,.parent,.integration){display:none}}
`;
const headers = { device: 'Device', ip: 'IP address', hostname: 'Hostname', connection: 'Connection', ap: 'Access point',
    floor: 'Floor', mac: 'MAC', type: 'Type', parent: 'Parent', integration: 'Integration' };
const columns = Object.keys(headers);
const defaults = ['device', 'ip', 'hostname', 'connection', 'ap', 'floor'];
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
class NetworkTable {
    update;
    search = '';
    filter = '';
    sort = 'ip';
    order = 1;
    expanded = new Set();
    visible = new Set(defaults);
    key = '';
    constructor(update) {
        this.update = update;
    }
    load(key) {
        this.key = key ? `${key}:columns` : '';
        this.visible = new Set(defaults);
        try {
            const saved = this.key && JSON.parse(localStorage.getItem(this.key) ?? 'null');
            if (Array.isArray(saved))
                this.visible = new Set(columns.filter(k => k === 'device' || saved.includes(k)));
        }
        catch { /* Browser storage is optional. */ }
    }
    save() {
        try {
            if (this.key)
                localStorage.setItem(this.key, JSON.stringify([...this.visible]));
        }
        catch { /* Session only. */ }
        this.update();
    }
    render(model, t) {
        const shown = columns.filter(k => this.visible.has(k) && (k !== 'ip' || model.show_address));
        const query = this.search.trim().toLowerCase();
        const rows = model.devices.map(d => {
            const name = (key) => key ? model.byId.get(key)?.name ?? model.groups.find(g => g.id === key)?.name ?? key : '';
            const fields = {
                device: d.name, ip: model.show_address ? d.ip ?? '' : '', hostname: d.hostname ?? '', mac: d.mac ?? '', type: t(d.type),
                connection: d.config.parent ? t('Virtual') : d.wireless ? 'WLAN' : 'LAN', ap: name(d.ap),
                floor: model.floors.find(f => f.id === d.floor)?.label ?? '', parent: name(d.parent),
                integration: [...new Set([...d.config.sources.map(s => integrations[s.integration]), ...d.out.links.map(l => integrations[l.integration])])].join(', ')
            };
            return { d, fields };
        }).filter(({ d, fields }) => (!this.filter || d.status === this.filter || fields.connection === this.filter) &&
            [...Object.values(fields), t(d.status)].join(' ').toLowerCase().includes(query));
        rows.sort((a, b) => {
            const x = a.fields[this.sort], y = b.fields[this.sort];
            return Number(!x) - Number(!y) || this.order * collator.compare(x, y) || collator.compare(a.d.name, b.d.name);
        });
        const toggle = (id) => { if (!this.expanded.delete(id))
            this.expanded.add(id); this.update(); };
        return b `<ha-card><div class="network">
      <div class="tools">
        <input type="search" aria-label=${t('Search')} placeholder=${t('Search')} .value=${this.search}
          @input=${(e) => { this.search = e.target.value; this.update(); }}>
        <select aria-label="Filter" @change=${(e) => { this.filter = e.target.value; this.update(); }}>
          ${['', 'online', 'warning', 'offline', 'unknown', 'LAN', 'WLAN', t('Virtual')].map(v => b `<option value=${v} .selected=${this.filter === v}>${t(v || 'All')}</option>`)}</select>
        <details @keydown=${(e) => { if (e.key === 'Escape')
            e.currentTarget.open = false; }}>
          <summary>${t('Columns')}</summary><div class="columns">
          ${columns.map(k => b `<label><input type="checkbox" .checked=${this.visible.has(k)}
            ?disabled=${k === 'device' || (k === 'ip' && !model.show_address)} @change=${() => {
            if (!this.visible.delete(k))
                this.visible.add(k);
            this.save();
        }}>${t(headers[k])}</label>`)}
          <button @click=${() => { this.visible = new Set(defaults); this.save(); }}>${t('Reset')}</button></div>
        </details>
      </div>
      <div class="scroll"><table><thead><tr>${shown.map(k => b `<th scope="col" class=${k}
        aria-sort=${this.sort !== k ? 'none' : this.order === 1 ? 'ascending' : 'descending'}><button @click=${() => {
            this.order = this.sort === k ? -this.order : 1;
            this.sort = k;
            this.update();
        }}>${t(headers[k])}${this.sort === k ? this.order === 1 ? ' ↑' : ' ↓' : ''}</button></th>`)}</tr></thead>
      <tbody>${rows.map(({ d, fields }) => {
            const open = this.expanded.has(d.id);
            return b `<tr class="entry" data-edit=${`device/${d.id}`} ?data-open=${open} @click=${() => toggle(d.id)}>
          <td class="device"><button class="identity" aria-expanded=${open} title=${d.name}>
            <svg width="12" height="12" role="img" aria-label=${t(d.status)}><circle cx="6" cy="6" r="5" class=${`status-dot ${d.status}`}><title>${t(d.status)}</title></circle></svg>
            <ha-icon .icon=${d.icon ?? icons[d.type] ?? 'mdi:devices'}></ha-icon><span>${d.name}</span>${d.out.warnings.length ? '⚠' : ''}</button></td>
          ${shown.slice(1).map(k => b `<td class=${k} title=${fields[k]}>${fields[k] || '—'}</td>`)}</tr>
          ${open ? b `<tr><td class="values" colspan=${shown.length}>
            <dl>${columns.map(k => fields[k] ? b `<div><dt>${t(headers[k])}</dt><dd class=${k}>${fields[k]}</dd></div>` : A)}</dl>
            ${d.readings.map(r => b `<p data-edit=${`device/${d.id}`} data-metric=${r.key}>${r.text}</p>`)}
            ${d.out.warnings.map(w => b `<p>⚠ ${t(w)}</p>`)}</td></tr>` : A}`;
        })}</tbody></table></div>
    </div></ha-card>`;
    }
}

const zoomStyles = i$7 `
  .board {display:flex;flex-direction:column;flex:1;min-height:0;min-width:0}
  .board:is(:fullscreen,.expanded) {
    position:fixed;inset:0;width:100%;height:100%;box-sizing:border-box;margin:0;border:none;
    background:var(--card-background-color,#fff);color:var(--primary-text-color);z-index:9999;
    padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)
  }
  .scene[data-diagram] {position:relative;overflow:hidden;touch-action:pan-x pan-y;user-select:none}
  .scene[data-zoomed] {touch-action:none;cursor:grab}
  .scene[data-zoomed]:active {cursor:grabbing}
  .scene[data-diagram] ha-card>svg {transform-origin:0 0;transform:var(--ib-transform,none)}
  .zoom {position:absolute;bottom:8px;right:8px;display:flex;flex-direction:column;border-radius:10px;
    background:var(--card-background-color,#fff);box-shadow:0 1px 5px #0004;opacity:.82}
  .zoom:hover,.zoom:focus-within {opacity:1}
  .zoom button {cursor:pointer;border:none;background:none;color:inherit;width:36px;height:36px;--mdc-icon-size:19px}
  .zoom button:disabled {opacity:.35;cursor:default}
  nav .zoom {position:static;flex-direction:row;box-shadow:none;background:none}
  nav .zoom button {padding:4px;width:30px}
`;
const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
const controls = [['Zoom in', 'plus', 1.25], ['Zoom out', 'minus', .8], ['Reset zoom', 'fit-to-screen-outline', 0]];
// Keep offsets relative to the SVG viewport so resizing and fullscreen preserve the focus.
class DiagramZoom {
    update;
    scale = 1;
    x = 0;
    y = 0;
    last;
    tap;
    moved = false;
    viewport;
    constructor(update) {
        this.update = update;
    }
    get zoomed() { return this.scale > 1; }
    paint() {
        this.viewport?.style.setProperty('--ib-transform', this.zoomed ?
            `translate(${this.x * 100}%,${this.y * 100}%) scale(${this.scale})` : 'none');
    }
    change(factor, from = { x: .5, y: .5 }, to = from) {
        const prev = this.scale;
        this.scale = factor ? clamp(prev * factor, 1, 4) : 1;
        this.x = clamp(to.x - (from.x - this.x) * this.scale / prev, 1 - this.scale, 0);
        this.y = clamp(to.y - (from.y - this.y) * this.scale / prev, 1 - this.scale, 0);
        this.paint();
        if (prev !== this.scale && [prev, this.scale].some(n => n === 1 || n === 4))
            this.update();
    }
    point(x, y, distance = 0) {
        const rect = this.viewport.getBoundingClientRect();
        return { x: (x - rect.left) / rect.width, y: (y - rect.top) / rect.height, distance };
    }
    touch(e) {
        const [a, b] = e.touches;
        return b ? this.point((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)) : this.point(a.clientX, a.clientY);
    }
    start = (e) => {
        this.moved = e.touches.length > 1;
        this.last = this.touch(e);
        if (this.moved && e.cancelable)
            e.preventDefault();
    };
    move = (e) => {
        if (!this.last)
            return;
        this.moved = true;
        if (!this.zoomed && e.touches.length === 1)
            return;
        if (e.cancelable)
            e.preventDefault();
        const next = this.touch(e);
        this.change(next.distance && this.last.distance ? next.distance / this.last.distance : 1, this.last, next);
        this.last = next;
    };
    end = (e) => {
        this.last = e.touches.length ? this.touch(e) : undefined;
        const a = e.changedTouches[0];
        if (this.moved || e.type === 'touchcancel') {
            this.tap = undefined;
            return;
        }
        if (this.tap && e.timeStamp - this.tap.time < 320 && Math.hypot(a.clientX - this.tap.x, a.clientY - this.tap.y) < 26) {
            if (e.cancelable)
                e.preventDefault();
            this.change(this.zoomed ? 0 : 2, this.point(a.clientX, a.clientY));
            this.tap = undefined;
        }
        else
            this.tap = { x: a.clientX, y: a.clientY, time: e.timeStamp };
    };
    wheel = (e) => {
        if (!e.ctrlKey)
            return;
        e.preventDefault();
        this.change(Math.exp(-e.deltaY * (e.deltaMode ? .04 : .002)), this.point(e.clientX, e.clientY));
    };
    down = (e) => {
        if (e.pointerType === 'touch' || e.button !== 0)
            return;
        this.moved = false;
        if (this.zoomed)
            this.last = this.point(e.clientX, e.clientY);
    };
    drag = (e) => {
        if (e.pointerType === 'touch' || !this.last || !(e.buttons & 1) || !this.zoomed)
            return;
        const next = this.point(e.clientX, e.clientY);
        if (!this.moved) {
            if (Math.hypot(next.x - this.last.x, next.y - this.last.y) < .005)
                return;
            this.viewport.setPointerCapture(e.pointerId);
            this.moved = true;
        }
        this.change(1, this.last, next);
        this.last = next;
    };
    listeners;
    attach(viewport) {
        if (this.viewport === viewport)
            return;
        this.listeners?.abort();
        this.viewport = viewport;
        this.last = undefined;
        this.tap = undefined;
        this.moved = false;
        if (!viewport)
            return;
        this.paint();
        this.listeners = new AbortController();
        const options = { signal: this.listeners.signal, passive: false };
        viewport.addEventListener('wheel', this.wheel, options);
        viewport.addEventListener('touchstart', this.start, options);
        viewport.addEventListener('touchmove', this.move, options);
        viewport.addEventListener('touchend', this.end, options);
        viewport.addEventListener('touchcancel', this.end, options);
        viewport.addEventListener('pointerdown', this.down, options);
        viewport.addEventListener('pointermove', this.drag, options);
        viewport.addEventListener('pointerup', e => { if (e.pointerType !== 'touch')
            this.last = undefined; }, options);
        viewport.addEventListener('click', e => { if (this.moved)
            e.stopImmediatePropagation(); }, { ...options, capture: true });
    }
    render(t) {
        return b `<div class="zoom">${controls.map(([label, icon, factor]) => b `
      <button type="button" title=${t(label)} aria-label=${t(label)}
        ?disabled=${factor > 1 ? this.scale === 4 : !this.zoomed}
        @click=${() => this.change(factor)}><ha-icon .icon=${'mdi:' + icon}></ha-icon></button>`)}</div>`;
    }
}

/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const {I:t}=j,i$1=o=>o,s=()=>document.createComment(""),v=(o,n,e)=>{const l=o._$AA.parentNode,d=void 0===n?o._$AB:n._$AA;if(void 0===e){const i=l.insertBefore(s(),d),n=l.insertBefore(s(),d);e=new t(i,n,o,o.options);}else {const t=e._$AB.nextSibling,n=e._$AM,c=n!==o;if(c){let t;e._$AQ?.(o),e._$AM=o,void 0!==e._$AP&&(t=o._$AU)!==n._$AU&&e._$AP(t);}if(t!==d||c){let o=e._$AA;for(;o!==t;){const t=i$1(o).nextSibling;i$1(l).insertBefore(o,d),o=t;}}}return e},u$1=(o,t,i=o)=>(o._$AI(t,i),o),m={},p=(o,t=m)=>o._$AH=t,M=o=>o._$AH,h=o=>{o._$AR(),o._$AA.remove();};

/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const i=e(class extends i$3{constructor(){super(...arguments),this.key=A;}render(r,t){return this.key=r,t}update(r,[t,e]){return t!==this.key&&(p(r),this.key=t),e}});

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const u=(e,s,t)=>{const r=new Map;for(let l=s;l<=t;l++)r.set(e[l],l);return r},c=e(class extends i$3{constructor(e){if(super(e),e.type!==t$1.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,s,t){let r;void 0===t?t=s:void 0!==s&&(r=s);const l=[],o=[];let i=0;for(const s of e)l[i]=r?r(s,i):i,o[i]=t(s,i),i++;return {values:o,keys:l}}render(e,s,t){return this.dt(e,s,t).values}update(s,[t,r,c]){const d=M(s),{values:p$1,keys:a}=this.dt(t,r,c);if(!Array.isArray(d))return this.ut=a,p$1;const h$1=this.ut??=[],v$1=[];let m,y,x=0,j=d.length-1,k=0,w=p$1.length-1;for(;x<=j&&k<=w;)if(null===d[x])x++;else if(null===d[j])j--;else if(h$1[x]===a[k])v$1[k]=u$1(d[x],p$1[k]),x++,k++;else if(h$1[j]===a[w])v$1[w]=u$1(d[j],p$1[w]),j--,w--;else if(h$1[x]===a[w])v$1[w]=u$1(d[x],p$1[w]),v(s,v$1[w+1],d[x]),x++,w--;else if(h$1[j]===a[k])v$1[k]=u$1(d[j],p$1[k]),v(s,d[x],d[j]),j--,k++;else if(void 0===m&&(m=u(a,k,w),y=u(h$1,x,j)),m.has(h$1[x]))if(m.has(h$1[j])){const e=y.get(a[k]),t=void 0!==e?d[e]:null;if(null===t){const e=v(s,d[x]);u$1(e,p$1[k]),v$1[k]=e;}else v$1[k]=u$1(t,p$1[k]),v(s,d[x],t),d[e]=null;k++;}else h(d[j]),j--;else h(d[x]),x++;for(;k<=w;){const e=v(s,v$1[w+1]);u$1(e,p$1[k]),v$1[k++]=e;}for(;x<=j;){const e=d[x++];null!==e&&h(e);}return this.ut=a,p(s,v$1),E}});

const record = (v) => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const items = (v) => Array.isArray(v) ? v : [];
const str = (v) => typeof v === 'string' || typeof v === 'number' ? String(v) : '';
function at(root, path) {
    let value = root;
    for (const key of path)
        value = Array.isArray(value) ? value[Number(key)] : record(value)[key];
    return value;
}
function write(root, path, value) {
    let parent = root;
    for (const [i, key] of path.slice(0, -1).entries()) {
        let child = Array.isArray(parent) ? parent[Number(key)] : Object.hasOwn(parent, key) ? parent[key] : undefined;
        if (!child || typeof child !== 'object') {
            child = typeof child === 'string' ? (path[i - 1] === 'floors' ? { id: child } : { entity: child }) : typeof path[i + 1] === 'number' ? [] : {};
            Object.defineProperty(parent, key, { value: child, enumerable: true, writable: true, configurable: true });
        }
        parent = child;
    }
    const key = path.at(-1);
    if (value !== undefined)
        Object.defineProperty(parent, key, { value, enumerable: true, writable: true, configurable: true });
    else if (Array.isArray(parent))
        parent.splice(Number(key), 1);
    else
        delete parent[key];
}
function simplify(input, defaults = true, empty = true) {
    const copy = structuredClone(input);
    const original = JSON.stringify(parseCard(copy));
    function visit(obj) {
        for (const [k, v] of Object.entries(obj)) {
            if (Array.isArray(v))
                v.forEach(x => visit(record(x)));
            else if (v && typeof v === 'object')
                visit(v);
            if (v && typeof v === 'object' && Object.keys(v).length)
                continue;
            if (v && typeof v === 'object') {
                if (!empty)
                    continue;
            }
            else if (!defaults || !['automatic', 'auto_links', 'auto_place', 'manual_name', 'animations', 'show_connections', 'show_address', 'show_subnet', 'show_offline_wlan', 'enabled', 'invert', 'poe',
                'default_view', 'font_scale', 'fritz_timeout', 'lan_width', 'wlan_width', 'wlan_columns', 'max_wlan_columns', 'placement'].includes(k))
                continue;
            delete obj[k];
            try {
                if (JSON.stringify(parseCard(copy)) === original)
                    continue;
            }
            catch { /* Required field. */ }
            obj[k] = v;
        }
    }
    for (const k of ['general', 'appearance', 'local', 'global']) {
        const section = record(copy[k]);
        visit(section);
        if (empty && !Object.keys(section).length)
            delete copy[k];
    }
    items(copy.devices).forEach(d => visit(record(d)));
    return copy;
}
function nextId(data, prefix) {
    const used = new Set([...items(data.devices), ...items(record(data.local).groups), ...items(record(data.local).floors)].map(x => record(x).id ?? x));
    let i = 1;
    while (used.has(prefix + i))
        i++;
    return prefix + i;
}
// Keep logical children when removing a parent. Inherit its placement where possible.
function removeDevice(input, index) {
    const data = structuredClone(input), devices = items(data.devices);
    const [removed] = devices.splice(index, 1), device = record(removed), id = device.id;
    const local = record(data.local);
    if (record(local.wan).router === id)
        delete local.wan;
    for (const view of [local, record(data.global)]) {
        if (view.connections)
            view.connections = items(view.connections).filter(x => record(x).from !== id && record(x).to !== id);
    }
    for (const child of devices.map(record)) {
        const l = record(child.local), g = record(child.global);
        if (l.ap === id)
            delete l.ap;
        for (const [k, v] of Object.entries(record(l.ap_map)))
            if (v === id)
                delete record(l.ap_map)[k];
        if (g.placement === 'parent' && (g.parent ?? child.parent) === id) {
            const owner = record(device.global), parent = owner.parent ?? device.parent;
            if (owner.placement === 'parent' && parent)
                g.parent = parent;
            else {
                delete g.parent;
                g.placement = owner.placement === 'server' ? 'server' : owner.placement === 'location' ? 'location' : 'home';
            }
        }
        if (child.parent !== id)
            continue;
        if (device.parent)
            child.parent = device.parent;
        else
            delete child.parent;
        if (child.local && !device.parent) {
            const p = record(device.local);
            if (p.group)
                child.local = { group: p.group };
            else if (p.floor)
                child.local = { floor: p.floor };
            else
                delete child.local;
        }
    }
    return data;
}

class Controls {
    data;
    ha;
    t;
    set;
    registry;
    constructor(data, ha, t, set, registry) {
        this.data = data;
        this.ha = ha;
        this.t = t;
        this.set = set;
        this.registry = registry;
    }
    input(path, label, type = 'text', onChange) {
        const parent = path.at(-1) === 'label' && path.includes('metrics') ? at(this.data, path.slice(0, -1)) : undefined;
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
        const id = this.registry.bind({ entity: str(obj.entity), registry_id: str(obj.registry_id) }).entity || str(obj.entity), attribute = str(obj.attribute);
        const binding = { entity: id, attribute: attribute || undefined };
        const reading = kind === 'metric' ? metricValue(binding, this.ha.states) : value(binding, this.ha.states);
        const update = (key, v) => {
            const next = { ...obj };
            if (key === 'entity') {
                const stable = v && this.registry.entities.get(v)?.id;
                if (stable)
                    next.registry_id = stable;
                else
                    delete next.registry_id;
            }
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
        const deviceStatus = path.at(-2) === 'overrides' && path.at(-1) === 'status';
        const ups = deviceStatus && automatic && at(this.data, ['devices', path[1], 'type']) === 'ups' ? upsStatus(reading) : undefined;
        const warning = deviceStatus && ((!!reading && items(obj.warning).includes(reading)) || ups === 'warning');
        const online = ups && ups !== 'unknown' ? (ups !== 'offline') !== (obj.invert === true) : kind === 'mapping' ? mapped({ ...binding, automatic, invert: obj.invert === true, online: items(obj.online).map(str), offline: items(obj.offline).map(str) }, this.ha.states) : undefined;
        const suggestion = kind === 'metric' ? metricLabel(id) : undefined;
        const fields = b `
      ${this.entity(id, 'Entity', v => {
            if (!v && kind !== 'metric')
                this.set(path, undefined);
            else
                update('entity', v);
        })}
      ${id ? this.pick('Attribute', attribute, attrs.map(a => [a, a]), v => update('attribute', v)) : A}
      ${id ? b `<small>${this.t('Current value')}: ${reading ?? '—'}</small>` : A}
      ${kind === 'mapping' && !inline ? b `<p>${this.t('Status preview')}: ${warning ? '🟡 ' + this.t('warning') : online === undefined ? this.t('Unknown') : online ? '🟢 Online' : '🔴 Offline'}</p>` : A}
      ${kind === 'mapping' && id ? b `${this.toggle([...path, 'invert'], 'Invert status', false)}
        <details><summary>${this.t('Manual values')} · ${this.t(automatic ? 'Automatic' : 'Manual')}</summary>
        ${!automatic || obj.warning ? b `<button @click=${() => {
            const next = { ...obj };
            delete next.online;
            delete next.offline;
            delete next.warning;
            this.set(path, next);
        }}>${this.t('Automatic')}</button>` : A}
        ${this.values([...path, 'online'], 'Online values', reading)}${deviceStatus ? this.values([...path, 'warning'], 'Warning values', reading) : A}${this.values([...path, 'offline'], 'Offline values', reading)}</details>` : A}
      ${suggestion && !obj.label ? b `<button @click=${() => update('label', this.t(suggestion))}>${this.t('Label')}: ${this.t(suggestion)}</button>` : A}
      ${extras ?? A}
      ${raw !== undefined ? b `<button @click=${() => this.set(path, undefined)}>${this.t('Remove')}</button>` : A}`;
        if (inline)
            return fields;
        return b `<details><summary>${this.t(label)} <small>${id}</small>
      ${warning ? b `<span class="warn-dot">●</span>` : online === undefined ? A : b `<span class=${online ? 'online' : 'offline'}>●</span>`}</summary>${fields}</details>`;
    }
}

const scopes = ['Local', 'Global', 'Both'];
function scope(d) {
    return scopes.find(x => x.toLowerCase() === d.scope) ?? (d.global ? d.local ? 'Both' : 'Global' : 'Local');
}
function allowed(d, mode) {
    return scope(d) === 'Both' || scope(d).toLowerCase() === mode;
}
const applications = {
    technitiumdns: 'Technitium DNS', hassio: 'Home Assistant', omv: 'OpenMediaVault', wlan: 'UniFi Controller', portainer: 'Docker (Portainer)'
};
const clients = ['fritz', 'unifi'];
const mobile = ['unifi', 'mobile_app', 'fritz'];
const camera = ['reolink', ...clients];
const guest = ['proxmoxve', 'fritz'];
const presets = {
    tahoma: ['overkiz', 'fritz'],
    router: ['fritz'], switch: ['fritz'], ups: ['nut', 'fritz'], server: [...guest, 'portainer'], nas: ['asustor', 'fritz'],
    docker: ['portainer', 'fritz'], 'docker-stack': ['portainer'], 'docker-container': ['portainer'],
    'access-point': ['unifi', 'fritz'], camera, doorbell: camera, speaker: ['alexa_devices', ...clients],
    phone: mobile, laptop: mobile, desktop: ['fritz'], television: clients, 'nintendo-switch': clients,
    client: clients, vm: guest, container: guest, service: guest
};
const domainFor = (slot) => slot === 'wlan' ? 'unifi' : slot;
const isGuest = (d) => ['vm', 'container', 'service'].includes(str(d.type));
function slotFor(s) {
    return s.role === 'wlan' ? 'wlan' : str(s.integration);
}
function slots(d, extra = []) {
    const defaults = Object.hasOwn(presets, str(d.type)) ? presets[str(d.type)] : [];
    const suggested = scope(d) === 'Global' ? defaults.filter(s => s !== 'fritz' && s !== 'unifi') : defaults;
    return [...new Set([...suggested, ...items(d.sources).map(s => slotFor(record(s))), ...extra])];
}
function sourceFor(slot, id) {
    return slot === 'wlan' ? { integration: 'unifi', role: 'wlan', device_id: id } : { integration: slot, device_id: id };
}
function matches(r, device, slot, type) {
    const domain = domainFor(slot);
    if (device.disabled_by || !compatible(r, device, domain))
        return false;
    const entries = r.entries(device.id, domain);
    const has = (key) => entries.some(e => e.translation_key === key);
    const tracker = entries.some(e => e.entity_id.startsWith('device_tracker.'));
    if (slot === 'portainer')
        return dockerType(r, device) === (type.startsWith('docker-') ? type : 'docker');
    if (slot === 'overkiz' && type === 'tahoma')
        return !device.via_device_id && !device.parent_device_id &&
            !device.identifiers?.some(([domain, id]) => domain === 'overkiz' && id.includes('://'));
    if (slot === 'wlan')
        return has('wlan_clients');
    if (slot === 'unifi')
        return type === 'access-point' ? has('device_state') || has('device_clients') || tracker : tracker;
    if (slot === 'fritz')
        return type === 'router' ? has('is_connected') || has('external_ip') || !tracker : tracker;
    if (slot === 'proxmoxve') {
        const child = childType(device);
        if (type === 'vm' || type === 'container')
            return child === type;
        return device.model !== 'Storage' && (type !== 'server' || !child);
    }
    if (slot === 'omv')
        return !has('disk_free_percent') && !has('filesystem_free_percent');
    if (slot === 'alexa_devices')
        return entries.some(e => e.entity_id.startsWith('media_player.'));
    return true;
}

const options = (values, t = (v) => v) => values.map(v => [v, t(v)]);
function refs(data, path, except) {
    return items(at(data, path)).map(x => typeof x === 'string' ? { id: x } : record(x)).filter(x => x.id && x.id !== except)
        .map(x => [str(x.id), str(x.name) || str(x.id)]);
}
function dockerChildren(c, id) {
    const r = c.registry;
    const containers = r.children(id, 'portainer').flatMap(x => dockerType(r, x) === 'docker-stack' ? r.children(x.id, 'portainer') : [x]);
    return [...new Set(containers)].filter(x => dockerType(r, x) === 'docker-container');
}
function dockerImports(c$1, tab) {
    const { data, registry: r, t } = c$1;
    const owners = new Map();
    for (const d of items(data.devices).map(record)) {
        for (const s of items(d.sources).map(record))
            if (s.integration === 'portainer')
                owners.set(str(s.device_id), d);
    }
    const groups = [];
    for (const device of r.devices.values()) {
        if (device.disabled_by)
            continue;
        const type = dockerType(r, device), existing = owners.get(device.id);
        if (type !== 'docker')
            continue;
        if (existing && scope(existing) !== tab)
            continue;
        const parent = existing ?? { id: nextId(data, 'docker'), id_mode: 'generated', type: 'docker', scope: tab.toLowerCase(),
            sources: [sourceFor('portainer', device.id)] };
        const title = `${t(type)} · ${deviceName(device)}`;
        const group = importList(c$1, dockerChildren(c$1, device.id), parent, false, { title, create: !existing });
        if (group !== A)
            groups.push({ id: device.id, group });
    }
    return groups.length ? b `<details><summary>${t('Import Docker containers')}</summary>
    ${c(groups, x => x.id, x => x.group)}</details>` : A;
}
function importList(c$1, candidates, parent, both = false, portainer) {
    const { data, t, registry: r } = c$1;
    const devices = items(data.devices);
    const used = new Set(devices.flatMap(d => items(record(d).sources).map(s => record(s).device_id)));
    const available = candidates.filter(d => !used.has(d.id) && !d.disabled_by);
    if (portainer)
        available.sort((a, b) => deviceName(a).localeCompare(deviceName(b)));
    if (!available.length)
        return A;
    const create = portainer?.create && parent;
    const floors = refs(data, ['local', 'floors']);
    const needsFloor = create && scope(create) !== 'Global';
    if (portainer && !create && !parent?.local && !parent?.global)
        return b `<small>${portainer.title ?? ''} ${t('Place the Docker host before importing containers.')}</small>`;
    const typeOf = (d) => portainer ? dockerType(r, d) : parent ? childType(d) : 'client';
    return b `<details><summary>${portainer?.title ?? t(portainer ? 'Import Docker containers' : parent ? 'Children' : 'Import WLAN devices')} · ${available.length}</summary>
    <form @submit=${(e) => {
        e.preventDefault();
        const form = new FormData(e.target), selected = new Set(form.getAll('selected'));
        if (!selected.size)
            return;
        const list = [...devices];
        let root = parent;
        if (create) {
            root = { ...create };
            if (needsFloor) {
                const floor = form.get('floor');
                if (typeof floor !== 'string' || !floor)
                    return;
                root.local = { floor };
            }
            if (scope(create) !== 'Local')
                root.global = { placement: 'server' };
            list.push(root);
        }
        for (const d of available.filter(d => selected.has(d.id))) {
            const type = typeOf(d), owner = root;
            const child = { id: nextId({ ...data, devices: list }, type), id_mode: 'generated', type, sources: [{ integration: portainer ? 'portainer' : parent ? 'proxmoxve' : 'unifi', device_id: d.id }] };
            if (owner) {
                child.scope = scope(owner).toLowerCase();
                if (owner.local) {
                    child.parent = owner.id;
                    child.local = { placement: 'parent' };
                }
                if (owner.global)
                    child.global = { placement: 'parent', parent: owner.id };
            }
            else {
                child.scope = both ? 'both' : 'local';
                child.local = { connection: 'wlan', placement: 'automatic' };
            }
            list.push(child);
        }
        e.target.reset();
        c$1.set(['devices'], list);
    }}>
      ${create ? b `<small>${t('The Docker host will also be added.')}</small>` : A}
      ${needsFloor ? floors.length ? b `<label>${t('Floor')}<select name="floor" required>
        ${floors.map(([id, label]) => b `<option value=${id}>${label}</option>`)}</select></label>` :
        b `<p>${t('Create a floor in Local first.')}</p>` : A}
      <button type="button" @click=${(e) => {
        const inputs = e.currentTarget.form.querySelectorAll('input');
        const checked = [...inputs].some(x => !x.checked);
        inputs.forEach(x => x.checked = checked);
    }}>${t('Select all')} / ${t('Clear selection')}</button>
      <div class="scroll batch">${c(available, d => d.id, d => b `<label class="check"><input name="selected" type="checkbox" value=${d.id}>
        ${deviceName(d)} · ${parent ? t(typeOf(d)) : r.entries(d.id, 'unifi').find(e => e.entity_id.startsWith('device_tracker.'))?.entity_id}</label>`)}</div>
      <button type="submit" ?disabled=${needsFloor && !floors.length}>${t('Import selection')}</button>
    </form></details>`;
}
function placementOptions(c, i, mode) {
    const { data, t, set } = c, p = ['devices', i, mode], d = record(items(data.devices)[i]), v = record(d[mode]);
    const local = mode === 'local';
    const pick = (key, label, opts) => c.pick(label, str(v[key]), opts, x => {
        if (x && (key === 'floor' || key === 'group')) {
            const next = { ...v, [key]: x };
            delete next[key === 'group' ? 'floor' : 'group'];
            set(p, next);
        }
        else
            set([...p, key], x || undefined);
    });
    if (!d[mode] || local && d.parent)
        return A;
    if (local && d.type === 'desktop')
        return b `<small>${t('Connection type')}: LAN</small>`;
    const aps = refs(data, ['devices'], str(d.id)).filter(([id]) => items(data.devices).some(x => record(x).type === 'access-point' && record(x).local && record(x).id === id));
    return local ? b `
    ${v.placement === 'automatic' ? pick('floor', 'Fallback floor', refs(data, ['local', 'floors'])) : pick('connection', 'Connection type', [['lan', 'LAN'], ['wlan', 'WLAN']])}
    ${v.connection === 'lan' || d.type === 'access-point' ? A : b `${pick('ap', 'Access point', aps)}
    <details><summary>${t('Manual AP mappings')}</summary>
      ${Object.keys(record(v.ap_map)).map(k => c.pick(k, str(record(v.ap_map)[k]), aps, x => set([...p, 'ap_map', k], x || undefined)))}
      <label>AP MAC / ID<input @change=${(e) => {
        const el = e.target;
        if (aps.length && el.value.trim())
            set([...p, 'ap_map', el.value.trim()], aps[0][0]);
        el.value = '';
    }}></label></details>`}` : b `
    ${c.input([...p, 'subnet'], 'Subnet')}${c.values([...p, 'summary'], 'Summary')}
    ${c.source([...p, 'containers'], 'Containers', 'containers', b `${c.input([...p, 'containers', 'name_key'], 'Name key')}${c.input([...p, 'containers', 'domain_key'], 'Domain key')}`)}`;
}
function sourceFields(c, i, d, live, extra, prepare) {
    const { t, set, registry: r } = c, p = ['devices', i, 'sources'];
    // Match the adapter's implicit WLAN role for existing schema 2 configurations.
    const sources = items(d.sources).map(record).map(s => s.integration === 'unifi' && !s.role &&
        r.entries(str(s.device_id), 'unifi').some(e => e.translation_key === 'wlan_clients') ? { ...s, role: 'wlan' } : s);
    const device = { ...d, sources };
    const guest = isGuest(d);
    const label = (slot) => slot === 'wlan' ? 'UniFi Network · WLAN' : integrations[slot];
    const app = (slot) => Object.hasOwn(applications, slot);
    const current = slots(device, extra).find(app);
    const links = live?.out.links ?? [];
    const fields = slots(device, [...extra, ...links.map(x => x.integration)]).filter(slot => slot !== 'unifi' || live?.out.suggested !== 'poe' || extra.includes(slot) || sources.some(s => slotFor(s) === slot));
    const other = [...Object.keys(integrations), 'wlan'].filter(s => !fields.includes(s) && !(guest && app(s)));
    const picker = (list) => list.map(x => [x.id, `${deviceName(x)} (${x.id.slice(-6)})`]);
    const entityTypes = { fritz: 'device_tracker', unifi: 'device_tracker', mobile_app: 'device_tracker', alexa_devices: 'media_player', hassio: 'update' };
    const overrides = sources.map((s, j) => {
        const slot = slotFor(s), type = entityTypes[slot];
        if (!type)
            return A;
        const entities = r.entries(str(s.device_id), domainFor(slot)).filter(e => !e.disabled_by && e.entity_id.startsWith(type + '.'));
        if (entities.length < 2 && !s.entity)
            return A;
        return c.pick(`${label(slot)} · ${t('Entity')}`, str(record(s.entity).entity ?? s.entity), options(entities.map(e => e.entity_id)), x => set([...p, j, 'entity'], x ? { entity: x, registry_id: r.entities.get(x)?.id } : undefined));
    });
    const manualOnly = (slot) => scope(d) === 'Global' && (slot === 'fritz' || slot === 'unifi');
    const selectors = fields.filter(slot => !links.some(x => x.integration === slot));
    const selector = (slot) => {
        const j = sources.findIndex(s => slotFor(s) === slot), s = sources[j] ?? {}, path = [...p, j];
        const id = str(s.device_id);
        const devices = [...r.devices.values()].filter(x => matches(r, x, slot, str(d.type)) || x.id === id);
        const title = slot === 'proxmoxve' && guest ? `${label(slot)} · ${t(str(d.type))}` : label(slot);
        return b `<div>
        ${c.pick(title, id, picker(devices), x => {
            if (!x) {
                if (j >= 0)
                    set(path);
                return;
            }
            const next = sourceFor(slot, x);
            if (s.role)
                next.role = s.role;
            if (j < 0)
                set(p, [...sources, next]);
            else
                set(path, next);
        })}
        ${links.filter(x => x.sourceIndex === j).map(x => b `<div class="linked-source">
          <small>${label(x.integration)}</small>${deviceName(x.device)}</div>`)}
        ${j >= 0 && slot === 'omv' ? c.pick('Drive', str(s.drive_id), picker(drives(r, id)), x => set([...path, 'drive_id'], x || undefined)) : A}
        ${id && slot === 'proxmoxve' ? importList(c, r.children(id, slot).filter(x => childType(x)), d) : A}
        ${id && slot === 'portainer' && d.type !== 'docker-stack' ? importList(c, dockerChildren(c, id), d, false, {}) : A}
        ${j < 0 && extra.includes(slot) && !app(slot) ? b `<button @click=${() => prepare(extra.filter(x => x !== slot))}>${t('Remove')}</button>` : A}
      </div>`;
    };
    const main = b `<h3>${t('Data sources')}</h3>
    ${guest ? c.pick('Application', current ?? '', [['', t('None')], ...Object.entries(applications)], x => {
        const rest = extra.filter(s => s !== current);
        prepare(x ? [...rest, x] : rest);
        if (current && sources.some(s => slotFor(s) === current))
            set(p, sources.filter(s => slotFor(s) !== current));
    }, false) : A}
    ${selectors.filter(s => !manualOnly(s)).map(selector)}`;
    const manual = b `${selectors.filter(manualOnly).map(selector)}${overrides}
    ${other.length ? b `<details><summary>+ ${t('Add source')}</summary>
      ${other.map(s => b `<button @click=${() => prepare([...extra, s])}>${label(s)}</button>`)}</details>` : A}`;
    return { main, manual };
}
function devicePanel(c, i, live, extra, prepare) {
    const { data, t, set } = c, p = ['devices', i], d = record(at(data, p));
    const o = [...p, 'overrides'], m = [...p, 'metrics'], metrics = record(d.metrics);
    const exclude = items(metrics.exclude);
    const collator = new Intl.Collator(c.ha.language ?? c.ha.locale?.language ?? 'en', { sensitivity: 'base' });
    const types = Object.keys(icons).filter(x => x !== 'docker-stack').sort((a, b) => collator.compare(t(a), t(b)));
    const fields = sourceFields(c, i, d, live, extra, prepare);
    const player = typeof d.media_player === 'string' ? { entity: d.media_player } : record(d.media_player);
    const playerPath = [...p, 'media_player'];
    const playerId = c.registry.bind({ entity: str(player.entity), registry_id: str(player.registry_id) }).entity || str(player.entity);
    const omv = record(record(metrics.overrides)['omv.free']);
    const metricFields = (path) => b `${c.input([...path, 'label'], 'Label')}${c.input([...path, 'unit'], 'Unit')}`;
    const manualKeys = new Set([...live?.out.metrics.map(x => x.key) ?? [], ...Object.keys(record(metrics.overrides)), ...exclude.map(str)]);
    const bandToggle = live?.wireless && d.type !== 'access-point' && !record(metrics.overrides)['wifi.band'];
    if (bandToggle)
        manualKeys.delete('wifi.band');
    return b `<div class="device-heading"><ha-icon .icon=${live?.icon ?? icons[str(d.type)] ?? 'mdi:devices'}></ha-icon>
    <div>${live?.name ?? d.id}<small>${[live?.hostname, live?.ip, live?.mac, live?.status].filter(Boolean).join(' · ')}</small></div></div>
    <div class="grid"><label>ID<input disabled .value=${str(d.id)}></label>
    <label>${t('Name')}<input disabled .value=${live?.name ?? str(d.name ?? d.id)}></label>
    ${c.pick('Type', str(d.type), options(types, t), x => { prepare([]); set([...p, 'type'], x); }, false)}</div>
    ${fields.main}
    ${d.type === 'television' ? b `
      ${c.entity(playerId, 'Media player', id => {
        if (!id) {
            set(playerPath);
            return;
        }
        const next = { ...player, entity: id };
        const stable = c.registry.entities.get(id)?.id;
        if (stable)
            next.registry_id = stable;
        else
            delete next.registry_id;
        set(playerPath, next);
    }, 'media_player')}
      ${playerId ? b `${c.toggle([...playerPath, 'volume'], 'Show volume', false)}
        ${c.toggle([...playerPath, 'title'], 'Show media title', false)}` : A}` : A}
    ${live ? b `<h3>${t('Detected automatically')}</h3>
      ${live.out.mobile || live.config.global?.placement === 'mobile' ? b `<div>${zoneLabel(live, t)}</div>` : A}
      ${[live.out.fritz, live.out.unifi, live.out.suggested, live.ap].filter(Boolean).join(' · ')}
      ${live.readings.map(x => b `<div>${x.text} <small>· ${t(x.key.startsWith('custom.') || record(metrics.overrides)[x.key] ? 'Manual' : 'Automatic')}</small></div>`)}
      ${['ip', 'hostname', 'mac'].map(k => live[k] ? b `<div>${live[k]} <small>· ${t(live.origins[k])}</small></div>` : A)}
      ${live.out.warnings.map(x => b `<div class="warning">${t(x)}</div>`)}` : A}
    <details><summary>${t('Manual overrides')}</summary>
    <details><summary>${t('Device identity')}</summary>
      <label>ID<input .value=${str(d.id)} @input=${(e) => e.target.setCustomValidity('')}
        @change=${(e) => {
        const el = e.target, id = el.value.trim();
        if (id !== d.id && id && (id === 'home' || [...items(data.devices), ...items(record(data.local).groups)].some(x => record(x).id === id))) {
            el.setCustomValidity(t('ID already in use'));
            el.reportValidity();
            el.value = str(d.id);
            return;
        }
        set([...p, 'id'], id || undefined);
    }}></label>
      <small>${t('Automatic')}: ${live?.identityHostname ?? t('Generated ID')}</small>
      <label>${t('Name')}<input .value=${str(d.name)} placeholder=${live?.automaticName ?? str(d.id)}
        @change=${(e) => set([...p, 'name'], e.target.value.trim() || undefined)}></label>
      <small>${t('Automatic')}: ${live?.automaticName ?? d.id}</small>
      <div><button @click=${() => set([...p, 'id'], undefined)}>${t('Restore automatic ID')}</button>
      <button @click=${() => set([...p, 'name'], undefined)}>${t('Restore automatic name')}</button></div>
    </details>
    ${fields.manual}
    ${live?.out.omvChoices ? c.pick('OMV · File system', str(omv.entity), options(live.out.omvChoices), x => {
        const next = { ...omv };
        if (x) {
            next.entity = x;
            next.registry_id = c.registry.entities.get(x)?.id;
        }
        else {
            delete next.entity;
            delete next.registry_id;
        }
        set([...m, 'overrides', 'omv.free'], Object.keys(next).length ? next : undefined);
    }) : A}
    <details><summary>${t('Metrics')} · ${live?.readings.length ?? 0}</summary>
      ${c.toggle([...m, 'automatic'], 'Automatic metrics')}
      ${bandToggle ? b `<label class="check">
        <input type="checkbox" .checked=${!exclude.includes('wifi.band')}
          @change=${() => set([...m, 'exclude'], exclude.includes('wifi.band') ? exclude.filter(k => k !== 'wifi.band') : [...exclude, 'wifi.band'])}>${t('WLAN band')}</label>` : A}
      ${[...manualKeys].map(k => {
        const path = [...m, 'overrides', k], automatic = live?.out.metrics.find(x => x.key === k);
        return b `<details data-key=${k}><summary>${automatic?.label ?? k} · ${exclude.includes(k) ? '—' : live?.readings.find(x => x.key === k)?.text ?? k}</summary>
        <small>${k} · ${automatic?.entity}</small>
        <label class="check"><input type="checkbox" .checked=${!exclude.includes(k)}
          @change=${() => set([...m, 'exclude'], exclude.includes(k) ? exclude.filter(x => x !== k) : [...exclude, k])}>${t('Show')}</label>
        ${c.source(path, 'Entity', 'metric', metricFields(path), true)}</details>`;
    })}
      ${items(metrics.custom).map((_, j) => {
        const path = [...m, 'custom', j], key = `custom.${j}`;
        return b `<details data-key=${key}><summary>${t('Manual')} · ${live?.readings.find(x => x.key === key)?.text ?? j + 1}</summary>
          ${c.source(path, 'Manual', 'metric', metricFields(path), true)}</details>`;
    })}
      <button @click=${() => set([...m, 'custom'], [...items(metrics.custom), {}])}>+ ${t('Add metric')}</button></details>
    <details><summary>${t('Network settings')}</summary>
      ${['ip', 'hostname', 'mac', 'domain', 'external_ip'].map(k => c.input([...o, k], k))}
      ${c.values([...o, 'macs'], 'Additional MAC addresses')}
      ${['ip_entity', 'hostname_entity', 'mac_entity', 'ap_entity', 'external_ip_entity', 'network', 'download', 'upload'].map(k => c.source([...o, k], k, 'source', ['download', 'upload'].includes(k) ? c.input([...o, k, 'unit'], 'Unit') : undefined))}
    </details>
    <details><summary>Status</summary>
      ${['status', 'internet', 'presence', 'network_status'].map((k, j) => c.source([...o, k], ['Status', 'Internet', 'Presence', 'Network presence'][j], 'mapping'))}
    </details></details>`;
}

const unplaced = 'unplaced';
function position(d, mode) {
    if (!d[mode])
        return unplaced;
    const p = record(d[mode]);
    if (mode === 'global')
        return p.placement === 'parent' ? `parent:${p.parent ?? d.parent}` : str(p.placement) || 'home';
    if (d.parent)
        return `parent:${d.parent}`;
    if (p.placement === 'automatic')
        return 'automatic';
    return p.group ? `group:${p.group}` : `floor:${p.floor}`;
}
function accepts(devices, d, mode, key) {
    if (!allowed(d, mode))
        return false;
    if (key === 'automatic')
        return !['desktop', 'access-point', 'router', 'switch', 'docker-stack', 'docker-container'].includes(str(d.type));
    if (!key.startsWith('parent:'))
        return true;
    const seen = new Set([str(d.id)]);
    while (key.startsWith('parent:')) {
        const id = key.slice(7);
        if (seen.has(id))
            return false;
        seen.add(id);
        const owner = devices.find(x => x.id === id);
        if (!owner?.[mode] || !allowed(owner, mode))
            return false;
        key = position(owner, mode);
    }
    return true;
}
// Keep independent placements when editing legacy configurations with a shared parent.
function detachLocal(d) {
    const g = record(d.global);
    if (g.placement === 'parent' && !g.parent && d.parent)
        g.parent = d.parent;
    delete d.parent;
}
function move(input, mode, ids, key) {
    const data = structuredClone(input), devices = items(data.devices).map(record);
    const selected = devices.filter(d => ids.includes(str(d.id)));
    if (!selected.length || selected.some(d => !accepts(devices, d, mode, key)))
        return input;
    const section = record(data[mode]);
    if (key === unplaced) {
        // Unplace the whole branch; keep every device and its other view.
        const removed = new Set(ids);
        for (const id of removed) {
            for (const d of devices)
                if (position(d, mode) === `parent:${id}`)
                    removed.add(str(d.id));
        }
        for (const d of devices) {
            if (removed.has(str(d.id))) {
                d.scope = scope(d).toLowerCase();
                if (mode === 'local') {
                    detachLocal(d);
                    d.auto_place = false;
                }
                else if (!d.local)
                    delete d.parent;
                delete d[mode];
            }
            if (mode === 'local') {
                const l = record(d.local);
                if (removed.has(str(l.ap)))
                    delete l.ap;
                const map = record(l.ap_map);
                for (const k of Object.keys(map))
                    if (removed.has(str(map[k])))
                        delete map[k];
            }
        }
        if (mode === 'local' && removed.has(str(record(section.wan).router)))
            delete section.wan;
        if (section.connections)
            section.connections = items(section.connections).filter(x => !removed.has(str(record(x).from)) && !removed.has(str(record(x).to)));
        return data;
    }
    for (const d of selected) {
        if (position(d, mode) === key)
            continue;
        // A selected parent carries its subtree, even if a child was checked too.
        let owner = position(d, mode);
        const visited = new Set();
        while (owner.startsWith('parent:') && !visited.has(owner) && !ids.includes(owner.slice(7))) {
            visited.add(owner);
            const parent = devices.find(x => x.id === owner.slice(7));
            if (!parent)
                break;
            owner = position(parent, mode);
        }
        if (owner.startsWith('parent:') && ids.includes(owner.slice(7)))
            continue;
        d.scope = scope(d).toLowerCase();
        const p = record(d[mode]);
        d[mode] = p;
        if (mode === 'global') {
            delete p.parent;
            if (key.startsWith('parent:')) {
                p.placement = 'parent';
                p.parent = key.slice(7);
            }
            else
                p.placement = key;
            if (!d.local)
                delete d.parent;
            if (section.connections)
                section.connections = items(section.connections).filter(x => (record(x).from !== d.id || key === 'location') && (record(x).to !== d.id || key === 'server'));
            continue;
        }
        detachLocal(d);
        delete d.auto_place;
        if (d.type === 'desktop') {
            p.connection = 'lan';
            delete p.ap;
            delete p.ap_map;
        }
        delete p.group;
        delete p.floor;
        delete p.placement;
        if (key.startsWith('floor:'))
            p.floor = key.slice(6);
        else if (key.startsWith('group:'))
            p.group = key.slice(6);
        else {
            delete p.ap;
            if (section.connections)
                section.connections = items(section.connections).filter(x => !(record(x).type === 'wlan' && record(x).to === d.id));
            if (key === 'automatic') {
                p.placement = 'automatic';
                p.connection = 'wlan';
            }
            else {
                d.parent = key.slice(7);
                p.placement = 'parent';
                delete p.connection;
                delete p.ap_map;
            }
        }
    }
    return data;
}

// Pointer capture keeps touch and mouse dragging on the same path across shadow roots.
function startDrag(e, keys, drop) {
    if (!e.isPrimary || e.button !== 0)
        return;
    const handle = e.currentTarget, root = handle.getRootNode();
    const board = handle.closest('.board');
    const row = handle.closest('.placed');
    handle.setPointerCapture(e.pointerId);
    let target;
    const highlight = (next) => {
        target?.classList.remove('drop');
        target = next;
        target?.classList.add('drop');
    };
    let frame = 0, x = e.clientX, y = e.clientY;
    const locate = () => {
        if (!handle.isConnected)
            return;
        const hit = root.elementFromPoint(x, y);
        const zone = hit?.closest('[data-zone]');
        highlight(zone && board.contains(zone) && keys.has(zone.dataset.zone) ? zone : undefined);
        const bounds = board.getBoundingClientRect();
        const before = board.scrollTop;
        if (y < bounds.top + 36)
            board.scrollTop -= 9;
        if (y > bounds.bottom - 36)
            board.scrollTop += 9;
        if (before !== board.scrollTop)
            frame = requestAnimationFrame(locate);
    };
    const update = (event) => {
        if (!row.classList.contains('moving') && Math.hypot(event.clientX - e.clientX, event.clientY - e.clientY) < 5)
            return;
        row.classList.add('moving');
        x = event.clientX;
        y = event.clientY;
        cancelAnimationFrame(frame);
        locate();
    };
    const stop = (event) => {
        cancelAnimationFrame(frame);
        const key = target?.dataset.zone;
        highlight();
        row.classList.remove('moving');
        handle.onpointermove = handle.onpointerup = handle.onlostpointercapture = handle.onpointercancel = null;
        if (event.type === 'pointerup' && key)
            drop(key);
    };
    handle.onpointermove = update;
    handle.onpointerup = handle.onpointercancel = handle.onlostpointercapture = stop;
}
class PlacementBoard {
    update;
    selected = new Set();
    adding = '';
    search = '';
    constructor(update) {
        this.update = update;
    }
    reset() {
        this.selected.clear();
        this.adding = '';
        this.search = '';
    }
    render(c$1, mode, model, commit, open) {
        const { t, data } = c$1, local = mode === 'local', devices = items(data.devices).map(record);
        const eligible = devices.filter(d => allowed(d, mode));
        const name = (d) => model?.byId.get(str(d.id))?.name || str(d.name) || str(d.id);
        const zoneList = [{ key: unplaced, label: t('Not placed') }];
        const groups = items(record(data.local).groups).map(record);
        if (local) {
            for (const [id, label] of refs(data, ['local', 'floors']))
                zoneList.push({ key: `floor:${id}`, label });
            for (const g of groups)
                zoneList.push({ key: `group:${g.id}`, label: str(g.name || g.id) });
            zoneList.push({ key: 'automatic', label: t('Automatic via access point') });
        }
        else {
            const home = record(record(data.global).home);
            if (home.enabled !== false)
                zoneList.push({ key: 'home', label: str(home.name) || t('home') }, { key: 'mobile', label: t('Mobile devices') });
            zoneList.push({ key: 'location', label: t('Locations') }, { key: 'server', label: t('External servers') });
        }
        const owners = eligible.filter(d => d[mode] && (['server', 'vm', 'container', 'nas', 'docker', 'docker-stack'].includes(str(d.type)) ||
            !local && position(d, mode) === 'location' ||
            eligible.some(child => position(child, mode) === `parent:${d.id}`)));
        const destinations = zoneList.concat(owners.map(d => ({ key: `parent:${d.id}`, label: name(d) })));
        const choices = (rows) => destinations.filter(z => rows.every(d => accepts(devices, d, mode, z.key)));
        const finish = (next) => { this.reset(); commit(next); };
        const apply = (rows, key) => finish(move(data, mode, rows.map(d => str(d.id)), key));
        const picker = (rows, current = '') => c$1.pick('Move to', current, choices(rows).map(z => [z.key, z.label]), key => {
            if (key)
                apply(rows, key);
        }, !current);
        const checked = eligible.filter(d => this.selected.has(str(d.id)));
        const available = eligible.filter(d => !d[mode]);
        const add = (key) => {
            const next = structuredClone(data), list = items(next.devices), id = nextId(next, 'device');
            list.push({ id, id_mode: 'generated', type: key === 'mobile' ? 'phone' : key === 'automatic' ? 'client' : key.startsWith('parent:') ? 'service' : 'server', scope: mode });
            next.devices = list;
            finish(move(next, mode, [id], key));
            open(list.length - 1);
        };
        const addMenu = (key) => {
            const candidates = available.filter(d => accepts(devices, d, mode, key) && name(d).toLowerCase().includes(this.search.toLowerCase()));
            return b `<div class="panel">
        <input type="search" placeholder=${t('Search')} .value=${this.search} @input=${(e) => { this.search = e.target.value; this.update(); }}>
        <form @submit=${(e) => {
                e.preventDefault();
                const ids = new FormData(e.target).getAll('id');
                if (ids.length)
                    apply(candidates.filter(d => ids.includes(str(d.id))), key);
            }}>
          ${c(candidates, d => d.id, d => b `<label class="check"><input type="checkbox" name="id" value=${d.id}>${name(d)}</label>`)}
          ${candidates.length ? b `<button type="submit">${t('Import selection')}</button>` : A}
        </form>
        <button @click=${() => add(key)}>+ ${t('Create device')}</button>
      </div>`;
        };
        const row = (d) => {
            const id = str(d.id), i = devices.indexOf(d), selected = this.selected.has(id), rows = selected ? checked : [d];
            return b `<div class="placed">
        <div class="row">
          <button type="button" class="grip" title=${t('Move to')} @pointerdown=${(e) => startDrag(e, new Set(choices(rows).map(x => x.key)), key => apply(rows, key))}>⠿</button>
          <input type="checkbox" aria-label=${name(d)} .checked=${selected} @change=${() => {
                if (!this.selected.delete(id))
                    this.selected.add(id);
                this.update();
            }}>
          <button class="entry" @click=${() => open(i)}><ha-icon .icon=${icons[str(d.type)] ?? 'mdi:devices'}></ha-icon> ${name(d)}</button>
          ${d[mode] ? b `<button title=${t('Unplace')} @click=${() => apply([d], unplaced)}>×</button>` : A}
        </div>
        ${local && position(d, mode) === 'automatic' && model?.byId.get(id)?.out.warnings.includes('Unresolved AP') ?
                b `<small class="warning">${t('Unresolved AP')}</small>` : A}
        <details><summary>${t('Placement')}</summary>${picker([d], position(d, mode))}
          ${placementOptions(c$1, i, mode)}</details>
        ${owners.includes(d) ? zone({ key: `parent:${id}`, label: t('Children') }) : A}
      </div>`;
        };
        const zone = (z) => {
            const members = eligible.filter(d => position(d, mode) === z.key);
            const nested = groups.filter(g => g.parent ? `group:${g.parent}` === z.key : `floor:${g.floor}` === z.key);
            return b `<section class="zone" data-zone=${z.key}>
        <div class="row"><strong class="entry">${z.label} · ${members.length}</strong>
          ${z.key === unplaced ? A : b `<button title=${t('Add')} @click=${() => {
                this.adding = this.adding === z.key ? '' : z.key;
                this.search = '';
                this.update();
            }}>${this.adding === z.key ? '−' : '+'}</button>`}</div>
        ${this.adding === z.key ? addMenu(z.key) : A}
        ${c(members, d => d.id, row)}
        ${local ? nested.map(g => zone({ key: `group:${g.id}`, label: str(g.name || g.id) })) : A}
      </section>`;
        };
        return b `<h3>${t('Placement')}</h3>
      <small>${t('Drag or choose a destination')} ${t('Removing a placement also detaches children and links in this view.')}</small>
      ${checked.length ? b `<div class="panel">${checked.length} · ${picker(checked)}
        <button @click=${() => { this.selected.clear(); this.update(); }}>${t('Clear selection')}</button></div>` : A}
      <div class="board">${c(zoneList.filter(z => !z.key.startsWith('group:')), z => z.key, zone)}</div>`;
    }
}

// Allocate the entire batch before rewriting references, including ID swaps.
function allocateIds(data, requested) {
    const local = record(data.local);
    const used = new Set(['home', ...items(local.groups).map(x => str(record(x).id)),
        ...items(local.floors).map(x => str(record(x).id ?? x))].map(x => x.toLowerCase()));
    const ids = items(data.devices).map(x => str(record(x).id));
    for (const id of ids)
        if (!requested.has(id) || requested.get(id) === id)
            used.add(id.toLowerCase());
    const changes = new Map();
    for (const id of ids) {
        const base = requested.get(id);
        if (!base || base === id)
            continue;
        let next = base;
        for (let n = 2; used.has(next.toLowerCase()); n++)
            next = `${base}-${n}`;
        used.add(next.toLowerCase());
        if (next !== id)
            changes.set(id, next);
    }
    return changes;
}
function renameDevices(data, changes) {
    const replace = (obj, key) => {
        const next = changes.get(str(obj[key]));
        if (next)
            obj[key] = next;
    };
    for (const d of items(data.devices).map(record)) {
        const local = record(d.local), map = record(local.ap_map);
        replace(d, 'id');
        replace(d, 'parent');
        replace(record(d.global), 'parent');
        replace(local, 'ap');
        for (const key of Object.keys(map))
            replace(map, key);
    }
    const local = record(data.local);
    replace(record(local.wan), 'router');
    for (const view of [local, record(data.global)])
        for (const link of items(view.connections).map(record)) {
            if (view === local || link.from !== 'home')
                replace(link, 'from');
            replace(link, 'to');
        }
}
function suggestions(inventory) {
    const ids = new Map(), names = new Map();
    for (const d of inventory) {
        if (d.identityHostname && d.config.id_mode !== 'manual' && d.identityHostname !== d.id)
            ids.set(d.id, d.identityHostname);
        if (d.config.name && !d.config.manual_name && d.automaticName)
            names.set(d.id, d.automaticName);
    }
    return { ids, names };
}

const german = {
    Home: 'Zuhause', Running: 'aktiv', 'Standalone containers': 'Einzelne Container', 'WLAN band': 'WLAN-Frequenzband',
    'FRITZ!Box reachability timeout': 'FRITZ!Box-Erreichbarkeits-Timeout',
    'Media player': 'Mediaplayer', 'Show volume': 'Lautstärke anzeigen', 'Show media title': 'Medientitel anzeigen',
    Appearance: 'Darstellung', 'Font size': 'Schriftgröße',
    'Wi-Fi': 'WLAN', Cellular: 'Mobilfunk', Battery: 'Akku', Charging: 'Wird geladen',
    'Zoom in': 'Vergrößern', 'Zoom out': 'Verkleinern', 'Reset zoom': 'Zoom zurücksetzen',
    Fullscreen: 'Vollbild', 'Exit fullscreen': 'Vollbild verlassen',
    Away: 'Unterwegs',
    'Import Docker containers': 'Docker-Container importieren',
    Columns: 'Spalten', Connection: 'Verbindung', Virtual: 'Virtuell', unknown: 'Unbekannt',
    'The Docker host will also be added.': 'Der Docker-Host wird ebenfalls hinzugefügt.',
    'Create a floor in Local first.': 'Lege zuerst unter Lokal ein Stockwerk an.',
    tahoma: 'TaHoma (Rollladensteuerung)',
    'Mobile devices · away': 'Mobile Geräte · unterwegs', 'Location unknown': 'Standort unbekannt',
    'Place the Docker host before importing containers.': 'Platziere den Docker-Host vor dem Import der Container.',
    warning: 'Warnung', 'Warning values': 'Warnwerte', 'Unresolved AP': 'Access Point nicht erkannt',
    'OMV · File system': 'OMV · Dateisystem', 'Expand': 'Aufklappen', 'Collapse': 'Zuklappen',
    Both: 'Beide', Visibility: 'Sichtbarkeit', Application: 'Anwendung', 'None': 'Keine',
    'No placement': 'Ohne Platzierung',
    'Network settings': 'Netzwerkeinstellungen',
    General: 'Allgemein', Devices: 'Geräte', Local: 'Lokal', Global: 'Global', Animations: 'Animationen',
    'Card height in rows': 'Kartenhöhe in Zeilen', 'Leave empty for automatic height': 'Für automatische Höhe leer lassen',
    'Not placed': 'Noch nicht platziert', 'Move to': 'Verschieben nach', Unplace: 'Platzierung aufheben',
    'Drag or choose a destination': 'Am Griff ziehen oder unter Platzierung ein Ziel wählen.',
    'Removing a placement also detaches children and links in this view.': 'Beim Entfernen einer Platzierung werden auch Untergeräte und Verbindungen in dieser Ansicht gelöst.',
    'Building': 'Gebäude', 'Layout': 'Darstellung',
    'Automatic via access point': 'Automatisch über Access Point', 'Mobile devices': 'Mobile Geräte',
    Locations: 'Standorte', 'External servers': 'Externe Server', 'Create device': 'Neues Gerät erstellen', 'Fallback floor': 'Ersatzstockwerk',
    'Default view': 'Standardansicht', 'Display options': 'Anzeigeoptionen', 'Show addresses': 'Adressen anzeigen',
    'Show connections': 'Verbindungen anzeigen', 'Show offline WLAN devices': 'Offline-WLAN-Geräte anzeigen',
    'Roof summary': 'Dachübersicht', Colors: 'Farben',
    'Device identity': 'Geräteidentifikation', 'Generated ID': 'Generierte ID',
    'Restore automatic ID': 'ID automatisch vergeben', 'Restore automatic name': 'Namen automatisch übernehmen',
    'ID already in use': 'ID bereits vergeben', 'Device IDs': 'Geräte-IDs', 'Display names': 'Anzeigenamen',
    'Review changes. Selected names will follow their integration.': 'Änderungen prüfen. Ausgewählte Namen folgen künftig der Integration.',
    'References are updated automatically.': 'Zugehörige Verweise werden automatisch aktualisiert.',
    'Remove redundant settings': 'Redundante Einstellungen entfernen', 'Remove empty entries': 'Leere Einträge entfernen', Cancel: 'Abbrechen',
    'Show subnet': 'Subnetz anzeigen', Table: 'Tabelle', Diagram: 'Grafik', Reset: 'Zurücksetzen', Edit: 'Bearbeiten',
    All: 'Alle', Search: 'Suchen', Back: 'Zurück', Remove: 'Entfernen', Add: 'Hinzufügen', Device: 'Gerät', Type: 'Typ',
    'IP address': 'IP-Adresse', Network: 'Netzwerk', Parent: 'Übergeordnetes Gerät', Floor: 'Stockwerk', Floors: 'Stockwerke',
    Group: 'Gruppe', Groups: 'Gruppen / Racks', Connections: 'Verbindungen', From: 'Von', To: 'Nach', Subnet: 'Subnetz',
    Placement: 'Platzierung', 'Access point': 'Access Point',
    'WLAN columns': 'WLAN-Spalten', 'Maximum WLAN columns': 'Maximale WLAN-Spalten',
    'Fits the available card width, including fullscreen.': 'Passt sich der Kartenbreite an, auch im Vollbild.',
    'LAN width': 'LAN-Breite', 'WLAN width per column': 'WLAN-Breite pro Spalte', 'Minimum height': 'Mindesthöhe', 'LAN gap': 'LAN-Abstand', 'WLAN gap': 'WLAN-Abstand',
    'Data sources': 'Datenquellen', 'Add source': 'Datenquelle hinzufügen', Children: 'Untergeräte',
    'Import WLAN devices': 'WLAN-Geräte importieren', 'Import selection': 'Auswahl übernehmen', 'Select all': 'Alle auswählen',
    'Clear selection': 'Auswahl aufheben', 'Apply changes': 'Änderungen übernehmen', Drive: 'Laufwerk', Manual: 'Manuell',
    'Automatic metrics': 'Automatische Messwerte', Metrics: 'Messwerte', 'Add metric': 'Messwert hinzufügen', Automatic: 'Automatisch',
    'Manual overrides': 'Manuelle Überschreibungen', 'Network presence': 'Netzwerkpräsenz', Presence: 'Anwesenheit',
    'External IP': 'Externe IP', 'Connection type': 'Verbindungstyp', 'Additional MAC addresses': 'Weitere MAC-Adressen',
    'Manual AP mappings': 'Manuelle AP-Zuordnung', 'Detected automatically': 'Automatisch erkannt', 'Current value': 'Aktueller Wert',
    'Entity missing': 'Entität fehlt', 'Entity': 'Entität', Attribute: 'Attribut', Unknown: 'Unbekannt', 'Status preview': 'Statusvorschau',
    'Invert status': 'Status invertieren', 'Manual values': 'Eigene Werte', 'Online values': 'Online-Werte', 'Offline values': 'Offline-Werte',
    'Add value': 'Wert hinzufügen', 'Use current value': 'Aktuellen Wert verwenden', Unit: 'Einheit', Label: 'Beschriftung',
    'Name key': 'Namensfeld', 'Domain key': 'Domainfeld', Summary: 'Zusammenfassung', Enabled: 'Aktiviert', Show: 'Anzeigen',
    fixed: 'Fest', automatic: 'Automatisch', parent: 'Übergeordnetes Gerät', home: 'Zuhause', mobile: 'Mobil', location: 'Standort',
    phone: 'Smartphone', speaker: 'Lautsprecher', ups: 'USV', doorbell: 'Türklingel', camera: 'Kamera', television: 'Fernseher',
    'access-point': 'Access Point', client: 'Endgerät', server: 'Server', router: 'Router', switch: 'Switch', Role: 'Rolle',
    'Unassigned': 'Nicht zugeordnet', 'Discard invalid changes': 'Ungültige Änderungen verwerfen'
};
const typeLabels = { docker: 'Docker Host', 'docker-stack': 'Docker Stack', 'docker-container': 'Docker Container', tahoma: 'TaHoma (shutter controller)' };
const translator = (language) => (key) => (language?.startsWith('de') ? german[key] : undefined) ?? typeLabels[key] ?? key;

const editorStyles = i$7 `
  .tabs{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--secondary-background-color,#8881)}
  .tabs button{flex:1;background:transparent;border:0;padding:9px 3px}
  .tabs button[aria-pressed=true]{color:var(--primary-color);background:var(--bg);box-shadow:0 1px 4px #0002}
  .board{max-height:62vh;overflow:auto;padding:2px;scrollbar-gutter:stable}
  .zone{border:1px solid var(--edge);background:var(--secondary-background-color,#8881);border-radius:10px;padding:8px;margin:6px 0}
  .zone .zone{margin-inline-start:12px;background:var(--bg)}
  .zone.drop{border-color:var(--primary-color);box-shadow:inset 0 0 0 2px var(--primary-color)}
  .placed{border-top:1px solid var(--edge);padding:4px 0}
  .placed.moving{opacity:.55}
  .placed .grip{cursor:grab;touch-action:none;user-select:none;font-size:21px;padding:4px 9px}
  .placed .grip:active{cursor:grabbing}
  .placed>details{font-size:.9em;margin:0 0 3px 40px;padding:4px;border:0}
  .placed ha-icon{--mdc-icon-size:18px}
  :host{display:block;color:var(--primary-text-color);font:inherit;--edge:var(--divider-color,#8885);--bg:var(--card-background-color,#fff)}
  *{box-sizing:border-box}header,.toolbar,.actions,.tile,.check{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .check,.panel,code{overflow-wrap:anywhere}
  .device-heading{display:flex;align-items:center;gap:12px;padding:12px;background:var(--secondary-background-color,#8881);border-radius:12px}
  .device-heading ha-icon{color:var(--primary-color);--mdc-icon-size:26px}
  .device-heading div{flex:1;min-width:0;overflow-wrap:anywhere}
  .linked-source{margin:4px 0 10px 16px;padding-inline-start:12px;border-inline-start:2px solid var(--edge);overflow-wrap:anywhere}
  .linked-source small{display:block;color:var(--secondary-text-color)}
  .branches{margin-inline-start:13px;border-inline-start:1px solid var(--edge);padding-inline-start:10px}
  .fold{padding:6px;min-width:28px}
  .unknown{color:#8995a5}
  .warn-dot{color:#facc15}
  @keyframes ib-warning{50%{opacity:.32}}
  @media(prefers-reduced-motion:no-preference){:host([data-animate]) .warn-dot{animation:ib-warning 1s ease-in-out infinite}}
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
  input:disabled{color:var(--secondary-text-color);background:var(--secondary-background-color,#8881);cursor:default}
  .width-slider{display:flex;align-items:center;gap:12px}
  .width-slider label{flex:1;min-width:0}
  .width-value{float:right;font-variant-numeric:tabular-nums}
  .width-slider input{margin:0;padding:0;cursor:pointer;accent-color:var(--primary-color)}
  ha-selector{display:block;margin:8px 0}.check{margin:12px 0}fieldset,details,.panel{min-width:0;margin:10px 0;border:1px solid var(--edge);border-radius:10px;padding:10px}
  summary{font-weight:500;overflow-wrap:anywhere}summary small{font-weight:400}.row{display:flex;align-items:center;gap:4px;padding:3px 0}
  .row .entry{flex:1;min-width:0;text-align:start;overflow-wrap:anywhere}.row button{min-height:36px}.row[draggable=true]{cursor:grab}
  .warning,[role=alert]{color:var(--error-color,#b00020);overflow-wrap:anywhere}.online{color:#22a06b}.offline{color:#dc4545}
  table{width:100%;border-collapse:collapse;font-size:.9em}td,th{text-align:start;padding:5px;border-bottom:1px solid var(--edge);overflow-wrap:anywhere}
  .scroll{overflow:auto}.actions,.toolbar{margin:8px 0}.actions button:first-child{color:var(--primary-color)}
`;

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
        navigate(view) {
            channel.editor?.({ view, target: '' });
        },
        disconnect() { channel.listeners.delete(listener); } };
}

function stubConfig() {
    return { type: 'custom:infraboard-card', schema: 2, devices: [], local: { floors: [{ id: 'floor1', name: 'Home' }] } };
}
const pages = { General: 'mdi:cog', Devices: 'mdi:devices', Local: 'mdi:home', Global: 'mdi:web' };
class InfraBoardEditor extends i$4 {
    static styles = editorStyles;
    data = stubConfig();
    saved = this.data;
    ha = { states: {} };
    registry = new RegistryAccess(() => this.requestUpdate());
    bridge;
    page = '';
    selected = -1;
    target = '';
    view = 'local';
    tab = 'Local';
    extra = [];
    search = '';
    error = '';
    board = new PlacementBoard(() => this.requestUpdate());
    initialized = false;
    returnPage = '';
    model;
    wlanHistory = new WlanHistory();
    reachability = new ReachabilityTimer(() => this.requestUpdate());
    pendingIds = new Set();
    cleanup;
    connectedCallback() {
        super.connectedCallback();
        this.bridge = attachEditor(this, s => this.open(s));
        this.publish();
        this.watch();
    }
    disconnectedCallback() {
        this.reachability.schedule();
        this.bridge?.disconnect();
        this.registry.disconnect();
        super.disconnectedCallback();
    }
    set hass(ha) {
        const old = this.ha;
        this.ha = ha;
        if (old.connection !== ha.connection)
            this.watch();
        if (!this.model || old.connection !== ha.connection || old.devices !== ha.devices || old.entities !== ha.entities || old.language !== ha.language || old.locale?.language !== ha.locale?.language ||
            [...this.model.dependencies].some(k => old.states[k] !== ha.states[k]))
            this.requestUpdate();
    }
    setConfig(config) {
        if (JSON.stringify(config) === JSON.stringify(this.saved) && this.error)
            return;
        if (JSON.stringify(config) !== JSON.stringify(this.saved)) {
            this.cleanup = undefined;
            this.pendingIds.clear();
        }
        this.saved = config;
        this.data = structuredClone(config);
        this.error = '';
        if (!this.initialized) {
            this.view = str(record(config.general).default_view) || 'local';
            this.initialized = true;
        }
        this.watch();
        this.publish();
        this.requestUpdate();
    }
    watch() {
        if (this.isConnected)
            this.registry.update(this.ha, items(this.data.devices).flatMap(d => items(record(d).sources).map(s => str(record(s).device_id))).filter(Boolean));
    }
    publish() {
        this.bridge?.publish({ view: this.view, target: this.target });
    }
    open(s) {
        this.view = s.view;
        if (!s.target) {
            this.target = '';
            this.publish();
            return;
        }
        const device = s.target.startsWith('device/');
        this.go(device ? 'Devices' : s.target === 'appearance' ? 'General' : s.view === 'global' ? 'Global' : 'Local', device ? items(this.data.devices).findIndex(d => record(d).id === s.target.slice(7)) : -1, s.target);
        this.updateComplete.then(() => {
            const el = [...this.renderRoot.querySelectorAll('details')].find(x => s.metric ? x.dataset.key === s.metric : x.dataset.target === s.target);
            const section = el ?? (s.target === 'settings' ? this.renderRoot.querySelector('[data-building]') : null);
            if (section) {
                for (let n = section; n; n = n.parentElement)
                    if (n instanceof HTMLDetailsElement)
                        n.open = true;
                section.scrollIntoView({ block: 'nearest' });
            }
            else if (device)
                this.renderRoot.querySelector('header')?.scrollIntoView({ block: 'nearest' });
        });
    }
    go(page, i = -1, target = '') {
        this.cleanup = undefined;
        if (page !== this.page)
            this.board.reset();
        if (i >= 0 && this.selected < 0)
            this.returnPage = this.page === 'Local' || this.page === 'Global' ? this.page : 'Devices';
        if (this.selected !== i)
            this.extra = [];
        if (this.selected >= 0 && page === 'Devices' && i < 0) {
            const current = items(this.data.devices)[this.selected];
            if (current && this.target === `device/${record(current).id}`)
                this.tab = scope(record(current));
        }
        this.page = page;
        this.selected = i;
        if (page === 'Global' || page === 'Local')
            this.view = page.toLowerCase();
        if (i >= 0) {
            const d = record(items(this.data.devices)[i]);
            this.tab = scope(d);
            if (this.tab !== 'Both' && !(this.view === 'table' && this.tab === 'Local'))
                this.view = this.tab.toLowerCase();
            target = `device/${d.id}`;
        }
        this.target = target;
        this.publish();
        this.requestUpdate();
    }
    set = (path, value) => {
        const next = structuredClone(this.data);
        // Persist inferred placement only when an edit needs a real local block.
        if (this.page === 'Local' && this.model) {
            for (const [i, d] of items(next.devices).map(record).entries()) {
                if (d.local || !this.model.inventory[i]?.config.local)
                    continue;
                if ((path[0] === 'devices' && path[1] === i && path[2] === 'local') ||
                    (path[1] === 'connections' && value === d.id))
                    d.local = { placement: 'automatic', connection: 'wlan' };
            }
        }
        const previous = at(next, path);
        if (path[0] === 'devices' && path.length === 3 && path[2] === 'id') {
            const d = record(items(next.devices)[Number(path[1])]), id = str(d.id);
            this.pendingIds.delete(id);
            let replacement = str(value).trim();
            if (replacement)
                d.id_mode = 'manual';
            else {
                const host = this.model?.byId.get(id)?.identityHostname;
                if (host) {
                    replacement = allocateIds(next, new Map([[id, host]])).get(id) ?? id;
                    delete d.id_mode;
                }
                else {
                    replacement = d.id_mode === 'generated' ? id : nextId(next, 'device');
                    d.id_mode = 'generated';
                }
            }
            renameDevices(next, new Map([[id, replacement]]));
            this.target = `device/${replacement}`;
            this.publish();
            this.commit(next);
            return;
        }
        write(next, path, value === undefined ? undefined : structuredClone(value));
        if (path[0] === 'devices' && path[2] === 'name') {
            const d = record(items(next.devices)[Number(path[1])]);
            if (value)
                d.manual_name = true;
            else
                delete d.manual_name;
        }
        if (path[0] === 'devices' && (path.length === 1 || path[2] === 'sources')) {
            items(next.devices).map(record).forEach((d, i) => {
                if (d.id_mode === 'generated' && items(d.sources).length && (path[1] === i || i >= items(this.data.devices).length)) {
                    this.pendingIds.add(str(d.id));
                }
            });
        }
        if (path[0] === 'devices' && path[2] === 'type' && value === 'desktop') {
            const d = record(items(next.devices)[Number(path[1])]), p = record(d.local);
            if (d.local && !d.parent) {
                if (p.floor || p.group)
                    d.local = { floor: p.floor, group: p.group, connection: 'lan' };
                else {
                    d.scope = scope(d).toLowerCase();
                    delete d.local;
                }
            }
            const local = record(next.local);
            if (local.connections)
                local.connections = items(local.connections).filter(x => record(x).type !== 'wlan' || record(x).to !== d.id);
        }
        if (path[0] === 'general' && path[1] === 'default_view') {
            this.view = str(value);
            this.publish();
        }
        if (path.at(-1) === 'id' && previous && value) {
            const kind = path.at(-3);
            const replace = (obj, keys) => { for (const key of keys)
                if (obj[key] === previous)
                    obj[key] = value; };
            const l = record(next.local);
            for (const d of items(next.devices).map(record))
                replace(record(d.local), [kind === 'groups' ? 'group' : 'floor']);
            for (const group of items(l.groups))
                replace(record(group), [kind === 'groups' ? 'parent' : 'floor']);
        }
        this.commit(next);
    };
    // Only newly selected sources may replace a provisional ID. HA may deliver
    // the linked registry entry after the initial config-changed event.
    assignIds(next, model) {
        const requested = new Map();
        for (const id of this.pendingIds) {
            const live = model.byId.get(id);
            if (live?.config.id_mode !== 'generated') {
                this.pendingIds.delete(id);
                continue;
            }
            if (!live.identityHostname)
                continue;
            requested.set(id, live.identityHostname);
            delete record(items(next.devices)[model.inventory.indexOf(live)]).id_mode;
            this.pendingIds.delete(id);
        }
        if (!requested.size)
            return false;
        const changes = allocateIds(next, requested);
        renameDevices(next, changes);
        for (const [id, replacement] of changes)
            if (this.target === `device/${id}`) {
                this.target = `device/${replacement}`;
                this.publish();
                break;
            }
        return true;
    }
    updated() {
        if (!this.model || this.error || this.cleanup || !this.pendingIds.size)
            return;
        if ([...this.pendingIds].some(id => this.model?.byId.get(id)?.identityHostname)) {
            const next = structuredClone(this.data);
            if (this.assignIds(next, this.model))
                this.commit(next);
        }
    }
    commit(next) {
        this.cleanup = undefined;
        this.data = next;
        this.watch();
        this.requestUpdate();
        try {
            const parsed = parseCard(next);
            if (this.pendingIds.size && this.assignIds(next, resolve(parsed, new Registry(this.ha, this.registry.snapshot()))))
                parseCard(next);
        }
        catch (e) {
            this.error = String(e);
            return;
        }
        this.error = '';
        this.saved = next;
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: next }, bubbles: true, composed: true }));
    }
    general(c) {
        const { t, set } = c, g = record(this.data.general);
        const { min, max, step, initial } = fontScaleRange;
        const path = ['appearance', 'font_scale'], size = at(this.data, path) ?? initial;
        const timeout = g.fritz_timeout ?? fritzTimeoutRange.initial;
        const rows = record(this.data.grid_options).rows;
        return b `${c.pick('Default view', str(g.default_view) || 'local', [['local', t('Local')], ['table', t('Table')], ['global', t('Global')]], x => set(['general', 'default_view'], x), false)}
      <label>${t('Card height in rows')}<input type="number" step="1" min="4" placeholder=${t('Automatic')}
        .value=${typeof rows === 'number' ? String(rows) : ''} @change=${(e) => {
            const el = e.target;
            if (el.reportValidity())
                set(['grid_options', 'rows'], el.value ? el.valueAsNumber : 'auto');
        }}></label>
      <small>${t('Leave empty for automatic height')}</small>
      ${c.toggle(['general', 'animations'], 'Animations')}
      <h3>${t('Appearance')}</h3>
      <div class="width-slider">
        <label><span>${t('Font size')} <span class="width-value">${size} %</span></span>
          <input type="range" min=${min} max=${max} step=${step} .value=${str(size)}
            aria-valuetext=${`${size} %`} @input=${(e) => set(path, e.target.valueAsNumber)}>
        </label>
        <button type="button" ?disabled=${size === initial} @click=${() => set(path)}>${t('Reset')}</button>
      </div>
      ${c.toggle(['appearance', 'show_address'], 'Show addresses')}${c.toggle(['appearance', 'show_connections'], 'Show connections')}
      ${c.toggle(['appearance', 'show_offline_wlan'], 'Show offline WLAN devices', false)}
      <details><summary>${t('Network settings')}</summary>
        <div class="width-slider"><label><span>${t('FRITZ!Box reachability timeout')} <span class="width-value">${timeout} s</span></span>
          <input type="range" min=${fritzTimeoutRange.min} max=${fritzTimeoutRange.max} step="1" .value=${str(timeout)}
            @input=${(e) => set(['general', 'fritz_timeout'], e.target.valueAsNumber)}>
        </label><button type="button" ?disabled=${timeout === fritzTimeoutRange.initial}
          @click=${() => set(['general', 'fritz_timeout'])}>${t('Reset')}</button></div>
      </details>
      <details><summary>${t('Colors')}</summary><div class="grid">${Object.entries(defaultColors).map(([k, v]) => {
            const p = ['appearance', 'colors', k];
            return b `<label>${k}<input type="color" .value=${str(at(this.data, p)) || v} @change=${(e) => set(p, e.target.value)}></label>`;
        })}</div></details>
      ${this.cleanupPanel(c)}`;
    }
    cleanupPanel(c) {
        const { t, data } = c, plan = this.cleanup;
        if (!plan)
            return b `<button ?disabled=${!!this.error || !this.model} @click=${() => {
                this.pendingIds.clear();
                this.cleanup = { ...suggestions(this.model.inventory), skip: new Set() };
                this.requestUpdate();
            }}>CleanUp Config...</button>`;
        const requested = new Map([...plan.ids].filter(([id]) => !plan.skip.has('id:' + id)));
        const changes = allocateIds(data, requested);
        const option = (key, label) => b `<label class="check">
      <input type="checkbox" .checked=${!plan.skip.has(key)} @change=${() => {
            if (!plan.skip.delete(key))
                plan.skip.add(key);
            this.requestUpdate();
        }}>${label}</label>`;
        return b `<div class="panel"><h3>CleanUp Config...</h3>
      <small>${t('Review changes. Selected names will follow their integration.')}</small>
      ${plan.ids.size ? b `<h4>${t('Device IDs')}</h4>${[...plan.ids].map(([id, host]) => {
            const proposed = changes.get(id) ?? (plan.skip.has('id:' + id) ?
                allocateIds(data, new Map([...requested, [id, host]])).get(id) : undefined);
            return proposed ? option('id:' + id, `${id} → ${proposed}`) : A;
        })}<small>${t('References are updated automatically.')}</small>` : A}
      ${plan.names.size ? b `<h4>${t('Display names')}</h4>${[...plan.names].map(([id, name]) => {
            const old = this.model?.byId.get(id)?.config.name;
            return option('name:' + id, `${id}: ${old} → ${name} (${t('Automatic')})`);
        })}` : A}
      ${option('defaults', t('Remove redundant settings'))}
      ${option('empty', t('Remove empty entries'))}
      <button @click=${() => { this.cleanup = undefined; this.requestUpdate(); }}>${t('Cancel')}</button>
      <button @click=${() => {
            const next = structuredClone(data);
            for (const d of items(next.devices).map(record)) {
                const id = str(d.id);
                if (changes.has(id))
                    delete d.id_mode;
                if (plan.names.has(id) && !plan.skip.has('name:' + id))
                    delete d.name;
            }
            renameDevices(next, changes);
            this.commit(simplify(next, !plan.skip.has('defaults'), !plan.skip.has('empty')));
        }}>${t('Apply changes')}</button></div>`;
    }
    collapsed = new Set();
    devices(c) {
        const { registry: r, t, set, data } = c, devices = items(data.devices).map(record), i$1 = this.selected;
        if (i$1 >= 0 && devices[i$1])
            return b `${devicePanel(c, i$1, this.model?.inventory[i$1], this.extra, slots => { this.extra = slots; this.requestUpdate(); })}
      <button @click=${() => { this.commit(removeDevice(data, i$1)); this.go('Devices'); }}>${t('Remove')}</button>`;
        const candidates = [...r.devices.values()].filter(d => r.entries(d.id, 'unifi').some(e => {
            const a = this.ha.states[e.entity_id]?.attributes;
            return e.entity_id.startsWith('device_tracker.') && !e.disabled_by && !!(a?.essid || a?.ap_mac);
        }));
        const query = this.search.trim().toLowerCase();
        const entries = devices.map((d, j) => {
            const live = this.model?.inventory[j], name = live?.name ?? str(d.name ?? d.id), id = str(d.id);
            const domains = items(d.sources).map(s => integrations[str(record(s).integration)]);
            const g = record(d.global), parent = str(d.parent ?? (g.placement === 'parent' ? g.parent : undefined));
            const inTab = scope(d) === this.tab;
            return { id, j, name, live, parent, domains, inTab, match: inTab && [name, id, live?.ip, ...domains].join(' ').toLowerCase().includes(query) };
        }).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
        const byId = new Map(entries.map(e => [e.id, e]));
        const children = new Map(), roots = [];
        for (const entry of entries) {
            let owner = byId.get(entry.parent);
            const seen = new Set([entry.id]);
            while (owner && !seen.has(owner.id)) {
                seen.add(owner.id);
                owner = byId.get(owner.parent);
            }
            if (owner || !byId.has(entry.parent)) {
                roots.push(entry);
                continue;
            }
            const list = children.get(entry.parent) ?? [];
            list.push(entry);
            children.set(entry.parent, list);
        }
        const branch = (e) => {
            const nested = children.get(e.id)?.map(branch).filter(Boolean) ?? [];
            if (!nested.length && !e.match)
                return;
            const closed = !query && this.collapsed.has(e.id);
            const status = e.live?.status ?? 'unknown';
            return b `<div class="row">
        ${nested.length ? b `<button class="fold" ?disabled=${!!query} aria-expanded=${!closed} title=${t(closed ? 'Expand' : 'Collapse')} @click=${() => {
                if (!this.collapsed.delete(e.id))
                    this.collapsed.add(e.id);
                this.requestUpdate();
            }}>${closed ? '▸' : '▾'}</button>` : A}
        ${e.inTab ? b `<button class="entry" @click=${() => this.go('Devices', e.j)}>
        <span class=${status === 'warning' ? 'warn-dot' : status} title=${t(status)}>●</span>
        <ha-icon .icon=${e.live?.icon ?? icons[str(devices[e.j].type)] ?? 'mdi:devices'}></ha-icon> ${e.name}
        <small>${e.domains.join(' · ') || t('Manual')} ${e.live?.ip ?? ''}</small></button>` :
                b `<small>${t('Parent')}: ${e.name} · ${t(scope(devices[e.j]))}</small>`}</div>
        ${!closed && nested.length ? b `<div class="branches">${nested}</div>` : A}`;
        };
        return b `<div class="tabs">${scopes.map(tab => b `<button aria-pressed=${this.tab === tab} @click=${() => {
            this.tab = tab;
            this.search = '';
            this.requestUpdate();
        }}>${t(tab)} (${devices.filter(d => scope(d) === tab).length})</button>`)}</div>
    <div class="toolbar"><button @click=${() => {
            const d = { id: nextId(data, 'device'), id_mode: 'generated', type: 'server', scope: this.tab.toLowerCase() };
            set(['devices'], [...devices, d]);
            this.go('Devices', devices.length);
        }}>+ ${t('Add')}</button></div>
    ${this.tab === 'Global' ? A : importList(c, candidates, undefined, this.tab === 'Both')}
    ${i(this.tab, dockerImports(c, this.tab))}
    <input type="search" placeholder=${t('Search')} .value=${this.search} @input=${(e) => { this.search = e.target.value; this.requestUpdate(); }}>
    ${roots.map(branch)}`;
    }
    locations(c$1, local) {
        const { data, t, set } = c$1, mode = local ? 'local' : 'global', v = record(data[mode]);
        const columns = str(record(v.layout).wlan_columns) || 'auto';
        const layoutSlider = (key, label) => {
            const { min, max, initial } = key === 'max_wlan_columns' ? columnLimits : deviceWidths[key], path = ['local', 'layout', key];
            const width = at(data, path) ?? initial;
            return b `<div class="width-slider">
        <label><span>${t(label)} <span class="width-value" aria-hidden="true">${width}</span></span>
          <input type="range" min=${min} max=${max} step=${key === 'max_wlan_columns' ? 1 : 10} .value=${str(width)}
            @input=${(e) => set(path, e.target.valueAsNumber)}>
        </label>
        <button type="button" ?disabled=${width === initial} @click=${() => set(path)}>${t('Reset')}</button>
      </div>`;
        };
        const devices = items(data.devices).map(record).filter(d => allowed(d, mode) && d[mode]);
        const name = (id) => !local && id === 'home' ? str(record(v.home).name) || 'Home' :
            this.model?.byId.get(str(id))?.name || str(devices.find(d => d.id === id)?.name) || str(id) || '?';
        const ids = devices.map(d => [str(d.id), name(d.id)]);
        const vpn = (role) => ids.filter(([id]) => devices.some(d => d.id === id && record(d.global).placement === role));
        const board = this.board.render(c$1, mode, this.model, next => this.commit(next), i => this.go('Devices', i));
        const group = (key, label, create) => {
            const list = items(v[key]), opts = refs(data, [mode, 'floors']);
            const links = key === 'connections';
            const indexed = list.map((x, j) => ({ x, j, title: `${name(record(x).from)} → ${name(record(x).to)}` }));
            if (links)
                indexed.sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' }));
            return b `<h3>${t(label)}</h3>${c(indexed, entry => entry.j, ({ x, j, title }) => {
                const p = [mode, key, j], item = typeof x === 'string' ? { id: x } : record(x);
                const target = `${local ? key : 'vpns'}/${j}`;
                const choose = (k, l, o) => c$1.pick(l, str(item[k]), o, x => set([...p, k], x || undefined));
                return b `<details data-target=${target} @toggle=${(e) => {
                    if (e.target.open) {
                        this.target = target;
                        this.publish();
                    }
                }}><summary>${links ? title : str(item.name ?? item.id)}</summary>
          ${key === 'connections' ? b `
            ${choose('from', 'From', local ? ids : record(v.home).enabled === false ? vpn('location') : [['home', 'Home'], ...vpn('location')])}${choose('to', 'To', local ?
                    ids.filter(([id]) => item.type !== 'wlan' || !devices.some(d => d.id === id && d.type === 'desktop')) : vpn('server'))}
            ${local ? b `${c$1.pick('Type', str(item.type) || 'lan', options(devices.some(d => d.type === 'desktop' && (d.id === item.to || d.id === item.from)) ? ['lan'] : ['lan', 'wlan']), x => {
                    const next = { ...item, type: x };
                    if (x === 'wlan')
                        delete next.poe;
                    set(p, next);
                }, false)}${item.type === 'wlan' ? A : c$1.toggle([...p, 'poe'], 'PoE', false)}`
                    : b `${c$1.input([...p, 'name'], 'Name')}${c$1.source([...p, 'status'], 'Status', 'mapping')}`}`
                    : b `${typeof x === 'string' ? A : c$1.input([...p, 'id'], 'ID')}${c$1.input([...p, 'name'], 'Name')}
            ${key === 'groups' ? b `${choose('floor', 'Floor', opts)}${choose('parent', 'Parent', refs(data, [mode, key], str(item.id)))}` :
                        b `${c$1.input([...p, 'min_height'], 'Minimum height', 'number')}${c$1.input([...p, 'lan_gap'], 'LAN gap', 'number')}${c$1.input([...p, 'wlan_gap'], 'WLAN gap', 'number')}`}`}
          <button @click=${() => set(p)}>${t('Remove')}</button>
          ${links ? A : [-1, 1].map(delta => b `<button ?disabled=${!list[j + delta]} @click=${() => {
                    const copy = [...list];
                    copy.splice(j, 1);
                    copy.splice(j + delta, 0, x);
                    set([mode, key], copy);
                }}>${delta < 0 ? '↑' : '↓'}</button>`)}</details>`;
            })}<button @click=${() => set([mode, key], [...list, create])}>+ ${t('Add')}</button>`;
        };
        return b `${local ? b `<details data-building><summary>${t('Building')}</summary>
      ${c$1.input(['local', 'name'], 'Name')}${c$1.input(['local', 'subnet'], 'Subnet')}
      ${group('floors', 'Floors', { id: nextId(data, 'floor') })}
      ${group('groups', 'Groups', { id: nextId(data, 'rack'), floor: refs(data, ['local', 'floors'])[0]?.[0] })}</details>
      <details><summary>${t('Layout')}</summary>
      <details><summary>${t('Roof summary')}</summary>${c$1.toggle(['local', 'layout', 'show_subnet'], 'Show subnet')}
      ${counters.map(k => c$1.toggle(['local', 'roof', k], k, false))}</details>
      ${c$1.pick('WLAN columns', columns, [['auto', t('Automatic')], ...options(['1', '2', '3', '4'])], x => set(['local', 'layout', 'wlan_columns'], x === 'auto' ? undefined : Number(x)), false)}
      ${columns === 'auto' ? b `<small>${t('Fits the available card width, including fullscreen.')}</small>
        ${layoutSlider('max_wlan_columns', 'Maximum WLAN columns')}` : A}
      ${layoutSlider('lan_width', 'LAN width')}${layoutSlider('wlan_width', 'WLAN width per column')}
      </details>
      <details data-target="wan"><summary>WAN</summary>
      ${c$1.pick('Router', str(record(v.wan).router), ids.filter(([id]) => items(data.devices).some(x => record(x).id === id && record(x).type === 'router')), x => x ? set(['local', 'wan', 'router'], x) : set(['local', 'wan']))}
      ${v.wan ? c$1.input(['local', 'wan', 'label'], 'Label') : A}</details>`
            : b `<details data-target="home"><summary>${t('General')}</summary>${c$1.input(['global', 'name'], 'Name')}${c$1.toggle(['global', 'home', 'enabled'], 'Home')}${c$1.input(['global', 'home', 'name'], 'Home')}</details>`}
      ${board}
      ${group('connections', local ? 'Connections' : 'VPN', local ? { type: 'lan' } : { type: 'vpn' })}`;
    }
    render() {
        const t = translator(this.ha.language ?? this.ha.locale?.language);
        const reg = new Registry(this.ha, this.registry.snapshot());
        try {
            const config = parseCard(this.data);
            this.model = resolve(config, reg, this.wlanHistory.read(config, this.ha.user?.id));
            this.wlanHistory.remember(this.model, true);
        }
        catch (e) {
            this.model = undefined;
            this.error = String(e);
        }
        if (this.isConnected)
            this.reachability.schedule(this.model?.nextExpiry);
        let data = this.data;
        if (this.page === 'Local' && this.model) {
            const devices = items(data.devices).map(record);
            data = { ...data, devices: devices.map((d, i) => this.model?.inventory[i].config.local && !d.local ?
                    { ...d, local: { placement: 'automatic', connection: 'wlan' } } : d) };
        }
        const c = new Controls(data, this.ha, t, this.set, reg);
        this.toggleAttribute('data-animate', this.model?.config.animations === true);
        return b `<header>${this.page ? b `<button @click=${() => this.go(this.selected >= 0 ? this.returnPage : '')}>← ${t('Back')}</button>` : A}
      <strong>${t(this.page || 'InfraBoard')}</strong></header>
      ${this.error ? b `<p role="alert">${this.error}</p><button @click=${() => { this.error = ''; this.setConfig(this.saved); this.go(''); }}>${t('Discard invalid changes')}</button>` : A}
      ${reg.data.warnings?.map(w => b `<small>${w}</small>`)}
      ${i(this.page + this.selected, this.page === 'General' ? this.general(c) : this.page === 'Devices' ? this.devices(c) :
            this.page ? this.locations(c, this.page === 'Local') : b `<div class="grid">${Object.entries(pages).map(([label, icon]) => b `
          <button class="tile" @click=${() => this.go(label)}><ha-icon .icon=${icon}></ha-icon>${t(label)}
          <small>${label === 'Devices' ? items(this.data.devices).length : ''} ›</small></button>`)}</div>`)}
      ${customElements.get('ha-selector') ? A : b `<datalist id="ib-entities">${Object.keys(this.ha.states).map(id => b `<option value=${id}></option>`)}</datalist>`}`;
    }
}
if (!customElements.get('infraboard-editor'))
    customElements.define('infraboard-editor', InfraBoardEditor);

const settings = { offline: 'Show offline WLAN devices', address: 'Show addresses', connections: 'Show connections', roof: 'Roof summary', animations: 'Animations' };
class InfraBoardCard extends i$4 {
    static styles = [styles, networkStyles, zoomStyles];
    static getConfigElement() { return document.createElement('infraboard-editor'); }
    static getStubConfig() { return stubConfig(); }
    config;
    ha = { states: {} };
    registry = new RegistryAccess(() => this.refresh());
    model;
    wlanHistory = new WlanHistory();
    reachability = new ReachabilityTimer(() => this.refresh());
    previewLink;
    selection;
    view = 'local';
    menu = false;
    options = {};
    key = '';
    network = new NetworkTable(() => this.requestUpdate());
    localZoom = new DiagramZoom(() => this.requestUpdate());
    globalZoom = new DiagramZoom(() => this.requestUpdate());
    get zoom() { return this.view === 'table' ? undefined : this.view === 'local' ? this.localZoom : this.globalZoom; }
    expanded = false;
    escape = (e) => {
        if (e.key === 'Escape' && this.expanded)
            this.closeOverlay();
    };
    closeOverlay() {
        const board = this.renderRoot.querySelector('.board');
        if (board?.hasAttribute('popover')) {
            board.hidePopover();
            board.removeAttribute('popover');
        }
        window.removeEventListener('keydown', this.escape);
        this.expanded = false;
        this.requestUpdate();
    }
    async fullscreen() {
        const board = this.renderRoot.querySelector('.board');
        if (this.expanded)
            return this.closeOverlay();
        if (this.shadowRoot?.fullscreenElement === board)
            return document.exitFullscreen();
        this.menu = false;
        if (document.fullscreenEnabled) {
            try {
                await board.requestFullscreen();
                return;
            }
            catch { /* Embedded dashboards may block fullscreen. */ }
        }
        if (!this.isConnected)
            return;
        if (typeof board.showPopover === 'function') {
            board.popover = 'manual';
            board.showPopover();
        }
        this.expanded = true;
        window.addEventListener('keydown', this.escape);
        this.requestUpdate();
    }
    ratio = 1;
    sceneWidth = 0;
    observedScene;
    resize = new ResizeObserver(([entry]) => {
        if (entry.target !== this.observedScene)
            return;
        const width = Math.floor(entry.contentRect.width);
        if (!width || width === this.sceneWidth)
            return;
        this.sceneWidth = width;
        if (this.view !== 'table')
            this.requestUpdate();
    });
    connectedCallback() {
        super.connectedCallback();
        this.previewLink = attachPreview(this, s => {
            this.selection = s;
            if (s)
                this.view = s.view;
            this.requestUpdate();
        });
        this.addEventListener('click', this.edit, true);
        this.requestUpdate();
        this.refresh();
    }
    disconnectedCallback() {
        this.reachability.schedule();
        this.resize.disconnect();
        this.observedScene = undefined;
        if (this.expanded)
            this.closeOverlay();
        this.localZoom.attach();
        this.globalZoom.attach();
        this.removeEventListener('click', this.edit, true);
        this.previewLink?.disconnect();
        this.previewLink = undefined;
        this.registry.disconnect();
        super.disconnectedCallback();
    }
    edit = (event) => {
        if (!this.selection)
            return;
        const path = event.composedPath();
        const el = path.find(e => e instanceof Element && e.hasAttribute('data-edit'));
        if (!(el instanceof Element))
            return;
        event.stopPropagation();
        const metric = path.find(e => e instanceof Element && e.hasAttribute('data-metric'));
        this.previewLink?.open({ view: this.view, target: el.getAttribute('data-edit'), metric: metric instanceof Element ? metric.getAttribute('data-metric') : undefined });
    };
    updated() {
        const scene = this.renderRoot.querySelector('.scene');
        if (this.isConnected && scene && scene !== this.observedScene) {
            this.resize.disconnect();
            this.observedScene = scene;
            this.resize.observe(scene);
        }
        const zoom = this.zoom;
        for (const z of [this.localZoom, this.globalZoom])
            if (z !== zoom)
                z.attach();
        if (this.isConnected)
            zoom?.attach(this.renderRoot.querySelector('.scene ha-card') ?? undefined);
        this.renderRoot.querySelectorAll('[data-edit]').forEach(el => el.toggleAttribute('data-selected', el.getAttribute('data-edit') === this.selection?.target));
    }
    setConfig(input) {
        const config = parseCard(input);
        if (this.config?.defaultView !== config.defaultView)
            this.view = this.selection?.view ?? config.defaultView;
        this.config = config;
        this.refresh();
    }
    set hass(ha) {
        const prev = this.ha;
        this.ha = ha;
        if (!this.model || prev.connection !== ha.connection || prev.user !== ha.user || prev.language !== ha.language || prev.locale?.language !== ha.locale?.language ||
            prev.entities !== ha.entities || prev.devices !== ha.devices || [...this.model.dependencies].some(id => prev.states[id] !== ha.states[id]))
            this.refresh();
    }
    refresh() {
        const c = this.config;
        if (!c || !this.isConnected)
            return;
        const key = this.previewLink ? '' : `infraboard:2:${this.ha.user?.id}:${location.pathname}:${c.local.title}`;
        if (key !== this.key) {
            this.key = key;
            this.options = {};
            this.network.load(key);
            try {
                if (key)
                    this.options = JSON.parse(localStorage.getItem(key) ?? '{}') ?? {};
            }
            catch { /* Storage is optional. */ }
        }
        this.registry.update(this.ha, c.devices.flatMap(d => d.sources.map(s => s.device_id)));
        const o = this.options;
        this.model = resolve({ ...c, offline: o.offline ?? c.offline, animations: o.animations ?? c.animations,
            local: { ...c.local, show_address: o.address ?? c.local.show_address, show_connections: o.connections ?? c.local.show_connections,
                roof: o.roof === false ? [] : o.roof && !c.local.roof.length ? ['online', 'offline', 'lan', 'wlan', 'aps'] : c.local.roof } }, new Registry(this.ha, this.registry.snapshot()), this.wlanHistory.read(c, this.ha.user?.id));
        this.wlanHistory.remember(this.model, !!this.previewLink);
        this.reachability.schedule(this.model.nextExpiry);
        this.requestUpdate();
    }
    editPath() {
        if (this.previewLink || !this.ha.user?.is_admin)
            return;
        let card, path;
        for (let n = this; n; n = n instanceof ShadowRoot ? n.host : n.parentNode) {
            if (!(n instanceof HTMLElement))
                continue;
            const host = n;
            if (n.localName === 'hui-card') {
                if (card)
                    return;
                card = n;
            }
            if (card && Array.isArray(host.cards) && host.cards.includes(card) && Array.isArray(host.path))
                path = [...host.path, 'cards', host.cards.indexOf(card)];
            if (n.localName === 'hui-view' && host.lovelace?.mode === 'storage' && !host.lovelace.config?.strategy)
                return path;
        }
    }
    getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6, min_rows: 4 }; }
    getCardSize() { return Math.ceil((this.ratio * (this.clientWidth || 480) + 52) / 50); }
    render() {
        const m = this.model;
        if (!m)
            return A;
        const t = translator(this.ha.language ?? this.ha.locale?.language);
        const local = this.view === 'local', path = this.editPath();
        const current = { offline: m.config.offline, address: m.show_address, connections: m.show_connections, roof: !!m.roof.length, animations: m.config.animations };
        const width = this.sceneWidth || this.clientWidth;
        const scene = local ? layout(m, width) : this.view === 'table' ? undefined : topologyDiagram(resolveTopology(m, t), 'Internet', t, width);
        this.ratio = scene ? scene.height / scene.width : Math.max(.4, m.devices.length * .09);
        const full = this.expanded || !!this.shadowRoot?.fullscreenElement;
        const fullLabel = t(full ? 'Exit fullscreen' : 'Fullscreen');
        return b `<div class=${this.expanded ? 'board expanded' : 'board'} style=${`--ib-font-scale:${m.config.fontScale}`} @fullscreenchange=${() => this.requestUpdate()}>
    <nav @click=${(e) => e.stopPropagation()}>${['Local', 'Table', 'Global'].map(label => {
            const v = label.toLowerCase();
            return b `<button type="button" aria-pressed=${this.view === v} @click=${() => {
                this.view = v;
                this.menu = false;
                this.previewLink?.navigate(v);
                this.requestUpdate();
            }}>${t(label)}</button>`;
        })}
      <span class="secondary-nav"></span>
      ${this.view === 'global' ? this.globalZoom.render(t) : A}
      ${scene || full ? b `<button title=${fullLabel} aria-label=${fullLabel} @click=${this.fullscreen}>
        <ha-icon .icon=${full ? 'mdi:fullscreen-exit' : 'mdi:fullscreen'}></ha-icon></button>` : A}
      <button title=${t('Display options')} aria-expanded=${this.menu} @click=${() => { this.menu = !this.menu; this.requestUpdate(); }}><ha-icon icon="mdi:tune"></ha-icon></button>
      ${path ? b `<button title=${t('Edit')} @click=${() => this.dispatchEvent(new CustomEvent('ll-edit-card', { detail: { path }, bubbles: true, composed: true }))}><ha-icon icon="mdi:cog"></ha-icon></button>` : A}
      ${this.menu ? b `<div class="options">${Object.keys(settings).map(k => b `<label><input type="checkbox" .checked=${current[k]}
        @change=${() => { this.options[k] = !current[k]; this.save(); }}>${t(settings[k])}</label>`)}
        <button @click=${() => { this.options = {}; this.save(); }}>${t('Reset')}</button></div>` : A}</nav>
      <div class="scene" ?data-diagram=${!!scene} ?data-zoomed=${this.zoom?.zoomed} ?data-animate=${m.config.animations} ?data-preview=${!!this.selection} style=${o(Object.fromEntries(Object.entries(m.config.colors).map(([k, v]) => [`--infraboard-${k}`, v])))}>
        ${!scene ? this.network.render(m, t) : 'content' in scene ? scene.content : diagram(scene, 'Internet', m.config.animations, this.selection ? m.config.local : undefined)}
        ${local ? this.localZoom.render(t) : A}
      </div></div>`;
    }
    save() {
        try {
            if (this.key)
                localStorage.setItem(this.key, JSON.stringify(this.options));
        }
        catch { /* Session only. */ }
        this.refresh();
    }
}
if (!customElements.get('infraboard-card'))
    customElements.define('infraboard-card', InfraBoardCard);
const dashboard = window;
dashboard.customCards ??= [];
if (!dashboard.customCards.some(c => c.type === 'infraboard-card'))
    dashboard.customCards.push({ type: 'infraboard-card', name: 'InfraBoard', description: 'Local and global infrastructure' });

export { InfraBoardCard };
