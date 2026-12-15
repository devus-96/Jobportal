import { Outlet } from 'react-router'
import ComNav from './components/ComNav'

const CompanyLayout = () => {
  return (
    <div className="min-h-screen">
      <ComNav />
      <Outlet />
    </div>
  )
}

export default CompanyLayout
