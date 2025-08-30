import { MapContainer,Marker,TileLayer,Popup, useMap,} from 'react-leaflet';
import styles from './TourMap.module.css'
import { useTour } from '../../Context/TourContext';

export default function TourMap() {
  const {selectedTour,startLocation}=useTour();
  console.log(startLocation);
  const position=startLocation.length!==0 ? [startLocation?.[1],startLocation?.[0]] :[18.9582,72.8321]
  return (
    <div className={styles.mapContainer}>
      <MapContainer center={position} zoom={6} scrollWheelZoom={true} className={styles.map}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        {selectedTour?.locations?.map((city)=>
          <Marker position={[city?.coordinates?.[1],city?.coordinates?.[0]]} key={city?._id} >  
          {/* <Marker position={mapPosition} key={city.id} >   */}
            <Popup>
              {`${city.emoji} ${city.cityName}`}
            </Popup>
          </Marker> 
        )}
        <ChangeCenter position={position}/>
        {/* <DetectClick/> */}
      </MapContainer>
    </div>
  )
}
function ChangeCenter({position}){
  let map=useMap();
  map.setView(position);
  return  null
}