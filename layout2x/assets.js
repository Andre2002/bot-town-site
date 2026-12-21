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
    "y": 128,
    "w": 407,
    "h": 331
   },
   "door": {
    "x": 278,
    "y": 440
   },
   "anchor": {
    "x": 278,
    "y": 459
   }
  },
  {
   "id": "ivy",
   "label": "Ivy",
   "kind": "building",
   "png": "assets/town2x/ivy_r17.png",
   "footprint": {
    "x": 600,
    "y": 128,
    "w": 407,
    "h": 331
   },
   "door": {
    "x": 803,
    "y": 440
   },
   "anchor": {
    "x": 803,
    "y": 459
   }
  },
  {
   "id": "birch",
   "label": "Birch",
   "kind": "building",
   "png": "assets/town2x/birch_r17.png",
   "footprint": {
    "x": 75,
    "y": 571,
    "w": 407,
    "h": 331
   },
   "door": {
    "x": 278,
    "y": 883
   },
   "anchor": {
    "x": 278,
    "y": 902
   }
  },
  {
   "id": "fern",
   "label": "Fern",
   "kind": "building",
   "png": "assets/town2x/fern_r17.png",
   "footprint": {
    "x": 600,
    "y": 571,
    "w": 407,
    "h": 331
   },
   "door": {
    "x": 803,
    "y": 883
   },
   "anchor": {
    "x": 803,
    "y": 902
   }
  },
  {
   "id": "park",
   "label": "Park",
   "kind": "lot",
   "png": "assets/town2x/slots/park.png",
   "footprint": {
    "x": 64,
    "y": 1030,
    "w": 954,
    "h": 480
   },
   "door": null,
   "anchor": {
    "x": 541,
    "y": 1510
   }
  },
  {
   "id": "hall",
   "label": "Hall",
   "kind": "building",
   "png": "assets/town2x/hall_r21.png",
   "footprint": {
    "x": 1174,
    "y": 50,
    "w": 853,
    "h": 634
   },
   "door": {
    "x": 1600,
    "y": 626
   },
   "anchor": {
    "x": 1600,
    "y": 684
   }
  },
  {
   "id": "tbd",
   "label": "Bank",
   "kind": "building",
   "png": "assets/town2x/bank_r2.png",
   "footprint": {
    "x": 2138,
    "y": 161,
    "w": 719,
    "h": 523
   },
   "door": {
    "x": 2498,
    "y": 684
   },
   "anchor": {
    "x": 2497,
    "y": 684
   }
  },
  {
   "id": "pub",
   "label": "Pub",
   "kind": "building",
   "png": "assets/town2x/pub_r18.png",
   "footprint": {
    "x": 2236,
    "y": 783,
    "w": 593,
    "h": 444
   },
   "door": {
    "x": 2501,
    "y": 1204
   },
   "anchor": {
    "x": 2532,
    "y": 1227
   }
  },
  {
   "id": "teleport",
   "label": "Teleport hill",
   "kind": "lot",
   "png": "assets/town2x/teleport_hill_r3.png",
   "footprint": {
    "x": 3040,
    "y": 85,
    "w": 459,
    "h": 599
   },
   "door": null,
   "anchor": {
    "x": 3269,
    "y": 684
   }
  },
  {
   "id": "library",
   "label": "Library",
   "kind": "building",
   "png": "assets/town2x/library_r31.png",
   "footprint": {
    "x": 1664,
    "y": 1323,
    "w": 695,
    "h": 389
   },
   "door": {
    "x": 2024,
    "y": 1687
   },
   "anchor": {
    "x": 2011,
    "y": 1712
   }
  },
  {
   "id": "mage_shop",
   "label": "Mage shop",
   "kind": "building",
   "png": "assets/town2x/mage_r2.png",
   "footprint": {
    "x": 64,
    "y": 1878,
    "w": 429,
    "h": 362
   },
   "door": {
    "x": 196,
    "y": 2205
   },
   "anchor": {
    "x": 278,
    "y": 2240
   }
  },
  {
   "id": "lab",
   "label": "Lab",
   "kind": "building",
   "png": "assets/town2x/lab_r20.png",
   "footprint": {
    "x": 589,
    "y": 1743,
    "w": 651,
    "h": 497
   },
   "door": {
    "x": 911,
    "y": 2227
   },
   "anchor": {
    "x": 914,
    "y": 2240
   }
  },
  {
   "id": "workshop",
   "label": "Forge",
   "kind": "building",
   "png": "assets/town2x/forge_r1.png",
   "footprint": {
    "x": 1640,
    "y": 1808,
    "w": 666,
    "h": 432
   },
   "door": {
    "x": 1969,
    "y": 2228
   },
   "anchor": {
    "x": 1973,
    "y": 2240
   }
  },
  {
   "id": "spare_w1",
   "label": "Design Shop",
   "kind": "building",
   "png": "assets/town2x/designshop_r5.png",
   "footprint": {
    "x": 2456,
    "y": 1802,
    "w": 545,
    "h": 432
   },
   "door": {
    "x": 2762,
    "y": 2216
   },
   "anchor": {
    "x": 2728,
    "y": 2234
   }
  },
  {
   "id": "board_spot",
   "label": "Town board",
   "kind": "prop",
   "png": "assets/town2x/props/board.png",
   "footprint": {
    "x": 2066,
    "y": 930,
    "w": 145,
    "h": 190
   },
   "door": null,
   "anchor": {
    "x": 2138,
    "y": 1120
   },
   "base": {
    "x": 2098,
    "y": 1096,
    "w": 80,
    "h": 24
   },
   "sortY": 1120
  },
  {
   "id": "lamp_sq_nw",
   "label": "Lamp",
   "kind": "prop",
   "png": "assets/town2x/props/lamp.png",
   "footprint": {
    "x": 1168,
    "y": 781,
    "w": 32,
    "h": 180
   },
   "base": {
    "x": 1172,
    "y": 945,
    "w": 24,
    "h": 16
   },
   "door": null,
   "anchor": {
    "x": 1184,
    "y": 961
   },
   "sortY": 961
  },
  {
   "id": "lamp_sq_ne",
   "label": "Lamp",
   "kind": "prop",
   "png": "assets/town2x/props/lamp.png",
   "footprint": {
    "x": 2000,
    "y": 781,
    "w": 32,
    "h": 180
   },
   "base": {
    "x": 2004,
    "y": 945,
    "w": 24,
    "h": 16
   },
   "door": null,
   "anchor": {
    "x": 2016,
    "y": 961
   },
   "sortY": 961
  },
  {
   "id": "lamp_high_e",
   "label": "Lamp",
   "kind": "prop",
   "png": "assets/town2x/props/lamp.png",
   "footprint": {
    "x": 2708,
    "y": 503,
    "w": 32,
    "h": 180
   },
   "base": {
    "x": 2712,
    "y": 667,
    "w": 24,
    "h": 16
   },
   "door": null,
   "anchor": {
    "x": 2724,
    "y": 683
   },
   "sortY": 683
  },
  {
   "id": "lamp_yard_w",
   "label": "Lamp",
   "kind": "prop",
   "png": "assets/town2x/props/lamp.png",
   "footprint": {
    "x": 2026,
    "y": 1047,
    "w": 32,
    "h": 180
   },
   "base": {
    "x": 2030,
    "y": 1211,
    "w": 24,
    "h": 16
   },
   "door": null,
   "anchor": {
    "x": 2042,
    "y": 1227
   },
   "sortY": 1227
  },
  {
   "id": "bench_square",
   "label": "Bench",
   "kind": "prop",
   "png": "assets/town2x/props/bench.png",
   "footprint": {
    "x": 1821,
    "y": 1206,
    "w": 110,
    "h": 80
   },
   "base": {
    "x": 1824,
    "y": 1266,
    "w": 104,
    "h": 20
   },
   "door": null,
   "anchor": {
    "x": 1876,
    "y": 1286
   },
   "sortY": 1286
  }
 ]
}
/*END*/;
