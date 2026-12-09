/* Static, project-relative image assets; audio is supplied by YouTube. */
(() => {
  'use strict';
  const tracks = [
    {id:'made-in-russia',youtubeId:'yTVPHSeexBg', artist:'Slaughter to Prevail', title:'Made in Russia', genre:'Deathcore', languages:'Russisch · Englisch', initials:'STP', mood:'Widerstand · Energie'},
    {id:'song-3',youtubeId:'kctFp-Zs7f0', artist:'BABYMETAL × Slaughter to Prevail', title:'Song 3', genre:'Kawaii Metal / Deathcore', languages:'Japanisch · Russisch · Englisch', initials:'3', mood:'Kontrast · Chaos'},
    {id:'somewhere-i-belong',youtubeId:'zsCD5XCu6CM', artist:'Linkin Park', title:'Somewhere I Belong', genre:'Nu Metal / Alternative Rock', languages:'Englisch', initials:'LP', mood:'Identität · Zugehörigkeit'},
    {id:'leanje',youtubeId:'_1oiuFgVVkc', artist:'LeanJe', title:'О боге на войне', subtitle:'Über Gott im Krieg', genre:'Hip-Hop / Dark Rap', languages:'Russisch', initials:'LJ', mood:'Krieg · Menschlichkeit'},
    {id:'attack-on-titan',youtubeId:'AjY0gSZjRts', artist:'Hiroyuki Sawano feat. Eliana', title:'Attack on Titan (WMId)', genre:'Orchestraler Anime-Soundtrack', languages:'Deutsch', initials:'AOT', mood:'Freiheit · Kampf'}
  ];
  const illustrations = {
    '02_broken_chain':'Zerbrochene Kette', '03_key':'Schlüssel', '05_mask':'Maske',
    '06_skull':'Totenkopf', '07_spray_can':'Sprühdose', '08_microphone':'Mikrofon',
    '09_rose_thorns':'Rose mit Dornen', '10_barbed_wire':'Stacheldraht',
    '11_toy_helicopter':'Spielzeughubschrauber', '12_teddy_bear':'Teddybär',
    '13_flower_ruins':'Blume in Ruinen', '14_candle':'Kerze', '15_eye':'Auge',
    'scout_corps_1024':'Flügel der Freiheit'
  };
  const backgrounds = Object.fromEntries(tracks.map(track => [track.id, `assets/backgrounds/${track.id}-background.webp`]));
  const motifs = Object.entries(illustrations).map(([id,label]) => ({key:id,label,url:`assets/illustrations/${id}.png`}));
  window.ProjectMedia = Object.freeze({tracks, backgrounds, motifs});
})();
