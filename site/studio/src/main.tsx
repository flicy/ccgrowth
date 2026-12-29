import {createRoot} from 'react-dom/client'
const el=document.getElementById('portrait')
const button=document.querySelector<HTMLButtonElement>('#flip')
if(el && button){
 const label=button.querySelector<HTMLElement>('.hint span')!
 if(!document.createElement('canvas').getContext('webgl2')){
  button.disabled=true
  label.parentElement!.hidden=true
 }else{
  const root=createRoot(el)
  button.onclick=async()=>{
   const show=button.getAttribute('aria-pressed')!=='true'
   if(show){
    button.disabled=true
    label.textContent='…'
    try{
     const {default:App}=await import('./App')
     root.render(<App/>)
    }catch{label.textContent='3D';return}
    finally{button.disabled=false}
   }else root.render(null)
   button.setAttribute('aria-pressed',String(show))
   label.textContent=show?(document.documentElement.lang==='en'?'Photo':'照片'):'3D'
  }
 }
}
