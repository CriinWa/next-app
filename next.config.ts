import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
//   async redirects() {
//     return [
//       {
//         source: '/',
//         destination: '/home',
//         permanent: true,
//       },
//     ];
//   }

images: {
    domains: ['apistore.cybersoft.edu.vn'],
},
// Cấu hình để cho phép load hình ảnh từ domain apistore.cybersoft.edu.vn, vì hình ảnh sản phẩm lấy từ API này 

};

export default nextConfig;
