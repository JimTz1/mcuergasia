// Each entry uses the film's specific Wikipedia article title, not a guessed title.
// A YouTube video is embedded only where its trailer ID has been checked.
const films=[
["Iron Man",2008,"Iron Man (2008 film)","8ugaeA-nMTc"],
["The Incredible Hulk",2008,"The Incredible Hulk (film)","xbqNb2PFKKA"],
["Iron Man 2",2010,"Iron Man 2","5fUQkLdJ2kE"],
["Thor",2011,"Thor (film)","JOddp-nlNvQ"],
["Captain America: The First Avenger",2011,"Captain America: The First Avenger","JerVrbLldXw"],
["The Avengers",2012,"The Avengers (2012 film)","eOrNdBpGMv8"],
["Iron Man 3",2013,"Iron Man 3","Ke1Y3P9D0Bc"],
["Thor: The Dark World",2013,"Thor: The Dark World","npvJ9FTgZbM"],
["Captain America: The Winter Soldier",2014,"Captain America: The Winter Soldier","7SlILk2WMTI"],
["Guardians of the Galaxy",2014,"Guardians of the Galaxy (film)","d96cjJhvlMA"],
["Avengers: Age of Ultron",2015,"Avengers: Age of Ultron","tmeOjFno6Do"],
["Ant-Man",2015,"Ant-Man (film)","pWdKf3MneyI"],
["Captain America: Civil War",2016,"Captain America: Civil War","FkTybqcX-Yo"],
["Doctor Strange",2016,"Doctor Strange (2016 film)","HSzx-zryEgM"],
["Guardians of the Galaxy Vol. 2",2017,"Guardians of the Galaxy Vol. 2","2cv2ueYnKjg"],
["Spider-Man: Homecoming",2017,"Spider-Man: Homecoming","n9DwoQ7HWvI"],
["Thor: Ragnarok",2017,"Thor: Ragnarok","v7MGUNV8MxU"],
["Black Panther",2018,"Black Panther (film)","xjDjIWPwcPU"],
["Avengers: Infinity War",2018,"Avengers: Infinity War","6ZfuNTqbHE8"],
["Ant-Man and the Wasp",2018,"Ant-Man and the Wasp","UUkn-enk2RU"],
["Captain Marvel",2019,"Captain Marvel (film)","Z1BCujX3pw8"],
["Avengers: Endgame",2019,"Avengers: Endgame","TcMBFSGVi1c"],
["Spider-Man: Far From Home",2019,"Spider-Man: Far From Home","Nt9L1jCKGnE"],
["Black Widow",2021,"Black Widow (2021 film)","Fp9pNPdNwjI"],
["Shang-Chi and the Legend of the Ten Rings",2021,"Shang-Chi and the Legend of the Ten Rings","8YjFbMbfXaQ"],
["Eternals",2021,"Eternals (film)","x_me3xsvDgk"],
["Spider-Man: No Way Home",2021,"Spider-Man: No Way Home","JfVOs4VSpmA"],
["Doctor Strange in the Multiverse of Madness",2022,"Doctor Strange in the Multiverse of Madness","sVoHBPYtKbQ"],
["Thor: Love and Thunder",2022,"Thor: Love and Thunder","Go8nTmfrQd8"],
["Black Panther: Wakanda Forever",2022,"Black Panther: Wakanda Forever","RlOB3UALvrQ"],
["Ant-Man and the Wasp: Quantumania",2023,"Ant-Man and the Wasp: Quantumania","ZlNFpri-Y40"],
["Guardians of the Galaxy Vol. 3",2023,"Guardians of the Galaxy Vol. 3","YUTXH-K8BRA"],
["The Marvels",2023,"The Marvels (film)","wS_qbDztgVY"],
["Deadpool & Wolverine",2024,"Deadpool & Wolverine","uJMCNJP2ipI"],
["Captain America: Brave New World",2025,"Captain America: Brave New World","1pHDWnXmK7Y"],
["Thunderbolts*",2025,"Thunderbolts (film)","v-94Snw-H4o"],
["The Fantastic Four: First Steps",2025,"The Fantastic Four: First Steps","pAsmrKyMqaA"],
["Spider-Man: Brand New Day",2026,"Spider-Man: Brand New Day","8TZMtslA3UY"],
["Avengers: Doomsday",2026,"Avengers: Doomsday"]
];
window.films=films;
const grid=document.querySelector('#movie-grid'),search=document.querySelector('#search'),count=document.querySelector('#movie-count');
window.localPosters={"Iron Man":"Iron_Man_poster.jpg","The Incredible Hulk":"The_Incredible_Hulk_(film)_poster.jpg","Iron Man 2":"Iron_Man_2_poster.jpg","Thor":"Thor_(film)_poster.jpg","Captain America: The First Avenger":"Captain_America_The_First_Avenger_poster.jpg","The Avengers":"The_Avengers_(2012_film)_poster.jpg","Iron Man 3":"Iron_Man_3_poster.jpg","Captain America: The Winter Soldier":"Captain_America_The_Winter_Soldier_poster.jpg","Guardians of the Galaxy":"Guardians_of_the_Galaxy_(film)_poster.jpg","Avengers: Age of Ultron":"Avengers_Age_of_Ultron_poster.jpg","Ant-Man":"Ant-Man_(film)_poster.jpg","Captain America: Civil War":"Captain_America_Civil_War_poster.jpg","Doctor Strange":"Doctor_Strange_(2016_film)_poster.jpg","Guardians of the Galaxy Vol. 2":"Guardians_of_the_Galaxy_Vol._2_poster.jpg","Spider-Man: Homecoming":"Spider-Man_Homecoming_poster.jpg","Thor: Ragnarok":"Thor_Ragnarok_poster.jpg","Black Panther":"Black_Panther_(film)_poster.jpg","Avengers: Infinity War":"Avengers_Infinity_War_poster.jpg","Ant-Man and the Wasp":"Ant-Man_and_the_Wasp_poster.jpg","Captain Marvel":"Captain_Marvel_(film)_poster.jpg","Avengers: Endgame":"Avengers_Endgame_poster.jpg","Spider-Man: Far From Home":"Spider-Man_Far_From_Home_poster.jpg","Black Widow":"Black_Widow_(2021_film)_poster.jpg","Shang-Chi and the Legend of the Ten Rings":"Shang-Chi_and_the_Legend_of_the_Ten_Rings_poster.jpeg","Eternals":"Eternals_(film)_poster.jpeg","Spider-Man: No Way Home":"Spider-Man_No_Way_Home_The_More_Fun_Stuff_Version_poster.jpeg","Doctor Strange in the Multiverse of Madness":"Doctor_Strange_in_the_Multiverse_of_Madness_poster.jpg","Thor: Love and Thunder":"Thor_Love_and_Thunder_poster.jpeg","Black Panther: Wakanda Forever":"Black_Panther_Wakanda_Forever_poster.jpg","Ant-Man and the Wasp: Quantumania":"Ant-Man_and_the_Wasp_Quantumania_poster.jpg","Guardians of the Galaxy Vol. 3":"Guardians_of_the_Galaxy_Vol._3_poster.jpg","The Marvels":"The_Marvels_poster.jpg","Deadpool & Wolverine":"Deadpool_&_Wolverine_poster.jpg","Captain America: Brave New World":"Captain_America_Brave_New_World_poster.jpg","Thunderbolts*":"Thunderbolts__poster.jpg","The Fantastic Four: First Steps":"The_Fantastic_Four_First_Steps_poster.jpg","Spider-Man: Brand New Day":"Spider-Man_Brand_New_Day_poster.jpg","Avengers: Doomsday":"Avengers_Doomsday_poster.jpg"};
function render(list){
 if(!grid)return;
 grid.innerHTML='';count.textContent=list.length+' FILM'+(list.length===1?'':'S');
 list.forEach(([title,year,wikiTitle,videoId])=>{
  const card=document.createElement('article');card.className='movie-card';
  const detail='movie.html?movie='+encodeURIComponent(title);
  const posterLink=document.createElement('a');posterLink.className='movie-card-link';posterLink.href=detail;posterLink.setAttribute('aria-label','Open details for '+title);
  const poster=document.createElement('div');poster.className='poster-wrap';
  const fallback=document.createElement('div');fallback.className='poster-fallback';fallback.textContent=title.toUpperCase();poster.append(fallback);
  const posterFile=(window.localPosters||{})[title];
  if(posterFile){const img=document.createElement('img');img.alt=title+' poster';img.loading='lazy';img.src=posterFile.startsWith('http')?posterFile:'img/'+posterFile;img.onerror=()=>{img.remove();};poster.append(img);fallback.style.display='none';}
  else if(title==='Thor: The Dark World'){fetch('https://en.wikipedia.org/api/rest_v1/page/summary/Thor:_The_Dark_World').then(r=>r.ok?r.json():Promise.reject()).then(data=>{if(data.thumbnail?.source){const img=document.createElement('img');img.alt=title+' poster';img.loading='lazy';img.src=data.thumbnail.source;img.onerror=()=>img.remove();poster.append(img);fallback.style.display='none';}}).catch(()=>{});}
  posterLink.append(poster);
  const info=document.createElement('div');info.className='movie-info';
  const yr=document.createElement('div');yr.className='movie-year';yr.textContent=year;
  const h=document.createElement('h3');h.textContent=title;
  const more=document.createElement('span');more.className='detail-prompt';more.textContent='VIEW MOVIE DETAILS →';
  const titleLink=document.createElement('a');titleLink.href=detail;titleLink.className='movie-title-link';titleLink.append(h,more);
  info.append(yr,titleLink);
  if(videoId){const note=document.createElement('p');note.className='card-trailer-note';note.textContent='Trailer on movie page';info.append(note);}
  else {const note=document.createElement('p');note.className='card-trailer-note';note.textContent='Trailer link on movie page';info.append(note);}
  card.append(posterLink,info);grid.append(card);
 });
}
if(search)search.addEventListener('input',()=>{const q=search.value.toLowerCase().trim();render(films.filter(([title,year])=>title.toLowerCase().includes(q)||String(year).includes(q)));});
if(grid)render(films);