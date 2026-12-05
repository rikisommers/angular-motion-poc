import{t as Qr}from"./chunk-DQLHtGJY.js";import"./chunk-DBoPWINS.js";import{A as Fy,Ht as np,It as kE,R as Ko,Ut as oc,V as MI,Xt as sE,Yt as rp,at as UE,i as cs,q as PE,tt as SI,z as LE}from"./main-ABZPHIBB.js";var C=()=>({scaleY:1});var D=()=>({scaleY:2});var h=(n,t)=>({duration:1,ease:`easeInOutCirc`,delay:n,repeat:t,repeatType:`mirror`});function I(n,t){if(n&1&&(Ko(0,`div`,3),rp(1,`div`,4),oc()),n&2){let e=t.$index,a=UE();Fy(),np(`initial`,MI(3,C))(`animate`,MI(4,D))(`transition`,SI(5,h,e*.4,a.Infinity))}}var v=class n{delayItems=Array.from({length:16},(t,e)=>e);Infinity=1/0;codeExample=`<div
  motionone
  [initial]="{ scaleY: 1 }"
  [animate]="{ scaleY: 2 }"
  [transition]="{
    duration: 1,
    ease: 'easeInOutCirc',
    delay: 0.4,
    repeat: Infinity,
    repeatType: 'mirror'
  }"
  class="w-4 h-[40px] rounded-lg bg-yellow-300"
></div>`;static ɵfac=function(e){return new(e||n)};static ɵcmp=sE({type:n,selectors:[[`app-delay-example`]],decls:5,vars:3,consts:[[1,`p-8`,`h-screen`],[`title`,`Delay Animation`,`description`,`Delay animation with delay property.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-4`,`h-[40px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`]],template:function(e,a){e&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),LE(3,I,2,8,`div`,3,kE),oc()()()),e&2&&(Fy(),np(`showBreadcrumbs`,!0)(`exampleTitle`,`Delay`)(`codeString`,a.codeExample),Fy(2),PE(a.delayItems))},dependencies:[Qr,cs],encapsulation:2,changeDetection:1})};export{v as DelayExampleComponent};