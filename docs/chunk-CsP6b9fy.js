import{t as Qr}from"./chunk-9rr-QJth.js";import"./chunk-C0VyPPRP.js";import{D as CI,Et as ep,G as OE,It as nc,L as Ko,Nt as ky,T as AE,Ut as rE,Y as RE,_ as to,_t as ac,j as EI,xt as bI}from"./main-IO6VN2SZ.js";var v=()=>({});var b=()=>({opacity:0,y:20});var w=()=>({opacity:1,y:0});var T=()=>({type:`spring`,stiffness:400,damping:10});var h=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Ko(0,`div`,4),EI(1),nc()),e&2){let t=o.$implicit;ep(`initial`,CI(4,b))(`animate`,CI(5,w))(`transition`,bI(7,h,CI(6,T))),ky(),ac(` `,t,` `)}}var C=class e{staggerWords=[`Staggered`,`Text`,`Animation`,`Example`];codeExample=`<div
  class="flex flex-wrap gap-2 justify-center text-2xl font-bold"
  motionone
  [staggerChildren]="0.1"
  [initial]="{}"
  [animate]="{}"
>
  <div
    *ngFor="let word of words; let i = index"
    motionone
    [initial]="{ opacity: 0, y: 20 }"
    [animate]="{ opacity: 1, y: 0 }"
    [transition]="{ duration: 0.6, ease: { type: 'spring', stiffness: 400, damping: 10 } }"
  >
    {{ word }}
  </div>
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=rE({type:e,selectors:[[`app-text-animation-example`]],decls:6,vars:8,consts:[[1,`p-8`,`h-screen`],[`title`,`Text Animation`,`description`,`Staggered text animations with motion effects.`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,m){t&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),RE(4,E,2,9,`div`,4,AE),nc()()()()),t&2&&(ky(),ep(`showBreadcrumbs`,!0)(`exampleTitle`,`Text Animation`)(`codeString`,m.codeExample),ky(2),ep(`staggerChildren`,.1)(`initial`,CI(6,v))(`animate`,CI(7,v)),ky(),OE(m.staggerWords))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{C as TextAnimationExampleComponent};