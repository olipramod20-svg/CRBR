(() => {
  const $=s=>document.querySelector(s),input=$("#fileInput"),upload=$("#uploadBox"),video=$("#sourceVideo"),card=$("#videoCard"),rights=$("#rightsCheck"),exportBtn=$("#exportBtn"),status=$("#exportStatus"),progress=$("#progressFill");
  let file=null,url=null,toastTimer;
  function say(message){status.textContent=message;clearTimeout(toastTimer)}
  function update(){exportBtn.disabled=!(file&&rights.checked)}
  function setFile(f){if(!f)return;if(!f.type.startsWith("video/")){say("Please choose a video file.");return}if(url)URL.revokeObjectURL(url);file=f;url=URL.createObjectURL(f);video.src=url;video.load();upload.hidden=true;card.hidden=false;$("#fileName").textContent=f.name;$("#fileMeta").textContent="Loading details · local file";update();say("Video ready. It stays in your browser.");}
  upload.addEventListener("click",()=>input.click());upload.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();input.click()}});
  input.addEventListener("change",()=>{setFile(input.files[0]);input.value=""});$("#replaceBtn").addEventListener("click",()=>input.click());
  upload.addEventListener("dragover",e=>{e.preventDefault();upload.classList.add("dragging")});upload.addEventListener("dragleave",()=>upload.classList.remove("dragging"));upload.addEventListener("drop",e=>{e.preventDefault();upload.classList.remove("dragging");setFile(e.dataTransfer.files[0])});
  video.addEventListener("loadedmetadata",()=>{$("#fileMeta").textContent=formatTime(video.duration)+" · "+video.videoWidth+"×"+video.videoHeight+" · local";});
  function formatTime(seconds){if(!Number.isFinite(seconds))return"00:00";return String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(Math.floor(seconds%60)).padStart(2,"0")}
  $("#clearBtn").addEventListener("click",()=>{if(url)URL.revokeObjectURL(url);url=null;file=null;video.pause();video.removeAttribute("src");video.load();card.hidden=true;upload.hidden=false;rights.checked=false;update();say("Choose a video to begin.")});
  rights.addEventListener("change",update);
  function waitFor(el,event){return new Promise((resolve,reject)=>{el.addEventListener(event,resolve,{once:true});el.addEventListener("error",()=>reject(new Error("This browser could not read the video.")),{once:true})})}
  async function exportCleanCopy(){if(!file||!rights.checked)return;if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){say("Video export needs a recent desktop browser such as Chrome or Edge.");return}
    exportBtn.disabled=true;exportBtn.textContent="Preparing…";$("#progressTrack").hidden=false;progress.style.width="0%";let renderVideo=null,recorder=null,stream=null,audioContext=null,raf=0;
    try{
      renderVideo=document.createElement("video");renderVideo.src=url;renderVideo.preload="auto";renderVideo.playsInline=true;renderVideo.muted=false;
      if(renderVideo.readyState<1)await waitFor(renderVideo,"loadedmetadata");for(const track of Array.from(renderVideo.textTracks||[]))track.mode="disabled";
      const scale=Math.min(1,1920/Math.max(renderVideo.videoWidth,renderVideo.videoHeight));const canvas=document.createElement("canvas");canvas.width=Math.max(2,Math.round(renderVideo.videoWidth*scale));canvas.height=Math.max(2,Math.round(renderVideo.videoHeight*scale));const ctx=canvas.getContext("2d",{alpha:false});
      if(renderVideo.readyState<2)await waitFor(renderVideo,"loadeddata");
      const canvasStream=canvas.captureStream(30);stream=new MediaStream([...canvasStream.getVideoTracks()]);
      try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){audioContext=new AC();const source=audioContext.createMediaElementSource(renderVideo),dest=audioContext.createMediaStreamDestination();source.connect(dest);for(const track of dest.stream.getAudioTracks())stream.addTrack(track);await audioContext.resume()}}catch{say("The video will export; source audio may not be available in this browser.")}
      const mime=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm","video/mp4"].find(type=>MediaRecorder.isTypeSupported(type));recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);const chunks=[];
      const complete=new Promise((resolve,reject)=>{recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=resolve;recorder.onerror=()=>reject(new Error("The export stopped unexpectedly."))});
      const draw=()=>{if(renderVideo.readyState>=2)ctx.drawImage(renderVideo,0,0,canvas.width,canvas.height);const pct=renderVideo.duration?Math.min(99,Math.round(renderVideo.currentTime/renderVideo.duration*100)):0;progress.style.width=pct+"%";status.textContent="Exporting clean copy · "+formatTime(renderVideo.currentTime)+" / "+formatTime(renderVideo.duration);if(!renderVideo.ended)raf=requestAnimationFrame(draw);else if(recorder.state!=="inactive")recorder.stop()};
      renderVideo.addEventListener("ended",()=>{if(recorder.state!=="inactive")recorder.stop()},{once:true});draw();recorder.start(250);await renderVideo.play();await complete;cancelAnimationFrame(raf);
      const blob=new Blob(chunks,{type:recorder.mimeType||"video/webm"});if(!blob.size)throw new Error("The exported video was empty.");const ext=blob.type.includes("mp4")?"mp4":"webm",downloadUrl=URL.createObjectURL(blob),a=document.createElement("a");a.href=downloadUrl;a.download="clean-video."+ext;a.click();setTimeout(()=>URL.revokeObjectURL(downloadUrl),60000);status.textContent="Export complete · "+Math.max(1,Math.round(blob.size/1024/1024))+" MB downloaded.";progress.style.width="100%";
    }catch(error){console.error(error);status.textContent=error.message||"Export failed. Try a shorter clip or another browser."}
    finally{cancelAnimationFrame(raf);if(recorder&&recorder.state!=="inactive")recorder.stop();if(stream)stream.getTracks().forEach(track=>track.stop());if(renderVideo){renderVideo.pause();renderVideo.removeAttribute("src");renderVideo.load()}if(audioContext&&audioContext.state!=="closed")audioContext.close().catch(()=>{});exportBtn.disabled=!(file&&rights.checked);exportBtn.innerHTML="<span>↓</span> Export clean video";}
  }
  exportBtn.addEventListener("click",exportCleanCopy);
  const dialog=$("#aboutDialog");$("#helpBtn").addEventListener("click",()=>dialog.showModal());$("#closeDialog").addEventListener("click",()=>dialog.close());$("#okDialog").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
  update();
})();