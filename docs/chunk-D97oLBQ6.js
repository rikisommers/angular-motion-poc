import{t as Qr}from"./chunk-9rr-QJth.js";import"./chunk-C0VyPPRP.js";import{D as CI,Et as ep,It as nc,L as Ko,Nt as ky,Ut as rE,_ as to,qt as tp,xt as bI}from"./main-IO6VN2SZ.js";var f=()=>({type:`spring`,stiffness:400,damping:10});var g=e=>({duration:.3,ease:e});var u=class e{squareVariants={idle:{scale:1,rotate:0,backgroundColor:`#3b82f6`},hover:{scale:2,rotate:45,backgroundColor:`#ef4444`}};codeExample=`<div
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
></div>`;static ɵfac=function(n){return new(n||e)};static ɵcmp=rE({type:e,selectors:[[`app-variants-example`]],decls:4,vars:11,consts:[[1,`p-8`,`h-screen`],[`title`,`Variants Animation`,`description`,`Using variants to define multiple animation states with hover interactions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-400`,`rounded-lg`,`cursor-pointer`,3,`variants`,`initial`,`animate`,`whileHover`,`transition`]],template:function(n,a){n&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),tp(3,`div`,3),nc()()()),n&2&&(ky(),ep(`showBreadcrumbs`,!0)(`exampleTitle`,`Variants`)(`codeString`,a.codeExample),ky(2),ep(`variants`,a.squareVariants)(`initial`,`idle`)(`animate`,`idle`)(`whileHover`,a.squareVariants.hover)(`transition`,bI(9,g,CI(8,f))))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{u as VariantsExampleComponent};