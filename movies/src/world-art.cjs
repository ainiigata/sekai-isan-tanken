// Common building blocks for the two animated travel series.
module.exports = p => {
 const {c,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,birds}=p
 const chalk='#fffdf0',sand='#ffd28e',clay='#bf6740',wood='#795034',brick='#a34034',cream2='#f6e0b6',
  pineGreen='#125750',leaf='#5c9a50',lime='#98c961',teal='#209da7',blue='#20729e',ice='#c8effb',stone='#756d75',ink='#243c52',plum='#564469'
 const N=(n,fn)=>{for(let i=0;i<n;i++)fn(i)}
 function at(x,y,s,fn,r=0,sy=s){save(x,y,s,r,sy);fn();end()}
 function polygon(a,col,st,w){c.beginPath();N(a.length/2,i=>c.lineTo(a[2*i],a[2*i+1]));c.closePath();paint(col,st,w)}
 const tri=(x,y,w,h,f)=>polygon([x-w,y,x,y-h,x+w,y],f)
 function arrow(x,y,r=0,s=1,col=yellow){
  at(x,y,s,()=>polygon([-47,-9,7,-9,7,-23,42,0,7,23,7,9,-47,9],col,navy,4),r)
 }
 function focus(x,y,rad,t){
  dot(x,y,rad+6*sin(4*t),null,navy,12);dot(x,y,rad+6*sin(4*t),null,yellow,6)
  spark(x+rad*.7,y-rad*.66,28,t)
 }
 function water(t,y,d=570,col='#44c8d2',dark='#1984aa'){
  box(-14,y,1310,d-y,grad(y,d-y,col,dark))
  N(38,k=>{let x=(rand(k)*1360+31*t)%1370-70
   box(x,y+rand(k+5)*(d-y),23+rand(k+8)*69,3,'#cff8ff88',3)})
 }
 function hill(y=410){ridge(y-100,87,'#69a887',9);ridge(y-45,51,leaf,3);ridge(y,39,lime,4)}
 function ground(y,col=sand){box(-20,y,1320,610-y,col);N(29,k=>oval(1280*rand(k),y+rand(k+11)*(558-y),6+rand(k)*21,4,'#65453629'))}
 function peak(x,y,w,h,snow=true,b='#666472'){
  at(x,y,w,()=>{polygon([-1,0,-.5,-.63,-.35,-.61,-.12,-.92,0,-.83,.11,-1,.58,-.49,.7,-.47,1,0],b)
   polygon([-.15,0,-.12,-.92,0,-.83,.11,-1,.58,-.49,.7,-.47,1,0],'#27385069')
   polygon([-.5,-.63,-.35,-.61,-.12,-.92,0,-.83,.11,-1,.42,-.66,.24,-.69,.3,-.53,0,-.66,-.13,-.44,-.18,-.7,-.35,-.53],snow?chalk:'#b2a9a3')
  },0,h)
 }
 function tree(x,y,s,t=0){
  at(x,y,s,()=>{line([0,0,0,-116,39,-167],wood,18);line([0,-74,-40,-137],wood,12)
   N(7,k=>dot(55*sin(2*k)+4*cos(t+k),-143+38*cos(2*k),50,k%3?forest:leaf))})
 }
 function jungle(t){
  hill(392);N(10,k=>tree(145*k,436,.78+rand(k)*.52,t));ground(410,'#a3c854')
  thicket(0,518,1.3,2);thicket(1244,528,1.5,8)
 }
 function boat(x,y,s,t,sail=true){
  at(x,y+4*sin(t*3),s,()=>{
   if(sail){line([0,-3,0,-181],wood,9);polygon([-10,-173,-93,-38,-10,-38],chalk);polygon([7,-145,76,-36,7,-36],yellow)}
   pathD('M-125 -27L115 -27L84 12H-88Z',brick,wood,4);line([-125,-22,110,-22],sand,6)
   line([-70,17,60,17],ice,6)
  },.04*sin(t*2))
 }
 function arch(x,base,w,h,color){
  box(x-w/2,base-h+w/2,w,h-w/2,color)
  dot(x,base-h+w/2,w/2,color)
 }
 function windowRow(x,y,n,dx,h,col=navy){N(n,k=>{box(x+k*dx-14,y-4,28,h+9,cream2);box(x+k*dx-10,y,20,h,col);line([x+k*dx,y,x+k*dx,y+h],cream2,3)})}
 function building(x,y,w,h,col,roof=brick,floors=2){
  box(x-w/2,y-h,w,h,col)
  N(floors,i=>windowRow(x-w/2+31,y-h+14+i*h/floors,Math.floor(w/50),50,min(h/floors-26,50)))
  polygon([x-w/2-10,y-h,x-w/2+24,y-h-56,x+w/2-26,y-h-56,x+w/2+10,y-h],roof)
  box(x-w/2-10,y-h-3,w+20,8,cream)
 }
 function masonry(x,y,w,h,sz=25,f1='#e39262',f2='#ba5734'){
  box(x,y,w,h,f2);N(Math.ceil(h/sz),i=>{for(let z=x-(i%2)*sz;z<x+w;z+=sz*2){
   const left=max(x,z),right=min(x+w,z+sz*2)
   box(left+1,y+i*sz+1,right-left-2,min(sz-2,h-i*sz),f1,3)}})
 }
 function palm(x,y,s,t){
  at(x,y,s,()=>{line([0,0,-16,-76,0,-179],wood,23)
   N(8,k=>{let a=k/8*2*PI
    at(0,-179,1,()=>pathD('M0 0Q54 -55 134 18Q49 2 0 10Z',k%2?leaf:forest),a+.04*sin(t))})
   N(9,k=>oval(26*sin(k),-160+rand(k)*32,7,12,clay))})
 }
 function cascade(x,y,w,h,t){
  box(x,y,w,h,grad(y,h,ice,'#7adcea',chalk))
  N(14,k=>{let v=((rand(k)*2+t*1.6)%1)**2;box(x+w*rand(k+4),y+(h-44)*v,5,39,cream,3)})
  N(9,k=>dot(x+k*w/8,y+h,19+7*sin(k+4*t),ice))
 }
 function shimmer(x,y,s,t){N(7,k=>spark(x+(rand(k)-.5)*s,y+(rand(k+14)-.5)*s*.65,8+rand(k+9)*13,t+k))}
 function shell(x,y,w,h,boatColor=stone){oval(x,y,w,h,boatColor);oval(x-w*.25,y-h*.3,w*.55,h*.42,'#ffffff2d')}
 function flower(x,y,s,t){
  at(x,y,s,()=>{line([1,0,-15,-70,0,-122],forest,10)
   for(let v of [-1,1])oval(v*37,-26,68,21,leaf,null,0,-.64*v)
   N(5,k=>{let a=k*2*PI/5;oval(36*sin(a),-126-36*cos(a),28,46,k%2?pink:'#e481bd',cream,3,a)})
   dot(0,-126,22,yellow);oval(0,-103,19,16,coral)
  },.04*sin(t*2))
 }
 return {chalk,sand,clay,wood,brick,cream2,pineGreen,leaf,lime,teal,blue,ice,stone,ink,plum,N,at,polygon,tri,arrow,focus,water,hill,ground,peak,tree,jungle,boat,arch,windowRow,building,masonry,palm,cascade,shimmer,shell,flower}
}
