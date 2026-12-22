function style(a, b, invis = false) {
  // 1: way 2: area
  var retval = {
    color: undefined,
  };
  switch (a) {
    case 0:
      if (b?.tags?.type == "restaurant") {
        retval.image = "/images/koia/burger.png";
      } else if (b?.tags?.type == "city-center" || b?.tags?.type == "towers") {
        retval.image = "/images/koia/city-center.png";
      } else if (b?.tags?.type == "railway") {
        retval.image = "/images/koia/train-station.png";
      } else if (b?.tags?.type == "hospital") {
        retval.image = "/images/koia/hospital.png";
      } else if (b?.tags?.type == "school") {
        retval.image = "/images/koia/school.png";
      } else if (b?.tags?.type == "airport") {
        retval.image = "/images/koia/airport.png";
      } else if (b?.tags?.type == "ferry") {
        retval.image = "/images/koia/ferry.png";
      } else if (b?.tags?.type == "museum") {
        retval.image = "/images/koia/museum.png";
      } else if (invis) {
        retval.style = "invis";
      }
      break;
    case 1:
      if (b.tags.road == "motorway") {
        retval.color = "#0000ff";
      } else if (b.tags.road == "primary") {
        retval.color = "#ff0000";
      } else if (b.tags.road == "secondary") {
        retval.color = "#ff8000";
        retval.zoom = [5, 8];
      } else if (b.tags.road == "tertiary") {
        retval.color = "#ffff00";
        retval.zoom = [5, 8];
      } else if (b.tags.road == "street" || b.tags.road == "residential") {
        retval.color = "#808080";
        retval.zoom = [5, 8];
      } else if (b.tags.road == "footpath") {
        retval.color = "#8000ff";
        retval.zoom = [5, 8];
      } else if (b.tags.road == "railway") {
        retval.dash = [4, 4];
      } else if (b.tags.road == "ferry") {
        retval.color = "#204080";
        retval.dash = [3, 5];
      }

      break;
    case 2:
      if (b.tags.type == "park") {
        retval.color = "#80c080";
      } else if (b.tags.type == "forest") {
        retval.color = "#008000";
      } else if (b.tags.type == "mountains") {
        retval.color = "#404040";
      } else if (b.tags.type == "dev") {
        retval.color = "#d0d0d0";
      } else if (b.tags.type == "water") {
        retval.color = "#0080ff";
      } else if (b.tags.type == "farmland") {
        retval.color = "#ffff00";
      }
  }
  return retval;
}
/*export function convert(d) {
  var retval = {
    "kr-type": "2d-color",
    "kr-data": {
      points: [],
      lines: [],
      areas: [],
      text: [],
    },
  };
  if (d["kr-type"] !== "map") return;
  for (let i of d.nodes) {
    var p = {
      ref: i.ref,
      oval: {
        color: i.color ? i.color : "#000000",
        pxwidth: 8,
        pxheight: 8,
      },
    };
    retval["kr-data"].points.push(p);
  }
  for (let i of d.ways) {
    var w = {
      ref: i.ref,
      color: i.color ? i.color : style(i).color ? style(i).color : "#000000",
      points: i.points,
    };
    function math(n) {
      /* length 2: (0,1)
            3: (1,2)
            4: (1,2)
            5: (2,3)
            6: (2,3)
            */ /*
      function tween(x1, y1, x2, y2) {
        return { x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
      }
      var a1 = Math.floor(n.length / 2 - 0.25);
      var a2 = Math.ceil(n.length / 2 - 0.25);
      return tween(n[a1].x, n[a1].y, n[a2].x, n[a2].y);
    }
    var t = {
      //x:      d.nodes.find((point) => point?.ref === i.points[]).x
      x: math(i.data).x,
      y: math(i.data).y,
      text: i.name,
    };
    retval["kr-data"].lines.push(w);
    retval["kr-data"].text.push(t);
  }
  return retval;
}
*/
export function convert(d, invis) {
  if (d?.["kr-type"] !== "map") {
    throw new Error("Expected a map");
  }

  const points = d.nodes.map((node) => ({
    ref: node.ref,
    x: node.x,
    y: node.y,
    oval: style(0, node, invis).isOval
      ? {
          color: style(0, node, invis).color || node.color || "#000000",
          pxwidth: 8,
          pxheight: 8,
        }
      : undefined,
    image: style(0, node, invis).isOval
      ? undefined
      : {
          src: style(0, node, invis).image,
          height: 16,
          width: 16,
        },
    style: invis && !style(0, node, invis).image ? "invis" : undefined,
  }));

  const nodesByRef = new Map(points.map((point) => [point.ref, point]));
  const lines = [];
  const text = [];

  for (const way of d.ways) {
    if (!Array.isArray(way.data) || way.data.length < 2) continue;

    const nodes = way.data.map((ref) => nodesByRef.get(ref));
    if (
      nodes.some(
        (node) => !node || !Number.isFinite(node.x) || !Number.isFinite(node.y),
      )
    ) {
      continue;
    }

    lines.push({
      ref: way.ref,
      color: way.color || (way.tags && style(1, way).color) || "#000000",
      points: way.data,
      dash: style(1, way).dash || way.dash || [],
    });

    /*if (way.tags?.name) {
      const first = nodes[Math.floor((nodes.length - 1) / 2)];
      const second = nodes[Math.ceil((nodes.length - 1) / 2)];
      text.push({
        x: (first.x + second.x) / 2,
        y: (first.y + second.y) / 2,
        text: way.tags.name,
        minZoom: style(1, way).zoom[0],
        maxZoom: style(1, way).zoom[1],
      });
    }*/
    if (way.tags?.name) {
      const first = nodes[Math.floor((nodes.length - 1) / 2)];
      const second = nodes[Math.ceil((nodes.length - 1) / 2)];
      const zoomRange = style(1, way).zoom;

      text.push({
        x: (first.x + second.x) / 2,
        y: (first.y + second.y) / 2,
        text: way.tags.name,
        minZoom: zoomRange?.[0],
        maxZoom: zoomRange?.[1],
      });
    }
  }
  const areas = [];

  for (const area of Array.isArray(d.areas) ? d.areas : []) {
    if (!Array.isArray(area?.data) || area.data.length < 3) continue;

    // Require at least three distinct node references.
    if (new Set(area.data).size < 3) continue;

    const nodes = area.data.map((ref) => nodesByRef.get(ref));
    if (
      nodes.some(
        (node) => !node || !Number.isFinite(node.x) || !Number.isFinite(node.y),
      )
    ) {
      continue;
    }
    if (area.tags?.name) {
      const xs = nodes.map((node) => node.x);
      const ys = nodes.map((node) => node.y);

      text.push({
        x: (Math.min(...xs) + Math.max(...xs)) / 2,
        y: (Math.min(...ys) + Math.max(...ys)) / 2,
        text: area.tags.name,
        align: "center",
        baseline: "middle",
        color: "#000000",
      });
    }
    areas.push({
      ref: area.ref,
      color: area.color || (area.tags && style(2, area).color) || "#808080",
      points: [...area.data],
    });
  }
  return {
    "kr-type": "2d-color",
    "kr-data": { points, lines, areas, text },
  };
}
