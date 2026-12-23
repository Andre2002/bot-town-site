// 2x town PLACEHOLDER layout: the single building list. Swap art by changing the `img` line only.
// Data is strict JSON between the markers so tools/checks/layout2x.py can parse it.
// Lots (kind "lot") are reserved empty plots: no art, no door.
window.TOWN2X = /*JSON*/{
 "canvas": {
  "w": 3600,
  "h": 2556,
  "right_ext": 400
 },
 "SPRITE": {
  "h": 98,
  "w": 48
 },
 "PATH_MIN": 96,
 "APRON": 160,
 "spawn": {
  "x": 1600,
  "y": 1129
 },
 "districts": [
  {
   "id": "residential",
   "label": "Residential",
   "x": 0,
   "y": 64,
   "w": 1114,
   "h": 998
  },
  {
   "id": "civic",
   "label": "Civic: hall + square",
   "x": 1114,
   "y": 0,
   "w": 990,
   "h": 1414
  },
  {
   "id": "tbd",
   "label": "TBD (open lot)",
   "x": 2106,
   "y": 0,
   "w": 756,
   "h": 748
  },
  {
   "id": "pub",
   "label": "Pub",
   "x": 2190,
   "y": 844,
   "w": 680,
   "h": 570
  },
  {
   "id": "teleport",
   "label": "Teleport",
   "x": 2862,
   "y": 0,
   "w": 738,
   "h": 748
  },
  {
   "id": "library",
   "label": "Library",
   "x": 1632,
   "y": 1414,
   "w": 900,
   "h": 486
  },
  {
   "id": "park",
   "label": "Park",
   "x": 0,
   "y": 1078,
   "w": 1114,
   "h": 512
  },
  {
   "id": "working",
   "label": "Works quarter",
   "x": 0,
   "y": 1928,
   "w": 3600,
   "h": 628
  }
 ],
 "square": {
  "x": 1136,
  "y": 844,
  "w": 928,
  "h": 570
 },
 "streets": [
  {
   "id": "high_street",
   "x": 1018,
   "y": 748,
   "w": 2582,
   "h": 96
  },
  {
   "id": "oak_lane",
   "x": 0,
   "y": 523,
   "w": 1018,
   "h": 96
  },
  {
   "id": "ivy_lane",
   "x": 0,
   "y": 966,
   "w": 1018,
   "h": 96
  },
  {
   "id": "pub_yard",
   "x": 2064,
   "y": 1318,
   "w": 1536,
   "h": 96
  },
  {
   "id": "library_walk",
   "x": 1632,
   "y": 1900,
   "w": 888,
   "h": 96
  },
  {
   "id": "works_road",
   "x": 0,
   "y": 2428,
   "w": 3600,
   "h": 96
  }
 ],
 "spokes": [
  {
   "id": "res_lane",
   "x": 1018,
   "y": 523,
   "w": 96,
   "h": 539
  },
  {
   "id": "main_street",
   "x": 1536,
   "y": 1414,
   "w": 96,
   "h": 1014
  },
  {
   "id": "teleport_path",
   "x": 2870,
   "y": 844,
   "w": 96,
   "h": 474
  }
 ],
 "buildings": [
  {
   "id": "oak",
   "label": "Oak",
   "kind": "building",
   "district": "residential",
   "img": "assets/town2x/oak_r17.png",
   "w": 407,
   "h": 331,
   "x": 75,
   "y": 192,
   "door": {
    "x": 172,
    "y": 205,
    "w": 62,
    "h": 107,
    "measured": "oak_r17 (407x331, Andre-locked Gemini cottage + hand-pasted iron ring, Dec 20 2026; blue roof, recoloured from one take): plank leaf under a light-oak arch x172-233, arch top y205, threshold y311; door point = bottom-centre (203,312)"
   },
   "status": "final-r17",
   "slot": {
    "x": 28,
    "y": 31,
    "w": 351,
    "h": 300
   },
   "ref": "Dec 20 2026 real-scale redo: one-storey cottage (cream plaster, light-oak frame), 407x331 bottom-centred on the old 429x347 lot; one Gemini take recoloured into 4 roofs (art/approved/cottage-exterior-locked-2026-12-20.png in project files)"
  },
  {
   "id": "ivy",
   "label": "Ivy",
   "kind": "building",
   "district": "residential",
   "img": "assets/town2x/ivy_r17.png",
   "w": 407,
   "h": 331,
   "x": 600,
   "y": 192,
   "door": {
    "x": 172,
    "y": 205,
    "w": 62,
    "h": 107,
    "measured": "ivy_r17 (407x331, Andre-locked Gemini cottage + hand-pasted iron ring, Dec 20 2026; teal-slate roof, recoloured from one take): plank leaf under a light-oak arch x172-233, arch top y205, threshold y311; door point = bottom-centre (203,312)"
   },
   "status": "final-r17",
   "slot": {
    "x": 28,
    "y": 31,
    "w": 351,
    "h": 300
   },
   "ref": "Dec 20 2026 real-scale redo: one-storey cottage (cream plaster, light-oak frame), 407x331 bottom-centred on the old 429x347 lot; one Gemini take recoloured into 4 roofs (art/approved/cottage-exterior-locked-2026-12-20.png in project files)"
  },
  {
   "id": "birch",
   "label": "Birch",
   "kind": "building",
   "district": "residential",
   "img": "assets/town2x/birch_r17.png",
   "w": 407,
   "h": 331,
   "x": 75,
   "y": 635,
   "door": {
    "x": 172,
    "y": 205,
    "w": 62,
    "h": 107,
    "measured": "birch_r17 (407x331, Andre-locked Gemini cottage + hand-pasted iron ring, Dec 20 2026; green roof, recoloured from one take): plank leaf under a light-oak arch x172-233, arch top y205, threshold y311; door point = bottom-centre (203,312)"
   },
   "status": "final-r17",
   "slot": {
    "x": 28,
    "y": 31,
    "w": 351,
    "h": 300
   },
   "ref": "Dec 20 2026 real-scale redo: one-storey cottage (cream plaster, light-oak frame), 407x331 bottom-centred on the old 429x347 lot; one Gemini take recoloured into 4 roofs (art/approved/cottage-exterior-locked-2026-12-20.png in project files)"
  },
  {
   "id": "fern",
   "label": "Fern",
   "kind": "building",
   "district": "residential",
   "img": "assets/town2x/fern_r17.png",
   "w": 407,
   "h": 331,
   "x": 600,
   "y": 635,
   "door": {
    "x": 172,
    "y": 205,
    "w": 62,
    "h": 107,
    "measured": "fern_r17 (407x331, Andre-locked Gemini cottage + hand-pasted iron ring, Dec 20 2026; plum roof, recoloured from one take): plank leaf under a light-oak arch x172-233, arch top y205, threshold y311; door point = bottom-centre (203,312)"
   },
   "status": "final-r17",
   "slot": {
    "x": 28,
    "y": 31,
    "w": 351,
    "h": 300
   },
   "ref": "Dec 20 2026 real-scale redo: one-storey cottage (cream plaster, light-oak frame), 407x331 bottom-centred on the old 429x347 lot; one Gemini take recoloured into 4 roofs (art/approved/cottage-exterior-locked-2026-12-20.png in project files)"
  },
  {
   "id": "park",
   "label": "Park",
   "kind": "lot",
   "status": "park",
   "img": null,
   "w": 954,
   "h": 480,
   "x": 64,
   "y": 1094,
   "district": "park"
  },
  {
   "id": "hall",
   "label": "Hall",
   "kind": "building",
   "district": "civic",
   "img": "assets/town2x/hall_r22.png",
   "w": 981,
   "h": 729,
   "x": 1114,
   "y": 19,
   "door": {
    "x": 444,
    "y": 524,
    "w": 92,
    "h": 138,
    "double": true,
    "measured": "hall_r21 (hall_r20 x1.08 = 853x634, Dec 18 2026 real-scale pass so the hall is the clear landmark): arched double door x386-466, arch top y456, threshold y575; door point = bottom-centre (426,576) = town (1600,626), on top of the front steps",
    "grand": true
   },
   "status": "final-r21"
  },
  {
   "id": "tbd",
   "label": "Bank",
   "kind": "building",
   "district": "tbd",
   "img": "assets/town2x/bank_r3.png",
   "w": 616,
   "h": 380,
   "x": 2212,
   "y": 368,
   "door": {
    "x": 247,
    "y": 248,
    "w": 123,
    "h": 116,
    "double": true,
    "measured": "bank_r3 (Andre-locked one-storey bank, Dec 22 2026, fitted 616x380): arched double door with its dark posts x247-369, arch top y248, threshold y363; brass hinges and rings inside the leaves toned down one step so the opening measures as one; door point = bottom-centre (308,364)"
   },
   "status": "final-r3"
  },
  {
   "id": "pub",
   "label": "Pub",
   "kind": "building",
   "district": "pub",
   "img": "assets/town2x/pub_r19.png",
   "w": 617,
   "h": 462,
   "x": 2236,
   "y": 856,
   "door": {
    "x": 236,
    "y": 328,
    "w": 80,
    "h": 110,
    "measured": "pub_r18 (Andre-locked 2-storey inn, Dec 19 2026, fitted 593x444 so the door is 106 tall): plank door under the INN board x227-302, top y315, threshold y420; door point = bottom-centre (265,421) = town (2501,1227), on Pub Yard"
   },
   "status": "final-r18"
  },
  {
   "id": "teleport",
   "label": "Teleport hill",
   "kind": "lot",
   "district": "teleport",
   "img": "assets/town2x/teleport_hill_r5.png",
   "w": 738,
   "h": 748,
   "x": 2862,
   "y": 0,
   "status": "art",
   "ref": "Andre-locked Dec 23 2026 (art/approved/teleport-hillside-locked-2026-12-23.png in the project files): grassy hillside that runs off the top and right edges, no outline; rocks only beside the path and at the foot. Built from his Dec 16 Gemini take. The path (65px at its narrowest) meets High Street at x~3150",
   "terrain": true
  },
  {
   "id": "hill_woods",
   "label": "Hill woods",
   "kind": "lot",
   "district": "tbd",
   "img": "assets/town2x/hill_woods_r1.png",
   "w": 756,
   "h": 312,
   "x": 2106,
   "y": 0,
   "status": "art",
   "terrain": true,
   "ref": "the pines behind the bank, one picture with teleport_hill_r5; ground, not a place"
  },
  {
   "id": "library",
   "label": "Library",
   "kind": "building",
   "district": "library",
   "img": "assets/town2x/library_r32.png",
   "w": 869,
   "h": 486,
   "x": 1632,
   "y": 1414,
   "door": {
    "x": 402,
    "y": 321,
    "w": 86,
    "h": 134,
    "measured": "library_r31 (Andre-locked Gemini take, Dec 18 2026, fitted 695x389 so the door is 107 tall): arched door x321-398, top y257, threshold y363; door point = bottom-centre (360,364)",
    "grand": true
   },
   "status": "final-r31"
  },
  {
   "id": "mage_shop",
   "label": "Mage shop",
   "kind": "building",
   "district": "working",
   "img": "assets/town2x/mage_r3.png",
   "w": 468,
   "h": 351,
   "x": 64,
   "y": 2077,
   "door": {
    "x": 113,
    "y": 220,
    "w": 66,
    "h": 110,
    "measured": "mage_r3 (Andre-approved fresh mage shop at cottage height, Dec 22 2026, fitted 468x351 at scale 0.442; 4 palette slots kept for the green and blue potions; turret arch openings filled dark): door on the LEFT, arched plank door with a small window x113-178, arch top y220, threshold y329; door point = bottom-centre (145,330)"
   },
   "status": "final-r3"
  },
  {
   "id": "lab",
   "label": "Lab",
   "kind": "building",
   "district": "working",
   "img": "assets/town2x/lab_r21.png",
   "w": 588,
   "h": 400,
   "x": 630,
   "y": 2028,
   "door": {
    "x": 202,
    "y": 276,
    "w": 77,
    "h": 109,
    "measured": "lab_r21 (Andre-locked one-storey lab, Dec 22 2026, fitted 588x400 at scale 0.555): arched plank door under the potion sign x202-278, arch top y276, threshold y384; iron hinges and lanterns recoloured to two iron greys (the 24-colour fit had turned them green); door point = bottom-centre (240,385)"
   },
   "status": "final-r21"
  },
  {
   "id": "workshop",
   "label": "Forge",
   "kind": "building",
   "district": "working",
   "img": "assets/town2x/forge_r1.png",
   "w": 666,
   "h": 432,
   "x": 1640,
   "y": 1996,
   "door": {
    "x": 297,
    "y": 311,
    "w": 64,
    "h": 109,
    "measured": "forge_r1 (666x432, Andre-locked Gemini take, Dec 16 2026, scale 0.58): arched door x297-360, arch top y311, threshold y419; door point = bottom-centre (329,420) = town (1969,2228)"
   },
   "status": "final-r1"
  },
  {
   "id": "spare_w1",
   "label": "Design Shop",
   "kind": "building",
   "district": "working",
   "img": "assets/town2x/designshop_r6.png",
   "w": 545,
   "h": 379,
   "x": 2456,
   "y": 2043,
   "door": {
    "x": 275,
    "y": 255,
    "w": 62,
    "h": 106,
    "measured": "designshop_r5 (545x432, Andre-locked fashion boutique, Dec 20 2026; one topiary moved left of the door by hand; light plank highlights inside the leaf recoloured to the plank tone so the opening measures as one): arched plank door x275-336, top y308, threshold y413; door point = bottom-centre (306,414) = town (2762,2216)"
   },
   "status": "final-r5"
  }
 ],
 "viewport": {
  "x": 0,
  "y": 0,
  "w": 3200,
  "h": 1800,
  "zoom": 0.6,
  "assumption": "1920x1080 screen, camera zoom 0.6 -> 3200x1800 world px; the canvas is 3600 wide since Dec 17 2026 (teleport hill corner), the play camera scrolls"
 },
 "PATH_MAX": 128,
 "plaza": {
  "id": "teleport_plaza",
  "label": "Teleport plaza",
  "x": 2862,
  "y": 0,
  "w": 738,
  "h": 748,
  "note": "the hillside corner: from the top edge down to High Street, out to the canvas edge; the teleport hill fills it"
 },
 "patios": [
  {
   "id": "board_spot",
   "label": "Town board spot",
   "x": 2066,
   "y": 994,
   "w": 145,
   "h": 190,
   "for": "square",
   "note": "reserved walkable spot for the task board, just east of the square"
  }
 ]
}/*END*/;
if (typeof module !== 'undefined') module.exports = window.TOWN2X;
