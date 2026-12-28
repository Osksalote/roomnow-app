((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
K7(d,e,f){return B.cn6(d,e,f)},
cn6(d,e,f){var x=0,w=A.o(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$K7=A.k(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:l={}
k=null
u=4
x=7
return A.e(E.KZ(e),$async$K7)
case 7:k=h
u=2
x=6
break
case 4:u=3
j=t.pop()
s=A.ai(j)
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
if(q==null)q=C.aK
q=A.aD(q,!0,y.y)
p=A.ad(q).i("aj<1>")
o=A.O(new A.aj(q,new B.bIr(),p),p.i("A.E"))
if(o.length===0){A.bo(d,"Add your team first (More \u2192 Managers & receptionists).",!0)
v=!1
x=1
break}C.i.e9(o,new B.bIs())
l.a=C.i.gZ(o).h(0,"id")
q=f==null
l.b=q?null:30
p=$.a3()
n=new A.ae(C.a7,p)
m=new A.ae(C.a7,p)
x=8
return A.e(A.dS(new B.bIt(l,f,o,n,m),d,!0,null,y.e),$async$K7)
case 8:if(h!==!0||d.e==null||l.a==null){v=!1
x=1
break}if(q&&C.p.aj(n.a.a).length<2){A.bo(d,"Write what needs to be done.",!0)
v=!1
x=1
break}v=A.af(d,new B.bIu(l,f,n,m),'Task given. The employee sees it under "My work".')
x=1
break
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$K7,w)},
bIr:function bIr(){},
bIs:function bIs(){},
bIt:function bIt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bIq:function bIq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bIn:function bIn(d,e,f){this.a=d
this.b=e
this.c=f},
bIm:function bIm(d,e){this.a=d
this.b=e},
bIo:function bIo(d,e,f){this.a=d
this.b=e
this.c=f},
bIl:function bIl(d,e){this.a=d
this.b=e},
bIp:function bIp(d){this.a=d},
bIu:function bIu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D,E
J=c[1]
A=c[0]
C=c[2]
F=c[53]
B=a.updateHolder(c[17],B)
D=c[50]
E=c[19]
var z=a.updateTypes([])
B.bIr.prototype={
$1(d){return!J.d(d.h(0,"status"),"removed")},
$S:3}
B.bIs.prototype={
$2(d,e){var x="on_shift",w=J.d(e.h(0,x),!0)?1:0
return w-(J.d(d.h(0,x),!0)?1:0)},
$S:47}
B.bIt.prototype={
$1(d){var x=this
return new A.dn(new B.bIq(x.a,x.b,x.c,x.d,x.e),null)},
$S:12}
B.bIq.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="on_leave",k=A.aB(d,m,y.x).w,j=n.b,i=j==null,h=y.u,g=A.b([A.j(i?"Give a task":"Give this guest request to an employee",m,m,m,m,C.dn,m,m,m)],h)
if(!i)g.push(new A.I(C.eJ,A.j('"'+A.f(j.h(0,"body"))+'"',m,m,m,m,D.cfb,m,m,m),m))
g.push(C.ai)
g.push(D.c64)
j=A.b([],h)
for(x=n.c,w=x.length,v=n.a,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=A.f(t.h(0,"name"))
r=J.d(t.h(0,"on_shift"),!0)?" \xb7 on shift":""
q=J.d(t.h(0,l),!0)?" \xb7 on leave":""
q=A.j(s+r+q,m,m,m,m,m,m,m,m)
r=v.a
s=t.h(0,"id")
p=J.d(t.h(0,l),!0)?m:new B.bIn(v,e,t)
j.push(A.d1(m,q,m,p,r==null?s==null:r===s,m,m))}g.push(A.bP(C.ac,j,C.ah,6,6))
if(i)C.i.H(g,A.b([C.T,A.ao(m,C.O,!1,m,!0,C.D,m,A.aq(),n.d,m,m,m,m,m,2,A.ap(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.C("What needs to be done?"),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m),C.C,!0,m,!0,m,!1,m,C.Q,m,m,m,m,m,m,120,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,C.L,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.I,m,C.P,m,m,m,m)],h))
g.push(A.ao(m,C.O,!1,m,!0,C.D,m,A.aq(),n.e,m,m,m,m,m,2,A.ap(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.C("Details (optional)"),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m),C.C,!0,m,!0,m,!1,m,C.Q,m,m,m,m,m,m,1000,m,3,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,C.L,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.I,m,C.P,m,m,m,m))
g.push(D.c8R)
j=A.b([],h)
for(u=0;u<5;++u){o=D.b2g[u]
j.push(A.d1(m,A.j(E.a_c(o),m,m,m,m,m,m,m,m),m,new B.bIo(v,e,o),v.b===o,m,m))}g.push(A.bP(C.ac,j,C.ah,0,6))
g.push(C.ai)
g.push(A.b3(D.ZU,new B.bIp(d),m))
return new A.I(new A.ab(20,20,20,k.f.d+20),A.dw(A.P(g,C.aa,C.t,C.a3,0,C.y),m,C.C,m,m,m,C.R),m)},
$S:23}
B.bIn.prototype={
$1(d){return this.b.$1(new B.bIm(this.a,this.c))},
$S:4}
B.bIm.prototype={
$0(){return this.a.a=this.b.h(0,"id")},
$S:0}
B.bIo.prototype={
$1(d){return this.b.$1(new B.bIl(this.a,this.c))},
$S:4}
B.bIl.prototype={
$0(){var x=this.a,w=this.b
return x.b=x.b===w?null:w},
$S:0}
B.bIp.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bIu.prototype={
$0(){var x,w,v,u,t=this,s=t.a,r=s.a
r.toString
x=t.b
w=x==null
v=w?C.p.aj(t.c.a.a):null
u=C.p.aj(t.d.a.a)
x=w?null:x.h(0,"id")
s=s.b
w=$.N().b
w===$&&A.a()
return w.a2("assign_task",A.J(["p_staff",r,"p_title",v,"p_details",u,"p_request",x,"p_minutes",s],y.w,y.b),y.v)},
$S:1};(function inheritance(){var x=a.inheritMany
x(A.h7,[B.bIr,B.bIt,B.bIn,B.bIo])
x(A.k4,[B.bIs,B.bIq])
x(A.jf,[B.bIm,B.bIl,B.bIp,B.bIu])})()
var y={u:A.a9("F<i>"),y:A.a9("u<h,@>"),x:A.a9("iA"),w:A.a9("h"),e:A.a9("L"),b:A.a9("@"),v:A.a9("~")};(function constants(){var x=a.makeConstList
D.b2g=x([15,30,60,120,240],A.a9("F<x>"))
D.c64=new A.p("Who?",C.a4,null,null,null,null)
D.c8R=new A.p("Finish within",C.a4,null,null,null,null)
D.ZU=new A.p("Give task",null,null,null,null,null)
D.cfb=new A.H(!0,C.aJ,null,null,null,null,null,null,F.EQ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["R1FqVNq9lyB/C3eu1bhg4m4Oz90="]=a.current})($__dart_deferred_initializers__);