import { Canvas } from '@react-three/fiber'
import Scene from './scene/Scene'
import {useEffect,useState} from 'react'
export default function App(){
 const [visible,set]=useState(true)
 useEffect(()=>{
  const obs=new IntersectionObserver(([entry])=>set(entry.isIntersecting))
  obs.observe(document.querySelector('#portrait')!)
  return ()=>obs.disconnect()
 },[])
 return <Canvas frameloop={visible?'always':'never'} dpr={[1,1.65]} gl={{alpha:true,antialias:true}} flat camera={{position:[0,0,10],fov:32}}><Scene/></Canvas>
}
