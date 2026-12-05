import{t as Qr}from"./chunk-D-KG_cqL.js";import"./chunk-DLMSkkBQ.js";import{Dt as xE,J as SE,M as If,S as Df,X as Va,u as qs,v as Bm,y as Bo,yt as pv}from"./main-EH6FL4IW.js";var p=()=>({scale:1,rotate:0});var g=()=>({scale:1.2,rotate:180});var r=()=>({type:`spring`,stiffness:400,damping:10});var c=i=>({duration:.3,ease:i});var h=()=>({scale:1.1,rotate:90});var b=()=>({scale:1.3,rotate:180});var F=class i{codeExample=`<div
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
></div>`;static ɵfac=function(o){return new(o||i)};static ɵcmp=pv({type:i,selectors:[[`app-focus-tap-example`]],decls:6,vars:32,consts:[[1,`p-8`,`h-screen`],[`title`,`Focus & Tap Animations`,`description`,`Animations triggered on focus and tap events.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-16`,`justify-center`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-purple-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-green-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileTap`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-blue-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`whileTap`,`transition`]],template:function(o,y){o&1&&(Bo(0,`div`,0)(1,`block-example`,1)(2,`div`,2),Df(3,`div`,3)(4,`div`,4)(5,`div`,5),Va()()()),o&2&&(Bm(),If(`showBreadcrumbs`,!0)(`exampleTitle`,`Focus & Tap`)(`codeString`,y.codeExample),Bm(2),If(`tabIndex`,0)(`initial`,SE(16,p))(`whileFocus`,SE(17,g))(`transition`,xE(19,c,SE(18,r))),Bm(),If(`tabIndex`,0)(`initial`,SE(21,p))(`whileTap`,SE(22,g))(`transition`,xE(24,c,SE(23,r))),Bm(),If(`tabIndex`,0)(`initial`,SE(26,p))(`whileFocus`,SE(27,h))(`whileTap`,SE(28,b))(`transition`,xE(30,c,SE(29,r))))},dependencies:[Qr,qs],encapsulation:2,changeDetection:1})};export{F as FocusTapExampleComponent};