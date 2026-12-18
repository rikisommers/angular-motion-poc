import{t as K}from"./chunk-BVGBHS7B.js";import"./chunk-Kqo-1UR1.js";import"./chunk-CvDETDjT.js";import{n as N,r as b,t as D}from"./chunk-DbaSOzgT.js";import{Bt as ap,It as Zo,Lt as aE,X as Hy,hn as sp,pn as sc,xt as TI}from"./main-ZONMGFEY.js";var g=class r{codeExample=`<!-- Leans toward the pointer (strength 0 to 1, default 0.3) -->
<button motionMagnetic [magneticRadius]="40">Magnetic</button>

<!-- Tilts toward the pointer; sets --motion-pointer-x / -y for a glare -->
<div [motionTilt]="15" class="card glare">Tilt card</div>

<!-- Follows the pointer around its (positioned) parent -->
<div style="position: relative">
  <span motionFollowPointer class="dot"></span>
</div>

/* CSS glare */
.glare::after {
  background: radial-gradient(circle at var(--motion-pointer-x) var(--motion-pointer-y),
    rgba(255, 255, 255, .35), transparent 55%);
}`;static ɵfac=function(e){return new(e||r)};static ɵcmp=aE({type:r,selectors:[[`app-pointer-example`]],decls:8,vars:5,consts:[[1,`p-8`,`h-screen`],[`title`,`Pointer`,`description`,`Springs that react to the pointer: a magnetic button, a card that tilts in 3D with a glare, and a dot that follows the pointer around its box. Mouse and pen only; still with reduced motion.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`pointer-stage`,`relative`,`flex`,`flex-wrap`,`gap-[64px]`,`justify-center`,`items-center`,`w-full`,`h-full`,`overflow-hidden`],[`motionFollowPointer`,``,1,`follow`,`absolute`,`left-0`,`top-0`,`w-[40px]`,`h-[40px]`,`rounded-full`,`bg-sky-300/40`,`pointer-events-none`],[`motionMagnetic`,``,1,`magnetic`,`px-[32px]`,`py-[16px]`,`rounded-full`,`bg-yellow-300`,`text-black`,`font-semibold`,3,`magneticRadius`],[1,`tilt`,`glare`,`relative`,`w-[220px]`,`h-[280px]`,`rounded-2xl`,`bg-gradient-to-br`,`from-purple-500`,`to-pink-500`,`flex`,`items-end`,`p-[24px]`,`text-white`,`font-semibold`,3,`motionTilt`]],template:function(e,x){e&1&&(Zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2),ap(3,`span`,3),Zo(4,`button`,4),TI(5,`Magnetic`),sc(),Zo(6,`div`,5),TI(7,` Tilt card `),sc()()()()),e&2&&(Hy(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Pointer`)(`codeString`,x.codeExample),Hy(3),sp(`magneticRadius`,40),Hy(2),sp(`motionTilt`,15))},dependencies:[K,D,N,b],styles:[`.glare[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(circle at var(--%NS%motion-pointer-x, 50%) var(--%NS%motion-pointer-y, 0%),rgba(255,255,255,.35),transparent 55%)}.glare[_ngcontent-%COMP%]:hover:after{opacity:1}`],changeDetection:1})};export{g as PointerExampleComponent};