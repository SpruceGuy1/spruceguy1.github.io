function style(a,b){
    // 1: way 2: area
    var retval = {
        color: undefined
    }
    switch(a){
        case 1:
            if(b.tags.road == "motorway"){
                retval.color = "#0000ff"
            }else if(b.tags.road == "primary"){
                retval.color = "#ff0000"
            }else if(b.tags.road == "secondary"){
                retval.color = "#ff8000"
            }else if(b.tags.road == "tertiary"){
                retval.color = "#ffff00"
            }else if(b.tags.road == "street"){
                retval.color = "#808080"
            }
    }
    return retval
}
export function convert(d){
    var retval = {
        "kr-type":"2d-color",
        "kr-data":{
            points:[],
            lines:[],
            areas:[],
            text:[]
            
        }

    }
    if(d["kr-type"] !== "map") return
    for(let i of d.nodes){
        var p = {
            ref: i.ref,
            oval:{
                color: i.color ? i.color : "#000000",
                pxwidth: 8,
                pxheight: 8

            }
        }
        retval.points.push(p)


    }
    for(let i of d.ways){
        var w = {
            ref: i.ref, 
            color: i.color ? i.color : ( style(i).color? style(i).color : "#000000"),
            points: i.points
        }
        function math(n){
            /* length 2: (0,1)
            3: (1,2)
            4: (1,2)
            5: (2,3)
            6: (2,3)
            */
           function tween(x1,y1,x2,y2){
            return {x:(x1+x2)/2, y:(y1+y2)/2}
           }
           var a1 = Math.floor(n.length/2-.25)
           var a2 = Math.ceil(n.length/2-.25)
           return tween(n[a1].x, n[a1].y, n[a2].x, n[a2].y)

        }
        var t = {
            //x:      d.nodes.find((point) => point?.ref === i.points[]).x
            x: math(i.points).x,
            y: math(i.points).y,
            text: i.name
        }
retval.lines.push(w)
retval.text.push(t)
    }
    return retval;
}