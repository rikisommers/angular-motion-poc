import{t as Fr}from"./chunk-BRdMxRR8.js";import"./chunk-DIGtGY-Q.js";import{I as _m,L as aE,O as Sa,Q as mv,R as bv,T as Oo,Y as lE,Z as mf,b as Jy,bt as yv,ft as vv,yt as yf}from"./main-LKYGIKFT.js";import{t as Fo}from"./chunk-BvG6Pexa.js";var E=()=>({scaleY:1});var h=()=>({scaleY:2});var C=(n,t)=>({duration:1,ease:`easeInOutCirc`,delay:n,repeat:t,repeatType:`mirror`});function D(n,t){if(n&1&&(Oo(0,`div`,3),yf(1,`div`,4),Sa()),n&2){let e=t.$index,a=bv();_m(),mf(`initial`,aE(3,E))(`animate`,aE(4,h))(`transition`,lE(5,C,e*.4,a.Infinity))}}var v=class n{prevExample={path:`/examples/focus-tap`,title:`Focus & Tap`};nextExample={path:`/examples/spring`,title:`Springs`};delayItems=Array.from({length:16},(t,e)=>e);Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(e){return new(e||n)};static ɵcmp=Jy({type:n,selectors:[[`app-delay-example`]],decls:5,vars:5,consts:[[1,`p-8`,`h-screen`],[`title`,`Delay Animation`,`description`,`Delay animation with delay property.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`prevExample`,`nextExample`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-4`,`h-[40px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`]],template:function(e,a){e&1&&(Oo(0,`div`,0)(1,`block-example`,1)(2,`div`,2),yv(3,D,2,8,`div`,3,mv),Sa()()()),e&2&&(_m(),mf(`showBreadcrumbs`,!0)(`exampleTitle`,`Delay`)(`prevExample`,a.prevExample)(`nextExample`,a.nextExample)(`codeString`,a.codeExample),_m(2),vv(a.delayItems))},dependencies:[Fr,Fo],encapsulation:2,changeDetection:1})};export{v as DelayExampleComponent};