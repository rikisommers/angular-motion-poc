import{t as Qr}from"./chunk-CyVOdXsu.js";import"./chunk-DuxKt3Nh.js";import{$t as lE,N as $y,Ot as ac,P as AI,Y as Ko,fn as sp,kt as ap,pt as RI,t as xt}from"./main-WBFDVNGY.js";var p=()=>({scale:1,rotate:0});var g=()=>({scale:1.2,rotate:180});var r=()=>({type:`spring`,stiffness:400,damping:10});var c=i=>({duration:.3,ease:i});var h=()=>({scale:1.1,rotate:90});var b=()=>({scale:1.3,rotate:180});var F=class i{codeExample=`<div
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
></div>`;static ɵfac=function(o){return new(o||i)};static ɵcmp=lE({type:i,selectors:[[`app-focus-tap-example`]],decls:6,vars:32,consts:[[1,`p-8`,`h-screen`],[`title`,`Focus & Tap Animations`,`description`,`Animations triggered on focus and tap events.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-16`,`justify-center`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-purple-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-green-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileTap`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-blue-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`whileTap`,`transition`]],template:function(o,y){o&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),ap(3,`div`,3)(4,`div`,4)(5,`div`,5),ac()()()),o&2&&($y(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Focus & Tap`)(`codeString`,y.codeExample),$y(2),sp(`tabIndex`,0)(`initial`,AI(16,p))(`whileFocus`,AI(17,g))(`transition`,RI(19,c,AI(18,r))),$y(),sp(`tabIndex`,0)(`initial`,AI(21,p))(`whileTap`,AI(22,g))(`transition`,RI(24,c,AI(23,r))),$y(),sp(`tabIndex`,0)(`initial`,AI(26,p))(`whileFocus`,AI(27,h))(`whileTap`,AI(28,b))(`transition`,RI(30,c,AI(29,r))))},dependencies:[Qr,xt],encapsulation:2,changeDetection:1})};export{F as FocusTapExampleComponent};