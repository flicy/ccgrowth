import * as T from 'three'
export function buildChris(){
 const world=new T.Group(),head=new T.Group(),body=new T.Group();
 world.add(body);body.add(head);head.position.y=.26;
 function paint(color,roughness=.74){return new T.MeshStandardMaterial({color,roughness})}
 const hair=paint(0x361e29,.48),locks=paint(0x462936,.54),skin=paint(0xffb186),rose=paint(0xf78373),ink=paint(0x241725),ivory=paint(0xfffcf4),blue=paint(0x245842),lime=paint(0xffdf65),gold=paint(0xffb837,.32),iris=paint(0x392124,.25);
 const ball=new T.SphereGeometry(1,48,36);
 function put(g,m,p,parent=head){const o=new T.Mesh(g,m);parent.add(o);o.position.set(...p);return o}
 function oval(m,p,s,parent){let o=put(ball,m,p,parent);o.scale.set(...s);return o}
 function line(m,pts,r,parent=head){return put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),36,r,12,false),m,[0,0,0],parent)}
 function strand(m,pts,width,depth){
  const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
  const pos=[],ids=[];
  for(let i=0;i<=32;i++){
   const t=i/32,p=curve.getPoint(t),v=curve.getTangent(t);
   const n=new T.Vector3(-v.y,v.x,0).normalize(),b=new T.Vector3().crossVectors(v,n);
   const w=Math.pow(Math.sin(Math.PI*t),.62)*(1.35-.68*t);
   for(let k=0;k<=16;k++){
    const a=k*Math.PI/8,q=p.clone().addScaledVector(n,w*width*Math.cos(a)).addScaledVector(b,w*depth*Math.sin(a));
    pos.push(...q.toArray());let j=i*17+k;
    if(i&&k)ids.push(j-18,j-17,j,j-18,j,j-1)
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ids);g.computeVertexNormals();m.side=T.DoubleSide;put(g,m,[0,0,0])
 }
 oval(hair,[0,.08,-.43],[1.41,1.61,1.01]);
 oval(hair,[0,-.86,-.5],[1.4,1.08,.73]);
 oval(skin,[0,0,0],[1.18,1.34,1.06]);
 oval(skin,[0,-1.15,-.04],[.43,.75,.41],body);
 oval(blue,[0,-2.18,-.14],[1.76,.96,.89],body);
 const collar=put(new T.TorusGeometry(.54,.17,24,64),blue,[0,-1.36,0],body);collar.rotation.x=Math.PI/2;
 const eyes=[];
 for(const s of [-1,1]){
  oval(skin,[1.13*s,-.22,-.01],[.24,.34,.21]);
  const hoop=put(new T.TorusGeometry(.145,.047,12,36),gold,[1.19*s,-.56,.17]);hoop.rotation.y=.32*s;
  oval(ivory,[s*.448,.012,.95],[.316,.334,.161]);
  const pupil=oval(iris,[s*.445,.01,1.081],[.184,.222,.082]);pupil.name='eye'+s;eyes.push(pupil);
  oval(ink,[0,0,.56],[.76,.8,.53],pupil);oval(ivory,[-.29,.36,.98],[.2,.16,.13],pupil);
  line(hair,[[s*.205,.42,.99],[s*.45,.512,.913],[s*.72,.456,.76]],.036);
  line(ink,[[s*.19,.145,1.021],[s*.4,.319,1.01],[s*.64,.268,.989],[s*.826,.249,.88]],.025);
  const cheek=oval(rose,[s*.718,-.302,.813],[.172,.083,.033]);cheek.rotation.y=.61*s;cheek.rotation.x=.23;
  strand(hair,[[s*.1,1.47,-.07],[s*.93,1.12,.16],[s*1.23,.28,.26],[s*1.27,-.75,-.02],[s*1.32,-1.33,.04],[s*1.61,-1.53,.06]],.39,.40);
  strand(locks,[[s*.21,1.51,.22],[s*.87,1.04,.64],[s*1.09,.29,.55],[s*1.02,-.65,.46],[s*1.19,-1.27,.41],[s*1.01,-1.68,.55]],.185,.16);
  strand(hair,[[s*.07,1.45,.27],[s*.54,1.24,.73],[s*.86,.77,.88],[s*1.1,.27,.63],[s*1.14,-.54,.53]],.26,.18);
 }
 for(let k=-3;k<=3;k++){
  const x=k*.188;
  strand(k%2?hair:locks,[[x*.35,1.53,.2],[x*.8,1.25,.75],[x,.92,.958-.29*x*x],[x*1.26+.105,.56+.15*x*x+.055*Math.sin(k*2),1.03-.43*x*x]],.149,.112);
 }
 oval(skin,[.005,-.216,1.026],[.118,.13,.112]);
 const lip=new T.Shape();lip.moveTo(-.395,0);lip.quadraticCurveTo(0,-.096,.395,0);lip.bezierCurveTo(.234,-.36,-.234,-.36,-.395,0);
 const smile=put(new T.ShapeGeometry(lip),paint(0x761f32),[0,-.48,.997]);smile.rotation.x=.39;
 const teeth=new T.Shape();teeth.moveTo(-.34,-.015);teeth.quadraticCurveTo(0,-.095,.34,-.015);teeth.quadraticCurveTo(0,-.23,-.34,-.015);
 const grin=put(new T.ShapeGeometry(teeth),ivory,[0,-.48,1.002]);grin.rotation.x=.39;
 function badge(word,bg,fg,x,y,z,tilt,w,parent){
  const c=document.createElement('canvas');c.width=512;c.height=216;const g=c.getContext('2d');
  g.fillStyle=bg;g.strokeStyle='white';g.lineWidth=15;g.beginPath();g.roundRect(12,12,488,192,95);g.fill();g.stroke();
  g.fillStyle=fg;g.font='bold 96px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(word,256,113,432);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  const o=put(new T.PlaneGeometry(w,w*.422),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),[x,y,z],parent);
  o.rotation.z=tilt;o.rotation.y=x*.38;
 }
 badge('AI ✦','#ffdd67','#252044',-.89,.88,1.26,.29,.69,head);
 badge('INLOOP','#ff683f','#fff',.88,-1.86,.705,-.22,.91,body);
 badge('CC','#fcfcfa','#243ee7',-.78,-1.94,.705,.21,.65,body);
 world.add(new T.HemisphereLight(0xfffaff,0xe0dbff,1.68));
 for(const [x,y,z,col,str] of [[-4,6,6,0xffecd5,2.03],[4,3,-4,0xffebd7,3],[-2,1,-4,0xa4cdff,3]]){
  const l=new T.DirectionalLight(col,str);l.position.set(x,y,z);world.add(l)
 }
 head.rotation.z=-.065
 const camera=new T.PerspectiveCamera(32,1,.01,100)
 camera.name='ChrisCam'
 world.add(camera)
 const frames=[[1.35,.35,10,-.55],[-3.45,1.22,8.2,-.16],[3.55,-.3,8.7,-.62],[-1.1,1,9.1,-.32],[0,.3,10,-.55]]
 const times=[],positions=[],rotations=[]
 frames.forEach(([x,y,z,h],i)=>{
  const anchor=new T.Object3D()
  anchor.name=i===4?'focus-works':'focus-'+i
  anchor.position.y=h;world.add(anchor)
  camera.position.set(x,y,z);camera.lookAt(0,h,0)
  times.push(i*50/24);positions.push(x,y,z);rotations.push(...camera.quaternion.toArray())
 })
 const clip=new T.AnimationClip('CameraAction',-1,[
  new T.VectorKeyframeTrack('ChrisCam.position',times,positions,T.InterpolateSmooth),
  new T.QuaternionKeyframeTrack('ChrisCam.quaternion',times,rotations)
 ])
 return {scene:world,animations:[clip]}
}
