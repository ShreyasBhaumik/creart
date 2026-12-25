import { useMemo, useRef, useState } from "react";
import { Bell, Bookmark, BookOpen, Compass, Heart, Home, ImagePlus, MessageCircle, MoreHorizontal, Music2, Plus, Search, Send, SlidersHorizontal, Sparkles, UserRound, X, Play, Clock3, Film, PenLine, Camera, Palette, Headphones, ChevronRight } from "lucide-react";

type Medium = "Art" | "Music" | "Video" | "Writing" | "Photography";
type Format = "short" | "long";
type FeedMode = "Discover" | "Explore" | "Following";
type Post = {
  id: number; name: string; handle: string; initials: string; medium: Medium;
  format: Format; title: string; description: string; image: string;
  likes: number; comments: number; time: string; duration?: string; tag: string;
};

const initialPosts: Post[] = [
 {id:1,name:"Mira Sen",handle:"@mirasen.art",initials:"MS",medium:"Art",format:"long",title:"The quiet geometry of morning",description:"A collection of mixed-media studies about warm light, memory and the spaces we inhabit. Twelve pieces from an ongoing visual diary.",image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=85",likes:284,comments:32,time:"2 hours ago",tag:"VISUAL COLLECTION"},
 {id:2,name:"Arjun Mehta",handle:"@arjunmakesmusic",initials:"AM",medium:"Music",format:"short",title:"Midnight guitar sketch",description:"A small late-night idea. Looking for a vocalist to build this into a full track. Headphones recommended.",image:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200&q=85",likes:196,comments:18,time:"4 hours ago",duration:"0:38",tag:"AUDIO PREVIEW"},
 {id:3,name:"Noah Williams",handle:"@noah.frames",initials:"NW",medium:"Photography",format:"long",title:"After the rain — a city photo essay",description:"The city has its own kind of poetry after the rain. A 16-frame walk through familiar streets, seen differently.",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200&q=85",likes:412,comments:47,time:"Yesterday",tag:"PHOTO ESSAY"},
 {id:4,name:"Leila Rahman",handle:"@leilawrites",initials:"LR",medium:"Writing",format:"long",title:"The last train home",description:"A short story about distance, the small rituals of returning, and a city that never quite sleeps. Approx. 12 min read.",image:"https://images.unsplash.com/photo-1455390582262-044cdea?w=1200&q=85",likes:153,comments:21,time:"Yesterday",duration:"12 min read",tag:"SHORT STORY"},
 {id:5,name:"Jules Laurent",handle:"@julesmakesfilms",initials:"JL",medium:"Video",format:"short",title:"A little light study",description:"Thirty seconds of colour, movement and a melody I can't get out of my head.",image:"https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=85",likes:328,comments:26,time:"Yesterday",duration:"0:29",tag:"SHORT FILM"},
 {id:6,name:"Sara Roy",handle:"@saradraws",initials:"SR",medium:"Art",format:"short",title:"Character sketch: the wanderer",description:"A quick character exploration from a larger illustrated story I'm developing.",image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&q=85",likes:119,comments:14,time:"2 days ago",tag:"SKETCH"}
];

const modes: FeedMode[] = ["Discover","Explore","Following"];
const media: Medium[] = ["Art","Music","Video","Writing","Photography"];

function App() {
 const [posts,setPosts]=useState<Post[]>(initialPosts);
 const [mode,setMode]=useState<FeedMode>("Discover");
 const [format,setFormat]=useState<"all"|Format>("all");
 const [medium,setMedium]=useState<"All"|Medium>("All");
 const [query,setQuery]=useState("");
 const [liked,setLiked]=useState<number[]>([]);
 const [saved,setSaved]=useState<number[]>([]);
 const [composer,setComposer]=useState(false);
 const [title,setTitle]=useState("");
 const [description,setDescription]=useState("");
 const [newMedium,setNewMedium]=useState<Medium>("Art");
 const [newFormat,setNewFormat]=useState<Format>("short");
 const [duration,setDuration]=useState("");
 const [imageUrl,setImageUrl]=useState("");
 const [fileName,setFileName]=useState("");
 const fileRef=useRef<HTMLInputElement>(null);

 const visible=useMemo(()=>posts.filter(p=>{
   const matchesMode=mode!=="Following" || [1,3,4].includes(p.id);
   const matchesFormat=format==="all" || p.format===format;
   const matchesMedium=medium==="All" || p.medium===medium;
   const text=`${p.name} ${p.handle} ${p.title} ${p.description} ${p.medium}`.toLowerCase();
   return matchesMode&&matchesFormat&&matchesMedium&&text.includes(query.toLowerCase());
 }),[posts,mode,format,medium,query]);

 function toggle(setter:React.Dispatch<React.SetStateAction<number[]>>,id:number){
   setter(current=>current.includes(id)?current.filter(x=>x!==id):[...current,id]);
 }
 function chooseFile(file?:File){
   if(!file)return;
   const allowed=file.type.startsWith("image/")||file.type.startsWith("video/")||file.type.startsWith("audio/");
   if(!allowed){alert("Choose an image, audio or video file.");return;}
   if(imageUrl.startsWith("blob:"))URL.revokeObjectURL(imageUrl);
   setImageUrl(URL.createObjectURL(file));setFileName(file.name);
 }
 function publish(){
   if(!title.trim()||!description.trim()||!imageUrl)return;
   const post:Post={id:Date.now(),name:"You",handle:"@yourcreativehandle",initials:"YO",medium:newMedium,format:newFormat,title:title.trim(),description:description.trim(),image:imageUrl,likes:0,comments:0,time:"Just now",duration:newFormat==="long"?(duration||"Full work"):(duration||undefined),tag:newFormat==="short"?"SHORT-FORM CREATION":"LONG-FORM CREATION"};
   setPosts(current=>[post,...current]);setTitle("");setDescription("");setDuration("");setImageUrl("");setFileName("");setComposer(false);setMode("Discover");setFormat("all");setMedium("All");
 }
 return <div className="app">
  <aside className="sidebar">
   <a className="brand" href="#"><span className="brand-icon">c.</span><span>creart</span></a>
   <div className="side-label">YOUR SPACE</div>
   <nav className="nav">
    <button className="nav-active"><Home/>Home feed</button>
    <button onClick={()=>setMode("Discover")}><Compass/>Discover</button>
    <button><MessageCircle/>Messages <i>3</i></button>
    <button><UserRound/>My profile</button>
   </nav>
   <div className="side-label gap-label">EXPLORE BY MEDIUM</div>
   <div className="side-links">{media.map(m=><button key={m} onClick={()=>setMedium(medium===m?"All":m)} className={medium===m?"side-selected":""}><span className={`dot ${m.toLowerCase()}`}/>{m}</button>)}</div>
   <div className="sidebar-bottom"><div className="side-promo"><Sparkles/><b>Your creativity deserves a stage.</b><p>Share what you're making. Find your people.</p><button onClick={()=>setComposer(true)}>Create something <Plus size={14}/></button></div><div className="user-mini"><span className="avatar you">YO</span><div><b>Your profile</b><small>@yourcreativehandle</small></div><MoreHorizontal/></div></div>
  </aside>
  <main className="main">
   <header className="topbar"><div className="mobile-brand"><span className="brand-icon">c.</span> creart</div><div className="search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search creators, art, music and ideas..."/></div><button className="bell"><Bell/></button><span className="avatar you">YO</span></header>
   <div className="page">
    <section className="feed">
     <div className="welcome"><div><div className="eyebrow">YOUR CREATIVE UNIVERSE</div><h1>Make room for <em>imagination.</em></h1><p>Quick sparks, complete works and everything in between.</p></div><button className="gold-button" onClick={()=>setComposer(true)}><Plus/> Create post</button></div>
     <div className="mode-tabs">{modes.map(m=><button key={m} className={mode===m?"mode-active":""} onClick={()=>setMode(m)}>{m==="Discover"?<Sparkles/>:m==="Explore"?<BookOpen/>:<UserRound/>}{m}</button>)}</div>
     <div className="format-row"><div><b>Browse creations</b><small>Choose how you want to experience creativity.</small></div><div className="format-switch"><button className={format==="all"?"selected":""} onClick={()=>setFormat("all")}>All formats</button><button className={format==="short"?"selected":""} onClick={()=>setFormat("short")}><Play/> Short-form</button><button className={format==="long"?"selected":""} onClick={()=>setFormat("long")}><BookOpen/> Long-form</button></div></div>
     <div className="medium-tabs">{(["All",...media] as const).map(m=><button key={m} onClick={()=>setMedium(m)} className={medium===m?"medium-active":""}>{m}</button>)}</div>
     <div className="feed-note">{format==="short"?"Quick ideas, snippets and creative moments.":format==="long"?"Complete works, collections and deeper creative journeys.":"A mix of quick sparks and complete creative works."}</div>
     <div className="posts">{visible.map(p=><article className="post" key={p.id}>
      <div className="post-head"><span className="avatar" style={{background:p.id%2?"#986d59":"#596e78"}}>{p.initials}</span><div className="author"><b>{p.name} <em>✦</em></b><small>{p.handle} · {p.time}</small></div><span className={`format-badge ${p.format}`}>{p.format==="short"?<Play/>:<BookOpen/>}{p.format}-form</span><button className="more"><MoreHorizontal/></button></div>
      <div className="post-copy"><h2>{p.title}</h2><p>{p.description}</p></div>
      <div className={`media ${p.format}`}><img src={p.image} alt={`${p.medium} creation by ${p.name}`} loading="lazy"/><span className="media-tag">{p.tag}</span>{p.duration&&<span className="duration"><Clock3/> {p.duration}</span>}{p.medium==="Music"||p.medium==="Video"?<button className="play-button" aria-label="Play preview"><Play fill="currentColor"/></button>:null}</div>
      <div className="post-actions"><div><button className={liked.includes(p.id)?"liked":""} onClick={()=>toggle(setLiked,p.id)}><Heart fill={liked.includes(p.id)?"currentColor":"none"}/>{p.likes+(liked.includes(p.id)?1:0)}</button><button><MessageCircle/>{p.comments}</button><button><Send/></button></div><button className={saved.includes(p.id)?"saved":""} onClick={()=>toggle(setSaved,p.id)}><Bookmark fill={saved.includes(p.id)?"currentColor":"none"}/></button></div>
      <div className="post-foot"><b>{p.likes+(liked.includes(p.id)?1:0)} appreciations</b><span>{p.medium} · {p.format}-form</span></div>
     </article>)}{visible.length===0&&<div className="empty"><Search/><b>No creations found</b><span>Try changing your filters or search terms.</span></div>}</div>
    </section>
    <aside className="right-rail"><div className="prompt-card"><small><Sparkles/> CREATIVE PROMPT</small><h3>Make something that feels like <em>home.</em></h3><p>A colour, a sound, a memory — interpret it in your own medium.</p><button onClick={()=>{setTitle("Something that feels like home");setDescription("My interpretation of a place, sound or memory that feels like home.");setComposer(true)}}>Take the prompt ↗</button></div><section className="rail-section"><div className="rail-title"><b>Creators to know</b><a>See all</a></div>{[["AK","Aarav Kapoor","Illustrator · Mumbai"],["JL","Jules Laurent","Music producer · Paris"],["SR","Sara Roy","Photographer · Kolkata"]].map(([i,n,d])=><div className="creator" key={n}><span className="avatar">{i}</span><div><b>{n}</b><small>{d}</small></div><button>Follow</button></div>)}</section><section className="rail-section circles"><div className="rail-title"><b>Creative circles</b><a>Explore</a></div>{[["◈","Art & illustration","2.4k creators"],["♫","Independent music","1.8k creators"],["▧","Frames & stories","960 creators"]].map(([i,n,d])=><div className="circle" key={n}><span>{i}</span><div><b>{n}</b><small>{d}</small></div></div>)}</section><footer>About · Community guidelines · Privacy<br/>© 2026 Creart</footer></aside>
   </div>
  </main>
  {composer&&<div className="backdrop" onClick={()=>setComposer(false)}><div className="composer" onClick={e=>e.stopPropagation()}><div className="composer-head"><div><small className="eyebrow">CREATOR STUDIO</small><h2>Publish your creation</h2><p>Every format has a place on Creart.</p></div><button onClick={()=>setComposer(false)}><X/></button></div>
   <label>Creative medium</label><select value={newMedium} onChange={e=>setNewMedium(e.target.value as Medium)}>{media.map(m=><option key={m}>{m}</option>)}</select>
   <label>Choose a format</label><div className="format-choice"><button className={newFormat==="short"?"choice-active":""} onClick={()=>setNewFormat("short")}><Play/><b>Short-form</b><small>Snippets, sketches and quick ideas</small></button><button className={newFormat==="long"?"choice-active":""} onClick={()=>setNewFormat("long")}><BookOpen/><b>Long-form</b><small>Complete works, essays and collections</small></button></div>
   <label>Title</label><input className="text-input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Give your creation a title"/>
   <label>Description</label><textarea rows={3} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Tell the community about your work..."/>
   <label>{newFormat==="short"?"Duration (optional)":"Reading / viewing / listening time (optional)"}</label><input className="text-input" value={duration} onChange={e=>setDuration(e.target.value)} placeholder={newFormat==="short"?"e.g. 0:45":"e.g. 18 min read"}/>
   <input ref={fileRef} hidden type="file" accept="image/*,audio/*,video/*" onChange={e=>{const f=e.target.files?.[0];if(f){setImageUrl(URL.createObjectURL(f));setFileName(f.name)}}}/>
   <button className="upload" onClick={()=>fileRef.current?.click()}><ImagePlus/><b>{fileName||"Choose media from your device"}</b><small>Image, audio or video · local preview in this prototype</small></button>
   {imageUrl&&<div className="file-preview"><span>{fileName}</span><button onClick={()=>{URL.revokeObjectURL(imageUrl);setImageUrl("");setFileName("")}}>Remove</button></div>}
   <div className="composer-actions"><span>Be original. Be you.</span><button className="gold-button" disabled={!title.trim()||!description.trim()||!imageUrl} onClick={publish}>Publish creation <Send/></button></div>
  </div></div>}
 </div>
}
