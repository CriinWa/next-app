import { MainLayout } from '@/src/layouts/main/components/MainLayout'
import React from 'react'

const layout = ({ children }: { children: React.ReactNode }) => {
//   return (
//     <div>
//         <h1>Main Layout</h1>
//         {children}
//         <hr />
//         {/**children là nơi hiển thị các page con bên trong layout */}
//     </div>
//   )
    return <MainLayout>{children}</MainLayout>
}

export default layout