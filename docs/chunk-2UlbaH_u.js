import{t as Qr}from"./chunk-CmR1o5NL.js";import"./chunk-BgLKPZfh.js";import{n as b,r as x,t as N}from"./chunk-oQEXHeOa.js";import{At as ic,Ht as op,Kt as rp,Nt as jy,R as Ko,qt as sE,rn as wI}from"./main-UZX4ZMEE.js";var g=class r{codeExample=`<!-- Leans toward the pointer (strength 0 to 1, default 0.3) -->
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
}`;static ɵfac=function(e){return new(e||r)};static ɵcmp=sE({type:r,selectors:[[`app-pointer-example`]],decls:8,vars:5,consts:[[1,`p-8`,`h-screen`],[`title`,`Pointer`,`description`,`Springs that react to the pointer: a magnetic button, a card that tilts in 3D with a glare, and a dot that follows the pointer around its box. Mouse and pen only; still with reduced motion.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`pointer-stage`,`relative`,`flex`,`flex-wrap`,`gap-[64px]`,`justify-center`,`items-center`,`w-full`,`h-full`,`overflow-hidden`],[`motionFollowPointer`,``,1,`follow`,`absolute`,`left-0`,`top-0`,`w-[40px]`,`h-[40px]`,`rounded-full`,`bg-sky-300/40`,`pointer-events-none`],[`motionMagnetic`,``,1,`magnetic`,`px-[32px]`,`py-[16px]`,`rounded-full`,`bg-yellow-300`,`text-black`,`font-semibold`,3,`magneticRadius`],[1,`tilt`,`glare`,`relative`,`w-[220px]`,`h-[280px]`,`rounded-2xl`,`bg-gradient-to-br`,`from-purple-500`,`to-pink-500`,`flex`,`items-end`,`p-[24px]`,`text-white`,`font-semibold`,3,`motionTilt`]],template:function(e,x){e&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),op(3,`span`,3),Ko(4,`button`,4),wI(5,`Magnetic`),ic(),Ko(6,`div`,5),wI(7,` Tilt card `),ic()()()()),e&2&&(jy(),rp(`showBreadcrumbs`,!0)(`exampleTitle`,`Pointer`)(`codeString`,x.codeExample),jy(3),rp(`magneticRadius`,40),jy(2),rp(`motionTilt`,15))},dependencies:[Qr,N,b,x],styles:[`.glare[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(circle at var(--%NS%motion-pointer-x, 50%) var(--%NS%motion-pointer-y, 0%),rgba(255,255,255,.35),transparent 55%)}.glare[_ngcontent-%COMP%]:hover:after{opacity:1}`],changeDetection:1})};export{g as PointerExampleComponent};