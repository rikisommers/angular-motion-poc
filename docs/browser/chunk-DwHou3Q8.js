import{t as Fr}from"./chunk-BRdMxRR8.js";import"./chunk-DIGtGY-Q.js";import{I as _m,L as aE,O as Sa,T as Oo,Z as mf,b as Jy,yt as yf,z as cE}from"./main-LKYGIKFT.js";import{t as Fo}from"./chunk-BvG6Pexa.js";var v=()=>({type:`spring`,stiffness:400,damping:10});var g=a=>({duration:.3,ease:a});var u=class a{prevExample={path:`/examples/text-animation`,title:`Text Animation`};nextExample={path:`/examples/easings`,title:`Easings`};squareVariants={idle:{scale:1,rotate:0,backgroundColor:`#3b82f6`},hover:{scale:2,rotate:45,backgroundColor:`#ef4444`}};codeExample=`<div
  motionone
  [variants]="squareVariants"
  [initial]="'idle'"
  [animate]="'idle'"
  [whileHover]="squareVariants.hover"
  [transition]="{
    duration: 0.3,
    ease: { type: 'spring', stiffness: 400, damping: 10 }
  }"
  class="w-[64px] h-[64px] bg-yellow-400 rounded-lg cursor-pointer"
></div>`;static ɵfac=function(n){return new(n||a)};static ɵcmp=Jy({type:a,selectors:[[`app-variants-example`]],decls:4,vars:13,consts:[[1,`p-8`,`h-screen`],[`title`,`Variants Animation`,`description`,`Using variants to define multiple animation states with hover interactions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`prevExample`,`nextExample`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-400`,`rounded-lg`,`cursor-pointer`,3,`variants`,`initial`,`animate`,`whileHover`,`transition`]],template:function(n,e){n&1&&(Oo(0,`div`,0)(1,`block-example`,1)(2,`div`,2),yf(3,`div`,3),Sa()()()),n&2&&(_m(),mf(`showBreadcrumbs`,!0)(`exampleTitle`,`Variants`)(`prevExample`,e.prevExample)(`nextExample`,e.nextExample)(`codeString`,e.codeExample),_m(2),mf(`variants`,e.squareVariants)(`initial`,`idle`)(`animate`,`idle`)(`whileHover`,e.squareVariants.hover)(`transition`,cE(11,g,aE(10,v))))},dependencies:[Fr,Fo],encapsulation:2,changeDetection:1})};export{u as VariantsExampleComponent};