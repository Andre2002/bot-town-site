// GENERATED from assets.json by tools/checks/assets2x.py --write; edit assets.json, not this file.
window.TOWN_ASSETS = /*JSON*/
{
 "_note": "Art slots for the 2x layout. Drop a PNG at `png` (path relative to town/) and the page draws it at `footprint`; no code change. door = bottom-centre of the door rect (absolute); anchor = bottom-centre of footprint. After editing run: python3 tools/checks/assets2x.py --write (regenerates assets.js). Props (kind prop): footprint = full sprite box, base = the collision rect at the bottom of the sprite (props block only their base), anchor = bottom-centre, sortY = base bottom (= footprint bottom); the art is drawn behind the figure when the figure's feet are at or below sortY, in front of it otherwise. Checked by tools/checks/props2x.py.",
 "assets": [
  {
   "id": "oak",
   "label": "Oak",
   "kind": "building",
   "png": "assets/town2x/oak_r17.png",
   "footprint": {
    "x": 75,
    "y": 192,
    "w": 407,
    "h": 331
   },
   "door": {
    "x": 278,
    "y": 504
   },
   "anchor": {
    "x": 278,
    "y": 523
   }
  },
  {
   "id": "ivy",
   "label": "Ivy",
   "kind": "building",
   "png": "assets/town2x/ivy_r17.png",
   "footprint": {
    "x": 600,
    "y": 192,
    "w": 407,
    "h": 331
   },
   "door": {
    "x": 803,
    "y": 504
   },
   "anchor": {
    "x": 803,
    "y": 523
   }
  },
  {
   "id": "birch",
   "label": "Birch",
   "kind": "building",
   "png": "assets/town2x/birch_r17.png",
   "footprint": {
    "x": 75,
    "y": 635,
    "w": 407,
    "h": 331
   },
   "door": {
    "x": 278,
    "y": 947
   },
   "anchor": {
    "x": 278,
    "y": 966
   }
  },
  {
   "id": "fern",
   "label": "Fern",
   "kind": "building",
   "png": "assets/town2x/fern_r17.png",
   "footprint": {
    "x": 600,
    "y": 635,
    "w": 407,
    "h": 331
   },
   "door": {
    "x": 803,
    "y": 947
   },
   "anchor": {
    "x": 803,
    "y": 966
   }
  },
  {
   "id": "park",
   "label": "Park",
   "kind": "lot",
   "png": "assets/town2x/slots/park.png",
   "footprint": {
    "x": 64,
    "y": 1094,
    "w": 954,
    "h": 480
   },
   "door": null,
   "anchor": {
    "x": 541,
    "y": 1574
   }
  },
  {
   "id": "hall",
   "label": "Hall",
   "kind": "building",
   "png": "assets/town2x/hall_r22.png",
   "footprint": {
    "x": 1114,
    "y": 19,
    "w": 981,
    "h": 729
   },
   "door": {
    "x": 1604,
    "y": 681
   },
   "anchor": {
    "x": 1604,
    "y": 748
   }
  },
  {
   "id": "tbd",
   "label": "Bank",
   "kind": "building",
   "png": "assets/town2x/bank_r3.png",
   "footprint": {
    "x": 2212,
    "y": 368,
    "w": 616,
    "h": 380
   },
   "door": {
    "x": 2520,
    "y": 732
   },
   "anchor": {
    "x": 2520,
    "y": 748
   }
  },
  {
   "id": "pub",
   "label": "Pub",
   "kind": "building",
   "png": "assets/town2x/pub_r19.png",
   "footprint": {
    "x": 2236,
    "y": 856,
    "w": 617,
    "h": 462
   },
   "door": {
    "x": 2512,
    "y": 1294
   },
   "anchor": {
    "x": 2544,
    "y": 1318
   }
  },
  {
   "id": "teleport",
   "label": "Teleport hill",
   "kind": "lot",
   "png": "assets/town2x/teleport_hill_r5.png",
   "footprint": {
    "x": 2862,
    "y": 0,
    "w": 738,
    "h": 748
   },
   "door": null,
   "anchor": {
    "x": 3231,
    "y": 748
   }
  },
  {
   "id": "hill_woods",
   "label": "Hill woods",
   "kind": "lot",
   "png": "assets/town2x/hill_woods_r1.png",
   "footprint": {
    "x": 2106,
    "y": 0,
    "w": 756,
    "h": 312
   },
   "door": null,
   "anchor": {
    "x": 2484,
    "y": 312
   }
  },
  {
   "id": "library",
   "label": "Library",
   "kind": "building",
   "png": "assets/town2x/library_r32.png",
   "footprint": {
    "x": 1632,
    "y": 1414,
    "w": 869,
    "h": 486
   },
   "door": {
    "x": 2077,
    "y": 1869
   },
   "anchor": {
    "x": 2066,
    "y": 1900
   }
  },
  {
   "id": "mage_shop",
   "label": "Mage shop",
   "kind": "building",
   "png": "assets/town2x/mage_r3.png",
   "footprint": {
    "x": 64,
    "y": 2077,
    "w": 468,
    "h": 351
   },
   "door": {
    "x": 210,
    "y": 2407
   },
   "anchor": {
    "x": 298,
    "y": 2428
   }
  },
  {
   "id": "lab",
   "label": "Lab",
   "kind": "building",
   "png": "assets/town2x/lab_r21.png",
   "footprint": {
    "x": 630,
    "y": 2028,
    "w": 588,
    "h": 400
   },
   "door": {
    "x": 870,
    "y": 2413
   },
   "anchor": {
    "x": 924,
    "y": 2428
   }
  },
  {
   "id": "workshop",
   "label": "Forge",
   "kind": "building",
   "png": "assets/town2x/forge_r1.png",
   "footprint": {
    "x": 1640,
    "y": 1996,
    "w": 666,
    "h": 432
   },
   "door": {
    "x": 1969,
    "y": 2416
   },
   "anchor": {
    "x": 1973,
    "y": 2428
   }
  },
  {
   "id": "spare_w1",
   "label": "Design Shop",
   "kind": "building",
   "png": "assets/town2x/designshop_r6.png",
   "footprint": {
    "x": 2456,
    "y": 2043,
    "w": 545,
    "h": 379
   },
   "door": {
    "x": 2762,
    "y": 2404
   },
   "anchor": {
    "x": 2728,
    "y": 2422
   }
  },
  {
   "id": "board_spot",
   "label": "Town board",
   "kind": "prop",
   "png": "assets/town2x/props/board.png",
   "footprint": {
    "x": 2066,
    "y": 994,
    "w": 145,
    "h": 190
   },
   "door": null,
   "anchor": {
    "x": 2138,
    "y": 1184
   },
   "base": {
    "x": 2098,
    "y": 1160,
    "w": 80,
    "h": 24
   },
   "sortY": 1184
  },
  {
   "id": "lamp_sq_nw",
   "label": "Lamp",
   "kind": "prop",
   "png": "assets/town2x/props/lamp.png",
   "footprint": {
    "x": 1168,
    "y": 845,
    "w": 32,
    "h": 180
   },
   "base": {
    "x": 1172,
    "y": 1009,
    "w": 24,
    "h": 16
   },
   "door": null,
   "anchor": {
    "x": 1184,
    "y": 1025
   },
   "sortY": 1025
  },
  {
   "id": "lamp_sq_ne",
   "label": "Lamp",
   "kind": "prop",
   "png": "assets/town2x/props/lamp.png",
   "footprint": {
    "x": 2000,
    "y": 845,
    "w": 32,
    "h": 180
   },
   "base": {
    "x": 2004,
    "y": 1009,
    "w": 24,
    "h": 16
   },
   "door": null,
   "anchor": {
    "x": 2016,
    "y": 1025
   },
   "sortY": 1025
  },
  {
   "id": "lamp_high_e",
   "label": "Lamp",
   "kind": "prop",
   "png": "assets/town2x/props/lamp.png",
   "footprint": {
    "x": 2830,
    "y": 567,
    "w": 32,
    "h": 180
   },
   "base": {
    "x": 2834,
    "y": 731,
    "w": 24,
    "h": 16
   },
   "door": null,
   "anchor": {
    "x": 2846,
    "y": 747
   },
   "sortY": 747
  },
  {
   "id": "lamp_yard_w",
   "label": "Lamp",
   "kind": "prop",
   "png": "assets/town2x/props/lamp.png",
   "footprint": {
    "x": 2026,
    "y": 1138,
    "w": 32,
    "h": 180
   },
   "base": {
    "x": 2030,
    "y": 1302,
    "w": 24,
    "h": 16
   },
   "door": null,
   "anchor": {
    "x": 2042,
    "y": 1318
   },
   "sortY": 1318
  },
  {
   "id": "bench_square",
   "label": "Bench",
   "kind": "prop",
   "png": "assets/town2x/props/bench.png",
   "footprint": {
    "x": 1821,
    "y": 1297,
    "w": 110,
    "h": 80
   },
   "base": {
    "x": 1824,
    "y": 1357,
    "w": 104,
    "h": 20
   },
   "door": null,
   "anchor": {
    "x": 1876,
    "y": 1377
   },
   "sortY": 1377
  }
 ]
}
/*END*/;
