import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet'
import "leaflet/dist/leaflet.css"
import { useDispatch, useSelector } from 'react-redux'
import { icon } from 'leaflet'
import App from '../App'
import store from '../redux/store'
import { clearRoute } from '../redux/slices/infoSlice'




const Map = ({setDetailId}) => {
  const{flights}=useSelector((store)=>store.flight);

  const {route} =useSelector((store)=> store.info);
  const dispatch =useDispatch();

  const planeIcon=icon({
    iconUrl:"airplane.png",
    iconSize:[30,30]
  })
  return (
<MapContainer center={[39.197953, 35.412556]} zoom={6} scrollWheelZoom={true}>
  <TileLayer
    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />
  {flights.map((flight)=>(
     <Marker key={flight.id}position={[flight.lat, flight.lng]} icon={planeIcon}>
    <Popup>
      <div className='popup'>
        <span>Kod:{flight.code}</span>
        <button onClick={()=> setDetailId(flight.id)}>Detay</button>
        <button onClick={()=> dispatch(clearRoute())}>Rotayı Temizle</button>
      </div>
    </Popup>
  </Marker>
  ))}

  {route && <Polyline positions={route}/>}
 
   
</MapContainer>
  )
}

export default Map
