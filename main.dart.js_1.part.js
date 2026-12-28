((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,F,D={
aoM(d){var x=0,w=A.o(y.o),v,u,t,s,r,q,p,o,n,m
var $async$aoM=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:m=d.h(0,"places")
if(m==null){m=y.b
m=A.E(m,m)}u=A.cX(y.B.a(m),y.w,y.b)
x=3
return A.e(E.a0z(A.bP(u.h(0,"logo_path"))),$async$aoM)
case 3:t=f
s=F.o.aL(A.bL(d.h(0,"check_out")).cC(A.bL(d.h(0,"check_in"))).a,864e8)
m=d.h(0,"total_nad")
r=A.ap(m==null?0:m)
m=d.h(0,"paid_nad")
q=A.ap(m==null?0:m)
p=s===0?r:r/s
m=u.h(0,"vat_number")
o=F.p.ai(J.aI(m==null?"":m))
n=B.uK("Invoice "+A.f(d.h(0,"ref")))
m=B.aKC(!1,G.oN,null,C.hZ,null,null)
n.qs(new B.rI(m,new D.bO6(u,o,t,q,r,d,s,p)))
v=n.fG()
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aoM,w)},
bO6:function bO6(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bO5:function bO5(){}},E,B,C,G
J=c[1]
A=c[0]
F=c[2]
D=a.updateHolder(c[10],D)
E=c[12]
B=c[19]
C=c[40]
G=c[39]
var z=a.updateTypes(["oZ(it)"])
D.bO6.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n=this,m="legal_name",l=null,k="name",j="guest_phone",i="guest_country",h="#,##0.00",g="invoice_note",f=n.a,e=f.h(0,m)
if(e==null)e=f.h(0,k)
x=y.u
e=A.b([B.bB(J.aI(e==null?"":e),B.dy(l,l,l,l,l,l,l,l,l,C.b5,l,l,18,l,C.bb,l,!0,l,l,l,l),l,l)],x)
if(f.h(0,m)!=null){w=f.h(0,k)
e.push(B.bB(J.aI(w==null?"":w),l,l,l))}w=f.h(0,"address")
v=f.h(0,"towns")
w=[w,v==null?l:J.w(v,k),"Namibia"]
e.push(B.bB(new A.ai(w,new D.bO5(),A.af(w).i("ai<1>")).aK(0,", "),l,l,l))
if(f.h(0,"phone")!=null)e.push(B.bB("Tel "+A.f(f.h(0,"phone")),l,l,l))
w=n.b
v=w.length!==0
if(v)e.push(B.bB("VAT no. "+w,l,l,l))
e=A.b([E.az8(E.yy(e,C.hI))],x)
w=n.c
if(w!=null)e.push(new B.NR(B.bZd(w),C.C7,90,90))
e=E.aRC(e,C.hI)
w=n.d
u=n.e
if(w>=u)t=v?"TAX INVOICE / RECEIPT":"INVOICE / RECEIPT"
else t=v?"TAX INVOICE":"INVOICE"
t=B.bB(t,B.dy(l,B.G7("#0E6A6C"),l,l,l,l,l,l,l,C.b5,l,l,16,l,C.bb,l,!0,l,l,l,l),l,l)
s=n.f
r=B.bB("Invoice no. "+A.f(s.h(0,"ref")),l,l,l)
q=s.h(0,"confirmed_at")
q=B.bB("Date "+B.mc(q==null?s.h(0,"created_at"):q),l,l,l)
p=s.h(0,"guest_name")
p=A.f(p==null?"":p)
o=s.h(0,j)==null?"":"  \xb7  "+A.f(s.h(0,j))
o=A.b([e,new B.dQ(l,24,l),t,new B.dQ(l,8,l),r,q,new B.dQ(l,12,l),B.bB("Bill to: "+p+o,l,l,l)],x)
if(s.h(0,i)!=null)o.push(B.bB("Country: "+A.f(s.h(0,i)),l,l,l))
o.push(new B.dQ(l,18,l))
e=s.h(0,"rooms")
e=e==null?l:J.w(e,k)
e=A.b([[A.f(e==null?"Room":e)+" \xb7 "+B.mc(s.h(0,"check_in"))+" to "+B.mc(s.h(0,"check_out")),""+n.r,"N$ "+A.aU(h).O(n.w),"N$ "+A.aU(h).O(u)]],y.r)
t=B.dy(l,l,l,l,l,l,l,l,l,C.b5,l,l,l,l,C.bb,l,!0,l,l,l,l)
o.push(B.tn(C.a_4,A.I([1,C.eB,2,C.eB,3,C.eB],y.e,y.k),l,e,1,t,["Description","Nights","Rate","Amount"]))
o.push(new B.dQ(l,12,l))
x=A.b([],x)
if(v)F.i.H(x,E.c3j(u,11))
e=v?"Total incl. VAT "+("N$ "+A.aU(h).O(u)):"Total "+("N$ "+A.aU(h).O(u))
x.push(B.bB(e,B.dy(l,l,l,l,l,l,l,l,l,C.b5,l,l,13,l,C.bb,l,!0,l,l,l,l),l,l))
x.push(B.bB("Paid "+("N$ "+A.aU(h).O(w)),l,l,l))
if(u>w)x.push(B.bB("Still to pay "+("N$ "+A.aU(h).O(u-w)),B.dy(l,l,l,l,l,l,l,l,l,C.b5,l,l,l,l,C.bb,l,!0,l,l,l,l),l,l))
o.push(new B.uc(C.eB,l,l,E.yy(x,C.Dw)))
o.push(E.bRN())
e=f.h(0,g)
if(J.aI(e==null?"":e).length!==0)o.push(B.bB(J.aI(f.h(0,g)),l,l,l))
o.push(new B.dQ(l,6,l))
o.push(B.bB("Made with NamStay",G.a_F,l,l))
return E.yy(o,C.hI)},
$S:z+0}
D.bO5.prototype={
$1(d){return d!=null},
$S:59};(function inheritance(){var x=a.inheritMany
x(A.h7,[D.bO6,D.bO5])})()
var y={k:A.a9("ud"),r:A.a9("F<B<@>>"),u:A.a9("F<dp>"),B:A.a9("u<@,@>"),w:A.a9("h"),o:A.a9("ef"),b:A.a9("@"),e:A.a9("x")}};
(a=>{a["3eQwEWQ8Dg+hm5SFvo/MmTyuCvE="]=a.current})($__dart_deferred_initializers__);