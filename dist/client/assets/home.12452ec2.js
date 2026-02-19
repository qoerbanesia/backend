import{R as s,u as va,r as w,d as wa,N as Ea,M as Na,H as ka,p as Aa}from"./index.0d99adc1.js";/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */const Sa={prefix:"fas",iconName:"comment-dots",icon:[512,512,[128172,62075,"commenting"],"f4ad","M256 448c141.4 0 256-93.1 256-208S397.4 32 256 32S0 125.1 0 240c0 45.1 17.7 86.8 47.7 120.9c-1.9 24.5-11.4 46.3-21.4 62.9c-5.5 9.2-11.1 16.6-15.2 21.6c-2.1 2.5-3.7 4.4-4.9 5.7c-.6 .6-1 1.1-1.3 1.4l-.3 .3c0 0 0 0 0 0c0 0 0 0 0 0s0 0 0 0s0 0 0 0c-4.6 4.6-5.9 11.4-3.4 17.4c2.5 6 8.3 9.9 14.8 9.9c28.7 0 57.6-8.9 81.6-19.3c22.9-10 42.4-21.9 54.3-30.6c31.8 11.5 67 17.9 104.1 17.9zM128 208a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm96 32a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"]};/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */function Pa(e,t,n){return(t=Ca(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Vt(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function f(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Vt(Object(n),!0).forEach(function(a){Pa(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Vt(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Oa(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t||"default");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ca(e){var t=Oa(e,"string");return typeof t=="symbol"?t:t+""}const Qt=()=>{};let tt={},Pn={},On=null,Cn={mark:Qt,measure:Qt};try{typeof window!="undefined"&&(tt=window),typeof document!="undefined"&&(Pn=document),typeof MutationObserver!="undefined"&&(On=MutationObserver),typeof performance!="undefined"&&(Cn=performance)}catch{}const{userAgent:Jt=""}=tt.navigator||{},Y=tt,x=Pn,Zt=On,de=Cn;Y.document;const W=!!x.documentElement&&!!x.head&&typeof x.addEventListener=="function"&&typeof x.createElement=="function",In=~Jt.indexOf("MSIE")||~Jt.indexOf("Trident/");var Ia=/fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,Ta=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i,Tn={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"}},Fa={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},Fn=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],P="classic",ve="duotone",_a="sharp",Ma="sharp-duotone",_n=[P,ve,_a,Ma],ja={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"}},La={"Font Awesome 6 Free":{900:"fas",400:"far"},"Font Awesome 6 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 6 Brands":{400:"fab",normal:"fab"},"Font Awesome 6 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 6 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 6 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"}},Ra=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}]]),za={classic:{solid:"fas",regular:"far",light:"fal",thin:"fat",brands:"fab"},duotone:{solid:"fad",regular:"fadr",light:"fadl",thin:"fadt"},sharp:{solid:"fass",regular:"fasr",light:"fasl",thin:"fast"},"sharp-duotone":{solid:"fasds",regular:"fasdr",light:"fasdl",thin:"fasdt"}},Wa=["fak","fa-kit","fakd","fa-kit-duotone"],en={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},Ua=["kit"],Da={kit:{"fa-kit":"fak"},"kit-duotone":{"fa-kit-duotone":"fakd"}},Ya=["fak","fakd"],Ha={kit:{fak:"fa-kit"},"kit-duotone":{fakd:"fa-kit-duotone"}},tn={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},pe={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},Ba=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],$a=["fak","fa-kit","fakd","fa-kit-duotone"],Ga={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},qa={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"}},Xa={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"]},Le={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"}},Ka=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands"],Re=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt",...Ba,...Ka],Va=["solid","regular","light","thin","duotone","brands"],Mn=[1,2,3,4,5,6,7,8,9,10],Qa=Mn.concat([11,12,13,14,15,16,17,18,19,20]),Ja=[...Object.keys(Xa),...Va,"2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","fw","inverse","layers-counter","layers-text","layers","li","pull-left","pull-right","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul",pe.GROUP,pe.SWAP_OPACITY,pe.PRIMARY,pe.SECONDARY].concat(Mn.map(e=>"".concat(e,"x"))).concat(Qa.map(e=>"w-".concat(e))),Za={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}};const R="___FONT_AWESOME___",ze=16,jn="fa",Ln="svg-inline--fa",G="data-fa-i2svg",We="data-fa-pseudo-element",er="data-fa-pseudo-element-pending",nt="data-prefix",at="data-icon",nn="fontawesome-i2svg",tr="async",nr=["HTML","HEAD","STYLE","SCRIPT"],Rn=(()=>{try{return!0}catch{return!1}})();function oe(e){return new Proxy(e,{get(t,n){return n in t?t[n]:t[P]}})}const zn=f({},Tn);zn[P]=f(f(f(f({},{"fa-duotone":"duotone"}),Tn[P]),en.kit),en["kit-duotone"]);const ar=oe(zn),Ue=f({},za);Ue[P]=f(f(f(f({},{duotone:"fad"}),Ue[P]),tn.kit),tn["kit-duotone"]);const an=oe(Ue),De=f({},Le);De[P]=f(f({},De[P]),Ha.kit);const rt=oe(De),Ye=f({},qa);Ye[P]=f(f({},Ye[P]),Da.kit);oe(Ye);const rr=Ia,Wn="fa-layers-text",sr=Ta,ir=f({},ja);oe(ir);const or=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],Ce=Fa,lr=[...Ua,...Ja],ae=Y.FontAwesomeConfig||{};function cr(e){var t=x.querySelector("script["+e+"]");if(t)return t.getAttribute(e)}function fr(e){return e===""?!0:e==="false"?!1:e==="true"?!0:e}x&&typeof x.querySelector=="function"&&[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-auto-a11y","autoA11y"],["data-search-pseudo-elements","searchPseudoElements"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]].forEach(t=>{let[n,a]=t;const r=fr(cr(n));r!=null&&(ae[a]=r)});const Un={styleDefault:"solid",familyDefault:P,cssPrefix:jn,replacementClass:Ln,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};ae.familyPrefix&&(ae.cssPrefix=ae.familyPrefix);const J=f(f({},Un),ae);J.autoReplaceSvg||(J.observeMutations=!1);const d={};Object.keys(Un).forEach(e=>{Object.defineProperty(d,e,{enumerable:!0,set:function(t){J[e]=t,re.forEach(n=>n(d))},get:function(){return J[e]}})});Object.defineProperty(d,"familyPrefix",{enumerable:!0,set:function(e){J.cssPrefix=e,re.forEach(t=>t(d))},get:function(){return J.cssPrefix}});Y.FontAwesomeConfig=d;const re=[];function ur(e){return re.push(e),()=>{re.splice(re.indexOf(e),1)}}const D=ze,j={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function mr(e){if(!e||!W)return;const t=x.createElement("style");t.setAttribute("type","text/css"),t.innerHTML=e;const n=x.head.childNodes;let a=null;for(let r=n.length-1;r>-1;r--){const i=n[r],l=(i.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(l)>-1&&(a=i)}return x.head.insertBefore(t,a),e}const dr="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function se(){let e=12,t="";for(;e-- >0;)t+=dr[Math.random()*62|0];return t}function Z(e){const t=[];for(let n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function st(e){return e.classList?Z(e.classList):(e.getAttribute("class")||"").split(" ").filter(t=>t)}function Dn(e){return"".concat(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function pr(e){return Object.keys(e||{}).reduce((t,n)=>t+"".concat(n,'="').concat(Dn(e[n]),'" '),"").trim()}function we(e){return Object.keys(e||{}).reduce((t,n)=>t+"".concat(n,": ").concat(e[n].trim(),";"),"")}function it(e){return e.size!==j.size||e.x!==j.x||e.y!==j.y||e.rotate!==j.rotate||e.flipX||e.flipY}function gr(e){let{transform:t,containerWidth:n,iconWidth:a}=e;const r={transform:"translate(".concat(n/2," 256)")},i="translate(".concat(t.x*32,", ").concat(t.y*32,") "),l="scale(".concat(t.size/16*(t.flipX?-1:1),", ").concat(t.size/16*(t.flipY?-1:1),") "),c="rotate(".concat(t.rotate," 0 0)"),m={transform:"".concat(i," ").concat(l," ").concat(c)},o={transform:"translate(".concat(a/2*-1," -256)")};return{outer:r,inner:m,path:o}}function hr(e){let{transform:t,width:n=ze,height:a=ze,startCentered:r=!1}=e,i="";return r&&In?i+="translate(".concat(t.x/D-n/2,"em, ").concat(t.y/D-a/2,"em) "):r?i+="translate(calc(-50% + ".concat(t.x/D,"em), calc(-50% + ").concat(t.y/D,"em)) "):i+="translate(".concat(t.x/D,"em, ").concat(t.y/D,"em) "),i+="scale(".concat(t.size/D*(t.flipX?-1:1),", ").concat(t.size/D*(t.flipY?-1:1),") "),i+="rotate(".concat(t.rotate,"deg) "),i}var br=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Pro";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Pro";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-regular: normal 400 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-light: normal 300 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-thin: normal 100 1em/1 "Font Awesome 6 Duotone";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-duotone-solid: normal 900 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-regular: normal 400 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-light: normal 300 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-thin: normal 100 1em/1 "Font Awesome 6 Sharp Duotone";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    animation-delay: -1ms;
    animation-duration: 1ms;
    animation-iteration-count: 1;
    transition-delay: 0s;
    transition-duration: 0s;
  }
}
@keyframes fa-beat {
  0%, 90% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
  }
  10% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    transform: scale(1, 1) translateY(0);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-flip {
  50% {
    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(-15deg);
  }
  4% {
    transform: rotate(15deg);
  }
  8%, 24% {
    transform: rotate(-18deg);
  }
  12%, 28% {
    transform: rotate(18deg);
  }
  16% {
    transform: rotate(-22deg);
  }
  20% {
    transform: rotate(22deg);
  }
  32% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(12deg);
  }
  40%, 100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}`;function Yn(){const e=jn,t=Ln,n=d.cssPrefix,a=d.replacementClass;let r=br;if(n!==e||a!==t){const i=new RegExp("\\.".concat(e,"\\-"),"g"),l=new RegExp("\\--".concat(e,"\\-"),"g"),c=new RegExp("\\.".concat(t),"g");r=r.replace(i,".".concat(n,"-")).replace(l,"--".concat(n,"-")).replace(c,".".concat(a))}return r}let rn=!1;function Ie(){d.autoAddCss&&!rn&&(mr(Yn()),rn=!0)}var yr={mixout(){return{dom:{css:Yn,insertCss:Ie}}},hooks(){return{beforeDOMElementCreation(){Ie()},beforeI2svg(){Ie()}}}};const z=Y||{};z[R]||(z[R]={});z[R].styles||(z[R].styles={});z[R].hooks||(z[R].hooks={});z[R].shims||(z[R].shims=[]);var L=z[R];const Hn=[],Bn=function(){x.removeEventListener("DOMContentLoaded",Bn),be=1,Hn.map(e=>e())};let be=!1;W&&(be=(x.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(x.readyState),be||x.addEventListener("DOMContentLoaded",Bn));function xr(e){!W||(be?setTimeout(e,0):Hn.push(e))}function le(e){const{tag:t,attributes:n={},children:a=[]}=e;return typeof e=="string"?Dn(e):"<".concat(t," ").concat(pr(n),">").concat(a.map(le).join(""),"</").concat(t,">")}function sn(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}var vr=function(t,n){return function(a,r,i,l){return t.call(n,a,r,i,l)}},Te=function(t,n,a,r){var i=Object.keys(t),l=i.length,c=r!==void 0?vr(n,r):n,m,o,p;for(a===void 0?(m=1,p=t[i[0]]):(m=0,p=a);m<l;m++)o=i[m],p=c(p,t[o],o,t);return p};function wr(e){const t=[];let n=0;const a=e.length;for(;n<a;){const r=e.charCodeAt(n++);if(r>=55296&&r<=56319&&n<a){const i=e.charCodeAt(n++);(i&64512)==56320?t.push(((r&1023)<<10)+(i&1023)+65536):(t.push(r),n--)}else t.push(r)}return t}function He(e){const t=wr(e);return t.length===1?t[0].toString(16):null}function Er(e,t){const n=e.length;let a=e.charCodeAt(t),r;return a>=55296&&a<=56319&&n>t+1&&(r=e.charCodeAt(t+1),r>=56320&&r<=57343)?(a-55296)*1024+r-56320+65536:a}function on(e){return Object.keys(e).reduce((t,n)=>{const a=e[n];return!!a.icon?t[a.iconName]=a.icon:t[n]=a,t},{})}function Be(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const{skipHooks:a=!1}=n,r=on(t);typeof L.hooks.addPack=="function"&&!a?L.hooks.addPack(e,on(t)):L.styles[e]=f(f({},L.styles[e]||{}),r),e==="fas"&&Be("fa",t)}const{styles:ie,shims:Nr}=L,$n=Object.keys(rt),kr=$n.reduce((e,t)=>(e[t]=Object.keys(rt[t]),e),{});let ot=null,Gn={},qn={},Xn={},Kn={},Vn={};function Ar(e){return~lr.indexOf(e)}function Sr(e,t){const n=t.split("-"),a=n[0],r=n.slice(1).join("-");return a===e&&r!==""&&!Ar(r)?r:null}const Qn=()=>{const e=a=>Te(ie,(r,i,l)=>(r[l]=Te(i,a,{}),r),{});Gn=e((a,r,i)=>(r[3]&&(a[r[3]]=i),r[2]&&r[2].filter(c=>typeof c=="number").forEach(c=>{a[c.toString(16)]=i}),a)),qn=e((a,r,i)=>(a[i]=i,r[2]&&r[2].filter(c=>typeof c=="string").forEach(c=>{a[c]=i}),a)),Vn=e((a,r,i)=>{const l=r[2];return a[i]=i,l.forEach(c=>{a[c]=i}),a});const t="far"in ie||d.autoFetchSvg,n=Te(Nr,(a,r)=>{const i=r[0];let l=r[1];const c=r[2];return l==="far"&&!t&&(l="fas"),typeof i=="string"&&(a.names[i]={prefix:l,iconName:c}),typeof i=="number"&&(a.unicodes[i.toString(16)]={prefix:l,iconName:c}),a},{names:{},unicodes:{}});Xn=n.names,Kn=n.unicodes,ot=Ee(d.styleDefault,{family:d.familyDefault})};ur(e=>{ot=Ee(e.styleDefault,{family:d.familyDefault})});Qn();function lt(e,t){return(Gn[e]||{})[t]}function Pr(e,t){return(qn[e]||{})[t]}function $(e,t){return(Vn[e]||{})[t]}function Jn(e){return Xn[e]||{prefix:null,iconName:null}}function Or(e){const t=Kn[e],n=lt("fas",e);return t||(n?{prefix:"fas",iconName:n}:null)||{prefix:null,iconName:null}}function H(){return ot}const Zn=()=>({prefix:null,iconName:null,rest:[]});function Cr(e){let t=P;const n=$n.reduce((a,r)=>(a[r]="".concat(d.cssPrefix,"-").concat(r),a),{});return _n.forEach(a=>{(e.includes(n[a])||e.some(r=>kr[a].includes(r)))&&(t=a)}),t}function Ee(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{family:n=P}=t,a=ar[n][e];if(n===ve&&!e)return"fad";const r=an[n][e]||an[n][a],i=e in L.styles?e:null;return r||i||null}function Ir(e){let t=[],n=null;return e.forEach(a=>{const r=Sr(d.cssPrefix,a);r?n=r:a&&t.push(a)}),{iconName:n,rest:t}}function ln(e){return e.sort().filter((t,n,a)=>a.indexOf(t)===n)}function Ne(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{skipLookups:n=!1}=t;let a=null;const r=Re.concat($a),i=ln(e.filter(y=>r.includes(y))),l=ln(e.filter(y=>!Re.includes(y))),c=i.filter(y=>(a=y,!Fn.includes(y))),[m=null]=c,o=Cr(i),p=f(f({},Ir(l)),{},{prefix:Ee(m,{family:o})});return f(f(f({},p),Mr({values:e,family:o,styles:ie,config:d,canonical:p,givenPrefix:a})),Tr(n,a,p))}function Tr(e,t,n){let{prefix:a,iconName:r}=n;if(e||!a||!r)return{prefix:a,iconName:r};const i=t==="fa"?Jn(r):{},l=$(a,r);return r=i.iconName||l||r,a=i.prefix||a,a==="far"&&!ie.far&&ie.fas&&!d.autoFetchSvg&&(a="fas"),{prefix:a,iconName:r}}const Fr=_n.filter(e=>e!==P||e!==ve),_r=Object.keys(Le).filter(e=>e!==P).map(e=>Object.keys(Le[e])).flat();function Mr(e){const{values:t,family:n,canonical:a,givenPrefix:r="",styles:i={},config:l={}}=e,c=n===ve,m=t.includes("fa-duotone")||t.includes("fad"),o=l.familyDefault==="duotone",p=a.prefix==="fad"||a.prefix==="fa-duotone";if(!c&&(m||o||p)&&(a.prefix="fad"),(t.includes("fa-brands")||t.includes("fab"))&&(a.prefix="fab"),!a.prefix&&Fr.includes(n)&&(Object.keys(i).find(g=>_r.includes(g))||l.autoFetchSvg)){const g=Ra.get(n).defaultShortPrefixId;a.prefix=g,a.iconName=$(a.prefix,a.iconName)||a.iconName}return(a.prefix==="fa"||r==="fa")&&(a.prefix=H()||"fas"),a}class jr{constructor(){this.definitions={}}add(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];const r=n.reduce(this._pullDefinitions,{});Object.keys(r).forEach(i=>{this.definitions[i]=f(f({},this.definitions[i]||{}),r[i]),Be(i,r[i]);const l=rt[P][i];l&&Be(l,r[i]),Qn()})}reset(){this.definitions={}}_pullDefinitions(t,n){const a=n.prefix&&n.iconName&&n.icon?{0:n}:n;return Object.keys(a).map(r=>{const{prefix:i,iconName:l,icon:c}=a[r],m=c[2];t[i]||(t[i]={}),m.length>0&&m.forEach(o=>{typeof o=="string"&&(t[i][o]=c)}),t[i][l]=c}),t}}let cn=[],K={};const Q={},Lr=Object.keys(Q);function Rr(e,t){let{mixoutsTo:n}=t;return cn=e,K={},Object.keys(Q).forEach(a=>{Lr.indexOf(a)===-1&&delete Q[a]}),cn.forEach(a=>{const r=a.mixout?a.mixout():{};if(Object.keys(r).forEach(i=>{typeof r[i]=="function"&&(n[i]=r[i]),typeof r[i]=="object"&&Object.keys(r[i]).forEach(l=>{n[i]||(n[i]={}),n[i][l]=r[i][l]})}),a.hooks){const i=a.hooks();Object.keys(i).forEach(l=>{K[l]||(K[l]=[]),K[l].push(i[l])})}a.provides&&a.provides(Q)}),n}function $e(e,t){for(var n=arguments.length,a=new Array(n>2?n-2:0),r=2;r<n;r++)a[r-2]=arguments[r];return(K[e]||[]).forEach(l=>{t=l.apply(null,[t,...a])}),t}function q(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),a=1;a<t;a++)n[a-1]=arguments[a];(K[e]||[]).forEach(i=>{i.apply(null,n)})}function B(){const e=arguments[0],t=Array.prototype.slice.call(arguments,1);return Q[e]?Q[e].apply(null,t):void 0}function Ge(e){e.prefix==="fa"&&(e.prefix="fas");let{iconName:t}=e;const n=e.prefix||H();if(!!t)return t=$(n,t)||t,sn(ea.definitions,n,t)||sn(L.styles,n,t)}const ea=new jr,zr=()=>{d.autoReplaceSvg=!1,d.observeMutations=!1,q("noAuto")},Wr={i2svg:function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return W?(q("beforeI2svg",e),B("pseudoElements2svg",e),B("i2svg",e)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const{autoReplaceSvgRoot:t}=e;d.autoReplaceSvg===!1&&(d.autoReplaceSvg=!0),d.observeMutations=!0,xr(()=>{Dr({autoReplaceSvgRoot:t}),q("watch",e)})}},Ur={icon:e=>{if(e===null)return null;if(typeof e=="object"&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:$(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){const t=e[1].indexOf("fa-")===0?e[1].slice(3):e[1],n=Ee(e[0]);return{prefix:n,iconName:$(n,t)||t}}if(typeof e=="string"&&(e.indexOf("".concat(d.cssPrefix,"-"))>-1||e.match(rr))){const t=Ne(e.split(" "),{skipLookups:!0});return{prefix:t.prefix||H(),iconName:$(t.prefix,t.iconName)||t.iconName}}if(typeof e=="string"){const t=H();return{prefix:t,iconName:$(t,e)||e}}}},F={noAuto:zr,config:d,dom:Wr,parse:Ur,library:ea,findIconDefinition:Ge,toHtml:le},Dr=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const{autoReplaceSvgRoot:t=x}=e;(Object.keys(L.styles).length>0||d.autoFetchSvg)&&W&&d.autoReplaceSvg&&F.dom.i2svg({node:t})};function ke(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(n=>le(n))}}),Object.defineProperty(e,"node",{get:function(){if(!W)return;const n=x.createElement("div");return n.innerHTML=e.html,n.children}}),e}function Yr(e){let{children:t,main:n,mask:a,attributes:r,styles:i,transform:l}=e;if(it(l)&&n.found&&!a.found){const{width:c,height:m}=n,o={x:c/m/2,y:.5};r.style=we(f(f({},i),{},{"transform-origin":"".concat(o.x+l.x/16,"em ").concat(o.y+l.y/16,"em")}))}return[{tag:"svg",attributes:r,children:t}]}function Hr(e){let{prefix:t,iconName:n,children:a,attributes:r,symbol:i}=e;const l=i===!0?"".concat(t,"-").concat(d.cssPrefix,"-").concat(n):i;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:f(f({},r),{},{id:l}),children:a}]}]}function ct(e){const{icons:{main:t,mask:n},prefix:a,iconName:r,transform:i,symbol:l,title:c,maskId:m,titleId:o,extra:p,watchable:y=!1}=e,{width:g,height:E}=n.found?n:t,O=Ya.includes(a),C=[d.replacementClass,r?"".concat(d.cssPrefix,"-").concat(r):""].filter(I=>p.classes.indexOf(I)===-1).filter(I=>I!==""||!!I).concat(p.classes).join(" ");let v={children:[],attributes:f(f({},p.attributes),{},{"data-prefix":a,"data-icon":r,class:C,role:p.attributes.role||"img",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 ".concat(g," ").concat(E)})};const k=O&&!~p.classes.indexOf("fa-fw")?{width:"".concat(g/E*16*.0625,"em")}:{};y&&(v.attributes[G]=""),c&&(v.children.push({tag:"title",attributes:{id:v.attributes["aria-labelledby"]||"title-".concat(o||se())},children:[c]}),delete v.attributes.title);const N=f(f({},v),{},{prefix:a,iconName:r,main:t,mask:n,maskId:m,transform:i,symbol:l,styles:f(f({},k),p.styles)}),{children:A,attributes:_}=n.found&&t.found?B("generateAbstractMask",N)||{children:[],attributes:{}}:B("generateAbstractIcon",N)||{children:[],attributes:{}};return N.children=A,N.attributes=_,l?Hr(N):Yr(N)}function fn(e){const{content:t,width:n,height:a,transform:r,title:i,extra:l,watchable:c=!1}=e,m=f(f(f({},l.attributes),i?{title:i}:{}),{},{class:l.classes.join(" ")});c&&(m[G]="");const o=f({},l.styles);it(r)&&(o.transform=hr({transform:r,startCentered:!0,width:n,height:a}),o["-webkit-transform"]=o.transform);const p=we(o);p.length>0&&(m.style=p);const y=[];return y.push({tag:"span",attributes:m,children:[t]}),i&&y.push({tag:"span",attributes:{class:"sr-only"},children:[i]}),y}function Br(e){const{content:t,title:n,extra:a}=e,r=f(f(f({},a.attributes),n?{title:n}:{}),{},{class:a.classes.join(" ")}),i=we(a.styles);i.length>0&&(r.style=i);const l=[];return l.push({tag:"span",attributes:r,children:[t]}),n&&l.push({tag:"span",attributes:{class:"sr-only"},children:[n]}),l}const{styles:Fe}=L;function qe(e){const t=e[0],n=e[1],[a]=e.slice(4);let r=null;return Array.isArray(a)?r={tag:"g",attributes:{class:"".concat(d.cssPrefix,"-").concat(Ce.GROUP)},children:[{tag:"path",attributes:{class:"".concat(d.cssPrefix,"-").concat(Ce.SECONDARY),fill:"currentColor",d:a[0]}},{tag:"path",attributes:{class:"".concat(d.cssPrefix,"-").concat(Ce.PRIMARY),fill:"currentColor",d:a[1]}}]}:r={tag:"path",attributes:{fill:"currentColor",d:a}},{found:!0,width:t,height:n,icon:r}}const $r={found:!1,width:512,height:512};function Gr(e,t){!Rn&&!d.showMissingIcons&&e&&console.error('Icon with name "'.concat(e,'" and prefix "').concat(t,'" is missing.'))}function Xe(e,t){let n=t;return t==="fa"&&d.styleDefault!==null&&(t=H()),new Promise((a,r)=>{if(n==="fa"){const i=Jn(e)||{};e=i.iconName||e,t=i.prefix||t}if(e&&t&&Fe[t]&&Fe[t][e]){const i=Fe[t][e];return a(qe(i))}Gr(e,t),a(f(f({},$r),{},{icon:d.showMissingIcons&&e?B("missingIconAbstract")||{}:{}}))})}const un=()=>{},Ke=d.measurePerformance&&de&&de.mark&&de.measure?de:{mark:un,measure:un},ne='FA "6.7.2"',qr=e=>(Ke.mark("".concat(ne," ").concat(e," begins")),()=>ta(e)),ta=e=>{Ke.mark("".concat(ne," ").concat(e," ends")),Ke.measure("".concat(ne," ").concat(e),"".concat(ne," ").concat(e," begins"),"".concat(ne," ").concat(e," ends"))};var ft={begin:qr,end:ta};const ge=()=>{};function mn(e){return typeof(e.getAttribute?e.getAttribute(G):null)=="string"}function Xr(e){const t=e.getAttribute?e.getAttribute(nt):null,n=e.getAttribute?e.getAttribute(at):null;return t&&n}function Kr(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(d.replacementClass)}function Vr(){return d.autoReplaceSvg===!0?he.replace:he[d.autoReplaceSvg]||he.replace}function Qr(e){return x.createElementNS("http://www.w3.org/2000/svg",e)}function Jr(e){return x.createElement(e)}function na(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{ceFn:n=e.tag==="svg"?Qr:Jr}=t;if(typeof e=="string")return x.createTextNode(e);const a=n(e.tag);return Object.keys(e.attributes||[]).forEach(function(i){a.setAttribute(i,e.attributes[i])}),(e.children||[]).forEach(function(i){a.appendChild(na(i,{ceFn:n}))}),a}function Zr(e){let t=" ".concat(e.outerHTML," ");return t="".concat(t,"Font Awesome fontawesome.com "),t}const he={replace:function(e){const t=e[0];if(t.parentNode)if(e[1].forEach(n=>{t.parentNode.insertBefore(na(n),t)}),t.getAttribute(G)===null&&d.keepOriginalSource){let n=x.createComment(Zr(t));t.parentNode.replaceChild(n,t)}else t.remove()},nest:function(e){const t=e[0],n=e[1];if(~st(t).indexOf(d.replacementClass))return he.replace(e);const a=new RegExp("".concat(d.cssPrefix,"-.*"));if(delete n[0].attributes.id,n[0].attributes.class){const i=n[0].attributes.class.split(" ").reduce((l,c)=>(c===d.replacementClass||c.match(a)?l.toSvg.push(c):l.toNode.push(c),l),{toNode:[],toSvg:[]});n[0].attributes.class=i.toSvg.join(" "),i.toNode.length===0?t.removeAttribute("class"):t.setAttribute("class",i.toNode.join(" "))}const r=n.map(i=>le(i)).join(`
