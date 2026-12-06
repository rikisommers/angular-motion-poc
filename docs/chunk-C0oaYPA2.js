import{n as U}from"./chunk-Bk3F2H8u.js";import{t as Qr}from"./chunk-hp75G9JF.js";import"./chunk-CvzpnAqH.js";import{A as E,Bt as kE,C as p,Ct as ap,D as CI,Dt as ce,E as By,Gt as mp,H as KE,It as fp,N as GE,O as Cp,Rt as ip,S as c,Tt as cE,W as Ko,ct as Rp,d as V,dn as wo,dt as Tr,en as sc,h as pn,j as FE,nn as sp,ot as RE,p as hr,pn as xI,pt as WE,q as Ll,s as $,t as Tt,tt as Pl,u as J$1,ut as Tp,vt as YE,w as AI,xn as v,zt as jE}from"./main-Z3HMB2GX.js";var J=[`wipe`];var G=n=>({x:n});var K=()=>({type:`spring`,stiffness:500,damping:38});var Y=()=>({y:`101%`});var Z=(n,e)=>e.path;function ee(n,e){if(n&1){let i=WE();Ko(0,`a`,10),fp(`click`,function(){let a=Ll(i).$index,X=GE();return Pl(X.active.set(a))}),CI(1),sc()}if(n&2){let i=e.$implicit,t=e.$index,a=GE();Tp(`color`,a.active()===t?`#f5f5f7`:null),Cp(`text-gray-500`,a.active()!==t),sp(`routerLink`,i.path),ip(`aria-current`,a.active()===t?`page`:null),By(),Rp(i.label)}}function te(n,e){n&1&&ap(0,`div`,9,0),n&2&&sp(`initial`,xI(1,Y))}var q=[.65,0,.35,1];var H=class n{router=E(V);state=E(c);mode=E(J$1).snapshot.data.mode??`elements`;title=this.mode===`page`?`Route Transitions: Page`:`Route Transitions: Elements`;description=this.mode===`page`?`The whole page animates, not just its elements. A canDeactivate guard holds navigation while the page container runs its exit animation and a cover panel slides over it; the router swaps routes under the cover, then the panel reveals the new page and its elements stagger in.`:`The page stays put while its elements animate. A canDeactivate guard staggers the current page's elements out before the router swaps it; the next page's elements stagger in.`;tabs=p.map(e=>({path:e,label:e[0].toUpperCase()+e.slice(1)}));active=wo(this.indexOf(this.router.url));wipe;covered=!1;constructor(){this.state.mode.set(this.mode),this.mode===`page`&&(this.state.wipe={cover:()=>this.cover(),reveal:()=>this.reveal()},E(ce).onDestroy(()=>this.state.wipe=null)),this.router.events.pipe(Tr(e=>e instanceof $),U()).subscribe(e=>{this.active.set(this.indexOf(e.urlAfterRedirects)),this.covered&&this.reveal()})}cover(){return v(this,null,function*(){this.wipe&&(this.covered=!0,this.wipe.exit={y:`0%`,transition:{duration:.55,ease:q}},yield this.wipe.runExitAnimation())})}reveal(){return v(this,null,function*(){this.wipe&&(this.covered=!1,this.wipe.exit={y:`-101%`,transition:{duration:.55,ease:q}},yield this.wipe.runExitAnimation(),this.covered||this.wipe.forceResetToInitial())})}indexOf(e){return Math.max(0,p.findIndex(i=>e.split(/[?#]/)[0].endsWith(`/`+i)))}get codeExample(){return this.mode===`page`?ne:ie}static ɵfac=function(i){return new(i||n)};static ɵcmp=cE({type:n,selectors:[[`app-routing-example`]],viewQuery:function(i,t){if(i&1&&mp(J,5),i&2){let a;YE(a=KE())&&(t.wipe=a.first)}},decls:11,vars:14,consts:[[`wipe`,`motionone`],[1,`p-8`,`h-screen`],[`language`,`typescript`,3,`title`,`description`,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`px-16`,`w-full`,`h-full`],[1,`routing-app`,`flex`,`flex-col`,`w-full`,`max-w-[640px]`,`h-[460px]`,`rounded-2xl`,`border`,`border-white/10`,`bg-[#0b0b12]`,`overflow-hidden`,`shadow-2xl`],[`aria-label`,`Routing example tabs`,1,`flex`,`relative`,`gap-0`,`items-center`,`p-[6px]`,`m-[12px]`,`self-start`,`rounded-xl`,`bg-white/[0.04]`],[`motionone`,``,`aria-hidden`,`true`,1,`absolute`,`top-[6px]`,`left-[6px]`,`w-[120px]`,`h-[36px]`,`rounded-lg`,`bg-white/10`,3,`initial`,`animate`,`transition`],[1,`relative`,`z-10`,`w-[120px]`,`h-[36px]`,`leading-[36px]`,`text-center`,`text-sm`,`no-underline`,`transition-colors`,3,`routerLink`,`text-gray-500`,`color`],[1,`overflow-hidden`,`relative`,`flex-1`,`px-24`,`pb-24`,2,`perspective`,`1000px`],[`motionone`,``,`aria-hidden`,`true`,1,`wipe`,`absolute`,`inset-0`,`z-20`,`rounded-t-xl`,`pointer-events-none`,`bg-[#1c1c27]`,3,`initial`],[1,`relative`,`z-10`,`w-[120px]`,`h-[36px]`,`leading-[36px]`,`text-center`,`text-sm`,`no-underline`,`transition-colors`,3,`click`,`routerLink`]],template:function(i,t){i&1&&(Ko(0,`div`,1)(1,`block-example`,2)(2,`div`,3)(3,`div`,4)(4,`nav`,5),ap(5,`span`,6),FE(6,ee,2,7,`a`,7,Z),sc(),Ko(8,`div`,8),ap(9,`router-outlet`),RE(10,te,2,2,`div`,9),sc()()()()()),i&2&&(By(),sp(`title`,t.title)(`description`,t.description)(`showBreadcrumbs`,!0)(`exampleTitle`,t.title)(`codeString`,t.codeExample),By(4),sp(`initial`,AI(9,G,t.active()*120))(`animate`,AI(11,G,t.active()*120))(`transition`,xI(13,K)),By(),jE(t.tabs),By(4),kE(t.mode===`page`?10:-1))},dependencies:[Qr,Tt,hr,pn],encapsulation:2,changeDetection:1})};var W=`// routes: the guard runs the page's exit before the router swaps it
{
  path: 'examples/routing',
  component: RoutingExampleComponent,
  children: [
    { path: 'overview', component: OverviewPage, canDeactivate: [animateLeave] },
    { path: 'activity', component: ActivityPage, canDeactivate: [animateLeave] },
    { path: 'settings', component: SettingsPage, canDeactivate: [animateLeave] },
  ]
}

export const animateLeave: CanDeactivateFn<AnimatedPage> =
  (page, _route, current, next) => page.leave(direction(current.url, next.url));
`;var ie=W+`
// Elements: every leaf element fades up and out, staggered; the page stays put
async leave() {
  await Promise.all(this.leaves.map((el, i) => {
    el.exit = { opacity: 0, y: -10, transition: { duration: 0.22, delay: i * 0.018 } };
    return el.runExitAnimation();
  }));
  return true;
}

<!-- The next page's elements stagger in -->
<section motionone [transition]="{ staggerChildren: 0.06 }">
  @for (card of cards; track card.id) {
    <div motionone
      [initial]="{ opacity: 0, y: 24 }"
      [animate]="{ opacity: 1, y: 0 }"
      [transition]="{ type: 'spring', stiffness: 380, damping: 30 }">...</div>
  }
</section>`;var ne=W+`
// Page: the container tilts back while a panel wipes over it
async leave() {
  this.page.exit = {
    opacity: 0.6, scale: 0.92, y: -24, rotateX: 6, filter: 'blur(4px)',
    transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] },
  };
  await Promise.all([this.page.runExitAnimation(), wipe.cover()]);
  return true;
}

// The wipe panel: cover = slide up over the page, reveal = keep going
cover()  { wipe.exit = { y: '0%' };    return wipe.runExitAnimation(); }
reveal() { wipe.exit = { y: '-101%' }; wipe.runExitAnimation().then(() => wipe.forceResetToInitial()); }

<div class="outlet" style="perspective: 1000px">
  <router-outlet />
  <div motionone #wipe="motionone" [initial]="{ y: '101%' }"></div>
</div>

<!-- After the reveal, the new page's elements stagger in -->
<section motionone [delayChildren]="0.25" [transition]="{ staggerChildren: 0.06 }">...</section>`;export{H as RoutingExampleComponent};