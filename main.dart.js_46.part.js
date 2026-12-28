((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,C={
c3f(d){return d.h(0,"done_at")==null?null:B.n.aL(A.bI(d.h(0,"done_at")).cC(A.bI(d.h(0,"created_at"))).a,6e7)},
AY:function AY(d,e,f){this.c=d
this.d=e
this.a=f},
aQ2:function aQ2(){},
aQ3:function aQ3(d,e){this.a=d
this.b=e},
aQ1:function aQ1(d){this.a=d},
aQ4:function aQ4(d,e){this.a=d
this.b=e},
aQ5:function aQ5(d,e){this.a=d
this.b=e},
aQ6:function aQ6(d,e){this.a=d
this.b=e},
aQ7:function aQ7(d,e){this.a=d
this.b=e},
aQ8:function aQ8(d){this.a=d},
aQ_:function aQ_(d,e,f){this.a=d
this.b=e
this.c=f},
aPZ:function aPZ(d,e,f){this.a=d
this.b=e
this.c=f},
aPW:function aPW(d,e,f){this.a=d
this.b=e
this.c=f},
aPV:function aPV(d,e){this.a=d
this.b=e},
aPX:function aPX(d){this.a=d},
aPY:function aPY(d){this.a=d},
aQ0:function aQ0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D,H
J=c[1]
A=c[0]
B=c[2]
E=c[30]
F=c[33]
G=c[17]
C=a.updateHolder(c[15],C)
D=c[52]
H=c[49]
C.AY.prototype={
t(a2){var x,w,v,u,t,s,r,q,p,o=this,n="kind",m=null,l="status",k="created_at",j="items",i="line_nad",h="total_nad",g="started_at",f="working",e="handled_name",d="open",a0=o.c,a1=B.Sh.h(0,a0.h(0,n))
if(a1==null)a1=B.zq
x=a0.h(0,"bookings")
if(x==null){x=y.b
x=A.E(x,x)}y.B.a(x)
w=A.bM(x.h(0,"guest_phone"))
v=A.fU(a1.c,A.bg(a1.b,B.M,m,18),16)
u=x.h(0,"rooms")
u=u==null?m:J.w(u,"name")
t=y.u
u=A.an(A.b([v,B.br,A.aR(A.j(a1.a+" \xb7 "+A.f(u==null?"":u),m,m,m,m,B.ey,m,m,m),1),A.c3N(a0.h(0,l))],t),B.B,B.t,B.u,0,m)
x=x.h(0,"guest_name")
x=A.b([u,B.aE,A.j(A.f(x==null?"":x)+" \xb7 "+A.cv(a0.h(0,k)),m,m,m,m,B.aA,m,m,m),B.aE],t)
v=y.i
if(v.b(a0.h(0,j))&&J.i6(v.a(a0.h(0,j)))){u=A.b([],t)
for(v=J.bi(v.a(a0.h(0,j)));v.p();){s=v.gF()
r=J.aI(s)
q=A.j(A.f(r.h(s,"qty"))+" \xd7 "+A.f(r.h(s,"name")),m,m,m,m,B.a_q,m,m,m)
if(r.h(s,i)==null)r="price?"
else{r=r.h(s,i)
p=A.aX("#,##0")
r="N$ "+p.O(A.ah(r==null?0:r))}u.push(A.an(A.b([new A.cN(1,B.aW,q,m),A.j(r,m,m,m,m,B.ns,m,m,m)],t),B.B,B.t,B.u,0,m))}v=a0.h(0,"body")
v=B.i.gN(A.b(J.aH(v==null?"":v).split("\n"),y.x))
r=new A.hn(v,new C.aQ2())
while(r.p())u.push(A.j(v.gF(),m,m,m,m,E.a_k,m,m,m))
if(a0.h(0,h)!=null)u.push(A.an(A.b([D.abk,A.j(A.aV(a0.h(0,h)),m,m,m,m,D.ccO,m,m,m)],t),B.B,B.t,B.u,0,m))
B.i.H(x,u)}else{v=a0.h(0,"body")
x.push(A.j(v==null?"":v,m,m,m,m,B.ns,m,m,m))}if(a0.h(0,"photo_path")!=null)x.push(new A.cO(B.bZ,m,m,A.dj(D.agn,D.c0z,new C.aQ3(o,a2),m),m))
if(a0.h(0,"reply")!=null)x.push(new A.I(B.eJ,A.j("Reply: "+A.f(a0.h(0,"reply")),m,m,m,m,B.AH,m,m,m),m))
x.push(B.aE)
v=A.b(["Reported "+A.Ka(a0.h(0,k))],y.x)
if(a0.h(0,g)!=null)v.push("started "+A.Ka(a0.h(0,g)))
if(a0.h(0,"fix_by")!=null&&J.d(a0.h(0,l),f))v.push("promised by "+A.Ka(a0.h(0,"fix_by")))
if(a0.h(0,"done_at")!=null){u=A.Ka(a0.h(0,"done_at"))
r=C.c3f(a0)
v.push("done "+u+" ("+A.bKz(r==null?0:r)+")")}if(a0.h(0,e)!=null)v.push("by "+A.f(a0.h(0,e)))
v=B.i.aK(v," \xb7 ")
u=A.xC(a0)?B.a0:B.aJ
x.push(A.j(v,m,m,m,m,A.cK(m,m,u,m,m,m,m,m,m,m,m,12,m,m,A.xC(a0)?B.am:m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m))
if(A.xC(a0))x.push(D.c54)
if(J.d(a0.h(0,l),d)&&B.n.aL(new A.am(Date.now(),0,!1).cC(A.bI(a0.h(0,k))).a,6e7)>=15)x.push(D.c5G)
x.push(B.T)
v=A.b([],t)
if(J.d(a0.h(0,l),d)){u=A.cg(m,m,D.bZv,m,m,m,m)
v.push(A.b3(A.j(J.d(a0.h(0,n),"order")?"Preparing":"Working on it",m,m,m,m,m,m,m,m),new C.aQ4(o,a2),u))}if(J.d(a0.h(0,l),f))v.push(A.ca(D.ae_,D.c6g,new C.aQ5(o,a2),A.f3(m,m,m,m,m,m,m,m,m,m,m,B.jj,m,m,m,m,m,m,m,m)))
if(J.d(a0.h(0,l),d)||J.d(a0.h(0,l),f)){u=A.cg(B.V,m,B.dF,m,m,m,m)
v.push(A.b3(A.j(J.d(a0.h(0,n),"order")?"Ready / delivered":"Done",m,m,m,m,m,m,m,m),new C.aQ6(o,a2),u))}if((J.d(a0.h(0,l),d)||J.d(a0.h(0,l),f))&&$.mh.n(0,a0.h(0,"place_id")))v.push(A.ca(H.Gf,D.c16,new C.aQ7(o,a2),A.f3(m,m,m,m,m,m,m,m,m,m,m,B.jj,m,m,m,m,m,m,m,m)))
if(w!=null)v.push(A.ca(F.fG,B.dZ,new C.aQ8(w),A.f3(m,m,m,m,m,m,m,m,m,m,m,B.dk,m,m,m,m,m,m,m,m)))
x.push(A.bP(B.ac,v,B.ah,8,8))
return A.aW(new A.I(B.ax,A.P(x,B.aa,B.t,B.u,0,B.y),m),m,m,B.b3,m)},
v_(d,e){return this.auG(d,e)},
auG(d,e){var x=0,w=A.o(y.v),v,u=this,t,s,r
var $async$v_=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:s={}
r=new A.ae(B.a7,$.a3())
s.a=null
t=e==="working"
x=3
return A.e(A.c2(null,null,!0,null,new C.aQ_(s,t,r),d,null,!0,!0,y.e),$async$v_)
case 3:if(g!==!0||d.e==null){x=1
break}if(t&&s.a==null&&!J.d(u.c.h(0,"kind"),"order")){A.bo(d,"Choose how long it will take",!0)
x=1
break}x=4
return A.e(A.af(d,new C.aQ0(s,u,e,r),"Guest told"),$async$v_)
case 4:if(g)u.d.$0()
case 1:return A.m(v,w)}})
return A.n($async$v_,w)}}
var z=a.updateTypes(["x?(u<h,@>)"])
C.aQ2.prototype={
$1(d){return!B.p.n(d," \xd7 ")&&!B.p.bD(d,"Total N$")},
$S:18}
C.aQ3.prototype={
$0(){var x=0,w=A.o(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a.c.h(0,"photo_path")
o=$.N().b
o===$&&A.a()
o=o.ay
o===$&&A.a()
x=7
return A.e(o.bh("request-photos").qG(p,3600),$async$$0)
case 7:r=e
p=s.b
if(p.e==null){x=1
break}A.c2(null,null,!0,null,new C.aQ1(r),p,null,!0,!0,y.b)
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.ai(m)
p=s.b
if(p.e!=null)A.bo(p,A.fv(q),!0)
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$$0,w)},
$S:1}
C.aQ1.prototype={
$1(d){var x=null
return A.uJ(x,x,A.a4V(A.zp(this.a,x,x,B.eK,x,!1,x,x,x)),x,x,x,x,B.i2,x,x,x)},
$S:151}
C.aQ4.prototype={
$0(){return this.a.v_(this.b,"working")},
$S:0}
C.aQ5.prototype={
$0(){return this.a.v_(this.b,"working")},
$S:0}
C.aQ6.prototype={
$0(){return this.a.v_(this.b,"done")},
$S:0}
C.aQ7.prototype={
$0(){var x=0,w=A.o(y.v),v,u=this,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=3
return A.e(A.oG("team",""),$async$$0)
case 3:t=u.b
if(t.e==null){x=1
break}A.kx("team")
s=u.a
r=s.c
x=4
return A.e(G.K7(t,r.h(0,"place_id"),r),$async$$0)
case 4:if(e)s.d.$0()
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
C.aQ8.prototype={
$0(){return A.e7(A.cu("tel:"+this.a,0,null),B.c1)},
$S:0}
C.aQ_.prototype={
$1(d){return new A.dn(new C.aPZ(this.a,this.b,this.c),null)},
$S:12}
C.aPZ.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.b,r=A.j(s?"How long will it take?":"Mark as done",t,t,t,t,t,t,t,t),q=y.u,p=A.b([],q)
if(s){x=A.b([],q)
for(w=this.a,v=0;v<7;++v){u=D.b8J[v]
x.push(A.d1(t,A.j(u===1440?"Tomorrow":A.bKz(u),t,t,t,t,t,t,t,t),t,new C.aPW(w,e,u),w.a===u,t,t))}B.i.H(p,A.b([D.cai,B.T,A.bP(B.ac,x,B.ah,6,6),B.ai],q))}p.push(A.ao(t,B.O,!1,t,!0,B.D,t,A.aq(),this.c,t,t,t,t,t,2,A.ap(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,s?'Message to the guest (optional), e.g. "The plumber is coming"':"Message to the guest (optional)",t,t,t,t,t,t,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.C,!0,t,!0,t,!1,t,B.Q,t,t,t,t,t,t,500,t,3,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,B.I,t,B.P,t,t,t,t))
p=A.dw(A.P(p,B.a_,B.t,B.a3,0,B.y),t,B.C,t,t,t,B.R)
return A.cl(A.b([A.b5(B.aX,t,t,new C.aPX(d),t,t),A.b3(B.fR,new C.aPY(d),A.cg(t,t,B.dk,t,t,t,t))],q),t,p,t,r)},
$S:28}
C.aPW.prototype={
$1(d){return this.b.$1(new C.aPV(this.a,this.c))},
$S:4}
C.aPV.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.aPX.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
C.aPY.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
C.aQ0.prototype={
$0(){var x=this,w=x.b.c.h(0,"id"),v=B.p.aj(x.d.a.a),u=x.a.a,t=$.N().b
t===$&&A.a()
return t.a2("update_guest_request",A.J(["p_request",w,"p_status",x.c,"p_reply",v,"p_minutes",u],y.w,y.b),y.v)},
$S:1};(function installTearOffs(){var x=a._static_1
x(C,"cpN","c3f",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.AY,A.a5)
w(A.h7,[C.aQ2,C.aQ1,C.aQ_,C.aPW])
w(A.jf,[C.aQ3,C.aQ4,C.aQ5,C.aQ6,C.aQ7,C.aQ8,C.aPV,C.aPX,C.aPY,C.aQ0])
x(C.aPZ,A.k4)})()
A.kw(b.typeUniverse,JSON.parse('{"AY":{"a5":[],"i":[]}}'))
var y={x:A.a9("F<h>"),u:A.a9("F<i>"),i:A.a9("B<@>"),B:A.a9("u<@,@>"),w:A.a9("h"),e:A.a9("L"),b:A.a9("@"),v:A.a9("~")};(function constants(){var x=a.makeConstList
D.c81=new A.p("Total",B.a4,null,null,null,null)
D.abk=new A.cN(1,B.aW,D.c81,null)
D.ae_=new A.a6(B.pr,18,null,null,null)
D.agn=new A.a6(E.Fv,null,null,null,null)
D.b8J=x([10,15,30,60,120,240,1440],A.a9("F<x>"))
D.bZv=new A.M(120,44)
D.c0z=new A.p("See photo",null,null,null,null,null)
D.c16=new A.p("Give to employee",null,null,null,null,null)
D.c54=new A.p("LATE: the guest is waiting. Fix it or give a new time.",B.dl,null,null,null,null)
D.c5G=new A.p("Not answered for more than 15 minutes.",B.dl,null,null,null,null)
D.c6g=new A.p("New time",null,null,null,null,null)
D.cai=new A.p("The guest sees this time.",B.a9,null,null,null,null)
D.ccO=new A.H(!0,B.V,null,null,null,null,16,B.am,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["rKeDo+fTnH9Qr1LI6t3KjqDqh8w="]=a.current})($__dart_deferred_initializers__);