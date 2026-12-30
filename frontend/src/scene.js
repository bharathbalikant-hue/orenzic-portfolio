import * as T from 'three'
// Traced from the hero screenshot: [pixel x, pixel y, depth]
const paths=[
 [[1990,330,0],[1650,170,-1],[1380,65,0],[1070,45,1],[850,160,0],[670,330,0],[645,480,1.5],[750,590,3],[920,590,3.3],[1070,690,3],[1230,770,1],[1320,880,0],[1330,1010,0]],
 [[300,1010,0],[260,800,0],[350,610,-1],[480,600,-1],[610,750,0],[800,870,1],[1040,890,2],[1180,730,2.8],[1350,690,2],[1580,750,1],[1690,850,0],[1660,1010,0]],
 [[560,-90,-3],[730,60,-3],[800,200,-3.2],[830,340,-3.4]],
 [[1520,-60,-2],[1380,90,-2.5],[1230,230,-3],[1040,320,-3.2],[860,450,-3.4]]]
export default async function(canvas){
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1.5:2))
 const s=new T.Scene(),cam=new T.OrthographicCamera(),group=new T.Group();cam.position.z=20;s.add(group)
 s.add(new T.HemisphereLight('#ffffff','#1d2400',1.6));const key=new T.DirectionalLight('#ffffff',2.6);key.position.set(-5,6,7);s.add(key)
 const ball=new T.Mesh(new T.SphereGeometry(2.48,64,64),new T.MeshStandardMaterial({color:'#B6F500',roughness:.55,emissive:'#263500'}));ball.position.set(.02,-.64,0);group.add(ball)
 const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d')
 for(let y=0;y<256;y+=2){const v=Math.random()*70|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(0,y,4,2)}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshStandardMaterial({color:'#8a8a8a',map:tex,bumpMap:tex,bumpScale:2,roughness:.42,metalness:.25,side:T.DoubleSide})
 const U=180,Z=new T.Vector3(0,0,1),P=new T.Vector3(),D=new T.Vector3(),S=new T.Vector3()
 const ribbons=paths.map((pts,n)=>{
  const curve=new T.CatmullRomCurve3(pts.map(([a,b,z])=>new T.Vector3((a-950)/100,(454-b)/100,z)))
  const base=Array.from({length:U+1},(_,i)=>[curve.getPoint(i/U),curve.getTangent(i/U)])
  const g=new T.PlaneGeometry(1,1,U,8);group.add(new T.Mesh(g,mat));return{g,base,n}})
 const shape=t=>ribbons.forEach(({g,base,n})=>{const a=g.attributes.position
  for(let j=0;j<=8;j++)for(let i=0;i<=U;i++){const u=i/U,[p,tan]=base[i]
   S.crossVectors(tan,Z).normalize().applyAxisAngle(tan,Math.sin(u*7+n*2+t)*.55)
   D.set(0,Math.sin(u*9-t*1.3+n)*.14,Math.cos(u*6+t+n)*.12)
   P.copy(p).add(D).addScaledVector(S,(j/8-.5)*(n>1?1.5:1.55)*(1+.15*Math.sin(u*5+n)))
   a.setXYZ(j*(U+1)+i,P.x,P.y,P.z)}
  a.needsUpdate=true;g.computeVertexNormals();g.boundingSphere=null})
 const size=()=>{const w=innerWidth,h=innerHeight,asp=w/h;r.setSize(w,h,false)
  const H=asp>1?Math.min(9.08,19/asp):13;cam.top=H/2;cam.bottom=-H/2;cam.right=H*asp/2;cam.left=-cam.right;cam.updateProjectionMatrix()
  group.position.set(asp>1?0:1.3,asp>1?0:-3.8,0)};size();addEventListener('resize',size)
 const m={x:0,y:0};addEventListener('pointermove',e=>{m.x=e.clientX/innerWidth-.5;m.y=e.clientY/innerHeight-.5})
 const frame=ms=>{const t=calm?0:ms*.0006,q=Math.min(1,scrollY/innerHeight)
  shape(t);tex.offset.x=t*.1
  group.rotation.y+=(m.x*.18+q*.5-group.rotation.y)*.05;group.rotation.x+=(m.y*.1-group.rotation.x)*.05
  ball.position.y=-.64+Math.sin(t*1.4)*.1;group.scale.setScalar(1-q*.15)
  r.render(s,cam)}
 frame(0);r.setAnimationLoop(frame)
}
