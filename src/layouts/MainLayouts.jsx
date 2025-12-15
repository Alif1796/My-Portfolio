import { Outlet } from 'react-router'
import Navber from '../components/Navber'

function MainLayouts() {
  return (
    <div>
      <Navber/>
      <Outlet/>
    </div>
  )
}

export default MainLayouts
