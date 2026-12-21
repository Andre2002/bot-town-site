// 2x town PLACEHOLDER layout: the single building list. Swap art by changing the `img` line only.
// Data is strict JSON between the markers so tools/checks/layout2x.py can parse it.
// Lots (kind "lot") are reserved empty plots: no art, no door.
window.TOWN2X = /*JSON*/{
 "canvas": {
  "w": 3600,
  "h": 2368,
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
  "y": 1051
 },
 "districts": [
  {
   "id": "residential",
   "label": "Residential",
   "x": 0,
   "y": 0,
   "w": 1114,
   "h": 998
  },
  {
   "id": "civic",
   "label": "Civic: hall + square",
   "x": 1114,
   "y": 0,
   "w": 990,
   "h": 1372
  },
  {
   "id": "tbd",
   "label": "TBD (open lot)",
   "x": 2106,
   "y": 96,
   "w": 784,
   "h": 588
  },
  {
   "id": "pub",
   "label": "Pub",
   "x": 2190,
   "y": 780,
   "w": 640,
   "h": 520
  },
  {
   "id": "teleport",
   "label": "Teleport",
   "x": 2890,
   "y": 0,
   "w": 710,
   "h": 684
  },
  {
   "id": "library",
   "label": "Library",
   "x": 1664,
   "y": 1323,
   "w": 695,
   "h": 417
  },
  {
   "id": "park",
   "label": "Park",
   "x": 0,
   "y": 1014,
   "w": 1114,
   "h": 512
  },
  {
   "id": "working",
   "label": "Works quarter",
   "x": 0,
   "y": 1740,
   "w": 3600,
   "h": 628
  }
 ],
 "square": {
  "x": 1136,
  "y": 780,
  "w": 928,
  "h": 543
 },
 "streets": [
  {
   "id": "high_street",
   "x": 1018,
   "y": 684,
   "w": 2582,
   "h": 96
  },
  {
   "id": "oak_lane",
   "x": 0,
   "y": 459,
   "w": 1018,
   "h": 96
  },
  {
   "id": "ivy_lane",
   "x": 0,
   "y": 902,
   "w": 1018,
   "h": 96
  },
  {
   "id": "pub_yard",
   "x": 2064,
   "y": 1227,
   "w": 1536,
   "h": 96
  },
  {
   "id": "library_walk",
   "x": 1632,
   "y": 1712,
   "w": 688,
   "h": 96
  },
  {
   "id": "works_road",
   "x": 0,
   "y": 2240,
   "w": 3600,
   "h": 96
  }
 ],
 "spokes": [
  {
   "id": "res_lane",
   "x": 1018,
   "y": 459,
   "w": 96,
   "h": 539
  },
  {
   "id": "main_street",
   "x": 1536,
   "y": 1323,
   "w": 96,
   "h": 917
  },
  {
   "id": "teleport_path",
   "x": 2830,
   "y": 780,
   "w": 96,
   "h": 447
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
   "y": 128,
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
   "y": 128,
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
   "y": 571,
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
   "y": 571,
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
   "y": 1030,
   "district": "park"
  },
  {
   "id": "hall",
   "label": "Hall",
   "kind": "building",
   "district": "civic",
   "img": "assets/town2x/hall_r21.png",
   "w": 853,
   "h": 634,
   "x": 1174,
   "y": 50,
   "door": {
    "x": 386,
    "y": 456,
    "w": 81,
    "h": 120,
    "double": true,
    "measured": "hall_r21 (hall_r20 x1.08 = 853x634, Dec 18 2026 real-scale pass so the hall is the clear landmark): arched double door x386-466, arch top y456, threshold y575; door point = bottom-centre (426,576) = town (1600,626), on top of the front steps"
   },
   "status": "final-r21"
  },
  {
   "id": "tbd",
   "label": "Bank",
   "kind": "building",
   "district": "tbd",
   "img": "assets/town2x/bank_r2.png",
   "w": 719,
   "h": 523,
   "x": 2138,
   "y": 161,
   "door": {
    "x": 302,
    "y": 413,
    "w": 116,
    "h": 110,
    "double": true,
    "measured": "bank_r2 (bank_r1 x0.92 = 719x523, Dec 18-20 2026 real-scale pass: smaller than the x1.08 hall; x0.92 is the smallest scale that keeps the door 106 tall for the 98px figure): double door with its dark posts x302-417, top y413, threshold y522; door point = bottom-centre (360,523) = town (2498,684), on High Street"
   },
   "status": "final-r2"
  },
  {
   "id": "pub",
   "label": "Pub",
   "kind": "building",
   "district": "pub",
   "img": "assets/town2x/pub_r18.png",
   "w": 593,
   "h": 444,
   "x": 2236,
   "y": 783,
   "door": {
    "x": 227,
    "y": 315,
    "w": 76,
    "h": 106,
    "measured": "pub_r18 (Andre-locked 2-storey inn, Dec 19 2026, fitted 593x444 so the door is 106 tall): plank door under the INN board x227-302, top y315, threshold y420; door point = bottom-centre (265,421) = town (2501,1227), on Pub Yard"
   },
   "status": "final-r18"
  },
  {
   "id": "teleport",
   "label": "Teleport hill",
   "kind": "lot",
   "district": "teleport",
   "img": "assets/town2x/teleport_hill_r3.png",
   "w": 459,
   "h": 599,
   "x": 3040,
   "y": 85,
   "status": "art",
   "ref": "Andre's locked Gemini take (Dec 16 2026, art/approved/teleport-hill-locked-2026-12-16.webp), outline rounded on the right and top by hand. Dec 17: about 2x bigger so bots can walk down it (path ~75px, wider than the 48px figure), moved to the open corner above High Street (the old block below was too short); r3: bare left slope trimmed and rounded, two pines and a fallen stone moved onto it, 12% shorter; the dirt path's foot meets High Street at x~3200"
  },
  {
   "id": "library",
   "label": "Library",
   "kind": "building",
   "district": "library",
   "img": "assets/town2x/library_r31.png",
   "w": 695,
   "h": 389,
   "x": 1664,
   "y": 1323,
   "door": {
    "x": 321,
    "y": 257,
    "w": 78,
    "h": 107,
    "measured": "library_r31 (Andre-locked Gemini take, Dec 18 2026, fitted 695x389 so the door is 107 tall): arched door x321-398, top y257, threshold y363; door point = bottom-centre (360,364)"
   },
   "status": "final-r31"
  },
  {
   "id": "mage_shop",
   "label": "Mage shop",
   "kind": "building",
   "district": "working",
   "img": "assets/town2x/mage_r2.png",
   "w": 429,
   "h": 362,
   "x": 64,
   "y": 1878,
   "door": {
    "x": 101,
    "y": 216,
    "w": 63,
    "h": 111,
    "measured": "mage_r2 (429x362): door on the LEFT; frame x101-163, arch top y216, threshold y326; door point = bottom-centre (132,327)"
   },
   "status": "final-r2"
  },
  {
   "id": "lab",
   "label": "Lab",
   "kind": "building",
   "district": "working",
   "img": "assets/town2x/lab_r20.png",
   "w": 651,
   "h": 497,
   "x": 589,
   "y": 1743,
   "door": {
    "x": 292,
    "y": 377,
    "w": 60,
    "h": 107,
    "measured": "lab_r20 (651x497, Andre-locked Gemini redo, Dec 16 2026): arched door opening x292-351, arch top y377, threshold y483; door point = bottom-centre (322,484) = town (911,2227)"
   },
   "status": "final-r20"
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
   "y": 1808,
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
   "img": "assets/town2x/designshop_r5.png",
   "w": 545,
   "h": 432,
   "x": 2456,
   "y": 1802,
   "door": {
    "x": 275,
    "y": 308,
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
  "x": 2890,
  "y": 0,
  "w": 710,
  "h": 684,
  "note": "the open corner right of the bank lot, from the top edge down to High Street, out to the canvas edge; the teleport hill sits on its bottom edge"
 },
 "patios": [
  {
   "id": "board_spot",
   "label": "Town board spot",
   "x": 2066,
   "y": 930,
   "w": 145,
   "h": 190,
   "for": "square",
   "note": "reserved walkable spot for the task board, just east of the square"
  }
 ]
}/*END*/;
if (typeof module !== 'undefined') module.exports = window.TOWN2X;
