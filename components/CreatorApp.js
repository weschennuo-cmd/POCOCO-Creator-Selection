"use client";

import { useEffect, useMemo, useState } from "react";
import { allDiscs, collections, initialInventory, projectors } from "@/lib/catalog";
import { withBasePath } from "@/lib/base-path";
import { Hero, Progress, ProjectorStep, DiscStep, DetailsStep, ReviewStep, VideoModal } from "./Steps";

const blank={fullName:"",country:"",state:"",city:"",address1:"",address2:"",postalCode:"",phone:""};

export default function CreatorApp(){
  const [step,setStep]=useState(1),[projector,setProjector]=useState(""),[mode,setMode]=useState("");
  const [setId,setSetId]=useState(""),[custom,setCustom]=useState({mono:[],color:[]});
  const [details,setDetails]=useState(blank),[inventory,setInventory]=useState(initialInventory);
  const [gallery,setGallery]=useState(false),[video,setVideo]=useState(null),[copied,setCopied]=useState(false);
  useEffect(()=>{
    const saved=localStorage.getItem("pococo-selection");
    if(saved)try{const x=JSON.parse(saved);setProjector(x.projector||"");setMode(x.mode||"");setSetId(x.setId||"");setCustom(x.custom||{mono:[],color:[]});setDetails({...blank,...x.details})}catch{}
    fetch(withBasePath("/api/inventory")).then(r=>r.json()).then(x=>x.inventory&&setInventory(x.inventory));
  },[]);
  useEffect(()=>localStorage.setItem("pococo-selection",JSON.stringify({projector,mode,setId,custom,details})),[projector,mode,setId,custom,details]);
  const mono=useMemo(()=>allDiscs.filter(x=>x.type==="mono"),[]),color=useMemo(()=>allDiscs.filter(x=>x.type==="color"),[]);
  const discReady=mode==="collection"?!!setId:mode==="custom"&&custom.mono.length===3&&custom.color.length===3;
  const detailReady=["fullName","country","state","city","address1","postalCode","phone"].every(k=>details[k].trim());
  const projectorItem=projectors.find(x=>x.id===projector),collection=collections.find(x=>x.id===setId);
  const pick=disc=>{if(!inventory[disc.id])return;setCustom(current=>{const list=current[disc.type],has=list.includes(disc.id);if(!has&&list.length===3)return current;return{...current,[disc.type]:has?list.filter(x=>x!==disc.id):[...list,disc.id]}})};
  const result=()=>{
    const out=["Hi,","","Here are my POCOCO product selections and shipping details:","","PROJECTOR",`Color: ${projectorItem?.name}`,"","DISC SELECTION"];
    if(mode==="collection")out.push("Option: Recommended Collection",`Collection: ${collection?.name}`);
    else{out.push("Option: Custom Disc Set","","Black-and-White Discs:");custom.mono.forEach((id,i)=>out.push(`${i+1}. ${allDiscs.find(x=>x.id===id)?.name}`));out.push("","Colorful Discs:");custom.color.forEach((id,i)=>out.push(`${i+1}. ${allDiscs.find(x=>x.id===id)?.name}`))}
    out.push("","SHIPPING DETAILS",`Full Name: ${details.fullName}`,`Country: ${details.country}`,`State/Province: ${details.state}`,`City: ${details.city}`,`Address Line 1: ${details.address1}`,`Address Line 2: ${details.address2||"N/A"}`,`Postal Code: ${details.postalCode}`,`Phone Number: ${details.phone}`,"","I have reviewed the information above and confirmed that it is correct.","","Thank you!");
    return out.join("\n");
  };
  const copy=async()=>{await navigator.clipboard.writeText(result());setCopied(true);setTimeout(()=>setCopied(false),3000)};
  const common={mode,setMode,setId,setSetId,custom,mono,color,inventory,pick,gallery,setGallery,setVideo,discReady};
  return <main><Hero/><Progress {...{step,setStep,projector,discReady,detailReady}}/><section className="content-shell">
    {step===1&&<ProjectorStep {...{projector,setProjector}} next={()=>setStep(2)}/>}
    {step===2&&<DiscStep {...common} back={()=>setStep(1)} next={()=>setStep(3)}/>}
    {step===3&&<DetailsStep {...{details,setDetails,detailReady}} back={()=>setStep(2)} next={()=>setStep(4)}/>}
    {step===4&&<ReviewStep {...{projectorItem,collection,mode,custom,details,copied,copy,setStep}}/>}
  </section><footer><span className="brand dark">POCOCO</span><p>Your choices stay only in this browser until you copy them.</p></footer>{video&&<VideoModal item={video} close={()=>setVideo(null)}/>}</main>;
}
