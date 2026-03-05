import "./globals.css";

export const metadata = {
    title: "Car Mart",
    description: "Premium Luxury Motors",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-black text-white">{children}</body>
        </html>
    );
}
