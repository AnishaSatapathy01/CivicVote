// app/admin/dashboard/page.tsx
import React from 'react';
import { Box } from '@mui/material';
import DashboardHeader from '@/components/admin/DashboardHeader';
import DashboardContent from '@/components/admin/DashboardContent';

export default function AdminDashboardPage() {
  return (
    <Box 
      component="main" 
      /* Changed bg to white or F9FAFB and added pb to ensure space at bottom */
      className="min-h-screen bg-[#F9FAFB] flex flex-col items-center pb-20"
    >
      {/* Added min-h-[1100px] (or similar) to this box. 
          Since DashboardContent starts at top-245px and is 846px tall,
          this container needs to be at least ~1100px to 'hold' it.
      */}
      <Box className="relative w-[1473px] min-h-[1200px]">
        <DashboardHeader />
        <DashboardContent />
      </Box>
    </Box>
  );
}