((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={a1R:function a1R(d){this.a=d},
bTk(d){var x,w,v="covered_until"
switch(d.h(0,"client_type")){case"commission":if(d.h(0,"fixed")!=null)x="Commission "+A.aN(d.h(0,"fixed"))+" per stay"
else{x=d.h(0,"pct")
x="Commission "+A.f(x==null?0:x)+"%"}break
case"subscription":x=A.aN(d.h(0,"fee"))
w=d.h(0,v)==null?"":" \xb7 paid until "+A.as(d.h(0,v))
w="Monthly "+x+w
x=w
break
default:x="No agreement accepted yet"
break}return x},
bY_(d){var x
switch(d.h(0,"status")){case"held":x="Waiting for payment"
break
case"paid":x="Paid, not here yet"
break
case"checked_in":x="Inside now"
break
case"checked_out":x="Stayed and left"
break
case"expired":x="Not paid in time"
break
default:x=J.d(d.h(0,"no_show"),!0)?"Did not come":"Cancelled"
break}return x},
NC:function NC(d){this.a=d},
aft:function aft(d){var _=this
_.d="week"
_.e="booked"
_.f="all"
_.r=""
_.w=null
_.x=d
_.c=_.a=null},
bcP:function bcP(d,e){this.a=d
this.b=e},
bcO:function bcO(d,e){this.a=d
this.b=e},
bcN:function bcN(d,e){this.a=d
this.b=e},
bd4:function bd4(d,e){this.a=d
this.b=e},
bd5:function bd5(d,e){this.a=d
this.b=e},
bcW:function bcW(d){this.a=d},
bcX:function bcX(d){this.a=d},
bd6:function bd6(d){this.a=d},
bd3:function bd3(d){this.a=d},
bcY:function bcY(d,e){this.a=d
this.b=e},
bcZ:function bcZ(d,e){this.a=d
this.b=e},
bcV:function bcV(d,e){this.a=d
this.b=e},
bd_:function bd_(d){this.a=d},
bd0:function bd0(d,e){this.a=d
this.b=e},
bcU:function bcU(d,e){this.a=d
this.b=e},
bd1:function bd1(d,e){this.a=d
this.b=e},
bcT:function bcT(d,e){this.a=d
this.b=e},
bd2:function bd2(d){this.a=d},
bcS:function bcS(d,e){this.a=d
this.b=e},
bcR:function bcR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcQ:function bcQ(d,e,f){this.a=d
this.b=e
this.c=f},
m8:function m8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
EZ:function EZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aCf:function aCf(d){this.a=d},
aCg:function aCg(d){this.a=d},
aCe:function aCe(d,e,f){this.a=d
this.b=e
this.c=f},
aCd:function aCd(d,e){this.a=d
this.b=e},
Kp(d){return B.cq_(d)},
cq_(d){var x=0,w=A.o(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$Kp=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n={}
n.a=A.b([],y.t)
u=4
l=n
x=7
return A.e(A.a0O(),$async$Kp)
case 7:l.a=f
u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:if(d.e==null){x=1
break}r=$.a3()
q=new A.ag(C.a7,r)
p=new A.ag(C.a7,r)
n.b=null
n.c="guesthouse"
x=8
return A.e(A.dS(new B.bMO(n,q,p),d,!0,null,y.y),$async$Kp)
case 8:if(f!==!0||d.e==null){x=1
break}o=A.nm(C.i.gZ(C.ec),q.a.a)
if(o==null||C.p.ai(p.a.a).length<2||n.b==null){A.bo(d,"Type the owner's phone, the name and choose the town",!0)
x=1
break}n.d=null
x=9
return A.e(A.ae(d,new B.bMP(n,o,p),null),$async$Kp)
case 9:if(!f){x=1
break}if(d.e==null||n.d==null){x=1
break}n=A.aK(new B.bMQ(n),!1,null,y.z)
A.K(d,!1).ak(n)
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Kp,w)},
c8Q(){return new B.xQ(null)},
a_o(d){return B.cpT(d)},
cpT(d){var x=0,w=A.o(y.H),v,u,t,s
var $async$a_o=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t={}
x=3
return A.e(A.abf(),$async$a_o)
case 3:s=f
if(d.e==null){x=1
break}if(s==null){A.bo(d,"No internet. Try again later.",!0)
x=1
break}u=new A.ag(C.a7,$.a3())
t.a=!1
x=4
return A.e(A.c3(null,null,!0,null,new B.bM1(t,s,u),d,null,!0,!0,y.y),$async$a_o)
case 4:if(f!==!0||d.e==null){x=1
break}t.b=0
x=5
return A.e(A.ae(d,new B.bM2(t,s,u),null),$async$a_o)
case 5:if(f)if(d.e!=null)A.bo(d,A.C("Sent to")+" "+t.b+" "+A.C("people"),!1)
case 1:return A.m(v,w)}})
return A.n($async$a_o,w)},
ahu:function ahu(d){this.a=d},
bmZ:function bmZ(){},
bn_:function bn_(){},
bmJ:function bmJ(){},
bn0:function bn0(d){this.a=d},
bmQ:function bmQ(d){this.a=d},
bmK:function bmK(){},
bmL:function bmL(d){this.a=d},
bmI:function bmI(d){this.a=d},
bmC:function bmC(){},
bmH:function bmH(d){this.a=d},
bmD:function bmD(){},
bmR:function bmR(d){this.a=d},
bmS:function bmS(d){this.a=d},
bmG:function bmG(){},
bmT:function bmT(d){this.a=d},
bmF:function bmF(){},
bmU:function bmU(d){this.a=d},
bmE:function bmE(){},
bmV:function bmV(d){this.a=d},
bmW:function bmW(d){this.a=d},
bmX:function bmX(d){this.a=d},
bmY:function bmY(d){this.a=d},
bmM:function bmM(d){this.a=d},
bmN:function bmN(d){this.a=d},
bmO:function bmO(d){this.a=d},
bmP:function bmP(d){this.a=d},
bMO:function bMO(d,e,f){this.a=d
this.b=e
this.c=f},
bMN:function bMN(d,e,f){this.a=d
this.b=e
this.c=f},
bMK:function bMK(d,e){this.a=d
this.b=e},
bMJ:function bMJ(d,e){this.a=d
this.b=e},
bML:function bML(d,e,f){this.a=d
this.b=e
this.c=f},
bMI:function bMI(d,e){this.a=d
this.b=e},
bMM:function bMM(d){this.a=d},
bMP:function bMP(d,e,f){this.a=d
this.b=e
this.c=f},
bMQ:function bMQ(d){this.a=d},
Ox:function Ox(d){this.a=d},
VD:function VD(){var _=this
_.f=_.e=_.d=null
_.r="now"
_.c=_.a=null},
bfS:function bfS(d){this.a=d},
bfL:function bfL(d,e){this.a=d
this.b=e},
bfM:function bfM(d,e){this.a=d
this.b=e},
bfN:function bfN(d){this.a=d},
bfP:function bfP(d){this.a=d},
bfQ:function bfQ(d,e){this.a=d
this.b=e},
bfO:function bfO(d,e){this.a=d
this.b=e},
bfR:function bfR(d){this.a=d},
Wu:function Wu(d){this.a=d},
ahF:function ahF(d){var _=this
_.d="pending"
_.e=""
_.f=d
_.c=_.a=null},
bpD:function bpD(d){this.a=d},
bpB:function bpB(d){this.a=d},
bpz:function bpz(d){this.a=d},
bpA:function bpA(d){this.a=d},
bpC:function bpC(d,e){this.a=d
this.b=e},
bpt:function bpt(d,e){this.a=d
this.b=e},
bpr:function bpr(d){this.a=d},
bps:function bps(d){this.a=d},
bpu:function bpu(d,e){this.a=d
this.b=e},
bpx:function bpx(d,e){this.a=d
this.b=e},
bpv:function bpv(d){this.a=d},
bpw:function bpw(d){this.a=d},
bpy:function bpy(d,e){this.a=d
this.b=e},
bpU:function bpU(d){this.a=d},
bpL:function bpL(d,e){this.a=d
this.b=e},
bpV:function bpV(d,e){this.a=d
this.b=e},
bpT:function bpT(d,e){this.a=d
this.b=e},
bpW:function bpW(d,e){this.a=d
this.b=e},
bpX:function bpX(d){this.a=d},
bpY:function bpY(d){this.a=d},
bpI:function bpI(){},
bpJ:function bpJ(d,e){this.a=d
this.b=e},
bpH:function bpH(d){this.a=d},
bpK:function bpK(d,e,f){this.a=d
this.b=e
this.c=f},
bpG:function bpG(d){this.a=d},
bpM:function bpM(d){this.a=d},
bpN:function bpN(d,e,f){this.a=d
this.b=e
this.c=f},
bpF:function bpF(d){this.a=d},
bpO:function bpO(d,e,f){this.a=d
this.b=e
this.c=f},
bpE:function bpE(d){this.a=d},
bpP:function bpP(d,e){this.a=d
this.b=e},
bpQ:function bpQ(d,e){this.a=d
this.b=e},
bpR:function bpR(d,e){this.a=d
this.b=e},
bpS:function bpS(d,e){this.a=d
this.b=e},
n5:function n5(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Wl:function Wl(d){this.a=d},
Wm:function Wm(d){var _=this
_.d="admin"
_.e=d
_.c=_.a=null},
bnT:function bnT(d){this.a=d},
bnZ:function bnZ(d,e){this.a=d
this.b=e},
bnY:function bnY(d,e){this.a=d
this.b=e},
bo_:function bo_(d){this.a=d},
bo0:function bo0(d,e){this.a=d
this.b=e},
bnX:function bnX(d,e,f){this.a=d
this.b=e
this.c=f},
bnV:function bnV(d){this.a=d},
bnW:function bnW(d,e,f){this.a=d
this.b=e
this.c=f},
bnU:function bnU(d){this.a=d},
xQ:function xQ(d){this.a=d},
apL:function apL(d){this.a=d},
apK:function apK(d,e){this.a=d
this.b=e},
apJ:function apJ(d,e){this.a=d
this.b=e},
apI:function apI(d,e,f){this.a=d
this.b=e
this.c=f},
abY:function abY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0E:function b0E(d,e){this.a=d
this.b=e},
akq:function akq(d){this.a=d},
bx2:function bx2(d){this.a=d},
bx3:function bx3(d){this.a=d},
bx1:function bx1(){},
bx4:function bx4(d){this.a=d},
bx0:function bx0(){},
bx5:function bx5(d){this.a=d},
bx_:function bx_(){},
bx6:function bx6(d){this.a=d},
h3:function h3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ub:function ub(d,e,f){this.c=d
this.d=e
this.a=f},
apO:function apO(d){this.a=d},
apP:function apP(d){this.a=d},
apN:function apN(d,e,f){this.a=d
this.b=e
this.c=f},
apM:function apM(d){this.a=d},
BP:function BP(d){this.a=d},
alX:function alX(d){this.d=d
this.c=this.a=null},
bCH:function bCH(d,e,f){this.a=d
this.b=e
this.c=f},
bCF:function bCF(d){this.a=d},
bCG:function bCG(){},
bCI:function bCI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCJ:function bCJ(d){this.a=d},
bCL:function bCL(d){this.a=d},
bCK:function bCK(d,e){this.a=d
this.b=e},
KH:function KH(d){this.a=d},
Tf:function Tf(d){var _=this
_.d=d
_.e="all"
_.f=""
_.c=_.a=null},
b_E:function b_E(d){this.a=d},
b_N:function b_N(d,e){this.a=d
this.b=e},
b_L:function b_L(d){this.a=d},
b_J:function b_J(d){this.a=d},
b_K:function b_K(d,e){this.a=d
this.b=e},
b_M:function b_M(d){this.a=d},
b0_:function b0_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b_Z:function b_Z(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b_W:function b_W(d,e,f){this.a=d
this.b=e
this.c=f},
b_V:function b_V(d,e){this.a=d
this.b=e},
b_X:function b_X(d){this.a=d},
b_Y:function b_Y(d){this.a=d},
b00:function b00(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b_T:function b_T(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_S:function b_S(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_P:function b_P(d,e,f){this.a=d
this.b=e
this.c=f},
b_O:function b_O(d,e){this.a=d
this.b=e},
b_Q:function b_Q(d){this.a=d},
b_R:function b_R(d){this.a=d},
b_U:function b_U(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_x:function b_x(d,e){this.a=d
this.b=e},
b_v:function b_v(d){this.a=d},
b_w:function b_w(d){this.a=d},
b_y:function b_y(d){this.a=d},
b_t:function b_t(d){this.a=d},
b_u:function b_u(d){this.a=d},
b_z:function b_z(d,e,f){this.a=d
this.b=e
this.c=f},
b_H:function b_H(d){this.a=d},
b_F:function b_F(d){this.a=d},
b_G:function b_G(d){this.a=d},
b_I:function b_I(d){this.a=d},
b_C:function b_C(d,e,f){this.a=d
this.b=e
this.c=f},
b_B:function b_B(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_A:function b_A(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_D:function b_D(d){this.a=d},
b0C:function b0C(d){this.a=d},
b0D:function b0D(d){this.a=d},
b06:function b06(){},
b07:function b07(d){this.a=d},
b08:function b08(d,e){this.a=d
this.b=e},
b0j:function b0j(d,e,f){this.a=d
this.b=e
this.c=f},
b0u:function b0u(d,e){this.a=d
this.b=e},
b05:function b05(d){this.a=d},
b0w:function b0w(d,e){this.a=d
this.b=e},
b0x:function b0x(d,e){this.a=d
this.b=e},
b0y:function b0y(d,e){this.a=d
this.b=e},
b0z:function b0z(d,e){this.a=d
this.b=e},
b0A:function b0A(d){this.a=d},
b0B:function b0B(d){this.a=d},
b09:function b09(d){this.a=d},
b0a:function b0a(d){this.a=d},
b0b:function b0b(d,e){this.a=d
this.b=e},
b0c:function b0c(d){this.a=d},
b0d:function b0d(d){this.a=d},
b0e:function b0e(d){this.a=d},
b0f:function b0f(d){this.a=d},
b0g:function b0g(d){this.a=d},
b0h:function b0h(d){this.a=d},
b0i:function b0i(d){this.a=d},
b0k:function b0k(d){this.a=d},
b04:function b04(){},
b0l:function b0l(d){this.a=d},
b0m:function b0m(d){this.a=d},
b0n:function b0n(d){this.a=d},
b03:function b03(){},
b0o:function b0o(d){this.a=d},
b02:function b02(){},
b0p:function b0p(d){this.a=d},
b01:function b01(d,e){this.a=d
this.b=e},
b0q:function b0q(d,e){this.a=d
this.b=e},
b0v:function b0v(d,e,f){this.a=d
this.b=e
this.c=f},
b0r:function b0r(d,e,f){this.a=d
this.b=e
this.c=f},
b0s:function b0s(d){this.a=d},
b0t:function b0t(d,e,f){this.a=d
this.b=e
this.c=f},
bM1:function bM1(d,e,f){this.a=d
this.b=e
this.c=f},
bM0:function bM0(d,e,f){this.a=d
this.b=e
this.c=f},
bLY:function bLY(d,e){this.a=d
this.b=e},
bLX:function bLX(d,e){this.a=d
this.b=e},
bLZ:function bLZ(d){this.a=d},
bM_:function bM_(d){this.a=d},
bM2:function bM2(d,e,f){this.a=d
this.b=e
this.c=f},
Ks(d,e,f){return B.cqg(d,e,f)},
cqg(d,e,f){var x=0,w=A.o(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$Ks=A.k(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q={}
p=$.de
p.toString
if(!J.d(e.h(0,"is_superadmin"),!0))s=J.d(e.h(0,"role"),"admin")&&!p.f
else s=!0
q.a=null
u=4
n=q
x=7
return A.e(B.a0k(e.h(0,"id")),$async$Ks)
case 7:n.a=h
u=2
x=6
break
case 4:u=3
o=t.pop()
x=6
break
case 3:x=2
break
case 6:if(d.e==null){x=1
break}x=8
return A.e(A.dS(new B.bNL(q,e,A.bP(e.h(0,"phone")),p,d,s,f),d,!0,null,y.H),$async$Ks)
case 8:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Ks,w)},
a_6(d,e){return B.cmI(d,e)},
cmI(d,e){var x=0,w=A.o(y.H),v,u
var $async$a_6=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:u={}
x=3
return A.e(A.eP(d,"Reset password for "+A.f(e.h(0,"full_name"))+"?","Only do this after checking it is really the client (call them on their number). You will get a code to tell them; they choose their own new password.","Get code"),$async$a_6)
case 3:if(!g){x=1
break}if(d.e==null){x=1
break}u.a=null
x=4
return A.e(A.ae(d,new B.bHg(u,e),null),$async$a_6)
case 4:if(!g){x=1
break}if(d.e==null||u.a==null){x=1
break}x=5
return A.e(A.c3(null,null,!0,null,new B.bHh(u,A.bP(e.h(0,"phone"))),d,null,!0,!0,y.H),$async$a_6)
case 5:case 1:return A.m(v,w)}})
return A.n($async$a_6,w)},
aoe(d,e){return B.cll(d,e)},
cll(d,e){var x=0,w=A.o(y.H),v,u,t,s,r,q,p,o
var $async$aoe=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:p={}
o=e.h(0,"full_name")
if(o==null)o=""
u=$.a3()
t=new A.ag(new A.bh(o,C.aB,C.an),u)
o=e.h(0,"phone")
if(o==null)o=""
s=new A.ag(new A.bh(o,C.aB,C.an),u)
o=e.h(0,"role")
p.a=A.aF(o==null?"traveller":o)
x=3
return A.e(A.c3(null,null,!0,null,new B.bGl(p,t,s),d,null,!0,!0,y.y),$async$aoe)
case 3:if(g!==!0||d.e==null){x=1
break}r=C.p.ai(s.a.a)
o=r.length===0
q=o?null:A.nm(C.i.gZ(C.ec),r)
if(!o&&q==null){A.bo(d,"Type a real phone number",!0)
x=1
break}x=4
return A.e(A.ae(d,new B.bGm(p,e,t,q),"Saved"),$async$aoe)
case 4:case 1:return A.m(v,w)}})
return A.n($async$aoe,w)},
aoc(d,e){var x=0,w=A.o(y.H),v,u
var $async$aoc=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:u=new A.ag(C.a7,$.a3())
x=3
return A.e(A.c3(null,null,!0,null,new B.bGc(e,u),d,null,!0,!0,y.y),$async$aoc)
case 3:if(g!==!0||d.e==null){x=1
break}x=4
return A.e(A.ae(d,new B.bGd(e,u),"Account deleted"),$async$aoc)
case 4:case 1:return A.m(v,w)}})
return A.n($async$aoc,w)},
a_i(d,e,f){var x=0,w=A.o(y.H),v,u,t,s,r,q
var $async$a_i=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:s=e==null
r=s?"":e
q=new A.ag(new A.bh(r,C.aB,C.an),$.a3())
if(s){r=D.S9.gcW()
r=r.dj(r,new B.bJH())}else r=f
u=A.jt(r,y.N)
x=3
return A.e(A.c3(null,null,!0,null,new B.bJI(e,q,u),d,null,!0,!0,y.y),$async$a_i)
case 3:if(h!==!0||d.e==null){x=1
break}t=s?A.nm(C.i.gZ(C.ec),q.a.a):e
if(t==null){A.bo(d,"Type a real phone number",!0)
x=1
break}x=4
return A.e(A.ae(d,new B.bJJ(t,u),"Team rights saved"),$async$a_i)
case 4:case 1:return A.m(v,w)}})
return A.n($async$a_i,w)},
cq0(d,e,f,g,h){var x=null
return A.c3(x,x,!0,x,new B.bMV(e,h,f,g),d,x,!0,!0,y.H)},
bNL:function bNL(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bNE:function bNE(d){this.a=d},
bNF:function bNF(d,e){this.a=d
this.b=e},
bNG:function bNG(d){this.a=d},
bNH:function bNH(d,e,f){this.a=d
this.b=e
this.c=f},
bNI:function bNI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bNJ:function bNJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bNK:function bNK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ic:function Ic(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bHg:function bHg(d,e){this.a=d
this.b=e},
bHh:function bHh(d,e){this.a=d
this.b=e},
bHe:function bHe(d,e){this.a=d
this.b=e},
bHf:function bHf(d){this.a=d},
bGl:function bGl(d,e,f){this.a=d
this.b=e
this.c=f},
bGk:function bGk(d,e,f){this.a=d
this.b=e
this.c=f},
bGh:function bGh(d,e){this.a=d
this.b=e},
bGg:function bGg(d,e){this.a=d
this.b=e},
bGi:function bGi(d){this.a=d},
bGj:function bGj(d){this.a=d},
bGm:function bGm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bGc:function bGc(d,e){this.a=d
this.b=e},
bGa:function bGa(d){this.a=d},
bGb:function bGb(d){this.a=d},
bGd:function bGd(d,e){this.a=d
this.b=e},
bJH:function bJH(){},
bJI:function bJI(d,e,f){this.a=d
this.b=e
this.c=f},
bJG:function bJG(d,e,f){this.a=d
this.b=e
this.c=f},
bJD:function bJD(d,e,f){this.a=d
this.b=e
this.c=f},
bJC:function bJC(d,e,f){this.a=d
this.b=e
this.c=f},
bJE:function bJE(d){this.a=d},
bJF:function bJF(d){this.a=d},
bJJ:function bJJ(d,e){this.a=d
this.b=e},
bMV:function bMV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bMR:function bMR(d){this.a=d},
bMS:function bMS(d,e,f){this.a=d
this.b=e
this.c=f},
bMT:function bMT(d,e,f){this.a=d
this.b=e
this.c=f},
bMU:function bMU(d){this.a=d},
NF:function NF(d){this.a=d},
afu:function afu(d){var _=this
_.d="open"
_.e=d
_.c=_.a=null},
bde:function bde(d){this.a=d},
bdf:function bdf(d){this.a=d},
bdb:function bdb(d,e){this.a=d
this.b=e},
bda:function bda(d,e){this.a=d
this.b=e},
bdc:function bdc(d){this.a=d},
bdd:function bdd(d,e,f){this.a=d
this.b=e
this.c=f},
bd9:function bd9(d){this.a=d},
NH:function NH(d){this.a=d},
afy:function afy(d,e){var _=this
_.d=null
_.e=""
_.f=d
_.w=_.r=!1
_.x=null
_.y=e
_.c=_.a=null},
bdq:function bdq(d,e){this.a=d
this.b=e},
bdr:function bdr(d,e){this.a=d
this.b=e},
bds:function bds(d,e){this.a=d
this.b=e},
bdt:function bdt(d){this.a=d},
bdp:function bdp(d,e,f){this.a=d
this.b=e
this.c=f},
bdu:function bdu(d){this.a=d},
bdv:function bdv(d){this.a=d},
bdw:function bdw(d,e){this.a=d
this.b=e},
bdx:function bdx(d){this.a=d},
yz:function yz(d){this.a=d},
add:function add(){this.d=0
this.c=this.a=null},
b5Z:function b5Z(d){this.a=d},
b6_:function b6_(d){this.a=d},
b5U:function b5U(){},
b5V:function b5V(){},
b5W:function b5W(d){this.a=d},
b5T:function b5T(d){this.a=d},
b5X:function b5X(d){this.a=d},
b5S:function b5S(d){this.a=d},
b5Y:function b5Y(){},
xR:function xR(d,e){this.c=d
this.a=e},
apT:function apT(d){this.a=d},
apQ:function apQ(d){this.a=d},
apR:function apR(d){this.a=d},
apS:function apS(d){this.a=d},
SQ:function SQ(d){this.a=d},
amx:function amx(d){var _=this
_.d="open"
_.e=d
_.c=_.a=null},
bEC:function bEC(d){this.a=d},
bEH:function bEH(d,e){this.a=d
this.b=e},
bED:function bED(d){this.a=d},
bEE:function bEE(d){this.a=d},
bEF:function bEF(d){this.a=d},
bEG:function bEG(d){this.a=d},
bEI:function bEI(d,e){this.a=d
this.b=e},
bES:function bES(d,e){this.a=d
this.b=e},
bER:function bER(d,e){this.a=d
this.b=e},
bET:function bET(d){this.a=d},
bEU:function bEU(d){this.a=d},
bEN:function bEN(d){this.a=d},
bEO:function bEO(d,e){this.a=d
this.b=e},
bEP:function bEP(d){this.a=d},
bEQ:function bEQ(d,e,f){this.a=d
this.b=e
this.c=f},
bEL:function bEL(d){this.a=d},
bEJ:function bEJ(d){this.a=d},
bEK:function bEK(d){this.a=d},
bEM:function bEM(d,e){this.a=d
this.b=e},
OW:function OW(d){this.a=d},
W0:function W0(d){var _=this
_.d="unpaid"
_.e=!1
_.r=_.f=0
_.w=d
_.c=_.a=null},
bl3:function bl3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bl4:function bl4(d){this.a=d},
bkW:function bkW(d,e){this.a=d
this.b=e},
bkU:function bkU(d,e){this.a=d
this.b=e},
bkV:function bkV(d){this.a=d},
bkX:function bkX(d,e){this.a=d
this.b=e},
bl1:function bl1(){},
bl2:function bl2(d,e,f){this.a=d
this.b=e
this.c=f},
bkY:function bkY(d){this.a=d},
bkZ:function bkZ(d){this.a=d},
bl_:function bl_(d,e,f){this.a=d
this.b=e
this.c=f},
bl0:function bl0(d,e,f){this.a=d
this.b=e
this.c=f},
bkS:function bkS(d,e,f){this.a=d
this.b=e
this.c=f},
bkQ:function bkQ(d){this.a=d},
bkR:function bkR(d){this.a=d},
bkT:function bkT(d,e,f){this.a=d
this.b=e
this.c=f},
blr:function blr(d){this.a=d},
blh:function blh(){},
bli:function bli(){},
bls:function bls(d){this.a=d},
blb:function blb(d){this.a=d},
blc:function blc(d){this.a=d},
bld:function bld(d){this.a=d},
blj:function blj(d){this.a=d},
blk:function blk(d){this.a=d},
bll:function bll(d,e){this.a=d
this.b=e},
blm:function blm(d,e){this.a=d
this.b=e},
bln:function bln(d){this.a=d},
blo:function blo(d){this.a=d},
blp:function blp(d,e){this.a=d
this.b=e},
blq:function blq(d,e,f){this.a=d
this.b=e
this.c=f},
bl9:function bl9(d){this.a=d},
bl5:function bl5(d){this.a=d},
bl6:function bl6(d){this.a=d},
bla:function bla(d,e){this.a=d
this.b=e},
ble:function ble(d){this.a=d},
bl8:function bl8(d){this.a=d},
blf:function blf(d){this.a=d},
bl7:function bl7(d){this.a=d},
blg:function blg(){},
xj:function xj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
OX:function OX(d){this.a=d},
ah_:function ah_(d){this.d=d
this.c=this.a=null},
blx:function blx(d){this.a=d},
blv:function blv(d,e){this.a=d
this.b=e},
blt:function blt(d){this.a=d},
blu:function blu(d){this.a=d},
blw:function blw(d,e){this.a=d
this.b=e},
blA:function blA(d){this.a=d},
bly:function bly(d){this.a=d},
blz:function blz(d){this.a=d},
blB:function blB(d,e){this.a=d
this.b=e},
blF:function blF(d){this.a=d},
blC:function blC(d){this.a=d},
blD:function blD(d){this.a=d},
blE:function blE(d,e){this.a=d
this.b=e},
Rc:function Rc(d){this.a=d},
ak7:function ak7(d){this.d=d
this.c=this.a=null},
bwE:function bwE(d){this.a=d},
bwC:function bwC(d,e,f){this.a=d
this.b=e
this.c=f},
bwz:function bwz(d){this.a=d},
bwx:function bwx(d){this.a=d},
bwy:function bwy(d){this.a=d},
bwA:function bwA(d,e){this.a=d
this.b=e},
bwB:function bwB(d){this.a=d},
bwD:function bwD(){},
M6:function M6(d){this.a=d},
ade:function ade(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
b64:function b64(d){this.a=d},
b67:function b67(d){this.a=d},
b65:function b65(d){this.a=d},
b66:function b66(d){this.a=d},
b68:function b68(d){this.a=d},
b6f:function b6f(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b6e:function b6e(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b6a:function b6a(d,e){this.a=d
this.b=e},
b69:function b69(d,e){this.a=d
this.b=e},
b6b:function b6b(d){this.a=d},
b6c:function b6c(d){this.a=d},
b6d:function b6d(d){this.a=d},
b6g:function b6g(d,e,f){this.a=d
this.b=e
this.c=f},
b63:function b63(d){this.a=d},
b61:function b61(d){this.a=d},
b62:function b62(){},
b60:function b60(){},
b6o:function b6o(){},
b6p:function b6p(d){this.a=d},
b6i:function b6i(d){this.a=d},
b6j:function b6j(){},
b6k:function b6k(d,e){this.a=d
this.b=e},
b6l:function b6l(d){this.a=d},
b6h:function b6h(d,e){this.a=d
this.b=e},
b6m:function b6m(d,e){this.a=d
this.b=e},
b6n:function b6n(d,e){this.a=d
this.b=e},
xS:function xS(d){this.a=d},
ac_:function ac_(d){this.d=d
this.c=this.a=null},
b0X:function b0X(d){this.a=d},
b0V:function b0V(d,e,f){this.a=d
this.b=e
this.c=f},
b0T:function b0T(d,e){this.a=d
this.b=e},
b0U:function b0U(d){this.a=d},
b0W:function b0W(d,e,f){this.a=d
this.b=e
this.c=f},
b0R:function b0R(d,e){this.a=d
this.b=e},
b0S:function b0S(d){this.a=d},
BD:function BD(d){this.a=d},
als:function als(d){this.d=d
this.c=this.a=null},
bAZ:function bAZ(d){this.a=d},
bAW:function bAW(){},
bAX:function bAX(d,e){this.a=d
this.b=e},
bAU:function bAU(d){this.a=d},
bAV:function bAV(d){this.a=d},
bAY:function bAY(d,e){this.a=d
this.b=e},
bAS:function bAS(){},
bAT:function bAT(d){this.a=d},
cni(d,e){return A.dS(new B.bIB(e),d,!0,null,y.H)},
bIB:function bIB(d){this.a=d},
C0:function C0(d,e){this.c=d
this.a=e},
Te:function Te(d){this.d=d
this.c=this.a=null},
b_n:function b_n(d){this.a=d},
b_g:function b_g(d,e){this.a=d
this.b=e},
b_e:function b_e(d){this.a=d},
b_f:function b_f(d){this.a=d},
b_h:function b_h(d,e,f){this.a=d
this.b=e
this.c=f},
b_l:function b_l(d,e){this.a=d
this.b=e},
b_i:function b_i(d){this.a=d},
b_j:function b_j(d){this.a=d},
b_k:function b_k(d,e){this.a=d
this.b=e},
b_m:function b_m(d,e,f){this.a=d
this.b=e
this.c=f},
b_r:function b_r(d){this.a=d},
b_s:function b_s(d,e){this.a=d
this.b=e},
b_p:function b_p(d,e,f){this.a=d
this.b=e
this.c=f},
b_q:function b_q(d,e,f){this.a=d
this.b=e
this.c=f},
b_o:function b_o(d){this.a=d},
aqv(){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqv=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=y.z
x=3
return A.e(s.fo("admin_active_users",u),$async$aqv)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqv,w)},
a0h(){var x=0,w=A.o(y.h),v,u,t
var $async$a0h=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.e(u.fo("admin_commission_stats",y.z),$async$a0h)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0h,w)},
aqC(){var x=0,w=A.o(y.D),v,u,t
var $async$aqC=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_commission_places",A.I(["p_month",null],y.N,y.z),y.R),$async$aqC)
case 3:v=t.aC(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqC,w)},
aqN(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqN=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_place_commission_bookings",A.I(["p_place",d,"p_month",null],y.N,y.z),y.R),$async$aqN)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqN,w)},
ara(d){var x=0,w=A.o(y.S),v,u,t,s
var $async$ara=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.e(t.a_("generate_commission_invoices",A.I(["p_month",A.aV("yyyy-MM-dd").O(d)],y.N,u),u),$async$ara)
case 3:v=s.ap(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ara,w)},
aqI(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqI=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_invoices",A.I(["p_status",d,"p_month",null],y.N,y.z),y.R),$async$aqI)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqI,w)},
aqH(){var x=0,w=A.o(y.h),v,u,t
var $async$aqH=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.e(u.fo("admin_invoice_totals",y.z),$async$aqH)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqH,w)},
a0g(d){var x=0,w=A.o(y.D),v,u,t
var $async$a0g=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_commission_bookings",A.I(["p_month",A.aV("yyyy-MM-dd").O(d),"p_owner",null],y.N,y.z),y.R),$async$a0g)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0g,w)},
aqG(d,e,f){var x=0,w=A.o(y.D),v,u,t
var $async$aqG=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_guesthouse_report",A.I(["p_from",A.aV("yyyy-MM-dd").O(d),"p_to",A.aV("yyyy-MM-dd").O(e),"p_by",f],y.N,y.z),y.R),$async$aqG)
case 3:v=t.aC(h,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqG,w)},
aqF(d,e,f,g){var x=0,w=A.o(y.D),v,u,t
var $async$aqF=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_guesthouse_bookings",A.I(["p_place",d,"p_from",A.aV("yyyy-MM-dd").O(e),"p_to",A.aV("yyyy-MM-dd").O(f),"p_by",g],y.N,y.z),y.R),$async$aqF)
case 3:v=t.aC(i,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqF,w)},
aqx(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqx=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_block_history",A.I(["p_owner",d],y.N,y.z),y.R),$async$aqx)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqx,w)},
aqy(d,e){var x=0,w=A.o(y.S),v,u,t,s
var $async$aqy=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.e(t.a_("admin_block_owner",A.I(["p_owner",d,"p_reason",e],y.N,u),u),$async$aqy)
case 3:v=s.ap(g)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqy,w)},
aqw(d){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqw=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=y.h
x=3
return A.e(t.a_("admin_bank_overview",A.I(["p_place",d],y.N,u),u),$async$aqw)
case 3:v=s.a(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqw,w)},
aqQ(){var x=0,w=A.o(y.h),v,u,t
var $async$aqQ=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.e(u.fo("admin_security_overview",y.z),$async$aqQ)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqQ,w)},
aqB(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqB=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_chat_leads",A.I(["p_days",d],y.N,y.z),y.R),$async$aqB)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqB,w)},
aqz(d){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqz=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=y.h
x=3
return A.e(t.a_("admin_bypass_check",A.I(["p_days",d],y.N,u),u),$async$aqz)
case 3:v=s.a(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqz,w)},
aqA(d,e){var x=0,w=A.o(y.S),v,u,t,s
var $async$aqA=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.e(t.a_("admin_charge_bypass",A.I(["p_booking",d,"p_reason",e],y.N,u),u),$async$aqA)
case 3:v=s.ap(g)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqA,w)},
aqJ(){var x=0,w=A.o(y.h),v,u,t
var $async$aqJ=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.e(u.fo("admin_message_status",y.z),$async$aqJ)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqJ,w)},
bW1(d,e){var x=$.N().b
x===$&&A.a()
return x.a_("set_message_channels",A.I(["p_email",d,"p_whatsapp",e],y.N,y.z),y.H)},
bW3(d){var x=$.N().b
x===$&&A.a()
return x.a_("set_team_mfa_required",A.I(["p_from",d==null?null:A.aV("yyyy-MM-dd").O(d)],y.N,y.z),y.H)},
as7(){var x=0,w=A.o(y.h),v,u=2,t=[],s,r,q,p
var $async$as7=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s=$.N().b
s===$&&A.a()
p=y.h
x=7
return A.e(s.fo("team_mfa_status",y.z),$async$as7)
case 7:s=p.a(e)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$as7,w)},
aqM(){var x=0,w=A.o(y.D),v,u,t
var $async$aqM=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.fo("admin_place_agreements",y.R),$async$aqM)
case 3:v=t.aC(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqM,w)},
aqE(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqE=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_guest_debts",A.I(["p_status",d],y.N,y.z),y.R),$async$aqE)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqE,w)},
a0i(){var x=0,w=A.o(y.h),v,u,t,s
var $async$a0i=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=y.z
x=3
return A.e(s.fo("admin_subscription_stats",u),$async$a0i)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0i,w)},
aqS(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqS=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_subscriptions",A.I(["p_filter",d],y.N,y.z),y.R),$async$aqS)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqS,w)},
aqU(){var x=0,w=A.o(y.D),v,u,t
var $async$aqU=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_trial_requests",A.I(["p_status","requested"],y.N,y.z),y.R),$async$aqU)
case 3:v=t.aC(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqU,w)},
as6(){var x=0,w=A.o(y.D),v,u,t
var $async$as6=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.bh("subscription_payments").eT("*, profiles!subscription_payments_owner_id_fkey(full_name, phone)").bF("status","submitted").dO("created_at",!0),$async$as6)
case 3:v=t.aC(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$as6,w)},
aqL(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqL=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_payments",A.I(["p_days",d],y.N,y.z),y.R),$async$aqL)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqL,w)},
aqK(){var x=0,w=A.o(y.h),v,u,t
var $async$aqK=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.e(u.fo("admin_namstay_bank",y.z),$async$aqK)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqK,w)},
aqT(){var x=0,w=A.o(y.h),v,u,t
var $async$aqT=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.e(u.fo("admin_support_counts",y.z),$async$aqT)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqT,w)},
arh(d,e,f){var x=0,w=A.o(y.D),v,u,t,s,r,q
var $async$arh=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:r=$.N().b
r===$&&A.a()
u=r.bh("audit_log").eT("id,at,actor,actor_name,actor_role,tbl,action,record_id,place_id,summary,changes")
if(f!=null)u=u.bF("tbl",f)
r=C.p.ai(e)
if(r.length!==0){t=A.bb("[,()%]",!0,!1)
s=A.c4(r,t," ")
u=A.ii(u.fa(u.fe("or","("+("summary.ilike.%"+s+"%,actor_name.ilike.%"+s+"%")+")")),u.$ti.c)}q=A
x=3
return A.e((d!=null?A.ii(u.fa(u.fe("at","lt."+d.lx().mk())),u.$ti.c):u).dO("at",!1).r0(100),$async$arh)
case 3:v=q.aC(h,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arh,w)},
aqR(){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqR=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=y.z
x=3
return A.e(s.fo("admin_stats",u),$async$aqR)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqR,w)},
aqO(d,e){var x=0,w=A.o(y.D),v,u,t
var $async$aqO=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.a_("admin_places",A.I(["p_status",d,"p_search",e],y.N,y.z),y.R),$async$aqO)
case 3:v=t.aC(g,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqO,w)},
aqD(d,e,f,g){var x=0,w=A.o(y.N),v,u,t,s
var $async$aqD=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.e(t.a_("admin_create_place",A.I(["p_owner_phone",d,"p_name",e,"p_town",f,"p_kind",g],y.N,u),u),$async$aqD)
case 3:v=s.aF(i)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqD,w)},
aqP(){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqP=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=y.z
x=3
return A.e(s.fo("admin_revenue",u),$async$aqP)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqP,w)},
bVY(d,e,f){var x=$.N().b
x===$&&A.a()
return x.a_("set_admin",A.I(["p_phone",d,"p_make",e,"p_rights",f],y.N,y.z),y.H)},
arg(d){var x=0,w=A.o(y.N),v,u,t,s
var $async$arg=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.e(t.a_("helpdesk_reset_code",A.I(["p_user",d],y.N,u),u),$async$arg)
case 3:v=s.aF(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arg,w)},
a0k(d){var x=0,w=A.o(y.u),v,u,t,s
var $async$a0k=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.e(t.a_("admin_user_email",A.I(["p_user",d],y.N,u),u),$async$a0k)
case 3:v=s.bP(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0k,w)},
a0l(d){var x=0,w=A.o(y.D),v,u,t
var $async$a0l=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.e(u.bh("profiles").eT("id, full_name, phone, phone_country, role, is_superadmin, admin_rights, created_at").bF("role",d).dO("created_at",!1).r0(500),$async$a0l)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0l,w)},
aYW(d,e,f){var x=0,w=A.o(y.S),v,u,t,s
var $async$aYW=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.e(t.a_("push_app_update",A.I(["p_build",d,"p_required",f,"p_note",e],y.N,u),u),$async$aYW)
case 3:u=s.hG(h)
t=u==null?null:C.n.u(u)
v=t==null?0:t
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aYW,w)}},D,K,I,R,M,O,H,E,S,G,F,T,U,L,P,N,V,Q
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[25]
K=c[23]
I=c[30]
R=c[36]
M=c[21]
O=c[22]
H=c[13]
E=c[26]
S=c[27]
G=c[28]
F=c[32]
T=c[29]
U=c[31]
L=c[18]
P=c[33]
N=c[34]
V=c[35]
Q=c[11]
B.a1R.prototype={
t(d){var x=null
return A.aNk(!1,x,C.h5,x,x,x,x,C.a2,x,x,x,x,x,x,x,x,x,x,!0,D.c5f,x,x,x,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,!1,x,x)}}
B.NC.prototype={
S(){return new B.aft(new A.bK())}}
B.aft.prototype={
gIE(){var x,w=new A.am(Date.now(),0,!1),v=A.ax(A.ah(w),A.an(w),A.b7(w),0,0,0,0),u=A.ax(A.ah(v),A.an(v),A.b7(v)-(A.mN(v)-1),0,0,0,0)
switch(this.d){case"today":x=new A.hO(v,v,y.T)
break
case"last_week":x=new A.hO(A.ax(A.ah(u),A.an(u),A.b7(u)-7,0,0,0,0),A.ax(A.ah(u),A.an(u),A.b7(u)-1,0,0,0,0),y.T)
break
case"month":x=new A.hO(A.ax(A.ah(v),A.an(v),1,0,0,0,0),A.ax(A.ah(v),A.an(v)+1,0,0,0,0,0),y.T)
break
case"last_month":x=new A.hO(A.ax(A.ah(v),A.an(v)-1,1,0,0,0,0),A.ax(A.ah(v),A.an(v),0,0,0,0,0),y.T)
break
case"own":x=this.w
if(x==null)x=new A.hO(v,v,y.T)
break
default:x=new A.hO(u,A.ax(A.ah(u),A.an(u),A.b7(u)+6,0,0,0,0),y.T)
break}return x},
Rp(d){return this.C(new B.bcP(this,d))},
KM(){var x=0,w=A.o(y.H),v=this,u,t,s,r,q
var $async$KM=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:r=new A.am(Date.now(),0,!1)
q=v.c
q.toString
u=A.ax(A.ah(r)-1,A.an(r),1,0,0,0,0)
t=A.ax(A.ah(r)+1,A.an(r),1,0,0,0,0)
x=2
return A.e(A.Kr(q,u,null,v.gIE(),t,null),$async$KM)
case 2:s=e
if(s!=null&&v.c!=null)v.Rp(new B.bcO(v,s))
return A.m(null,w)}})
return A.n($async$KM,w)},
Jj(d){return this.aAt(d)},
aAt(d){var x=0,w=A.o(y.H),v=this,u,t
var $async$Jj=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=v.gIE()
t=v.c
t.toString
x=2
return A.e(A.ae(t,new B.bcN(d,u),null),$async$Jj)
case 2:return A.m(null,w)}})
return A.n($async$Jj,w)},
t(d){var x=this,w=x.gIE()
return new A.bj(new B.bd4(x,w),new B.bd5(x,w),C.bK,x.x,y.w)},
auD(d,e){var x,w,v,u,t,s,r,q,p,o,n="commission",m=null,l="paid_nad",k=!0
if(!J.d(e.h(0,"client_type"),n)){x=e.h(0,n)
if(C.n.u(A.ac(x==null?0:x))<=0){x=e.h(0,l)
x=C.n.u(A.ac(x==null?0:x))>0
k=x}}w=this.gIE()
x=y.p
v=A.b([A.aP(A.j(A.f(e.h(0,"guesthouse")),m,m,m,m,C.bM,m,m,m),1)],x)
if(J.d(e.h(0,"blocked"),!0))v.push(D.bS7)
v.push(D.afc)
v=A.ao(v,C.A,C.t,C.u,0,m)
u=e.h(0,"town")
u=A.f(u==null?"":u)
t=e.h(0,"owner_name")
u=A.j(u+" \xb7 "+A.f(t==null?"":t)+" \xb7 "+B.bTk(e),m,m,m,m,C.ax,m,m,m)
t=e.h(0,"booked")
t=C.n.u(A.ac(t==null?0:t))
s=e.h(0,"stayed")
s=C.n.u(A.ac(s==null?0:s))
r=e.h(0,"stayed_paid")
t=A.b([new B.m8(""+t,"Booked",C.bh,m),new B.m8(""+s,"Stayed",C.bh,m),new B.m8(""+C.n.u(A.ac(r==null?0:r)),"Paid in full",C.bh,m)],x)
if(k)t.push(new B.m8(A.aN(e.h(0,n)),"Commission",C.V,m))
t=A.bH(C.ac,t,C.ad,8,18)
s=e.h(0,"waiting")
s=C.n.u(A.ac(s==null?0:s))
r=e.h(0,"coming")
r=C.n.u(A.ac(r==null?0:r))
q=e.h(0,"inside")
q=C.n.u(A.ac(q==null?0:q))
p=e.h(0,"not_come")
p=C.n.u(A.ac(p==null?0:p))
o=e.h(0,"walkins")
x=A.b([v,u,C.S,t,C.aA,A.j(C.i.aK(A.b([""+s+" waiting for payment",""+r+" paid, coming",""+q+" inside now",""+p+" did not come / cancelled",""+C.n.u(A.ac(o==null?0:o))+" walk-ins"],y.s)," \xb7 "),m,m,m,m,C.d8,m,m,m)],x)
if(k)x.push(A.j("Guests paid "+A.aN(e.h(0,l))+" \xb7 to invoice "+A.aN(e.h(0,"to_invoice"))+" \xb7 invoiced "+A.aN(e.h(0,"invoiced")),m,m,m,m,C.AI,m,m,m))
return A.aW(A.dD(!1,m,!0,new A.J(C.av,A.P(x,C.Z,C.t,C.u,0,C.y),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new B.bcR(this,d,e,w),m,m,m,m,m,m,m),C.bG,m,C.b1,m)}}
B.m8.prototype={
t(d){var x=null
return A.P(A.b([A.j(this.c,x,x,x,x,A.cK(x,x,this.e,x,x,x,x,x,x,x,x,18,x,x,C.al,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),new A.p(this.d,C.dH,x,x,x,x)],y.p),C.Z,C.t,C.a4,0,C.y)}}
B.EZ.prototype={
t(d){var x=null
return A.bz(A.bM(x,x,x,x,x,x,x,x,x,A.j(A.f(this.c.h(0,"guesthouse")),x,x,x,x,x,x,x,x),x,x),x,new A.bj(new B.aCf(this),new B.aCg(this),C.bK,x,y.w),x,x)}}
B.ahu.prototype={
t(d){return new A.bj(new B.bmZ(),new B.bn_(),C.bK,null,y.e)}}
B.Ox.prototype={
S(){return new B.VD()}}
B.VD.prototype={
aj(){var x=this
x.aB()
x.C7()
x.f=A.SB(C.DW,new B.bfS(x))},
m(){var x=this.f
if(x!=null)x.aQ()
this.au()},
C7(){var x=0,w=A.o(y.H),v=1,u=[],t=this,s,r,q,p
var $async$C7=A.k(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.e(B.aqv(),$async$C7)
case 6:s=e
if(t.c!=null)t.C(new B.bfL(t,s))
v=1
x=5
break
case 3:v=2
p=u.pop()
r=A.ak(p)
if(t.c!=null)t.C(new B.bfM(t,r))
x=5
break
case 2:x=1
break
case 5:return A.m(null,w)
case 1:return A.l(u.at(-1),w)}})
return A.n($async$C7,w)},
a8x(d){var x=this.d,w=null
if(x==null)x=w
else{x=x.h(0,"groups")
if(x==null)x=w
else{x=J.w(x,d)
x=x==null?null:J.w(x,this.r)}}return A.ap(x==null?0:x)},
aQ1(){var x,w=this.d
w=w==null?null:w.h(0,"online")
if(w==null)w=C.aL
x=A.aC(w,!0,y.P)
w=this.c
w.toString
A.dS(new B.bfN(x),w,!1,!0,y.H)},
t(d){var x=this,w=null,v=C.i.dz(D.M5,0,new B.bfP(x)),u=x.e==null,t=u?C.ak:C.aT,s=A.cp(99),r=A.bg(E.wF,u?C.hH:C.aD,w,9),q=u?"LIVE":"Retrying",p=y.p
s=A.ao(A.b([D.abt,A.cS(w,A.ao(A.b([r,C.la,A.j(q,w,w,w,w,A.cK(w,w,u?C.V:C.aD,w,w,w,w,w,w,w,w,11,w,w,C.dg,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],p),C.A,C.t,C.a4,0,w),C.a2,w,w,new A.cC(t,w,w,s,w,w,C.aW),w,w,w,S.Ei,w,w,w)],p),C.A,C.t,C.u,0,w)
t=A.b([],p)
for(u=D.bm9.gcs(),u=u.gN(u);u.p();){r=u.gF()
t.push(A.cR(w,A.j(r.b,w,w,w,w,w,w,w,w),w,new B.bfQ(x,r),x.r===r.a,w,w))}u=A.b([s,C.S,A.bH(C.ac,t,C.ad,0,6),C.ai],p)
if(x.d==null&&x.e==null)u.push(C.GO)
if(x.d==null&&x.e!=null){t=x.e
t.toString
u.push(A.j(A.fv(t),w,w,w,w,C.tu,w,w,w))}t=x.d
if(t!=null){s=A.j(""+v,w,w,w,w,D.cfl,w,w,w)
r=x.r
if(r==="now")r="people active in the last 5 minutes"
else if(r==="today")r="people used the app today"
else r=r==="week"?"people used the app in the last 7 days":"accounts in total"
C.i.H(u,A.b([s,A.j(r,w,w,w,w,C.a9,w,w,w),C.ai,A.rw(new B.bfR(x)),C.aA,A.ao(A.b([A.aP(A.j("Updates every 15 seconds \xb7 "+A.ci(t.h(0,"at")),w,w,w,w,C.dH,w,w,w),1),A.b5(D.c7i,w,w,x.gaQ0(),w,w)],p),C.A,C.t,C.u,0,w)],p))}return A.aW(new A.J(C.cd,A.P(u,C.Z,C.t,C.u,0,C.y),w),w,w,w,w)}}
B.Wu.prototype={
S(){return new B.ahF(new A.bK())}}
B.ahF.prototype={
nz(){return this.C(new B.bpD(this))},
DB(d){return this.aJL(d)},
aJL(d){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$DB=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=A.f(d.h(0,"owner_name"))
s=A.f(d.h(0,"name"))
r=new A.ag(new A.bh("Hello "+t+", travellers can only find and book complete guesthouses. Please finish "+s+": it takes about 10 minutes and the app guides you step by step.",C.aB,C.an),$.a3())
t=u.c
t.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.bpB(r),t,null,!0,!0,y.y),$async$DB)
case 3:if(f!==!0||u.c==null){x=1
break}t=u.c
t.toString
x=4
return A.e(A.ae(t,new B.bpC(d,r),"Sent to the owner"),$async$DB)
case 4:case 1:return A.m(v,w)}})
return A.n($async$DB,w)},
Co(d){return this.awq(d)},
awq(d){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$Co=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:s=new A.ag(C.a7,$.a3())
r=u.c
r.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.bpt(d,s),r,null,!0,!0,y.y),$async$Co)
case 3:if(f!==!0||u.c==null){x=1
break}t=A.nm(C.i.gZ(C.ec),s.a.a)
if(t==null){r=u.c
r.toString
A.bo(r,"Type a real phone number",!0)
x=1
break}r=u.c
r.toString
x=4
return A.e(A.ae(r,new B.bpu(d,t),"Owner changed"),$async$Co)
case 4:if(f)u.nz()
case 1:return A.m(v,w)}})
return A.n($async$Co,w)},
C5(d){return this.az5(d)},
az5(d){var x=0,w=A.o(y.H),v,u=this,t,s
var $async$C5=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=new A.ag(C.a7,$.a3())
s=u.c
s.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.bpx(d,t),s,null,!0,!0,y.y),$async$C5)
case 3:if(f!==!0||u.c==null){x=1
break}s=u.c
s.toString
x=4
return A.e(A.ae(s,new B.bpy(d,t),"Guesthouse deleted"),$async$C5)
case 4:if(f)u.nz()
case 1:return A.m(v,w)}})
return A.n($async$C5,w)},
t(d){var x,w,v,u=this,t=null,s=A.bg(C.fc,t,t,t),r=y.p
s=A.ao(A.b([A.aP(A.aq(t,C.O,!1,t,!0,C.D,t,A.at(),t,t,t,t,t,t,2,A.ar(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.C("Search name, town, owner or phone"),t,t,t,t,t,t,t,t,t,!0,!0,!1,t,s,t,t,t,t,t,t,t,t,t,t,t,t),C.C,!0,t,!0,t,!1,t,C.Q,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,new B.bpU(u),t,!1,t,t,!1,t,!0,t,C.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.P,t,t,t,t),1)],r),C.A,C.t,C.u,0,t)
x=A.b([],r)
for(w=0;w<5;++w){v=D.ait[w]
x.push(new A.J(C.fA,A.cR(t,A.j(v.b,t,t,t,t,t,t,t,t),t,new B.bpV(u,v),u.d===v.a,t,t),t))}return A.bc(A.b([s,C.ai,A.cJ(A.bc(x,t,t,t,C.bq,!1),40,t),C.ai,A.cb(D.FU,D.ZG,new B.bpW(u,d),t),C.ai,new A.bj(new B.bpX(u),new B.bpY(u),C.bK,u.f,y.w)],r),t,C.aK,t,C.R,!1)}}
B.n5.prototype={
t(d){var x=this,w=null,v=x.f
v=A.f3(w,w,w,w,w,w,w,w,w,v==null?C.bh:v,w,C.YG,C.en,w,w,w,w,w,w,w)
return A.cb(A.bg(x.c,w,w,18),A.j(x.d,w,w,w,w,w,w,w,w),x.e,v)}}
B.Wl.prototype={
S(){return new B.Wm(new A.bK())}}
B.Wm.prototype={
IC(){var x=0,w=A.o(y.H),v=this,u
var $async$IC=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.e(B.a_i(u,null,C.O),$async$IC)
case 2:if(v.c!=null)v.C(new B.bnT(v))
return A.m(null,w)}})
return A.n($async$IC,w)},
t(d){var x,w,v,u=this,t=null,s=$.de,r=(s==null?t:s.f)===!0
s=y.p
x=A.b([],s)
for(w=0;w<4;++w){v=D.b3n[w]
x.push(new A.J(C.fA,A.cR(t,A.j(v.b,t,t,t,t,t,t,t,t),t,new B.bnZ(u,v),u.d===v.a,t,t),t))}s=A.b([A.cJ(A.bc(x,t,t,t,C.bq,!1),40,t),C.ai],s)
if(u.d==="admin"&&r)s.push(A.cW(C.ma,D.c0x,u.gauc(),t))
if(u.d==="admin"&&!r)s.push(D.c7p)
if(u.d!=="admin")s.push(D.c94)
s.push(C.ai)
s.push(new A.bj(new B.bo_(u),new B.bo0(u,r),C.bK,u.e,y.w))
return A.bc(s,t,C.aK,t,C.R,!1)}}
B.xQ.prototype={
t(d){var x,w,v=null,u="subscriptions",t=$.de
t=t==null?v:t.kt("helpdesk")
x=A.b([D.bVL,D.bVr,D.bVD],y.B)
w=$.de
if((w==null?v:w.kt(u))===!0)x.push(D.bVw)
w=$.de
if((w==null?v:w.kt(u))===!0)x.push(D.bVQ)
w=$.de
if((w==null?v:w.kt(u))===!0)x.push(D.bVP)
x.push(D.bVU)
if(t===!0)x.push(D.bW5)
t=$.de
if((t==null?v:t.kt("security"))===!0)x.push(D.bVR)
x.push(D.bVI)
x.push(D.bVB)
return A.uH(new A.el(new B.apL(x),v),0,x.length)}}
B.abY.prototype={
t(d){var x=A.Mq(d)
x.toString
return A.iK(x,new B.b0E(this,x),null)}}
B.akq.prototype={
t(d){var x=null,w=y.p,v=A.b([],w),u=$.de
if((u==null?x:u.f)===!0)C.i.H(v,A.b([A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,D.ag0,x,x,x,x,x,new B.bx2(d),!1,x,x,x,x,x,D.c3B,x,D.c2x,x,C.bz,x),x,C.ak,x,x),C.S],w))
v.push(A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,C.agf,x,x,x,x,x,new B.bx3(d),!1,x,x,x,x,x,D.c6e,x,D.cao,x,C.bz,x),x,x,x,x))
v.push(C.S)
v.push(A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,C.Gg,x,x,x,x,x,new B.bx4(d),!1,x,x,x,x,x,D.c3z,x,D.c7k,x,C.bz,x),x,x,x,x))
v.push(C.S)
w=$.de
if((w==null?x:w.kt("towns"))===!0)v.push(A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,D.agn,x,x,x,x,x,new B.bx5(d),!1,x,x,x,x,x,D.c76,x,D.c99,x,C.bz,x),x,x,x,x))
v.push(C.S)
v.push(A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,D.Gl,x,x,x,x,x,new B.bx6(d),!1,x,x,x,x,x,D.c1A,x,D.c5Z,x,C.bz,x),x,x,x,x))
v.push(C.S)
v.push(D.a5c)
return A.bc(v,x,C.aK,x,C.R,!1)}}
B.h3.prototype={
t(d){var x=null
return A.aW(A.dD(!1,x,!0,A.P(A.b([new A.J(D.aaj,O.uW(A.j(this.c,x,x,x,x,C.a_y,x,x,x),C.h4),x),A.j(this.d,x,x,x,x,C.ax,C.aY,x,x)],y.p),C.A,C.cH,C.u,0,C.y),x,!0,x,x,x,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x),C.bG,x,x,x)}}
B.ub.prototype={
t(d){var x=null
return A.bz(A.bM(x,x,x,x,x,x,x,x,x,A.j(this.d,x,x,x,x,x,x,x,x),x,x),x,new A.bj(new B.apO(this),new B.apP(this),C.bK,x,y.w),x,x)}}
B.BP.prototype={
S(){return new B.alX(new A.bK())}}
B.alX.prototype={
C6(d){return this.azW(d)},
azW(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$C6=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:q=d.h(0,"about")
if(q==null)q=""
t=$.a3()
s=new A.ag(new A.bh(q,C.aB,C.an),t)
q=d.h(0,"sights")
if(q==null)q=""
r=new A.ag(new A.bh(q,C.aB,C.an),t)
q=u.c
q.toString
x=3
return A.e(A.dS(new B.bCH(d,s,r),q,!0,null,y.y),$async$C6)
case 3:if(f!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.e(A.ae(q,new B.bCI(d,new B.bCG(),s,r),"Saved"),$async$C6)
case 4:if(f)u.C(new B.bCJ(u))
case 1:return A.m(v,w)}})
return A.n($async$C6,w)},
t(d){var x=null
return A.bz(A.bM(x,x,x,x,x,x,x,x,x,D.c5W,x,x),x,new A.bj(A.cnA(),new B.bCL(this),C.bK,this.d,y.w),x,x)}}
B.KH.prototype={
S(){return new B.Tf(new A.bK())}}
B.Tf.prototype={
nz(){return this.C(new B.b_E(this))},
kP(d){return this.C(new B.b_N(this,d))},
aQu(d){var x
if(J.d(d.h(0,"paused"),!0))return D.bRz
x=d.h(0,"waiting")
if(J.dA(x==null?0:x,0)||J.d(d.h(0,"on_temp"),!0))return D.bS8
if(J.d(d.h(0,"in_trial"),!0))return D.bS3
return D.bS_},
aQw(d){var x="covered_until"
if(J.d(d.h(0,"in_trial"),!0))return"Free month until "+A.as(d.h(0,"trial_ends"))+" \xb7 first payment on "+A.as(d.h(0,x))
if(J.d(d.h(0,"paused"),!0))return"Blocked since "+A.as(d.h(0,x))+" \xb7 not paid"
if(J.d(d.h(0,"on_temp"),!0))return"Proof sent \xb7 open while we check (72 hours)"
return"Open until "+A.as(d.h(0,x))+" \xb7 next payment on "+A.as(d.h(0,x))},
yY(d){return this.aPG(d)},
aPG(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p
var $async$yY=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:p=d==null?null:C.o.j(d)
if(p==null)p=""
t=$.a3()
s=u.c
s.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.b_L(new A.ag(new A.bh(p,C.aB,C.an),t)),s,null,!0,!0,y.N),$async$yY)
case 3:r=f
if(r==null||u.c==null){x=1
break}p=A.bb("\\D",!0,!1)
q=A.dm(A.c4(r,p,""),null)
p=u.c
p.toString
x=4
return A.e(A.ae(p,new B.b_M(q),"Fee saved"),$async$yY)
case 4:if(f)u.nz()
case 1:return A.m(v,w)}})
return A.n($async$yY,w)},
Eo(d,e){return this.aRL(d,e)},
aRL(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Eo=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:o={}
n=e==null?null:C.o.j(e)
if(n==null)n=""
t=$.a3()
s=new A.ag(new A.bh(n,C.aB,C.an),t)
r=new A.ag(C.a7,t)
q=new A.ag(C.a7,t)
o.a="eft"
n=u.c
n.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.b0_(o,d,s,q,r),n,null,!0,!0,y.y),$async$Eo)
case 3:if(g!==!0||u.c==null){x=1
break}n=s.a.a
t=A.bb("\\D",!0,!1)
p=A.dm(A.c4(n,t,""),null)
if(p==null||p<=0){o=u.c
o.toString
A.bo(o,"Type the amount received",!0)
x=1
break}if(C.p.ai(q.a.a).length<3){o=u.c
o.toString
A.bo(o,"Type the reference or receipt number",!0)
x=1
break}n=u.c
n.toString
x=4
return A.e(A.ae(n,new B.b00(o,d,p,r,q),"Unblocked. The owner was told."),$async$Eo)
case 4:if(g)u.nz()
case 1:return A.m(v,w)}})
return A.n($async$Eo,w)},
zb(d,e){return this.aRC(d,e)},
aRC(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$zb=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:r={}
r.a=A.ap(d.h(0,"days"))
t=new A.ag(C.a7,$.a3())
s=u.c
s.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.b_T(r,e,d,t),s,null,!0,!0,y.y),$async$zb)
case 3:if(g!==!0||u.c==null){x=1
break}s=u.c
s.toString
x=4
return A.e(A.ae(s,new B.b_U(r,d,e,t),"Owner told"),$async$zb)
case 4:if(g)u.nz()
case 1:return A.m(v,w)}})
return A.n($async$zb,w)},
q2(d,e){return this.ayi(d,e)},
ayi(d,e){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$q2=A.k(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:j={}
j.a=j.b=null
x=e?3:4
break
case 3:q=d.h(0,"bank_ref")
if(q==null)q=""
p=new A.ag(new A.bh(q,C.aB,C.an),$.a3())
q=s.c
q.toString
x=5
return A.e(A.c3(null,null,!0,null,new B.b_x(d,p),q,null,!0,!0,y.y),$async$q2)
case 5:if(g!==!0){x=1
break}o=C.p.ai(p.a.a)
j.a=o
if(o.length<3){j=s.c
if(j!=null)A.bo(j,"Type the bank or proof reference",!0)
x=1
break}case 4:q=!e
x=q?6:7
break
case 6:p=new A.ag(new A.bh("Payment not found. Please check and send the proof again.",C.aB,C.an),$.a3())
n=s.c
n.toString
x=8
return A.e(A.c3(null,null,!0,null,new B.b_y(p),n,null,!0,!0,y.y),$async$q2)
case 8:if(g!==!0){x=1
break}j.b=p.a.a
case 7:n=s.c
if(n==null){x=1
break}m=e?"Confirmed: owner open to the end of next month":"Saved: account stays closed"
x=11
return A.e(A.ae(n,new B.b_z(j,d,e),m),$async$q2)
case 11:x=g?9:10
break
case 9:s.nz()
x=q&&s.c!=null?12:13
break
case 12:r=null
u=15
x=18
return A.e(B.a0k(d.h(0,"owner_id")),$async$q2)
case 18:r=g
u=2
x=17
break
case 15:u=14
i=t.pop()
x=17
break
case 14:x=2
break
case 17:q=s.c
if(q==null){x=1
break}n=d.h(0,"profiles")
n=n==null?null:J.w(n,"full_name")
if(n==null)n="The owner"
m=d.h(0,"profiles")
m=m==null?null:J.w(m,"phone")
k=r
j=j.b
if(C.p.ai(j==null?"":j).length===0)j="payment not found"
else{j.toString
j=C.p.ai(j)}x=19
return A.e(B.cq0(q,n,m,k,j),$async$q2)
case 19:case 13:case 10:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$q2,w)},
a2B(d,e,f,g){var x=null,w=y.p
w=A.b([A.ao(A.b([A.bg(e,C.W,x,18),C.cv,A.j(d,x,x,x,x,C.ey,x,x,x)],w),C.A,C.t,C.u,0,x)],w)
if(g!=null)w.push(A.j(g,x,x,x,x,C.ax,x,x,x))
w.push(C.aA)
w.push(M.EX(1.45,f,8,8,180,C.ef,!0))
return new A.J(D.a9n,A.P(w,C.aa,C.t,C.u,0,C.y),x)},
a2A(d,e,f){return this.a2B(d,e,f,null)},
E7(d,e){return this.aPC(d,e)},
aPC(d,e){var x=0,w=A.o(y.H),v=this,u,t,s,r,q
var $async$E7=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:r=e.h(0,"default_pct")
r=A.f(r==null?10:r)
u=new A.ag(new A.bh(r,C.aB,C.an),$.a3())
x=2
return A.e(A.c3(null,null,!0,null,new B.b_H(u),d,null,!0,!0,y.y),$async$E7)
case 2:t=g
r=u.a.a
s=L.u1(A.c4(r,",","."))
q=t===!0
if(q){x=3
break}else g=q
x=4
break
case 3:q=s!=null
if(q){x=5
break}else g=q
x=6
break
case 5:q=d.e!=null
if(q){x=7
break}else g=q
x=8
break
case 7:x=9
return A.e(A.ae(d,new B.b_I(s),"Saved"),$async$E7)
case 9:case 8:case 6:case 4:if(g)v.nz()
return A.m(null,w)}})
return A.n($async$E7,w)},
a8Z(d,e){var x=y.H
return A.dS(new B.b_C(this,e,d),d,!0,null,x).bo(new B.b_D(this),x)},
t(d){var x=this,w=null
x.a.toString
return A.bz(w,w,new A.bj(new B.b0C(x),new B.b0D(x),C.bK,x.d,y.Q),w,w)}}
B.Ic.prototype={
t(d){var x=null,w=A.f3(x,x,x,x,x,x,x,x,x,x,x,D.bZR,C.Eb,x,x,x,x,x,x,x)
return A.cb(A.bg(this.c,x,x,18),A.j(this.d,x,x,x,x,x,x,x,x),this.e,w)}}
B.NF.prototype={
S(){return new B.afu(new A.bK())}}
B.afu.prototype={
t(d){return new A.bj(new B.bde(this),new B.bdf(this),D.b5X,this.e,y.g)}}
B.NH.prototype={
S(){var x=A.b([],y.t)
return new B.afy(x,new A.ag(C.a7,$.a3()))}}
B.afy.prototype={
aj(){this.aB()
this.vj(!0)},
vj(d){return this.aIA(d)},
aHc(){return this.vj(!1)},
aIA(d){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$vj=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.C(new B.bdq(r,d))
u=4
o=r.d
n=r.e
m=r.f
x=7
return A.e(B.arh(m.length===0?null:A.bL(C.i.gaD(m).h(0,"at")),n,o),$async$vj)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.C(new B.bdr(r,q))
s.push(6)
x=5
break
case 4:u=3
k=t.pop()
p=A.ak(k)
if(r.c!=null)r.C(new B.bds(r,p))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.C(new B.bdt(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$vj,w)},
aHb(d){var x=d.h(0,"changes"),w=this.c
w.toString
A.dS(new B.bdp(this,d,x),w,!0,null,y.H)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m="action",l="actor_role",k=A.aP(A.aq(n,C.O,!1,n,!0,C.D,n,A.at(),o.y,n,n,n,n,n,2,A.ar(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.C("Search name or guesthouse"),n,n,n,n,n,n,n,n,n,!0,!0,!1,n,A.bg(C.fc,n,n,n),n,n,n,n,n,n,n,n,n,n,n,n),C.C,!0,n,!0,n,!1,n,C.Q,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new B.bdu(o),n,!1,n,n,!1,n,!0,n,C.L,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.I,n,C.P,n,C.a_h,n,n),1),j=o.d,i=A.b([],y.b)
for(x=D.bmu.gcs(),x=x.gN(x),w=y.d;x.p();){v=x.gF()
i.push(new A.eI(v.a,A.j(v.b,n,n,n,n,n,n,n,n),C.cG,n,w))}x=y.p
x=A.b([D.cax,C.S,A.ao(A.b([k,C.bs,new A.uL(i,j,n,n,new B.bdv(o),n,n,8,n,n,n,n,24,!1,!1,48,n,n,!1,n,n,n,n,C.cG,n,!0,n,n,n,!1,n,y.O)],x),C.A,C.t,C.u,0,n),C.S],x)
k=o.x
if(k!=null)x.push(A.j(A.fv(k),n,n,n,n,C.tu,n,n,n))
k=o.f
if(k.length===0&&!o.r)x.push(G.Ek)
for(j=k.length,i=y.f,u=0;u<k.length;k.length===j||(0,A.G)(k),++u){t=k[u]
if(J.d(t.h(0,m),"delete"))w=C.m2
else w=J.d(t.h(0,m),"insert")?D.acg:C.x5
w=A.bg(w,J.d(t.h(0,m),"delete")?C.a_:C.W,n,n)
v=t.h(0,"summary")
v=A.j(v==null?"":v,n,n,n,n,C.aJ,n,n,n)
s=t.h(0,"actor_name")
s=A.f(s==null?"":s)
r=t.h(0,l)==null?"":" ("+A.f(t.h(0,l))+")"
q=t.h(0,m)
p=D.Sb.h(0,q)
q=p==null?q:p
if(J.d(t.h(0,m),"update")&&i.b(t.h(0,"changes"))){p=i.a(t.h(0,"changes")).gcW()
p=": "+p.aK(p,", ")}else p=""
x.push(new A.c1(n,n,n,C.eH,A.aJ(!1,n,!0,n,!0,n,n,n,!0,n,w,n,n,n,n,n,new B.bdw(o,t),!1,n,n,n,n,n,A.j(s+r+" \xb7 "+q+p+" \xb7 "+A.ci(t.h(0,"at")),n,n,n,n,n,n,n,n),n,v,n,n,n),n))}if(o.r)x.push(C.rD)
if(!o.r&&!o.w&&k.length!==0)x.push(A.fc(G.ZX,new B.bdx(o),n))
return A.bc(x,n,C.aK,n,C.R,!1)}}
B.yz.prototype={
S(){return new B.add()}}
B.add.prototype={
gUj(){return A.ax(A.ah(new A.am(Date.now(),0,!1)),A.an(new A.am(Date.now(),0,!1))-this.d,1,0,0,0,0)},
t(d){var x=null
return A.bz(A.bM(D.aij,x,x,x,x,x,x,x,x,D.c68,x,x),x,new A.bj(new B.b5Z(this),new B.b6_(this),C.bK,new A.dl(this.d,y.a),y.w),x,x)}}
B.xR.prototype={
t(d){var x=null,w=this.c
if(w==null)w="Agreements"
else{w=D.yN.h(0,w)
w.toString}return A.bz(A.bM(D.bdq,x,x,x,x,x,x,x,x,A.j(w,x,x,x,x,x,x,x,x),x,x),x,new A.bj(B.cnp(),new B.apT(this),C.bK,x,y.w),x,x)}}
B.SQ.prototype={
S(){return new B.amx(new A.bK())}}
B.amx.prototype={
a8w(){return this.C(new B.bEC(this))},
DZ(d){return this.aNK(d)},
aNK(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n
var $async$DZ=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:s=A.f(d.h(0,"guest_name"))
r=A.f(d.h(0,"guesthouse"))
q=A.f(d.h(0,"booking_ref"))
p=A.aN(d.h(0,"owed"))
o=A.as(d.h(0,"due_at"))
n=new A.ag(new A.bh("Hello "+s+", you stayed at "+r+" (booking "+q+") and still owe "+p+". Please pay the guesthouse by "+o+". If it is not paid, your name goes on the NamStay unpaid list. NamStay",C.aB,C.an),$.a3())
s=u.c
s.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.bEH(d,n),s,null,!0,!0,y.N),$async$DZ)
case 3:t=f
if(t==null||u.c==null){x=1
break}if(t==="wa")A.no(d.h(0,"guest_phone"),n.a.a)
if(t==="sms")A.bU9(d.h(0,"guest_phone"),n.a.a)
s=u.c
s.toString
x=4
return A.e(A.ae(s,new B.bEI(d,n),"Reminder recorded"),$async$DZ)
case 4:if(f)u.a8w()
case 1:return A.m(v,w)}})
return A.n($async$DZ,w)},
t(d){var x,w,v=this,u=null,t=y.p,s=A.ao(A.b([D.abm,D.ah6],t),C.A,C.t,C.u,0,u),r=A.b([],t)
for(x=0;x<4;++x){w=D.b1n[x]
r.push(A.cR(u,A.j(w.b,u,u,u,u,u,u,u,u),u,new B.bES(v,w),v.d===w.a,u,u))}return A.P(A.b([s,A.bH(C.ac,r,C.ad,0,6),new A.bj(new B.bET(v),new B.bEU(v),C.bK,v.e,y.w)],t),C.aa,C.t,C.u,0,C.y)}}
B.OW.prototype={
S(){return new B.W0(new A.bK())}}
B.W0.prototype={
Ul(d,e,f){return this.C(new B.bl3(this,d,f,e))},
aJp(d){return this.Ul(d,!1,null)},
yz(d,e){return this.Ul(d,!1,e)},
Dw(){return this.C(new B.bl4(this))},
ga8y(){var x=new A.am(Date.now(),0,!1)
return A.ax(A.ah(x),A.an(x)-this.r,1,0,0,0,0)},
Kk(d){return""+A.ah(d)+"-"+C.p.cN(C.o.j(A.an(d)),2,"0")},
CT(){return this.aBc()},
aBc(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$CT=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s={}
r=A.ax(A.ah(new A.am(Date.now(),0,!1)),A.an(new A.am(Date.now(),0,!1))-1,1,0,0,0,0)
q=u.c
q.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.bkW(u,r),q,null,!0,!0,y.k),$async$CT)
case 3:t=e
if(t==null||u.c==null){x=1
break}s.a=0
q=u.c
q.toString
x=4
return A.e(A.ae(q,new B.bkX(s,t),null),$async$CT)
case 4:if(e){q=u.c
if(q!=null){s=s.a
A.bo(q,s===0?"No new commission to invoice for "+u.Kk(t)+".":""+s+" invoice(s) made. The owners were told.",!1)}u.Dw()}case 1:return A.m(v,w)}})
return A.n($async$CT,w)},
DF(d){return this.aL5(d)},
aL5(d){var x=0,w=A.o(y.H),v,u=this,t,s
var $async$DF=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=3
return A.e(B.aqx(d.h(0,"owner_id")).dK(new B.bl1()),$async$DF)
case 3:t=f
s=u.c
if(s==null){x=1
break}x=4
return A.e(A.dS(new B.bl2(u,d,t),s,!0,null,y.H),$async$DF)
case 4:case 1:return A.m(v,w)}})
return A.n($async$DF,w)},
y0(d,e){return this.avi(d,e)},
avi(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$y0=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:s=e?"Invoice "+A.f(d.h(0,"invoice_no"))+" not paid":"Paid in full"
r=new A.ag(new A.bh(s,C.aB,C.an),$.a3())
s=u.c
s.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.bkS(e,d,r),s,null,!0,!0,y.y),$async$y0)
case 3:if(g!==!0||u.c==null){x=1
break}s=u.c
s.toString
t=e?"Blocked \u2014 outstanding payment":"Unblocked"
x=4
return A.e(A.ae(s,new B.bkT(e,d,r),t),$async$y0)
case 4:if(g)u.Dw()
case 1:return A.m(v,w)}})
return A.n($async$y0,w)},
t(d){return new A.bj(new B.blr(this),new B.bls(this),C.bK,this.w,y.Z)}}
B.xj.prototype={
t(d){var x=this,w=null
return A.aW(A.dD(!1,w,!0,new A.J(C.e8,A.P(A.b([O.uW(A.j(x.c,w,w,w,w,A.cK(w,w,x.e,w,w,w,w,w,w,w,w,20,w,w,C.al,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),C.h4),A.j(x.d,w,w,w,w,C.dH,C.aY,w,w)],y.p),C.A,C.cH,C.u,0,C.y),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.bG,w,w,w)}}
B.OX.prototype={
S(){return new B.ah_(new A.bK())}}
B.ah_.prototype={
a9F(){return this.C(new B.blx(this))},
y5(d){return this.awp(d)},
awp(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p
var $async$y5=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.E)
for(t=["holder","bank","account","branch","type","hint","reason"],s=t.length,r=0;r<s;++r){q=t[r]
p.l(0,q,new A.ag(C.a7,$.a3()))}t=u.c
t.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.blv(d,p),t,null,!0,!0,y.y),$async$y5)
case 3:if(f!==!0||u.c==null){x=1
break}t=u.c
t.toString
x=4
return A.e(A.ae(t,new B.blw(p,d),"Saved. All admins were told; owners see it in 24 hours."),$async$y5)
case 4:if(f)u.a9F()
case 1:return A.m(v,w)}})
return A.n($async$y5,w)},
E0(d){return this.aOh(d)},
aOh(d){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$E0=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=new A.ag(C.a7,$.a3())
t=v.c
t.toString
x=5
return A.e(A.c3(null,null,!0,null,new B.blA(u),t,null,!0,!0,y.y),$async$E0)
case 5:x=f===!0?2:4
break
case 2:t=v.c
s=t!=null
if(s){x=6
break}else f=s
x=7
break
case 6:x=8
return A.e(A.ae(t,new B.blB(d,u),"Revoked"),$async$E0)
case 8:case 7:t=f
x=3
break
case 4:t=!1
case 3:if(t)v.a9F()
return A.m(null,w)}})
return A.n($async$E0,w)},
t(d){return new A.bj(B.cno(),new B.blF(this),C.bK,this.d,y.W)}}
B.Rc.prototype={
S(){return new B.ak7(new A.bK())}}
B.ak7.prototype={
t(d){return new A.bj(B.cnq(),new B.bwE(this),C.bK,this.d,y.W)}}
B.M6.prototype={
S(){return new B.ade(new A.bK())}}
B.ade.prototype={
Dw(){return this.C(new B.b64(this))},
aMN(d){return d.h(0,"fixed")!=null?A.aN(d.h(0,"fixed"))+" per booking":A.f(d.h(0,"pct"))+"% per booking"},
E8(d){return this.aPH(d)},
aPH(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$E8=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:r=new A.ag(new A.bh(A.f(d),C.aB,C.an),$.a3())
q=u.c
q.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.b67(r),q,null,!0,!0,y.y),$async$E8)
case 3:t=f
q=r.a.a
s=L.u1(A.c4(q,",","."))
if(t!==!0||s==null||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.e(A.ae(q,new B.b68(s),"General commission saved"),$async$E8)
case 4:if(f)u.Dw()
case 1:return A.m(v,w)}})
return A.n($async$E8,w)},
E9(d){return this.aPJ(d)},
aPJ(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$E9=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:l={}
l.a=J.d(d.h(0,"source"),"guesthouse")&&d.h(0,"fixed")!=null
t=J.d(d.h(0,"source"),"guesthouse")&&d.h(0,"pct")!=null?A.f(d.h(0,"pct")):""
s=$.a3()
r=new A.ag(new A.bh(t,C.aB,C.an),s)
t=J.d(d.h(0,"source"),"guesthouse")&&d.h(0,"fixed")!=null?A.f(d.h(0,"fixed")):""
q=new A.ag(new A.bh(t,C.aB,C.an),s)
t=d.h(0,"note")
if(t==null)t=""
p=new A.ag(new A.bh(t,C.aB,C.an),s)
t=u.c
t.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.b6f(l,u,d,q,r,p),t,null,!0,!0,y.N),$async$E9)
case 3:o=f
if(o==null||u.c==null){x=1
break}l.b=l.c=null
if(o==="save")if(l.a){n=A.dm(C.p.ai(q.a.a),null)
l.b=n
if(n==null){l=u.c
l.toString
v=A.bo(l,"Type the amount in N$.",!0)
x=1
break}}else{t=C.p.ai(r.a.a)
m=L.u1(A.c4(t,",","."))
l.c=m
if(m==null){l=u.c
l.toString
v=A.bo(l,"Type the percentage.",!0)
x=1
break}}t=u.c
t.toString
s=o==="clear"?"Own rate removed":"Commission saved. The owner was told."
x=4
return A.e(A.ae(t,new B.b6g(l,d,p),s),$async$E9)
case 4:if(f)u.Dw()
case 1:return A.m(v,w)}})
return A.n($async$E9,w)},
aL4(d){var x,w=this.c
w.toString
x=A.aK(new B.b63(d),!1,null,y.X)
return A.K(w,!1).ak(x)},
t(d){return new A.bj(new B.b6o(),new B.b6p(this),C.bK,this.d,y.V)}}
B.xS.prototype={
S(){return new B.ac_(new A.bK())}}
B.ac_.prototype={
t(d){var x=null
return A.bz(A.bM(D.b4N,x,x,x,x,x,x,x,x,D.c6p,x,x),x,new A.bj(B.cnn(),new B.b0X(this),C.bK,this.d,y.W),x,x)}}
B.BD.prototype={
S(){return new B.als(new A.bK())}}
B.als.prototype={
t(d){var x=null
return A.bz(A.bM(D.b8I,x,x,x,x,x,x,x,x,D.caf,x,x),x,new A.bj(B.cnz(),new B.bAZ(this),C.bK,this.d,y.W),x,x)}}
B.C0.prototype={
S(){return new B.Te(new A.bK())}}
B.Te.prototype={
Ry(){return this.C(new B.b_n(this))},
Ce(){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$Ce=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=$.a3()
s=new A.ag(C.a7,t)
r=new A.ag(C.a7,t)
t=u.c
t.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.b_g(s,r),t,null,!0,!0,y.y),$async$Ce)
case 3:if(e!==!0||u.c==null){x=1
break}if(C.p.ai(s.a.a).length<3){t=u.c
t.toString
v=A.bo(t,"Type the reason.",!0)
x=1
break}t=u.c
t.toString
x=4
return A.e(A.ae(t,new B.b_h(u,s,r),"Authorized. You can now change the details (valid 7 days, one change)."),$async$Ce)
case 4:if(e)u.Ry()
case 1:return A.m(v,w)}})
return A.n($async$Ce,w)},
y_(d,e){return this.awo(d,e)},
awo(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$y_=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:r=H.c0X(e)
q=u.c
q.toString
x=3
return A.e(A.c3(null,null,!0,null,new B.b_l(e,r),q,null,!0,!0,y.N),$async$y_)
case 3:t=g
if(t==null||u.c==null){x=1
break}x=t!=="remove"?4:6
break
case 4:s=r.ajw()
if(s!=null){q=u.c
q.toString
v=A.bo(q,s,!0)
x=1
break}x=5
break
case 6:q=u.c
q.toString
x=7
return A.e(A.eP(q,"Remove the bank details?","Guests will not see any bank details for this guesthouse.","Remove"),$async$y_)
case 7:if(!g){x=1
break}case 5:q=u.c
if(q==null){x=1
break}x=8
return A.e(A.ae(q,new B.b_m(d,t,r),"Saved. The owner was told."),$async$y_)
case 8:if(g)u.Ry()
case 1:return A.m(v,w)}})
return A.n($async$y_,w)},
t(d){var x=A.aD(d,null,y.m).w
return A.eO(!0,A.cJ(new A.bj(new B.b_r(this),new B.b_s(this,d),C.bK,this.d,y.W),x.a.b*0.85,null),!0,!1,C.a1,!0,!0)}}
var z=a.updateTypes(["aa<u<h,@>?>()","ub(y)","aa<~>()","fZ(y)","~()","xR(y)","EZ(y)","xS(y)","BD(y)","BP(y)","yz(y)","C0(y)","aa<B<u<h,@>>>()"])
B.bcP.prototype={
$0(){this.b.$0()
this.a.x=new A.bK()},
$S:0}
B.bcO.prototype={
$0(){var x=this.a
x.w=this.b
x.d="own"},
$S:0}
B.bcN.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0="client_type",a1="subscription",a2="yyyy-MM-dd",a3=A.b([["Guesthouse","Town","Owner","Phone","Client type","Agreement","Booked with NamStay","Waiting for payment","Paid, coming","Inside now","Left","Stayed","Stayed and paid in full","Did not come / cancelled","Walk-ins","Money paid N$","Still owing N$","Commission earned N$","Commission expected N$","To invoice N$","Invoiced N$"]],y.K)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
t=u.h(0,"guesthouse")
s=u.h(0,"town")
r=u.h(0,"owner_name")
q=u.h(0,"owner_phone")
p=u.h(0,a0)
o=B.bTk(u)
n=u.h(0,"booked")
m=u.h(0,"waiting")
l=u.h(0,"coming")
k=u.h(0,"inside")
j=u.h(0,"left_")
i=u.h(0,"stayed")
h=u.h(0,"stayed_paid")
g=u.h(0,"not_come")
f=u.h(0,"walkins")
e=J.d(u.h(0,a0),a1)?"":u.h(0,"paid_nad")
d=J.d(u.h(0,a0),a1)?"":u.h(0,"owing_nad")
a3.push([t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,u.h(0,"commission"),u.h(0,"expected"),u.h(0,"to_invoice"),u.h(0,"invoiced")])}x=this.b
return Q.j9(H.D2(a3),"NamStay-report-"+A.aV(a2).O(x.a)+"-to-"+A.aV(a2).O(x.b)+".csv","text/csv")},
$S:1}
B.bd4.prototype={
$0(){var x=this.b
return B.aqG(x.a,x.b,this.a.e)},
$S:13}
B.bd5.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q=null,p=this.a,o=C.p.ai(p.r),n=J.d0(e,new B.bcW(p)),m=n.$ti.i("ai<z.E>"),l=A.O(new A.ai(n,new B.bcX(o.toLowerCase()),m),m.i("z.E")),k=new B.bd6(l)
o=A.C("Excel file")
n=y.p
o=A.ao(A.b([D.abl,A.cF(q,q,q,C.iT,q,q,l.length===0?q:new B.bcY(p,l),q,q,q,o,q),D.ah7],n),C.A,C.t,C.u,0,q)
m=A.b([],n)
for(x=0;x<5;++x){w=D.b28[x]
m.push(A.cR(q,new A.p(w.b,q,q,q,q,q),q,new B.bcZ(p,w),p.d===w.a,q,q))}m.push(A.cR(E.Ge,E.Zr,q,new B.bd_(p),p.d==="own",q,q))
m=A.bH(C.ac,m,C.ad,4,6)
v=A.b([],n)
for(x=0;x<2;++x){u=D.b0W[x]
v.push(A.cR(q,new A.p(u.b,q,q,q,q,q),q,new B.bd0(p,u),p.e===u.a,q,q))}v=A.bH(C.ac,v,C.ad,4,6)
t=A.b([],n)
for(x=0;x<4;++x){s=D.b_W[x]
t.push(A.cR(q,new A.p(s.b,q,q,q,q,q),q,new B.bd1(p,s),p.f===s.a,q,q))}r=this.b
n=A.b([o,m,C.aA,v,C.aA,A.bH(C.ac,t,C.ad,4,6),A.aq(q,C.O,!1,q,!0,C.D,q,A.at(),q,q,q,q,q,q,2,A.ar(q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.C("Search guesthouse, owner or town"),q,q,q,q,q,q,q,q,q,!0,!0,!1,q,C.pz,q,q,q,q,q,q,q,q,q,q,q,q),C.C,!0,q,!0,q,!1,q,C.Q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,new B.bd2(p),q,q,q,!1,q,q,!1,q,!0,q,C.L,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.I,q,C.P,q,q,q,q),C.ai,A.j(A.as(r.a)+" \u2192 "+A.as(r.b),q,q,q,q,C.a3,q,q,q),C.aA,A.aW(new A.J(C.av,A.bH(C.ac,A.b([new B.m8(A.f(k.$1("booked")),"Booked",C.bh,q),new B.m8(A.f(k.$1("stayed")),"Stayed",C.bh,q),new B.m8(A.f(k.$1("stayed_paid")),"Paid in full",C.bh,q),new B.m8(A.aN(k.$1("commission")),"Commission earned",C.V,q),new B.m8(A.aN(k.$1("expected")),"Expected",C.aD,q),new B.m8(A.aN(k.$1("to_invoice")),"To invoice",C.a_,q)],n),C.ad,10,18),q),q,C.ak,q,q),C.S],n)
if(l.length===0)n.push(D.aaI)
for(o=l.length,x=0;x<l.length;l.length===o||(0,A.G)(l),++x)n.push(p.auD(d,l[x]))
return A.bc(n,q,C.aK,q,C.R,!1)},
$S:58}
B.bcW.prototype={
$1(d){var x=this.a
return x.f==="all"||J.d(d.h(0,"client_type"),x.f)},
$S:3}
B.bcX.prototype={
$1(d){var x=this.a
return x.length===0||C.p.n((A.f(d.h(0,"guesthouse"))+" "+A.f(d.h(0,"owner_name"))+" "+A.f(d.h(0,"town"))).toLowerCase(),x)},
$S:3}
B.bd6.prototype={
$1(d){return C.i.dz(this.a,0,new B.bd3(d))},
$S:144}
B.bd3.prototype={
$2(d,e){var x=e.h(0,this.a)
return d+C.n.u(A.ac(x==null?0:x))},
$S:47}
B.bcY.prototype={
$0(){return this.a.Jj(this.b)},
$S:0}
B.bcZ.prototype={
$1(d){var x=this.a
return x.Rp(new B.bcV(x,this.b))},
$S:4}
B.bcV.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
B.bd_.prototype={
$1(d){return this.a.KM()},
$S:4}
B.bd0.prototype={
$1(d){var x=this.a
return x.Rp(new B.bcU(x,this.b))},
$S:4}
B.bcU.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
B.bd1.prototype={
$1(d){var x=this.a
return x.C(new B.bcT(x,this.b))},
$S:4}
B.bcT.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.bd2.prototype={
$1(d){var x=this.a
return x.C(new B.bcS(x,d))},
$S:11}
B.bcS.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bcR.prototype={
$0(){var x=this,w=A.aK(new B.bcQ(x.a,x.c,x.d),!1,null,y.z)
return A.K(x.b,!1).ak(w)},
$S:0}
B.bcQ.prototype={
$1(d){var x=this.c
return new B.EZ(this.b,x.a,x.b,this.a.e,null)},
$S:z+6}
B.aCf.prototype={
$0(){var x=this.a
return B.aqF(x.c.h(0,"place_id"),x.d,x.e,x.f)},
$S:13}
B.aCg.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r="status",q="total_nad",p="#,##0",o="commission",n="expected",m="invoice_no",l=this.a,k=J.aH(e),j=y.p,i=A.b([A.j(A.as(l.d)+" \u2192 "+A.as(l.e)+" \xb7 "+B.bTk(l.c),s,s,s,s,C.a3,s,s,s),A.j(""+k.gv(e)+" booking(s) with NamStay",s,s,s,s,C.a9,s,s,s)],j)
if(k.gc5(e))i.push(new A.cO(C.bV,s,s,A.dj(C.iT,D.c2v,new B.aCe(l,d,e),s),s))
i.push(C.S)
if(k.gY(e))i.push(D.ab9)
for(l=k.gN(e),k=y.s;l.p();){x=l.gF()
w=x.h(0,"guest")
w=A.j(A.f(w==null?"Guest":w)+" \xb7 "+A.f(x.h(0,"room")),s,s,s,s,C.a3,s,s,s)
v=B.bY_(x)
if(C.i.n(A.b(["checked_in","checked_out"],k),x.h(0,r)))u=C.V
else u=C.i.n(A.b(["held","paid"],k),x.h(0,r))?C.aD:C.a_
if(C.i.n(A.b(["checked_in","checked_out"],k),x.h(0,r)))t=C.ak
else t=C.i.n(A.b(["held","paid"],k),x.h(0,r))?C.aT:C.b4
t=A.b([A.ao(A.b([new A.cH(1,C.aU,w,s),new A.bs(v,u,t,s)],j),C.A,C.t,C.u,0,s),A.j(A.f(x.h(0,"ref"))+" \xb7 booked "+A.ci(x.h(0,"booked_at"))+" \xb7 "+A.as(x.h(0,"check_in"))+" \u2192 "+A.as(x.h(0,"check_out")),s,s,s,s,C.ax,s,s,s)],j)
if(x.h(0,"came_at")!=null){w=A.ci(x.h(0,"came_at"))
v=x.h(0,"left_at")==null?"":" \xb7 booked out "+A.ci(x.h(0,"left_at"))
t.push(A.j("Booked in "+w+v,s,s,s,s,C.d8,s,s,s))}if(x.h(0,q)==null)w=J.d(x.h(0,"paid_full"),!0)?"Paid in full":"Not fully paid"
else{w=x.h(0,"paid_nad")
v=A.aU(p)
w=v.O(A.ac(w==null?0:w))
v=x.h(0,q)
u=A.aU(p)
w="Paid "+("N$ "+w)+" of "+("N$ "+u.O(A.ac(v==null?0:v)))}t.push(A.j(w,s,s,s,s,s,s,s,s))
w=x.h(0,o)
if(C.n.u(A.ac(w==null?0:w))<=0){w=x.h(0,n)
w=C.n.u(A.ac(w==null?0:w))>0}else w=!0
if(w){w=x.h(0,o)
if(C.n.u(A.ac(w==null?0:w))>0){w=x.h(0,o)
v=A.aU(p)
w=v.O(A.ac(w==null?0:w))
v=x.h(0,m)==null?"not invoiced yet":A.f(x.h(0,m))+" ("+A.f(x.h(0,"invoice_status"))+")"
v="Commission "+("N$ "+w)+" \xb7 "+v
w=v}else{w=x.h(0,n)
v=A.aU(p)
w="Expected commission "+("N$ "+v.O(A.ac(w==null?0:w)))+", if the guest comes and pays"}x=x.h(0,o)
x=C.n.u(A.ac(x==null?0:x))>0?C.V:C.aD
t.push(A.j(w,s,s,s,s,new A.H(!0,x,s,s,s,s,s,C.al,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s))}i.push(new A.c1(s,s,s,C.b1,new A.J(C.av,A.P(t,C.Z,C.t,C.u,0,C.y),s),s))}return A.bc(i,s,C.aK,s,C.R,!1)},
$S:58}
B.aCe.prototype={
$0(){return A.ae(this.b,new B.aCd(this.a,this.c),null)},
$S:0}
B.aCd.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l="yyyy-MM-dd",k=A.b([["Reference","Guest","Room","Booked","Arrival","Departure","Booked in","Booked out","Step","Paid in full","Price N$","Paid N$","Commission N$","Expected N$","Invoice","Invoice status"]],y.K)
for(x=J.bi(this.b);x.p();){w=x.gF()
v=w.h(0,"ref")
u=w.h(0,"guest")
t=w.h(0,"room")
s=A.ci(w.h(0,"booked_at"))
r=w.h(0,"check_in")
q=w.h(0,"check_out")
p=A.ci(w.h(0,"came_at"))
o=A.ci(w.h(0,"left_at"))
n=B.bY_(w)
m=J.d(w.h(0,"paid_full"),!0)?"yes":"no"
k.push([v,u,t,s,r,q,p,o,n,m,w.h(0,"total_nad"),w.h(0,"paid_nad"),w.h(0,"commission"),w.h(0,"expected"),w.h(0,"invoice_no"),w.h(0,"invoice_status")])}x=this.a
return Q.j9(H.D2(k),"NamStay-"+A.f(x.c.h(0,"guesthouse"))+"-"+A.aV(l).O(x.d)+"-to-"+A.aV(l).O(x.e)+".csv","text/csv")},
$S:1}
B.bmZ.prototype={
$0(){var x=0,w=A.o(y.A),v,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A
x=3
return A.e(B.aqR(),$async$$0)
case 3:t=e
x=4
return A.e(B.aqP(),$async$$0)
case 4:s=e
x=5
return A.e(B.a0i(),$async$$0)
case 5:v=new u.br(t,s,e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:902}
B.bn_.prototype={
$3(d,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="overdue_checks",e=a0.a
if(e==null)e=A.E(y.N,y.z)
x=a0.b
if(x==null)x=A.E(y.N,y.z)
w=a0.c
if(w==null)w=A.E(y.N,y.z)
v=x.h(0,"months")
if(v==null)v=[]
u=A.aC(v,!0,y.P)
t=C.i.dz(u,1,new B.bmJ())
s=new B.bn0(d)
v=y.p
r=A.b([new A.fp(A.a_r().dK(new B.bmK()),new B.bmL(d),g,y.n),D.bjX],v)
q=w.h(0,f)
if(J.dA(q==null?0:q,0))r.push(A.aW(A.aJ(!1,g,g,g,!0,g,g,g,!0,g,C.xe,g,g,g,g,g,new B.bmR(s),!1,g,g,g,g,g,D.c86,g,A.j(A.f(w.h(0,f))+" payment proof(s) waiting more than 72 hours",g,g,g,g,C.dm,g,g,g),g,g,g),g,C.b4,g,g))
q=$.de
if((q==null?g:q.kt("revenue"))===!0){q=x.h(0,"this_month")
q=A.j(A.aN(q==null?0:q),g,g,g,g,E.a_r,g,g,g)
p=x.h(0,"last_month")
p=A.aN(p==null?0:p)
o=x.h(0,"this_year")
o=A.aN(o==null?0:o)
n=x.h(0,"total")
r.push(A.aW(new A.J(C.oM,A.P(A.b([D.c9n,q,A.j("Last month "+p+" \xb7 This year "+o+" \xb7 Total "+A.aN(n==null?0:n),g,g,g,g,D.cf7,C.aY,g,g)],v),C.A,C.t,C.u,0,C.y),g),g,C.W,g,g))}if(u.length!==0){q=$.de
q=(q==null?g:q.kt("revenue"))===!0}else q=!1
if(q){q=A.b([],v)
for(p=A.af(u).i("d8<1>"),o=new A.d8(u,p),o=new A.ca(o,o.gv(0),p.i("ca<b_.E>")),p=p.i("b_.E");o.p();){n=o.d
if(n==null)n=p.a(n)
m=A.j(n.h(0,"month"),g,g,g,g,C.ht,g,g,g)
l=C.n.aI(A.ap(n.h(0,"amount"))/t,0.03,1)
k=new A.bd(4,4)
k=A.cS(g,g,C.a2,g,g,new A.cC(C.W,g,g,new A.cV(k,k,k,k),g,g,C.aW),g,12,g,g,g,g,g)
n=n.h(0,"amount")
j=A.aU("#,##0")
q.push(new A.J(T.oJ,A.ao(A.b([new A.di(70,g,m,g),new A.cH(1,C.aU,new A.cO(C.bV,g,g,new A.v1(l,g,C.b_,k,g),g),g),new A.di(90,g,A.j("N$ "+j.O(A.ac(n==null?0:n)),g,g,g,g,C.aJ,C.fS,g,g),g)],v),C.A,C.t,C.u,0,g),g))}r.push(A.aW(new A.J(C.av,A.P(q,C.A,C.t,C.u,0,C.y),g),g,g,C.dQ,g))}r.push(C.ar)
q=e.h(0,"travellers")
q=A.f(q==null?0:q)
p=e.h(0,"owners")
p=A.f(p==null?0:p)
o=e.h(0,"staff")
o=A.f(o==null?0:o)
n=e.h(0,"places")
n=A.f(n==null?0:n)
m=e.h(0,"pending")
m=A.f(m==null?0:m)
l=e.h(0,"rooms")
l=A.f(l==null?0:l)
k=w.h(0,"paying")
k=A.f(k==null?0:k)
j=w.h(0,"in_trial")
j=A.f(j==null?0:j)
i=w.h(0,"paused")
i=A.f(i==null?0:i)
h=w.h(0,"to_check")
r.push(M.EX(1.3,A.b([new B.h3(q,"Guests",new B.bmS(d),g),new B.h3(p,"Owners",new B.bmT(d),g),new B.h3(o,"Receptionists",new B.bmU(d),g),new B.h3(n,"Guesthouses",new B.bmV(s),g),new B.h3(m,"To approve",new B.bmW(s),g),new B.h3(l,"Number of rooms",new B.bmX(s),g),new B.h3(k,"Paying owners",new B.bmY(s),g),new B.h3(j,"In free month",new B.bmM(s),g),new B.h3(i,"Paused",new B.bmN(s),g),new B.h3(A.f(h==null?0:h),"Proofs to check",new B.bmO(s),g)],v),8,8,180,C.ef,!0))
r.push(C.b3)
r.push(D.c9f)
r.push(C.cB)
v=$.de
if((v==null?g:v.kt("places"))===!0)r.push(A.cW(D.FU,D.ZG,new B.bmP(d),g))
return A.mS(A.bc(r,g,C.aK,g,C.R,!1),new B.bmQ(a1))},
$S:903}
B.bmJ.prototype={
$2(d,e){return A.ap(e.h(0,"amount"))>d?A.ap(e.h(0,"amount")):d},
$S:47}
B.bn0.prototype={
$1(d){return A.Mq(this.a).Mi(d)},
$S:24}
B.bmQ.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:v=u.a.$0()
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bmK.prototype={
$1(d){return A.b([],y.Y)},
$S:904}
B.bmL.prototype={
$2(d,e){var x=null,w=e.b
if(w!=null&&J.fm(w)){w=this.a
w=A.aW(A.aJ(!1,D.a9C,!0,x,!0,x,x,x,!0,x,D.afm,x,x,x,x,x,new B.bmH(w),!1,x,x,x,x,x,D.c2s,x,D.c0b,x,A.b3(D.c2E,new B.bmI(w),A.cf(C.a_,x,D.c_h,C.en,x,x,x)),x),x,C.b4,x,x)}else w=C.be
return w},
$S:905}
B.bmI.prototype={
$0(){var x=A.aK(new B.bmC(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmC.prototype={
$1(d){return C.AX},
$S:172}
B.bmH.prototype={
$0(){var x=A.aK(new B.bmD(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmD.prototype={
$1(d){return C.AX},
$S:172}
B.bmR.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bmS.prototype={
$0(){var x=A.aK(new B.bmG(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmG.prototype={
$1(d){return D.a1s},
$S:z+1}
B.bmT.prototype={
$0(){var x=A.aK(new B.bmF(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmF.prototype={
$1(d){return D.a1q},
$S:z+1}
B.bmU.prototype={
$0(){var x=A.aK(new B.bmE(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmE.prototype={
$1(d){return D.a1r},
$S:z+1}
B.bmV.prototype={
$0(){return this.a.$1(1)},
$S:0}
B.bmW.prototype={
$0(){return this.a.$1(1)},
$S:0}
B.bmX.prototype={
$0(){return this.a.$1(1)},
$S:0}
B.bmY.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bmM.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bmN.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bmO.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bmP.prototype={
$0(){return B.Kp(this.a)},
$S:0}
B.bMO.prototype={
$1(d){return new A.dn(new B.bMN(this.a,this.b,this.c),null)},
$S:12}
B.bMN.prototype={
$2(d,e){var x,w,v,u=null,t=A.aD(d,u,y.m).w,s=A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),this.b,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("081 234 5678 or +27\u2026"),u,u,u,u,u,u,u,u,"Owner's phone number",!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.cQ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u),r=A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),this.c,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Name of the guesthouse"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.tm,u,u,u,u),q=this.a,p=q.b,o=A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Town"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),n=A.b([],y.I)
for(x=J.bi(q.a),w=y.c;x.p();){v=x.gF()
n.push(new A.eI(A.ap(v.h(0,"id")),A.j(v.h(0,"name"),u,u,u,u,u,u,u,u),C.cG,u,w))}p=A.uM(o,p,!0,n,u,new B.bMK(q,e),u,y.S)
o=y.p
n=A.b([],o)
for(x=C.mR.gcs(),x=x.gN(x);x.p();){w=x.gF()
n.push(A.cR(u,A.j(w.b,u,u,u,u,u,u,u,u),u,new B.bML(q,e,w),q.c===w.a,u,u))}return new A.J(new A.ab(20,20,20,t.f.d+20),A.dw(A.P(A.b([D.c1c,C.b3,D.c0F,C.ar,s,C.ai,r,C.ai,p,C.ai,A.bH(C.ac,n,C.ad,0,8),C.eh,A.b3(D.c2p,new B.bMM(d),u)],o),C.aa,C.t,C.a4,0,C.y),u,C.C,u,u,u,C.R),u)},
$S:23}
B.bMK.prototype={
$1(d){return this.b.$1(new B.bMJ(this.a,d))},
$S:136}
B.bMJ.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.bML.prototype={
$1(d){return this.b.$1(new B.bMI(this.a,this.c))},
$S:4}
B.bMI.prototype={
$0(){return this.a.c=this.b.a},
$S:0}
B.bMM.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bMP.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=C.p.ai(u.c.a.a)
s=u.a
r=s.b
r.toString
q=s
x=3
return A.e(B.aqD(u.b,t,r,s.c),$async$$0)
case 3:v=q.d=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bMQ.prototype={
$1(d){return new K.fZ(this.a.d,1,null)},
$S:z+3}
B.bfS.prototype={
$1(d){return this.a.C7()},
$S:97}
B.bfL.prototype={
$0(){var x=this.a
x.d=this.b
x.e=null},
$S:0}
B.bfM.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.bfN.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=this.a,o=A.b([A.j("Online now ("+p.length+")",q,q,q,q,C.cK,q,q,q),C.S],y.p)
if(p.length===0)o.push(D.c1K)
for(x=p.length,w=y.N,v=0;v<p.length;p.length===x||(0,A.G)(p),++v){u=p[v]
t=u.h(0,"name")
s=A.j(J.aI(t==null?"":t).length===0?"(no name)":u.h(0,"name"),q,q,q,q,q,q,q,q)
r=A.I(["traveller","Traveller","owner","Owner","manager","Manager","employee","Employee","team","NamStay team"],w,w).h(0,u.h(0,"group"))
o.push(A.aJ(!1,q,!0,q,!0,q,q,q,!0,q,D.afN,q,q,q,q,q,q,!1,q,q,q,q,q,A.j(r==null?"":r,q,q,q,q,q,q,q,q),q,s,q,A.j(A.ci(u.h(0,"last_seen_at")),q,q,q,q,C.ax,q,q,q),q))}return A.bc(o,q,C.vJ,q,C.R,!1)},
$S:906}
B.bfP.prototype={
$2(d,e){return d+this.a.a8x(e.a[0])},
$S:907}
B.bfQ.prototype={
$1(d){var x=this.a
return x.C(new B.bfO(x,this.b))},
$S:4}
B.bfO.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.bfR.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=e.b,m=n>600?(n-30)/4:(n-10)/2
n=y.p
x=A.b([],n)
for(w=this.a,v=0;v<4;++v){u=D.M5[v].a
t=u[3].uq(0.08)
s=new A.bd(12,12)
r=A.bg(u[2],u[3],o,o)
q=w.a8x(u[0])
p=u[3]
x.push(new A.di(m,o,A.cS(o,A.ao(A.b([r,C.ev,new A.cH(1,C.aU,A.P(A.b([A.j(""+q,o,o,o,o,new A.H(!0,p,o,o,o,o,24,C.dg,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),A.j(u[1],o,o,o,o,C.aJ,o,o,o)],n),C.Z,C.t,C.u,0,C.y),o)],n),C.A,C.t,C.u,0,o),C.a2,o,o,new A.cC(t,o,o,new A.cV(s,s,s,s),o,o,C.aW),o,o,o,C.av,o,o,o),o))}return A.bH(C.ac,x,C.ad,10,10)},
$S:908}
B.bpD.prototype={
$0(){return this.a.f=new A.bK()},
$S:0}
B.bpB.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c3x,C.ai,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,300,x,4,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],w),C.Z,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b5(C.aX,x,x,new B.bpz(d),x,x),A.b3(C.fR,new B.bpA(d),x)],w),x,v,x,D.c62)},
$S:7}
B.bpz.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bpA.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bpC.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_nudge_place",A.I(["p_place",x,"p_message",w],y.N,y.z),y.H)},
$S:1}
B.bpt.prototype={
$1(d){var x=null,w=A.j("New owner of "+A.f(this.a.h(0,"name")),x,x,x,x,x,x,x,x),v=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,"New owner's phone number",!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.cQ,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b5(C.aX,x,x,new B.bpr(d),x,x),A.b3(D.caa,new B.bps(d),x)],y.p),x,v,x,w)},
$S:7}
B.bpr.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bps.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bpu.prototype={
$0(){var x=this.a.h(0,"id"),w=$.N().b
w===$&&A.a()
return w.a_("admin_change_owner",A.I(["p_place",x,"p_owner_phone",this.b],y.N,y.z),y.H)},
$S:1}
B.bpx.prototype={
$1(d){var x=null,w=this.a,v=y.p
w=A.P(A.b([A.j("This removes "+A.f(w.h(0,"name"))+" with all its rooms, photos, bookings and history. It cannot be undone. To stop showing it to travellers, use Hide instead.",x,x,x,x,x,x,x,x),C.ar,A.j("Type the name to confirm: "+A.f(w.h(0,"name")),x,x,x,x,C.aJ,x,x,x),C.aA,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],v),C.Z,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b5(C.aX,x,x,new B.bpv(d),x,x),A.b3(D.Zp,new B.bpw(d),A.cf(C.a_,x,x,x,x,x,x))],v),x,w,x,D.c5Y)},
$S:7}
B.bpv.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bpw.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bpy.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_delete_place",A.I(["p_place",x,"p_confirm_name",w],y.N,y.z),y.H)},
$S:1}
B.bpU.prototype={
$1(d){var x=this.a
return x.C(new B.bpL(x,d))},
$S:11}
B.bpL.prototype={
$0(){var x=this.a
x.e=C.p.ai(this.b)
x.f=new A.bK()},
$S:0}
B.bpV.prototype={
$1(d){var x=this.a
return x.C(new B.bpT(x,this.b))},
$S:4}
B.bpT.prototype={
$0(){var x=this.a
x.d=this.b.a
x.f=new A.bK()},
$S:0}
B.bpW.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.e(B.Kp(v.b),$async$$0)
case 2:v.a.nz()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bpX.prototype={
$0(){var x=this.a
return B.aqO(x.d,x.e)},
$S:13}
B.bpY.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=null,m="approved",l="status",k="owner_phone",j="owner_paused",i=y.p,h=A.b([],i),g=J.aH(e)
if(g.gY(e))h.push(E.El)
for(g=g.gN(e),x=this.a,w=y.N,v=y._;g.p();){u=g.gF()
t=A.j(u.h(0,"name"),n,n,n,n,C.bM,n,n,n)
s=A.I(["pending","To approve","approved","Approved","hidden","Hidden","draft","Unfinished"],w,w).h(0,u.h(0,l))
if(s==null)s=u.h(0,l)
r=J.d(u.h(0,l),m)?C.V:C.aD
q=J.d(u.h(0,l),m)?C.ak:C.aT
q=A.ao(A.b([new A.cH(1,C.aU,t,n),new A.bs(s,r,q,n)],i),C.A,C.t,C.u,0,n)
r=C.mR.h(0,u.h(0,"kind"))
t=r==null?"":r
t=A.j(t+" \xb7 "+A.f(u.h(0,"town"))+" \xb7 "+A.f(u.h(0,"rooms"))+" room(s)",n,n,n,n,C.a9,n,n,n)
s=A.f(u.h(0,"owner_name"))
r=u.h(0,k)
r=A.f(r==null?"":r)
p=J.d(u.h(0,j),!0)?" \xb7 subscription paused":""
o=J.d(u.h(0,j),!0)?C.a_:C.aI
t=A.b([q,t,A.j("Owner: "+s+" \xb7 "+r+p,n,n,n,n,new A.H(!0,o,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n)],i)
if(J.d(u.h(0,l),"draft"))t.push(new A.fp(K.L_(u.h(0,"id")),new B.bpI(),n,v))
t.push(C.S)
s=A.b([new B.n5(C.kp,"View",new B.bpJ(d,u),n,n),new B.n5(C.pf,"Edit",new B.bpK(d,u,f),n,n)],i)
if(u.h(0,k)!=null)s.push(new B.n5(C.iL,"Call owner",new B.bpM(u),n,n))
if(!J.d(u.h(0,l),m))s.push(new B.n5(C.ki,"Approve",new B.bpN(d,u,f),C.V,n))
if(J.d(u.h(0,l),m)||J.d(u.h(0,l),"pending"))s.push(new B.n5(C.kq,"Hide",new B.bpO(d,u,f),n,n))
if(J.d(u.h(0,l),"draft"))s.push(new B.n5(E.F9,"Ask owner to finish",new B.bpP(x,u),C.W,n))
r=$.de
if(r==null)r=n
else if(!r.f)if(r.c==="admin"){r=r.r
q=C.i.n(r,"bank")
if(!q)C.i.n(r,"full")
r=q}else r=!1
else r=!0
if(r===!0)s.push(new B.n5(C.iK,"Bank details",new B.bpQ(d,u),n,n))
s.push(new B.n5(C.ps,"Change owner",new B.bpR(x,u),n,n))
s.push(new B.n5(C.pc,"Delete",new B.bpS(x,u),C.a_,n))
t.push(new A.hf(C.ac,6,6,C.ad,s,n))
h.push(new A.c1(n,n,n,C.b1,new A.J(C.av,A.P(t,C.Z,C.t,C.u,0,C.y),n),n))}return A.P(h,C.aa,C.t,C.u,0,C.y)},
$S:103}
B.bpI.prototype={
$2(d,e){var x,w,v=null,u=e.b
if(u==null)u=C.be
else{x=A.cp(4)
w=u.h(0,"percent")
u=new A.J(C.dP,A.ao(A.b([A.aP(A.mp(x,A.aFc(v,v,8,A.ac(w==null?0:w)/100,v),C.bG),1),C.bs,A.j(A.f(u.h(0,"percent"))+"% done",v,v,v,v,C.aJ,v,v,v)],y.p),C.A,C.t,C.u,0,v),v)}return u},
$S:336}
B.bpJ.prototype={
$0(){var x=A.aK(new B.bpH(this.b),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bpH.prototype={
$1(d){return new A.pL(this.a.h(0,"id"),null)},
$S:128}
B.bpK.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A.aK(new B.bpG(v.b),!1,null,y.z)
x=2
return A.e(A.K(v.a,!1).ak(u),$async$$0)
case 2:v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bpG.prototype={
$1(d){return new K.fZ(this.a.h(0,"id"),0,null)},
$S:z+3}
B.bpM.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"owner_phone"),0,null),C.c1)},
$S:0}
B.bpN.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.e(A.ae(v.a,new B.bpF(v.b),"Approved: travellers can now find it"),$async$$0)
case 2:if(e)v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bpF.prototype={
$0(){return K.bPv(this.a.h(0,"id"),"approved")},
$S:1}
B.bpO.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.e(A.ae(v.a,new B.bpE(v.b),"Hidden from travellers"),$async$$0)
case 2:if(e)v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bpE.prototype={
$0(){return K.bPv(this.a.h(0,"id"),"hidden")},
$S:1}
B.bpP.prototype={
$0(){return this.a.DB(this.b)},
$S:0}
B.bpQ.prototype={
$0(){return B.cni(this.a,this.b)},
$S:0}
B.bpR.prototype={
$0(){return this.a.Co(this.b)},
$S:0}
B.bpS.prototype={
$0(){return this.a.C5(this.b)},
$S:0}
B.bnT.prototype={
$0(){return this.a.e=new A.bK()},
$S:0}
B.bnZ.prototype={
$1(d){var x=this.a
return x.C(new B.bnY(x,this.b))},
$S:4}
B.bnY.prototype={
$0(){var x=this.a
x.d=this.b.a
x.e=new A.bK()},
$S:0}
B.bo_.prototype={
$0(){return B.a0l(this.a.d)},
$S:13}
B.bo0.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r="is_superadmin",q="phone",p="phone_country",o="admin_rights",n=J.aH(e),m=n.gv(e),l=this.a,k=l.d==="admin"?"team member(s)":"people",j=y.p
k=A.b([A.j(""+m+" "+k,s,s,s,s,C.a9,s,s,s),C.aA],j)
for(n=n.gN(e),m=y.N,x=this.b;n.p();){w=n.gF()
v=w.h(0,"full_name")
v=A.f(v==null?"":v)
v=A.j(v+(J.d(w.h(0,r),!0)?" \xb7 Super admin":""),s,s,s,s,C.aJ,s,s,s)
u=[]
if(w.h(0,q)!=null)u.push(w.h(0,q))
if(w.h(0,p)!=null)u.push(w.h(0,p))
u.push("joined "+A.as(w.h(0,"created_at")))
if(l.d==="admin"&&!J.d(w.h(0,r),!0)){t=w.h(0,o)
u.push("can: "+(A.aC(t==null?C.aL:t,!0,m).length===0?"only look":C.i.aK(A.aC(w.h(0,o),!0,m),", ")))}u=A.j(C.i.aK(u," \xb7 "),s,s,s,s,s,s,s,s)
t=A.b([],j)
if(w.h(0,q)!=null)t.push(A.cF(s,s,s,D.x6,s,s,new B.bnV(w),s,s,s,s,s))
if(l.d==="admin"&&x&&!J.d(w.h(0,r),!0)&&w.h(0,q)!=null)t.push(A.cF(s,s,s,E.G6,s,s,new B.bnW(d,w,f),s,s,s,"Remove from team",s))
k.push(new A.c1(s,s,s,C.b1,A.aJ(!1,s,s,s,!0,s,s,s,!0,s,s,s,s,s,s,s,new B.bnX(d,w,f),!1,s,s,s,s,s,u,s,v,s,A.ao(t,C.A,C.t,C.a4,0,s),s),s))}return A.P(k,C.aa,C.t,C.u,0,C.y)},
$S:103}
B.bnX.prototype={
$0(){return B.Ks(this.a,this.b,this.c)},
$S:0}
B.bnV.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.bnW.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.a
t=v.b
x=4
return A.e(A.eP(u,"Remove "+A.f(t.h(0,"full_name"))+" from the team?","They will no longer see the management portal.","Remove"),$async$$0)
case 4:s=e
if(s){x=2
break}else e=s
x=3
break
case 2:x=5
return A.e(A.ae(u,new B.bnU(t),"Removed from the team"),$async$$0)
case 5:case 3:if(e)v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bnU.prototype={
$0(){return B.bVY(this.a.h(0,"phone"),!1,null)},
$S:1}
B.apL.prototype={
$1(d){var x,w,v,u=null,t=this.a,s=y.p,r=A.b([A.cF(u,u,u,D.agI,u,u,new B.apK(d,t),u,u,u,"All sections",u)],s),q=A.b([],s)
for(x=0;x<t.length;++x){w=t[x]
q.push(new B.abY(w.a,w.b,x,u))}r=A.bM(r,u,u,new A.AM(new A.J(C.b1,A.Hs(0,D.a2R,!0,C.dR,new A.c0(C.at,y.x),C.dS,C.tk,q),u),C.nh,u),u,u,u,u,u,D.c6w,u,u)
s=A.b([],s)
for(q=t.length,v=0;v<t.length;t.length===q||(0,A.G)(t),++v)s.push(t[v].c)
return A.bz(r,u,A.ww(s),u,u)},
$S:153}
B.apK.prototype={
$0(){var x=this.a
return A.dS(new B.apJ(this.b,x),x,!1,!0,y.H)},
$S:0}
B.apJ.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=null,o=y.p,n=A.b([],o)
for(x=this.a,w=this.b,v=y.U,u=0;u<x.length;++u){t=w.al(v)
t=(t==null?p:t.f).d===u?C.jX:D.a6R
s=new A.bd(14,14)
r=new A.bd(14,14)
q=x[u]
n.push(new A.zQ(A.dD(!1,new A.cV(r,r,r,r),!0,A.P(A.b([A.bg(q.a,C.W,p,26),C.aA,A.j(q.b,p,p,p,p,E.a_t,C.aY,p,p)],o),C.A,C.cH,C.u,0,C.y),p,!0,p,p,p,p,p,p,p,p,p,p,p,new B.apI(d,w,u),p,p,p,p,p,p,p),C.bT,!1,0,t,p,p,p,p,!0,C.a2,C.aq,new A.cV(s,s,s,s),p))}return A.eO(!0,new A.J(D.a9B,A.aBT(1.25,n,3,8,8,p,!0),p),!0,!1,C.a1,!0,!0)},
$S:43}
B.apI.prototype={
$0(){A.K(this.a,!1).U(null)
A.Mq(this.b).Mi(this.c)},
$S:0}
B.b0E.prototype={
$2(d,e){var x=null,w=this.a,v=this.b.d===w.e,u=v?C.W:C.M,t=A.cp(99),s=A.atu(v?C.W:D.a6j,1),r=v?C.M:C.W
r=A.bg(w.c,r,x,18)
return A.cS(x,A.ao(A.b([r,C.cv,A.j(w.d,x,x,x,x,A.cK(x,x,v?C.M:C.bh,x,x,x,x,x,x,x,x,13.5,x,x,C.br,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),C.A,C.t,C.a4,0,x),C.a2,x,x,new A.cC(u,x,s,t,x,x,C.aW),x,38,x,C.en,x,x,x)},
$S:909}
B.bx2.prototype={
$0(){return B.a_o(this.a)},
$S:0}
B.bx3.prototype={
$0(){var x=A.aK(new B.bx1(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bx1.prototype={
$1(d){return D.a1y},
$S:z+7}
B.bx4.prototype={
$0(){var x=A.aK(new B.bx0(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bx0.prototype={
$1(d){return D.cb7},
$S:z+8}
B.bx5.prototype={
$0(){var x=A.aK(new B.bx_(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bx_.prototype={
$1(d){return D.chU},
$S:z+9}
B.bx6.prototype={
$0(){return A.Mq(this.a).Mi(2)},
$S:0}
B.apO.prototype={
$0(){return B.a0l(this.a.c)},
$S:13}
B.apP.prototype={
$3(d,e,f){var x,w,v,u,t,s,r=null,q="full_name",p="phone",o="phone_country",n=J.aH(e)
if(n.gY(e))return new A.cr(E.Fx,"No "+this.a.d.toLowerCase()+" yet.",r,r)
x=A.b([new A.J(D.aah,A.j(""+n.gv(e)+" "+this.a.d.toLowerCase(),r,r,r,r,C.a9,r,r,r),r)],y.p)
for(n=n.gN(e);n.p();){w=n.gF()
v=w.h(0,q)
u=A.fU(C.ak,A.j(A.aF(v==null?"?":v).length===0?"?":A.aF(w.h(0,q))[0].toUpperCase(),r,r,r,r,C.hu,r,r,r),r)
t=w.h(0,q)
v=A.j(t==null?"":t,r,r,r,r,C.aJ,r,r,r)
t=[]
if(w.h(0,p)!=null)t.push(w.h(0,p))
if(w.h(0,o)!=null)t.push(w.h(0,o))
t.push("joined "+A.as(w.h(0,"created_at")))
t=A.j(C.i.aK(t," \xb7 "),r,r,r,r,r,r,r,r)
s=w.h(0,p)==null?r:A.cF(r,r,r,D.x6,r,r,new B.apM(w),r,r,r,r,r)
x.push(new A.c1(r,r,r,C.b1,A.aJ(!1,r,r,r,!0,r,r,r,!0,r,u,r,r,r,r,r,new B.apN(d,w,f),!1,r,r,r,r,r,t,r,v,r,s,r),r))}return A.bc(x,r,C.av,r,C.R,!1)},
$S:75}
B.apN.prototype={
$0(){return B.Ks(this.a,this.b,this.c)},
$S:0}
B.apM.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.bCH.prototype={
$1(d){var x=null,w=A.aD(d,x,y.m).w,v=A.j(this.a.h(0,"name"),x,x,x,x,C.bO,x,x,x),u=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("About this town"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,600,x,4,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),t=A.C("Things to see")
return new A.J(new A.ab(20,20,20,w.f.d+20),A.P(A.b([v,C.ar,u,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.c,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Separate with ;  e.g. Museum; Dam; Market"),x,x,x,x,x,x,x,x,x,x,x,x,x,t,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,600,x,3,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),C.ar,A.b3(C.ch,new B.bCF(d),x)],y.p),C.aa,C.t,C.a4,0,C.y),x)},
$S:138}
B.bCF.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bCG.prototype={
$1(d){var x=C.p.ai(d)
return x.length===0?null:x},
$S:381}
B.bCI.prototype={
$0(){var x,w,v=this,u=A.ap(v.a.h(0,"id")),t=v.b,s=t.$1(v.c.a.a)
t=t.$1(v.d.a.a)
x=$.N().b
x===$&&A.a()
w=y.z
return x.bh("towns").d0(A.I(["about",s,"sights",t],w,w)).bF("id",u)},
$S:1}
B.bCJ.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bCL.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r=A.b([],y.p)
for(x=J.bi(e),w=this.a;x.p();){v=x.gF()
u=A.j(v.h(0,"name"),s,s,s,s,C.a3,s,s,s)
t=v.h(0,"about")
r.push(new A.c1(s,s,s,C.b1,A.aJ(!1,s,s,s,!0,s,s,s,!0,s,s,s,s,s,s,s,new B.bCK(w,v),!1,s,s,s,s,s,A.j(J.aI(t==null?"No information yet":t),2,C.bk,s,s,s,s,s,s),s,u,s,I.iU,s),s))}return A.bc(r,s,C.av,s,C.R,!1)},
$S:58}
B.bCK.prototype={
$0(){return this.a.C6(this.b)},
$S:0}
B.b_E.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b_N.prototype={
$0(){var x=this.a
x.e=this.b
x.d=new A.bK()},
$S:0}
B.b_L.prototype={
$1(d){var x=null,w=this.a,v=A.aq(x,C.O,!0,x,!0,C.D,x,A.at(),w,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("per owner per month"),x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,"N$ ",x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.b8,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,C.jo,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b5(C.aX,x,x,new B.b_J(d),x,x),A.b3(C.ch,new B.b_K(d,w),A.cf(x,x,C.dl,x,x,x,x))],y.p),x,v,x,D.c5b)},
$S:7}
B.b_J.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.b_K.prototype={
$0(){var x=this.b.a.a
A.K(this.a,!1).U(x)
return null},
$S:0}
B.b_M.prototype={
$0(){var x,w,v=this.a,u=$.N().b
u===$&&A.a()
u=u.bh("app_settings")
v=v==null?null:C.o.j(v)
x=y.N
v=A.I(["key","subscription_fee_nad","value",v],x,y.u)
w=u.a
x=A.d3(w.b,x,x)
x.l(0,"Prefer","resolution=merge-duplicates")
return A.ii(u.Cu(v,x,C.p7,w.a),A.v(u).i("pP.T"))},
$S:1}
B.b0_.prototype={
$1(d){var x=this
return new A.dn(new B.b_Z(x.a,x.b,x.c,x.d,x.e),null)},
$S:12}
B.b_Z.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=A.j("Payment received from "+A.f(u.b.h(0,"name")),t,t,t,t,t,t,t,t),r=A.aq(t,C.O,!1,t,!0,C.D,t,A.at(),u.c,t,t,t,t,t,2,A.ar(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.C("Amount"),!0,!0,!1,t,t,t,t,t,"N$ ",t,t,t,t,t,t,t,t),C.C,!0,t,!0,t,!1,t,C.Q,t,t,t,t,C.b8,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.P,t,t,t,t),q=y.p,p=A.b([],q)
for(x=u.a,w=0;w<3;++w){v=D.bhP[w]
p.push(A.cR(t,A.j(v.b,t,t,t,t,t,t,t,t),t,new B.b_W(x,e,v),x.a===v.a,t,t))}p=A.bH(C.ac,p,C.ad,0,6)
x=x.a==="cash"?"Receipt number (needed)":"Bank / e-wallet reference (needed)"
x=A.dw(A.P(A.b([D.c9V,C.ai,r,C.S,p,A.aq(t,C.O,!1,t,!0,C.D,t,A.at(),u.d,t,t,t,t,t,2,A.ar(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.C("So the money can be traced in the bank later"),t,t,t,t,t,t,t,t,t,t,t,t,t,x,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.C,!0,t,!0,t,!1,t,C.Q,t,t,t,t,t,t,80,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.P,t,t,t,t),A.aq(t,C.O,!1,t,!0,C.D,t,A.at(),u.e,t,t,t,t,t,2,A.ar(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.C("Note (optional)"),!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.C,!0,t,!0,t,!1,t,C.Q,t,t,t,t,t,t,300,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.P,t,t,t,t)],q),C.Z,C.t,C.a4,0,C.y),t,C.C,t,t,t,C.R)
return A.cm(A.b([A.b5(C.aX,t,t,new B.b_X(d),t,t),A.b3(D.Zm,new B.b_Y(d),t)],q),t,x,t,s)},
$S:28}
B.b_W.prototype={
$1(d){return this.b.$1(new B.b_V(this.a,this.c))},
$S:4}
B.b_V.prototype={
$0(){return this.a.a=this.b.a},
$S:0}
B.b_X.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_Y.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b00.prototype={
$0(){var x=this,w=x.b.h(0,"owner_id"),v=x.a.a,u=x.d.a.a,t=C.p.ai(x.e.a.a),s=y.N,r=y.z
return H.Ds("admin_unblock_owner",A.I(["p_owner",w,"p_amount",x.c,"p_method",v,"p_note",u],s,r),A.I(["p_ref",t],s,r))},
$S:1}
B.b_T.prototype={
$1(d){var x=this
return new A.dn(new B.b_S(x.a,x.b,x.c,x.d),null)},
$S:12}
B.b_S.prototype={
$2(d,e){var x,w,v,u,t=this,s=null,r=t.b,q=A.j(r?"Extend the free trial":"Say no",s,s,s,s,s,s,s,s),p=t.c,o=y.p,n=A.b([A.j("Reason: "+A.f(p.h(0,"reason")),s,s,s,s,U.a_s,s,s,s),C.ai],o)
if(r){x=A.b([],o)
for(p=A.du([7,14,30,A.ap(p.h(0,"days"))],y.S),p=A.dc(p,p.r,p.$ti.c),w=t.a,v=p.$ti.c;p.p();){u=p.d
if(u==null)u=v.a(u)
x.push(A.cR(s,A.j(A.f(u)+" days",s,s,s,s,s,s,s,s),s,new B.b_P(w,e,u),w.a===u,s,s))}n.push(A.bH(C.ac,x,C.ad,0,6))}n.push(A.aq(s,C.O,!1,s,!0,C.D,s,A.at(),t.d,s,s,s,s,s,2,A.ar(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r?"Message to the owner (optional)":"Why not? (the owner sees it)",!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),C.C,!0,s,!0,s,!1,s,C.Q,s,s,s,s,s,s,300,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.L,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.I,s,C.P,s,s,s,s))
p=A.dw(A.P(n,C.Z,C.t,C.a4,0,C.y),s,C.C,s,s,s,C.R)
n=A.b5(C.aX,s,s,new B.b_Q(d),s,s)
return A.cm(A.b([n,A.b3(A.j(r?"Extend":"Send",s,s,s,s,s,s,s,s),new B.b_R(d),s)],o),s,p,s,q)},
$S:28}
B.b_P.prototype={
$1(d){return this.b.$1(new B.b_O(this.a,this.c))},
$S:4}
B.b_O.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.b_Q.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_R.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_U.prototype={
$0(){var x=this,w=x.b.h(0,"id"),v=x.a.a,u=x.d.a.a,t=$.N().b
t===$&&A.a()
return t.a_("decide_trial_extension",A.I(["p_req",w,"p_approve",x.c,"p_days",v,"p_note",u],y.N,y.z),y.H)},
$S:1}
B.b_x.prototype={
$1(d){var x=null,w=this.a.h(0,"amount_nad"),v=y.p
w=A.P(A.b([A.j("Amount: "+A.aN(w==null?0:w),x,x,x,x,C.a3,x,x,x),D.c8i,C.S,A.aq(x,C.O,!0,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Bank / proof reference (needed)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,80,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],v),C.Z,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b5(C.aX,x,x,new B.b_v(d),x,x),A.b3(F.ZO,new B.b_w(d),x)],v),x,w,x,F.th)},
$S:7}
B.b_v.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_w.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_y.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c3K,C.S,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,3,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],w),C.A,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b5(C.aX,x,x,new B.b_t(d),x,x),A.b3(C.fR,new B.b_u(d),x)],w),x,v,x,D.c9t)},
$S:7}
B.b_t.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_u.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_z.prototype={
$0(){var x,w,v=this.b.h(0,"id"),u=this.a,t=u.b
u=u.a
x=y.N
w=y.z
return H.Ds("decide_subscription_payment",A.I(["p_payment",v,"p_approve",this.c,"p_note",t],x,w),A.I(["p_ref",u],x,w))},
$S:1}
B.b_H.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,"%",x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.b8,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b5(C.aX,x,x,new B.b_F(d),x,x),A.b3(C.ch,new B.b_G(d),x)],y.p),x,w,x,D.c6_)},
$S:7}
B.b_F.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_G.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_I.prototype={
$0(){var x=$.N().b
x===$&&A.a()
return x.a_("set_default_commission",A.I(["p_pct",this.a],y.N,y.z),y.H)},
$S:1}
B.b_C.prototype={
$1(d){return A.bXn(new B.b_B(this.a,this.b,d,this.c),!1,0.85,1)},
$S:353}
B.b_B.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=A.f(v.h(0,"name")),t=v.h(0,"phone")
return A.bc(A.b([A.j(u+" \xb7 "+A.f(t==null?"":t),w,w,w,w,C.cK,w,w,w),C.S,new H.Dn(v.h(0,"owner_id"),w),A.cb(C.xa,D.c2N,new B.b_A(x.a,x.c,x.d,v),w)],y.p),e,C.aK,w,C.R,!1)},
$S:910}
B.b_A.prototype={
$0(){var x,w=this
A.K(w.b,!1).U(null)
x=w.d
B.Ks(w.c,A.I(["id",x.h(0,"owner_id"),"full_name",x.h(0,"name"),"phone",x.h(0,"phone"),"role","owner"],y.N,y.z),w.a.gauE())},
$S:0}
B.b_D.prototype={
$1(d){return this.a.nz()},
$S:387}
B.b0C.prototype={
$0(){var x=0,w=A.o(y.F),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=3
return A.e(B.a0i(),$async$$0)
case 3:s=e
x=4
return A.e(B.as6(),$async$$0)
case 4:r=e
x=5
return A.e(B.aqS(u.a.e),$async$$0)
case 5:q=e
p=$.de
x=(p==null?null:p.kt("subscriptions"))===!0?6:8
break
case 6:x=9
return A.e(B.aqU(),$async$$0)
case 9:x=7
break
case 8:e=A.b([],y.t)
case 7:p=e
t=$.de
o=A
n=s
m=r
l=q
k=p
x=(t==null?null:t.kt("subscriptions"))===!0?10:12
break
case 10:x=13
return A.e(B.a0h(),$async$$0)
case 13:x=11
break
case 12:e=null
case 11:v=new o.WR([n,m,l,k,e])
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:911}
B.b0D.prototype={
$3(b5,b6,b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="paused",a2="to_agree",a3="overdue_checks",a4="profiles",a5="phone",a6="created_at",a7="amount_nad",a8="bank_ref",a9="on_commission",b0="due_this_month",b1="proposal",b2="extended_days",b3=b6.a,b4=b3[0]
if(b4==null)b4=A.E(y.N,y.z)
x=b3[3]
w=b3[4]
if(w==null)w=A.E(y.N,y.z)
v=$.de
u=(v==null?a0:v.kt("subscriptions"))===!0
v=this.a
t=C.p.ai(v.f)
s=v.e==="commission"?b3[2]:J.d0(b3[2],new B.b06())
t=J.d0(s,new B.b07(t.toLowerCase()))
r=A.O(t,t.$ti.i("z.E"))
q=A.hg(b4.h(0,"fee"))
t=b4.h(0,"expected_this_month")
p=A.ap(t==null?0:t)
t=J.cl(b3[1])
s=J.aH(x)
o=s.gv(x)
n=b4.h(0,a1)
n=A.ap(n==null?0:n)
m=w.h(0,a2)
l=t+o+n+A.ap(m==null?0:m)
t=q==null
o=t?"Monthly subscription fee: not set yet":"Monthly subscription fee: "+A.aN(q)
o=A.j(o,a0,a0,a0,a0,A.cK(a0,a0,t?C.a_:C.bh,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,C.al,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0)
n=A.j(u?"Per owner per month. Tap to change.":"Only team members with the Subscriptions right can change it",a0,a0,a0,a0,a0,a0,a0,a0)
m=u?I.iU:a0
k=y.p
m=A.b([A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.Gl,a0,a0,a0,a0,a0,u?new B.b08(v,q):a0,!1,a0,a0,a0,a0,a0,n,a0,o,a0,m,a0)],k)
if(u){o=w.h(0,"default_pct")
C.i.H(m,A.b([C.DV,A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.FZ,a0,a0,a0,a0,a0,new B.b0j(v,b5,w),!1,a0,a0,a0,a0,a0,D.c2m,a0,A.j("Commission for new owners: "+A.f(o==null?10:o)+"%",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,I.iU,a0)],k))}o=A.b([A.aW(A.P(m,C.A,C.t,C.u,0,C.y),a0,a0,a0,a0)],k)
if(l<=0){n=b4.h(0,a3)
n=J.dA(n==null?0:n,0)}else n=!0
if(n){n=A.b([C.S,new A.c8("Needs your action ("+l+")",a0,a0)],k)
m=b4.h(0,a3)
if(J.dA(m==null?0:m,0))n.push(A.aW(A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,C.xe,a0,a0,a0,a0,a0,a0,!1,a0,a0,a0,a0,a0,D.c7G,a0,A.j(A.f(b4.h(0,a3))+" proof(s) waiting more than 72 hours",a0,a0,a0,a0,C.dm,a0,a0,a0),a0,a0,a0),a0,C.b4,a0,a0))
for(b3=J.bi(b3[1]);b3.p();){m=b3.gF()
j=m.h(0,a4)
j=j==null?a0:J.w(j,"full_name")
j=A.f(j==null?"":j)
i=m.h(0,a4)
i=i==null?a0:J.w(i,a5)
j=A.j("Proof of payment \xb7 "+j+" \xb7 "+A.f(i==null?"":i),a0,a0,a0,a0,C.a3,a0,a0,a0)
i=A.ci(m.h(0,a6))
if(m.h(0,a7)==null)h=""
else{h=m.h(0,a7)
g=A.aU("#,##0")
h=" \xb7 fee "+("N$ "+g.O(A.ac(h==null?0:h)))}g=m.h(0,a8)==null?"":" \xb7 ref "+A.f(m.h(0,a8))
n.push(new A.c1(C.aT,a0,a0,C.b1,new A.J(C.av,A.P(A.b([j,A.j("Sent "+i+h+g,a0,a0,a0,a0,C.a9,a0,a0,a0),C.S,new A.hf(C.ac,8,8,C.ad,A.b([A.cb(E.FQ,E.ZP,new B.b0u(m,b5),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,C.dl,a0,a0,a0,a0,a0,a0,a0,a0)),A.b3(F.th,new B.b0w(v,m),A.cf(C.V,a0,C.jl,a0,a0,a0,a0)),A.fc(E.a__,new B.b0x(v,m),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,C.a_,a0,C.dl,a0,a0,a0,a0,a0,a0,a0,a0))],k),a0)],k),C.Z,C.t,C.u,0,C.y),a0),a0))}for(b3=s.gN(x);b3.p();){s=b3.gF()
m=A.f(s.h(0,"name"))
j=s.h(0,a5)
m=A.j("Longer free trial \xb7 "+m+" \xb7 "+A.f(j==null?"":j)+" \xb7 asks "+A.f(s.h(0,"days"))+" days",a0,a0,a0,a0,C.a3,a0,a0,a0)
j=A.j("Trial ends "+A.as(s.h(0,"trial_ends"))+" \xb7 asked "+A.ci(s.h(0,a6)),a0,a0,a0,a0,C.a9,a0,a0,a0)
i=A.j("Reason: "+A.f(s.h(0,"reason")),a0,a0,a0,a0,a0,a0,a0,a0)
h=A.b([A.b3(D.c6J,new B.b0y(v,s),A.cf(C.V,a0,C.jl,a0,a0,a0,a0)),A.fc(P.nl,new B.b0z(v,s),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,C.a_,a0,C.dl,a0,a0,a0,a0,a0,a0,a0,a0))],k)
if(s.h(0,a5)!=null)h.push(A.cb(N.fG,C.e_,new B.b0A(s),a0))
n.push(new A.c1(C.aT,a0,a0,C.b1,new A.J(C.av,A.P(A.b([m,j,C.b3,i,C.S,new A.hf(C.ac,8,8,C.ad,h,a0)],k),C.Z,C.t,C.u,0,C.y),a0),a0))}b3=b4.h(0,a1)
if(J.dA(b3==null?0:b3,0))n.push(A.aW(A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.afW,a0,a0,a0,a0,a0,new B.b0B(v),!1,a0,a0,a0,a0,a0,D.c3f,a0,A.j(A.f(b4.h(0,a1))+" owner(s) blocked: not paid",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,C.bz,a0),a0,C.b4,a0,a0))
b3=w.h(0,a2)
if(J.dA(b3==null?0:b3,0))n.push(A.aW(A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.afp,a0,a0,a0,a0,a0,new B.b09(v),!1,a0,a0,a0,a0,a0,D.c9c,a0,A.j(A.f(w.h(0,a2))+" agreement(s) waiting",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,C.bz,a0),a0,C.aT,a0,a0))
C.i.H(o,n)}b3=t?"-":A.aN(p*q)
t=b4.h(0,"received_this_month")
t=A.aN(t==null?0:t)
s=b4.h(0,"to_check")
o.push(v.a2A("Money from subscriptions this month",C.dU,A.b([new B.h3(""+p,"Owners to pay this month",new B.b0a(v),a0),new B.h3(b3,"Expected",new B.b0b(v,q),a0),new B.h3(t,"Received this month",new B.b0c(v),a0),new B.h3(A.f(s==null?0:s),"Proofs to check",new B.b0d(v),a0)],k)))
b3=b4.h(0,"owners")
b3=A.f(b3==null?0:b3)
t=b4.h(0,"in_trial")
t=A.f(t==null?0:t)
s=b4.h(0,"paying")
s=A.f(s==null?0:s)
n=b4.h(0,a1)
n=A.f(n==null?0:n)
m=b4.h(0,"extended")
o.push(v.a2A("Subscription owners",G.ph,A.b([new B.h3(b3,"All owners",new B.b0e(v),a0),new B.h3(t,"In free month",new B.b0f(v),a0),new B.h3(s,"Paying",new B.b0g(v),a0),new B.h3(n,"Blocked (not paid)",new B.b0h(v),a0),new B.h3(A.f(m==null?0:m),"Free trial extended",new B.b0i(v),a0)],k)))
b3=w.h(0,"no_agreement")
b3=A.f(b3==null?0:b3)
t=w.h(0,a2)
t=A.f(t==null?0:t)
s=b4.h(0,"trial_requests")
o.push(v.a2B("Not decided yet",E.wN,A.b([new B.h3(b3,"No agreement yet",new B.b0k(b5),a0),new B.h3(t,"Agreements to accept",new B.b0l(v),a0),new B.h3(A.f(s==null?0:s),"Ask for a longer trial",new B.b0m(v),a0)],k),"No commission and no fee is charged until an agreement is accepted."))
o.push(C.ar)
b3=w.h(0,a9)
b3=A.f(b3==null?0:b3)
t=w.h(0,"commission_this_month")
o.push(A.aW(A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.aeS,a0,a0,a0,a0,a0,new B.b0n(b5),!1,a0,a0,a0,a0,a0,D.c1G,a0,A.j("Commission owners: "+b3+" \xb7 "+A.aN(t==null?0:t)+" this month",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,C.bz,a0),a0,C.ak,a0,a0))
b3=w.h(0,a9)
b3=A.f(b3==null?0:b3)
t=w.h(0,"on_subscription")
o.push(new A.cO(C.bV,a0,a0,A.dj(E.G_,A.j("All agreements ("+b3+" commission / "+A.f(t==null?0:t)+" subscription)",a0,a0,a0,a0,a0,a0,a0,a0),new B.b0o(b5),a0),a0))
o.push(D.bXe)
b3=A.bg(C.fc,a0,a0,a0)
o.push(A.aq(a0,C.O,!1,a0,!0,C.D,a0,A.at(),a0,a0,a0,a0,a0,a0,2,A.ar(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.C("Search name or phone"),a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,!0,!1,a0,b3,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.C,!0,a0,!0,a0,!1,a0,C.Q,a0,a0,a0,a0,a0,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.b0p(v),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.I,a0,C.P,a0,a0,a0,a0))
o.push(C.S)
b3=A.b([],k)
for(f=0;f<8;++f){e=D.b1T[f]
b3.push(new A.J(C.fA,A.cR(a0,A.j(e.b,a0,a0,a0,a0,a0,a0,a0,a0),a0,new B.b0q(v,e),v.e===e.a,a0,a0),a0))}o.push(A.dw(A.ao(b3,C.A,C.t,C.u,0,a0),a0,C.C,a0,a0,a0,C.bq))
o.push(C.aA)
o.push(A.j(A.f(D.bma.h(0,v.e))+": "+r.length,a0,a0,a0,a0,C.a9,a0,a0,a0))
if(r.length===0)o.push(D.bOz)
for(b3=r.length,f=0;f<r.length;r.length===b3||(0,A.G)(r),++f){d=r[f]
t=A.b([A.ao(A.b([new A.cH(1,C.aU,A.j(A.f(d.h(0,"name"))+" \xb7 "+A.f(d.h(0,"places"))+" place(s)",a0,a0,a0,a0,C.ey,a0,a0,a0),a0),v.aQu(d)],k),C.A,C.t,C.u,0,a0)],k)
if(d.h(0,a5)!=null)t.push(A.j(A.f(d.h(0,a5)),a0,a0,a0,a0,C.a9,a0,a0,a0))
t.push(C.b3)
t.push(A.j(v.aQw(d),a0,a0,a0,a0,V.AF,a0,a0,a0))
s=J.d(d.h(0,"agreed"),!0)?"Plan: "+H.bO9(d):"Agreement not accepted yet"
n=J.d(d.h(0,"agreed"),!0)?C.bh:C.aD
t.push(A.j(s,a0,a0,a0,a0,new A.H(!0,n,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0))
if(d.h(0,b0)!=null&&J.dA(d.h(0,b0),0)){s=d.h(0,b0)
n=A.aU("#,##0")
t.push(A.j("To pay this month: "+("N$ "+n.O(A.ac(s==null?0:s))),a0,a0,a0,a0,a0,a0,a0,a0))}if(d.h(0,b1)!=null)t.push(A.j(J.d(J.w(d.h(0,b1),"by"),"owner")?"Owner proposes: "+H.bO9(d.h(0,b1))+" (answer it)":"Waiting for the owner to accept",a0,a0,a0,a0,C.fV,a0,a0,a0))
s=d.h(0,b2)
if(J.dA(s==null?0:s,0))t.push(A.j("Free trial extended by "+A.f(d.h(0,b2))+" days",a0,a0,a0,a0,a0,a0,a0,a0))
if(J.d(d.h(0,"trial_asked"),!0))t.push(D.c1L)
t.push(C.aA)
s=A.b([],k)
if(J.d(d.h(0,a1),!0)&&u)s.push(A.cW(D.aeK,D.c4k,new B.b0r(v,d,q),A.cf(C.V,a0,D.A7,a0,a0,a0,a0)))
if(d.h(0,a5)!=null)s.push(A.cb(N.fG,C.e_,new B.b0s(d),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.A7,a0,a0,a0,a0,a0,a0,a0,a0)))
s.push(A.cb(D.aes,D.c65,new B.b0t(v,b5,d),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.A7,a0,a0,a0,a0,a0,a0,a0,a0)))
t.push(new A.hf(C.ac,6,6,C.ad,s,a0))
o.push(new A.c1(a0,a0,a0,C.b1,A.dD(!1,a0,!0,new A.J(C.av,A.P(t,C.Z,C.t,C.u,0,C.y),a0),a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,new B.b0v(v,b5,d),a0,a0,a0,a0,a0,a0,a0),a0))}o.push(C.S)
o.push(D.abw)
return A.bc(o,a0,C.aK,a0,C.R,!1)},
$S:912}
B.b06.prototype={
$1(d){return!(J.d(d.h(0,"plan"),"commission")&&J.d(d.h(0,"agreed"),!0))},
$S:3}
B.b07.prototype={
$1(d){var x=this.a
return x.length===0||C.p.n((A.f(d.h(0,"name"))+" "+A.f(d.h(0,"phone"))).toLowerCase(),x)},
$S:3}
B.b08.prototype={
$0(){return this.a.yY(this.b)},
$S:0}
B.b0j.prototype={
$0(){return this.a.E7(this.b,this.c)},
$S:0}
B.b0u.prototype={
$0(){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a.h(0,"proof_path")
o=$.N().b
o===$&&A.a()
o=o.ay
o===$&&A.a()
x=7
return A.e(o.bh("subscription-proofs").qG(p,3600),$async$$0)
case 7:r=e
p=s.b
if(p.e==null){x=1
break}A.c3(null,null,!0,null,new B.b05(r),p,null,!0,!0,y.z)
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
B.b05.prototype={
$1(d){var x=null
return A.uJ(x,x,A.a4Y(A.zr(this.a,x,x,C.eK,x,!1,x,x,x)),x,x,x,x,C.i2,x,x,x)},
$S:137}
B.b0w.prototype={
$0(){return this.a.q2(this.b,!0)},
$S:0}
B.b0x.prototype={
$0(){return this.a.q2(this.b,!1)},
$S:0}
B.b0y.prototype={
$0(){return this.a.zb(this.b,!0)},
$S:0}
B.b0z.prototype={
$0(){return this.a.zb(this.b,!1)},
$S:0}
B.b0A.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.b0B.prototype={
$0(){return this.a.kP("paused")},
$S:0}
B.b09.prototype={
$0(){return this.a.kP("to_agree")},
$S:0}
B.b0a.prototype={
$0(){return this.a.kP("due")},
$S:0}
B.b0b.prototype={
$0(){var x=this.b,w=this.a
return x==null?w.yY(x):w.kP("due")},
$S:0}
B.b0c.prototype={
$0(){return this.a.kP("paying")},
$S:0}
B.b0d.prototype={
$0(){return this.a.kP("waiting")},
$S:0}
B.b0e.prototype={
$0(){return this.a.kP("all")},
$S:0}
B.b0f.prototype={
$0(){return this.a.kP("trial")},
$S:0}
B.b0g.prototype={
$0(){return this.a.kP("paying")},
$S:0}
B.b0h.prototype={
$0(){return this.a.kP("paused")},
$S:0}
B.b0i.prototype={
$0(){return this.a.kP("extended")},
$S:0}
B.b0k.prototype={
$0(){var x=A.aK(new B.b04(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.b04.prototype={
$1(d){return D.a1u},
$S:z+5}
B.b0l.prototype={
$0(){return this.a.kP("to_agree")},
$S:0}
B.b0m.prototype={
$0(){return this.a.kP("all")},
$S:0}
B.b0n.prototype={
$0(){var x=A.aK(new B.b03(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.b03.prototype={
$1(d){return D.a76},
$S:z+10}
B.b0o.prototype={
$0(){var x=A.aK(new B.b02(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.b02.prototype={
$1(d){return D.a1v},
$S:z+5}
B.b0p.prototype={
$1(d){var x=this.a
return x.C(new B.b01(x,d))},
$S:11}
B.b01.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.b0q.prototype={
$1(d){return this.a.kP(this.b.a)},
$S:4}
B.b0v.prototype={
$0(){return this.a.a8Z(this.b,this.c)},
$S:0}
B.b0r.prototype={
$0(){return this.a.Eo(this.b,this.c)},
$S:0}
B.b0s.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.b0t.prototype={
$0(){return this.a.a8Z(this.b,this.c)},
$S:0}
B.bM1.prototype={
$1(d){return new A.dn(new B.bM0(this.a,this.b,this.c),null)},
$S:12}
B.bM0.prototype={
$2(d,e){var x=null,w=A.j(A.C("Newest version on the server")+": 0.2.0 \xb7 "+this.b,x,x,x,x,x,x,x,x),v=A.j(A.C("This phone")+": 0.2.0 \xb7 107",x,x,x,x,C.cC,x,x,x),u=A.C("What's new (optional)"),t=this.a,s=y.p
t=A.dw(A.P(A.b([w,v,C.S,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.c,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("e.g. New: shop and stock, Money by date"),x,x,x,x,x,x,x,x,u,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,300,x,3,2,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.fP(C.a1,x,new B.bLY(t,e),x,D.c28,D.c34,t.a)],s),C.Z,C.t,C.a4,0,C.y),x,C.C,x,x,x,C.R)
return A.cm(A.b([A.b5(C.aX,x,x,new B.bLZ(d),x,x),A.b3(D.c8z,new B.bM_(d),A.cf(C.V,x,x,x,x,x,x))],s),x,t,D.aeq,D.c0P)},
$S:28}
B.bLY.prototype={
$1(d){return this.b.$1(new B.bLX(this.a,d))},
$S:4}
B.bLX.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.bLZ.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bM_.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bM2.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.a
s=t.a
r=t
x=3
return A.e(B.aYW(u.b,C.p.ai(u.c.a.a),s),$async$$0)
case 3:v=r.b=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bNL.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=null,p="is_superadmin",o="role",n="created_at",m=r.b,l=m.h(0,"full_name")
l=A.j(l==null?"":l,q,q,q,q,C.bO,q,q,q)
if(J.d(m.h(0,p),!0))x="Super admin"
else{x=C.yK.h(0,m.h(0,o))
if(x==null)x=m.h(0,o)}x=[x]
w=r.c
v=w!=null
if(v)x.push(w)
u=r.a
t=u.a
if(t!=null)x.push(t)
if(m.h(0,n)!=null)x.push("joined "+A.as(m.h(0,n)))
x=A.j(C.i.aK(x," \xb7 "),q,q,q,q,C.a9,q,q,q)
t=y.p
s=A.b([],t)
if(v)s.push(new B.Ic(C.iL,"Call",new B.bNE(w),q))
if(v)s.push(new B.Ic(C.dT,"WhatsApp",new B.bNF(w,m),q))
if(u.a!=null)s.push(new B.Ic(D.wH,"Email",new B.bNG(u),q))
l=A.b([l,x,C.eh,A.bH(C.ac,s,C.ad,8,8),C.oG],t)
x=r.d
if(x.kt("helpdesk"))u=!(J.d(m.h(0,p),!0)&&!x.f)
else u=!1
if(u)l.push(A.aJ(!1,C.a1,q,q,!0,q,q,q,!0,q,D.aeQ,q,q,q,q,q,new B.bNH(d,r.e,m),!1,q,q,q,q,q,D.c5G,q,D.c8N,q,q,q))
if(x.kt("people")&&!r.f)l.push(A.aJ(!1,C.a1,q,q,!0,q,q,q,!0,q,D.afJ,q,q,q,q,q,new B.bNI(d,r.e,m,r.r),!1,q,q,q,q,q,q,q,D.c85,q,q,q))
if(x.f&&J.d(m.h(0,o),"admin")&&!J.d(m.h(0,p),!0)&&v)l.push(A.aJ(!1,C.a1,q,q,!0,q,q,q,!0,q,D.adM,q,q,q,q,q,new B.bNJ(d,r.e,w,m,r.r),!1,q,q,q,q,q,q,q,D.c78,q,q,q))
if(x.kt("people")&&!r.f&&!J.d(m.h(0,"id"),x.a))l.push(A.aJ(!1,C.a1,q,q,!0,q,q,q,!0,q,D.afX,q,q,q,q,q,new B.bNK(d,r.e,m,r.r),!1,q,q,q,q,q,D.caJ,q,D.cal,q,q,q))
if(r.f)l.push(D.c4D)
return A.eO(!0,A.dw(A.P(l,C.aa,C.t,C.a4,0,C.y),q,C.C,C.L,q,q,C.R),!0,!1,C.a1,!0,!0)},
$S:43}
B.bNE.prototype={
$0(){return A.e8(A.cw("tel:"+this.a,0,null),C.c1)},
$S:0}
B.bNF.prototype={
$0(){return A.no(this.a,"Hello "+A.f(this.b.h(0,"full_name"))+", this is the NamStay team.")},
$S:0}
B.bNG.prototype={
$0(){return A.e8(A.cw("mailto:"+A.f(this.a.a)+"?subject="+A.i1(2,"NamStay",C.b0,!1),0,null),C.c1)},
$S:0}
B.bNH.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
x=2
return A.e(B.a_6(v.b,v.c),$async$$0)
case 2:return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bNI.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
x=2
return A.e(B.aoe(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bNJ.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
u=v.d.h(0,"admin_rights")
if(u==null)u=C.aL
x=2
return A.e(B.a_i(v.b,v.c,A.aC(u,!0,y.N)),$async$$0)
case 2:v.e.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bNK.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
x=2
return A.e(B.aoc(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bHg.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.e(B.arg(u.b.h(0,"id")),$async$$0)
case 3:v=t.a=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bHh.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a
t.toString
x=y.p
t=A.P(A.b([A.e3(A.bRF(t,D.cfu),v,v),C.ar,D.c1x,D.c7W],x),C.Z,C.t,C.a4,0,C.y)
x=A.b([],x)
w=this.b
if(w!=null)x.push(A.dj(C.ep,F.ZA,new B.bHe(u,w),v))
x.push(A.b3(R.nm,new B.bHf(d),v))
return A.cm(x,v,t,v,D.c9U)},
$S:7}
B.bHe.prototype={
$0(){return A.no(this.b,'NamStay password reset. Open NamStay \u2192 Log in \u2192 "I have a reset code from the NamStay team". Your code: '+A.f(this.a.a)+" (valid 24 hours). Then choose your new password.")},
$S:0}
B.bHf.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.bGl.prototype={
$1(d){return new A.dn(new B.bGk(this.a,this.b,this.c),null)},
$S:12}
B.bGk.prototype={
$2(d,e){var x,w=null,v=A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),this.b,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Full name"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),u=A.C("Phone (with +country code)"),t=y.p
u=A.b([v,C.ai,A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),this.c,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("+264811234567"),w,w,w,w,w,w,w,w,u,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,C.cQ,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),C.ai],t)
v=this.a
x=v.a
if(x!=="admin")u.push(A.uM(A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Type"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),x,!1,D.bc_,w,new B.bGh(v,e),w,y.N))
v=A.P(u,C.A,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b5(C.aX,w,w,new B.bGi(d),w,w),A.b3(C.ch,new B.bGj(d),w)],t),w,v,w,D.c6K)},
$S:28}
B.bGh.prototype={
$1(d){return this.b.$1(new B.bGg(this.a,d))},
$S:31}
B.bGg.prototype={
$0(){var x=this.b
if(x==null)x=this.a.a
return this.a.a=x},
$S:0}
B.bGi.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bGj.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bGm.prototype={
$0(){var x=this,w=x.b.h(0,"id"),v=C.p.ai(x.c.a.a),u=x.a.a,t=$.N().b
t===$&&A.a()
return t.a_("admin_update_user",A.I(["p_user",w,"p_name",v,"p_phone",x.d,"p_role",u],y.N,y.z),y.H)},
$S:1}
B.bGc.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c31,C.ar,A.j("Type the name to confirm: "+A.f(this.a.h(0,"full_name")),x,x,x,x,C.aJ,x,x,x),C.aA,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],w),C.Z,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b5(C.aX,x,x,new B.bGa(d),x,x),A.b3(D.Zp,new B.bGb(d),A.cf(C.a_,x,x,x,x,x,x))],w),x,v,x,D.c6a)},
$S:7}
B.bGa.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bGb.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bGd.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_delete_user",A.I(["p_user",x,"p_confirm_name",w],y.N,y.z),y.H)},
$S:1}
B.bJH.prototype={
$1(d){return d!=="full"&&d!=="bank"&&d!=="namstay_bank"},
$S:18}
B.bJI.prototype={
$1(d){return new A.dn(new B.bJG(this.a,this.b,this.c),null)},
$S:12}
B.bJG.prototype={
$2(d,e){var x,w,v,u=null,t=this.a==null,s=A.j(t?"Add a team member":"Team rights",u,u,u,u,u,u,u,u),r=y.p,q=A.b([],r)
if(t)C.i.H(q,A.b([D.c0O,C.S,A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),this.b,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Their phone number"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.cQ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u),C.ai],r))
q.push(D.c4t)
for(t=D.S9.gcs(),t=t.gN(t),x=this.c;t.p();){w=t.gF()
v=x.n(0,w.a)
q.push(A.aur(C.a1,new B.bJD(e,x,w),A.j(w.b,u,u,u,u,u,u,u,u),v))}t=A.dw(A.P(q,C.Z,C.t,C.a4,0,C.y),u,C.C,u,u,u,C.R)
return A.cm(A.b([A.b5(C.aX,u,u,new B.bJE(d),u,u),A.b3(C.ch,new B.bJF(d),u)],r),u,t,u,s)},
$S:28}
B.bJD.prototype={
$1(d){return this.a.$1(new B.bJC(d,this.b,this.c))},
$S:63}
B.bJC.prototype={
$0(){var x=this.b,w=this.c.a
return this.a===!0?x.G(0,w):x.K(0,w)},
$S:0}
B.bJE.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bJF.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bJJ.prototype={
$0(){var x=this.b
x=A.O(x,A.v(x).c)
return B.bVY(this.a,!0,x)},
$S:1}
B.bMV.prototype={
$1(d){var x,w,v=this,u=null,t=v.a,s=v.b,r=y.p,q=A.P(A.b([A.j(t+" stays blocked until a payment is confirmed.",u,u,u,u,C.aJ,u,u,u),C.ai,D.c3h,C.ai,A.j("Reason given: "+s,u,u,u,u,C.a9,u,u,u)],r),C.Z,C.t,C.a4,0,C.y)
r=A.b([],r)
x=v.c
w=x!=null
if(w)r.push(A.dj(C.iP,C.e_,new B.bMR(x),u))
if(w)r.push(A.dj(C.ep,C.i3,new B.bMS(x,t,s),u))
x=v.d
if(x!=null)r.push(A.dj(D.agq,D.c0q,new B.bMT(x,t,s),u))
r.push(A.b3(C.nn,new B.bMU(d),u))
return A.cm(r,u,q,u,D.c3E)},
$S:7}
B.bMR.prototype={
$0(){return A.e8(A.cw("tel:"+this.a,0,null),C.c1)},
$S:0}
B.bMS.prototype={
$0(){return A.no(this.a,"Hello "+this.b+", this is the NamStay team. We could not confirm your subscription payment: "+this.c+". Please pay and upload a clear proof in NamStay (More \u2192 Subscription).")},
$S:0}
B.bMT.prototype={
$0(){return A.e8(A.cw("mailto:"+this.a+"?subject="+A.i1(2,"NamStay subscription payment",C.b0,!1)+"&body="+A.i1(2,"Hello "+this.b+",\n\nWe could not confirm your NamStay subscription payment: "+this.c+".\n\nPlease pay and upload a clear proof in NamStay (More \u2192 Subscription).\n\nThe NamStay team",C.b0,!1),0,null),C.c1)},
$S:0}
B.bMU.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.bde.prototype={
$0(){var x=0,w=A.o(y.i),v,u=this,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=A
x=3
return A.e(B.aqT(),$async$$0)
case 3:s=e
x=4
return A.e(A.a0j(u.a.d),$async$$0)
case 4:v=new t.a_(s,e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:213}
B.bdf.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="open",i="answered",h="phone",g=e.a
if(g==null)g=A.E(y.N,y.z)
x=y.p
w=A.b([],x)
v=g.h(0,j)
v=A.f(v==null?0:v)
u=g.h(0,i)
u=A.f(u==null?0:u)
t=g.h(0,"closed")
v=[new A.a_(j,"Waiting for us ("+v+")"),new A.a_(i,"Answered ("+u+")"),new A.a_("closed","Closed ("+A.f(t==null?0:t)+")"),C.kZ]
u=v.length
t=this.a
s=0
for(;s<u;++s){r=v[s]
w.push(new A.J(C.fA,A.cR(k,A.j(r.b,k,k,k,k,k,k,k,k),k,new B.bdb(t,r),t.d===r.a,k,k),k))}x=A.b([A.cJ(A.bc(w,k,k,k,C.bq,!1),40,k),C.S,D.c7c,C.S],x)
w=e.b
v=J.aH(w)
if(v.gY(w))x.push(D.aaF)
for(w=v.gN(w),v=y.s;w.p();){u=w.gF()
t=J.d(u.h(0,"status"),j)?C.aT:k
q=A.j(A.f(u.h(0,"name"))+" \xb7 "+A.f(u.h(0,"subject")),k,k,k,k,C.a3,k,k,k)
p=u.h(0,"role")
o=C.yK.h(0,p)
p=[o==null?A.f(p):o]
if(u.h(0,h)!=null)p.push(u.h(0,h))
if(u.h(0,"place")!=null)p.push(u.h(0,"place"))
p=C.i.aK(p," \xb7 ")
o=J.d(u.h(0,"last_from_team"),!0)?"Us":"Client"
n=u.h(0,"last_body")
n=A.f(n==null?"":n)
m=A.ci(u.h(0,"updated_at"))
l=u.h(0,"agent")==null?"":" \xb7 agent "+A.f(u.h(0,"agent"))
l=A.j(C.i.aK(A.b([p,o+": "+n,"Updated "+m+l],v),"\n"),4,C.bk,k,k,k,k,k,k)
p=u.h(0,h)==null?k:A.cF(k,k,k,D.x6,k,k,new B.bdc(u),k,k,k,k,k)
x.push(new A.c1(t,k,k,C.b1,A.aJ(!1,k,k,k,!0,k,k,k,!0,!0,k,k,k,k,k,k,new B.bdd(d,u,f),!1,k,k,k,k,k,l,k,q,k,p,k),k))}return A.bc(x,k,C.aK,k,C.R,!1)},
$S:914}
B.bdb.prototype={
$1(d){var x=this.a
return x.C(new B.bda(x,this.b))},
$S:4}
B.bda.prototype={
$0(){var x=this.a
x.d=this.b.a
x.e=new A.bK()},
$S:0}
B.bdc.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.bdd.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A.aK(new B.bd9(v.b),!1,null,y.z)
x=2
return A.e(A.K(v.a,!1).ak(u),$async$$0)
case 2:v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bd9.prototype={
$1(d){var x=this.a
return new A.on(x.h(0,"id"),x,null)},
$S:105}
B.bdq.prototype={
$0(){var x=this.a
x.r=!0
if(this.b){C.i.aa(x.f)
x.w=!1}},
$S:0}
B.bdr.prototype={
$0(){var x=this.a,w=this.b
C.i.H(x.f,w)
x.w=J.cl(w)<100
x.x=null},
$S:0}
B.bds.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.bdt.prototype={
$0(){return this.a.r=!1},
$S:0}
B.bdp.prototype={
$1(d){var x,w,v,u,t,s=null,r="actor_role",q=this.b,p=q.h(0,"summary")
p=A.j(p==null?"":p,s,s,s,s,C.cK,s,s,s)
x=q.h(0,"actor_name")
x=A.f(x==null?"":x)
w=q.h(0,r)==null?"":" ("+A.f(q.h(0,r))+")"
v=q.h(0,"action")
u=D.Sb.h(0,v)
v=u==null?v:u
v=A.b([p,A.j(x+w+" \xb7 "+v+" \xb7 "+A.ci(q.h(0,"at")),s,s,s,s,C.a9,s,s,s),C.ar],y.p)
p=this.c
if(p==null)v.push(D.c1d)
else if(J.d(q.h(0,"action"),"update"))for(q=y.f.a(p).gcs(),q=q.gN(q),p=y.o;q.p();){x=q.gF()
w=A.f(x.a)
x=x.b
u=J.aH(x)
t=u.h(x,"from")
if(t==null)t="(empty)"
else t=typeof t=="string"?t:C.bo.o1(t,s)
x=u.h(x,"to")
if(x==null)x="(empty)"
else x=typeof x=="string"?x:C.bo.o1(x,s)
x=A.b([new A.fQ(w+": ",s,s,C.bJ,s,s,s,s,s,s,C.a3),new A.fQ(t,s,s,C.bJ,s,s,s,s,s,s,D.cdT),D.cbB,new A.fQ(x,s,s,C.bJ,s,s,s,s,s,s,C.nu)],p)
v.push(new A.J(C.eH,A.c0a(new A.fQ(s,x,s,C.bJ,s,s,s,s,s,s,s),s,s),s))}else v.push(A.bRF(A.c1k(p,s,"  "),D.cd7))
return A.eO(!0,new A.J(C.L,A.dw(A.P(v,C.aa,C.t,C.a4,0,C.y),s,C.C,s,s,s,C.R),s),!0,!1,C.a1,!0,!0)},
$S:43}
B.bdu.prototype={
$1(d){var x=this.a
x.e=d
x.vj(!0)},
$S:11}
B.bdv.prototype={
$1(d){var x=this.a
x.d=d
x.vj(!0)},
$S:31}
B.bdw.prototype={
$0(){return this.a.aHb(this.b)},
$S:0}
B.bdx.prototype={
$0(){return this.a.aHc()},
$S:0}
B.b5Z.prototype={
$0(){return B.a0g(this.a.gUj())},
$S:13}
B.b6_.prototype={
$3(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="#,##0",e="client_owes",d="booking_status",a0=J.cy(a4),a1=a0.dz(a4,0,new B.b5U()),a2=A.E(y.N,y.D)
for(x=a0.gN(a4);x.p();){w=x.gF()
J.fe(a2.c1(A.f(w.h(0,"guesthouse")),new B.b5V()),w)}x=this.a
w=A.cF(g,g,g,G.iS,g,g,new B.b5W(x),g,g,g,g,g)
v=A.aP(A.j(""+A.ah(x.gUj())+"-"+C.p.cN(C.o.j(A.an(x.gUj())),2,"0"),g,g,g,g,C.bM,C.aY,g,g),1)
u=y.p
x=A.b([A.ao(A.b([w,v,A.cF(g,g,g,C.bz,g,g,x.d===0?g:new B.b5X(x),g,g,g,g,g)],u),C.A,C.t,C.u,0,g),A.j(""+a0.gv(a4)+" booking(s) \xb7 commission "+A.aN(a1),g,g,g,g,C.bM,g,g,g)],u)
if(a0.gY(a4))x.push(D.ab_)
for(a0=new A.dO(a2,a2.$ti.i("dO<1,2>")).gN(0),w=y.s;a0.p();){t=a0.d
v=t.a
s=t.b
r=J.cy(s)
q=r.dz(s,0,new B.b5Y())
p=A.aU(f)
v=A.b([new A.c8(v+" \xb7 "+("N$ "+p.O(A.ac(q==null?0:q))),g,g)],u)
for(s=r.gN(s);s.p();){r=s.gF()
q=r.h(0,e)
q=J.dA(q==null?0:q,0)?C.aT:g
p=A.j(A.f(r.h(0,"client"))+" \xb7 "+A.f(r.h(0,"room")),g,g,g,g,C.a3,g,g,g)
o=A.f(r.h(0,"ref"))
n=A.as(r.h(0,"check_in"))
m=A.as(r.h(0,"check_out"))
if(J.d(r.h(0,d),"checked_in"))l="inside now"
else l=J.d(r.h(0,d),"checked_out")?"left":"paid, not arrived"
k=r.h(0,"total_nad")
j=A.aU(f)
k=j.O(A.ac(k==null?0:k))
j=r.h(0,"paid_nad")
i=A.aU(f)
j=i.O(A.ac(j==null?0:j))
i=r.h(0,e)
if(J.dA(i==null?0:i,0)){i=r.h(0,e)
h=A.aU(f)
i=" \xb7 CLIENT STILL OWES THE GUESTHOUSE "+("N$ "+h.O(A.ac(i==null?0:i)))}else i=""
h=r.h(0,"invoice_no")
o=A.j(C.i.aK(A.b([o+" \xb7 "+n+" \u2192 "+m+" \xb7 "+l,"Stay "+("N$ "+k)+" \xb7 client paid "+("N$ "+j)+i,"Invoice: "+A.f(h==null?"-":h)+" ("+A.f(r.h(0,"invoice_status"))+")"],w),"\n"),g,g,g,g,g,g,g,g)
r=r.h(0,"commission")
n=A.aU(f)
v.push(new A.c1(q,g,g,C.eH,A.aJ(!1,g,g,g,!0,g,g,g,!0,!0,g,g,g,g,g,g,g,!1,g,g,g,g,g,o,g,p,g,A.j("N$ "+n.O(A.ac(r==null?0:r)),g,g,g,g,C.hu,g,g,g),g),g))}C.i.H(x,v)}return A.bc(x,g,C.aK,g,C.R,!1)},
$S:58}
B.b5U.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.ap(x==null?0:x)},
$S:47}
B.b5V.prototype={
$0(){return A.b([],y.t)},
$S:341}
B.b5W.prototype={
$0(){var x=this.a
return x.C(new B.b5T(x))},
$S:0}
B.b5T.prototype={
$0(){return this.a.d++},
$S:0}
B.b5X.prototype={
$0(){var x=this.a
return x.C(new B.b5S(x))},
$S:0}
B.b5S.prototype={
$0(){return this.a.d--},
$S:0}
B.b5Y.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.ap(x==null?0:x)},
$S:47}
B.apT.prototype={
$3(a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="agreed_at",e="waiting_for",d=this.a,a0=d.c,a1=a0==null
if(a1)x=a3
else{d=J.d0(a3,new B.apQ(d))
x=A.O(d,d.$ti.i("z.E"))}d=y.p
w=A.b([],d)
for(v=D.yN.gcW(),v=v.gN(v),a1=!a1,u=J.cy(x);v.p();){t=v.gF()
if(!a1||a0===t){s=A.b([new A.c8(A.f(D.yN.h(0,t))+" ("+u.dj(x,new B.apR(t)).gv(0)+")",g,g)],d)
for(r=u.dj(x,new B.apS(t)),q=J.bi(r.a),r=new A.hF(q,r.b),p=t==="none",o=t==="subscription",t=t==="commission";r.p();){n=q.gF()
if(t)m=F.kr
else m=o?C.pv:E.wN
m=A.bg(m,p?C.aD:C.W,g,g)
l=A.f(n.h(0,"guesthouse"))
k=n.h(0,"town")
l=A.j(l+" \xb7 "+A.f(k==null?"":k),g,g,g,g,C.aJ,g,g,g)
k=A.f(n.h(0,"owner_name"))
j=n.h(0,"owner_phone")
j=A.f(j==null?"":j)
i=n.h(0,"rate")!=null?" \xb7 "+A.f(n.h(0,"rate")):""
h=n.h(0,f)!=null?" \xb7 since "+A.as(n.h(0,f)):""
n=n.h(0,e)!=null?" \xb7 waiting for "+A.f(n.h(0,e))+" to accept":""
s.push(A.aJ(!1,C.a1,!0,g,!0,g,g,g,!0,g,m,g,g,g,g,g,g,!1,g,g,g,g,g,A.j(k+" \xb7 "+j+i+h+n,g,g,g,g,g,g,g,g),g,l,g,g,g))}C.i.H(w,s)}}return A.bc(w,g,C.aK,g,C.R,!1)},
$S:58}
B.apQ.prototype={
$1(d){return J.d(d.h(0,"plan"),this.a.c)},
$S:3}
B.apR.prototype={
$1(d){return J.d(d.h(0,"plan"),this.a)},
$S:3}
B.apS.prototype={
$1(d){return J.d(d.h(0,"plan"),this.a)},
$S:3}
B.bEC.prototype={
$0(){return this.a.e=new A.bK()},
$S:0}
B.bEH.prototype={
$1(d){var x=null,w="guest_phone",v=this.a,u=A.j("Remind "+A.f(v.h(0,"guest_name")),x,x,x,x,x,x,x,x),t=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,6,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),s=A.b([A.b5(C.aX,x,x,new B.bED(d),x,x)],y.p)
if(v.h(0,w)!=null)s.push(A.b5(C.i3,x,x,new B.bEE(d),x,x))
if(v.h(0,w)!=null)s.push(A.b5(D.c4O,x,x,new B.bEF(d),x,x))
s.push(A.b3(A.j(J.d(v.h(0,"has_app"),!0)?"Send in the app":"Save reminder",x,x,x,x,x,x,x,x),new B.bEG(d),x))
return A.cm(s,x,t,x,u)},
$S:7}
B.bED.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.bEE.prototype={
$0(){A.K(this.a,!1).U("wa")
return null},
$S:0}
B.bEF.prototype={
$0(){A.K(this.a,!1).U("sms")
return null},
$S:0}
B.bEG.prototype={
$0(){A.K(this.a,!1).U("app")
return null},
$S:0}
B.bEI.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_remind_guest",A.I(["p_debt",x,"p_text",w],y.N,y.z),y.H)},
$S:1}
B.bES.prototype={
$1(d){var x=this.a
return x.C(new B.bER(x,this.b))},
$S:4}
B.bER.prototype={
$0(){var x=this.a
x.d=this.b.a
x.e=new A.bK()},
$S:0}
B.bET.prototype={
$0(){return B.aqE(this.a.d)},
$S:13}
B.bEU.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p="status",o="listed",n="open",m="days_left",l=null,k="guest_phone",j="guest_email",i=y.p,h=A.b([],i),g=J.aH(e)
if(g.gY(e))h.push(D.aaJ)
for(g=g.gN(e),x=this.a;g.p();){w=g.gF()
if(J.d(w.h(0,p),o))v=C.b4
else{if(J.d(w.h(0,p),n)){v=w.h(0,m)
v=J.Df(v==null?30:v,5)}else v=!1
v=v?C.aT:l}u=A.f(w.h(0,"guest_name"))
t=w.h(0,"owed")
s=A.aU("#,##0")
u=A.j(u+" \xb7 owes "+("N$ "+s.O(A.ac(t==null?0:t))),l,l,l,l,C.ey,l,l,l)
t=w.h(0,k)
t=A.f(t==null?"no phone":t)
s=w.h(0,j)!=null?" \xb7 "+A.f(w.h(0,j)):""
r=J.d(w.h(0,"has_app"),!0)?" \xb7 has NamStay":""
r=A.j(t+s+r,l,l,l,l,l,l,l,l)
s=A.j(A.f(w.h(0,"guesthouse"))+" \xb7 "+A.f(w.h(0,"room"))+" \xb7 "+A.f(w.h(0,"booking_ref"))+" \xb7 "+A.as(w.h(0,"check_in"))+" \u2192 "+A.as(w.h(0,"check_out")),l,l,l,l,C.ax,l,l,l)
if(J.d(w.h(0,p),n))t="Pay by "+A.as(w.h(0,"due_at"))+" ("+A.f(w.h(0,m))+" day(s) left) \xb7 "+A.f(w.h(0,"reminders"))+" reminder(s)"
else t=J.d(w.h(0,p),o)?"ON THE UNPAID LIST":w.h(0,p)
q=J.d(w.h(0,p),o)?C.a_:C.bh
u=A.b([u,r,s,A.j(t,l,l,l,l,new A.H(!0,q,l,l,l,l,l,C.br,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)],i)
if(J.d(w.h(0,p),n)||J.d(w.h(0,p),o)){t=A.b([],i)
if(w.h(0,k)!=null)t.push(A.dj(N.fG,C.e_,new B.bEN(w),l))
t.push(A.dj(D.afa,E.Zo,new B.bEO(x,w),l))
if(w.h(0,"guesthouse_phone")!=null)t.push(A.dj(D.adU,D.c8l,new B.bEP(w),l))
t.push(A.b5(D.ZN,l,l,new B.bEQ(x,d,w),l,l))
u.push(new A.hf(C.ac,4,0,C.ad,t,l))}h.push(new A.c1(v,l,l,C.b1,new A.J(C.av,A.P(u,C.Z,C.t,C.u,0,C.y),l),l))}return A.P(h,C.aa,C.t,C.u,0,C.y)},
$S:103}
B.bEN.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"guest_phone"),0,null),C.c1)},
$S:0}
B.bEO.prototype={
$0(){return this.a.DZ(this.b)},
$S:0}
B.bEP.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"guesthouse_phone"),0,null),C.c1)},
$S:0}
B.bEQ.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=new A.ag(C.a7,$.a3())
t=v.b
x=4
return A.e(A.c3(null,null,!0,null,new B.bEL(u),t,null,!0,!0,y.y),$async$$0)
case 4:s=e===!0
if(s){x=2
break}else e=s
x=3
break
case 2:s=t.e!=null
if(s){x=5
break}else e=s
x=6
break
case 5:x=7
return A.e(A.ae(t,new B.bEM(v.c,u),"Cancelled"),$async$$0)
case 7:case 6:case 3:if(e)v.a.a8w()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bEL.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Why? (e.g. the guesthouse made a mistake)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b5(C.aX,x,x,new B.bEJ(d),x,x),A.b3(D.ZN,new B.bEK(d),x)],y.p),x,w,x,D.c5U)},
$S:7}
B.bEJ.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bEK.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bEM.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("cancel_guest_debt",A.I(["p_debt",x,"p_reason",w],y.N,y.z),y.H)},
$S:1}
B.bl3.prototype={
$0(){var x,w=this,v=w.a
v.f=w.b
x=w.c
if(x!=null)v.d=x
v.e=w.d
v.w=new A.bK()},
$S:0}
B.bl4.prototype={
$0(){return this.a.w=new A.bK()},
$S:0}
B.bkW.prototype={
$1(d){var x=null,w=this.b,v=this.a
return A.c_J(A.b([A.c_K(A.j("Last month ("+v.Kk(w)+")",x,x,x,x,x,x,x,x),new B.bkU(d,w)),A.c_K(A.j("This month so far ("+v.Kk(new A.am(Date.now(),0,!1))+")",x,x,x,x,x,x,x,x),new B.bkV(d)),D.bOC],y.p),D.c4B)},
$S:327}
B.bkU.prototype={
$0(){A.K(this.a,!1).U(this.b)
return null},
$S:0}
B.bkV.prototype={
$0(){var x=A.ax(A.ah(new A.am(Date.now(),0,!1)),A.an(new A.am(Date.now(),0,!1)),1,0,0,0,0)
A.K(this.a,!1).U(x)
return null},
$S:0}
B.bkX.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.e(B.ara(u.b),$async$$0)
case 3:v=t.a=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bl1.prototype={
$1(d){return A.b([],y.t)},
$S:112}
B.bl2.prototype={
$1(d){var x,w,v,u,t,s,r=null,q="owner_phone",p="action",o="block",n=this.b,m=n.h(0,"owner_name")
m=A.j(m==null?"":m,r,r,r,r,C.dp,r,r,r)
x=n.h(0,"guesthouses")
x=A.f(x==null?"":x)
w=n.h(0,q)
x=A.j(x+" \xb7 "+A.f(w==null?"":w),r,r,r,r,C.a9,r,r,r)
w=y.p
v=A.b([],w)
if(n.h(0,q)!=null)v.push(A.cb(C.iP,C.e_,new B.bkY(n),r))
if(n.h(0,q)!=null)v.push(A.cb(C.ep,C.i3,new B.bkZ(n),r))
u=this.a
if(!J.d(n.h(0,"blocked"),!0))v.push(A.cW(D.agE,D.ca8,new B.bl_(u,d,n),A.cf(C.a_,r,r,r,r,r,r)))
else v.push(A.cW(D.aep,D.Zm,new B.bl0(u,d,n),A.cf(C.V,r,r,r,r,r,r)))
n=A.b([m,x,C.ai,A.bH(C.ac,v,C.ad,8,8),D.bXp],w)
m=this.c
x=J.aH(m)
if(x.gY(m))n.push(D.c9g)
for(m=x.gN(m);m.p();){x=m.gF()
w=J.d(x.h(0,p),o)?G.m1:G.pj
w=A.bg(w,J.d(x.h(0,p),o)?C.a_:C.V,r,r)
v=J.d(x.h(0,p),o)?"Blocked":"Unblocked"
u=x.h(0,"admin_name")
v=A.j(v+" by "+A.f(u==null?"-":u),r,r,r,r,r,r,r,r)
u=A.ci(x.h(0,"at"))
t=A.f(x.h(0,"reason"))
x=x.h(0,"outstanding")
if(x==null)x=0
s=A.aU("#,##0")
n.push(A.aJ(!1,C.a1,!0,r,!0,r,r,r,!0,r,w,r,r,r,r,r,r,!1,r,r,r,r,r,A.j(u+" \xb7 "+t+" \xb7 outstanding "+("N$ "+s.O(A.ac(x))),r,r,r,r,r,r,r,r),r,v,r,r,r))}return A.eO(!0,A.dw(A.P(n,C.aa,C.t,C.a4,0,C.y),r,C.C,C.L,r,r,C.R),!0,!1,C.a1,!0,!0)},
$S:43}
B.bkY.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"owner_phone"),0,null),C.c1)},
$S:0}
B.bkZ.prototype={
$0(){var x=this.a
return A.no(x.h(0,"owner_phone"),"Hello "+A.f(x.h(0,"owner_name"))+", this is NamStay Billing. Invoice "+A.f(x.h(0,"invoice_no"))+" of N$ "+A.f(x.h(0,"balance"))+" is still open. Please pay and upload the proof in the app.")},
$S:0}
B.bl_.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.b,!1).U(null)
x=2
return A.e(v.a.y0(v.c,!0),$async$$0)
case 2:return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bl0.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.b,!1).U(null)
x=2
return A.e(v.a.y0(v.c,!1),$async$$0)
case 2:return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bkS.prototype={
$1(d){var x="owner_name",w=null,v=this.a,u=this.b,t=A.j(v?"Block "+A.f(u.h(0,x))+"?":"Unblock "+A.f(u.h(0,x))+"?",w,w,w,w,w,w,w,w),s=y.p,r=A.b([],s)
if(v)C.i.H(r,A.b([A.j("Outstanding: "+A.aN(u.h(0,"balance"))+" on this invoice.",w,w,w,w,C.dm,w,w,w),D.c67],s))
else r.push(D.c2D)
r.push(C.S)
r.push(A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),this.c,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Reason (saved in the history)"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w))
u=A.P(r,C.Z,C.t,C.a4,0,C.y)
r=A.b5(C.aX,w,w,new B.bkQ(d),w,w)
return A.cm(A.b([r,A.b3(A.j(v?"Block":"Unblock",w,w,w,w,w,w,w,w),new B.bkR(d),w)],s),w,u,w,t)},
$S:7}
B.bkQ.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bkR.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bkT.prototype={
$0(){var x,w="owner_id",v=this.b,u=this.c
if(this.a)v=B.aqy(v.h(0,w),u.a.a)
else{v=v.h(0,w)
u=u.a.a
x=$.N().b
x===$&&A.a()
u=x.a_("admin_lift_block",A.I(["p_owner",v,"p_reason",u],y.N,y.z),y.H)
v=u}return v},
$S:1}
B.blr.prototype={
$0(){var x=0,w=A.o(y.C),v,u=this,t,s,r,q,p,o
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=3
return A.e(B.aqH(),$async$$0)
case 3:t=e
s=u.a
x=s.f===0?4:6
break
case 4:x=7
return A.e(B.aqI(s.d),$async$$0)
case 7:x=5
break
case 6:e=A.b([],y.t)
case 5:r=e
case 8:switch(s.f){case 1:x=10
break
case 2:x=11
break
case 3:x=12
break
case 5:x=13
break
default:x=14
break}break
case 10:x=15
return A.e(B.a0g(s.ga8y()),$async$$0)
case 15:s=e
x=9
break
case 11:x=16
return A.e(B.aqB(30).dK(new B.blh()),$async$$0)
case 16:s=e
x=9
break
case 12:x=17
return A.e(B.aqL(90).dK(new B.bli()),$async$$0)
case 17:s=e
x=9
break
case 13:s=y.G
q=A
p=A
o=A
x=18
return A.e(B.aqz(60),$async$$0)
case 18:s=q.O(new p.dt(o.b([e],y.q),s),s.i("z.E"))
x=9
break
case 14:s=A.b([],y.t)
x=9
break
case 9:v=new A.br(t,r,s)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:365}
B.blh.prototype={
$1(d){return A.b([],y.t)},
$S:112}
B.bli.prototype={
$1(d){return A.b([],y.t)},
$S:112}
B.bls.prototype={
$3(b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2="overdue",a3="owner_name",a4="invoice_no",a5="amount_nad",a6="#,##0",a7="status",a8="created_at",a9="guesthouse",b0="flagged",b1="said_stayed_outside",b2=b4.a
if(b2==null)return D.aax
x=y.p
w=A.ao(A.b([D.abo,A.nM("How NamStay Billing works","1. Owners on commission get an invoice on the 1st of each month for the bookings made through NamStay.\n2. They pay into the NamStay bank account and upload the proof with its reference.\n3. Check the money in the bank, then confirm it with the bank reference. The invoice becomes Paid.\n4. If an invoice stays unpaid, open it and block the owner (by hand only). Unblock when paid.\n\nTap a box at the top to see those invoices.")],x),C.A,C.t,C.u,0,a1)
v=b2.h(0,"invoiced")
v=A.aN(v==null?0:v)
u=this.a
t=b2.h(0,"paid")
t=A.aN(t==null?0:t)
s=b2.h(0,"outstanding")
s=A.aN(s==null?0:s)
r=b2.h(0,a2)
r=A.aN(r==null?0:r)
q=b2.h(0,"overdue_count")
q=A.f(q==null?0:q)
p=b2.h(0,"blocked")
v=M.EX(1.6,A.b([new B.xj(v,"Invoiced (all time)",C.bh,new B.blb(u),a1),new B.xj(t,"Paid",C.V,new B.blc(u),a1),new B.xj(s,"Outstanding",C.aD,new B.bld(u),a1),new B.xj(r,"Overdue ("+q+")",C.a_,new B.blj(u),a1),new B.xj(A.f(p==null?0:p),"Blocked \u2014 outstanding payment",C.a_,new B.blk(u),a1)],x),8,8,190,C.ef,!0)
t=A.b([],x)
for(o=0;o<7;++o){n=D.b0i[o]
t.push(A.cR(a1,A.j(n.b,a1,a1,a1,a1,a1,a1,a1,a1),a1,new B.bll(u,n),u.f===n.a,a1,a1))}t.push(A.cb(F.x8,D.c7b,u.gaBb(),a1))
w=A.b([w,v,C.S,A.bH(C.ac,t,C.ad,8,8),C.S],x)
v=u.f
if(v===0){v=A.b([],x)
for(o=0;o<4;++o){m=D.b00[o]
v.push(A.cR(a1,A.j(m.b,a1,a1,a1,a1,a1,a1,a1,a1),a1,new B.blm(u,m),u.d===m.a,a1,a1))}if(u.e)v.push(D.a5D)
x=A.b([A.bH(C.ac,v,C.ad,0,6),C.S],x)
v=b4.b
t=J.cy(v)
if(!t.dj(v,new B.bln(u)).gN(0).p())x.push(D.aaw)
for(v=t.dj(v,new B.blo(u)),t=J.bi(v.a),v=new A.hF(t,v.b),s=y.s;v.p();){r=t.gF()
q=J.d(r.h(0,a2),!0)?C.b4:a1
p=r.h(0,"guesthouses")
p=A.f(p==null?r.h(0,a3):p)
l=r.h(0,a4)
p=A.j(p+" \xb7 "+A.f(l==null?"":l),a1,a1,a1,a1,C.a3,a1,a1,a1)
l=A.f(r.h(0,a3))
k=C.p.a7(A.aF(r.h(0,"period")),0,7)
j=A.f(r.h(0,"bookings"))
i=r.h(0,a5)
h=A.aU(a6)
i=h.O(A.ac(i==null?0:i))
h=r.h(0,"paid_nad")
g=A.aU(a6)
h=g.O(A.ac(h==null?0:h))
g=r.h(0,"balance")
f=A.aU(a6)
g=f.O(A.ac(g==null?0:g))
f=A.as(r.h(0,"due_date"))
e=J.d(r.h(0,a2),!0)?" \xb7 OVERDUE":""
d=J.d(r.h(0,"blocked"),!0)?" \xb7 BLOCKED":""
d=A.j(C.i.aK(A.b([l+" \xb7 "+k+" \xb7 "+j+" booking(s)","Owed "+("N$ "+i)+" \xb7 paid "+("N$ "+h)+" \xb7 balance "+("N$ "+g),"Due "+f+e+d],s),"\n"),a1,a1,a1,a1,a1,a1,a1,a1)
switch(r.h(0,a7)){case"paid":l=C.ze
break
case"partly_paid":l=D.bRQ
break
case"void":l=D.bRX
break
default:l=D.bS4
break}x.push(new A.c1(q,a1,a1,C.b1,A.aJ(!1,a1,a1,a1,!0,a1,a1,a1,!0,!0,a1,a1,a1,a1,a1,a1,new B.blp(u,r),!1,a1,a1,a1,a1,a1,d,a1,p,a1,l,a1),a1))}C.i.H(w,x)}else if(v===3){x=A.b([D.c1Q],x)
v=b4.c
u=J.aH(v)
if(u.gY(v))x.push(D.aav)
for(v=u.gN(v);v.p();){u=v.gF()
t=A.f(u.h(0,a3))
s=u.h(0,a5)
if(s==null)s=0
r=A.aU(a6)
t=A.j(t+" \xb7 "+("N$ "+r.O(A.ac(s))),a1,a1,a1,a1,C.a3,a1,a1,a1)
s=u.h(0,"bank_ref")
s=A.f(s==null?"\u2014 none \u2014":s)
r=u.h(0,"method")!=null?" \xb7 "+A.f(u.h(0,"method")):""
if(J.d(u.h(0,a7),"approved")){q=u.h(0,"decided_by")
q="Confirmed by "+A.f(q==null?"-":q)+" "+A.ci(u.h(0,"decided_at"))}else q=J.d(u.h(0,a7),"rejected")?"Not confirmed":"Waiting to be checked"
p=u.h(0,a4)!=null?" \xb7 "+A.f(u.h(0,a4)):""
x.push(new A.c1(a1,a1,a1,C.b1,A.aJ(!1,a1,a1,a1,!0,a1,a1,a1,!0,!0,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,A.j("Ref: "+s+r+"\n"+q+p,a1,a1,a1,a1,a1,a1,a1,a1),a1,t,a1,A.j(A.as(u.h(0,a8)),a1,a1,a1,a1,C.d8,a1,a1,a1),a1),a1))}C.i.H(w,x)}else if(v===6)C.i.H(w,A.b([D.cjg],x))
else if(v===5){v=A.b([A.ao(A.b([D.abp,D.ahm],x),C.A,C.t,C.u,0,a1)],x)
t=b4.c
s=J.aH(t)
if(s.gY(t))v.push(D.aaK)
if(s.gc5(t)){x=A.b([],x)
r=J.w(s.gZ(t),"places")
if(r==null)r=C.aL
q=y.P
r=A.aC(r,!0,q)
p=r.length
o=0
for(;o<p;++o){a0=r[o]
l=A.j(A.f(a0.h(0,a9))+" \xb7 "+A.f(a0.h(0,a3)),a1,a1,a1,a1,a1,a1,a1,a1)
k=A.j(A.f(a0.h(0,"app_bookings"))+" app bookings \xb7 "+A.f(a0.h(0,"walkins"))+" walk-ins ("+A.f(a0.h(0,"walkin_share"))+"%)",a1,a1,a1,a1,a1,a1,a1,a1)
j=a0.h(0,b0)
x.push(A.aJ(!1,C.a1,!0,a1,!0,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,k,a1,l,a1,J.dA(j==null?0:j,0)?new A.bs(A.f(a0.h(0,b0))+" to check",C.a_,C.b4,a1):a1,a1))}x.push(D.bXu)
r=J.w(s.gZ(t),b0)
if(r==null)r=C.aL
if(A.aC(r,!0,y.z).length===0)x.push(D.c5M)
t=J.w(s.gZ(t),b0)
t=A.aC(t==null?C.aL:t,!0,q)
s=t.length
o=0
for(;o<s;++o){m=t[o]
r=J.d(m.h(0,"charged"),!0)?a1:C.aT
q=A.j(A.f(m.h(0,a9))+" \xb7 "+A.f(m.h(0,"guest"))+" \xb7 "+A.f(m.h(0,"ref")),a1,a1,a1,a1,C.a3,a1,a1,a1)
p=A.as(m.h(0,a8))
l=m.h(0,"total_nad")
if(l==null)l=0
k=A.aU(a6)
p=A.j("Booked "+p+" \xb7 stay "+("N$ "+k.O(A.ac(l)))+"\nWhy: "+A.f(m.h(0,"reasons")),a1,a1,a1,a1,a1,a1,a1,a1)
x.push(new A.c1(r,a1,a1,a1,A.aJ(!1,a1,a1,a1,!0,a1,a1,a1,!0,!0,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,p,a1,q,a1,J.d(m.h(0,"charged"),!0)?D.bRV:A.b5(D.cay,a1,a1,new B.blq(u,m,b3),a1,a1),a1),a1))}C.i.H(v,x)}C.i.H(w,v)}else if(v===4)C.i.H(w,A.b([D.bLW],x))
else if(v===2){x=A.b([D.c6n],x)
v=b4.c
u=J.aH(v)
if(u.gY(v))x.push(D.aaY)
for(v=u.gN(v);v.p();){u=v.gF()
t=u.h(0,b1)
t=J.dA(t==null?0:t,0)?C.b4:a1
s=A.j(A.f(u.h(0,a9))+" \xb7 "+A.f(u.h(0,a3)),a1,a1,a1,a1,C.a3,a1,a1,a1)
r=A.j(A.f(u.h(0,"chats"))+" chats \xb7 "+A.f(u.h(0,"booked"))+" booked here \xb7 "+A.f(u.h(0,"said_not_staying"))+" said not staying \xb7 "+A.f(u.h(0,"no_answer"))+" no answer \xb7 "+A.f(u.h(0,"no_booking_anywhere"))+" booked nowhere",a1,a1,a1,a1,a1,a1,a1,a1)
q=u.h(0,b1)
x.push(new A.c1(t,a1,a1,a1,A.aJ(!1,a1,a1,a1,!0,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,r,a1,s,a1,J.dA(q==null?0:q,0)?new A.bs(A.f(u.h(0,b1))+" stayed without booking",C.a_,C.b4,a1):a1,a1),a1))}C.i.H(w,x)}else{v=A.cF(a1,a1,a1,G.iS,a1,a1,new B.ble(u),a1,a1,a1,a1,a1)
t=A.aP(A.j("Bookings through NamStay \xb7 "+u.Kk(u.ga8y()),a1,a1,a1,a1,C.a3,C.aY,a1,a1),1)
s=b4.c
r=J.aH(s)
x=A.b([A.ao(A.b([v,t,A.cF(a1,a1,a1,C.bz,a1,a1,u.r===0?a1:new B.blf(u),a1,a1,a1,a1,a1)],x),C.A,C.t,C.u,0,a1),A.j(""+r.gv(s)+" booking(s) \xb7 commission "+A.aN(r.dz(s,0,new B.blg())),a1,a1,a1,a1,C.aJ,a1,a1,a1)],x)
for(v=r.gN(s);v.p();){u=v.gF()
t=A.j(A.f(u.h(0,a9))+" \xb7 "+A.f(u.h(0,"room"))+" \xb7 "+A.f(u.h(0,"client")),a1,a1,a1,a1,a1,a1,a1,a1)
s=A.f(u.h(0,"ref"))
r=A.as(u.h(0,"booked_at"))
q=A.as(u.h(0,"check_in"))
p=A.as(u.h(0,"check_out"))
l=A.f(u.h(0,a3))
k=u.h(0,a4)
s=A.j(s+" \xb7 booked "+r+" \xb7 "+q+" \u2192 "+p+" \xb7 owner "+l+" \xb7 invoice "+A.f(k==null?"-":k)+" ("+A.f(u.h(0,"invoice_status"))+")",a1,a1,a1,a1,a1,a1,a1,a1)
u=u.h(0,"commission")
r=A.aU(a6)
x.push(A.aJ(!1,C.a1,!0,a1,!0,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,s,a1,t,a1,A.j("N$ "+r.O(A.ac(u==null?0:u)),a1,a1,a1,a1,C.a3,a1,a1,a1),a1))}C.i.H(w,x)}return A.bc(w,a1,C.aK,a1,C.R,!1)},
$S:366}
B.blb.prototype={
$0(){return this.a.yz(0,"all")},
$S:0}
B.blc.prototype={
$0(){return this.a.yz(0,"paid")},
$S:0}
B.bld.prototype={
$0(){return this.a.yz(0,"unpaid")},
$S:0}
B.blj.prototype={
$0(){return this.a.yz(0,"overdue")},
$S:0}
B.blk.prototype={
$0(){return this.a.Ul(0,!0,"all")},
$S:0}
B.bll.prototype={
$1(d){var x=this.a
return x.yz(this.b.a,x.d)},
$S:4}
B.blm.prototype={
$1(d){return this.a.yz(0,this.b.a)},
$S:4}
B.bln.prototype={
$1(d){return!this.a.e||J.d(d.h(0,"blocked"),!0)},
$S:3}
B.blo.prototype={
$1(d){return!this.a.e||J.d(d.h(0,"blocked"),!0)},
$S:3}
B.blp.prototype={
$0(){return this.a.DF(this.b)},
$S:0}
B.blq.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.b
t=A.f(u.h(0,"reasons"))
s=new A.ag(new A.bh("Guest "+t+" before the booking",C.aB,C.an),$.a3())
t=v.c
x=4
return A.e(A.c3(null,null,!0,null,new B.bl9(s),t,null,!0,!0,y.y),$async$$0)
case 4:r=e===!0
if(r){x=2
break}else e=r
x=3
break
case 2:r=t.e!=null
if(r){x=5
break}else e=r
x=6
break
case 5:x=7
return A.e(A.ae(t,new B.bla(u,s),"Commission added. The owner was told."),$async$$0)
case 7:case 6:case 3:if(e)v.a.aJp(5)
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bl9.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reason (the owner sees it)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b5(C.aX,x,x,new B.bl5(d),x,x),A.b3(D.c3l,new B.bl6(d),x)],y.p),x,w,x,D.c7_)},
$S:7}
B.bl5.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bl6.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bla.prototype={
$0(){return B.aqA(this.a.h(0,"booking_id"),this.b.a.a)},
$S:110}
B.ble.prototype={
$0(){var x=this.a
return x.C(new B.bl8(x))},
$S:0}
B.bl8.prototype={
$0(){var x=this.a;++x.r
x.w=new A.bK()},
$S:0}
B.blf.prototype={
$0(){var x=this.a
return x.C(new B.bl7(x))},
$S:0}
B.bl7.prototype={
$0(){var x=this.a;--x.r
x.w=new A.bK()},
$S:0}
B.blg.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.ap(x==null?0:x)},
$S:47}
B.blx.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.blv.prototype={
$1(d){var x=null,w="\u2022",v=this.a,u=A.j(v?"Stop showing NamStay bank details":"New NamStay bank details",x,x,x,x,x,x,x,x),t=y.p,s=A.b([D.c4Q],t)
if(!v){v=this.b
C.i.H(s,A.b([A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"holder"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Account holder"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"bank"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Bank"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"account"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Account number"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.b8,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"branch"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Branch / code"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"type"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Account type"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"hint"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reference owners must use (e.g. invoice number)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],t))}s.push(A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b.h(0,"reason"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reason (needed)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x))
v=A.dw(A.P(s,C.A,C.t,C.a4,0,C.y),x,C.C,x,x,x,C.R)
return A.cm(A.b([A.b5(C.aX,x,x,new B.blt(d),x,x),A.b3(C.ch,new B.blu(d),x)],t),x,v,x,u)},
$S:7}
B.blt.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.blu.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.blw.prototype={
$0(){var x,w=this.a,v=w.h(0,"holder").a.a,u=w.h(0,"bank").a.a,t=w.h(0,"account").a.a,s=w.h(0,"branch").a.a,r=w.h(0,"type").a.a,q=w.h(0,"hint").a.a
w=w.h(0,"reason").a.a
x=$.N().b
x===$&&A.a()
return x.a_("propose_namstay_bank",A.I(["p_holder",v,"p_bank",u,"p_account",t,"p_branch",s,"p_type",r,"p_reference_hint",q,"p_reason",w,"p_remove",this.b],y.N,y.z),y.H)},
$S:1}
B.blA.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Why? (all admins see it)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b5(C.aX,x,x,new B.bly(d),x,x),A.b3(D.ZJ,new B.blz(d),A.cf(C.a_,x,x,x,x,x,x))],y.p),x,w,x,D.c5O)},
$S:7}
B.bly.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.blz.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.blB.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("revoke_namstay_bank",A.I(["p_id",x,"p_reason",w],y.N,y.z),y.H)},
$S:1}
B.blF.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="state",i="waiting",h="active_from"
if(e==null)return D.aaE
x=y.h.a(e.h(0,"current"))
w=e.h(0,"history")
if(w==null)w=C.aL
v=A.aC(w,!0,y.P)
w=y.p
u=A.b([A.ao(A.b([D.abn,D.ah9],w),C.A,C.t,C.u,0,k)],w)
t=x==null
if(t)u.push(D.c6o)
else{s=A.d3(x,y.N,y.z)
s.l(0,"reference",x.h(0,"reference_hint"))
u.push(A.aW(new A.J(C.av,A.aol(s,k,!1),k),k,k,k,k))}if(J.d(e.h(0,"can_change"),!0)){s=this.a
w=A.b([A.cW(I.iU,D.c96,new B.blC(s),k)],w)
if(!t)w.push(A.b5(D.c24,k,k,new B.blD(s),k,k))
u.push(A.bH(C.ac,w,C.ad,0,8))}u.push(D.bX7)
for(w=v.length,t=this.a,r=0;r<w;++r){q=v[r]
if(J.d(q.h(0,j),i))s=C.aT
else s=J.d(q.h(0,j),"revoked")?C.e6:k
p=A.j(J.d(q.h(0,"removal"),!0)?"Stop showing bank details":A.f(q.h(0,"bank"))+" \xb7 "+A.f(q.h(0,"account_no"))+" \xb7 "+A.f(q.h(0,"holder")),k,k,k,k,k,k,k,k)
o=A.f(q.h(0,"proposed_by"))
n=A.ci(q.h(0,"proposed_at"))
m=A.f(q.h(0,"reason"))
if(J.d(q.h(0,j),"revoked"))l="REVOKED by "+A.f(q.h(0,"revoked_by"))+": "+A.f(q.h(0,"revoke_reason"))
else l=J.d(q.h(0,j),i)?"Shown to owners from "+A.ci(q.h(0,h)):"Shown from "+A.ci(q.h(0,h))
l=A.j("By "+o+" "+n+" \xb7 "+m+"\n"+l,k,k,k,k,k,k,k,k)
u.push(new A.c1(s,k,k,k,A.aJ(!1,k,k,k,!0,k,k,k,!0,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,l,k,p,k,J.d(q.h(0,j),i)?A.b5(D.ZJ,k,k,new B.blE(t,q),k,k):k,k),k))}return A.P(u,C.aa,C.t,C.u,0,C.y)},
$S:139}
B.blC.prototype={
$0(){return this.a.y5(!1)},
$S:0}
B.blD.prototype={
$0(){return this.a.y5(!0)},
$S:0}
B.blE.prototype={
$0(){return this.a.E0(this.b)},
$S:0}
B.bwE.prototype={
$3(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="email_enabled",f="whatsapp_enabled",e="name",d="failures",a0="admin",a1="suspicious",a2="notifications"
if(a4==null)return D.Em
x=a4.h(0,"locked")
if(x==null)x=C.aL
w=y.P
v=A.aC(x,!0,w)
x=a4.h(0,"failing")
u=A.aC(x==null?C.aL:x,!0,w)
x=a4.h(0,"events")
t=A.aC(x==null?C.aL:x,!0,w)
x=A.b([],y.p)
if(!J.d(a4.h(0,g),!0)||!J.d(a4.h(0,f),!0)){w=J.d(a4.h(0,g),!0)?"on":"off"
s=J.d(a4.h(0,f),!0)?"on":"off"
x.push(A.aW(A.aJ(!1,h,h,h,!0,h,h,h,!0,h,D.adY,h,h,h,h,h,h,!1,h,h,h,h,h,A.j("Email: "+w+" \xb7 WhatsApp: "+s+". Warnings go in the app to the account owner and to the security team. Email/WhatsApp need a sending service (see the notes from your developer).",h,h,h,h,h,h,h,h),h,D.c1r,h,h,h),h,C.aT,h,h))}w=v.length
x.push(new A.c8("Locked now ("+w+")",h,h))
if(w===0)x.push(D.c5c)
for(s=this.a,r=0;r<w;++r){q=v[r]
p=A.j(A.f(q.h(0,e))+" \xb7 "+A.f(q.h(0,"role")),h,h,h,h,C.a3,h,h,h)
o=q.h(0,"phone")
x.push(new A.c1(C.b4,h,h,h,A.aJ(!1,h,h,h,!0,h,h,h,!0,h,h,h,h,h,h,h,h,!1,h,h,h,h,h,A.j(A.f(o==null?"":o)+" \xb7 "+A.f(q.h(0,d))+" wrong passwords \xb7 locked "+A.ci(q.h(0,"locked_at"))+" until "+A.ci(q.h(0,"locked_until")),h,h,h,h,h,h,h,h),h,p,h,A.b5(D.Zq,h,h,new B.bwC(s,a3,q),h,h),h),h))}w=u.length
x.push(new A.c8("Repeated wrong passwords, last 7 days ("+w+")",h,h))
for(r=0;r<w;++r){n=u[r]
s=J.d(n.h(0,a0),!0)?D.F2:C.pk
s=A.bg(s,J.d(n.h(0,a0),!0)?C.a_:C.aI,h,h)
p=A.f(n.h(0,e))
o=A.f(n.h(0,"role"))
m=J.d(n.h(0,a0),!0)?" \xb7 TEAM ACCOUNT":""
m=A.j(p+" \xb7 "+o+m,h,h,h,h,h,h,h,h)
x.push(A.aJ(!1,C.a1,!0,h,!0,h,h,h,!0,h,s,h,h,h,h,h,h,!1,h,h,h,h,h,A.j(A.f(n.h(0,d))+" wrong \xb7 last "+A.ci(n.h(0,"last"))+" \xb7 from "+A.f(n.h(0,"ips"))+" place(s)",h,h,h,h,h,h,h,h),h,m,h,h,h))}w=t.length
x.push(new A.c8("Security events ("+w+")",h,h))
for(s=y.j,p=y.N,r=0;r<w;++r){l=t[r]
o=J.d(l.h(0,a1),!0)?D.adz:C.x2
o=A.bg(o,J.d(l.h(0,a1),!0)?C.a_:C.W,h,h)
m=l.h(0,e)
m=A.f(m==null?"-":m)
k=A.f(l.h(0,"kind"))
j=J.d(l.h(0,a1),!0)?" \xb7 suspicious":""
j=A.j(m+" \xb7 "+k+j,h,h,h,h,h,h,h,h)
k=A.ci(l.h(0,"at"))
m=l.h(0,"detail")
m=A.f(m==null?"":m)
i=J.fm(s.a(l.h(0,a2)))?"":"\n"+J.hJ(s.a(l.h(0,a2)),new B.bwD(),p).aK(0," \xb7 ")
x.push(A.aJ(!1,C.a1,!0,h,!0,h,h,h,!0,h,o,h,h,h,h,h,h,!1,h,h,h,h,h,A.j(k+" \xb7 "+m+i,h,h,h,h,h,h,h,h),h,j,h,h,h))}return A.bc(x,h,C.aK,h,C.R,!1)},
$S:113}
B.bwC.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=new A.ag(C.a7,$.a3())
t=v.b
x=4
return A.e(A.c3(null,null,!0,null,new B.bwz(u),t,null,!0,!0,y.y),$async$$0)
case 4:s=e===!0
if(s){x=2
break}else e=s
x=3
break
case 2:s=t.e!=null
if(s){x=5
break}else e=s
x=6
break
case 5:x=7
return A.e(A.ae(t,new B.bwA(v.c,u),"Unlocked"),$async$$0)
case 7:case 6:case 3:if(e){t=v.a
t.C(new B.bwB(t))}return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bwz.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reason (e.g. called the owner, it was them)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b5(C.aX,x,x,new B.bwx(d),x,x),A.b3(D.Zq,new B.bwy(d),x)],y.p),x,w,x,D.c0Q)},
$S:7}
B.bwx.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bwy.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bwA.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_unlock_account",A.I(["p_user",x,"p_reason",w],y.N,y.z),y.H)},
$S:1}
B.bwB.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bwD.prototype={
$1(d){var x=J.aH(d),w=A.f(x.h(d,"channel")),v=D.bmo.h(0,x.h(d,"status"))
return w+": "+A.f(v==null?x.h(d,"status"):v)},
$S:42}
B.b64.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b67.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("%"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,"%",x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.AA,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),D.c69],w),C.A,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b5(C.aX,x,x,new B.b65(d),x,x),A.b3(C.ch,new B.b66(d),x)],w),x,v,x,D.c9z)},
$S:7}
B.b65.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b66.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b68.prototype={
$0(){var x=$.N().b
x===$&&A.a()
return x.a_("set_default_commission",A.I(["p_pct",this.a],y.N,y.z),y.H)},
$S:1}
B.b6f.prototype={
$1(d){var x=this
return new A.dn(new B.b6e(x.a,x.b,x.c,x.d,x.e,x.f),null)},
$S:12}
B.b6e.prototype={
$2(d,e){var x=this,w="guesthouse",v=null,u=x.c,t=A.j("Commission \xb7 "+A.f(u.h(0,w)),v,v,v,v,v,v,v,v),s=x.a,r=y.y,q=y.p
r=A.b([A.j("Now: "+x.b.aMN(u)+" ("+A.f(D.Sh.h(0,u.h(0,"source")))+")",v,v,v,v,C.aJ,v,v,v),C.S,A.pY(!1,new B.b6a(s,e),D.b4A,A.du([s.a],r),!0,r)],q)
if(s.a)r.push(A.aq(v,C.O,!1,v,!0,C.D,v,A.at(),x.d,v,v,v,v,v,2,A.ar(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.C("N$ for each booking made through NamStay"),!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.C,!0,v,!0,v,!1,v,C.Q,v,v,v,v,C.b8,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.I,v,C.P,v,v,v,v))
else r.push(A.aq(v,C.O,!1,v,!0,C.D,v,A.at(),x.e,v,v,v,v,v,2,A.ar(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.C("% of each booking made through NamStay"),!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,"%",v),C.C,!0,v,!0,v,!1,v,C.Q,v,v,v,v,C.AA,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.I,v,C.P,v,v,v,v))
r.push(A.aq(v,C.O,!1,v,!0,C.D,v,A.at(),x.f,v,v,v,v,v,2,A.ar(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.C("Note (e.g. agreed on the phone with the owner)"),!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.C,!0,v,!0,v,!1,v,C.Q,v,v,v,v,v,v,200,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.I,v,C.P,v,v,v,v))
r.push(D.c3T)
s=A.dw(A.P(r,C.Z,C.t,C.a4,0,C.y),v,C.C,v,v,v,C.R)
q=A.b([],q)
if(J.d(u.h(0,"source"),w))q.push(A.b5(D.c0V,v,v,new B.b6b(d),v,v))
q.push(A.b5(C.aX,v,v,new B.b6c(d),v,v))
q.push(A.b3(C.ch,new B.b6d(d),v))
return A.cm(q,v,s,v,t)},
$S:28}
B.b6a.prototype={
$1(d){return this.b.$1(new B.b69(this.a,d))},
$S:920}
B.b69.prototype={
$0(){var x=this.b
return this.a.a=x.gZ(x)},
$S:0}
B.b6b.prototype={
$0(){A.K(this.a,!1).U("clear")
return null},
$S:0}
B.b6c.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.b6d.prototype={
$0(){A.K(this.a,!1).U("save")
return null},
$S:0}
B.b6g.prototype={
$0(){var x,w,v=this.b.h(0,"place_id"),u=this.a,t=u.c
u=u.b
x=this.c.a.a
w=$.N().b
w===$&&A.a()
return w.a_("admin_set_place_commission",A.I(["p_place",v,"p_pct",t,"p_fixed",u,"p_note",x],y.N,y.z),y.H)},
$S:1}
B.b63.prototype={
$1(d){var x=null,w=this.a
return A.bz(A.bM(D.bak,x,x,x,x,x,x,x,x,A.j("Owed to NamStay \xb7 "+A.f(w.h(0,"guesthouse")),x,x,x,x,x,x,x,x),x,x),x,new A.bj(new B.b61(w),new B.b62(),C.bK,x,y.w),x,x)},
$S:153}
B.b61.prototype={
$0(){return B.aqN(this.a.h(0,"place_id"))},
$S:13}
B.b62.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=J.aH(e)
if(o.gY(e))o=D.aaU
else{x=A.b([A.j(""+o.gv(e)+" booking(s) \xb7 commission "+A.aN(o.dz(e,0,new B.b60())),p,p,p,p,C.a3,p,p,p)],y.p)
for(o=o.gN(e);o.p();){w=o.gF()
v=A.j(A.f(w.h(0,"client"))+" \xb7 "+A.f(w.h(0,"room"))+" \xb7 "+A.f(w.h(0,"ref")),p,p,p,p,p,p,p,p)
u=A.as(w.h(0,"booked_at"))
t=A.as(w.h(0,"check_in"))
s=A.as(w.h(0,"check_out"))
r=w.h(0,"total_nad")
q=A.aU("#,##0")
r=q.O(A.ac(r==null?0:r))
q=w.h(0,"invoice_no")
u=A.j("booked "+u+" \xb7 "+t+" \u2192 "+s+" \xb7 stay "+("N$ "+r)+" \xb7 "+A.f(q==null?"":q)+" "+A.f(w.h(0,"invoice_status")),p,p,p,p,p,p,p,p)
w=w.h(0,"commission")
t=A.aU("#,##0")
x.push(A.aJ(!1,C.a1,!0,p,!0,p,p,p,!0,p,p,p,p,p,p,p,p,!1,p,p,p,p,p,u,p,v,p,A.j("N$ "+t.O(A.ac(w==null?0:w)),p,p,p,p,C.a3,p,p,p),p))}o=A.bc(x,p,C.av,p,C.R,!1)}return o},
$S:75}
B.b60.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.ap(x==null?0:x)},
$S:47}
B.b6o.prototype={
$0(){var x=0,w=A.o(y.v),v,u,t
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A
x=3
return A.e(B.aqC(),$async$$0)
case 3:t=e
x=4
return A.e(B.a0h(),$async$$0)
case 4:v=new u.a_(t,e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:369}
B.b6p.prototype={
$3(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="guesthouse",e="#,##0",d=a1.b
d=d==null?g:d.h(0,"default_pct")
x=L.u1(A.f(d==null?10:d))
if(x==null)x=10
d=this.a
w=J.d0(a1.a,new B.b6i(d))
v=A.O(w,w.$ti.i("z.E"))
u=C.i.dz(v,0,new B.b6j())
w=y.p
t=A.ao(A.b([D.abq,D.ahl],w),C.A,C.t,C.u,0,g)
s=A.aW(A.aJ(!1,g,g,g,!0,g,g,g,!0,g,D.FZ,g,g,g,g,g,new B.b6k(d,x),!1,g,g,g,g,g,D.c3N,g,A.j("General rate: "+A.f(x)+"% per booking",g,g,g,g,g,g,g,g),g,g,g),g,g,g,g)
r=A.j(""+v.length+" guesthouse(s) \xb7 commission this month "+A.aN(u),g,g,g,g,C.aJ,g,g,g)
q=A.bg(C.fc,g,g,g)
q=A.b([t,s,r,A.aq(g,C.O,!1,g,!0,C.D,g,A.at(),g,g,g,g,g,g,2,A.ar(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.C("Find a guesthouse, owner or town"),g,g,g,g,g,g,g,g,g,!0,!0,!1,g,q,g,g,g,g,g,g,g,g,g,g,g,g),C.C,!0,g,!0,g,!1,g,C.Q,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,new B.b6l(d),g,g,g,!1,g,g,!1,g,!0,g,C.L,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.I,g,C.P,g,g,g,g),C.S],w)
if(v.length===0)q.push(D.ab6)
for(t=v.length,p=0;p<v.length;v.length===t||(0,A.G)(v),++p){o=v[p]
s=J.d(o.h(0,"blocked"),!0)?C.b4:g
r=A.f(o.h(0,f))
n=o.h(0,"town")
r=A.j(r+" \xb7 "+A.f(n==null?"":n),g,g,g,g,C.ey,g,g,g)
n=A.f(o.h(0,"owner_name"))
m=o.h(0,"owner_phone")
n=A.j(n+" \xb7 "+A.f(m==null?"":m),g,g,g,g,C.a9,g,g,g)
if(o.h(0,"fixed")!=null){m=o.h(0,"fixed")
l=A.aU(e)
m="N$ "+l.O(A.ac(m==null?0:m))+" per booking"}else m=A.f(o.h(0,"pct"))+"% per booking"
l=D.Sh.h(0,o.h(0,"source"))
k=o.h(0,"note")!=null?" \xb7 "+A.f(o.h(0,"note")):""
j=J.d(o.h(0,"source"),f)?C.W:C.bh
m=A.j(m+" \xb7 "+A.f(l)+k,g,g,g,g,new A.H(!0,j,g,g,g,g,g,C.br,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)
l=A.f(o.h(0,"bookings_month"))
k=o.h(0,"commission_month")
j=A.aU(e)
k=j.O(A.ac(k==null?0:k))
j=o.h(0,"not_invoiced")
i=A.aU(e)
j=i.O(A.ac(j==null?0:j))
i=o.h(0,"outstanding")
h=A.aU(e)
i=h.O(A.ac(i==null?0:i))
h=J.d(o.h(0,"blocked"),!0)?" \xb7 BLOCKED":""
q.push(new A.c1(s,g,g,C.b1,new A.J(C.av,A.P(A.b([r,n,C.b3,m,A.j("This month: "+l+" booking(s), "+("N$ "+k)+" \xb7 not invoiced yet "+("N$ "+j)+" \xb7 owner owes "+("N$ "+i)+h,g,g,g,g,g,g,g,g),new A.hf(C.ac,6,0,C.ad,A.b([A.dj(I.iU,D.c1E,new B.b6m(d,o),g),A.dj(F.x8,D.caU,new B.b6n(d,o),g)],w),g)],w),C.Z,C.t,C.u,0,C.y),g),g))}return A.bc(q,g,C.aK,g,C.R,!1)},
$S:922}
B.b6i.prototype={
$1(d){var x=this.a
return x.e.length===0||C.p.n((A.f(d.h(0,"guesthouse"))+" "+A.f(d.h(0,"owner_name"))+" "+A.f(d.h(0,"town"))).toLowerCase(),x.e)},
$S:3}
B.b6j.prototype={
$2(d,e){var x=e.h(0,"commission_month")
return d+A.ap(x==null?0:x)},
$S:47}
B.b6k.prototype={
$0(){return this.a.E8(this.b)},
$S:0}
B.b6l.prototype={
$1(d){var x=this.a
return x.C(new B.b6h(x,d))},
$S:11}
B.b6h.prototype={
$0(){return this.a.e=C.p.ai(this.b).toLowerCase()},
$S:0}
B.b6m.prototype={
$0(){return this.a.E9(this.b)},
$S:0}
B.b6n.prototype={
$0(){return this.a.aL4(this.b)},
$S:0}
B.b0X.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="status"
if(e==null)return D.Em
x=e.h(0,"outbox")
if(x==null)x=C.aL
w=A.aC(x,!0,y.P)
x=$.de
v=(x==null?m:x.f)===!0
x=A.aW(A.aJ(!1,m,m,m,!0,m,m,m,!0,m,D.ael,m,m,m,m,m,m,!1,m,m,m,m,m,m,m,A.j(A.f(e.h(0,"push_people"))+" people get phone alerts ("+A.f(e.h(0,"push_devices"))+" devices)",m,m,m,m,m,m,m,m),m,m,m),m,m,m,m)
u=J.d(e.h(0,"email_enabled"),!0)
u=A.fP(m,m,v?new B.b0V(this.a,d,e):m,m,D.c7D,D.c2_,u)
t=J.d(e.h(0,"whatsapp_enabled"),!0)
s=y.p
t=A.b([u,A.fP(m,m,v?new B.b0W(this.a,d,e):m,m,D.c36,D.c4x,t)],s)
if(!v)t.push(D.bOD)
x=A.b([C.zb,x,A.aW(A.P(t,C.A,C.t,C.u,0,C.y),m,m,m,m),D.bXm],s)
u=w.length
if(u===0)x.push(D.c2i)
for(r=0;r<u;++r){q=w[r]
t=A.bg(J.d(q.h(0,"channel"),"email")?D.wH:C.dT,C.W,m,m)
s=q.h(0,"subject")
s=A.j(A.f(s==null?"":s),1,C.bk,m,m,m,m,m,m)
p=A.ci(q.h(0,"at"))
o=A.f(q.h(0,"to"))
n=q.h(0,"error")!=null?"\n"+A.f(q.h(0,"error")):""
n=A.j(p+" \xb7 to "+o+n,m,m,m,m,m,m,m,m)
o=D.S4.h(0,q.h(0,l))
p=o==null?m:o.a
if(p==null)p=A.f(q.h(0,l))
o=D.S4.h(0,q.h(0,l))
o=o==null?m:o.b
if(o==null)o=C.bh
x.push(A.aJ(!1,C.a1,!0,m,!0,m,m,m,!0,m,t,m,m,m,m,m,m,!1,m,m,m,m,m,n,m,s,m,A.j(p,m,m,m,m,new A.H(!0,o,m,m,m,m,m,C.al,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m))}return A.bc(x,m,C.aK,m,C.R,!1)},
$S:113}
B.b0V.prototype={
$1(d){return this.alc(d)},
alc(d){var x=0,w=A.o(y.H),v=this,u
var $async$$1=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.e(A.ae(v.b,new B.b0T(d,v.c),"Saved"),$async$$1)
case 2:if(f){u=v.a
u.C(new B.b0U(u))}return A.m(null,w)}})
return A.n($async$$1,w)},
$S:53}
B.b0T.prototype={
$0(){return B.bW1(this.a,J.d(this.b.h(0,"whatsapp_enabled"),!0))},
$S:1}
B.b0U.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b0W.prototype={
$1(d){return this.alb(d)},
alb(d){var x=0,w=A.o(y.H),v=this,u
var $async$$1=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.e(A.ae(v.b,new B.b0R(v.c,d),"Saved"),$async$$1)
case 2:if(f){u=v.a
u.C(new B.b0S(u))}return A.m(null,w)}})
return A.n($async$$1,w)},
$S:53}
B.b0R.prototype={
$0(){return B.bW1(J.d(this.a.h(0,"email_enabled"),!0),this.b)},
$S:1}
B.b0S.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bAZ.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="has_two_step"
if(e==null)return D.aaW
x=e.h(0,"team")
if(x==null)x=C.aL
w=A.aC(x,!0,y.P)
v=new A.ai(w,new B.bAW(),A.af(w).i("ai<1>")).gv(0)
u=A.bP(e.h(0,"required_from"))
x=u==null
t=x?C.aT:C.ak
s=x?C.x4:C.pu
s=A.bg(s,x?C.aD:C.V,m,m)
r=A.j(x?"Not required yet":"Required from "+A.as(u),m,m,m,m,C.a3,m,m,m)
q=y.p
t=A.b([A.aW(A.aJ(!1,m,m,m,!0,m,m,m,!0,m,s,m,m,m,m,m,m,!1,m,m,m,m,m,A.j(v===0?"Everyone in the team has two-step login.":""+v+" team member(s) still without two-step login.",m,m,m,m,m,m,m,m),m,r,m,m,m),m,t,m,m)],q)
s=$.de
if((s==null?m:s.f)===!0){s=this.a
q=A.b([A.cW(C.iR,D.c2C,new B.bAX(s,d),m)],q)
if(!x)q.push(A.b5(D.c3C,m,m,new B.bAY(s,d),m,m))
t.push(A.bH(C.ac,q,C.ad,0,8))}t.push(D.bXi)
for(x=w.length,p=0;p<w.length;w.length===x||(0,A.G)(w),++p){o=w[p]
s=J.d(o.h(0,l),!0)?C.pu:D.acG
s=A.bg(s,J.d(o.h(0,l),!0)?C.V:C.a_,m,m)
r=A.f(o.h(0,"name"))
r=A.j(r+(J.d(o.h(0,"superadmin"),!0)?" (super admin)":""),m,m,m,m,m,m,m,m)
q=J.d(o.h(0,l),!0)?"On":"Not yet"
n=J.d(o.h(0,l),!0)?C.V:C.a_
t.push(A.aJ(!1,C.a1,!0,m,!0,m,m,m,!0,m,s,m,m,m,m,m,m,!1,m,m,m,m,m,m,m,r,m,A.j(q,m,m,m,m,new A.H(!0,n,m,m,m,m,m,C.al,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m))}return A.bc(t,m,C.aK,m,C.R,!1)},
$S:113}
B.bAW.prototype={
$1(d){return!J.d(d.h(0,"has_two_step"),!0)},
$S:3}
B.bAX.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
s=new A.am(Date.now(),0,!1).df(6048e8)
x=3
return A.e(A.u4(t,new A.am(Date.now(),0,!1),null,s,new A.am(Date.now(),0,!1).df(31536e9)),$async$$0)
case 3:r=e
if(r==null||t.e==null){x=1
break}x=4
return A.e(A.ae(t,new B.bAU(r),"Saved. The team was told."),$async$$0)
case 4:if(e){t=u.a
t.C(new B.bAV(t))}case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bAU.prototype={
$0(){return B.bW3(this.a)},
$S:1}
B.bAV.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bAY.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.e(A.ae(v.b,new B.bAS(),"No longer required"),$async$$0)
case 2:if(e){u=v.a
u.C(new B.bAT(u))}return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bAS.prototype={
$0(){return B.bW3(null)},
$S:1}
B.bAT.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bIB.prototype={
$1(d){return new B.C0(this.a,null)},
$S:z+11}
B.b_n.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b_g.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c0l,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reason"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Request / email reference"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],w),C.A,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b5(C.aX,x,x,new B.b_e(d),x,x),A.b3(D.c9Z,new B.b_f(d),x)],w),x,v,x,D.c4R)},
$S:7}
B.b_e.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_f.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_h.prototype={
$0(){var x,w=this.a.a.c.h(0,"id"),v=this.b.a.a,u=C.p.ai(this.c.a.a)
if(u.length===0)u=null
x=$.N().b
x===$&&A.a()
return x.a_("admin_authorize_bank_change",A.I(["p_place",w,"p_reason",v,"p_request_ref",u],y.N,y.z),y.H)},
$S:1}
B.b_l.prototype={
$1(d){var x=null,w=this.a,v=w==null,u=A.j(v?"Add bank details":"Change bank details",x,x,x,x,x,x,x,x),t=A.dw(A.P(this.b.agx(),C.A,C.t,C.a4,0,C.y),x,C.C,x,x,x,C.R),s=A.b([],y.p)
if(!v)s.push(A.b5(D.c3F,x,x,new B.b_i(d),x,A.l7(x,x,x,x,x,x,x,x,x,C.a_,x,x,x,x,x,x,x,x,x,x)))
s.push(A.b5(C.aX,x,x,new B.b_j(d),x,x))
s.push(A.b3(C.ch,new B.b_k(d,w),x))
return A.cm(s,x,t,x,u)},
$S:7}
B.b_i.prototype={
$0(){A.K(this.a,!1).U("remove")
return null},
$S:0}
B.b_j.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.b_k.prototype={
$0(){var x=this.b==null?"add":"edit"
A.K(this.a,!1).U(x)
return null},
$S:0}
B.b_m.prototype={
$0(){var x,w=this.a.h(0,"id"),v=this.c,u=v.a.a.a,t=v.b.a.a,s=v.c.a.a,r=v.d.a.a,q=v.e.a.a
v=v.f.a.a
x=$.N().b
x===$&&A.a()
return x.a_("admin_change_bank",A.I(["p_authorization",w,"p_action",this.b,"p_holder",u,"p_bank",t,"p_account",s,"p_branch",r,"p_type",q,"p_reference",v],y.N,y.z),y.H)},
$S:1}
B.b_r.prototype={
$0(){return B.aqw(this.a.a.c.h(0,"id"))},
$S:62}
B.b_s.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="authorized_at",j="reason",i="request_ref",h="account_last4_before",g="account_last4_after"
if(e==null)return D.aaX
x=y.h
w=x.a(e.h(0,"details"))
v=x.a(e.h(0,"authorization"))
x=e.h(0,"history")
if(x==null)x=C.aL
u=A.aC(x,!0,y.P)
x=this.a
t=y.p
s=A.b([A.j("Bank details \xb7 "+A.f(x.a.c.h(0,"name")),l,l,l,l,C.dp,l,l,l),C.S],t)
r=w==null
if(r)s.push(D.c4d)
else s.push(A.aW(new A.J(C.av,A.aol(w,l,!1),l),l,l,l,l))
s.push(C.S)
if(v==null)s.push(A.cb(D.afC,D.c8o,x.gava(),l))
else{q=A.ci(v.h(0,k))
p=v.h(0,"authorized_by_name")
q=A.j("Authorized "+q+" by "+A.f(p==null?"":p),l,l,l,l,C.a3,l,l,l)
p=A.f(v.h(0,j))
o=v.h(0,i)!=null?" \xb7 ref "+A.f(v.h(0,i)):""
o=A.j("Reason: "+p+o,l,l,l,l,l,l,l,l)
s.push(A.aW(new A.J(C.av,A.P(A.b([q,o,C.S,A.bH(C.ac,A.b([A.cW(I.iU,A.j(r?"Step 2: Add":"Step 2: Edit or remove",l,l,l,l,l,l,l,l),new B.b_p(x,v,w),l),A.b5(D.c2g,l,l,new B.b_q(x,this.b,v),l,l)],t),C.ad,0,8)],t),C.Z,C.t,C.u,0,C.y),l),l,C.aT,l,l))}s.push(D.bXj)
x=u.length
if(x===0)s.push(E.Zk)
for(n=0;n<x;++n){m=u[n]
t=D.bmj.h(0,m.h(0,"action"))
t=A.f(t==null?m.h(0,"action"):t)
r=m.h(0,"admin_name")
t=A.j(t+" \xb7 "+A.f(r==null?"-":r),l,l,l,l,l,l,l,l)
r=[A.ci(m.h(0,"changed_at"))]
if(m.h(0,k)!=null)r.push("authorized "+A.ci(m.h(0,k)))
if(m.h(0,j)!=null)r.push(m.h(0,j))
if(m.h(0,i)!=null)r.push("ref "+A.f(m.h(0,i)))
if(m.h(0,h)!=null||m.h(0,g)!=null){q=m.h(0,h)
q=A.f(q==null?"-":q)
p=m.h(0,g)
r.push("account "+q+" \u2192 "+A.f(p==null?"-":p))}s.push(A.aJ(!1,C.a1,!0,l,!0,l,l,l,!0,l,l,l,l,l,l,l,l,!1,l,l,l,l,l,A.j(C.i.aK(r," \xb7 "),l,l,l,l,l,l,l,l),l,t,l,l,l))}return A.bc(s,l,C.L,l,C.R,!1)},
$S:113}
B.b_p.prototype={
$0(){return this.a.y_(this.b,this.c)},
$S:0}
B.b_q.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.e(A.ae(v.b,new B.b_o(v.c),"Authorization cancelled"),$async$$0)
case 2:if(e)v.a.Ry()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.b_o.prototype={
$0(){var x=this.a.h(0,"id"),w=$.N().b
w===$&&A.a()
return w.a_("admin_cancel_bank_authorization",A.I(["p_authorization",x],y.N,y.z),y.H)},
$S:1};(function installTearOffs(){var x=a._instance_0u,w=a._static_0
x(B.VD.prototype,"gaQ0","aQ1",4)
x(B.Wm.prototype,"gauc","IC",2)
x(B.Tf.prototype,"gauE","nz",4)
x(B.W0.prototype,"gaBb","CT",2)
x(B.Te.prototype,"gava","Ce",2)
w(B,"cnq","aqQ",0)
w(B,"cnn","aqJ",0)
w(B,"cnz","as7",0)
w(B,"cnp","aqM",12)
w(B,"cno","aqK",0)})();(function inheritance(){var x=a.inheritMany
x(A.a5,[B.a1R,B.m8,B.EZ,B.ahu,B.n5,B.xQ,B.abY,B.akq,B.h3,B.ub,B.Ic,B.xR,B.xj])
x(A.W,[B.NC,B.Ox,B.Wu,B.Wl,B.BP,B.KH,B.NF,B.NH,B.yz,B.SQ,B.OW,B.OX,B.Rc,B.M6,B.xS,B.BD,B.C0])
x(A.Y,[B.aft,B.VD,B.ahF,B.Wm,B.alX,B.Tf,B.afu,B.afy,B.add,B.amx,B.W0,B.ah_,B.ak7,B.ade,B.ac_,B.als,B.Te])
x(A.jh,[B.bcP,B.bcO,B.bcN,B.bd4,B.bcY,B.bcV,B.bcU,B.bcT,B.bcS,B.bcR,B.aCf,B.aCe,B.aCd,B.bmZ,B.bmQ,B.bmI,B.bmH,B.bmR,B.bmS,B.bmT,B.bmU,B.bmV,B.bmW,B.bmX,B.bmY,B.bmM,B.bmN,B.bmO,B.bmP,B.bMJ,B.bMI,B.bMM,B.bMP,B.bfL,B.bfM,B.bfO,B.bpD,B.bpz,B.bpA,B.bpC,B.bpr,B.bps,B.bpu,B.bpv,B.bpw,B.bpy,B.bpL,B.bpT,B.bpW,B.bpX,B.bpJ,B.bpK,B.bpM,B.bpN,B.bpF,B.bpO,B.bpE,B.bpP,B.bpQ,B.bpR,B.bpS,B.bnT,B.bnY,B.bo_,B.bnX,B.bnV,B.bnW,B.bnU,B.apK,B.apI,B.bx2,B.bx3,B.bx4,B.bx5,B.bx6,B.apO,B.apN,B.apM,B.bCF,B.bCI,B.bCJ,B.bCK,B.b_E,B.b_N,B.b_J,B.b_K,B.b_M,B.b_V,B.b_X,B.b_Y,B.b00,B.b_O,B.b_Q,B.b_R,B.b_U,B.b_v,B.b_w,B.b_t,B.b_u,B.b_z,B.b_F,B.b_G,B.b_I,B.b_A,B.b0C,B.b08,B.b0j,B.b0u,B.b0w,B.b0x,B.b0y,B.b0z,B.b0A,B.b0B,B.b09,B.b0a,B.b0b,B.b0c,B.b0d,B.b0e,B.b0f,B.b0g,B.b0h,B.b0i,B.b0k,B.b0l,B.b0m,B.b0n,B.b0o,B.b01,B.b0v,B.b0r,B.b0s,B.b0t,B.bLX,B.bLZ,B.bM_,B.bM2,B.bNE,B.bNF,B.bNG,B.bNH,B.bNI,B.bNJ,B.bNK,B.bHg,B.bHe,B.bHf,B.bGg,B.bGi,B.bGj,B.bGm,B.bGa,B.bGb,B.bGd,B.bJC,B.bJE,B.bJF,B.bJJ,B.bMR,B.bMS,B.bMT,B.bMU,B.bde,B.bda,B.bdc,B.bdd,B.bdq,B.bdr,B.bds,B.bdt,B.bdw,B.bdx,B.b5Z,B.b5V,B.b5W,B.b5T,B.b5X,B.b5S,B.bEC,B.bED,B.bEE,B.bEF,B.bEG,B.bEI,B.bER,B.bET,B.bEN,B.bEO,B.bEP,B.bEQ,B.bEJ,B.bEK,B.bEM,B.bl3,B.bl4,B.bkU,B.bkV,B.bkX,B.bkY,B.bkZ,B.bl_,B.bl0,B.bkQ,B.bkR,B.bkT,B.blr,B.blb,B.blc,B.bld,B.blj,B.blk,B.blp,B.blq,B.bl5,B.bl6,B.bla,B.ble,B.bl8,B.blf,B.bl7,B.blx,B.blt,B.blu,B.blw,B.bly,B.blz,B.blB,B.blC,B.blD,B.blE,B.bwC,B.bwx,B.bwy,B.bwA,B.bwB,B.b64,B.b65,B.b66,B.b68,B.b69,B.b6b,B.b6c,B.b6d,B.b6g,B.b61,B.b6o,B.b6k,B.b6h,B.b6m,B.b6n,B.b0T,B.b0U,B.b0R,B.b0S,B.bAX,B.bAU,B.bAV,B.bAY,B.bAS,B.bAT,B.b_n,B.b_e,B.b_f,B.b_h,B.b_i,B.b_j,B.b_k,B.b_m,B.b_r,B.b_p,B.b_q,B.b_o])
x(A.h7,[B.bd5,B.bcW,B.bcX,B.bd6,B.bcZ,B.bd_,B.bd0,B.bd1,B.bd2,B.bcQ,B.aCg,B.bn_,B.bn0,B.bmK,B.bmC,B.bmD,B.bmG,B.bmF,B.bmE,B.bMO,B.bMK,B.bML,B.bMQ,B.bfS,B.bfN,B.bfQ,B.bpB,B.bpt,B.bpx,B.bpU,B.bpV,B.bpY,B.bpH,B.bpG,B.bnZ,B.bo0,B.apL,B.apJ,B.bx1,B.bx0,B.bx_,B.apP,B.bCH,B.bCG,B.bCL,B.b_L,B.b0_,B.b_W,B.b_T,B.b_P,B.b_x,B.b_y,B.b_H,B.b_C,B.b_D,B.b0D,B.b06,B.b07,B.b05,B.b04,B.b03,B.b02,B.b0p,B.b0q,B.bM1,B.bLY,B.bNL,B.bHh,B.bGl,B.bGh,B.bGc,B.bJH,B.bJI,B.bJD,B.bMV,B.bdf,B.bdb,B.bd9,B.bdp,B.bdu,B.bdv,B.b6_,B.apT,B.apQ,B.apR,B.apS,B.bEH,B.bES,B.bEU,B.bEL,B.bkW,B.bl1,B.bl2,B.bkS,B.blh,B.bli,B.bls,B.bll,B.blm,B.bln,B.blo,B.bl9,B.blv,B.blA,B.blF,B.bwE,B.bwz,B.bwD,B.b67,B.b6f,B.b6a,B.b63,B.b62,B.b6p,B.b6i,B.b6l,B.b0X,B.b0V,B.b0W,B.bAZ,B.bAW,B.bIB,B.b_g,B.b_l,B.b_s])
x(A.k5,[B.bd3,B.bmJ,B.bmL,B.bMN,B.bfP,B.bfR,B.bpI,B.b0E,B.b_Z,B.b_S,B.b_B,B.bM0,B.bGk,B.bJG,B.b5U,B.b5Y,B.blg,B.b6e,B.b60,B.b6j])})()
A.kx(b.typeUniverse,JSON.parse('{"a1R":{"a5":[],"i":[]},"NC":{"W":[],"i":[]},"EZ":{"a5":[],"i":[]},"aft":{"Y":["NC"]},"m8":{"a5":[],"i":[]},"Ox":{"W":[],"i":[]},"Wu":{"W":[],"i":[]},"Wl":{"W":[],"i":[]},"ub":{"a5":[],"i":[]},"BP":{"W":[],"i":[]},"KH":{"W":[],"i":[]},"ahu":{"a5":[],"i":[]},"VD":{"Y":["Ox"]},"ahF":{"Y":["Wu"]},"n5":{"a5":[],"i":[]},"Wm":{"Y":["Wl"]},"xQ":{"a5":[],"i":[]},"abY":{"a5":[],"i":[]},"akq":{"a5":[],"i":[]},"h3":{"a5":[],"i":[]},"alX":{"Y":["BP"]},"Tf":{"Y":["KH"]},"Ic":{"a5":[],"i":[]},"NF":{"W":[],"i":[]},"NH":{"W":[],"i":[]},"afu":{"Y":["NF"]},"afy":{"Y":["NH"]},"yz":{"W":[],"i":[]},"xR":{"a5":[],"i":[]},"SQ":{"W":[],"i":[]},"add":{"Y":["yz"]},"amx":{"Y":["SQ"]},"OW":{"W":[],"i":[]},"OX":{"W":[],"i":[]},"Rc":{"W":[],"i":[]},"M6":{"W":[],"i":[]},"W0":{"Y":["OW"]},"xj":{"a5":[],"i":[]},"ah_":{"Y":["OX"]},"ak7":{"Y":["Rc"]},"ade":{"Y":["M6"]},"xS":{"W":[],"i":[]},"BD":{"W":[],"i":[]},"ac_":{"Y":["xS"]},"als":{"Y":["BD"]},"C0":{"W":[],"i":[]},"Te":{"Y":["C0"]}}'))
var y=(function rtii(){var x=A.a9
return{M:x("e2<L>"),l:x("c<h,h>"),k:x("am"),T:x("hO<am>"),O:x("uL<h?>"),r:x("eI<h>"),c:x("eI<x>"),d:x("eI<h?>"),n:x("fp<B<@>>"),_:x("fp<u<h,@>?>"),R:x("z<@>"),I:x("F<eI<x>>"),b:x("F<eI<h?>>"),Y:x("F<hR>"),o:x("F<hT>"),K:x("F<B<a2?>>"),t:x("F<u<h,@>>"),L:x("F<+(h,h)>"),B:x("F<+(a1,h,i)>"),s:x("F<h>"),p:x("F<i>"),q:x("F<u<h,@>?>"),D:x("B<u<h,@>>"),j:x("B<@>"),w:x("bj<B<u<h,@>>>"),V:x("bj<+(B<u<h,@>>,u<h,@>?)>"),g:x("bj<+(u<h,@>?,B<u<h,@>>)>"),Z:x("bj<+(u<h,@>?,B<u<h,@>>,B<u<h,@>>)>"),e:x("bj<+(u<h,@>?,u<h,@>?,u<h,@>?)>"),Q:x("bj<+(u<h,@>?,B<u<h,@>>,B<u<h,@>>,B<u<h,@>>,u<h,@>?)>"),W:x("bj<u<h,@>?>"),P:x("u<h,@>"),f:x("u<@,@>"),m:x("iB"),v:x("+(B<u<h,@>>,u<h,@>?)"),i:x("+(u<h,@>?,B<u<h,@>>)"),C:x("+(u<h,@>?,B<u<h,@>>,B<u<h,@>>)"),A:x("+(u<h,@>?,u<h,@>?,u<h,@>?)"),F:x("+(u<h,@>?,B<u<h,@>>,B<u<h,@>>,B<u<h,@>>,u<h,@>?)"),N:x("h"),E:x("ag"),a:x("dl<x>"),G:x("dt<u<h,@>>"),x:x("c0<X?>"),U:x("JQ"),y:x("L"),z:x("@"),S:x("x"),h:x("u<h,@>?"),X:x("a2?"),u:x("h?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.a1q=new B.ub("owner","Owners",null)
D.a1r=new B.ub("staff","Receptionists",null)
D.a1s=new B.ub("traveller","Guests",null)
D.a1u=new B.xR("none",null)
D.a1v=new B.xR(null,null)
D.a1y=new B.xS(null)
D.a2R=new A.cC(null,null,null,null,null,null,C.aW)
D.ag2=new A.a6(C.pm,null,C.aI,null,null)
D.c2r=new A.p("Privacy",null,null,null,null,null)
D.cgU=new A.qc("The NamStay team sees NamStay's own income and basic account details. Owners' income and guests' bookings stay private to each guesthouse.",null,null,null,null,null,null,null,null,null,null)
D.ai7=new A.kV(D.ag2,D.c2r,D.cgU,null,null,null,null,null,null,null,!0,null,null,null,!1,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.a5c=new A.c1(null,null,null,null,D.ai7,null)
D.c5f=new A.p("Only blocked owners",null,null,null,null,null)
D.a5D=new B.a1R(null)
D.a6j=new A.X(1,0.8352941176470589,0.8549019607843137,0.8392156862745098,C.N)
D.a6R=new A.X(1,0.9450980392156862,0.9529411764705882,0.9450980392156862,C.N)
D.a76=new B.yz(null)
D.a9n=new A.ab(0,14,0,0)
D.a9B=new A.ab(12,0,12,12)
D.a9C=new A.ab(12,0,6,0)
D.aah=new A.ab(4,0,4,8)
D.aaj=new A.ab(6,0,6,0)
D.aav=new A.cr(C.dU,"No payments in the last 90 days.",null,null)
D.aaw=new A.cr(C.eo,"No invoices here.",null,null)
D.aax=new A.cr(C.eb,"You need the Subscriptions & commission right for NamStay Billing.",null,null)
D.aaE=new A.cr(C.eb,"Only NamStay admins can see this.",null,null)
D.aaF=new A.cr(C.hQ,"No help requests here.",null,null)
D.F6=new A.a1(57508,"MaterialIcons",!1)
D.aaI=new A.cr(D.F6,"No guesthouses here.",null,null)
D.aaJ=new A.cr(E.Fd,"Nobody here.",null,null)
D.aaK=new A.cr(C.fc,"Nothing to check.",null,null)
D.Em=new A.cr(C.eb,"You need the Security right.",null,null)
D.aaU=new A.cr(C.eo,"No bookings through NamStay yet.",null,null)
D.aaW=new A.cr(C.eb,"Only the NamStay team can see this (after the database update).",null,null)
D.aaX=new A.cr(C.eb,"You need the Bank details right.",null,null)
D.aaY=new A.cr(C.pa,"No chats yet.",null,null)
D.ab_=new A.cr(F.kr,"No commission this month. Commission starts after a guesthouse accepts a commission agreement.",null,null)
D.ab6=new A.cr(C.dy,"No commission guesthouses yet.",null,null)
D.ab9=new A.cr(C.kk,"No NamStay bookings in this period.",null,null)
D.c3_=new A.p("Report per guesthouse",C.cK,null,null,null,null)
D.abl=new A.cH(1,C.aU,D.c3_,null)
D.c3b=new A.p("Guests who left without paying",C.bM,null,null,null,null)
D.abm=new A.cH(1,C.aU,D.c3b,null)
D.c0H=new A.p("NamStay bank account (owners pay here)",C.bM,null,null,null,null)
D.abn=new A.cH(1,C.aU,D.c0H,null)
D.c4m=new A.p("NamStay Billing: money owners owe NamStay",C.cK,null,null,null,null)
D.abo=new A.cH(1,C.aU,D.c4m,null)
D.c8C=new A.p("Walk-ins of guests who first found the guesthouse in NamStay (last 60 days)",C.a3,null,null,null,null)
D.abp=new A.cH(1,C.aU,D.c8C,null)
D.cad=new A.p("Commission guesthouses",C.cK,null,null,null,null)
D.abq=new A.cH(1,C.aU,D.cad,null)
D.c6G=new A.p("People using NamStay",C.ei,null,null,null,null)
D.abt=new A.cH(1,C.aU,D.c6G,null)
D.c1C=new A.p("How subscriptions work",C.aJ,null,null,null,null)
D.c9M=new A.p("The month the account opens is free. The next month is used and paid on its last day. Not paid = blocked on the 1st. Proof sent = open 72 hours while you check. Confirmed = open to the end of the next month. Owners on a commission agreement are on the Commission list and are never blocked automatically.",C.a9,null,null,null,null)
D.aAS=x([D.c9M,C.S],y.p)
D.abw=new A.EL(null,D.c1C,null,D.aAS,C.a1,null,null,null,null)
D.acg=new A.a1(57424,"MaterialIcons",!1)
D.F2=new A.a1(57442,"MaterialIcons",!1)
D.wH=new A.a1(57898,"MaterialIcons",!1)
D.acG=new A.a1(58075,"MaterialIcons",!1)
D.adz=new A.a1(59083,"MaterialIcons",!1)
D.adM=new A.a6(D.F2,null,C.W,null,null)
D.x6=new A.a6(C.iL,null,C.W,null,null)
D.adU=new A.a6(C.dy,18,null,null,null)
D.adY=new A.a6(C.wR,null,C.aD,null,null)
D.FU=new A.a6(E.wC,null,null,null,null)
D.ael=new A.a6(C.m4,null,C.W,null,null)
D.aep=new A.a6(G.pj,null,null,null,null)
D.aeq=new A.a6(C.kn,40,C.V,null,null)
D.acx=new A.a1(57791,"MaterialIcons",!1)
D.aes=new A.a6(D.acx,18,null,null,null)
D.FZ=new A.a6(F.kr,null,C.W,null,null)
D.aeK=new A.a6(G.pj,18,null,null,null)
D.adJ=new A.a1(984374,"MaterialIcons",!1)
D.aeQ=new A.a6(D.adJ,null,C.W,null,null)
D.aeS=new A.a6(F.kr,null,C.V,null,null)
D.afa=new A.a6(C.km,18,null,null,null)
D.afc=new A.a6(C.iM,null,C.aI,null,null)
D.afm=new A.a6(C.pl,null,C.a_,null,null)
D.afp=new A.a6(E.FN,null,C.aD,null,null)
D.afC=new A.a6(C.pu,null,null,null,null)
D.afJ=new A.a6(C.pf,null,C.W,null,null)
D.afN=new A.a6(E.wF,12,C.hH,null,null)
D.afW=new A.a6(C.eb,null,C.a_,null,null)
D.afX=new A.a6(C.pc,null,C.a_,null,null)
D.ag0=new A.a6(C.kn,null,C.V,null,null)
D.agn=new A.a6(C.wT,null,C.W,null,null)
D.Gl=new A.a6(C.FC,null,C.W,null,null)
D.agq=new A.a6(D.wH,null,null,null,null)
D.agE=new A.a6(G.m1,null,null,null,null)
D.acl=new A.a1(57487,"MaterialIcons",!1)
D.agI=new A.a6(D.acl,null,null,null,null)
D.ah6=new A.hw("Unpaid guests","When a guest leaves and the guesthouse portal shows money still owed, the guest is told at once to pay within 30 days. NamStay reminds them on day 7, 20 and 28 (you can also call, WhatsApp or SMS them here). After 30 days they go on the unpaid list: every guesthouse is warned when that phone number books. When the guesthouse records the payment, the guest comes off the list automatically.",null)
D.ah7=new A.hw("Report per guesthouse","Booked: guests who booked with NamStay in this period.\nStayed: reception booked the guest in.\nPaid: the stay is paid in full.\nCommission earned: the guest stayed and the guesthouse received the money.\nExpected: what you will earn if the guests who booked come and pay.\nTo invoice: earned, not on an invoice yet. An invoice is made when the guest has left.\n\nMonthly clients pay the agreed amount and no commission. Their money and guest names are private, so you see only numbers.",null)
D.ah9=new A.hw("NamStay bank account",'The account where owners pay NamStay. Only the super admin and admins with the "NamStay bank details" right can change it. Every admin is told of a change, and owners see it only after 24 hours. If a change looks wrong, any admin can revoke it in those 24 hours.',null)
D.ahl=new A.hw("Commission guesthouses","Guesthouses that pay NamStay a commission for each booking made in the app, instead of a monthly fee. They are never blocked automatically: only by hand in NamStay Billing when an invoice is not paid. Each guesthouse can have its own rate; if not, the general rate is used.",null)
D.ahm=new A.hw("Bypass check","A walk-in is flagged when its phone number belongs to a NamStay guest who, in the 30 days before, looked at that guesthouse, chatted with it, or made an app booking that was not paid. It may be a guest who came through NamStay but was recorded as a walk-in. Check it (call the owner or the guest), then you can add the commission. The owner is told and can answer in the help desk.",null)
D.ahd=new A.hw("Commission",'Only guesthouses that ACCEPTED a commission agreement pay commission, and only on bookings made through NamStay after the agreement. Commission is due when the client paid, or stayed even without paying everything (then "client still owes" shows). Guesthouses on a monthly subscription, or without an agreement, pay no commission.',null)
D.aij=x([D.ahd],y.p)
D.bTA=new A.a_("pending","To approve")
D.bUf=new A.a_("approved","Approved")
D.bUE=new A.a_("hidden","Hidden")
D.bUn=new A.a_("draft","Unfinished")
D.ait=x([D.bTA,D.bUf,D.bUE,D.bUn,C.kZ],y.L)
D.bWr=new A.eg(["traveller","Travellers",C.wU,C.h8])
D.bWe=new A.eg(["owner","Owners",C.dy,C.W])
D.bWz=new A.eg(["manager","Managers",G.Fs,F.vb])
D.bWl=new A.eg(["employee","Employees",C.fE,C.op])
D.M5=x([D.bWr,D.bWe,D.bWz,D.bWl],A.a9("F<+(h,h,a1,X)>"))
D.bTa=new A.a_("all","All clients")
D.bUk=new A.a_("commission","Commission")
D.bV1=new A.a_("subscription","Monthly")
D.bU0=new A.a_("none","No agreement")
D.b_W=x([D.bTa,D.bUk,D.bV1,D.bU0],y.L)
D.bTg=new A.a_("unpaid","Not paid")
D.bUT=new A.a_("overdue","Overdue")
D.Xp=new A.a_("paid","Paid")
D.b00=x([D.bTg,D.bUT,D.Xp,C.kZ],y.L)
D.bT5=new A.a_(0,"Invoices")
D.bU6=new A.a_(1,"Bookings via NamStay")
D.bTc=new A.a_(2,"Chats")
D.bTY=new A.a_(3,"Payments & references")
D.bTF=new A.a_(4,"NamStay bank")
D.bU3=new A.a_(5,"Bypass check")
D.bTQ=new A.a_(6,"Unpaid guests")
D.b0i=x([D.bT5,D.bU6,D.bTc,D.bTY,D.bTF,D.bU3,D.bTQ],A.a9("F<+(x,h)>"))
D.bU5=new A.a_("booked","By booking day")
D.bTO=new A.a_("arrival","By arrival day")
D.b0W=x([D.bU5,D.bTO],y.L)
D.bTS=new A.a_("open","To pay")
D.bTB=new A.a_("listed","On the unpaid list")
D.b1n=x([D.bTS,D.bTB,D.Xp,C.kZ],y.L)
D.bTE=new A.a_("due","To pay this month")
D.bTM=new A.a_("waiting","Proof to check")
D.bUV=new A.a_("paused","Blocked")
D.bTj=new A.a_("trial","Free month")
D.bUW=new A.a_("paying","Paying")
D.bUz=new A.a_("to_agree","Agreement waiting")
D.bVf=new A.a_("extended","Trial extended")
D.b1T=x([C.kZ,D.bTE,D.bTM,D.bUV,D.bTj,D.bUW,D.bUz,D.bVf],y.L)
D.bV4=new A.a_("today","Today")
D.bVj=new A.a_("last_week","Last week")
D.bUO=new A.a_("last_month","Last month")
D.b28=x([D.bV4,E.Xj,D.bVj,E.zq,D.bUO],y.L)
D.bV8=new A.a_("admin","NamStay team")
D.bUU=new A.a_("owner","Owners")
D.bV0=new A.a_("staff","Receptionists")
D.bV5=new A.a_("traveller","Guests")
D.b3n=x([D.bV8,D.bUU,D.bV0,D.bV5],y.L)
D.c1b=new A.p("% of booking",null,null,null,null,null)
D.a3x=new A.e2(!1,null,D.c1b,y.M)
D.c7z=new A.p("N$ per booking",null,null,null,null,null)
D.a3z=new A.e2(!0,null,D.c7z,y.M)
D.b4A=x([D.a3x,D.a3z],A.a9("F<e2<L>>"))
D.ah5=new A.hw("Alerts, email and WhatsApp",'Phone alerts pop up even when NamStay is closed, for everyone who turns them on. Email and WhatsApp send copies of important alerts (security, invoices, payments, new bookings). They work after the email and WhatsApp accounts are connected; until then messages show "Not set up" and nothing is pretended.',null)
D.b4N=x([D.ah5],y.p)
D.bjW=new A.cc("support_tickets",null,null)
D.b5X=x([D.bjW],A.a9("F<cc>"))
D.ahh=new A.hw("Two-step login for the team","Team accounts can see money, bank details and people. With two-step login, a stolen password is not enough. Choose a date: from that day, team functions only work for team members who use two-step login. Give everyone time to turn it on first (Me \u2192 Two-step login).",null)
D.b8I=x([D.ahh],y.p)
D.ahj=new A.hw("Owed to NamStay",'Every booking made through NamStay at this guesthouse, and the commission on each. "Not invoiced yet" will go on the next monthly invoice.',null)
D.bak=x([D.ahj],y.p)
D.c5K=new A.p("Traveller",null,null,null,null,null)
D.a8y=new A.eI("traveller",D.c5K,C.cG,null,y.r)
D.c8y=new A.p("Owner",null,null,null,null,null)
D.a8x=new A.eI("owner",D.c8y,C.cG,null,y.r)
D.c5H=new A.p("Receptionist",null,null,null,null,null)
D.a8z=new A.eI("staff",D.c5H,C.cG,null,y.r)
D.bc_=x([D.a8y,D.a8x,D.a8z],A.a9("F<eI<h>>"))
D.ahb=new A.hw("Agreements","Each owner chooses one agreement with NamStay: a monthly subscription, or commission per booking made through NamStay. Until one side proposes and the other accepts, there is NO commission and no fee yet (free month).",null)
D.bdq=x([D.ahb],y.p)
D.bhP=x([E.Xo,E.Xl,E.Xn],y.L)
D.bjX=new B.Ox(null)
D.bNa={now:0,today:1,week:2,total:3}
D.bm9=new A.c(D.bNa,["Online now","Today","7 days","All accounts"],y.l)
D.bM7={all:0,trial:1,extended:2,commission:3,subscription:4,to_agree:5,paying:6,paused:7,due:8,waiting:9}
D.bma=new A.c(D.bM7,["All subscription owners (and not decided yet)","In free month","Free trial extended","On commission","On monthly subscription","Agreement waiting","Paying","Blocked (not paid)","To pay this month","Proof sent, to check"],y.l)
D.bMW={submitted:0,authorized:1,added:2,edited:3,removed:4,authorization_cancelled:5}
D.bmj=new A.c(D.bMW,["Submitted by the guesthouse","Change authorized","Added by NamStay Billing","Changed by NamStay Billing","Removed by NamStay Billing","Authorization cancelled"],y.l)
D.bMN={sent:0,queued:1,not_configured:2,no_address:3,failed:4}
D.bmo=new A.c(D.bMN,["sent","waiting to send","NOT SENT: not set up yet","not sent: no address","FAILED"],y.l)
D.bmu=new A.cI([null,"Everything","places","Guesthouses","rooms","Rooms","profiles","Accounts","place_staff","Receptionists","shifts","Shifts","bookings","Bookings","owner_subscriptions","Subscriptions","subscription_payments","Subscription payments","support_tickets","Help requests","app_settings","Settings","towns","Towns"],A.a9("cI<h?,h>"))
D.bMr={sent:0,queued:1,sending:2,failed:3,not_configured:4}
D.bUX=new A.a_("Sent",C.V)
D.bUi=new A.a_("Waiting",C.aD)
D.bTi=new A.a_("Sending",C.aD)
D.bUc=new A.a_("Failed",C.a_)
D.bTo=new A.a_("Not set up",C.a_)
D.S4=new A.c(D.bMr,[D.bUX,D.bUi,D.bTi,D.bUc,D.bTo],A.a9("c<h,+(h,X)>"))
D.bMX={full:0,places:1,subscriptions:2,bank:3,namstay_bank:4,security:5,people:6,helpdesk:7,revenue:8,towns:9}
D.S9=new A.c(D.bMX,["FULL RIGHTS: all the work below except bank details (cannot delete admins or change team rights; can reset an admin's password)","Guesthouses (register, edit, approve, delete)","NamStay Billing: subscriptions, commission invoices, block / unblock","Bank details of guesthouses (authorize and change) \u2014 not included in full rights","NamStay's own bank details (where owners pay) \u2014 not included in full rights","Security (locked accounts, failed logins, unlock)","People (edit and delete accounts)","Help desk (password reset codes)","NamStay income","Town information"],y.l)
D.bNg={insert:0,update:1,delete:2}
D.Sb=new A.c(D.bNg,["added","changed","deleted"],y.l)
D.bM8={subscription:0,commission:1,none:2}
D.yN=new A.c(D.bM8,["Monthly subscription","Commission","No agreement yet"],y.l)
D.bM9={guesthouse:0,owner:1,general:2}
D.Sh=new A.c(D.bM9,["own rate","owner agreement","general rate"],y.l)
D.bLW=new B.OX(null)
D.c3H=new A.p("Nobody here.",C.a9,null,null,null,null)
D.bOz=new A.J(C.aK,D.c3H,null)
D.aa8=new A.ab(24,8,24,0)
D.c2n=new A.p("Invoices are also made automatically on the 1st of each month for the month before. Bookings already on an invoice are never charged twice.",C.ax,null,null,null,null)
D.bOC=new A.J(D.aa8,D.c2n,null)
D.c2K=new A.p("Only the super admin can switch these.",C.a9,null,null,null,null)
D.bOD=new A.J(C.cU,D.c2K,null)
D.bRz=new A.bs("Blocked",C.a_,C.b4,null)
D.bRQ=new A.bs("Part paid",C.aD,C.aT,null)
D.bRV=new A.bs("Commission added",C.V,C.ak,null)
D.bRX=new A.bs("Void",C.aI,C.e6,null)
D.bS_=new A.bs("Active",C.V,C.ak,null)
D.bS3=new A.bs("Free month",C.V,C.ak,null)
D.bS4=new A.bs("Not paid",C.a_,C.b4,null)
D.bS7=new A.bs("Closed",C.a_,C.b4,null)
D.bS8=new A.bs("Open 72 h \xb7 checking",C.aD,C.aT,null)
D.cly=new B.Wu(null)
D.bVr=new A.br(C.dy,"Guesthouses",D.cly)
D.ac3=new B.NC(null)
D.bVw=new A.br(D.F6,"Reports",D.ac3)
D.adj=new A.a1(58751,"MaterialIcons",!1)
D.clM=new B.akq(null)
D.bVB=new A.br(D.adj,"Settings",D.clM)
D.a1p=new B.KH(null)
D.bVD=new A.br(C.pv,"Subscriptions",D.a1p)
D.ac5=new B.NH(null)
D.bVI=new A.br(P.iN,"History",D.ac5)
D.clv=new B.ahu(null)
D.bVL=new A.br(C.Fh,"Overview",D.clv)
D.bLU=new B.OW(null)
D.bVP=new A.br(C.dU,"NamStay Billing",D.bLU)
D.a77=new B.M6(null)
D.bVQ=new A.br(F.kr,"Commission",D.a77)
D.bXC=new B.Rc(null)
D.bVR=new A.br(C.x2,"Security",D.bXC)
D.clw=new B.Wl(null)
D.bVU=new A.br(G.wX,"People",D.clw)
D.ac4=new B.NF(null)
D.bW5=new A.br(C.hQ,"Help desk",D.ac4)
D.bX7=new A.c8("Changes (kept forever)",null,null)
D.bXe=new A.c8("Owners on monthly subscription",null,null)
D.bXi=new A.c8("Team",null,null)
D.bXj=new A.c8("Protected history",null,null)
D.bXm=new A.c8("Last messages",null,null)
D.bXp=new A.c8("Block / unblock history",null,null)
D.bXu=new A.c8("To check",null,null)
D.A7=new A.M(0,38)
D.bZR=new A.M(0,42)
D.c_h=new A.M(70,36)
D.ceT=new A.H(!0,C.a_,null,null,null,null,15,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c0b=new A.p("Turn on two-step login",D.ceT,null,null,null,null)
D.c0l=new A.p("Only after you checked the request is really from the owner (official email and a call back to the registered number). Authorizing does not change anything yet.",C.d8,null,null,null,null)
D.c0q=new A.p("Email",null,null,null,null,null)
D.c0x=new A.p("Add a team member",null,null,null,null,null)
D.c0F=new A.p("The owner must already have a NamStay account (Create account in the app). Then fill in the place for them.",C.cC,null,null,null,null)
D.Zm=new A.p("Unblock",null,null,null,null,null)
D.c0O=new A.p("The person must first create a NamStay account (Create account). Then type their number here.",C.a9,null,null,null,null)
D.c0P=new A.p("Push the update to everyone",null,null,null,null,null)
D.c0Q=new A.p("Unlock this account?",null,null,null,null,null)
D.c0V=new A.p("Remove own rate",null,null,null,null,null)
D.c1c=new A.p("Register a guesthouse for an owner",C.bO,null,null,null,null)
D.c1d=new A.p("Private business record: only what happened is kept (no amounts, guest names or texts).",C.a9,null,null,null,null)
D.Zp=new A.p("Delete for good",null,null,null,null,null)
D.c1r=new A.p("Email and WhatsApp warnings are not set up yet",null,null,null,null,null)
D.Zq=new A.p("Unlock",null,null,null,null,null)
D.c1x=new A.p("Tell the client:",C.a3,null,null,null,null)
D.c1A=new A.p("Set in the Subscriptions tab (tap the fee at the top)",null,null,null,null,null)
D.c1E=new A.p("Set rate",null,null,null,null,null)
D.c1G=new A.p("They are on a separate list (Commission tab) and are never blocked automatically. Tap for this month's commission.",null,null,null,null,null)
D.c1K=new A.p("Nobody in the last 5 minutes.",null,null,null,null,null)
D.c1L=new A.p("Asks for a longer trial",F.AE,null,null,null,null)
D.c1Q=new A.p("Every payment to NamStay, with the bank or proof reference used to trace it. A payment cannot be confirmed without a reference.",C.ax,null,null,null,null)
D.c2_=new A.p("Email copies",null,null,null,null,null)
D.c24=new A.p("Stop showing",null,null,null,null,null)
D.c28=new A.p("Older versions cannot continue until they update. Use it for important fixes.",null,null,null,null,null)
D.c2g=new A.p("Cancel authorization",null,null,null,null,null)
D.c2i=new A.p("No email or WhatsApp messages yet.",C.a9,null,null,null,null)
D.c2m=new A.p("Proposed to every new owner (recommended plan). Tap to change.",null,null,null,null,null)
D.c2p=new A.p("Create and fill in the details",null,null,null,null,null)
D.c2s=new A.p("Protects money, bank details and people.",null,null,null,null,null)
D.c2v=new A.p("Excel file",null,null,null,null,null)
D.c2x=new A.p("Push the update to everyone",C.a3,null,null,null,null)
D.c2C=new A.p("Choose the date",null,null,null,null,null)
D.c2D=new A.p("Unblock when the outstanding amount is paid, or for an approved exception.",C.d8,null,null,null,null)
D.c2E=new A.p("Set up",null,null,null,null,null)
D.c2N=new A.p("Call, help desk, edit",null,null,null,null,null)
D.c31=new A.p("This removes the person, their guesthouses (if any), rooms, bookings and history. It cannot be undone.",null,null,null,null,null)
D.c34=new A.p("Required update",C.aJ,null,null,null,null)
D.c36=new A.p("Needs the WhatsApp Business (Cloud API) account and an approved message template.",null,null,null,null,null)
D.c3f=new A.p('Tap to see them. When the money arrives, press "Payment received: unblock".',null,null,null,null,null)
D.c3h=new A.p("Please do this today:\n1. Call (or email) the client.\n2. Explain why the payment was not confirmed (for example: money not in the account, wrong amount, unclear proof, wrong reference).\n3. Tell them how to fix it: pay or pay the difference, then upload a clear new proof in NamStay (More \u2192 Subscription). Their account opens again for 72 hours while you check it.",null,null,null,null,null)
D.c3l=new A.p("Add",null,null,null,null,null)
D.c3x=new A.p("The owner gets an alert with this short reason, their percentage and what is missing. After that they get a reminder every 24 hours (they can switch it off).",C.a9,null,null,null,null)
D.c3z=new A.p("Who has it, and from when it is required",null,null,null,null,null)
D.c3B=new A.p("Every owner, staff member and guest gets an alert: tap to update. You can make it required.",null,null,null,null,null)
D.c3C=new A.p("Stop requiring",null,null,null,null,null)
D.c3E=new A.p("Next step: contact the client",null,null,null,null,null)
D.c3F=new A.p("Remove all",null,null,null,null,null)
D.c3K=new A.p("Write the reason. The owner sees it, and the account stays closed.",C.a9,null,null,null,null)
D.c3N=new A.p("For every guesthouse without its own rate. Tap to change.",null,null,null,null,null)
D.c3T=new A.p("Applies to bookings paid from now on. Bookings already paid keep their commission. The owner is told.",C.ax,null,null,null,null)
D.c4d=new A.p("No bank details yet.",C.a9,null,null,null,null)
D.c4k=new A.p("Payment received: unblock",null,null,null,null,null)
D.c4t=new A.p("What can they do?",C.a3,null,null,null,null)
D.c4x=new A.p("WhatsApp copies",null,null,null,null,null)
D.c4B=new A.p("Make commission invoices for",null,null,null,null,null)
D.c4D=new A.p("This account is protected.",C.a9,null,null,null,null)
D.c4O=new A.p("SMS",null,null,null,null,null)
D.c4Q=new A.p("Every NamStay admin is told now. Owners see the change only after 24 hours, and any admin can revoke it before then.",C.d8,null,null,null,null)
D.c4R=new A.p("Authorize a change",null,null,null,null,null)
D.c5b=new A.p("Monthly subscription fee",null,null,null,null,null)
D.c5c=new A.p("No locked accounts.",C.a9,null,null,null,null)
D.c5G=new A.p("Gives a 6-digit code to tell the client by phone",null,null,null,null,null)
D.c5M=new A.p("No flagged walk-ins.",C.a9,null,null,null,null)
D.ZG=new A.p("Register a guesthouse for an owner",null,null,null,null,null)
D.c5O=new A.p("Revoke this change?",null,null,null,null,null)
D.c5U=new A.p("Cancel this debt?",null,null,null,null,null)
D.c5W=new A.p("Town information",null,null,null,null,null)
D.c5Y=new A.p("Delete guesthouse for good?",null,null,null,null,null)
D.c5Z=new A.p("Monthly subscription fee",C.a3,null,null,null,null)
D.c6_=new A.p("Commission for new owners",null,null,null,null,null)
D.c62=new A.p("Ask the owner to finish",null,null,null,null,null)
D.c65=new A.p("Agreement & details",null,null,null,null,null)
D.c67=new A.p("Travellers will not be able to book this owner's places. Nothing is deleted: bookings, invoices and payments stay.",C.d8,null,null,null,null)
D.c68=new A.p("Commission this month",null,null,null,null,null)
D.c69=new A.p("Used by every commission guesthouse that has no rate of its own. A rate set on one guesthouse always wins.",C.d8,null,null,null,null)
D.c6a=new A.p("Delete this account for good?",null,null,null,null,null)
D.c6e=new A.p("Phone alerts when the app is closed; email and WhatsApp copies",null,null,null,null,null)
D.c6n=new A.p("Guests who chatted with commission guesthouses in the last 30 days. Only numbers, no messages. Many chats with no booking, or guests saying they stayed there without a booking, can mean bookings outside the app.",C.ax,null,null,null,null)
D.c6o=new A.p("No bank account shown to owners yet.",C.a9,null,null,null,null)
D.c6p=new A.p("Alerts, email and WhatsApp",null,null,null,null,null)
D.c6w=new A.p("NamStay management",C.dp,null,null,null,null)
D.ZJ=new A.p("Revoke",null,null,null,null,null)
D.c6J=new A.p("Extend",null,null,null,null,null)
D.c6K=new A.p("Edit account",null,null,null,null,null)
D.c7_=new A.p("Add commission to this booking?",null,null,null,null,null)
D.c76=new A.p('"About this town" and things to see, shown to travellers',null,null,null,null,null)
D.c78=new A.p("Change team rights",null,null,null,null,null)
D.c7b=new A.p("Make invoices",null,null,null,null,null)
D.c7c=new A.p("Some clients are not used to technology: if in doubt, call them.",C.ax,null,null,null,null)
D.c7i=new A.p("Who is online",null,null,null,null,null)
D.c7k=new A.p("Two-step login for the team",C.a3,null,null,null,null)
D.c7p=new A.p("Only the super admin can add or remove team members.",C.a9,null,null,null,null)
D.c7D=new A.p('Needs an email service (Resend) connected to the Edge Function "notify".',null,null,null,null,null)
D.c7G=new A.p("Those owners are blocked. Check the payment today, then confirm or call the client.",null,null,null,null,null)
D.ZN=new A.p("Cancel debt",null,null,null,null,null)
D.c7W=new A.p('1. Open NamStay \u2192 Log in \u2192 "I have a reset code from the NamStay team".\n2. Type your phone number and this code.\n3. Choose a new password (only you know it).\nThe code works once and expires in 24 hours.',null,null,null,null,null)
D.c85=new A.p("Edit name, phone or type",null,null,null,null,null)
D.c86=new A.p("Those owners are blocked now. Check the payments today.",null,null,null,null,null)
D.c8i=new A.p("Check your bank statement. Type the reference you see there (or on the proof), so the money can be traced later. The same reference cannot be used twice.",C.a9,null,null,null,null)
D.c8l=new A.p("Call guesthouse",null,null,null,null,null)
D.c8o=new A.p("Step 1: Authorize a change",null,null,null,null,null)
D.c8z=new A.p("Send to everyone",null,null,null,null,null)
D.c8N=new A.p("Reset password (help desk)",null,null,null,null,null)
D.c94=new A.p("Tap a person to call, help with the password, edit or delete.",C.a9,null,null,null,null)
D.c96=new A.p("Add / change",null,null,null,null,null)
D.c99=new A.p("Town information",C.a3,null,null,null,null)
D.c9c=new A.p("An owner proposed terms, or has not accepted yet. Tap to see them.",null,null,null,null,null)
D.c9f=new A.p("Tap a number to see the details.",C.ax,C.aY,null,null,null)
D.c9g=new A.p("Never blocked.",C.a9,null,null,null,null)
D.c9n=new A.p("NamStay income this month",E.AD,null,null,null,null)
D.c9t=new A.p("Payment not confirmed",null,null,null,null,null)
D.c9z=new A.p("General commission (all guesthouses)",null,null,null,null,null)
D.c9U=new A.p("Reset code",null,null,null,null,null)
D.c9V=new A.p("Only when you saw the money (bank, e-wallet or cash). The account opens at once until the end of next month, and an invoice is made.",C.a9,null,null,null,null)
D.c9Z=new A.p("Authorize",null,null,null,null,null)
D.ca8=new A.p("Block (unpaid)",null,null,null,null,null)
D.caa=new A.p("Change owner",null,null,null,null,null)
D.caf=new A.p("Two-step login for the team",null,null,null,null,null)
D.cal=new A.p("Delete account",C.tu,null,null,null,null)
D.cao=new A.p("Alerts, email and WhatsApp",C.a3,null,null,null,null)
D.cax=new A.p("Every change in NamStay: who did it and when. Kept for 6 months. Only the NamStay team sees this.",C.ax,null,null,null,null)
D.cay=new A.p("Add commission",null,null,null,null,null)
D.caJ=new A.p("Also deletes their guesthouses and history",null,null,null,null,null)
D.caU=new A.p("What is owed",null,null,null,null,null)
D.cb7=new B.BD(null)
D.cbB=new A.fQ("  \u2192  ",null,null,C.bJ,null,null,null,null,null,null,null)
D.cd7=new A.H(!0,null,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdT=new A.H(!0,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.nq,null,null,null,null,null,null,null,null)
D.cf7=new A.H(!0,C.bx,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfl=new A.H(!0,C.W,null,null,null,null,34,C.dg,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfu=new A.H(!0,C.W,null,null,null,null,36,C.al,null,8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chU=new B.BP(null)
D.cjg=new B.SQ(null)})()};
(a=>{a["MfO/8hhoQPqbhzwki3c6Kt4pROU="]=a.current})($__dart_deferred_initializers__);