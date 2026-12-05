import{t as Qr}from"./chunk-9rr-QJth.js";import"./chunk-C0VyPPRP.js";import{D as CI,Et as ep,It as nc,L as Ko,Nt as ky,Ut as rE,_ as to,qt as tp,xt as bI}from"./main-IO6VN2SZ.js";var p=()=>({scale:1,rotate:0});var g=()=>({scale:1.2,rotate:180});var r=()=>({type:`spring`,stiffness:400,damping:10});var c=i=>({duration:.3,ease:i});var h=()=>({scale:1.1,rotate:90});var b=()=>({scale:1.3,rotate:180});var F=class i{codeExample=`<div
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
></div>`;static ɵfac=function(o){return new(o||i)};static ɵcmp=rE({type:i,selectors:[[`app-focus-tap-example`]],decls:6,vars:32,consts:[[1,`p-8`,`h-screen`],[`title`,`Focus & Tap Animations`,`description`,`Animations triggered on focus and tap events.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-16`,`justify-center`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-purple-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-green-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileTap`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-blue-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`whileTap`,`transition`]],template:function(o,y){o&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),tp(3,`div`,3)(4,`div`,4)(5,`div`,5),nc()()()),o&2&&(ky(),ep(`showBreadcrumbs`,!0)(`exampleTitle`,`Focus & Tap`)(`codeString`,y.codeExample),ky(2),ep(`tabIndex`,0)(`initial`,CI(16,p))(`whileFocus`,CI(17,g))(`transition`,bI(19,c,CI(18,r))),ky(),ep(`tabIndex`,0)(`initial`,CI(21,p))(`whileTap`,CI(22,g))(`transition`,bI(24,c,CI(23,r))),ky(),ep(`tabIndex`,0)(`initial`,CI(26,p))(`whileFocus`,CI(27,h))(`whileTap`,CI(28,b))(`transition`,bI(30,c,CI(29,r))))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{F as FocusTapExampleComponent};