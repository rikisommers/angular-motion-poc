import{t as Qr}from"./chunk-Bqt5wu-c.js";import"./chunk-CRS0q5J3.js";import{A as Gf,Bt as sI,D as Ey,N as Ka,Qt as zo,_ as to,it as Wf,pt as aI,tt as Uv}from"./main-F2G4IOWR.js";var p=()=>({scale:1,rotate:0});var g=()=>({scale:1.2,rotate:180});var r=()=>({type:`spring`,stiffness:400,damping:10});var c=i=>({duration:.3,ease:i});var h=()=>({scale:1.1,rotate:90});var b=()=>({scale:1.3,rotate:180});var F=class i{codeExample=`<div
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
></div>`;static ɵfac=function(o){return new(o||i)};static ɵcmp=Uv({type:i,selectors:[[`app-focus-tap-example`]],decls:6,vars:32,consts:[[1,`p-8`,`h-screen`],[`title`,`Focus & Tap Animations`,`description`,`Animations triggered on focus and tap events.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-16`,`justify-center`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-purple-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-green-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileTap`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-blue-500`,`rounded-lg`,`cursor-pointer`,3,`tabIndex`,`initial`,`whileFocus`,`whileTap`,`transition`]],template:function(o,y){o&1&&(zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2),Gf(3,`div`,3)(4,`div`,4)(5,`div`,5),Ka()()()),o&2&&(Ey(),Wf(`showBreadcrumbs`,!0)(`exampleTitle`,`Focus & Tap`)(`codeString`,y.codeExample),Ey(2),Wf(`tabIndex`,0)(`initial`,sI(16,p))(`whileFocus`,sI(17,g))(`transition`,aI(19,c,sI(18,r))),Ey(),Wf(`tabIndex`,0)(`initial`,sI(21,p))(`whileTap`,sI(22,g))(`transition`,aI(24,c,sI(23,r))),Ey(),Wf(`tabIndex`,0)(`initial`,sI(26,p))(`whileFocus`,sI(27,h))(`whileTap`,sI(28,b))(`transition`,aI(30,c,sI(29,r))))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{F as FocusTapExampleComponent};