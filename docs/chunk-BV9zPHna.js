import{t as Qr}from"./chunk-Bqt5wu-c.js";import"./chunk-CRS0q5J3.js";import{t as m}from"./chunk-vzCf4rrd.js";import{Bt as sI,D as Ey,Jt as vo,N as Ka,Nt as nI,Pt as nc,Qt as zo,_ as to,ct as Yf,it as Wf,nt as Vf,pt as aI,tt as Uv}from"./main-F2G4IOWR.js";var b=()=>({opacity:0,scale:.6,y:40});var w=()=>({opacity:1,scale:1,y:0});var E=()=>({duration:.6});var _=e=>({opacity:0,scale:.6,y:40,transition:e});var C=()=>({duration:.4});function k(e,i){e&1&&(zo(0,`div`)(1,`div`,6),nI(2,` Card `),Ka()()),e&2&&(Ey(),Wf(`initial`,sI(4,b))(`animate`,sI(5,w))(`exit`,aI(7,_,sI(6,E)))(`transition`,sI(9,C)))}var v=class e{show=vo(!0);toggle(){this.show.update(i=>!i)}codeExample=`<button (click)="show.set(!show())">Toggle</button>

<div *motionIf="show()">
  <div
    motionone
    [initial]="{ opacity: 0, scale: 0.6, y: 40 }"
    [animate]="{ opacity: 1, scale: 1, y: 0 }"
    [exit]="{ opacity: 0, scale: 0.6, y: 40, transition: { duration: 0.6 } }"
    [transition]="{ duration: 0.4 }"
  >
    Card
  </div>
</div>`;static ɵfac=function(o){return new(o||e)};static ɵcmp=Uv({type:e,selectors:[[`app-presence-example`]],decls:7,vars:5,consts:[[1,`p-8`,`h-screen`],[`title`,`Exit Animations`,`description`,`*motionIf plays the exit animation before removing the element. Toggle again while it's leaving and it animates back in instead of disappearing.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`flex-col`,`gap-8`,`justify-center`,`items-center`,`min-h-[260px]`],[`type`,`button`,1,`toggle`,`px-16`,`py-8`,`text-sm`,`text-white`,`bg-gray-700`,`rounded-lg`,`hover:bg-gray-600`,3,`click`],[1,`h-[140px]`,`flex`,`items-center`],[4,`motionIf`],[`motionone`,``,1,`presence-card`,`flex`,`justify-center`,`items-center`,`w-[120px]`,`h-[120px]`,`text-black`,`bg-emerald-300`,`rounded-xl`,3,`initial`,`animate`,`exit`,`transition`]],template:function(o,a){o&1&&(zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`button`,3),Yf(`click`,function(){return a.toggle()}),nI(4),Ka(),zo(5,`div`,4),Vf(6,k,3,10,`div`,5),Ka()()()()),o&2&&(Ey(),Wf(`showBreadcrumbs`,!0)(`exampleTitle`,`Exit Animations`)(`codeString`,a.codeExample),Ey(3),nc(` `,a.show()?`Hide`:`Show`,` `),Ey(2),Wf(`motionIf`,a.show()))},dependencies:[Qr,to,m],encapsulation:2,changeDetection:1})};export{v as PresenceExampleComponent};