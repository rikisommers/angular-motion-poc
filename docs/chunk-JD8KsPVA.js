import{t as Qr}from"./chunk-CmR1o5NL.js";import"./chunk-BgLKPZfh.js";import{At as ic,B as MI,Ht as op,Kt as rp,Nt as jy,R as Ko,V as NI,qt as sE,t as Tt}from"./main-UZX4ZMEE.js";var p=()=>({scale:1,rotate:0});var g=()=>({scale:1.2,rotate:180});var r=()=>({type:`spring`,stiffness:400,damping:10});var c=i=>({duration:.3,ease:i});var h=()=>({scale:1.1,rotate:90});var b=()=>({scale:1.3,rotate:180});var F=class i{codeExample=`<div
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
></div>`;static ɵfac=function(o){return new(o||i)};static ɵcmp=sE({type:i,selectors:[[`app-focus-tap-example`]],decls:6,vars:32,consts:[[1,`p-8`,`h-screen`],[`title`,`Focus & Tap Animations`,`description`,`Animations triggered on focus and tap events.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-16`,`justify-center`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-purple-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-green-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileTap`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-blue-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`whileTap`,`transition`]],template:function(o,y){o&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),op(3,`div`,3)(4,`div`,4)(5,`div`,5),ic()()()),o&2&&(jy(),rp(`showBreadcrumbs`,!0)(`exampleTitle`,`Focus & Tap`)(`codeString`,y.codeExample),jy(2),rp(`tabIndex`,0)(`initial`,MI(16,p))(`whileFocus`,MI(17,g))(`transition`,NI(19,c,MI(18,r))),jy(),rp(`tabIndex`,0)(`initial`,MI(21,p))(`whileTap`,MI(22,g))(`transition`,NI(24,c,MI(23,r))),jy(),rp(`tabIndex`,0)(`initial`,MI(26,p))(`whileFocus`,MI(27,h))(`whileTap`,MI(28,b))(`transition`,NI(30,c,MI(29,r))))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{F as FocusTapExampleComponent};