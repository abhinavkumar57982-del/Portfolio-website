(() => {
  // Use the supplied project screenshots in place of schematic previews.
  const images=["assets/neristhub.png","assets/swasthlife.png","assets/jarvis.png",null,"assets/weed_buster.png"];
  document.querySelectorAll("#project-grid .preview").forEach((el,i)=>{
    if(!images[i])return;
    el.classList.add("has-image");
    const img=document.createElement("img");img.src=images[i];img.alt=projects[i].name+" project screenshot";img.loading="lazy";
    el.replaceChildren(img);
  });
  const hubLinks=document.querySelector("#project-grid .project-links");
  if(hubLinks){
    const preview=document.createElement("a");
    preview.className="text-link";preview.href="https://nerist-hub.onrender.com/";
    preview.target="_blank";preview.rel="noopener";preview.textContent="Live preview ↗";
    hubLinks.prepend(preview);
  }
  const certificateImages={"AI Skill Passport":"assets/microsoft.jpg"};
  document.querySelectorAll("#credentials .box").forEach(box=>{
    const title=box.querySelector("h3"),src=title&&certificateImages[title.textContent.trim()];
    if(!src)return;
    const img=document.createElement("img");img.src=src;img.alt=title.textContent+" certificate";img.className="cert-photo";img.loading="lazy";box.prepend(img);
  });
  if(typeof googleBadges!=="undefined"){
    const gallery=document.createElement("details");gallery.className="badge-gallery box";
    gallery.innerHTML='<summary>Google Cloud skill badges · '+googleBadges.length+'</summary><div class="badge-list"></div>';
    const list=gallery.querySelector(".badge-list");
    googleBadges.forEach(b=>{
      const item=document.createElement("div");item.className="badge-item";item.textContent=b.name;
      if(b.url){const a=document.createElement("a");a.href=b.url;a.target="_blank";a.rel="noopener";a.textContent="Verify badge ↗";item.append(a)}
      else{const s=document.createElement("small");s.textContent=" · ID "+b.id;item.append(s)}
      list.append(item);
    });
    document.querySelector("#credentials .wrap").append(gallery);
  }
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    // Parametric torus knot with perspective projection and a moving wire mesh.
    const canvas=document.getElementById("orbit"),ctx=canvas.getContext("2d");
    let width=0,height=0,angle=.25,tilt=0,aimY=0,frame=0,visible=true,last=0;
    const points=[],edges=[];
    let drag=null,offsetX=0,offsetY=0;
    const models=["Torus knot","Wire globe","Twisted ring","Double helix"];
    let model=0,paused=false;
    function center(t){return [(1.65+.62*Math.cos(3*t))*Math.cos(2*t),(1.65+.62*Math.cos(3*t))*Math.sin(2*t),.62*Math.sin(3*t)]}
    function normalize(v){const m=Math.hypot(...v)||1;return v.map(n=>n/m)}
    function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
    function grid(n,m,fn,closedU=true,closedV=true){
      const offset=points.length;
      for(let i=0;i<n;i++)for(let j=0;j<m;j++)points.push(fn(i/(closedU?n:n-1),j/(closedV?m:m-1)));
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){
        const a=offset+i*m+j;
        if(i<n-1||closedU)edges.push([a,offset+((i+1)%n)*m+j]);
        if(j<m-1||closedV)edges.push([a,offset+i*m+(j+1)%m]);
      }
    }
    function build(){
      points.length=0;edges.length=0;
      const tau=2*Math.PI;
      if(model===0){
        grid(180,10,(u,v)=>{
          const t=u*tau,c=center(t),tangent=normalize(center(t+.001).map((n,j)=>n-c[j]));
          const n=normalize(cross(tangent,[0,0,1])),b=normalize(cross(tangent,n)),a=v*tau;
          return c.map((x,k)=>x+.24*(n[k]*Math.cos(a)+b[k]*Math.sin(a)));
        });
      }else if(model===1){
        grid(34,24,(u,v)=>{
          const a=u*tau,b=v*Math.PI,r=2.05;
          return [r*Math.sin(b)*Math.cos(a),r*Math.cos(b),r*Math.sin(b)*Math.sin(a)];
        },true,false);
      }else if(model===2){
        grid(150,12,(u,v)=>{
          const a=u*tau,b=v*tau,r=1.55+.44*Math.cos(b)*Math.cos(3*a);
          return [r*Math.cos(a),r*Math.sin(a),.44*Math.cos(b)*Math.sin(3*a)+.20*Math.sin(b)];
        });
      }else{
        for(let strand=0;strand<2;strand++){
          grid(120,8,(u,v)=>{
            const a=u*Math.PI*5+strand*Math.PI,b=v*tau,r=1.18+.12*Math.cos(b);
            return [r*Math.cos(a),(u-.5)*3.8+.12*Math.sin(b),r*Math.sin(a)];
          },false,true);
        }
      }
    }
    function choose(step){model=(model+step+models.length)%models.length;document.getElementById("model-name").textContent=models[model];build();draw()}
    document.getElementById("model-prev").addEventListener("click",()=>choose(-1));
    document.getElementById("model-next").addEventListener("click",()=>choose(1));
    const pauseButton=document.getElementById("model-pause");
    function updatePause(){pauseButton.textContent=paused||reduced.matches?"▶":"Ⅱ";pauseButton.setAttribute("aria-pressed",String(paused||reduced.matches));pauseButton.setAttribute("aria-label",paused||reduced.matches?"Resume animation":"Pause animation")}
    pauseButton.addEventListener("click",()=>{paused=!(paused||reduced.matches);if(reduced.matches&&!paused)paused=true;updatePause();if(paused)stop();else start()});
    function resize(){
      const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
      width=r.width;height=r.height;canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);ctx.setTransform(d,0,0,d,0,0);draw();
    }
    function draw(){
      if(!width||!height)return;
      ctx.clearRect(0,0,width,height);
      const scale=Math.min(width,height)*.155,ay=angle*.7+.55+tilt+offsetY,az=.25+angle*.23,ax=angle+offsetX;
      const ca=Math.cos(ax),sa=Math.sin(ax),cb=Math.cos(ay),sb=Math.sin(ay),cc=Math.cos(az),sc=Math.sin(az);
      const projected=points.map(([x,y,z])=>{
        let y1=y*ca-z*sa,z1=y*sa+z*ca,x2=x*cb+z1*sb,z2=-x*sb+z1*cb;
        let x3=x2*cc-y1*sc,y3=x2*sc+y1*cc;
        const f=7/(7+z2);
        return [width/2+x3*scale*f,height/2+y3*scale*f,z2];
      });
      const lines=[];
      for(const [i,j] of edges){const a=projected[i],b=projected[j];lines.push([a,b,(a[2]+b[2])/2])}
      lines.sort((a,b)=>b[2]-a[2]);
      ctx.lineWidth=.85;
      for(const [a,b,z] of lines){
        const light=Math.max(0,Math.min(1,(2.5-z)/5));
        ctx.strokeStyle='rgba('+Math.round(110+light*86)+','+Math.round(163+light*84)+','+Math.round(65+light*43)+','+(.17+light*.69)+')';
        ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
      }
    }
    function animate(t){
      frame=0;if(!visible||reduced.matches||paused)return;
      if(last && t-last<32){frame=requestAnimationFrame(animate);return}
      const dt=last?Math.min(50,t-last):32;last=t;
      if(!drag){angle+=dt*.00024;const decay=Math.exp(-dt/650);offsetX*=decay;offsetY*=decay}
      tilt+=(aimY-tilt)*.065;
      draw();frame=requestAnimationFrame(animate);
    }
    function start(){if(!frame&&visible&&!reduced.matches&&!paused&&!document.hidden){last=0;frame=requestAnimationFrame(animate)}}
    function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0}
    canvas.addEventListener("pointerdown",e=>{
      if(e.button!==0)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY};
      canvas.setPointerCapture(e.pointerId);canvas.classList.add("dragging");
    });
    canvas.addEventListener("pointermove",e=>{
      if(drag&&drag.id===e.pointerId){
        offsetY+=(e.clientX-drag.x)*.012;offsetX+=(e.clientY-drag.y)*.012;
        drag.x=e.clientX;drag.y=e.clientY;draw();return;
      }
      const r=canvas.getBoundingClientRect();aimY=((e.clientY-r.top)/r.height-.5)*.65;
    });
    function releaseDrag(e){
      if(!drag||drag.id!==e.pointerId)return;
      drag=null;canvas.classList.remove("dragging");aimY=0;
    }
    for(const event of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(event,releaseDrag);
    canvas.parentElement.addEventListener("pointerleave",()=>{aimY=0});
    if("ResizeObserver" in window)new ResizeObserver(resize).observe(canvas);else addEventListener("resize",resize);
    if("IntersectionObserver" in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start();else stop()}).observe(canvas);
    document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();else start()});
    reduced.addEventListener("change",()=>{stop();draw();start()});
    build();updatePause();resize();start();

})();
