// FS T-C prompt compiler candidate v0.1; pure planning only, no provider calls.
// Owner layer contract: obvious ground-level descriptors cannot be object footprints.
// Conservative text guard, not a universal semantic/visual classifier.
export function groundOnlyKind(kind){
 const k=kind.toLowerCase().trim().replace(/[-_]+/g," ").replace(/\s+/g," ");
 return /^(?:(?:flat|low|short|ground level|walkable|scattered|fallen|small|wild|surface) )*(?:grass(?: tufts?| patch(?:es)?| clumps?)?|wildflowers?|flowers?(?: patch(?:es)?| beds?)?|moss(?: patch(?:es)?)?|fallen leaves|leaf litter|pebbles?|floor(?: markings?)?|rugs?|carpets?|ground decals?|ground shadows?|dirt|soil|sand|snow|mud|water|roads?|paths?|paving|ground cover|ferns?|地表草花|草地|草叢|小草|野花|花朵|苔蘚|落葉|地毯|地面陰影|碎石|地面貼圖)$/.test(k);
}
export function compileScene(s, frozen=null){
 const types=["settlement","maze","interior"];
 const id=/^[A-Z0-9_]+$/;
 const assert=(v,m)=>{if(!v)throw Error(m)};
 assert(id.test(s.id)&&types.includes(s.type),"scene id/type");
 const [w,h]=s.size;
 assert(Number.isInteger(w)&&Number.isInteger(h)&&w>=640&&h>=384&&w<=4096&&h<=4096,"canvas");
 const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isInteger)&&p[0]>=0&&p[0]<w&&p[1]>=0&&p[1]<h;
 const rect=r=>Array.isArray(r)&&r.length===4&&r.every(Number.isInteger)&&r[0]>=0&&r[1]>=0&&r[2]>0&&r[3]>0&&r[0]+r[2]<=w&&r[1]+r[3]<=h;
 const safe=t=>typeof t==="string"&&t.trim().length>0&&t.length<=500&&!/[\r\n<>]/.test(t);
 assert(safe(s.material)&&safe(s.mood),"material/mood");
 assert(Array.isArray(s.paths)&&s.paths.length>0&&s.paths.every(p=>safe(p.kind)&&Number.isInteger(p.width)&&p.width>=16&&Array.isArray(p.points)&&p.points.length>=2&&p.points.every(point)),"paths");
 assert(Array.isArray(s.exits)&&s.exits.length>0&&s.exits.every(e=>safe(e.name)&&point(e.xy)),"exits");
 assert(Array.isArray(s.zones)&&s.zones.every(z=>safe(z.kind)&&rect(z.rect)),"zones");
 assert(Array.isArray(s.objects)&&s.objects.length>0&&s.objects.every(o=>safe(o.kind)&&rect(o.footprint)&&(!o.door||point(o.door))&&(!o.endpoints||(o.endpoints.length===2&&o.endpoints.every(point)))),"objects");
 assert(Array.isArray(s.clear)&&s.clear.every(rect),"clear zones");
 assert(s.objects.every(o=>!groundOnlyKind(o.kind)),"ground-only descriptor belongs in material or zones, not objects");
 const xy=p=>p.join(","), rtext=r=>`x=${r[0]}, y=${r[1]}, width=${r[2]}, height=${r[3]}`;
 const pathText=s.paths.map(p=>`${p.kind}, width ${p.width}px, through ${p.points.map(p=>`(${xy(p)})`).join(" to ")}`).join("; ");
 const exitText=s.exits.map(e=>`${e.name} at (${xy(e.xy)})`).join("; ");
 const zones=s.zones.map(z=>`${z.kind} [${rtext(z.rect)}]`).join("; ");
 const objects=s.objects.map(o=>`${o.kind} footprint [${rtext(o.footprint)}]${o.door?`, door footpoint (${xy(o.door)})`:""}${o.endpoints?`, ends ${o.endpoints.map(p=>`(${xy(p)})`).join(" and ")}`:""}`).join("; ");
 const clear=s.clear.map(rtext).join("; ");
 const style="Handcrafted classic 2D pixel-art JRPG environment, consistent 3/4 top-down orthographic camera, fine clustered pixel detail, organic material transitions, coherent restrained palette, light from upper left, 32-pixel world unit, crisp nearest-neighbor-like edges, no perspective vanishing point.";
 const typeText={settlement:"Coherent settlement with connected streets, usable entrances and building plots.",maze:"Explorable natural maze with branches, loops and readable traversable corridors.",interior:"Roofless indoor cutaway, consistent top-down camera, contiguous floors and usable doorways."}[s.type];
 const common=`${style} ${typeText} ${s.mood} Canvas ${w} by ${h} pixels, origin top left, edge-to-edge single uninterrupted raster artwork.`;
 const reserved=s.objects.map(o=>`[${rtext(o.footprint)}]`).join("; ");
 const ground=`${common} ${s.material}\nPaint only the continuous opaque terrain and floor surface. Paths: ${pathText}. Exits: ${exitText}. Surface regions: ${zones}. Preserve the terrain surface in reserved regions: ${reserved}. Water and other surface regions take precedence over path painting where they overlap; on both banks preserve the path approaches. Keep these spaces open: ${clear}. Include ground, roads, water, walkable grass, wildflowers, moss, leaf litter, surface pebbles, ground shadows, rugs and flat floor markings as appropriate to the setting. Only flat surfaces, no raised or freestanding objects. No text, labels, panels, frames, legend, characters, interface or separate views.`;
 const plan=JSON.stringify(s);
 if(frozen){assert(frozen.width===w&&frozen.height===h&&/^[0-9a-f]{64}$/.test(frozen.sha256)&&frozen.opaque===true&&frozen.artAccepted===true&&frozen.scenePlan===plan,"frozen ground mismatch or not accepted")}
 const par=frozen?`${common}\nCreate a single standalone transparent RGBA object layer conditioned on the attached accepted terrain image and matching layout guide. Keep the exact canvas and origin, do not redraw the terrain. Place complete objects at these footprints: ${objects}. Keep exits and corridors clear at ground level: ${exitText}; ${pathText}; clear regions: ${clear}. Paint only the raised objects themselves; ground-level grasses, flowers, moss, fallen leaves, low walkable plants, pebbles, ground shadows and rugs are ground surfaces. Leave the ground surrounding and between objects transparent, without attached scenery mats. Trees include canopy, trunk and actual roots; buildings include entire standing structure; interior walls, furniture and props are complete objects. Bridge endpoints must land exactly at the specified anchors. Preserve the camera and pixel scale. All areas outside objects must be truly transparent, including spaces between objects. No ground, water, flat floor texture, opaque background, painted checkerboard, labels, text, frames, panels, interface or separate views.`:null;
 const esc=x=>x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#e4dfc9"/>${s.zones.map(z=>`<rect x="${z.rect[0]}" y="${z.rect[1]}" width="${z.rect[2]}" height="${z.rect[3]}" fill="#8bb6ba"><title>${esc(z.kind)}</title></rect>`).join("")}${s.paths.map(p=>`<polyline points="${p.points.map(xy).join(" ")}" fill="none" stroke="#d0a56e" stroke-width="${p.width}" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}${s.clear.map(r=>`<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 5"/>`).join("")}${s.objects.map(o=>`<rect x="${o.footprint[0]}" y="${o.footprint[1]}" width="${o.footprint[2]}" height="${o.footprint[3]}" fill="#436b43" fill-opacity="0.6" stroke="#304d30" stroke-width="2"><title>${esc(o.kind)}</title></rect>${(o.endpoints||[]).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#eb4e32"/>`).join("")}${o.door?`<circle cx="${o.door[0]}" cy="${o.door[1]}" r="7" fill="#eb4e32"/>`:""}`).join("")}${s.exits.map(e=>`<circle cx="${e.xy[0]}" cy="${e.xy[1]}" r="7" fill="#eb4e32"><title>${esc(e.name)}</title></circle>`).join("")}</svg>`;
 const waterZones=s.zones.filter(z=>/river|water|stream|lake|pond|lava/i.test(z.kind));
 const waterOverlay=waterZones.map(z=>`<rect x="${z.rect[0]}" y="${z.rect[1]}" width="${z.rect[2]}" height="${z.rect[3]}" fill="#8bb6ba"/>`).join("");
 const groundSVG=svg.replace(/<rect[^>]*fill="#436b43"[^>]*>[\s\S]*?<\/rect>/g,"").replace(/<circle[^>]*fill="#eb4e32"\/>/g,"").replace("</svg>",waterOverlay+"</svg>");
 return {schema:1,sceneId:s.id,scenePlan:plan,groundPrompt:ground,parPrompt:par,layoutSVG:svg,groundGuideSVG:groundSVG,sourcePin:frozen?.sha256||null};
}
export const fixtures = [
  {
    "id": "FS_TEST_FOREST",
    "type": "maze",
    "size": [
      1280,
      928
    ],
    "material": "Mossy soil, cool blue-green stream, pale tan earthen tracks.",
    "mood": "Lush ancient elven woodland.",
    "paths": [
      {
        "kind": "earthen trail",
        "width": 64,
        "points": [
          [
            20,
            460
          ],
          [
            350,
            460
          ],
          [
            640,
            480
          ],
          [
            800,
            480
          ],
          [
            1259,
            460
          ]
        ]
      },
      {
        "kind": "side trail",
        "width": 48,
        "points": [
          [
            350,
            460
          ],
          [
            360,
            150
          ],
          [
            590,
            150
          ]
        ]
      }
    ],
    "exits": [
      {
        "name": "west",
        "xy": [
          20,
          460
        ]
      },
      {
        "name": "east",
        "xy": [
          1259,
          460
        ]
      }
    ],
    "zones": [
      {
        "kind": "river",
        "rect": [
          660,
          0,
          100,
          928
        ]
      }
    ],
    "objects": [
      {
        "kind": "wooden bridge",
        "footprint": [
          620,
          448,
          180,
          64
        ],
        "endpoints": [
          [
            620,
            480
          ],
          [
            800,
            480
          ]
        ]
      },
      {
        "kind": "ancient oak grove",
        "footprint": [
          90,
          40,
          260,
          260
        ]
      },
      {
        "kind": "birch grove",
        "footprint": [
          900,
          570,
          300,
          300
        ]
      }
    ],
    "clear": [
      [
        580,
        432,
        40,
        96
      ],
      [
        800,
        432,
        40,
        96
      ]
    ]
  },
  {
    "id": "FS_TEST_VILLAGE",
    "type": "settlement",
    "size": [
      1280,
      928
    ],
    "material": "Mossy grass, stone plaza and warm dirt streets.",
    "mood": "Welcoming woodland settlement.",
    "paths": [
      {
        "kind": "main street",
        "width": 96,
        "points": [
          [
            640,
            900
          ],
          [
            640,
            460
          ],
          [
            640,
            28
          ]
        ]
      },
      {
        "kind": "market lane",
        "width": 64,
        "points": [
          [
            100,
            460
          ],
          [
            640,
            460
          ],
          [
            1180,
            460
          ]
        ]
      },
      {
        "kind": "inn approach",
        "width": 48,
        "points": [
          [
            296,
            400
          ],
          [
            296,
            460
          ]
        ]
      },
      {
        "kind": "smithy approach",
        "width": 48,
        "points": [
          [
            1016,
            400
          ],
          [
            1016,
            460
          ]
        ]
      }
    ],
    "exits": [
      {
        "name": "south",
        "xy": [
          640,
          900
        ]
      },
      {
        "name": "north",
        "xy": [
          640,
          28
        ]
      }
    ],
    "zones": [
      {
        "kind": "paved plaza",
        "rect": [
          480,
          320,
          320,
          280
        ]
      }
    ],
    "objects": [
      {
        "kind": "timber inn",
        "footprint": [
          200,
          220,
          192,
          180
        ],
        "door": [
          296,
          400
        ]
      },
      {
        "kind": "stone smithy",
        "footprint": [
          920,
          220,
          192,
          180
        ],
        "door": [
          1016,
          400
        ]
      },
      {
        "kind": "market stalls",
        "footprint": [
          210,
          550,
          240,
          150
        ]
      }
    ],
    "clear": [
      [
        268,
        400,
        56,
        28
      ],
      [
        988,
        400,
        56,
        28
      ]
    ]
  },
  {
    "id": "FS_TEST_INN",
    "type": "interior",
    "size": [
      960,
      640
    ],
    "material": "Warm plank flooring with stone hearth floor and subtle rugs.",
    "mood": "Quiet timber inn interior.",
    "paths": [
      {
        "kind": "central aisle",
        "width": 96,
        "points": [
          [
            480,
            620
          ],
          [
            480,
            320
          ],
          [
            480,
            100
          ]
        ]
      },
      {
        "kind": "side aisle",
        "width": 64,
        "points": [
          [
            100,
            320
          ],
          [
            480,
            320
          ],
          [
            860,
            320
          ]
        ]
      }
    ],
    "exits": [
      {
        "name": "south doorway",
        "xy": [
          480,
          620
        ]
      }
    ],
    "zones": [
      {
        "kind": "stone hearth floor",
        "rect": [
          40,
          70,
          180,
          160
        ]
      }
    ],
    "objects": [
      {
        "kind": "north wall",
        "footprint": [
          32,
          32,
          896,
          32
        ]
      },
      {
        "kind": "reception desk",
        "footprint": [
          630,
          90,
          180,
          80
        ]
      },
      {
        "kind": "hearth",
        "footprint": [
          70,
          80,
          110,
          80
        ]
      },
      {
        "kind": "dining furniture",
        "footprint": [
          90,
          400,
          240,
          150
        ]
      }
    ],
    "clear": [
      [
        432,
        570,
        96,
        60
      ]
    ]
  }
];
