((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,C={
c3P(d){return d.h(0,"done_at")==null?null:B.o.aL(A.bL(d.h(0,"done_at")).cC(A.bL(d.h(0,"created_at"))).a,6e7)},
B_:function B_(d,e,f){this.c=d
this.d=e
this.a=f},
aQe:function aQe(){},
aQf:function aQf(d,e){this.a=d
this.b=e},
aQd:function aQd(d){this.a=d},
aQg:function aQg(d,e){this.a=d
this.b=e},
aQh:function aQh(d,e){this.a=d
this.b=e},
aQi:function aQi(d,e){this.a=d
this.b=e},
aQj:function aQj(d,e){this.a=d
this.b=e},
aQk:function aQk(d){this.a=d},
aQb:function aQb(d,e,f){this.a=d
this.b=e
this.c=f},
aQa:function aQa(d,e,f){this.a=d
this.b=e
this.c=f},
aQ7:function aQ7(d,e,f){this.a=d
this.b=e
this.c=f},
aQ6:function aQ6(d,e){this.a=d
this.b=e},
aQ8:function aQ8(d){this.a=d},
aQ9:function aQ9(d){this.a=d},
aQc:function aQc(d,e,f,g){var _=this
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
C.B_.prototype={
t(a2){var x,w,v,u,t,s,r,q,p,o=this,n="kind",m=null,l="status",k="created_at",j="items",i="line_nad",h="total_nad",g="started_at",f="working",e="handled_name",d="open",a0=o.c,a1=B.Sm.h(0,a0.h(0,n))
if(a1==null)a1=B.zr
x=a0.h(0,"bookings")
if(x==null){x=y.b
x=A.E(x,x)}y.B.a(x)
w=A.bP(x.h(0,"guest_phone"))
v=A.fU(a1.c,A.bg(a1.b,B.M,m,18),16)
u=x.h(0,"rooms")
u=u==null?m:J.w(u,"name")
t=y.u
u=A.ao(A.b([v,B.bs,A.aP(A.j(a1.a+" \xb7 "+A.f(u==null?"":u),m,m,m,m,B.ey,m,m,m),1),A.c4m(a0.h(0,l))],t),B.A,B.t,B.u,0,m)
x=x.h(0,"guest_name")
x=A.b([u,B.aA,A.j(A.f(x==null?"":x)+" \xb7 "+A.ci(a0.h(0,k)),m,m,m,m,B.ax,m,m,m),B.aA],t)
v=y.i
if(v.b(a0.h(0,j))&&J.i8(v.a(a0.h(0,j)))){u=A.b([],t)
for(v=J.bi(v.a(a0.h(0,j)));v.p();){s=v.gF()
r=J.aH(s)
q=A.j(A.f(r.h(s,"qty"))+" \xd7 "+A.f(r.h(s,"name")),m,m,m,m,B.a_x,m,m,m)
if(r.h(s,i)==null)r="price?"
else{r=r.h(s,i)
p=A.aU("#,##0")
r="N$ "+p.O(A.ac(r==null?0:r))}u.push(A.ao(A.b([new A.cH(1,B.aU,q,m),A.j(r,m,m,m,m,B.ns,m,m,m)],t),B.A,B.t,B.u,0,m))}v=a0.h(0,"body")
v=B.i.gN(A.b(J.aI(v==null?"":v).split("\n"),y.x))
r=new A.hF(v,new C.aQe())
while(r.p())u.push(A.j(v.gF(),m,m,m,m,E.a_s,m,m,m))
if(a0.h(0,h)!=null)u.push(A.ao(A.b([D.abu,A.j(A.aN(a0.h(0,h)),m,m,m,m,D.cdf,m,m,m)],t),B.A,B.t,B.u,0,m))
B.i.H(x,u)}else{v=a0.h(0,"body")
x.push(A.j(v==null?"":v,m,m,m,m,B.ns,m,m,m))}if(a0.h(0,"photo_path")!=null)x.push(new A.cO(B.bV,m,m,A.dj(D.agz,D.c0Y,new C.aQf(o,a2),m),m))
if(a0.h(0,"reply")!=null)x.push(new A.J(B.eJ,A.j("Reply: "+A.f(a0.h(0,"reply")),m,m,m,m,B.AJ,m,m,m),m))
x.push(B.aA)
v=A.b(["Reported "+A.Ke(a0.h(0,k))],y.x)
if(a0.h(0,g)!=null)v.push("started "+A.Ke(a0.h(0,g)))
if(a0.h(0,"fix_by")!=null&&J.d(a0.h(0,l),f))v.push("promised by "+A.Ke(a0.h(0,"fix_by")))
if(a0.h(0,"done_at")!=null){u=A.Ke(a0.h(0,"done_at"))
r=C.c3P(a0)
v.push("done "+u+" ("+A.bL5(r==null?0:r)+")")}if(a0.h(0,e)!=null)v.push("by "+A.f(a0.h(0,e)))
v=B.i.aK(v," \xb7 ")
u=A.xD(a0)?B.a_:B.aI
x.push(A.j(v,m,m,m,m,A.cK(m,m,u,m,m,m,m,m,m,m,m,12,m,m,A.xD(a0)?B.al:m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m))
if(A.xD(a0))x.push(D.c5v)
if(J.d(a0.h(0,l),d)&&B.o.aL(new A.am(Date.now(),0,!1).cC(A.bL(a0.h(0,k))).a,6e7)>=15)x.push(D.c66)
x.push(B.S)
v=A.b([],t)
if(J.d(a0.h(0,l),d)){u=A.cf(m,m,D.bZV,m,m,m,m)
v.push(A.b3(A.j(J.d(a0.h(0,n),"order")?"Preparing":"Working on it",m,m,m,m,m,m,m,m),new C.aQg(o,a2),u))}if(J.d(a0.h(0,l),f))v.push(A.cb(D.aea,D.c6H,new C.aQh(o,a2),A.f3(m,m,m,m,m,m,m,m,m,m,m,B.jl,m,m,m,m,m,m,m,m)))
if(J.d(a0.h(0,l),d)||J.d(a0.h(0,l),f)){u=A.cf(B.V,m,B.dG,m,m,m,m)
v.push(A.b3(A.j(J.d(a0.h(0,n),"order")?"Ready / delivered":"Done",m,m,m,m,m,m,m,m),new C.aQi(o,a2),u))}if((J.d(a0.h(0,l),d)||J.d(a0.h(0,l),f))&&$.mi.n(0,a0.h(0,"place_id")))v.push(A.cb(H.Gk,D.c1v,new C.aQj(o,a2),A.f3(m,m,m,m,m,m,m,m,m,m,m,B.jl,m,m,m,m,m,m,m,m)))
if(w!=null)v.push(A.cb(F.fG,B.e_,new C.aQk(w),A.f3(m,m,m,m,m,m,m,m,m,m,m,B.dl,m,m,m,m,m,m,m,m)))
x.push(A.bH(B.ac,v,B.ad,8,8))
return A.aW(new A.J(B.av,A.P(x,B.aa,B.t,B.u,0,B.y),m),m,m,B.b1,m)},
v_(d,e){return this.auL(d,e)},
auL(d,e){var x=0,w=A.o(y.v),v,u=this,t,s,r
var $async$v_=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:s={}
r=new A.ag(B.a7,$.a3())
s.a=null
t=e==="working"
x=3
return A.e(A.c3(null,null,!0,null,new C.aQb(s,t,r),d,null,!0,!0,y.e),$async$v_)
case 3:if(g!==!0||d.e==null){x=1
break}if(t&&s.a==null&&!J.d(u.c.h(0,"kind"),"order")){A.bo(d,"Choose how long it will take",!0)
x=1
break}x=4
return A.e(A.ae(d,new C.aQc(s,u,e,r),"Guest told"),$async$v_)
case 4:if(g)u.d.$0()
case 1:return A.m(v,w)}})
return A.n($async$v_,w)}}
var z=a.updateTypes(["x?(u<h,@>)"])
C.aQe.prototype={
$1(d){return!B.p.n(d," \xd7 ")&&!B.p.bD(d,"Total N$")},
$S:18}
C.aQf.prototype={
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
break}A.c3(null,null,!0,null,new C.aQd(r),p,null,!0,!0,y.b)
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.ak(m)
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
C.aQd.prototype={
$1(d){var x=null
return A.uJ(x,x,A.a4Y(A.zr(this.a,x,x,B.eK,x,!1,x,x,x)),x,x,x,x,B.i2,x,x,x)},
$S:137}
C.aQg.prototype={
$0(){return this.a.v_(this.b,"working")},
$S:0}
C.aQh.prototype={
$0(){return this.a.v_(this.b,"working")},
$S:0}
C.aQi.prototype={
$0(){return this.a.v_(this.b,"done")},
$S:0}
C.aQj.prototype={
$0(){var x=0,w=A.o(y.v),v,u=this,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=3
return A.e(A.oH("team",""),$async$$0)
case 3:t=u.b
if(t.e==null){x=1
break}A.ky("team")
s=u.a
r=s.c
x=4
return A.e(G.Kb(t,r.h(0,"place_id"),r),$async$$0)
case 4:if(e)s.d.$0()
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
C.aQk.prototype={
$0(){return A.e8(A.cw("tel:"+this.a,0,null),B.c1)},
$S:0}
C.aQb.prototype={
$1(d){return new A.dn(new C.aQa(this.a,this.b,this.c),null)},
$S:12}
C.aQa.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.b,r=A.j(s?"How long will it take?":"Mark as done",t,t,t,t,t,t,t,t),q=y.u,p=A.b([],q)
if(s){x=A.b([],q)
for(w=this.a,v=0;v<7;++v){u=D.b8Y[v]
x.push(A.cR(t,A.j(u===1440?"Tomorrow":A.bL5(u),t,t,t,t,t,t,t,t),t,new C.aQ7(w,e,u),w.a===u,t,t))}B.i.H(p,A.b([D.caK,B.S,A.bH(B.ac,x,B.ad,6,6),B.ai],q))}p.push(A.aq(t,B.O,!1,t,!0,B.D,t,A.at(),this.c,t,t,t,t,t,2,A.ar(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,s?'Message to the guest (optional), e.g. "The plumber is coming"':"Message to the guest (optional)",t,t,t,t,t,t,t,t,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),B.C,!0,t,!0,t,!1,t,B.Q,t,t,t,t,t,t,500,t,3,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,B.I,t,B.P,t,t,t,t))
p=A.dw(A.P(p,B.Z,B.t,B.a4,0,B.y),t,B.C,t,t,t,B.R)
return A.cm(A.b([A.b5(B.aX,t,t,new C.aQ8(d),t,t),A.b3(B.fR,new C.aQ9(d),A.cf(t,t,B.dl,t,t,t,t))],q),t,p,t,r)},
$S:28}
C.aQ7.prototype={
$1(d){return this.b.$1(new C.aQ6(this.a,this.c))},
$S:4}
C.aQ6.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.aQ8.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
C.aQ9.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
C.aQc.prototype={
$0(){var x=this,w=x.b.c.h(0,"id"),v=B.p.ai(x.d.a.a),u=x.a.a,t=$.N().b
t===$&&A.a()
return t.a_("update_guest_request",A.I(["p_request",w,"p_status",x.c,"p_reply",v,"p_minutes",u],y.w,y.b),y.v)},
$S:1};(function installTearOffs(){var x=a._static_1
x(C,"cqn","c3P",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.B_,A.a5)
w(A.h7,[C.aQe,C.aQd,C.aQb,C.aQ7])
w(A.jh,[C.aQf,C.aQg,C.aQh,C.aQi,C.aQj,C.aQk,C.aQ6,C.aQ8,C.aQ9,C.aQc])
x(C.aQa,A.k5)})()
A.kx(b.typeUniverse,JSON.parse('{"B_":{"a5":[],"i":[]}}'))
var y={x:A.a9("F<h>"),u:A.a9("F<i>"),i:A.a9("B<@>"),B:A.a9("u<@,@>"),w:A.a9("h"),e:A.a9("L"),b:A.a9("@"),v:A.a9("~")};(function constants(){var x=a.makeConstList
D.c8t=new A.p("Total",B.a3,null,null,null,null)
D.abu=new A.cH(1,B.aU,D.c8t,null)
D.aea=new A.a6(B.pq,18,null,null,null)
D.agz=new A.a6(E.Fz,null,null,null,null)
D.b8Y=x([10,15,30,60,120,240,1440],A.a9("F<x>"))
D.bZV=new A.M(120,44)
D.c0Y=new A.p("See photo",null,null,null,null,null)
D.c1v=new A.p("Give to employee",null,null,null,null,null)
D.c5v=new A.p("LATE: the guest is waiting. Fix it or give a new time.",B.dm,null,null,null,null)
D.c66=new A.p("Not answered for more than 15 minutes.",B.dm,null,null,null,null)
D.c6H=new A.p("New time",null,null,null,null,null)
D.caK=new A.p("The guest sees this time.",B.a9,null,null,null,null)
D.cdf=new A.H(!0,B.V,null,null,null,null,16,B.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["4pznaRSgXKQipVrIXT2zh3MGVZ0="]=a.current})($__dart_deferred_initializers__);