`);t.setAttribute(G,""),t.innerHTML=r}};function dn(e){e()}function aa(e,t){const n=typeof t=="function"?t:ge;if(e.length===0)n();else{let a=dn;d.mutateApproach===tr&&(a=Y.requestAnimationFrame||dn),a(()=>{const r=Vr(),i=ft.begin("mutate");e.map(r),i(),n()})}}let ut=!1;function ra(){ut=!0}function Ve(){ut=!1}let ye=null;function pn(e){if(!Zt||!d.observeMutations)return;const{treeCallback:t=ge,nodeCallback:n=ge,pseudoElementsCallback:a=ge,observeMutationsRoot:r=x}=e;ye=new Zt(i=>{if(ut)return;const l=H();Z(i).forEach(c=>{if(c.type==="childList"&&c.addedNodes.length>0&&!mn(c.addedNodes[0])&&(d.searchPseudoElements&&a(c.target),t(c.target)),c.type==="attributes"&&c.target.parentNode&&d.searchPseudoElements&&a(c.target.parentNode),c.type==="attributes"&&mn(c.target)&&~or.indexOf(c.attributeName))if(c.attributeName==="class"&&Xr(c.target)){const{prefix:m,iconName:o}=Ne(st(c.target));c.target.setAttribute(nt,m||l),o&&c.target.setAttribute(at,o)}else Kr(c.target)&&n(c.target)})}),W&&ye.observe(r,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}function es(){!ye||ye.disconnect()}function ts(e){const t=e.getAttribute("style");let n=[];return t&&(n=t.split(";").reduce((a,r)=>{const i=r.split(":"),l=i[0],c=i.slice(1);return l&&c.length>0&&(a[l]=c.join(":").trim()),a},{})),n}function ns(e){const t=e.getAttribute("data-prefix"),n=e.getAttribute("data-icon"),a=e.innerText!==void 0?e.innerText.trim():"";let r=Ne(st(e));return r.prefix||(r.prefix=H()),t&&n&&(r.prefix=t,r.iconName=n),r.iconName&&r.prefix||(r.prefix&&a.length>0&&(r.iconName=Pr(r.prefix,e.innerText)||lt(r.prefix,He(e.innerText))),!r.iconName&&d.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(r.iconName=e.firstChild.data)),r}function as(e){const t=Z(e.attributes).reduce((r,i)=>(r.name!=="class"&&r.name!=="style"&&(r[i.name]=i.value),r),{}),n=e.getAttribute("title"),a=e.getAttribute("data-fa-title-id");return d.autoA11y&&(n?t["aria-labelledby"]="".concat(d.replacementClass,"-title-").concat(a||se()):(t["aria-hidden"]="true",t.focusable="false")),t}function rs(){return{iconName:null,title:null,titleId:null,prefix:null,transform:j,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function gn(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0};const{iconName:n,prefix:a,rest:r}=ns(e),i=as(e),l=$e("parseNodeAttributes",{},e);let c=t.styleParser?ts(e):[];return f({iconName:n,title:e.getAttribute("title"),titleId:e.getAttribute("data-fa-title-id"),prefix:a,transform:j,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:r,styles:c,attributes:i}},l)}const{styles:ss}=L;function sa(e){const t=d.autoReplaceSvg==="nest"?gn(e,{styleParser:!1}):gn(e);return~t.extra.classes.indexOf(Wn)?B("generateLayersText",e,t):B("generateSvgReplacementMutation",e,t)}function is(){return[...Wa,...Re]}function hn(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!W)return Promise.resolve();const n=x.documentElement.classList,a=p=>n.add("".concat(nn,"-").concat(p)),r=p=>n.remove("".concat(nn,"-").concat(p)),i=d.autoFetchSvg?is():Fn.concat(Object.keys(ss));i.includes("fa")||i.push("fa");const l=[".".concat(Wn,":not([").concat(G,"])")].concat(i.map(p=>".".concat(p,":not([").concat(G,"])"))).join(", ");if(l.length===0)return Promise.resolve();let c=[];try{c=Z(e.querySelectorAll(l))}catch{}if(c.length>0)a("pending"),r("complete");else return Promise.resolve();const m=ft.begin("onTree"),o=c.reduce((p,y)=>{try{const g=sa(y);g&&p.push(g)}catch(g){Rn||g.name==="MissingIcon"&&console.error(g)}return p},[]);return new Promise((p,y)=>{Promise.all(o).then(g=>{aa(g,()=>{a("active"),a("complete"),r("pending"),typeof t=="function"&&t(),m(),p()})}).catch(g=>{m(),y(g)})})}function os(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;sa(e).then(n=>{n&&aa([n],t)})}function ls(e){return function(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const a=(t||{}).icon?t:Ge(t||{});let{mask:r}=n;return r&&(r=(r||{}).icon?r:Ge(r||{})),e(a,f(f({},n),{},{mask:r}))}}const cs=function(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{transform:n=j,symbol:a=!1,mask:r=null,maskId:i=null,title:l=null,titleId:c=null,classes:m=[],attributes:o={},styles:p={}}=t;if(!e)return;const{prefix:y,iconName:g,icon:E}=e;return ke(f({type:"icon"},e),()=>(q("beforeDOMElementCreation",{iconDefinition:e,params:t}),d.autoA11y&&(l?o["aria-labelledby"]="".concat(d.replacementClass,"-title-").concat(c||se()):(o["aria-hidden"]="true",o.focusable="false")),ct({icons:{main:qe(E),mask:r?qe(r.icon):{found:!1,width:null,height:null,icon:{}}},prefix:y,iconName:g,transform:f(f({},j),n),symbol:a,title:l,maskId:i,titleId:c,extra:{attributes:o,styles:p,classes:m}})))};var fs={mixout(){return{icon:ls(cs)}},hooks(){return{mutationObserverCallbacks(e){return e.treeCallback=hn,e.nodeCallback=os,e}}},provides(e){e.i2svg=function(t){const{node:n=x,callback:a=()=>{}}=t;return hn(n,a)},e.generateSvgReplacementMutation=function(t,n){const{iconName:a,title:r,titleId:i,prefix:l,transform:c,symbol:m,mask:o,maskId:p,extra:y}=n;return new Promise((g,E)=>{Promise.all([Xe(a,l),o.iconName?Xe(o.iconName,o.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(O=>{let[C,v]=O;g([t,ct({icons:{main:C,mask:v},prefix:l,iconName:a,transform:c,symbol:m,maskId:p,title:r,titleId:i,extra:y,watchable:!0})])}).catch(E)})},e.generateAbstractIcon=function(t){let{children:n,attributes:a,main:r,transform:i,styles:l}=t;const c=we(l);c.length>0&&(a.style=c);let m;return it(i)&&(m=B("generateAbstractTransformGrouping",{main:r,transform:i,containerWidth:r.width,iconWidth:r.width})),n.push(m||r.icon),{children:n,attributes:a}}}},us={mixout(){return{layer(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{classes:n=[]}=t;return ke({type:"layer"},()=>{q("beforeDOMElementCreation",{assembler:e,params:t});let a=[];return e(r=>{Array.isArray(r)?r.map(i=>{a=a.concat(i.abstract)}):a=a.concat(r.abstract)}),[{tag:"span",attributes:{class:["".concat(d.cssPrefix,"-layers"),...n].join(" ")},children:a}]})}}}},ms={mixout(){return{counter(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{title:n=null,classes:a=[],attributes:r={},styles:i={}}=t;return ke({type:"counter",content:e},()=>(q("beforeDOMElementCreation",{content:e,params:t}),Br({content:e.toString(),title:n,extra:{attributes:r,styles:i,classes:["".concat(d.cssPrefix,"-layers-counter"),...a]}})))}}}},ds={mixout(){return{text(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{transform:n=j,title:a=null,classes:r=[],attributes:i={},styles:l={}}=t;return ke({type:"text",content:e},()=>(q("beforeDOMElementCreation",{content:e,params:t}),fn({content:e,transform:f(f({},j),n),title:a,extra:{attributes:i,styles:l,classes:["".concat(d.cssPrefix,"-layers-text"),...r]}})))}}},provides(e){e.generateLayersText=function(t,n){const{title:a,transform:r,extra:i}=n;let l=null,c=null;if(In){const m=parseInt(getComputedStyle(t).fontSize,10),o=t.getBoundingClientRect();l=o.width/m,c=o.height/m}return d.autoA11y&&!a&&(i.attributes["aria-hidden"]="true"),Promise.resolve([t,fn({content:t.innerHTML,width:l,height:c,transform:r,title:a,extra:i,watchable:!0})])}}};const ps=new RegExp('"',"ug"),bn=[1105920,1112319],yn=f(f(f(f({},{FontAwesome:{normal:"fas",400:"fas"}}),La),Za),Ga),Qe=Object.keys(yn).reduce((e,t)=>(e[t.toLowerCase()]=yn[t],e),{}),gs=Object.keys(Qe).reduce((e,t)=>{const n=Qe[t];return e[t]=n[900]||[...Object.entries(n)][0][1],e},{});function hs(e){const t=e.replace(ps,""),n=Er(t,0),a=n>=bn[0]&&n<=bn[1],r=t.length===2?t[0]===t[1]:!1;return{value:He(r?t[0]:t),isSecondary:a||r}}function bs(e,t){const n=e.replace(/^['"]|['"]$/g,"").toLowerCase(),a=parseInt(t),r=isNaN(a)?"normal":a;return(Qe[n]||{})[r]||gs[n]}function xn(e,t){const n="".concat(er).concat(t.replace(":","-"));return new Promise((a,r)=>{if(e.getAttribute(n)!==null)return a();const l=Z(e.children).filter(g=>g.getAttribute(We)===t)[0],c=Y.getComputedStyle(e,t),m=c.getPropertyValue("font-family"),o=m.match(sr),p=c.getPropertyValue("font-weight"),y=c.getPropertyValue("content");if(l&&!o)return e.removeChild(l),a();if(o&&y!=="none"&&y!==""){const g=c.getPropertyValue("content");let E=bs(m,p);const{value:O,isSecondary:C}=hs(g),v=o[0].startsWith("FontAwesome");let k=lt(E,O),N=k;if(v){const A=Or(O);A.iconName&&A.prefix&&(k=A.iconName,E=A.prefix)}if(k&&!C&&(!l||l.getAttribute(nt)!==E||l.getAttribute(at)!==N)){e.setAttribute(n,N),l&&e.removeChild(l);const A=rs(),{extra:_}=A;_.attributes[We]=t,Xe(k,E).then(I=>{const ee=ct(f(f({},A),{},{icons:{main:I,mask:Zn()},prefix:E,iconName:N,extra:_,watchable:!0})),X=x.createElementNS("http://www.w3.org/2000/svg","svg");t==="::before"?e.insertBefore(X,e.firstChild):e.appendChild(X),X.outerHTML=ee.map(Ae=>le(Ae)).join(`
`),e.removeAttribute(n),a()}).catch(r)}else a()}else a()})}function ys(e){return Promise.all([xn(e,"::before"),xn(e,"::after")])}function xs(e){return e.parentNode!==document.head&&!~nr.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(We)&&(!e.parentNode||e.parentNode.tagName!=="svg")}function vn(e){if(!!W)return new Promise((t,n)=>{const a=Z(e.querySelectorAll("*")).filter(xs).map(ys),r=ft.begin("searchPseudoElements");ra(),Promise.all(a).then(()=>{r(),Ve(),t()}).catch(()=>{r(),Ve(),n()})})}var vs={hooks(){return{mutationObserverCallbacks(e){return e.pseudoElementsCallback=vn,e}}},provides(e){e.pseudoElements2svg=function(t){const{node:n=x}=t;d.searchPseudoElements&&vn(n)}}};let wn=!1;var ws={mixout(){return{dom:{unwatch(){ra(),wn=!0}}}},hooks(){return{bootstrap(){pn($e("mutationObserverCallbacks",{}))},noAuto(){es()},watch(e){const{observeMutationsRoot:t}=e;wn?Ve():pn($e("mutationObserverCallbacks",{observeMutationsRoot:t}))}}}};const En=e=>{let t={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return e.toLowerCase().split(" ").reduce((n,a)=>{const r=a.toLowerCase().split("-"),i=r[0];let l=r.slice(1).join("-");if(i&&l==="h")return n.flipX=!0,n;if(i&&l==="v")return n.flipY=!0,n;if(l=parseFloat(l),isNaN(l))return n;switch(i){case"grow":n.size=n.size+l;break;case"shrink":n.size=n.size-l;break;case"left":n.x=n.x-l;break;case"right":n.x=n.x+l;break;case"up":n.y=n.y-l;break;case"down":n.y=n.y+l;break;case"rotate":n.rotate=n.rotate+l;break}return n},t)};var Es={mixout(){return{parse:{transform:e=>En(e)}}},hooks(){return{parseNodeAttributes(e,t){const n=t.getAttribute("data-fa-transform");return n&&(e.transform=En(n)),e}}},provides(e){e.generateAbstractTransformGrouping=function(t){let{main:n,transform:a,containerWidth:r,iconWidth:i}=t;const l={transform:"translate(".concat(r/2," 256)")},c="translate(".concat(a.x*32,", ").concat(a.y*32,") "),m="scale(".concat(a.size/16*(a.flipX?-1:1),", ").concat(a.size/16*(a.flipY?-1:1),") "),o="rotate(".concat(a.rotate," 0 0)"),p={transform:"".concat(c," ").concat(m," ").concat(o)},y={transform:"translate(".concat(i/2*-1," -256)")},g={outer:l,inner:p,path:y};return{tag:"g",attributes:f({},g.outer),children:[{tag:"g",attributes:f({},g.inner),children:[{tag:n.icon.tag,children:n.icon.children,attributes:f(f({},n.icon.attributes),g.path)}]}]}}}};const _e={x:0,y:0,width:"100%",height:"100%"};function Nn(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill="black"),e}function Ns(e){return e.tag==="g"?e.children:[e]}var ks={hooks(){return{parseNodeAttributes(e,t){const n=t.getAttribute("data-fa-mask"),a=n?Ne(n.split(" ").map(r=>r.trim())):Zn();return a.prefix||(a.prefix=H()),e.mask=a,e.maskId=t.getAttribute("data-fa-mask-id"),e}}},provides(e){e.generateAbstractMask=function(t){let{children:n,attributes:a,main:r,mask:i,maskId:l,transform:c}=t;const{width:m,icon:o}=r,{width:p,icon:y}=i,g=gr({transform:c,containerWidth:p,iconWidth:m}),E={tag:"rect",attributes:f(f({},_e),{},{fill:"white"})},O=o.children?{children:o.children.map(Nn)}:{},C={tag:"g",attributes:f({},g.inner),children:[Nn(f({tag:o.tag,attributes:f(f({},o.attributes),g.path)},O))]},v={tag:"g",attributes:f({},g.outer),children:[C]},k="mask-".concat(l||se()),N="clip-".concat(l||se()),A={tag:"mask",attributes:f(f({},_e),{},{id:k,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[E,v]},_={tag:"defs",children:[{tag:"clipPath",attributes:{id:N},children:Ns(y)},A]};return n.push(_,{tag:"rect",attributes:f({fill:"currentColor","clip-path":"url(#".concat(N,")"),mask:"url(#".concat(k,")")},_e)}),{children:n,attributes:a}}}},As={provides(e){let t=!1;Y.matchMedia&&(t=Y.matchMedia("(prefers-reduced-motion: reduce)").matches),e.missingIconAbstract=function(){const n=[],a={fill:"currentColor"},r={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};n.push({tag:"path",attributes:f(f({},a),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});const i=f(f({},r),{},{attributeName:"opacity"}),l={tag:"circle",attributes:f(f({},a),{},{cx:"256",cy:"364",r:"28"}),children:[]};return t||l.children.push({tag:"animate",attributes:f(f({},r),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:f(f({},i),{},{values:"1;0;1;1;0;1;"})}),n.push(l),n.push({tag:"path",attributes:f(f({},a),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:t?[]:[{tag:"animate",attributes:f(f({},i),{},{values:"1;0;0;0;0;1;"})}]}),t||n.push({tag:"path",attributes:f(f({},a),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:f(f({},i),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:n}}}},Ss={hooks(){return{parseNodeAttributes(e,t){const n=t.getAttribute("data-fa-symbol"),a=n===null?!1:n===""?!0:n;return e.symbol=a,e}}}},Ps=[yr,fs,us,ms,ds,vs,ws,Es,ks,As,Ss];Rr(Ps,{mixoutsTo:F});F.noAuto;F.config;F.library;F.dom;const Je=F.parse;F.findIconDefinition;F.toHtml;const Os=F.icon;F.layer;F.text;F.counter;var ia={exports:{}},Cs="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED",Is=Cs,Ts=Is;function oa(){}function la(){}la.resetWarningCache=oa;var Fs=function(){function e(a,r,i,l,c,m){if(m!==Ts){var o=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw o.name="Invariant Violation",o}}e.isRequired=e;function t(){return e}var n={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:la,resetWarningCache:oa};return n.PropTypes=n,n};ia.exports=Fs();var h=ia.exports;function kn(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function M(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?kn(Object(n),!0).forEach(function(a){V(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):kn(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function xe(e){return xe=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},xe(e)}function V(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _s(e,t){if(e==null)return{};var n={},a=Object.keys(e),r,i;for(i=0;i<a.length;i++)r=a[i],!(t.indexOf(r)>=0)&&(n[r]=e[r]);return n}function Ms(e,t){if(e==null)return{};var n=_s(e,t),a,r;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)a=i[r],!(t.indexOf(a)>=0)&&(!Object.prototype.propertyIsEnumerable.call(e,a)||(n[a]=e[a]))}return n}function Ze(e){return js(e)||Ls(e)||Rs(e)||zs()}function js(e){if(Array.isArray(e))return et(e)}function Ls(e){if(typeof Symbol!="undefined"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Rs(e,t){if(!!e){if(typeof e=="string")return et(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return Array.from(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return et(e,t)}}function et(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=new Array(t);n<t;n++)a[n]=e[n];return a}function zs(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ws(e){var t,n=e.beat,a=e.fade,r=e.beatFade,i=e.bounce,l=e.shake,c=e.flash,m=e.spin,o=e.spinPulse,p=e.spinReverse,y=e.pulse,g=e.fixedWidth,E=e.inverse,O=e.border,C=e.listItem,v=e.flip,k=e.size,N=e.rotation,A=e.pull,_=(t={"fa-beat":n,"fa-fade":a,"fa-beat-fade":r,"fa-bounce":i,"fa-shake":l,"fa-flash":c,"fa-spin":m,"fa-spin-reverse":p,"fa-spin-pulse":o,"fa-pulse":y,"fa-fw":g,"fa-inverse":E,"fa-border":O,"fa-li":C,"fa-flip":v===!0,"fa-flip-horizontal":v==="horizontal"||v==="both","fa-flip-vertical":v==="vertical"||v==="both"},V(t,"fa-".concat(k),typeof k!="undefined"&&k!==null),V(t,"fa-rotate-".concat(N),typeof N!="undefined"&&N!==null&&N!==0),V(t,"fa-pull-".concat(A),typeof A!="undefined"&&A!==null),V(t,"fa-swap-opacity",e.swapOpacity),t);return Object.keys(_).map(function(I){return _[I]?I:null}).filter(function(I){return I})}function Us(e){return e=e-0,e===e}function ca(e){return Us(e)?e:(e=e.replace(/[\-_\s]+(.)?/g,function(t,n){return n?n.toUpperCase():""}),e.substr(0,1).toLowerCase()+e.substr(1))}var Ds=["style"];function Ys(e){return e.charAt(0).toUpperCase()+e.slice(1)}function Hs(e){return e.split(";").map(function(t){return t.trim()}).filter(function(t){return t}).reduce(function(t,n){var a=n.indexOf(":"),r=ca(n.slice(0,a)),i=n.slice(a+1).trim();return r.startsWith("webkit")?t[Ys(r)]=i:t[r]=i,t},{})}function fa(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(typeof t=="string")return t;var a=(t.children||[]).map(function(m){return fa(e,m)}),r=Object.keys(t.attributes||{}).reduce(function(m,o){var p=t.attributes[o];switch(o){case"class":m.attrs.className=p,delete t.attributes.class;break;case"style":m.attrs.style=Hs(p);break;default:o.indexOf("aria-")===0||o.indexOf("data-")===0?m.attrs[o.toLowerCase()]=p:m.attrs[ca(o)]=p}return m},{attrs:{}}),i=n.style,l=i===void 0?{}:i,c=Ms(n,Ds);return r.attrs.style=M(M({},r.attrs.style),l),e.apply(void 0,[t.tag,M(M({},r.attrs),c)].concat(Ze(a)))}var ua=!1;try{ua=!0}catch{}function Bs(){if(!ua&&console&&typeof console.error=="function"){var e;(e=console).error.apply(e,arguments)}}function An(e){if(e&&xe(e)==="object"&&e.prefix&&e.iconName&&e.icon)return e;if(Je.icon)return Je.icon(e);if(e===null)return null;if(e&&xe(e)==="object"&&e.prefix&&e.iconName)return e;if(Array.isArray(e)&&e.length===2)return{prefix:e[0],iconName:e[1]};if(typeof e=="string")return{prefix:"fas",iconName:e}}function Me(e,t){return Array.isArray(t)&&t.length>0||!Array.isArray(t)&&t?V({},e,t):{}}var Sn={border:!1,className:"",mask:null,maskId:null,fixedWidth:!1,inverse:!1,flip:!1,icon:null,listItem:!1,pull:null,pulse:!1,rotation:null,size:null,spin:!1,spinPulse:!1,spinReverse:!1,beat:!1,fade:!1,beatFade:!1,bounce:!1,shake:!1,symbol:!1,title:"",titleId:null,transform:null,swapOpacity:!1},mt=s.forwardRef(function(e,t){var n=M(M({},Sn),e),a=n.icon,r=n.mask,i=n.symbol,l=n.className,c=n.title,m=n.titleId,o=n.maskId,p=An(a),y=Me("classes",[].concat(Ze(Ws(n)),Ze((l||"").split(" ")))),g=Me("transform",typeof n.transform=="string"?Je.transform(n.transform):n.transform),E=Me("mask",An(r)),O=Os(p,M(M(M(M({},y),g),E),{},{symbol:i,title:c,titleId:m,maskId:o}));if(!O)return Bs("Could not find icon",p),null;var C=O.abstract,v={ref:t};return Object.keys(n).forEach(function(k){Sn.hasOwnProperty(k)||(v[k]=n[k])}),$s(C[0],v)});mt.displayName="FontAwesomeIcon";mt.propTypes={beat:h.bool,border:h.bool,beatFade:h.bool,bounce:h.bool,className:h.string,fade:h.bool,flash:h.bool,mask:h.oneOfType([h.object,h.array,h.string]),maskId:h.string,fixedWidth:h.bool,inverse:h.bool,flip:h.oneOf([!0,!1,"horizontal","vertical","both"]),icon:h.oneOfType([h.object,h.array,h.string]),listItem:h.bool,pull:h.oneOf(["right","left"]),pulse:h.bool,rotation:h.oneOf([0,90,180,270]),shake:h.bool,size:h.oneOf(["2xs","xs","sm","lg","xl","2xl","1x","2x","3x","4x","5x","6x","7x","8x","9x","10x"]),spin:h.bool,spinPulse:h.bool,spinReverse:h.bool,symbol:h.oneOfType([h.bool,h.string]),title:h.string,titleId:h.string,transform:h.oneOfType([h.string,h.object]),swapOpacity:h.bool};var $s=fa.bind(null,s.createElement);function je({target:e,suffix:t=""}){const[n,a]=w.exports.useState(0);return w.exports.useEffect(()=>{let r=0;const i=parseInt(e.toString(),10),l=500,c=30,m=Math.ceil(i/c),o=setInterval(()=>{r+=m,r>=i?(a(i),clearInterval(o)):a(r)},l/c);return()=>clearInterval(o)},[e]),s.createElement("span",null,n,t)}function qs(){var xt,vt,wt,Et,Nt,kt,At,St,Pt,Ot,Ct,It,Tt,Ft,_t,Mt,jt,Lt,Rt,zt,Wt,Ut,Dt,Yt,Ht,Bt,$t,Gt,qt,Xt,Kt;const e=va(),[t,n]=w.exports.useState("calculator"),[a,r]=w.exports.useState("limosin"),[i,l]=w.exports.useState(""),[c,m]=w.exports.useState(null),[o,p]=w.exports.useState(wa),[y,g]=w.exports.useState(!0),[E,O]=w.exports.useState([]),[C,v]=w.exports.useState(!0),k=u=>{e(`/shop/${u.id}`)},N={limosin:{name:"Sapi Limosin / Simental",karkasPercentage:45},pegon:{name:"Sapi Pegon",karkasPercentage:50},bali:{name:"Sapi Bali / Madura",karkasPercentage:55}},A=()=>{const u=parseFloat(i);if(!i||isNaN(u)||u<=0)return;const b=N[a].karkasPercentage,S=u*b/100,T=S*.7;m({liveWeight:u,karkasPercentage:b,karkas:S.toFixed(1),meatWeight:T.toFixed(1)})};w.exports.useEffect(()=>{(async()=>{try{const[b,S]=await Promise.all([ka.load(),Aa.getAll()]);p(b),O(S)}catch(b){console.error("Failed to load initial data:",b)}finally{g(!1),v(!1)}})()},[]);const _=u=>{r(u.target.value)},I=u=>{l(u.target.value)},[ee,X]=w.exports.useState(0);w.exports.useEffect(()=>{var b,S;if(!((S=(b=o==null?void 0:o.whyUs)==null?void 0:b.slides)!=null&&S.length))return;const u=setInterval(()=>{X(T=>T===o.whyUs.slides.length-1?0:T+1)},7e3);return()=>clearInterval(u)},[(vt=(xt=o==null?void 0:o.whyUs)==null?void 0:xt.slides)==null?void 0:vt.length]);const Ae=u=>{X(u)},[dt,pt]=w.exports.useState(!1),[ma,ce]=w.exports.useState([]),[Se,gt]=w.exports.useState(""),[da,fe]=w.exports.useState(!1),[pa,ue]=w.exports.useState(!0),[Pe,ht]=w.exports.useState(!1),bt=w.exports.useRef(null),yt=()=>{var u;(u=bt.current)==null||u.scrollIntoView({behavior:"smooth"})},ga=u=>{ue(!1),ce(b=>{var S,T,U;return[...b,{type:"user",text:((U=(T=(S=o==null?void 0:o.faq)==null?void 0:S.questions)==null?void 0:T[u])==null?void 0:U.question)||""}]}),fe(!0),setTimeout(()=>{ce(b=>{var S,T,U;return[...b,{type:"cs",text:((U=(T=(S=o==null?void 0:o.faq)==null?void 0:S.questions)==null?void 0:T[u])==null?void 0:U.answer)||""}]}),fe(!1),ue(!0),yt()},2e3)},ha=()=>{Se.trim()&&(ue(!1),ce(u=>[...u,{type:"user",text:Se}]),gt(""),fe(!0),setTimeout(()=>{ce(u=>[...u,{type:"cs",text:"Terima kasih telah menghubungi kami. Kami akan segera membantu Anda.",showWaButton:!0}]),fe(!1),ue(!0),yt()},2e3))},[ba,ya]=w.exports.useState(0),me=3,Oe=Math.ceil((((Et=(wt=o==null?void 0:o.testimonials)==null?void 0:wt.list)==null?void 0:Et.length)||0)/me);return w.exports.useEffect(()=>{const u=setInterval(()=>{ya(b=>(b+1)%Oe)},5e3);return()=>clearInterval(u)},[Oe]),s.createElement("div",{className:"bg-white"},s.createElement(Ea,null),s.createElement("main",null,s.createElement("div",{className:"relative h-screen"},s.createElement("img",{className:"absolute inset-0 h-full w-full object-cover",src:"images/hero.webp",alt:"hero",loading:"lazy",decoding:"async"}),s.createElement("div",{className:"absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"}),s.createElement("div",{className:"relative z-10 flex items-center h-full px-6 sm:px-12 lg:px-24"},s.createElement("div",null,s.createElement("h1",{className:"text-left text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-snug"},s.createElement("span",{className:"block"},(Nt=o==null?void 0:o.hero)==null?void 0:Nt.titleLine1),s.createElement("span",{className:"block"},(kt=o==null?void 0:o.hero)==null?void 0:kt.titleLine2)),s.createElement("p",{className:"mt-4 text-lg text-white font-normal"},(At=o==null?void 0:o.hero)==null?void 0:At.subtitle),s.createElement("div",{className:"mt-6"},s.createElement("a",{href:"#GetStarted",className:"inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-[#15B992] hover:bg-[#13a183]"},(St=o==null?void 0:o.hero)==null?void 0:St.buttonText))))),s.createElement("div",{className:"relative z-50 pt-4 pb-8",style:{marginTop:"-100px"}},s.createElement("div",{className:"px-4 overflow-x-auto",style:{scrollbarWidth:"thin",scrollbarColor:"transparent transparent"}},s.createElement("div",{className:"overflow-x-auto",style:{minWidth:"max-content",scrollbarWidth:"thin",scrollbarColor:"transparent transparent"}},s.createElement("div",{className:"flex space-x-4 pb-4 pl-10",style:{minWidth:"max-content"}},C?s.createElement("div",{className:"flex space-x-4"},[1,2,3,4].map(u=>s.createElement("div",{key:u,className:"w-64 h-80 bg-gray-100 animate-pulse rounded-lg shadow-md"}))):E.length===0?s.createElement("div",{className:"text-gray-400 font-medium py-10 px-4"},"Belum ada produk untuk ditampilkan."):E.map(u=>s.createElement("div",{key:u.id,className:"bg-white rounded-lg shadow-md overflow-hidden w-64 "},s.createElement("div",{className:"p-2"},s.createElement("img",{src:u.image,alt:u.name,className:"w-full h-45 object-cover rounded-lg"})),s.createElement("div",{className:"px-4 pb-4"},s.createElement("h3",{className:"text-gray-800 font-medium"},u.name),s.createElement("p",{className:"text-gray-800 font-bold"},u.price),s.createElement("div",{className:"flex justify-between items-center mt-3"},s.createElement("a",{href:`https://wa.me/6287775377771?text=Halo, saya melihat website qoerbanesia dan saya ingin bertanya tentang *${u.name} dengan harga ${u.price} apakah tersedia?*`,target:"_blank",rel:"noopener noreferrer",style:{backgroundColor:"#15B992"},className:"text-white px-8 py-2 rounded flex items-center text-sm"},s.createElement("img",{src:"/images/whatsapp.png",alt:"WhatsApp Icon",className:"h-5 w-5 mr-2"}),"Hubungi Kami"),s.createElement("button",{style:{backgroundColor:"#18302C"},className:"text-white border border-white p-2 rounded-md hover:bg-opacity-90 transition-colors",onClick:()=>k(u)},s.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5",fill:"none",viewBox:"0 0 24 24",stroke:"white"},s.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M15 12a3 3 0 11-6 0 3 3 0 016 0z"}),s.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"}))))))))))),s.createElement("div",{className:"relative pt-16 pb-10 bg-white overflow-hidden font-montserrat"},s.createElement("div",{"aria-hidden":"true",className:"absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-gray-100"}),s.createElement("div",{className:"relative"},s.createElement("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"},s.createElement("div",{className:"flex flex-col-reverse lg:flex-row items-center lg:justify-between lg:gap-16"},s.createElement("div",{className:"w-full lg:w-1/2 text-center lg:text-left mt-10 lg:mt-0 lg:pr-6"},s.createElement("h2",{className:"text-4xl sm:text-4xl font-bold tracking-wider text-[#283330] leading-snug"},(Pt=o==null?void 0:o.features)==null?void 0:Pt.titleLine1," ",s.createElement("br",null)," ",(Ot=o==null?void 0:o.features)==null?void 0:Ot.titleLine2),s.createElement("p",{className:"mt-4 text-[#283330] text-sm sm:text-base leading-relaxed tracking-wide text-justify"},(Ct=o==null?void 0:o.features)==null?void 0:Ct.description),s.createElement("div",{className:"mt-6"},s.createElement("a",{href:"#tentang",className:"inline-flex items-center px-6 py-2 border border-transparent text-sm font-semibold rounded-md shadow-sm text-white bg-[#15B992] hover:bg-[#13a183]"},(It=o==null?void 0:o.features)==null?void 0:It.buttonText))),s.createElement("div",{className:"w-full lg:w-1/2 grid grid-cols-2 gap-4"},s.createElement("img",{src:(Ft=(Tt=o==null?void 0:o.features)==null?void 0:Tt.images)==null?void 0:Ft[0],alt:"Sapi",className:"rounded-lg object-cover w-full h-40 sm:h-48"}),s.createElement("img",{src:(Mt=(_t=o==null?void 0:o.features)==null?void 0:_t.images)==null?void 0:Mt[1],alt:"Ruang Kantor",className:"rounded-lg object-cover w-full h-40 sm:h-48"}),s.createElement("img",{src:(Lt=(jt=o==null?void 0:o.features)==null?void 0:jt.images)==null?void 0:Lt[2],alt:"Ladang Sapi",className:"col-span-2 rounded-lg object-cover w-full h-40 sm:h-64"})))))),s.createElement("div",{className:"bg-[#0EA38C] py-12"},s.createElement("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"},s.createElement("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-8 text-center text-white"},s.createElement("div",null,s.createElement("p",{className:"text-[22px] font-normal mb-2"},"User Qoerbanesia"),s.createElement("h3",{className:"text-[52px] font-semibold"},s.createElement(je,{target:o.stats.userCount,suffix:"+"})," User")),s.createElement("div",null,s.createElement("p",{className:"text-[22px] font-normal mb-2"},"Penjualan Qoerbanesia"),s.createElement("h3",{className:"text-[52px] font-semibold"},s.createElement(je,{target:o.stats.salesCount,suffix:"+"})," Ekor")),s.createElement("div",null,s.createElement("p",{className:"text-[22px] font-normal mb-2"},"Costumer Qoerbanesia"),s.createElement("h3",{className:"text-[52px] font-semibold"},s.createElement(je,{target:o.stats.customerCount,suffix:"+"})," Orang"))))),s.createElement("div",{className:"bg-[#f9fafa] py-12 px-4"},s.createElement("div",{className:"text-center mb-10"},s.createElement("h2",{className:"text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800"},(Rt=o==null?void 0:o.services)==null?void 0:Rt.title)),s.createElement("div",{className:"flex flex-wrap justify-center gap-8 px-2"},(Wt=(zt=o==null?void 0:o.services)==null?void 0:zt.list)==null?void 0:Wt.map(u=>s.createElement("div",{key:u.id,className:"bg-white rounded-lg shadow-sm w-full max-w-md md:max-w-[580px]"},s.createElement("div",{className:"h-[250px] rounded-t-lg overflow-hidden"},s.createElement("img",{src:u.imageUrl,alt:u.title,className:"w-full h-full object-cover object-center"})),s.createElement("div",{className:"py-5 px-5 text-left"},s.createElement("h3",{className:"text-xl md:text-2xl font-semibold text-gray-800"},u.title),s.createElement("p",{className:"text-sm md:text-base text-gray-500 mt-1"},u.description),s.createElement("div",{className:"mt-6 text-right"},s.createElement("a",{href:"/",className:"text-teal-500 text-sm font-medium hover:underline"},u.linkText))))))),s.createElement("div",{className:"bg-[#dff6f2] py-12 overflow-hidden"},s.createElement("h2",{className:"text-3xl sm:text-4xl font-bold text-center text-gray-900"},"Testimoni"),s.createElement("p",{className:"mt-2 text-center text-gray-600 text-sm sm:text-base tracking-wide"},"Testimoni customer yang sudah berqurban bersama Qoerbanesia"),s.createElement("div",{className:"relative mt-10 px-4"},s.createElement("div",{className:"flex gap-6 transition-transform duration-700 ease-in-out",style:{transform:`translateX(-${ba*100}%)`}},Array.from({length:Oe}).map((u,b)=>{var S,T,U;return s.createElement("div",{key:b,className:"flex flex-wrap justify-center gap-6 w-full shrink-0"},(U=(T=(S=o==null?void 0:o.testimonials)==null?void 0:S.list)==null?void 0:T.slice(b*me,b*me+me))==null?void 0:U.map((te,xa)=>s.createElement("div",{key:xa,className:"bg-white rounded-lg shadow-md p-6 w-full sm:w-[45%] md:w-[30%] text-center flex flex-col items-center min-h-[240px]"},s.createElement("img",{src:te.image,alt:te.name,className:"w-16 h-16 rounded-full object-cover mb-4"}),s.createElement("h3",{className:"text-lg font-semibold text-gray-800"},te.name),s.createElement("p",{className:"text-sm text-gray-600 mt-2 mb-4"},te.review),s.createElement("p",{className:"text-sm font-semibold text-gray-800"},te.rating,s.createElement("span",{className:"text-yellow-500 ml-2"},"\u2605\u2605\u2605\u2605\u2605")))))})))),s.createElement("div",{className:"bg-white w-full flex flex-col items-center py-16 mb-16"},s.createElement("div",{className:"flex flex-col items-center justify-center px-4"},s.createElement("div",{className:"bg-teal-500 text-white font-semibold text-2xl md:text-2xl px-8 py-3 rounded-lg mb-10 shadow-md text-center"},"Kenapa Harus Qoerbanesia?"),s.createElement("div",{className:"relative w-full max-w-4xl"},(Dt=(Ut=o==null?void 0:o.whyUs)==null?void 0:Ut.slides)==null?void 0:Dt.map((u,b)=>s.createElement("div",{key:u.id,className:`flex flex-col md:flex-row items-center justify-center w-full space-y-6 md:space-y-0 md:space-x-8 transition-opacity duration-500 absolute top-0 left-0 ${ee===b?"opacity-100 z-10":"opacity-0 z-0"}`,style:{pointerEvents:ee===b?"auto":"none"}},s.createElement("div",{className:"w-36 h-36 md:w-44 md:h-44 rounded-xl overflow-hidden flex items-center justify-center"},s.createElement("img",{src:u.image,alt:u.title,className:"w-full h-full object-contain"})),s.createElement("div",{className:"text-justify max-w-xl"},s.createElement("h2",{className:"text-xl md:text-2xl font-semibold text-gray-900"},u.title),s.createElement("p",{className:"mt-3 text-base md:text-lg text-gray-600"},u.content)))),s.createElement("div",{className:"flex flex-col md:flex-row items-center justify-center w-full space-y-6 md:space-y-0 md:space-x-8 invisible"},s.createElement("div",{className:"w-36 h-36 md:w-44 md:h-44"}),s.createElement("div",{className:"text-justify max-w-xl"},s.createElement("h2",{className:"text-xl md:text-2xl font-semibold text-gray-900"},"\xA0"),s.createElement("p",{className:"mt-3 text-base md:text-lg text-gray-600"},(Ht=(Yt=o==null?void 0:o.whyUs)==null?void 0:Yt.slides)==null?void 0:Ht.reduce((u,b)=>b.content.length>u.length?b.content:u,""))))),s.createElement("div",{className:"flex space-x-2 mt-8"},o.whyUs.slides.map((u,b)=>s.createElement("button",{key:u.id,"aria-label":`Go to slide ${b+1}`,className:`w-3 h-3 rounded-full transition-colors duration-300 ${ee===b?"bg-teal-500":"bg-gray-300 hover:bg-gray-400"}`,onClick:()=>Ae(b)}))))),s.createElement("div",{className:"w-full"},s.createElement("div",{className:"w-full min-h-[400px] md:min-h-[500px] overflow-hidden shadow-xl flex flex-col-reverse md:flex-row"},s.createElement("div",{className:"bg-teal-700 text-white flex justify-center items-center p-6 sm:p-8 md:p-10 w-full md:w-1/2"},s.createElement("div",{className:"text-center md:text-left max-w-md"},s.createElement("h2",{className:"text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-tight"},(Bt=o==null?void 0:o.cta)==null?void 0:Bt.titleLine1,s.createElement("br",null),($t=o==null?void 0:o.cta)==null?void 0:$t.titleLine2),s.createElement("div",{className:"text-sm sm:text-base mb-6 text-justify whitespace-pre-wrap"},(Gt=o==null?void 0:o.cta)==null?void 0:Gt.description),s.createElement("button",{className:"bg-teal-400 text-white font-semibold px-5 py-2 rounded-md shadow hover:bg-teal-500 transition"},(qt=o==null?void 0:o.cta)==null?void 0:qt.buttonText))),s.createElement("div",{className:"w-full md:w-1/2 min-h-[200px] sm:min-h-[300px] md:min-h-full relative"},s.createElement("div",{className:"absolute inset-0 w-full h-full"},s.createElement("img",{src:(Xt=o==null?void 0:o.cta)==null?void 0:Xt.imageUrl,alt:"Mari bergabung",className:"w-full h-full object-cover"}))))),s.createElement("div",{className:"flex items-center justify-center px-4 py-10 bg-gray-100"},s.createElement("div",{className:"w-full h-auto min-h-300 bg-white rounded-2xl shadow-xl p-6 md:p-10 flex flex-col items-start"},s.createElement("div",{className:"flex space-x-4 mb-6 w-full"},s.createElement("button",{className:`hidden border font-semibold px-4 py-2 rounded-md ${t==="guide"?"border-teal-500 text-teal-600 bg-white shadow-sm":"text-gray-400 bg-gray-100"}`,onClick:()=>n("guide")},"Panduan Qurban"),s.createElement("button",{className:`border font-semibold px-4 py-2 rounded-md ${t==="calculator"?"border-teal-500 text-teal-600 bg-white shadow-sm":"text-gray-400 bg-gray-100"}`,onClick:()=>n("calculator")},"Kalkulator Daging")),t==="guide"?s.createElement("div",{className:"w-full"},s.createElement("div",{className:"flex flex-col w-full md:hidden"},s.createElement("h2",{className:"text-4xl font-bold text-gray-800 mb-2"},"Panduan Qurban"),s.createElement("p",{className:"text-gray-500 mb-4"},"Kriteria hewan qurban sesuai syariat Islam"),s.createElement("div",{className:"w-full h-44 overflow-hidden rounded-xl mb-4"},s.createElement("img",{src:"/images/panduan.png",alt:"Panduan Qurban",className:"w-full h-full object-contain"})),s.createElement("a",{href:"/",className:"text-teal-500 font-medium inline-flex items-center hover:underline mt-2"},"Lihat Selengkapnya",s.createElement("svg",{className:"ml-1 w-8 h-4",fill:"none",stroke:"currentColor",strokeWidth:"2",viewBox:"0 0 24 24"},s.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 5l7 7-7 7"})))),s.createElement("div",{className:"hidden md:flex md:flex-row w-full"},s.createElement("div",{className:"flex-1"},s.createElement("h2",{className:"text-4xl font-bold text-gray-800 mb-2"},"Panduan Qurban"),s.createElement("p",{className:"text-gray-500 mb-4"},"Kriteria hewan qurban sesuai syariat Islam"),s.createElement("a",{href:"/",className:"text-teal-500 font-medium inline-flex items-center hover:underline py-10"},"Lihat Selengkapnya",s.createElement("svg",{className:"ml-1 w-8 h-4",fill:"none",stroke:"currentColor",strokeWidth:"2",viewBox:"0 0 24 24"},s.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 5l7 7-7 7"})))),s.createElement("div",{className:"w-72 h-44 overflow-hidden rounded-xl"},s.createElement("img",{src:"/images/panduan.png",alt:"Hewan Qurban",className:"w-full h-full object-cover"})))):s.createElement("div",{className:"w-full"},s.createElement("h2",{className:"text-3xl font-bold text-gray-800 mb-4"},"Kalkulator Daging Sapi"),s.createElement("p",{className:"text-gray-500 mb-6"},"Hitung perkiraan berat karkas dan daging murni dari sapi qurban"),s.createElement("div",{className:"space-y-6"},s.createElement("div",null,s.createElement("label",{htmlFor:"cattle-type",className:"block text-gray-700 font-medium mb-2"},"Jenis Sapi"),s.createElement("select",{id:"cattle-type",value:a,className:"w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500",onChange:_},s.createElement("option",{value:"limosin"},"Sapi Limosin / Simental (40-45%)"),s.createElement("option",{value:"pegon"},"Sapi Pegon (50%)"),s.createElement("option",{value:"bali"},"Sapi Bali / Madura (50-55%)"))),s.createElement("div",null,s.createElement("label",{htmlFor:"weight-input",className:"block text-gray-700 font-medium mb-2"},"Bobot Sapi Hidup (kg)"),s.createElement("input",{id:"weight-input",type:"number",value:i,className:"w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500",placeholder:"Masukkan bobot sapi",onChange:I})),s.createElement("button",{className:"w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded-md transition duration-200",onClick:A},"Hitung"),c&&s.createElement("div",{className:"mt-6 p-4 bg-teal-50 border border-teal-200 rounded-lg"},s.createElement("h3",{className:"font-bold text-teal-700 mb-3"},"Hasil Perhitungan"),s.createElement("div",{className:"space-y-2"},s.createElement("div",{className:"flex justify-between"},s.createElement("span",{className:"text-gray-600"},"Jenis Sapi"),s.createElement("span",{className:"font-semibold"},N[a].name)),s.createElement("div",{className:"flex justify-between"},s.createElement("span",{className:"text-gray-600"},"Bobot Sapi Hidup"),s.createElement("span",{className:"font-semibold"},c.liveWeight," kg")),s.createElement("div",{className:"flex justify-between"},s.createElement("span",{className:"text-gray-600"},"Persentase Karkas"),s.createElement("span",{className:"font-semibold"},c.karkasPercentage,"%")),s.createElement("div",{className:"flex justify-center items-center"},s.createElement("span",{className:"text-gray-600"},"Estimasi")),s.createElement("div",{className:"flex justify-between border-t pt-2 border-teal-200 "},s.createElement("span",{className:"text-gray-600 font-medium"},"Berat Karkas"),s.createElement("span",{className:"font-semibold text-teal-700"},c.karkas," kg")),s.createElement("div",{className:"flex justify-between border-t pt-2 border-teal-200"},s.createElement("span",{className:"text-gray-700 font-medium"},"Berat Daging Murni (70%)"),s.createElement("span",{className:"font-bold text-teal-700"},c.meatWeight," kg")))))))),s.createElement("div",{className:"fixed bottom-4 right-4 z-50"},s.createElement("button",{className:"flex items-center justify-center w-14 h-14 bg-[#15B992] text-white rounded-full shadow-lg hover:bg-[#13a183] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#15B992] transition-transform transform hover:scale-105",onClick:()=>{pt(!dt),ht(!1)}},s.createElement(mt,{icon:Sa,className:"w-6 h-6"}))),dt&&s.createElement("div",{className:"fixed bottom-20 right-4 bg-white rounded-lg shadow-lg w-80 border z-50 pointer-events-auto flex flex-col max-h-[80vh]"},s.createElement("div",{className:"p-4 border-b text-lg font-semibold text-gray-700 flex justify-between items-center"},"CS Qoerbanesia",s.createElement("div",{className:"flex gap-2"},s.createElement("button",{className:"text-sm text-gray-600 hover:text-gray-800",onClick:()=>ht(!Pe)},Pe?"\u{1F53C}":"\u{1F53D}"),s.createElement("button",{className:"text-sm text-gray-600 hover:text-gray-800",onClick:()=>pt(!1)},"\u274C"))),!Pe&&s.createElement(s.Fragment,null,s.createElement("div",{className:"p-4 space-y-4 overflow-y-auto flex-1"},pa&&((Kt=o==null?void 0:o.faq)==null?void 0:Kt.questions)&&s.createElement("div",{className:"space-y-2"},s.createElement("p",{className:"text-sm text-gray-600"},"Pilih pertanyaan cepat:"),o.faq.questions.map((u,b)=>s.createElement("button",{key:b,className:"w-full text-left text-sm text-gray-800 bg-gray-100 hover:bg-gray-200 p-2 rounded-md",onClick:()=>ga(b)},u.question))),ma.map((u,b)=>s.createElement("div",{key:b,className:`flex flex-col ${u.type==="user"?"items-end":"items-start"}`},u.type==="cs"&&s.createElement("div",{className:"text-xs text-gray-500 mb-1 ml-1"},"CS Qoerbanesia"),s.createElement("div",{className:`max-w-xs px-4 py-2 text-sm rounded-lg whitespace-pre-wrap ${u.type==="user"?"bg-[#15B992] text-white":"bg-gray-100 text-gray-800"}`},u.text),u.showWaButton&&s.createElement("a",{href:"https://wa.me/6287775377771?text=halo,%20saya%20melihat%20website%20qoerbanesia%20dan%20ada%20yang%20ingin%20saya%20tanyakan",target:"_blank",rel:"noopener noreferrer",className:"text-sm text-white bg-green-500 hover:bg-green-600 mt-2 px-3 py-2 rounded-md inline-block"},"Hubungi via WhatsApp"))),da&&s.createElement("div",{className:"flex justify-start"},s.createElement("div",{className:"max-w-xs px-4 py-2 text-sm bg-gray-100 text-gray-800 rounded-lg"},s.createElement("i",null,"CS sedang mengetik..."))),s.createElement("div",{ref:bt})),s.createElement("div",{className:"p-4"},s.createElement("input",{type:"text",className:"w-full p-2 border rounded-md",placeholder:"Ketik pesan Anda",value:Se,onChange:u=>gt(u.target.value)}),s.createElement("button",{className:"mt-2 w-full px-4 py-2 bg-[#15B992] text-white rounded-md",onClick:ha},"Kirim"))))),s.createElement(Na,null))}export{qs as default};
