import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  ComposableMap, 
  Geographies, 
  Geography, 
  Graticule, 
  Sphere,
  ZoomableGroup,
} from "react-simple-maps";

const geoUrl =
  "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson";


const Main = () => {
  const [geo, setGeo] = useState();
  console.log(geo)
  return (
    <div className="h-[calc(100vh-74px)]  text-white 
    overflow-hidden flex flex-col justify-center items-center md:pt-20 wrapper"> 
    <h1 className="px-6 pb-6">Detay Görüntüle{""} 
      {geo?.properties?.name ? geo.properties.name : "(ülke seçin)"} 
    </h1>
    <ComposableMap  
    projectionConfig={{ rotate: [-10, 0, 0,], scale: 287 }}
    width={980}
    height={1000}
    style={{ width: "100%", height: "auto" }}
   >
    <ZoomableGroup > 
    <Graticule stroke="gray" strokeWidth={0.3} />
    <Sphere stroke="gray" strokeWidth={0.6} />
      <Geographies geography={geoUrl} >
        {({ geographies }) =>
          geographies.map((geo) => (
            <Link  to={`/detail?code=${geo.id}`}>  
            <Geography
            onMouseEnter={() => setGeo(geo)}
            onMouseLeave={() => setGeo(null)}
              key={geo.rsmKey}
              geography={geo}
              style={{
                default: { fill: "#D6D6DA", outline: "none" },
                hover: { fill: "#F53", outline: "none" },
                pressed: { fill: "#E42", outline: "none" },
              }}
            />
            </Link>
          ))
        }
      </Geographies>
     </ZoomableGroup>
    </ComposableMap>
    </div>
  );
};

export default Main;
