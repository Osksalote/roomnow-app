((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
Kc(d,e,f){return B.cnW(d,e,f)},
cnW(d,e,f){var x=0,w=A.o(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$Kc=A.k(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:l={}
k=null
u=4
x=7
return A.d(E.L5(e),$async$Kc)
case 7:k=h
u=2
x=6
break
case 4:u=3
j=t.pop()
s=A.aj(j)
if(d.e!=null)A.bo(d,A.fv(s),!0)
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
q=A.aC(q,!0,y.y)
p=A.af(q).i("ai<1>")
o=A.O(new A.ai(q,new B.bJ7(),p),p.i("z.E"))
if(o.length===0){A.bo(d,"Add your team first (More \u2192 Managers & receptionists).",!0)
v=!1
x=1
break}C.i.e9(o,new B.bJ8())
l.a=C.i.gZ(o).h(0,"id")
q=f==null
l.b=q?null:30
p=$.a3()
n=new A.ag(C.a7,p)
m=new A.ag(C.a7,p)
x=8
return A.d(A.dS(new B.bJ9(l,f,o,n,m),d,!0,null,y.e),$async$Kc)
case 8:if(h!==!0||d.e==null||l.a==null){v=!1
x=1
break}if(q&&C.p.ai(n.a.a).length<2){A.bo(d,"Write what needs to be done.",!0)
v=!1
x=1
break}v=A.ae(d,new B.bJa(l,f,n,m),'Task given. The employee sees it under "My work".')
x=1
break
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Kc,w)},
bJ7:function bJ7(){},
bJ8:function bJ8(){},
bJ9:function bJ9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bJ6:function bJ6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bJ3:function bJ3(d,e,f){this.a=d
this.b=e
this.c=f},
bJ2:function bJ2(d,e){this.a=d
this.b=e},
bJ4:function bJ4(d,e,f){this.a=d
this.b=e
this.c=f},
bJ1:function bJ1(d,e){this.a=d
this.b=e},
bJ5:function bJ5(d){this.a=d},
bJa:function bJa(d,e,f,g){var _=this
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
B.bJ7.prototype={
$1(d){return!J.e(d.h(0,"status"),"removed")},
$S:3}
B.bJ8.prototype={
$2(d,e){var x="on_shift",w=J.e(e.h(0,x),!0)?1:0
return w-(J.e(d.h(0,x),!0)?1:0)},
$S:50}
B.bJ9.prototype={
$1(d){var x=this
return new A.dn(new B.bJ6(x.a,x.b,x.c,x.d,x.e),null)},
$S:12}
B.bJ6.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="on_leave",k=A.aD(d,m,y.x).w,j=n.b,i=j==null,h=y.u,g=A.b([A.j(i?"Give a task":"Give this guest request to an employee",m,m,m,m,C.dp,m,m,m)],h)
if(!i)g.push(new A.J(C.eJ,A.j('"'+A.f(j.h(0,"body"))+'"',m,m,m,m,D.cfM,m,m,m),m))
g.push(C.ai)
g.push(D.c6C)
j=A.b([],h)
for(x=n.c,w=x.length,v=n.a,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=A.f(t.h(0,"name"))
r=J.e(t.h(0,"on_shift"),!0)?" \xb7 on shift":""
q=J.e(t.h(0,l),!0)?" \xb7 on leave":""
q=A.j(s+r+q,m,m,m,m,m,m,m,m)
r=v.a
s=t.h(0,"id")
p=J.e(t.h(0,l),!0)?m:new B.bJ3(v,e,t)
j.push(A.cR(m,q,m,p,r==null?s==null:r===s,m,m))}g.push(A.bH(C.ac,j,C.ad,6,6))
if(i)C.i.H(g,A.b([C.S,A.aq(m,C.O,!1,m,!0,C.D,m,A.at(),n.d,m,m,m,m,m,2,A.ar(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.C("What needs to be done?"),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m),C.C,!0,m,!0,m,!1,m,C.Q,m,m,m,m,m,m,120,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,C.L,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.I,m,C.P,m,m,m,m)],h))
g.push(A.aq(m,C.O,!1,m,!0,C.D,m,A.at(),n.e,m,m,m,m,m,2,A.ar(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.C("Details (optional)"),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m),C.C,!0,m,!0,m,!1,m,C.Q,m,m,m,m,m,m,1000,m,3,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,C.L,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.I,m,C.P,m,m,m,m))
g.push(D.c9p)
j=A.b([],h)
for(u=0;u<5;++u){o=D.b2y[u]
j.push(A.cR(m,A.j(E.a_j(o),m,m,m,m,m,m,m,m),m,new B.bJ4(v,e,o),v.b===o,m,m))}g.push(A.bH(C.ac,j,C.ad,0,6))
g.push(C.ai)
g.push(A.b4(D.a_2,new B.bJ5(d),m))
return new A.J(new A.ab(20,20,20,k.f.d+20),A.dw(A.P(g,C.aa,C.t,C.a4,0,C.y),m,C.C,m,m,m,C.R),m)},
$S:24}
B.bJ3.prototype={
$1(d){return this.b.$1(new B.bJ2(this.a,this.c))},
$S:4}
B.bJ2.prototype={
$0(){return this.a.a=this.b.h(0,"id")},
$S:0}
B.bJ4.prototype={
$1(d){return this.b.$1(new B.bJ1(this.a,this.c))},
$S:4}
B.bJ1.prototype={
$0(){var x=this.a,w=this.b
return x.b=x.b===w?null:w},
$S:0}
B.bJ5.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bJa.prototype={
$0(){var x,w,v,u,t=this,s=t.a,r=s.a
r.toString
x=t.b
w=x==null
v=w?C.p.ai(t.c.a.a):null
u=C.p.ai(t.d.a.a)
x=w?null:x.h(0,"id")
s=s.b
w=$.N().b
w===$&&A.a()
return w.a_("assign_task",A.I(["p_staff",r,"p_title",v,"p_details",u,"p_request",x,"p_minutes",s],y.w,y.b),y.v)},
$S:1};(function inheritance(){var x=a.inheritMany
x(A.h7,[B.bJ7,B.bJ9,B.bJ3,B.bJ4])
x(A.k5,[B.bJ8,B.bJ6])
x(A.jh,[B.bJ2,B.bJ1,B.bJ5,B.bJa])})()
var y={u:A.a9("F<i>"),y:A.a9("u<h,@>"),x:A.a9("iB"),w:A.a9("h"),e:A.a9("L"),b:A.a9("@"),v:A.a9("~")};(function constants(){var x=a.makeConstList
D.b2y=x([15,30,60,120,240],A.a9("F<x>"))
D.c6C=new A.p("Who?",C.a3,null,null,null,null)
D.c9p=new A.p("Finish within",C.a3,null,null,null,null)
D.a_2=new A.p("Give task",null,null,null,null,null)
D.cfM=new A.H(!0,C.aJ,null,null,null,null,null,null,F.EU,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["F7O/73r9bzN8lo4yWCSpk2wxcqE="]=a.current})($__dart_deferred_initializers__);