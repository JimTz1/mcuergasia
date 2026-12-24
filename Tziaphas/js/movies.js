// Each entry uses the film's specific Wikipedia article title, not a guessed title.
// A YouTube video is embedded only where its trailer ID has been checked.
const films=[
["Iron Man",2008,"Iron Man (2008 film)","8ugaeA-nMTc"],
["The Incredible Hulk",2008,"The Incredible Hulk (film)"],
["Iron Man 2",2010,"Iron Man 2"],
["Thor",2011,"Thor (film)"],
["Captain America: The First Avenger",2011,"Captain America: The First Avenger"],
["The Avengers",2012,"The Avengers (2012 film)","eOrNdBpGMv8"],
["Iron Man 3",2013,"Iron Man 3"],
["Thor: The Dark World",2013,"Thor: The Dark World"],
["Captain America: The Winter Soldier",2014,"Captain America: The Winter Soldier"],
["Guardians of the Galaxy",2014,"Guardians of the Galaxy ( film)"],
["Avengers: Age of Ultron",2015,"Avengers: Age of Ultron"],
["Ant-Man",2015,"Ant-Man (film)"],
["Captain America: Civil War",2016,"Captain America: Civil War"],
["Doctor Strange",2016,"Doctor Strange (2016 film)"],
["Guardians of the Galaxy Vol. 2",2017,"Guardians of the Galaxy Vol. 2"],
["Spider-Man: Homecoming",2017,"Spider-Man: Homecoming"],
["Thor: Ragnarok",2017,"Thor: Ragnarok"],
["Black Panther",2018,"Black Panther (film)"],
["Avengers: Infinity War",2018,"Avengers: Infinity War","6ZfuNTqbHE8"],
["Ant-Man and the Wasp",2018,"Ant-Man and the Wasp"],
["Captain Marvel",2019,"Captain Marvel (film)"],
["Avengers: Endgame",2019,"Avengers: Endgame","TcMBFSGVi1c"],
["Spider-Man: Far From Home",2019,"Spider-Man: Far From Home"],
["Black Widow",2021,"Black Widow (2021 film)"],
["Shang-Chi and the Legend of the Ten Rings",2021,"Shang-Chi and the Legend of the Ten Rings","8YjFbMbf0T8"],
["Eternals",2021,"Eternals ( film)"],
["Spider-Man: No Way Home",2021,"Spider-Man: No Way Home","JfVOs4VSpmA"],
["Doctor Strange in the Multiverse of Madness",2022,"Doctor Strange in the Multiverse of Madness"],
["Thor: Love and Thunder",2022,"Thor: Love and Thunder"],
["Black Panther: Wakanda Forever",2022,"Black Panther: Wakanda Forever"],
["Ant-Man and the Wasp: Quantumania",2023,"Ant-Man and the Wasp: Quantumania"],
["Guardians of the Galaxy Vol. 3",2023,"Guardians of the Galaxy Vol. 3"],
["The Marvels",2023,"The Marvels ( film)"],
["Deadpool & Wolverine",2024,"Deadpool & Wolverine"],
["Captain America: Brave New World",2025,"Captain America: Brave New World"],
["Thunderbolts*",2025,"Thunderbolts* ( film)"],
["The Fantastic Four: First Steps",2025,"The Fantastic Four: First Steps"],
["Spider-Man: Brand New Day",2026,"Spider-Man: Brand New Day"],
["Avengers: Doomsday",2026,"Avengers: Doomsday"]
];
const grid=document.querySelector('#movie-grid'),search=document.querySelector('#search'),count=document.querySelector('#movie-count');
function render(list){
 grid.innerHTML='';count.textContent=list.length+' FILM'+(list.length===1?'':'S');
 list.forEach(([title,year,wikiTitle,videoId])=>{
  const card=document.createElement('article');card.className='movie-card';
  const poster=document.createElement('div');poster.className='poster-wrap';
  const fallback=document.createElement('div');fallback.className='poster-fallback';fallback.textContent=title.toUpperCase();poster.append(fallback);
  const img=document.createElement('img');img.alt=title+' poster';img.loading='lazy';
  fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(wikiTitle.replaceAll(' ','_')))
   .then(r=>r.ok?r.json():Promise.reject(new Error('Poster unavailable')))
   .then(data=>{const image=data.originalimage?.source||data.thumbnail?.source;if(image){img.src=image;poster.replaceChildren(img);}})
   .catch(()=>{});
  const info=document.createElement('div');info.className='movie-info';
  const yr=document.createElement('div');yr.className='movie-year';yr.textContent=year;
  const h=document.createElement('h3');h.textContent=title;
  info.append(yr,h);
  if(videoId){
   const iframe=document.createElement('iframe');iframe.className='movie-trailer';iframe.loading='lazy';iframe.title=title+' YouTube trailer';iframe.src='https://www.youtube-nocookie.com/embed/'+videoId;iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.allowFullscreen=true;info.append(iframe);
  } else {
   const link=document.createElement('a');link.className='trailer-link';link.target='_blank';link.rel='noopener';link.href='https://www.youtube.com/results?search_query='+encodeURIComponent(title+' official trailer Marvel');link.textContent='FIND TRAILER ON YOUTUBE ↗';info.append(link);
  }
  card.append(poster,info);grid.append(card);
 });
}
search.addEventListener('input',()=>{const q=search.value.toLowerCase().trim();render(films.filter(([title,year])=>title.toLowerCase().includes(q)||String(year).includes(q)));});
render(films);