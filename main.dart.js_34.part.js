((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
Kb(d,e,f){return B.cnH(d,e,f)},
cnH(d,e,f){var x=0,w=A.o(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$Kb=A.k(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:l={}
k=null
u=4
x=7
return A.e(E.L3(e),$async$Kb)
case 7:k=h
u=2
x=6
break
case 4:u=3
j=t.pop()
s=A.ak(j)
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
o=A.O(new A.ai(q,new B.bIY(),p),p.i("z.E"))
if(o.length===0){A.bo(d,"Add your team first (More \u2192 Managers & receptionists).",!0)
v=!1
x=1
break}C.i.e9(o,new B.bIZ())
l.a=C.i.gZ(o).h(0,"id")
q=f==null
l.b=q?null:30
p=$.a3()
n=new A.ag(C.a7,p)
m=new A.ag(C.a7,p)
x=8
return A.e(A.dS(new B.bJ_(l,f,o,n,m),d,!0,null,y.e),$async$Kb)
case 8:if(h!==!0||d.e==null||l.a==null){v=!1
x=1
break}if(q&&C.p.ai(n.a.a).length<2){A.bo(d,"Write what needs to be done.",!0)
v=!1
x=1
break}v=A.ae(d,new B.bJ0(l,f,n,m),'Task given. The employee sees it under "My work".')
x=1
break
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Kb,w)},
bIY:function bIY(){},
bIZ:function bIZ(){},
bJ_:function bJ_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bIX:function bIX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bIU:function bIU(d,e,f){this.a=d
this.b=e
this.c=f},
bIT:function bIT(d,e){this.a=d
this.b=e},
bIV:function bIV(d,e,f){this.a=d
this.b=e
this.c=f},
bIS:function bIS(d,e){this.a=d
this.b=e},
bIW:function bIW(d){this.a=d},
bJ0:function bJ0(d,e,f,g){var _=this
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
B.bIY.prototype={
$1(d){return!J.d(d.h(0,"status"),"removed")},
$S:3}
B.bIZ.prototype={
$2(d,e){var x="on_shift",w=J.d(e.h(0,x),!0)?1:0
return w-(J.d(d.h(0,x),!0)?1:0)},
$S:49}
B.bJ_.prototype={
$1(d){var x=this
return new A.dn(new B.bIX(x.a,x.b,x.c,x.d,x.e),null)},
$S:12}
B.bIX.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="on_leave",k=A.aD(d,m,y.x).w,j=n.b,i=j==null,h=y.u,g=A.b([A.j(i?"Give a task":"Give this guest request to an employee",m,m,m,m,C.dp,m,m,m)],h)
if(!i)g.push(new A.J(C.eJ,A.j('"'+A.f(j.h(0,"body"))+'"',m,m,m,m,D.cfD,m,m,m),m))
g.push(C.ai)
g.push(D.c6v)
j=A.b([],h)
for(x=n.c,w=x.length,v=n.a,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=A.f(t.h(0,"name"))
r=J.d(t.h(0,"on_shift"),!0)?" \xb7 on shift":""
q=J.d(t.h(0,l),!0)?" \xb7 on leave":""
q=A.j(s+r+q,m,m,m,m,m,m,m,m)
r=v.a
s=t.h(0,"id")
p=J.d(t.h(0,l),!0)?m:new B.bIU(v,e,t)
j.push(A.cR(m,q,m,p,r==null?s==null:r===s,m,m))}g.push(A.bH(C.ac,j,C.ad,6,6))
if(i)C.i.H(g,A.b([C.S,A.aq(m,C.O,!1,m,!0,C.D,m,A.at(),n.d,m,m,m,m,m,2,A.ar(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.C("What needs to be done?"),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m),C.C,!0,m,!0,m,!1,m,C.Q,m,m,m,m,m,m,120,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,C.L,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.I,m,C.P,m,m,m,m)],h))
g.push(A.aq(m,C.O,!1,m,!0,C.D,m,A.at(),n.e,m,m,m,m,m,2,A.ar(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.C("Details (optional)"),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m),C.C,!0,m,!0,m,!1,m,C.Q,m,m,m,m,m,m,1000,m,3,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,C.L,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.I,m,C.P,m,m,m,m))
g.push(D.c9h)
j=A.b([],h)
for(u=0;u<5;++u){o=D.b2w[u]
j.push(A.cR(m,A.j(E.a_h(o),m,m,m,m,m,m,m,m),m,new B.bIV(v,e,o),v.b===o,m,m))}g.push(A.bH(C.ac,j,C.ad,0,6))
g.push(C.ai)
g.push(A.b3(D.a_1,new B.bIW(d),m))
return new A.J(new A.ab(20,20,20,k.f.d+20),A.dw(A.P(g,C.aa,C.t,C.a4,0,C.y),m,C.C,m,m,m,C.R),m)},
$S:23}
B.bIU.prototype={
$1(d){return this.b.$1(new B.bIT(this.a,this.c))},
$S:4}
B.bIT.prototype={
$0(){return this.a.a=this.b.h(0,"id")},
$S:0}
B.bIV.prototype={
$1(d){return this.b.$1(new B.bIS(this.a,this.c))},
$S:4}
B.bIS.prototype={
$0(){var x=this.a,w=this.b
return x.b=x.b===w?null:w},
$S:0}
B.bIW.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bJ0.prototype={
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
x(A.h7,[B.bIY,B.bJ_,B.bIU,B.bIV])
x(A.k5,[B.bIZ,B.bIX])
x(A.jh,[B.bIT,B.bIS,B.bIW,B.bJ0])})()
var y={u:A.a9("F<i>"),y:A.a9("u<h,@>"),x:A.a9("iB"),w:A.a9("h"),e:A.a9("L"),b:A.a9("@"),v:A.a9("~")};(function constants(){var x=a.makeConstList
D.b2w=x([15,30,60,120,240],A.a9("F<x>"))
D.c6v=new A.p("Who?",C.a3,null,null,null,null)
D.c9h=new A.p("Finish within",C.a3,null,null,null,null)
D.a_1=new A.p("Give task",null,null,null,null,null)
D.cfD=new A.H(!0,C.aI,null,null,null,null,null,null,F.ET,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["o2pQ8zpnWOAOVjL5O9njuJlFVOM="]=a.current})($__dart_deferred_initializers__);