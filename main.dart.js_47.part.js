((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,C={
c5b(d){return d.h(0,"done_at")==null?null:B.o.aL(A.bM(d.h(0,"done_at")).cv(A.bM(d.h(0,"created_at"))).a,6e7)},
Bb:function Bb(d,e,f){this.c=d
this.d=e
this.a=f},
aQL:function aQL(){},
aQM:function aQM(d,e){this.a=d
this.b=e},
aQK:function aQK(d){this.a=d},
aQN:function aQN(d,e){this.a=d
this.b=e},
aQO:function aQO(d,e){this.a=d
this.b=e},
aQP:function aQP(d,e){this.a=d
this.b=e},
aQQ:function aQQ(d,e){this.a=d
this.b=e},
aQR:function aQR(d){this.a=d},
aQI:function aQI(d,e,f){this.a=d
this.b=e
this.c=f},
aQH:function aQH(d,e,f){this.a=d
this.b=e
this.c=f},
aQE:function aQE(d,e,f){this.a=d
this.b=e
this.c=f},
aQD:function aQD(d,e){this.a=d
this.b=e},
aQF:function aQF(d){this.a=d},
aQG:function aQG(d){this.a=d},
aQJ:function aQJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D,H
J=c[1]
A=c[0]
B=c[2]
E=c[31]
F=c[34]
G=c[17]
C=a.updateHolder(c[15],C)
D=c[53]
H=c[50]
C.Bb.prototype={
t(a2){var x,w,v,u,t,s,r,q,p,o=this,n="kind",m=null,l="status",k="created_at",j="items",i="line_nad",h="total_nad",g="started_at",f="working",e="handled_name",d="open",a0=o.c,a1=B.St.h(0,a0.h(0,n))
if(a1==null)a1=B.zu
x=a0.h(0,"bookings")
if(x==null){x=y.b
x=A.E(x,x)}y.B.a(x)
w=A.bN(x.h(0,"guest_phone"))
v=A.fU(a1.c,A.bg(a1.b,B.M,m,18),16)
u=x.h(0,"rooms")
u=u==null?m:J.v(u,"name")
t=y.u
u=A.ao(A.b([v,B.bs,A.aR(A.j(a1.a+" \xb7 "+A.f(u==null?"":u),m,m,m,m,B.ez,m,m,m),1),A.c5K(a0.h(0,l))],t),B.B,B.t,B.u,0,m)
x=x.h(0,"guest_name")
x=A.b([u,B.aB,A.j(A.f(x==null?"":x)+" \xb7 "+A.ci(a0.h(0,k)),m,m,m,m,B.at,m,m,m),B.aB],t)
v=y.i
if(v.b(a0.h(0,j))&&J.ia(v.a(a0.h(0,j)))){u=A.b([],t)
for(v=J.bf(v.a(a0.h(0,j)));v.p();){s=v.gF()
r=J.aJ(s)
q=A.j(A.f(r.h(s,"qty"))+" \xd7 "+A.f(r.h(s,"name")),m,m,m,m,B.a_F,m,m,m)
if(r.h(s,i)==null)r="price?"
else{r=r.h(s,i)
p=A.aO("#,##0")
r="N$ "+p.N(A.ac(r==null?0:r))}u.push(A.ao(A.b([new A.cH(1,B.aU,q,m),A.j(r,m,m,m,m,B.nt,m,m,m)],t),B.B,B.t,B.u,0,m))}v=a0.h(0,"body")
v=B.i.gO(A.b(J.aF(v==null?"":v).split("\n"),y.x))
r=new A.hF(v,new C.aQL())
while(r.p())u.push(A.j(v.gF(),m,m,m,m,E.a_A,m,m,m))
if(a0.h(0,h)!=null)u.push(A.ao(A.b([D.abD,A.j(A.aE(a0.h(0,h)),m,m,m,m,D.cdD,m,m,m)],t),B.B,B.t,B.u,0,m))
B.i.H(x,u)}else{v=a0.h(0,"body")
x.push(A.j(v==null?"":v,m,m,m,m,B.nt,m,m,m))}if(a0.h(0,"photo_path")!=null)x.push(new A.cO(B.bV,m,m,A.dj(D.agI,D.c1f,new C.aQM(o,a2),m),m))
if(a0.h(0,"reply")!=null)x.push(new A.J(B.en,A.j("Reply: "+A.f(a0.h(0,"reply")),m,m,m,m,B.AM,m,m,m),m))
x.push(B.aB)
v=A.b(["Reported "+A.Kt(a0.h(0,k))],y.x)
if(a0.h(0,g)!=null)v.push("started "+A.Kt(a0.h(0,g)))
if(a0.h(0,"fix_by")!=null&&J.e(a0.h(0,l),f))v.push("promised by "+A.Kt(a0.h(0,"fix_by")))
if(a0.h(0,"done_at")!=null){u=A.Kt(a0.h(0,"done_at"))
r=C.c5b(a0)
v.push("done "+u+" ("+A.bMh(r==null?0:r)+")")}if(a0.h(0,e)!=null)v.push("by "+A.f(a0.h(0,e)))
v=B.i.aK(v," \xb7 ")
u=A.xM(a0)?B.a_:B.aJ
x.push(A.j(v,m,m,m,m,A.cF(m,m,u,m,m,m,m,m,m,m,m,12,m,m,A.xM(a0)?B.al:m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m))
if(A.xM(a0))x.push(D.c5M)
if(J.e(a0.h(0,l),d)&&B.o.aL(new A.am(Date.now(),0,!1).cv(A.bM(a0.h(0,k))).a,6e7)>=15)x.push(D.c6o)
x.push(B.S)
v=A.b([],t)
if(J.e(a0.h(0,l),d)){u=A.cb(m,m,D.c_a,m,m,m,m)
v.push(A.b1(A.j(J.e(a0.h(0,n),"order")?"Preparing":"Working on it",m,m,m,m,m,m,m,m),new C.aQN(o,a2),u))}if(J.e(a0.h(0,l),f))v.push(A.ca(D.aej,D.c6Z,new C.aQO(o,a2),A.f3(m,m,m,m,m,m,m,m,m,m,m,B.jm,m,m,m,m,m,m,m,m)))
if(J.e(a0.h(0,l),d)||J.e(a0.h(0,l),f)){u=A.cb(B.U,m,B.dp,m,m,m,m)
v.push(A.b1(A.j(J.e(a0.h(0,n),"order")?"Ready / delivered":"Done",m,m,m,m,m,m,m,m),new C.aQP(o,a2),u))}if((J.e(a0.h(0,l),d)||J.e(a0.h(0,l),f))&&$.it.n(0,a0.h(0,"place_id")))v.push(A.ca(H.Gq,D.c1N,new C.aQQ(o,a2),A.f3(m,m,m,m,m,m,m,m,m,m,m,B.jm,m,m,m,m,m,m,m,m)))
if(w!=null)v.push(A.ca(F.fH,B.e0,new C.aQR(w),A.f3(m,m,m,m,m,m,m,m,m,m,m,B.d4,m,m,m,m,m,m,m,m)))
x.push(A.bw(B.ab,v,B.ad,8,8))
return A.aW(new A.J(B.aw,A.P(x,B.aa,B.t,B.u,0,B.y),m),m,m,B.b2,m)},
v1(d,e){return this.auU(d,e)},
auU(d,e){var x=0,w=A.o(y.v),v,u=this,t,s,r
var $async$v1=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:s={}
r=new A.ad(B.a7,$.a3())
s.a=null
t=e==="working"
x=3
return A.d(A.bY(null,null,!0,null,new C.aQI(s,t,r),d,null,!0,!0,y.e),$async$v1)
case 3:if(g!==!0||d.e==null){x=1
break}if(t&&s.a==null&&!J.e(u.c.h(0,"kind"),"order")){A.bi(d,"Choose how long it will take",!0)
x=1
break}x=4
return A.d(A.ag(d,new C.aQJ(s,u,e,r),"Guest told"),$async$v1)
case 4:if(g)u.d.$0()
case 1:return A.m(v,w)}})
return A.n($async$v1,w)}}
var z=a.updateTypes(["x?(u<h,@>)"])
C.aQL.prototype={
$1(d){return!B.p.n(d," \xd7 ")&&!B.p.bA(d,"Total N$")},
$S:18}
C.aQM.prototype={
$0(){var x=0,w=A.o(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a.c.h(0,"photo_path")
o=$.M().b
o===$&&A.a()
o=o.ay
o===$&&A.a()
x=7
return A.d(o.bf("request-photos").qH(p,3600),$async$$0)
case 7:r=e
p=s.b
if(p.e==null){x=1
break}A.bY(null,null,!0,null,new C.aQK(r),p,null,!0,!0,y.b)
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.ah(m)
p=s.b
if(p.e!=null)A.bi(p,A.fe(q),!0)
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$$0,w)},
$S:1}
C.aQK.prototype={
$1(d){var x=null
return A.uR(x,x,A.a5g(A.zD(this.a,x,x,B.eK,x,!1,x,x,x)),x,x,x,x,B.i3,x,x,x)},
$S:154}
C.aQN.prototype={
$0(){return this.a.v1(this.b,"working")},
$S:0}
C.aQO.prototype={
$0(){return this.a.v1(this.b,"working")},
$S:0}
C.aQP.prototype={
$0(){return this.a.v1(this.b,"done")},
$S:0}
C.aQQ.prototype={
$0(){var x=0,w=A.o(y.v),v,u=this,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=3
return A.d(A.oL("team",""),$async$$0)
case 3:t=u.b
if(t.e==null){x=1
break}A.kA("team")
s=u.a
r=s.c
x=4
return A.d(G.Kp(t,r.h(0,"place_id"),r),$async$$0)
case 4:if(e)s.d.$0()
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
C.aQR.prototype={
$0(){return A.e8(A.cv("tel:"+this.a,0,null),B.c1)},
$S:0}
C.aQI.prototype={
$1(d){return new A.di(new C.aQH(this.a,this.b,this.c),null)},
$S:12}
C.aQH.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.b,r=A.j(s?"How long will it take?":"Mark as done",t,t,t,t,t,t,t,t),q=y.u,p=A.b([],q)
if(s){x=A.b([],q)
for(w=this.a,v=0;v<7;++v){u=D.b98[v]
x.push(A.cL(t,A.j(u===1440?"Tomorrow":A.bMh(u),t,t,t,t,t,t,t,t),t,new C.aQE(w,e,u),w.a===u,t,t))}B.i.H(p,A.b([D.cb6,B.S,A.bw(B.ab,x,B.ad,6,6),B.ai],q))}p.push(A.ap(t,B.N,!1,t,!0,B.D,t,A.ar(),this.c,t,t,t,t,t,2,A.aq(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,s?'Message to the guest (optional), e.g. "The plumber is coming"':"Message to the guest (optional)",t,t,t,t,t,t,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.A,!0,t,!0,t,!1,t,B.P,t,t,t,t,t,t,t,500,t,3,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.J,t,t,t,t,t,t,t,t,t,t,t,t,!0,B.I,t,B.O,t,t,t,t))
p=A.du(A.P(p,B.X,B.t,B.a4,0,B.y),t,B.A,t,t,t,B.R)
return A.cg(A.b([A.b0(B.aX,t,t,new C.aQF(d),t,t),A.b1(B.fS,new C.aQG(d),A.cb(t,t,B.d4,t,t,t,t))],q),t,p,t,r)},
$S:26}
C.aQE.prototype={
$1(d){return this.b.$1(new C.aQD(this.a,this.c))},
$S:4}
C.aQD.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.aQF.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
C.aQG.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
C.aQJ.prototype={
$0(){var x=this,w=x.b.c.h(0,"id"),v=B.p.ab(x.d.a.a),u=x.a.a,t=$.M().b
t===$&&A.a()
return t.Z("update_guest_request",A.I(["p_request",w,"p_status",x.c,"p_reply",v,"p_minutes",u],y.w,y.b),y.v)},
$S:1};(function installTearOffs(){var x=a._static_1
x(C,"cs1","c5b",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Bb,A.a5)
w(A.h7,[C.aQL,C.aQK,C.aQI,C.aQE])
w(A.jl,[C.aQM,C.aQN,C.aQO,C.aQP,C.aQQ,C.aQR,C.aQD,C.aQF,C.aQG,C.aQJ])
x(C.aQH,A.k7)})()
A.kz(b.typeUniverse,JSON.parse('{"Bb":{"a5":[],"i":[]}}'))
var y={x:A.a9("F<h>"),u:A.a9("F<i>"),i:A.a9("C<@>"),B:A.a9("u<@,@>"),w:A.a9("h"),e:A.a9("L"),b:A.a9("@"),v:A.a9("~")};(function constants(){var x=a.makeConstList
D.c8M=new A.p("Total",B.a3,null,null,null,null)
D.abD=new A.cH(1,B.aU,D.c8M,null)
D.aej=new A.a6(B.pr,18,null,null,null)
D.agI=new A.a6(E.FF,null,null,null,null)
D.b98=x([10,15,30,60,120,240,1440],A.a9("F<x>"))
D.c_a=new A.N(120,44)
D.c1f=new A.p("See photo",null,null,null,null,null)
D.c1N=new A.p("Give to employee",null,null,null,null,null)
D.c5M=new A.p("LATE: the guest is waiting. Fix it or give a new time.",B.dq,null,null,null,null)
D.c6o=new A.p("Not answered for more than 15 minutes.",B.dq,null,null,null,null)
D.c6Z=new A.p("New time",null,null,null,null,null)
D.cb6=new A.p("The guest sees this time.",B.a9,null,null,null,null)
D.cdD=new A.H(!0,B.U,null,null,null,null,16,B.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["Z2R9WFXe6xgHXzTXvvM5+7eSW6Y="]=a.current})($__dart_deferred_initializers__);