"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

const WHATSAPP_NUMBER = "5493447405132";

const CATEGORIES = [
  "Pastas",
  "Carnes",
  "Minutas",
  "Hamburguesas",
  "Pizzas",
  "Ensaladas",
  "Bebidas",
  "Postres",
];

const IMAGE_BY_CATEGORY = {
  Pastas: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
  Carnes: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80",
  Minutas: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=900&q=80",
  Hamburguesas: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  Pizzas: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
  Ensaladas: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  Bebidas: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
  Postres: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
};

const PRODUCTS = [
  { id: 1, category: "Pastas", name: "Ravioles con salsa bolognesa", description: "Ravioles caseros rellenos con salsa bolognesa lenta.", price: 11800 },
  { id: 2, category: "Pastas", name: "Ñoquis con salsa mixta", description: "Ñoquis suaves con crema y tomate de la casa.", price: 9800 },
  { id: 3, category: "Pastas", name: "Tallarines caseros", description: "Pasta fresca amasada en casa con salsa a elección.", price: 9200 },
  { id: 4, category: "Pastas", name: "Lasagna de carne", description: "Capas de pasta, carne braseada, salsa y gratinado.", price: 12400 },
  { id: 5, category: "Carnes", name: "Bife de chorizo con papas", description: "Corte jugoso a la plancha con papas doradas.", price: 16800 },
  { id: 6, category: "Carnes", name: "Milanesa napolitana", description: "Milanesa grande con salsa, jamón, muzzarella y papas.", price: 12000 },
  { id: 7, category: "Carnes", name: "Bondiola braseada", description: "Bondiola cocida lentamente con reducción de la casa.", price: 14800 },
  { id: 8, category: "Carnes", name: "Pollo grillado con ensalada", description: "Pechuga grillada con hojas, tomate y vinagreta.", price: 10400 },
  { id: 9, category: "Minutas", name: "Suprema con papas fritas", description: "Suprema crocante con papas fritas recién hechas.", price: 11200 },
  { id: 10, category: "Minutas", name: "Tortilla de papas", description: "Tortilla dorada, húmeda y abundante.", price: 7900 },
  { id: 11, category: "Minutas", name: "Omelette mixto", description: "Omelette de jamón y queso con ensalada simple.", price: 7600 },
  { id: 12, category: "Minutas", name: "Papas cheddar", description: "Papas fritas con cheddar fundido y panceta.", price: 6900 },
  { id: 13, category: "Hamburguesas", name: "Hamburguesa clásica", description: "Medallón casero, queso, lechuga, tomate y salsa.", price: 8800 },
  { id: 14, category: "Hamburguesas", name: "Hamburguesa doble carne", description: "Doble medallón, doble queso y pan brioche.", price: 11200 },
  { id: 15, category: "Hamburguesas", name: "Hamburguesa completa", description: "Carne, queso, jamón, huevo, lechuga y tomate.", price: 10400 },
  { id: 16, category: "Hamburguesas", name: "Hamburguesa Origen", description: "Doble carne, cebolla caramelizada, panceta y salsa Origen.", price: 12600 },
  { id: 17, category: "Pizzas", name: "Muzzarella", description: "Salsa de tomate, muzzarella y aceitunas.", price: 9800 },
  { id: 18, category: "Pizzas", name: "Napolitana", description: "Muzzarella, tomate fresco, ajo y perejil.", price: 10800 },
  { id: 19, category: "Pizzas", name: "Jamón y morrones", description: "Muzzarella, jamón cocido y morrones asados.", price: 11900 },
  { id: 20, category: "Pizzas", name: "Fugazzeta", description: "Cebolla, muzzarella abundante y oliva.", price: 11300 },
  { id: 21, category: "Ensaladas", name: "Ensalada Caesar", description: "Hojas frescas, pollo grillado, croutons y parmesano.", price: 8700 },
  { id: 22, category: "Ensaladas", name: "Ensalada mediterránea", description: "Tomate, hojas, aceitunas, queso y vinagreta.", price: 8200 },
  { id: 23, category: "Ensaladas", name: "Ensalada de la huerta", description: "Vegetales de estación con semillas tostadas.", price: 7600 },
  { id: 24, category: "Ensaladas", name: "Ensalada con atún", description: "Atún, huevo, verdes, tomate y cebolla morada.", price: 8900 },
  { id: 25, category: "Bebidas", name: "Coca-Cola", description: "Gaseosa línea Coca-Cola 500 ml.", price: 2500 },
  { id: 26, category: "Bebidas", name: "Sprite", description: "Gaseosa lima limón 500 ml.", price: 2500 },
  { id: 27, category: "Bebidas", name: "Agua mineral", description: "Agua mineral sin gas 500 ml.", price: 1800 },
  { id: 28, category: "Bebidas", name: "Cerveza", description: "Cerveza rubia lata 473 ml.", price: 3600 },
  { id: 29, category: "Postres", name: "Flan casero", description: "Flan con dulce de leche y crema.", price: 4200 },
  { id: 30, category: "Postres", name: "Tiramisu", description: "Postre italiano con café, cacao y crema suave.", price: 5200 },
  { id: 31, category: "Postres", name: "Brownie con helado", description: "Brownie húmedo con bocha de helado.", price: 5600 },
  { id: 32, category: "Postres", name: "Panqueque con dulce de leche", description: "Panqueque tibio relleno con dulce de leche.", price: 4900 },
].map((product) => ({
  ...product,
  image: IMAGE_BY_CATEGORY[product.category],
}));

