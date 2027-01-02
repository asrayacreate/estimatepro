/* The one gallery. Every place that shows a house (the big picture, the row of models and the building stages on /ghar,
   the folders on /namuna) reads this list, so a house added, renamed or taken out here changes everywhere.
   What follows the "=" is plain JSON, so that an upload page can rewrite it later.
   houses: id, name, en, group (p better finished, s plain, o other designs: looks only, never the rate).
     A house with only an id has our own pictures (ghar-img/<id>-...) and a 3D model (ghar-3d/<id>-...).
     An uploaded one has "photo": "gallery/x.webp" and, if there is one, "video": "gallery/x.mp4";
     "like": "<id>" says whose building stages stand in for it (without it: the plain house).
     "added": when it was put here; the newest come first on the front page under "just added".
     "est": a worked estimate shown with the house on the front page: l, w (feet), f (storeys), brick (pieces), cement (bags),
       steel (kg), sand (cu.ft). Quantities only. No rate and no amount is kept in this file (owner, 1 Jan 2027).
   sites: Prerak's own sites. running, done, signed: lists of {name, en, photo, video}. An empty folder is not shown to visitors. */
window.EP_GALLERY={
 "houses":[
  {"id": "prerak", "name": "आर्क मोहडा", "en": "Arched front", "group": "p", "added": "2026-12-31T19:20"},
  {"id": "stoneb", "name": "ढुङ्गा र इँटा", "en": "Stone and brick", "group": "p", "added": "2026-12-31T19:20", "est": {"l": 36, "w": 24, "f": 2, "brick": 24100, "cement": 680, "steel": 4450, "sand": 2010}},
  {"id": "towerb", "name": "इँटाको भर्याङ", "en": "Brick stair tower", "group": "p", "added": "2026-12-31T19:20"},
  {"id": "jaali", "name": "माटोको जाली", "en": "Clay screen", "group": "p", "added": "2026-12-31T19:20"},
  {"id": "frameb", "name": "सेतो फ्रेम", "en": "White frame", "group": "p", "added": "2026-12-31T19:20"},
  {"id": "slopet", "name": "टायल छाना", "en": "Tiled roof", "group": "p", "added": "2026-12-31T19:20"},
  {"id": "roundb", "name": "गोलो बार्दली", "en": "Round balcony", "group": "p", "added": "2026-12-31T19:20"},
  {"id": "porch", "name": "पोखरेली ढुङ्गा", "en": "Pokhara stone", "group": "p", "added": "2026-12-31T19:20"},
  {"id": "sada", "name": "सादा घर", "en": "Plain house", "group": "s", "added": "2026-12-31T19:20", "est": {"l": 30, "w": 20, "f": 1, "brick": 10400, "cement": 310, "steel": 2000, "sand": 890}},
  {"id": "pasal", "name": "तल पसल", "en": "Shop below", "group": "s", "added": "2026-12-31T19:20", "est": {"l": 30, "w": 20, "f": 2, "brick": 19200, "cement": 560, "steel": 3750, "sand": 1630}},
  {"id": "dachib", "name": "इँटाको घर", "en": "Brick house", "group": "s", "added": "2026-12-31T19:20"},
  {"id": "narrow", "name": "सानो घडेरी", "en": "Small plot", "group": "s", "added": "2026-12-31T19:20"},
  {"id": "rang", "name": "ढुङ्गा मोहडा", "en": "Stone front", "group": "s", "added": "2026-12-31T19:20", "est": {"l": 36, "w": 24, "f": 1, "brick": 13000, "cement": 380, "steel": 2350, "sand": 1110}},
  {"id": "jasta", "name": "जस्ता छाना", "en": "Metal roof", "group": "s", "added": "2026-12-31T19:20"},
  {"id": "curve", "name": "गोलो आर्क", "en": "Round arches", "group": "o", "added": "2026-12-31T17:51"},
  {"id": "box", "name": "बक्स घर", "en": "Box house", "group": "o", "added": "2026-12-31T17:51"},
  {"id": "corner", "name": "गोलो कुना", "en": "Round corner", "group": "o", "added": "2026-12-31T17:51"},
  {"id": "louver", "name": "काठको जाली", "en": "Wood louvres", "group": "o", "added": "2026-12-31T17:51"},
  {"id": "open", "name": "खुला बार्दली", "en": "Open balcony", "group": "o", "added": "2026-12-31T17:51"},
  {"id": "slope", "name": "भिरालो छाना", "en": "Sloping roof", "group": "o", "added": "2026-12-31T17:51"},
  {"id": "terrace", "name": "छत बगैँचा", "en": "Roof garden", "group": "o", "added": "2026-12-31T17:51"},
  {"id": "shutter", "name": "सहरी पसल घर", "en": "Town shop house", "group": "o", "added": "2026-12-31T17:51"},
  {"id": "newa", "name": "नेवारी इँटा", "en": "Newari brick", "group": "o", "added": "2026-12-31T17:51"},
  {"id": "classic", "name": "क्लासिक खम्बा", "en": "Classic columns", "group": "o", "added": "2026-12-31T17:51"}
 ],
 "sites":{"running":[],"done":[],"signed":[]}
};
