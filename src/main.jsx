import React,{useEffect,useRef,useState}from"react";
import{createRoot}from"react-dom/client";
import"./styles.css";

// YouTube Music playlist - Replace with your own playlist ID
const PLAYLIST_ID = "RDCLAK5uy_kxCniKK0TJsWsKPHc1cRJ9nOgRfdYd8ag";

function App(){
 const player=useRef(null),host=useRef(null);
 const[ready,setReady]=useState(false),[playing,setPlaying]=useState(false);
 const[index,setIndex]=useState(0),[current,setCurrent]=useState(0),[duration,setDuration]=useState(326);
 const[volume,setVolume]=useState(78),[muted,setMuted]=useState(false),[clock,setClock]=useState(new Date());
 const[songTitle,setSongTitle]=useState("Loading..."),[songArtist,setSongArtist]=useState("Please wait...");

 useEffect(()=>{const t=setInterval(()=>setClock(new Date()),1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{
   if(window.YT?.Player){setReady(true);return}
   let s=document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
   if(!s){s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";document.body.appendChild(s)}
   const old=window.onYouTubeIframeAPIReady;
   window.onYouTubeIframeAPIReady=()=>{old?.();setReady(true)};
   return()=>{window.onYouTubeIframeAPIReady=old};
 },[]);
 useEffect(()=>{
   if(!ready||!host.current||!PLAYLIST_ID){
     console.log('Player not ready:', {ready, PLAYLIST_ID, hasHost: !!host.current});
     return;
   }
   console.log('Creating YouTube player with playlist:', PLAYLIST_ID);
   const node=document.createElement("div");host.current.innerHTML="";host.current.appendChild(node);
   player.current=new window.YT.Player(node,{width:"100%",height:"100%",playerVars:{listType:"playlist",list:PLAYLIST_ID,autoplay:0,controls:0,rel:0,modestbranding:1,playsinline:1},
    events:{
      onReady:e=>{
        console.log('YouTube player ready');
        e.target.setVolume(volume);

        // Get initial video title
        const videoData=e.target.getVideoData?.();
        if(videoData){
          console.log('Initial video data:', videoData);
          setSongTitle(videoData.title||"Unknown Song");
          setSongArtist(videoData.author||"Unknown Artist");
        }
      },
      onStateChange:e=>{
        console.log('Player state changed:', e.data);
        setPlaying(e.data===1);
        const i=e.target.getPlaylistIndex?.();
        if(Number.isInteger(i))setIndex(i);
        const d=e.target.getDuration?.();
        if(d)setDuration(d);

        // Get actual video title from YouTube
        const videoData=e.target.getVideoData?.();
        if(videoData){
          console.log('Video data:', videoData);
          setSongTitle(videoData.title||"Unknown Song");
          setSongArtist(videoData.author||"Unknown Artist");
        }
      },
      onError:e=>{
        console.error('YouTube player error:', e.data);
      }
    }
   });
   return()=>{player.current?.destroy();player.current=null}
 },[ready]);
 useEffect(()=>{if(!player.current)return;player.current.setVolume(volume);muted?player.current.mute():player.current.unMute()},[volume,muted]);
 useEffect(()=>{const t=setInterval(()=>{if(!player.current?.getCurrentTime)return;const x=player.current.getCurrentTime(),d=player.current.getDuration?.();if(Number.isFinite(x))setCurrent(x);if(Number.isFinite(d)&&d>0)setDuration(d)},700);return()=>clearInterval(t)},[]);
 const play=()=>{
   if(!player.current){
     console.error('Player not initialized');
     return;
   }
   const state=player.current.getPlayerState?.();
   console.log('Play button clicked, current state:', state);
   state===1?player.current.pauseVideo():player.current.playVideo();
 };
 const fmt=s=>{s=Math.max(0,Math.floor(s||0));return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`};
 const clockText=clock.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",hour12:true});

 return <div className="site">
   <div className="backdrop"/><div className="shade"/><div className="grain"/>
   <header className="nav">
    <div className="nav-left"><div className="pill">{clockText}</div></div>
    <nav><a href="#about">About</a><a href="#faq">FAQ</a><a href="https://open.spotify.com/" target="_blank">🟢 Spotify</a><a className="yt" href="https://music.youtube.com/" target="_blank">🔴 YT Music</a></nav>
   </header>
   <main>
    <section className="masthead">
      <div className="wordmark"><div>नॉस्टैल्जिया</div></div>
      <div className="wordmark"><div>Playlist</div></div>
      <div className="subbrand">POWERED BY Soni Ji</div>
    </section>

    <section className="player">
      <div className="art"><b>♪</b>
        {/* <small>पुरानी<br/>यादें</small> */}
      </div>
      <div className="meta">
        <strong>{songTitle}</strong>
        <span>{songArtist}</span>
        <div className="progress"><span>{fmt(current)}</span><input type="range" min="0" max={Math.max(duration,1)} value={Math.min(current,duration)} onChange={e=>{setCurrent(+e.target.value);player.current?.seekTo(+e.target.value,true)}}/><span>{fmt(duration)}</span></div>
      </div>
      <div className="controls"><button onClick={()=>player.current?.previousVideo()}>◀</button><button className="play" onClick={play}>{playing?"Ⅱ":"▶"}</button><button onClick={()=>player.current?.nextVideo()}>▶</button></div>
      <div ref={host} className="engine"/>
    </section>

    {/* <section className="quote"><p>"Champi kar du 10 min? Dimaag ka saara tension<br/> chutki mein gayab!"</p><strong>— Pappu Champi Specialist</strong></section> */}
    <div className="volume"><button onClick={()=>setMuted(!muted)}>{muted?"SOUND OFF":"SOUND ON"}</button><input type="range" min="0" max="100" value={muted?0:volume} onChange={e=>{setMuted(false);setVolume(+e.target.value)}}/></div>
    {/* <div className="scroll">SCROLL<br/><b>↓</b></div>
    <div className="contact">contact: </div> */}
   </main>
   <section id="about" className="info"><span>ABOUT</span><h2>A radio station disguised as a place you remember.</h2><p>One curated playlist. No Ads. No searching. No choosing. Press play and let the room pick the memory.</p></section>
   <section id="faq" className="info"><span>FAQ</span><h2>Why no playlist box?</h2><p>Because this is a destination, not a playlist utility. You configure the station once; visitors simply arrive and listen.</p></section>
 </div>
}
createRoot(document.getElementById("root")).render(<App/>);
