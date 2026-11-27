import type {Metadata} from "next";import "./globals.css";
export const metadata:Metadata={title:"Kilas. — Photobooth Studio",description:"Jepret, cetak, kenang. Studio foto fisik dengan frame modular.",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="id"><body>{children}</body></html>}
