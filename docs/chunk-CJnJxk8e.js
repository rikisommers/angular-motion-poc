import{t as Qr}from"./chunk-CdRkgTFe.js";import"./chunk-BjO2LpPU.js";import{H as Ko,P as Hy,fn as xI,ot as SI,rn as sp,t as Tt,tn as sc,xt as aE,zt as ip}from"./main-6FQCOLDP.js";var p=()=>({scale:1,rotate:0});var g=()=>({scale:1.2,rotate:180});var r=()=>({type:`spring`,stiffness:400,damping:10});var c=i=>({duration:.3,ease:i});var h=()=>({scale:1.1,rotate:90});var b=()=>({scale:1.3,rotate:180});var F=class i{codeExample=`<div
  motionone
  [tabIndex]="0"
  [initial]="{ scale: 1, rotate: 0 }"
  [whileFocus]="{ scale: 1.2, rotate: 180 }"
  [whileTap]="{ scale: 1.3, rotate: 180 }"
  [transition]="{
    duration: 0.3,
    ease: { type: 'spring', stiffness: 400, damping: 10 }
  }"
  class="w-[64px] h-[64px] bg-blue-500 rounded-lg cursor-pointer"
></div>`;static ɵfac=function(o){return new(o||i)};static ɵcmp=aE({type:i,selectors:[[`app-focus-tap-example`]],decls:6,vars:32,consts:[[1,`p-8`,`h-screen`],[`title`,`Focus & Tap Animations`,`description`,`Animations triggered on focus and tap events.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-16`,`justify-center`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-purple-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-green-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileTap`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-blue-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`whileTap`,`transition`]],template:function(o,y){o&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),sp(3,`div`,3)(4,`div`,4)(5,`div`,5),sc()()()),o&2&&(Hy(),ip(`showBreadcrumbs`,!0)(`exampleTitle`,`Focus & Tap`)(`codeString`,y.codeExample),Hy(2),ip(`tabIndex`,0)(`initial`,SI(16,p))(`whileFocus`,SI(17,g))(`transition`,xI(19,c,SI(18,r))),Hy(),ip(`tabIndex`,0)(`initial`,SI(21,p))(`whileTap`,SI(22,g))(`transition`,xI(24,c,SI(23,r))),Hy(),ip(`tabIndex`,0)(`initial`,SI(26,p))(`whileFocus`,SI(27,h))(`whileTap`,SI(28,b))(`transition`,xI(30,c,SI(29,r))))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{F as FocusTapExampleComponent};