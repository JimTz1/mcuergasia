(function(){
const params=new URLSearchParams(location.search),requested=params.get('movie');
const film=(window.films||[]).find(f=>f[0]===requested);
const $=id=>document.getElementById(id);
if(!film){$('movie-title').textContent='Movie not found';$('movie-description').textContent='Return to the movie collection and choose a film.';return;}
const [title,year,wikiTitle,videoId]=film;
document.title=title+' | MCU Archive';$('movie-title').textContent=title;$('movie-year').textContent='MCU FILM · '+year;
const posterFile=({}); // local poster map is exposed by movies.js below
const imageName=(window.localPosters||{})[title];
if(imageName){const img=document.createElement('img');img.src=imageName.startsWith('http')?imageName:'img/'+imageName;img.alt=title+' poster';$('detail-poster').replaceChildren(img);}
else if(title==='Thor: The Dark World'){fetch('https://en.wikipedia.org/api/rest_v1/page/summary/Thor:_The_Dark_World').then(r=>r.ok?r.json():Promise.reject()).then(data=>{if(data.thumbnail?.source){const img=document.createElement('img');img.src=data.thumbnail.source;img.alt=title+' poster';$('detail-poster').replaceChildren(img);}}).catch(()=>{});}
if(title==='Avengers: Doomsday'){
 const player=document.createElement('video');player.controls=true;player.preload='metadata';player.playsInline=true;player.setAttribute('aria-label','Avengers: Doomsday trailer');player.style.width='100%';player.style.aspectRatio='16/9';player.style.background='#000';
 const source=document.createElement('source');source.src='../video/doomsday.mp4';source.type='video/mp4';player.append(source);player.append(document.createTextNode('Your browser does not support local video playback.'));$('movie-trailer').append(player);
}
else if(videoId){const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+videoId;frame.title=title+' trailer';frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.referrerPolicy='strict-origin-when-cross-origin';frame.allowFullscreen=true;$('movie-trailer').append(frame);}
else{const p=document.createElement('p');p.textContent='A trailer has not been added for this title.';$('movie-trailer').append(p);}
const apiTitle=encodeURIComponent(wikiTitle.replaceAll(' ','_'));
fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+apiTitle).then(r=>{if(!r.ok)throw Error('Summary unavailable');return r.json();}).then(data=>{$('movie-description').textContent=data.extract||'A synopsis is not available from the source.';}).catch(()=>$('movie-description').textContent='The synopsis could not be loaded. See the film article linked below.');
fetch('https://en.wikipedia.org/w/rest.php/v1/page/'+apiTitle+'/html').then(r=>{if(!r.ok)throw Error('Film information unavailable');return r.text();}).then(html=>{
 const doc=new DOMParser().parseFromString(html,'text/html'),rows=[...doc.querySelectorAll('table.infobox tr')];
 const getRow=labels=>rows.find(row=>labels.some(label=>(row.querySelector('th')?.textContent||'').trim().toLowerCase().includes(label)));
 const release=getRow(['release date','release dates']);
 const cast=getRow(['starring','cast']);
 if(release){$('movie-release').textContent=release.querySelector('td')?.textContent.replace(/\[.*?\]/g,' ').replace(/\s+/g,' ').trim()||year;}
 else $('movie-release').textContent='Release year: '+year+' (exact date not found in the source).';
 if(cast){const names=[...cast.querySelectorAll('li')].map(x=>x.textContent.trim()).filter(Boolean);const raw=cast.querySelector('td')?.textContent||'';const values=names.length?names:raw.split(/\n|,(?![^()]*\))/).map(x=>x.replace(/\[.*?\]/g,'').trim()).filter(Boolean);$('movie-cast').replaceChildren();[...new Set(values)].forEach(name=>{const li=document.createElement('li');li.textContent=name;$('movie-cast').append(li);});}
 if(!$('movie-cast').children.length){$('movie-cast').innerHTML='<li>Principal cast information was not available from the article infobox.</li>';}
}).catch(()=>{$('movie-release').textContent='Release year: '+year;$('movie-cast').innerHTML='<li>Cast information could not be loaded. Check the linked film article.</li>';});
const wiki='https://en.wikipedia.org/wiki/'+apiTitle;$('source-note').append(' ');const source=document.createElement('a');source.href=wiki;source.target='_blank';source.rel='noopener';source.textContent='Open the film article ↗';$('source-note').append(source);
})();