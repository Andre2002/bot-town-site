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
  "y": 1060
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
   "w": 620,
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
   "y": 1340,
   "w": 656,
   "h": 400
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
  "h": 560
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
   "y": 1236,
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
   "y": 1340,
   "w": 96,
   "h": 900
  },
  {
   "id": "teleport_path",
   "x": 2796,
   "y": 780,
   "w": 96,
   "h": 456
  }
 ],
 "buildings": [
  {
   "id": "oak",
   "label": "Oak",
   "kind": "building",
   "district": "residential",
   "img": "assets/town2x/oak_r16l.png",
   "w": 429,
   "h": 346,
   "x": 64,
   "y": 113,
   "door": {
    "x": 185,
    "y": 236,
    "w": 60,
    "h": 110
   },
   "status": "accepted-candidate",
   "slot": {
    "x": 38,
    "y": 46,
    "w": 352,
    "h": 300
   }
  },
  {
   "id": "ivy",
   "label": "Ivy",
   "kind": "building",
   "district": "residential",
   "img": "assets/town2x/ivy_r16e.png",
   "w": 429,
   "h": 347,
   "x": 589,
   "y": 112,
   "door": {
    "x": 185,
    "y": 237,
    "w": 60,
    "h": 110
   },
   "status": "accepted-candidate",
   "slot": {
    "x": 38,
    "y": 47,
    "w": 352,
    "h": 300
   }
  },
  {
   "id": "birch",
   "label": "Birch",
   "kind": "building",
   "district": "residential",
   "img": "assets/town2x/birch_r16d.png",
   "w": 429,
   "h": 347,
   "x": 64,
   "y": 555,
   "door": {
    "x": 185,
    "y": 237,
    "w": 60,
    "h": 110
   },
   "status": "accepted-candidate",
   "slot": {
    "x": 38,
    "y": 47,
    "w": 352,
    "h": 300
   }
  },
  {
   "id": "fern",
   "label": "Fern",
   "kind": "building",
   "district": "residential",
   "img": "assets/town2x/fern_r16f.png",
   "w": 429,
   "h": 347,
   "x": 589,
   "y": 555,
   "door": {
    "x": 185,
    "y": 237,
    "w": 60,
    "h": 110
   },
   "status": "accepted-candidate",
   "slot": {
    "x": 38,
    "y": 47,
    "w": 352,
    "h": 300
   }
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
   "img": "assets/town2x/hall_r20.png",
   "w": 790,
   "h": 587,
   "x": 1205,
   "y": 97,
   "door": {
    "x": 357,
    "y": 422,
    "w": 78,
    "h": 111,
    "measured": "hall_r20 (790x587, Andre-locked Gemini redo, Dec 16 2026): arched double door x357-434, arch top y422, threshold y532; door point = bottom-centre (395,533) = town (1600,630), on top of the front steps"
   },
   "status": "final-r20"
  },
  {
   "id": "tbd",
   "label": "Bank",
   "kind": "building",
   "district": "tbd",
   "img": "assets/town2x/bank_r1.png",
   "w": 782,
   "h": 568,
   "x": 2107,
   "y": 116,
   "door": {
    "x": 329,
    "y": 453,
    "w": 125,
    "h": 115,
    "double": true,
    "measured": "bank_r1 (782x568, Andre-locked Gemini take, Dec 17 2026): double door with its dark posts x329-453 (leaves x345-438), top y453, runs to the art's bottom row y567; door point = bottom-centre (391,568) = town (2498,684), on High Street"
   },
   "status": "final-r1"
  },
  {
   "id": "pub",
   "label": "Pub",
   "kind": "building",
   "district": "pub",
   "img": "assets/town2x/pub_r17e.png",
   "w": 560,
   "h": 390,
   "x": 2236,
   "y": 782,
   "door": {
    "x": 250,
    "y": 240,
    "w": 60,
    "h": 110,
    "dx": 0,
    "dy": -40,
    "measured": "pub_r17e: outer casing x229-331, lintel top y226; leaf x237-323, top y241, threshold y350 (opening 109 tall); centre x280"
   },
   "status": "locked"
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
   "img": "assets/town2x/library_r30.png",
   "w": 594,
   "h": 364,
   "x": 1696,
   "y": 1348,
   "door": {
    "x": 439,
    "y": 204,
    "w": 78,
    "h": 123,
    "measured": "library_r29 (594x364): door frame x439-516, arch top y204, leaf x442-516, threshold (last leaf row) y326; door point = bottom-centre (478,327)"
   },
   "status": "final-r29"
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
   "img": "assets/town2x/designshop_r4.png",
   "w": 484,
   "h": 363,
   "x": 2402,
   "y": 1871,
   "door": {
    "x": 238,
    "y": 244,
    "w": 75,
    "h": 118,
    "measured": "designshop_r4 (484x363, Andre-locked Gemini take, Dec 16 2026): door frame x238-312, lintel y244, threshold y361; door point = bottom-centre (275,362) = town (2580,2233), 4 px right of r3d to keep the 96 px gap to the workshop; lot moved to x2400 (Dec 17) to make room for the forge"
   },
   "status": "final-r4"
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
   "id": "pub_patio",
   "label": "Pub patio",
   "x": 2416,
   "y": 1172,
   "w": 200,
   "h": 64,
   "for": "pub",
   "note": "walkable patio between the pub door and Pub Yard"
  },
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
