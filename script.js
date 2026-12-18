document.documentElement.classList.add("js");

const PAGE_COUNTS = {
  index:"01 / 11", about:"02 / 11", familiarity:"03 / 11", projects:"04 / 11",
  branding:"05 / 11", logos:"06 / 11", social:"07 / 11", motion:"08 / 11",
  video:"09 / 11", print:"10 / 11", contacts:"11 / 11"
};

const GALLERIES = {
  branding:[
    {src:"assets/branding/Display%20tent.png",alt:"Display tent"},
    {src:"assets/branding/Flash%20Disk.png",alt:"Flash disk"},
    {src:"assets/branding/Hoodie.png",alt:"Hoodie"},
    {src:"assets/branding/ID%20lanyard%20sky%20blue.png",alt:"ID lanyard sky blue"},
    {src:"assets/branding/Key%20Holder.png",alt:"Key holder"},
    {src:"assets/branding/Lanyard%20Golden.png",alt:"Lanyard golden"},
    {src:"assets/branding/Rongo%202026.png",alt:"Rongo 2026"},
    {src:"assets/branding/Shopping_Bag.png",alt:"Shopping bag"},
    {src:"assets/branding/Teardrops-01.png",alt:"Teardrops"},
    {src:"assets/branding/Tshirt%20design1-01.png",alt:"T-shirt design"},
    {src:"assets/branding/boook%20mockup%20bgg.png",alt:"Book mockup"},
    {src:"assets/branding/front%20page%20Log%20book%20design.png",alt:"Log book design"},
    {src:"assets/branding/menorelief%20package%20slant%201.png",alt:"Menorelief package"},
    {src:"assets/branding/pens-01.png",alt:"Pens"},
    {src:"assets/branding/tshirt%20design.png",alt:"T-shirt design"},
    {src:"assets/branding/umbrella%202.png",alt:"Umbrella"},
    {src:"assets/branding/wristband.png",alt:"Wristband"}
  ],
  logos:[
    {src:"../Assets/Images/KBC-new-logo.jpg",alt:"KBC logo"},
    {src:"../Assets/Images/icon%20up%20name%20dwn.jpg",alt:"Rongo University logo"},
    {src:"../Assets/Images/Gemini_Generated_Image_32qwbs32qwbs32qw.jpeg",alt:"Shifah Medical Training College logo"},
    {src:"../Assets/Images/Gemini_Generated_Image_q0lg6zq0lg6zq0lg.jpeg",alt:"Universal Music Group logo"},
    {src:"../Assets/Images/Black%20Market%20Records.jpg",alt:"Black Market Records logo"},
    {src:"../Assets/Images/Dukaloco.jpeg",alt:"Dukaloco logo"}
  ],
  social:[
    {id:"bmr-01",category:"BMR",title:"Aki ya Nani",alt:"Aki ya Nani BMR album artwork",src:"assets/social/samples/bmr-01.jpg"},
    {id:"bmr-02",category:"BMR",title:"Behind the BARZ",alt:"Behind the BARZ BMR album artwork",src:"assets/social/samples/bmr-02.jpg"},
    {id:"bmr-03",category:"BMR",title:"Burn dem",alt:"Burn dem BMR album artwork",src:"assets/social/samples/bmr-03.jpg"},
    {id:"bmr-04",category:"BMR",title:"Chingri Neu",alt:"Chingri Neu BMR album artwork",src:"assets/social/samples/bmr-04.jpg"},
    {id:"bmr-05",category:"BMR",title:"Joefes Haraka",alt:"Joefes Haraka BMR album artwork",src:"assets/social/samples/bmr-05.jpg"},
    {id:"kbc-01",category:"KBC",title:"KBC news poster 01",alt:"KBC news social media poster 01",src:"assets/social/samples/kbc-01.jpg"},
    {id:"kbc-02",category:"KBC",title:"KBC news poster 02",alt:"KBC news social media poster 02",src:"assets/social/samples/kbc-02.jpg"},
    {id:"kbc-03",category:"KBC",title:"KBC news poster 03",alt:"KBC news social media poster 03",src:"assets/social/samples/kbc-03.jpg"},
    {id:"kbc-04",category:"KBC",title:"KBC news poster 04",alt:"KBC news social media poster 04",src:"assets/social/samples/kbc-04.jpg"},
    {id:"kbc-05",category:"KBC",title:"KBC news poster 05",alt:"KBC news social media poster 05",src:"assets/social/samples/kbc-05.jpg"},
    {id:"social-01",category:"Social",title:"Rongo Batch 2",alt:"Rongo University social media graphic",src:"assets/social/samples/social-01.jpg"},
    {id:"social-02",category:"Social",title:"Rongo D-day",alt:"Rongo University D-day social media graphic",src:"assets/social/samples/social-02.jpg"},
    {id:"social-03",category:"Social",title:"Rongo poster",alt:"Rongo University poster graphic",src:"assets/social/samples/social-03.jpg"},
    {id:"social-04",category:"Social",title:"Shifah courses",alt:"Shifah courses social media graphic",src:"assets/social/samples/social-04.jpg"},
    {id:"social-05",category:"Social",title:"Shifah hiring",alt:"Shifah hiring social media graphic",src:"assets/social/samples/social-05.jpg"}
  ],
  "social-bmr":[
    {src:"assets/social/bmr/Aki%20ya%20Nani_Pedi_official%20254_X_Nastie_Cover_art.png",alt:"Aki ya Nani cover art"},
    {src:"assets/social/bmr/Behind%20the%20BARZ%20Cover%20art.png",alt:"Behind the BARZ cover art"},
    {src:"assets/social/bmr/Burn_dem_Josephyl.png",alt:"Burn dem cover art"},
    {src:"assets/social/bmr/Chingri_Neu_Alka_ft_Joefes.png",alt:"Chingri Neu cover art"},
    {src:"assets/social/bmr/Generally_Nakupenda%20%203.png",alt:"Generally Nakupenda cover art"},
    {src:"assets/social/bmr/Joefes_Haraka_Cover_art.png",alt:"Joefes Haraka cover art"},
    {src:"assets/social/bmr/Movement_Volume%202%20Tracklist_Exray.png",alt:"Movement Volume 2 tracklist"},
    {src:"assets/social/bmr/Nakuja_Seta_Bam_Bam_%26_Doggy_Style_Cover_art.png",alt:"Nakuja cover art"},
    {src:"assets/social/bmr/Occupy_Exray_Taniua_X_Kapitani_X_Trio_Mio_Cover%20art.png",alt:"Occupy cover art"},
    {src:"assets/social/bmr/Sensitive_Gangster_Teslah_cover_art.png",alt:"Sensitive Gangster cover art"},
    {src:"assets/social/bmr/Si%20ni%20Mbegu_sailors%20254%20cover%20art.png",alt:"Si ni Mbegu cover art"},
    {src:"assets/social/bmr/Sidem_Walk_Odi_wa_Murang'a_X_Clammer_Cover_art.png",alt:"Sidem Walk cover art"},
    {src:"assets/social/bmr/Trust_Unspoken_Salaton_X_Moti_The_NRG_Cover_art.png",alt:"Trust cover art"},
    {src:"assets/social/bmr/tit%20for%20tat%202.png",alt:"Tit for Tat cover art"}
  ],
  motion:[
    {src:"https://i.ytimg.com/vi/TyEDIJcIHoI/hqdefault.jpg",alt:"Duka Loco contact information",youtube:"https://www.youtube.com/watch?v=TyEDIJcIHoI"},
    {src:"https://i.ytimg.com/vi/3hP_XMsHABE/hqdefault.jpg",alt:"Rongo University Cultural week (Luo Community)",youtube:"https://www.youtube.com/watch?v=3hP_XMsHABE"},
    {src:"https://i.ytimg.com/vi/KbPDnfC5x58/hqdefault.jpg",alt:"Rongo university Cultural week 2026 Promo Video",youtube:"https://www.youtube.com/watch?v=KbPDnfC5x58"},
    {src:"https://i.ytimg.com/vi/OjD815a6rW4/hqdefault.jpg",alt:"Rongo university 2026 Graduation promo video",youtube:"https://www.youtube.com/watch?v=OjD815a6rW4"},
    {src:"https://i.ytimg.com/vi/-Xsi6hngCsg/hqdefault.jpg",alt:"Rongo university 2025 Graduation awareness",youtube:"https://www.youtube.com/watch?v=-Xsi6hngCsg"},
    {src:"https://i.ytimg.com/vi/ccxZ6l68UuI/hqdefault.jpg",alt:"Hon Vickey Akinyi tournament 2025",youtube:"https://www.youtube.com/watch?v=ccxZ6l68UuI"},
    {src:"https://i.ytimg.com/vi/CADAOlqLylU/hqdefault.jpg",alt:"Human Papillomavirus (HPV) awareness Campaign",youtube:"https://www.youtube.com/watch?v=CADAOlqLylU"},
    {src:"https://i.ytimg.com/vi/Px2vfe7QO-k/hqdefault.jpg",alt:"Rongo university Piny Luo Festival 2025 Promo",youtube:"https://www.youtube.com/watch?v=Px2vfe7QO-k"},
    {src:"https://i.ytimg.com/vi/r7i9WARlomo/hqdefault.jpg",alt:"Breastfeeding week 2025 Migori",youtube:"https://www.youtube.com/watch?v=r7i9WARlomo"},
    {src:"https://i.ytimg.com/vi/fr3hDgHl-nE/hqdefault.jpg",alt:"Seta Bam Bam - Hill and Gully Video Lyrics",youtube:"https://www.youtube.com/watch?v=fr3hDgHl-nE"}
  ],
  "video-bmr":[
    {src:"https://i.ytimg.com/vi/sBq9zw7xjVs/hqdefault.jpg",alt:"Unspoken Salaton – Different Colors",youtube:"https://www.youtube.com/watch?v=sBq9zw7xjVs"},
    {src:"https://i.ytimg.com/vi/YB5nSYKIBFw/hqdefault.jpg",alt:"Seta Bam Bam – Jaba na Mchoki",youtube:"https://www.youtube.com/watch?v=YB5nSYKIBFw"},
    {src:"https://i.ytimg.com/vi/z8UngDEbh-E/hqdefault.jpg",alt:"Unspoken Salaton – Mara Ngapi",youtube:"https://www.youtube.com/watch?v=z8UngDEbh-E"},
    {src:"https://i.ytimg.com/vi/Nipbi61-sbU/hqdefault.jpg",alt:"Unspoken Salaton – Mungu Pekee ft Makamanda",youtube:"https://www.youtube.com/watch?v=Nipbi61-sbU"},
    {src:"https://i.ytimg.com/vi/XkBrcL0s78U/hqdefault.jpg",alt:"Odi Wa Muranga – Fiti ft. Seta Bam Bam, Juju Moonchild, Kalman",youtube:"https://www.youtube.com/watch?v=XkBrcL0s78U"},
    {src:"https://i.ytimg.com/vi/c5Vw4LiflOU/hqdefault.jpg",alt:"Unspoken Salaton, Teslah – Wa Wenyewe",youtube:"https://www.youtube.com/watch?v=c5Vw4LiflOU"},
    {src:"https://i.ytimg.com/vi/2Ttd2dk83Wg/hqdefault.jpg",alt:"Seta Bam Bam, Doggy Style – Nakuja",youtube:"https://www.youtube.com/watch?v=2Ttd2dk83Wg"}
  ],
  "video-umg":[
    {src:"../Assets/references/9.png",alt:"Universal Music lyric video"},
    {src:"../Assets/references/10.png",alt:"Universal Music lyric video"},
    {src:"../Assets/references/11.png",alt:"Universal Music lyric video"},
    {src:"../Assets/references/12.png",alt:"Universal Music lyric video"},
    {src:"../Assets/references/13.png",alt:"Universal Music lyric video"},
    {src:"../Assets/references/14.png",alt:"Universal Music lyric video"},
    {src:"../Assets/references/15.png",alt:"Universal Music lyric video"},
    {src:"../Assets/references/16.png",alt:"Universal Music lyric video"}
  ]
};

