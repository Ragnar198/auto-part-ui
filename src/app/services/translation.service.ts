import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface TranslationMap {
  [key: string]: {
    [locale: string]: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLanguageSubject = new BehaviorSubject<string>('en');
  public currentLanguage$ = this.currentLanguageSubject.asObservable();

  private translations: TranslationMap = {
    // Navigation
    'menu.products': {
      'en': 'Products',
      'hi': 'उत्पाद',
      'es': 'Productos'
    },
    'menu.vendor-dashboard': {
      'en': 'Vendor Dashboard',
      'hi': 'विक्रेता डैशबोर्ड',
      'es': 'Panel de Vendedor'
    },
    
    // Product Catalog
    'product.catalog.title': {
      'en': 'HLI Silver Jewelry Collection',
      'hi': 'HLI रजत आभूषण संग्रह',
      'es': 'Colección de Joyería de Plata HLI'
    },
    'filter.all-products': {
      'en': 'All Jewelry',
      'hi': 'सभी आभूषण',
      'es': 'Todas las Joyas'
    },
    'filter.b2c-retail': {
      'en': 'Retail Customer',
      'hi': 'खुदरा ग्राहक',
      'es': 'Cliente Minorista'
    },
    'filter.b2b-wholesale': {
      'en': 'Bulk/Wholesale',
      'hi': 'थोक',
      'es': 'Mayorista'
    },
    'product.by-vendor': {
      'en': 'Supplier:',
      'hi': 'आपूर्तिकर्ता:',
      'es': 'Proveedor:'
    },
    'product.part-number': {
      'en': 'Part #:',
      'hi': 'पार्ट नं:',
      'es': 'N° Parte:'
    },
    'product.brand': {
      'en': 'Brand:',
      'hi': 'ब्रांड:',
      'es': 'Marca:'
    },
    'product.compatibility': {
      'en': 'Fits:',
      'hi': 'फिट करता है:',
      'es': 'Compatible con:'
    },
    'product.stock': {
      'en': 'Stock:',
      'hi': 'स्टॉक:',
      'es': 'Stock:'
    },
    'product.min-quantity': {
      'en': 'Min. Quantity:',
      'hi': 'न्यूनतम मात्रा:',
      'es': 'Cantidad Mín.:'
    },
    'product.add-to-cart': {
      'en': 'Add to Cart',
      'hi': 'कार्ट में जोड़ें',
      'es': 'Añadir al Carrito'
    },
    'product.order-now': {
      'en': 'Order Now',
      'hi': 'अभी ऑर्डर करें',
      'es': 'Pedir Ahora'
    },
    'product.no-products-found': {
      'en': 'No products found',
      'hi': 'कोई उत्पाद नहीं मिला',
      'es': 'No se encontraron productos'
    },
    'product.try-adjusting-filter': {
      'en': 'Try adjusting your filter selection.',
      'hi': 'अपनी फ़िल्टर चयन को समायोजित करने का प्रयास करें।',
      'es': 'Intenta ajustar tu selección de filtros.'
    },

    // Cart
    'cart.shopping-cart': {
      'en': 'Shopping Cart',
      'hi': 'शॉपिंग कार्ट',
      'es': 'Carrito de Compras'
    },
    'cart.continue-shopping': {
      'en': 'Continue Shopping',
      'hi': 'खरीदारी जारी रखें',
      'es': 'Continuar Comprando'
    },
    'cart.each': {
      'en': 'each',
      'hi': 'प्रत्येक',
      'es': 'cada uno'
    },
    'cart.order-summary': {
      'en': 'Order Summary',
      'hi': 'ऑर्डर सारांश',
      'es': 'Resumen del Pedido'
    },
    'cart.items': {
      'en': 'Items',
      'hi': 'आइटम',
      'es': 'Artículos'
    },
    'cart.shipping': {
      'en': 'Shipping',
      'hi': 'शिपिंग',
      'es': 'Envío'
    },
    'cart.calculated-at-checkout': {
      'en': 'Calculated at checkout',
      'hi': 'चेकआउट पर गणना की गई',
      'es': 'Calculado en el checkout'
    },
    'cart.total': {
      'en': 'Total',
      'hi': 'कुल',
      'es': 'Total'
    },
    'cart.clear-cart': {
      'en': 'Clear Cart',
      'hi': 'कार्ट साफ़ करें',
      'es': 'Limpiar Carrito'
    },
    'cart.proceed-to-checkout': {
      'en': 'Proceed to Checkout',
      'hi': 'चेकआउट पर जाएं',
      'es': 'Proceder al Pago'
    },
    'cart.empty-cart': {
      'en': 'Your cart is empty',
      'hi': 'आपका कार्ट खाली है',
      'es': 'Tu carrito está vacío'
    },
    'cart.start-adding-products': {
      'en': 'Start adding beautiful jewelry to your cart!',
      'hi': 'अपने कार्ट में सुंदर आभूषण जोड़ना शुरू करें!',
      'es': '¡Comienza a añadir hermosas joyas a tu carrito!'
    },
    'cart.browse-products': {
      'en': 'Browse Jewelry',
      'hi': 'आभूषण ब्राउज़ करें',
      'es': 'Explorar Joyas'
    },

    // Categories
    'category.engine-parts': {
      'en': 'Engine Parts',
      'hi': 'इंजन पार्ट्स',
      'es': 'Partes del Motor'
    },
    'category.brake-system': {
      'en': 'Brake System',
      'hi': 'ब्रेक सिस्टम',
      'es': 'Sistema de Frenos'
    },
    'category.electrical': {
      'en': 'Electrical',
      'hi': 'इलेक्ट्रिकल',
      'es': 'Eléctrico'
    },
    'category.suspension': {
      'en': 'Suspension',
      'hi': 'सस्पेंशन',
      'es': 'Suspensión'
    },
    'category.tires-wheels': {
      'en': 'Tires & Wheels',
      'hi': 'टायर और पहिए',
      'es': 'Neumáticos y Ruedas'
    },
    'category.fluids-chemicals': {
      'en': 'Fluids & Chemicals',
      'hi': 'तरल पदार्थ और रसायन',
      'es': 'Fluidos y Químicos'
    },
    'category.lighting': {
      'en': 'Lighting',
      'hi': 'लाइटिंग',
      'es': 'Iluminación'
    },

    // Checkout
    'checkout.title': {
      'en': 'Checkout',
      'hi': 'चेकआउट',
      'es': 'Finalizar Compra'
    },
    'checkout.customer-info': {
      'en': 'Customer Information',
      'hi': 'ग्राहक जानकारी',
      'es': 'Información del Cliente'
    },
    'checkout.vehicle-info': {
      'en': 'Vehicle Information',
      'hi': 'वाहन की जानकारी',
      'es': 'Información del Vehículo'
    }
  };

  constructor() {
    // Initialize with stored language preference
    const storedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    this.currentLanguageSubject.next(storedLanguage);
  }

  setLanguage(language: string): void {
    localStorage.setItem('selectedLanguage', language);
    this.currentLanguageSubject.next(language);
  }

  getCurrentLanguage(): string {
    return this.currentLanguageSubject.value;
  }

  translate(key: string, params?: any): string {
    const currentLang = this.getCurrentLanguage();
    const translation = this.translations[key];
    
    if (!translation) {
      console.warn(`Translation not found for key: ${key}`);
      return key;
    }

    let text = translation[currentLang] || translation['en'] || key;
    
    // Simple parameter substitution
    if (params) {
      Object.keys(params).forEach(param => {
        text = text.replace(new RegExp(`{{${param}}}`, 'g'), params[param]);
      });
    }
    
    return text;
  }

  getAvailableLanguages() {
    return [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
      { code: 'es', name: 'Spanish', nativeName: 'Español' }
    ];
  }
}
