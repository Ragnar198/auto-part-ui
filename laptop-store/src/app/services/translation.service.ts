import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Translation {
  [key: string]: string;
}

export interface Translations {
  [lang: string]: Translation;
}

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLang = new BehaviorSubject<string>('en');
  public currentLang$ = this.currentLang.asObservable();

  private translations: Translations = {
    en: {
      'app.title': 'Laptops & Computers',
      'nav.home': 'Home',
      'nav.products': 'Products',
      'nav.cart': 'Cart',
      'nav.orders': 'Orders',
      'nav.vendor': 'Vendor Dashboard',
      'nav.language': 'Language',
      'product.addToCart': 'Add to Cart',
      'product.viewDetails': 'View Details',
      'product.price': 'Price',
      'product.brand': 'Brand',
      'product.processor': 'Processor',
      'product.memory': 'Memory',
      'product.storage': 'Storage',
      'product.display': 'Display',
      'product.graphics': 'Graphics',
      'product.category': 'Category',
      'cart.title': 'Shopping Cart',
      'cart.empty': 'Your cart is empty',
      'cart.total': 'Total',
      'cart.checkout': 'Checkout',
      'cart.remove': 'Remove',
      'checkout.title': 'Checkout',
      'checkout.shipping': 'Shipping Information',
      'checkout.payment': 'Payment Information',
      'checkout.placeOrder': 'Place Order',
      'order.success': 'Order placed successfully!',
      'vendor.title': 'Vendor Dashboard',
      'vendor.orders': 'Orders',
      'vendor.products': 'Products',
      'chatbot.title': 'Chat Assistant',
      'chatbot.placeholder': 'Ask me anything about our laptops...',
      'common.loading': 'Loading...',
      'common.error': 'Error occurred',
      'common.search': 'Search products...'
    },
    es: {
      'app.title': 'Portátiles y Computadoras',
      'nav.home': 'Inicio',
      'nav.products': 'Productos',
      'nav.cart': 'Carrito',
      'nav.orders': 'Pedidos',
      'nav.vendor': 'Panel de Vendedor',
      'nav.language': 'Idioma',
      'product.addToCart': 'Añadir al Carrito',
      'product.viewDetails': 'Ver Detalles',
      'product.price': 'Precio',
      'product.brand': 'Marca',
      'product.processor': 'Procesador',
      'product.memory': 'Memoria',
      'product.storage': 'Almacenamiento',
      'product.display': 'Pantalla',
      'product.graphics': 'Gráficos',
      'product.category': 'Categoría',
      'cart.title': 'Carrito de Compras',
      'cart.empty': 'Tu carrito está vacío',
      'cart.total': 'Total',
      'cart.checkout': 'Pagar',
      'cart.remove': 'Eliminar',
      'checkout.title': 'Pagar',
      'checkout.shipping': 'Información de Envío',
      'checkout.payment': 'Información de Pago',
      'checkout.placeOrder': 'Realizar Pedido',
      'order.success': '¡Pedido realizado con éxito!',
      'vendor.title': 'Panel de Vendedor',
      'vendor.orders': 'Pedidos',
      'vendor.products': 'Productos',
      'chatbot.title': 'Asistente de Chat',
      'chatbot.placeholder': 'Pregúntame sobre nuestros portátiles...',
      'common.loading': 'Cargando...',
      'common.error': 'Ocurrió un error',
      'common.search': 'Buscar productos...'
    },
    hi: {
      'app.title': 'लैपटॉप और कंप्यूटर',
      'nav.home': 'होम',
      'nav.products': 'उत्पाद',
      'nav.cart': 'कार्ट',
      'nav.orders': 'ऑर्डर',
      'nav.vendor': 'विक्रेता डैशबोर्ड',
      'nav.language': 'भाषा',
      'product.addToCart': 'कार्ट में जोड़ें',
      'product.viewDetails': 'विवरण देखें',
      'product.price': 'कीमत',
      'product.brand': 'ब्रांड',
      'product.processor': 'प्रोसेसर',
      'product.memory': 'मेमोरी',
      'product.storage': 'स्टोरेज',
      'product.display': 'डिस्प्ले',
      'product.graphics': 'ग्राफिक्स',
      'product.category': 'श्रेणी',
      'cart.title': 'शॉपिंग कार्ट',
      'cart.empty': 'आपका कार्ट खाली है',
      'cart.total': 'कुल',
      'cart.checkout': 'चेकआउट',
      'cart.remove': 'हटाएं',
      'checkout.title': 'चेकआउट',
      'checkout.shipping': 'शिपिंग जानकारी',
      'checkout.payment': 'भुगतान जानकारी',
      'checkout.placeOrder': 'ऑर्डर दें',
      'order.success': 'ऑर्डर सफलतापूर्वक दिया गया!',
      'vendor.title': 'विक्रेता डैशबोर्ड',
      'vendor.orders': 'ऑर्डर',
      'vendor.products': 'उत्पाद',
      'chatbot.title': 'चैट सहायक',
      'chatbot.placeholder': 'हमारे लैपटॉप के बारे में कुछ भी पूछें...',
      'common.loading': 'लोड हो रहा है...',
      'common.error': 'त्रुटि हुई',
      'common.search': 'उत्पाद खोजें...'
    }
  };

  constructor() {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && this.translations[savedLang]) {
      this.currentLang.next(savedLang);
    }
  }

  setLanguage(lang: string): void {
    if (this.translations[lang]) {
      this.currentLang.next(lang);
      localStorage.setItem('selectedLanguage', lang);
    }
  }

  getCurrentLanguage(): string {
    return this.currentLang.value;
  }

  translate(key: string): string {
    const currentLang = this.getCurrentLanguage();
    return this.translations[currentLang]?.[key] || key;
  }

  getAvailableLanguages() {
    return [
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Español' },
      { code: 'hi', name: 'हिंदी' }
    ];
  }
}
