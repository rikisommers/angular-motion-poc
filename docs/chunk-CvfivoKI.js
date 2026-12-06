import{t as Qr}from"./chunk-Cg9uwhGA.js";import"./chunk-FK3svrzo.js";import{H as MI,U as NI,Ut as np,Wt as oc,Xt as rp,Zt as sE,i as cs,j as Fy,z as Ko}from"./main-D7RZBJVS.js";var s=()=>({scaleY:1});var m=()=>({scaleY:2});var g=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`forwards`});var x=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`reverse`});var C=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`loop`});var F=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`mirror`});var f=class e{Infinity=1/0;codeExample=`<div
  motionone
  [initial]="{ scaleY: 1 }"
  [animate]="{ scaleY: 2 }"
  [transition]="{
    duration: 2,
    ease: 'easeInOutCirc',
    repeat: Infinity,
    repeatType: 'forwards'
  }"
  class="w-[64px] h-[64px] rounded-lg bg-yellow-300"
></div>`;static ɵfac=function(l){return new(l||e)};static ɵcmp=sE({type:e,selectors:[[`app-repeat-example`]],decls:11,vars:31,consts:[[1,`p-8`,`h-screen`],[`title`,`Repeat Animation`,`description`,`Comparison of different repeat functions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-300`,`rounded-lg`,3,`initial`,`animate`,`transition`]],template:function(l,a){l&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),rp(4,`div`,4),oc(),Ko(5,`div`,3),rp(6,`div`,5),oc(),Ko(7,`div`,3),rp(8,`div`,5),oc(),Ko(9,`div`,3),rp(10,`div`,5),oc()()()()),l&2&&(Fy(),np(`showBreadcrumbs`,!0)(`exampleTitle`,`Repeat`)(`codeString`,a.codeExample),Fy(3),np(`initial`,MI(15,s))(`animate`,MI(16,m))(`transition`,NI(17,g,a.Infinity)),Fy(2),np(`initial`,MI(19,s))(`animate`,MI(20,m))(`transition`,NI(21,x,a.Infinity)),Fy(2),np(`initial`,MI(23,s))(`animate`,MI(24,m))(`transition`,NI(25,C,a.Infinity)),Fy(2),np(`initial`,MI(27,s))(`animate`,MI(28,m))(`transition`,NI(29,F,a.Infinity)))},dependencies:[Qr,cs],encapsulation:2,changeDetection:1})};export{f as RepeatExampleComponent};