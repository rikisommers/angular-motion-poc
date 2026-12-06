import{t as Qr}from"./chunk-Cai_TsU4.js";import"./chunk-DozzVN11.js";import{Ct as ap,E as By,Tt as cE,W as Ko,en as sc,nn as sp,pn as xI,t as Tt,w as AI}from"./main-TR2UVUAT.js";var f=()=>({type:`spring`,stiffness:400,damping:10});var g=e=>({duration:.3,ease:e});var u=class e{squareVariants={idle:{scale:1,rotate:0,backgroundColor:`#3b82f6`},hover:{scale:2,rotate:45,backgroundColor:`#ef4444`}};codeExample=`<div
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
></div>`;static ɵfac=function(n){return new(n||e)};static ɵcmp=cE({type:e,selectors:[[`app-variants-example`]],decls:4,vars:11,consts:[[1,`p-8`,`h-screen`],[`title`,`Variants Animation`,`description`,`Using variants to define multiple animation states with hover interactions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-400`,`rounded-lg`,`cursor-pointer`,3,`variants`,`initial`,`animate`,`whileHover`,`transition`]],template:function(n,a){n&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),ap(3,`div`,3),sc()()()),n&2&&(By(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Variants`)(`codeString`,a.codeExample),By(2),sp(`variants`,a.squareVariants)(`initial`,`idle`)(`animate`,`idle`)(`whileHover`,a.squareVariants.hover)(`transition`,AI(9,g,xI(8,f))))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{u as VariantsExampleComponent};