/* The one gallery. Every place that shows a house (the big picture, the row of models and the building stages on /ghar,
   the folders on /namuna) reads this list, so a house added, renamed or taken out here changes everywhere.
   What follows the "=" is plain JSON, so that an upload page can rewrite it later.
   houses: id, name, en, group (p better finished, s plain, o other designs: looks only, never the rate).
     A house with only an id has our own pictures (ghar-img/<id>-...) and a 3D model (ghar-3d/<id>-...).
     An uploaded one has "photo": "gallery/x.webp" and, if there is one, "video": "gallery/x.mp4";
     "like": "<id>" says whose building stages stand in for it (without it: the plain house).
   sites: Prerak's own sites. running, done, signed: lists of {name, en, photo, video}. An empty folder is not shown to visitors. */
window.EP_GALLERY={
 "houses":[
  {"id": "prerak", "name": "आर्क मोहडा", "en": "Arched front", "group": "p"},
  {"id": "stoneb", "name": "ढुङ्गा र इँटा", "en": "Stone and brick", "group": "p"},
  {"id": "towerb", "name": "इँटाको भर्याङ", "en": "Brick stair tower", "group": "p"},
  {"id": "jaali", "name": "माटोको जाली", "en": "Clay screen", "group": "p"},
  {"id": "frameb", "name": "सेतो फ्रेम", "en": "White frame", "group": "p"},
  {"id": "slopet", "name": "टायल छाना", "en": "Tiled roof", "group": "p"},
  {"id": "roundb", "name": "गोलो बार्दली", "en": "Round balcony", "group": "p"},
  {"id": "porch", "name": "पोखरेली ढुङ्गा", "en": "Pokhara stone", "group": "p"},
  {"id": "sada", "name": "सादा घर", "en": "Plain house", "group": "s"},
  {"id": "pasal", "name": "तल पसल", "en": "Shop below", "group": "s"},
  {"id": "dachib", "name": "इँटाको घर", "en": "Brick house", "group": "s"},
  {"id": "narrow", "name": "सानो घडेरी", "en": "Small plot", "group": "s"},
  {"id": "rang", "name": "ढुङ्गा मोहडा", "en": "Stone front", "group": "s"},
  {"id": "jasta", "name": "जस्ता छाना", "en": "Metal roof", "group": "s"},
  {"id": "curve", "name": "गोलो आर्क", "en": "Round arches", "group": "o"},
  {"id": "box", "name": "बक्स घर", "en": "Box house", "group": "o"},
  {"id": "corner", "name": "गोलो कुना", "en": "Round corner", "group": "o"},
  {"id": "louver", "name": "काठको जाली", "en": "Wood louvres", "group": "o"},
  {"id": "open", "name": "खुला बार्दली", "en": "Open balcony", "group": "o"},
  {"id": "slope", "name": "भिरालो छाना", "en": "Sloping roof", "group": "o"},
  {"id": "terrace", "name": "छत बगैँचा", "en": "Roof garden", "group": "o"},
  {"id": "shutter", "name": "सहरी पसल घर", "en": "Town shop house", "group": "o"},
  {"id": "newa", "name": "नेवारी इँटा", "en": "Newari brick", "group": "o"},
  {"id": "classic", "name": "क्लासिक खम्बा", "en": "Classic columns", "group": "o"}
 ],
 "sites":{"running":[],"done":[],"signed":[]}
};
