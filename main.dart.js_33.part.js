((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
Kp(d,e,f){return B.cpc(d,e,f)},
cpc(d,e,f){var x=0,w=A.o(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$Kp=A.k(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:l={}
k=null
u=4
x=7
return A.d(E.Lj(e),$async$Kp)
case 7:k=h
u=2
x=6
break
case 4:u=3
j=t.pop()
s=A.ah(j)
if(d.e!=null)A.bi(d,A.fe(s),!0)
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:if(d.e==null||k==null){v=!1
x=1
break}q=k.h(0,"team")
if(q==null)q=C.aL
q=A.aB(q,!0,y.y)
p=A.ae(q).i("ai<1>")
o=A.O(new A.ai(q,new B.bK5(),p),p.i("A.E"))
if(o.length===0){A.bi(d,"Add your team first (More \u2192 Managers & receptionists).",!0)
v=!1
x=1
break}C.i.e9(o,new B.bK6())
l.a=C.i.ga_(o).h(0,"id")
q=f==null
l.b=q?null:30
p=$.a3()
n=new A.ad(C.a7,p)
m=new A.ad(C.a7,p)
x=8
return A.d(A.dI(new B.bK7(l,f,o,n,m),d,!0,null,y.e),$async$Kp)
case 8:if(h!==!0||d.e==null||l.a==null){v=!1
x=1
break}if(q&&C.p.ab(n.a.a).length<2){A.bi(d,"Write what needs to be done.",!0)
v=!1
x=1
break}v=A.ag(d,new B.bK8(l,f,n,m),'Task given. The employee sees it under "My work".')
x=1
break
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Kp,w)},
bK5:function bK5(){},
bK6:function bK6(){},
bK7:function bK7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bK4:function bK4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bK1:function bK1(d,e,f){this.a=d
this.b=e
this.c=f},
bK0:function bK0(d,e){this.a=d
this.b=e},
bK2:function bK2(d,e,f){this.a=d
this.b=e
this.c=f},
bK_:function bK_(d,e){this.a=d
this.b=e},
bK3:function bK3(d){this.a=d},
bK8:function bK8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D,E
J=c[1]
A=c[0]
C=c[2]
F=c[54]
B=a.updateHolder(c[17],B)
D=c[51]
E=c[20]
var z=a.updateTypes([])
B.bK5.prototype={
$1(d){return!J.e(d.h(0,"status"),"removed")},
$S:3}
B.bK6.prototype={
$2(d,e){var x="on_shift",w=J.e(e.h(0,x),!0)?1:0
return w-(J.e(d.h(0,x),!0)?1:0)},
$S:51}
B.bK7.prototype={
$1(d){var x=this
return new A.di(new B.bK4(x.a,x.b,x.c,x.d,x.e),null)},
$S:12}
B.bK4.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="on_leave",k=A.aC(d,m,y.x).w,j=n.b,i=j==null,h=y.u,g=A.b([A.j(i?"Give a task":"Give this guest request to an employee",m,m,m,m,C.dr,m,m,m)],h)
if(!i)g.push(new A.J(C.en,A.j('"'+A.f(j.h(0,"body"))+'"',m,m,m,m,D.cg0,m,m,m),m))
g.push(C.ai)
g.push(D.c6G)
j=A.b([],h)
for(x=n.c,w=x.length,v=n.a,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=A.f(t.h(0,"name"))
r=J.e(t.h(0,"on_shift"),!0)?" \xb7 on shift":""
q=J.e(t.h(0,l),!0)?" \xb7 on leave":""
q=A.j(s+r+q,m,m,m,m,m,m,m,m)
r=v.a
s=t.h(0,"id")
p=J.e(t.h(0,l),!0)?m:new B.bK1(v,e,t)
j.push(A.cL(m,q,m,p,r==null?s==null:r===s,m,m))}g.push(A.bx(C.ab,j,C.ad,6,6))
if(i)C.i.H(g,A.b([C.S,A.ap(m,C.N,!1,m,!0,C.D,m,A.ar(),n.d,m,m,m,m,m,2,A.aq(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.z("What needs to be done?"),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m),C.A,!0,m,!0,m,!1,m,C.P,m,m,m,m,m,m,m,120,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,C.J,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.I,m,C.O,m,m,m,m)],h))
g.push(A.ap(m,C.N,!1,m,!0,C.D,m,A.ar(),n.e,m,m,m,m,m,2,A.aq(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.z("Details (optional)"),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m),C.A,!0,m,!0,m,!1,m,C.P,m,m,m,m,m,m,m,1000,m,3,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,C.J,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.I,m,C.O,m,m,m,m))
g.push(D.c9x)
j=A.b([],h)
for(u=0;u<5;++u){o=D.b2K[u]
j.push(A.cL(m,A.j(E.a_z(o),m,m,m,m,m,m,m,m),m,new B.bK2(v,e,o),v.b===o,m,m))}g.push(A.bx(C.ab,j,C.ad,0,6))
g.push(C.ai)
g.push(A.b1(D.a_a,new B.bK3(d),m))
return new A.J(new A.ab(20,20,20,k.f.d+20),A.du(A.P(g,C.aa,C.t,C.a4,0,C.y),m,C.A,m,m,m,C.R),m)},
$S:23}
B.bK1.prototype={
$1(d){return this.b.$1(new B.bK0(this.a,this.c))},
$S:4}
B.bK0.prototype={
$0(){return this.a.a=this.b.h(0,"id")},
$S:0}
B.bK2.prototype={
$1(d){return this.b.$1(new B.bK_(this.a,this.c))},
$S:4}
B.bK_.prototype={
$0(){var x=this.a,w=this.b
return x.b=x.b===w?null:w},
$S:0}
B.bK3.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bK8.prototype={
$0(){var x,w,v,u,t=this,s=t.a,r=s.a
r.toString
x=t.b
w=x==null
v=w?C.p.ab(t.c.a.a):null
u=C.p.ab(t.d.a.a)
x=w?null:x.h(0,"id")
s=s.b
w=$.M().b
w===$&&A.a()
return w.Z("assign_task",A.I(["p_staff",r,"p_title",v,"p_details",u,"p_request",x,"p_minutes",s],y.w,y.b),y.v)},
$S:1};(function inheritance(){var x=a.inheritMany
x(A.h7,[B.bK5,B.bK7,B.bK1,B.bK2])
x(A.k7,[B.bK6,B.bK4])
x(A.jl,[B.bK0,B.bK_,B.bK3,B.bK8])})()
var y={u:A.a9("F<i>"),y:A.a9("u<h,@>"),x:A.a9("iE"),w:A.a9("h"),e:A.a9("L"),b:A.a9("@"),v:A.a9("~")};(function constants(){var x=a.makeConstList
D.b2K=x([15,30,60,120,240],A.a9("F<x>"))
D.c6G=new A.p("Who?",C.a3,null,null,null,null)
D.c9x=new A.p("Finish within",C.a3,null,null,null,null)
D.a_a=new A.p("Give task",null,null,null,null,null)
D.cg0=new A.H(!0,C.aJ,null,null,null,null,null,null,F.EZ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["MAd2qZlufaR/zAa8B+DDRlLKyGk="]=a.current})($__dart_deferred_initializers__);