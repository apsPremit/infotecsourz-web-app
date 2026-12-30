import DashboardReset from '@/components/dashboard/DashboardReset/DashboardReset';
import Sidebar from '@/components/dashboard/Sidebar/Sidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader/DashboardHeader';

export default function DashboardLayout({ children }) {
  return (
    <section>
      {/* clears the new order when the customer leaves the dashboard */}
      <DashboardReset />
      <div className='grid grid-cols-12 gap-5  mx-auto'>
        <div className='col-span-12 lg:col-span-2'>
          <Sidebar />
        </div>
        <div className='min-h-screen w-full mx-auto bg-dashboard_background col-span-12 lg:col-span-10'>
          <div className='bg-white px-5 border-b'>
            <DashboardHeader />
          </div>
          <div className='px-5 pb-6 max-w-[1300px] mx-auto'>{children}</div>
        </div>
      </div>
    </section>
  );
}