const pageName=document.body.dataset.page||"index";

function setChrome(){
  const pageCount=document.querySelector("#page-count");
  if(pageCount) pageCount.textContent=PAGE_COUNTS[pageName]||"01 / 11";
  document.querySelectorAll(".top-nav .pill").forEach(link=>{
    const linkPage=link.dataset.page||(link.getAttribute("href")||"").replace(".html","").replace(/^\.\//,"");
    const active=linkPage===pageName||(linkPage==="projects"&&["branding","logos","social","motion","video","print"].includes(pageName));
    if(active) link.setAttribute("aria-current","page"); else link.removeAttribute("aria-current");
  });
  const keys=Object.keys(PAGE_COUNTS), index=keys.indexOf(pageName);
  const progress=document.querySelector("#progress-bar");
  if(progress && pageName!=="social"){
    progress.style.width=`${((index+1)/keys.length)*100}%`;
  }
}

if(pageName==="social"){
  const updateSocialProgress=()=>{
    const progress=document.querySelector("#progress-bar");
    if(!progress) return;
    const scrollable=document.documentElement.scrollHeight-window.innerHeight;
    const amount=scrollable>0?window.scrollY/scrollable:0;
    progress.style.width=`${Math.max(0,Math.min(1,amount))*100}%`;
  };
  window.addEventListener("scroll",updateSocialProgress,{passive:true});
  window.addEventListener("resize",updateSocialProgress);
  updateSocialProgress();
}

function animateCounters(){
  document.querySelectorAll("[data-count]").forEach(counter=>{
    if(counter.dataset.animated==="true") return;
    counter.dataset.animated="true";
    const targets={orgs:5,disciplines:6,print:14};
    const target=targets[counter.dataset.count]||0;
    const start=performance.now();
    function tick(now){
      const p=Math.min((now-start)/800,1);
      counter.textContent=Math.round(target*(1-Math.pow(1-p,3)));
      if(p<1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

function runLoader(){
  const loader=document.querySelector("#loader");
  if(!loader||pageName!=="index") return;
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    document.body.classList.add("home-loading");
  }
  function finishLoader(){
    if(document.body.classList.contains("page-pulling")) return;
    if(loader) loader.classList.add("is-done");
    if(document.body.classList.contains("home-loading")){
      document.body.classList.remove("home-loading");
      document.body.classList.add("page-pulling");
      setTimeout(()=>document.body.classList.remove("page-pulling"),1200);
    }
    animateCounters();
  }
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    loader.classList.add("is-done"); animateCounters(); return;
  }
  let progress=0;
  const number=document.querySelector("#loader-num"), line=document.querySelector("#loader-line");
  const timer=setInterval(()=>{
    progress=Math.min(progress+2,100);
    if(number) number.textContent=progress;
    if(line) line.style.width=`${progress}%`;
    if(progress===100){
      clearInterval(timer);
      setTimeout(finishLoader,180);
    }
  },20);
  document.querySelector(".loader-skip")?.addEventListener("click",()=>{
    clearInterval(timer); finishLoader();
  },{once:true});
}

function updateClock(){
  document.querySelectorAll("[data-clock]").forEach(clock=>{
    clock.textContent=new Intl.DateTimeFormat("en-KE",{timeZone:"Africa/Nairobi",hour:"2-digit",minute:"2-digit",hour12:true}).format(new Date());
  });
}

function openLightbox(items,index){
  const dialog=document.querySelector(".lightbox");
  if(!dialog) return;
  const image=dialog.querySelector(".lightbox-image img");
  const caption=dialog.querySelector(".lightbox-caption");
  const count=dialog.querySelector(".lightbox-count");
  let active=index;
  function render(){
    const item=items[active];
    if(item.placeholder){
      image.style.display="none";
      image.removeAttribute("src");
      image.alt="";
      image.parentElement.classList.add("is-placeholder");
      image.parentElement.dataset.category=item.category||"Social";
    }else{
      image.parentElement.classList.remove("is-placeholder");
      delete image.parentElement.dataset.category;
      image.style.display="";
      image.src=item.src; image.alt=item.alt||"";
    }
    if(caption) caption.textContent=item.alt||"";
    if(count) count.textContent=`${active+1} / ${items.length}`;
  }
  function move(direction){active=(active+direction+items.length)%items.length; render();}
  render(); dialog.showModal(); document.body.classList.add("lightbox-open");
  dialog.querySelector(".lightbox-close").onclick=()=>dialog.close();
  dialog.querySelector(".lightbox-previous").onclick=()=>move(-1);
  dialog.querySelector(".lightbox-next").onclick=()=>move(1);
  dialog.onclose=()=>document.body.classList.remove("lightbox-open");
  dialog.onclick=e=>{if(e.target===dialog) dialog.close();};
}

function buildGallery(){
  const gallery=document.querySelector(".jg[data-collection]");
  if(!gallery) return;
  const items=GALLERIES[gallery.dataset.collection]||[];
  gallery.innerHTML="";
  if(!items.length){
    const empty=document.createElement("p");
    empty.className="gallery-empty";
    empty.textContent="No projects have been added yet.";
    gallery.appendChild(empty);
    return;
  }
  items.forEach((item,index)=>{
    const collection=gallery.dataset.collection;
    const isMotion=collection==="motion";
    const isVideoLibrary=collection==="video-bmr"||collection==="video-umg";
    const tile=document.createElement((isMotion||isVideoLibrary)&&item.youtube?"a":"button");
    if((isMotion||isVideoLibrary)&&item.youtube){
      tile.href=item.youtube;
      tile.target="_blank";
      tile.rel="noopener noreferrer";
      tile.setAttribute("aria-label",`Watch ${item.alt||"video"} on YouTube`);
    }else{
      tile.type="button";
      tile.setAttribute("aria-label",`View ${item.alt}`);
    }
    tile.className=`g-tile${isMotion?" motion-tile":""}${isVideoLibrary?" video-library-tile":""}`;
    if(collection==="social"||collection==="social-bmr"){
      tile.classList.add("social-tile");
      tile.setAttribute("aria-label",`View ${item.alt||item.title}`);
      const category=document.createElement("span");
      category.className="social-category";
      category.textContent=item.category||"Social";
      tile.appendChild(category);
      const img=document.createElement("img");
      img.alt=item.alt||item.title||"";
      img.loading="lazy";
      img.style.color="transparent";
      img.style.fontSize="0";
      img.hidden=true;
      const number=document.createElement("span");
      number.className="social-placeholder-number";
      number.textContent=String(index+1).padStart(2,"0");
      number.hidden=true;
      tile.appendChild(number);
      img.addEventListener("load",()=>{
        img.hidden=false;
        number.hidden=true;
      },{once:true});
      img.addEventListener("error",()=>{
        item.placeholder=true;
        img.remove();
        number.hidden=false;
      },{once:true});
      tile.appendChild(img);
      img.src=item.src;
    }else{
      const img=document.createElement("img"); img.src=item.src; img.alt=item.alt||""; img.loading="lazy";
      tile.appendChild(img);
      const cap=document.createElement("span"); cap.className="g-cap"; cap.textContent=item.alt||""; tile.appendChild(cap);
    }
    if(isVideoLibrary){
      const cta=document.createElement("span"); cta.className="video-card-cta"; cta.textContent="Lyrical video"; tile.appendChild(cta);
    }
    tile.addEventListener("click",()=>{
      if(!(tile.tagName==="A"&&tile.href)) openLightbox(items,index);
    });
    gallery.appendChild(tile);
  });
}

document.addEventListener("keydown",event=>{
  const dialog=document.querySelector(".lightbox");
  if(!dialog?.open) return;
  if(event.key==="Escape") dialog.close();
  if(event.key==="ArrowLeft") dialog.querySelector(".lightbox-previous").click();
  if(event.key==="ArrowRight") dialog.querySelector(".lightbox-next").click();
});

document.querySelectorAll("[data-year]").forEach(year=>{year.textContent=new Date().getFullYear();});
document.querySelectorAll(".contact-form").forEach(form=>{
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const status=form.querySelector(".form-status");
    if(!form.checkValidity()){if(status) status.textContent="Please complete your email and message."; return;}
    if(status) status.textContent="Thank you. Your message is ready.";
  });
});

setChrome(); updateClock(); setInterval(updateClock,30000); buildGallery();
if(pageName==="index") runLoader(); else animateCounters();
