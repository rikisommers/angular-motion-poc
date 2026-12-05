import{t as Qr}from"./chunk-Bqt5wu-c.js";import"./chunk-CRS0q5J3.js";import{A as Gf,Bt as sI,Ct as hE,D as Ey,N as Ka,Ot as mE,Qt as zo,T as CE,_ as to,bt as gE,gt as cI,it as Wf,tt as Uv}from"./main-F2G4IOWR.js";var C=()=>({scaleY:1});var D=()=>({scaleY:2});var h=(n,t)=>({duration:1,ease:`easeInOutCirc`,delay:n,repeat:t,repeatType:`mirror`});function I(n,t){if(n&1&&(zo(0,`div`,3),Gf(1,`div`,4),Ka()),n&2){let e=t.$index,a=CE();Ey(),Wf(`initial`,sI(3,C))(`animate`,sI(4,D))(`transition`,cI(5,h,e*.4,a.Infinity))}}var v=class n{delayItems=Array.from({length:16},(t,e)=>e);Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(e){return new(e||n)};static ɵcmp=Uv({type:n,selectors:[[`app-delay-example`]],decls:5,vars:3,consts:[[1,`p-8`,`h-screen`],[`title`,`Delay Animation`,`description`,`Delay animation with delay property.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-4`,`h-[40px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`]],template:function(e,a){e&1&&(zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2),gE(3,I,2,8,`div`,3,hE),Ka()()()),e&2&&(Ey(),Wf(`showBreadcrumbs`,!0)(`exampleTitle`,`Delay`)(`codeString`,a.codeExample),Ey(2),mE(a.delayItems))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{v as DelayExampleComponent};