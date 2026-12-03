import fs from'node:fs'
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output'
let D,S,C,P
function J(L,t,n,o){
const m=L.length,w=m+1,X=1e18
if(!D||D.length<(n+1)*w)D=new Float64Array((n+1)*w)
if(!S||S.length<n+1)S=new Float64Array(n+1)
if(!C||C.length<n)C=new Float64Array(n)
if(!P||P.length<m+1)P=new Int32Array(m+1)
S[0]=0
for(let i=0;i<n;i++){let v=t[i];C[i]=v*v;S[i+1]=S[i]+(1-v)*(1-v)}
P[0]=0;for(let j=0;j<m;j++)P[j+1]=P[j]+L[j]
let T=P[m];D.fill(X);D[0]=0
for(let j=0;j<=m;j++){
let lo=P[j]+(j>0?j-1:0),hi=n-(T-P[j]+(m-j>0?m-j-1:0))
for(let i=Math.max(lo,j?1:0);i<=hi;i++){
if(!j){D[i*w]=i?D[(i-1)*w]+C[i-1]:0;continue}
let B=D[(i-1)*w+j]+C[i-1],k=L[j-1],y=i-k
if(y>=0){let z=y-1,v=z<0?(j==1?0:X):D[z*w+j-1],c=v+S[i]-S[y]+(z<0?0:C[z]);if(c<B)B=c}
D[i*w+j]=B
}}
o.fill(0,0,n)
let i=n,j=m
while(i>0&&j>0){
if(D[(i-1)*w+j]+C[i-1]<=D[i*w+j]+1e-9)i--
else{let k=L[j-1];for(let x=i-k;x<i;x++)o[x]=1;i-=k+1;j--}
}}
function R(W,H,rs,cs,be,cap,sd){
const N=W*H,x=new Float64Array(N),a=new Float64Array(N),b=new Float64Array(N)
let s=sd>>>0
const q=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
for(let i=0;i<N;i++)x[i]=q()
let tr=new Float64Array(W),or=new Float64Array(W),tc=new Float64Array(H),oc=new Float64Array(H)
for(let it=0;it<cap;it++){
for(let r=0;r<H;r++){for(let c=0;c<W;c++)tr[c]=x[r*W+c];J(rs[r],tr,W,or);for(let c=0;c<W;c++)a[r*W+c]=or[c]}
for(let c=0;c<W;c++){for(let r=0;r<H;r++)tc[r]=2*a[r*W+c]-x[r*W+c];J(cs[c],tc,H,oc);for(let r=0;r<H;r++)b[r*W+c]=oc[r]}
let y=1
for(let i=0;i<N;i++)if(a[i]!=b[i]){y=0;break}
if(y)return a
for(let i=0;i<N;i++)x[i]+=be*(b[i]-a[i])
}
return 0
}
for(let id of fs.readdirSync(I)){
let t=fs.readFileSync(I+'/'+id+'/puzzle.txt','utf8').trim().split('\n'),[W,H]=t[0].trim().split(/\s+/).map(Number),rs=[],cs=[]
for(let i=0;i<H;i++)rs.push(t[1+i].trim().split(/\s+/).map(Number).filter(v=>v>0))
for(let j=0;j<W;j++)cs.push(t[1+H+j].trim().split(/\s+/).map(Number).filter(v=>v>0))
let g=Math.max(W,H)<=30?R(W,H,rs,cs,.1,1500,12345):R(W,H,rs,cs,.2,3000,12345)||R(W,H,rs,cs,.1,6000,12345)
if(!g)g=new Uint8Array(W*H)
let s=''
for(let r=0;r<H;r++){for(let c=0;c<W;c++)s+=g[r*W+c]?'#':'.';s+='\n'}
fs.mkdirSync(O+'/'+id,{recursive:true})
fs.writeFileSync(O+'/'+id+'/solution.txt',s)
}