const currency = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

function formatPrice(value) {
  return currency.format(value);
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Pastas");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [addedProductId, setAddedProductId] = useState(null);
  const [customer, setCustomer] = useState({
    name: "",
    address: "",
    phone: "",
    deliveryMethod: "Delivery",
    paymentMethod: "Efectivo",
    comments: "",
  });
  const toastTimerRef = useRef(null);
  const addedTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(toastTimerRef.current);
      clearTimeout(addedTimerRef.current);
    };
  }, []);

  const filteredProducts = useMemo(
    () => PRODUCTS.filter((product) => product.category === activeCategory),
    [activeCategory]
  );

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  function showToast(message) {
    setToastMessage(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(""), 2600);
  }

  function addToCart(product) {
    setCart((items) => {
      const exists = items.find((item) => item.id === product.id);
      if (exists) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
    setAddedProductId(product.id);
    showToast("Producto agregado al pedido");
    clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setAddedProductId(null), 1500);
  }

  function updateQuantity(id, amount) {
    setCart((items) =>
      items
        .map((item) => ({ ...item, quantity: item.id === id ? item.quantity + amount : item.quantity }))
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((items) => items.filter((item) => item.id !== id));
  }

  function updateCustomer(event) {
    const { name, value } = event.target;
    setCustomer((data) => ({ ...data, [name]: value }));
  }

  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleOrderShortcut(event) {
    event.preventDefault();
    if (cart.length > 0) {
      setIsCartOpen(true);
      return;
    }
    scrollToSection("menu");
  }

  function handleCompleteOrder() {
    setIsCartOpen(false);
    scrollToSection("pedido");
  }

  function buildWhatsAppMessage() {
    const products = cart
      .map((item) => `- ${item.quantity}x ${item.name} - ${formatPrice(item.price * item.quantity)}`)
      .join("\n");

    return `Hola, quiero hacer un pedido en Origen.

Datos del cliente:
Nombre: ${customer.name || "-"}
Dirección: ${customer.address || "-"}
Teléfono: ${customer.phone || "-"}
Entrega: ${customer.deliveryMethod}
Pago: ${customer.paymentMethod}

Pedido:
${products || "- Sin productos seleccionados"}

Total: ${formatPrice(total)}

Comentarios:
${customer.comments || "-"}`;
  }

  function sendOrder() {
    if (cart.length === 0) {
      showToast("Agregá al menos un producto para hacer el pedido");
      setIsCartOpen(true);
      return;
    }

    const message = encodeURIComponent(buildWhatsAppMessage());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
  }

  function renderCartContent() {
    return (
      <>
        <div className={styles.panelTitle}>
          <h3>Tu pedido</h3>
          {cart.length > 0 && (
            <button type="button" onClick={() => setCart([])} className={styles.clearButton}>Vaciar carrito</button>
          )}
        </div>

        {cart.length === 0 ? (
          <p className={styles.emptyCart}>Todavía no agregaste productos a tu pedido</p>
        ) : (
          <div className={styles.cartItems}>
            {cart.map((item) => (
              <div className={styles.cartItem} key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.quantity} x {formatPrice(item.price)} c/u</span>
                </div>
                <div className={styles.quantityControls}>
                  <button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label={`Disminuir ${item.name}`}>-</button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label={`Aumentar ${item.name}`}>+</button>
                </div>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
                <button type="button" className={styles.removeButton} onClick={() => removeFromCart(item.id)}>Eliminar</button>
              </div>
            ))}
          </div>
        )}

        <div className={styles.totalBox}>
          <span>Total final</span>
          <strong>{formatPrice(total)}</strong>
        </div>
      </>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a href="#inicio" className={styles.logo}>Origen</a>
        <nav className={styles.nav} aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#menu">Menú</a>
          <a href="#pedido">Pedido</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a href="#menu" className={styles.headerButton} onClick={handleOrderShortcut}>Pedir ahora</a>
      </header>

      <section id="inicio" className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Restaurante y delivery</span>
          <h1>Comida casera con sabor de origen</h1>
          <p>Elegí tus platos favoritos, armá tu pedido y envialo directo por WhatsApp.</p>
          <div className={styles.heroActions}>
            <a href="#menu" className={styles.primaryButton}>Ver menú</a>
            <a href="#pedido" className={styles.secondaryButton} onClick={handleOrderShortcut}>Hacer pedido</a>
          </div>
        </div>
      </section>

      <section id="menu" className={styles.section}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>Menú</span>
          <h2>Elegí por categoría</h2>
          <p>Platos abundantes, sabores simples y una experiencia pensada para pedir rápido desde el celular.</p>
        </div>

        <div className={styles.categoryBar} aria-label="Categorías del menú">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              className={`${styles.categoryButton} ${activeCategory === category ? styles.activeCategory : ""}`}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.productsGrid}>
          {filteredProducts.map((product) => (
            <article className={styles.productCard} key={product.id}>
              <Image src={product.image} alt={product.name} width={900} height={600} />
              <div className={styles.productBody}>
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
                <div className={styles.productFooter}>
                  <strong>{formatPrice(product.price)}</strong>
                  <button
                    type="button"
                    className={addedProductId === product.id ? styles.addedButton : ""}
                    onClick={() => addToCart(product)}
                  >
                    {addedProductId === product.id ? "Agregado ✓" : "Agregar al pedido"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="pedido" className={`${styles.section} ${styles.orderSection}`}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>Pedido</span>
          <h2>Tu pedido</h2>
          <p>Revisá cantidades, completá tus datos y enviá la comanda por WhatsApp.</p>
        </div>

        <div className={styles.orderLayout}>
          <aside className={styles.cartPanel}>
            <div className={styles.panelTitle}>
              <h3>Tu pedido</h3>
              {cart.length > 0 && (
                <button type="button" onClick={() => setCart([])} className={styles.clearButton}>Vaciar carrito</button>
              )}
            </div>

            {cart.length === 0 ? (
              <p className={styles.emptyCart}>Todavía no agregaste productos a tu pedido</p>
            ) : (
              <div className={styles.cartItems}>
                {cart.map((item) => (
                  <div className={styles.cartItem} key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.quantity} x {formatPrice(item.price)} c/u</span>
                    </div>
                    <div className={styles.quantityControls}>
                      <button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label={`Disminuir ${item.name}`}>-</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label={`Aumentar ${item.name}`}>+</button>
                    </div>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                    <button type="button" className={styles.removeButton} onClick={() => removeFromCart(item.id)}>Eliminar</button>
                  </div>
                ))}
              </div>
            )}

            <div className={styles.totalBox}>
              <span>Total final</span>
              <strong>{formatPrice(total)}</strong>
            </div>
          </aside>

          <form className={styles.customerForm}>
            <h3>Datos del cliente</h3>
            <label>
              Nombre
              <input name="name" value={customer.name} onChange={updateCustomer} placeholder="Juan" />
            </label>
            <label>
              Dirección
              <input name="address" value={customer.address} onChange={updateCustomer} placeholder="San Martín 123" />
            </label>
            <label>
              Teléfono
              <input name="phone" value={customer.phone} onChange={updateCustomer} placeholder="3430000000" />
            </label>
            <div className={styles.formRow}>
              <label>
                Método de entrega
                <select name="deliveryMethod" value={customer.deliveryMethod} onChange={updateCustomer}>
                  <option>Delivery</option>
                  <option>Retiro por el local</option>
                </select>
              </label>
              <label>
                Forma de pago
                <select name="paymentMethod" value={customer.paymentMethod} onChange={updateCustomer}>
                  <option>Efectivo</option>
                  <option>Transferencia</option>
                  <option>Mercado Pago</option>
                </select>
              </label>
            </div>
            <label>
              Comentarios adicionales
              <textarea name="comments" value={customer.comments} onChange={updateCustomer} placeholder="Sin sal, por favor." rows={4} />
            </label>
            <button className={styles.whatsappButton} type="button" onClick={sendOrder}>
              Enviar pedido por WhatsApp
            </button>
          </form>
        </div>
      </section>

      {toastMessage && (
        <div className={styles.toast} role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      <div className={`${styles.cartOverlay} ${isCartOpen ? styles.cartOverlayOpen : ""}`} aria-hidden={!isCartOpen}>
        <button
          type="button"
          className={styles.cartBackdrop}
          aria-label="Cerrar carrito"
          onClick={() => setIsCartOpen(false)}
        />
        <aside className={styles.cartDrawer} role="dialog" aria-modal="true" aria-label="Tu pedido">
          <button type="button" className={styles.drawerClose} onClick={() => setIsCartOpen(false)} aria-label="Cerrar carrito">
            ×
          </button>
          {renderCartContent()}
          <div className={styles.drawerActions}>
            <button type="button" className={styles.secondaryDrawerButton} onClick={handleCompleteOrder}>
              Completar datos
            </button>
            <button className={styles.whatsappButton} type="button" onClick={sendOrder}>
              Enviar pedido por WhatsApp
            </button>
          </div>
        </aside>
      </div>

      <section id="contacto" className={styles.contactSection}>
        <div>
          <span className={styles.eyebrow}>Contacto</span>
          <h2>Te esperamos en Origen</h2>
          <p>Dirección: Av. Principal 123</p>
          <p>Horario: Martes a domingo de 11:30 a 15:00 y de 20:00 a 00:00</p>
          <p>WhatsApp: {WHATSAPP_NUMBER}</p>
          <p>Instagram: @origenresto</p>
        </div>
        <a
          className={styles.contactButton}
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noreferrer"
        >
          Abrir WhatsApp
        </a>
      </section>

      <footer className={styles.footer}>
        <strong>Origen</strong>
        <span>Comida casera con identidad</span>
        <span>@origenresto · WhatsApp · Instagram</span>
        <small>© 2026 Origen. Todos los derechos reservados.</small>
      </footer>
    </main>
  );
}
