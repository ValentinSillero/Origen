import "./globals.css";

export const metadata = {
  title: "Origen | Restaurante y delivery",
  description: "Comida casera con sabor de origen. Armá tu pedido y envialo por WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
