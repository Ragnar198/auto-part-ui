import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';

export interface ChatMessage {
  message: string;
  isUser: boolean;
  timestamp: Date;
  isTyping?: boolean;
}

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss'],
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ transform: 'translateY(100%)', opacity: 0 }),
        animate('300ms ease-in', style({ transform: 'translateY(0%)', opacity: 1 }))
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('200ms ease-in', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class ChatbotComponent implements OnInit, AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  
  messages: ChatMessage[] = [];
  currentMessage = '';
  isOpen = false;
  isTyping = false;
  
  // Predefined responses for laptop/computer-related queries
  private responses = {
    greetings: [
      "Hello! Welcome to Laptops and Computers! How can I help you find the perfect device today?",
      "Hi there! I'm here to assist you with our extensive laptop and computer collection. What are you looking for?",
      "Welcome! I'd love to help you explore our range of laptops, gaming rigs, and workstations. How may I assist you?"
    ],
    products: {
      gaming: "Our gaming laptop collection features high-performance machines with powerful GPUs, fast processors, and advanced cooling systems. We have ASUS ROG, MSI Gaming, and Alienware series. What type of games do you plan to play?",
      business: "For business use, we recommend our professional laptops with excellent battery life, security features, and productivity tools. Check out our ThinkPad, Dell Latitude, and HP EliteBook series. What's your primary business use?",
      creative: "Our creative workstations are perfect for video editing, 3D rendering, and graphic design. They feature powerful CPUs, dedicated graphics, and high-resolution displays. Are you working with specific software?",
      budget: "We have excellent budget-friendly options that don't compromise on quality. Our entry-level laptops are perfect for students, basic work, and everyday computing. What's your budget range?",
      ultrabooks: "Our ultrabook collection offers premium thin and light laptops with long battery life and premium build quality. Perfect for professionals on the go. Do you need specific portability features?"
    },
    ordering: "You can easily place an order through our website. Browse our laptop catalog, add items to cart, and proceed to checkout. We offer secure payment options and fast shipping worldwide.",
    specs: "I can help you understand laptop specifications! Tell me about your needs - are you looking for processing power, graphics performance, battery life, or storage capacity? I'll recommend the best specs for your use case.",
    brands: "We carry top laptop brands including Apple MacBook, Dell XPS, HP Spectre, ASUS ROG, Lenovo ThinkPad, MSI Gaming, Alienware, and more. Each brand has its strengths - what matters most to you?",
    shipping: "We offer fast worldwide shipping with tracking. Delivery typically takes 3-7 business days depending on your location. We also provide express shipping options for urgent orders and free shipping on orders over $1000.",
    support: "Our technical support team is available 24/7 to help with setup, troubleshooting, and maintenance. We also provide warranty support and can help with software installation.",
    pricing: "Our prices are competitive and vary based on specifications and brand. We offer flexible payment options including installments, student discounts, and bulk pricing for businesses. Check our current deals!",
    warranty: "All laptops come with manufacturer warranty (typically 1-3 years). We also offer extended warranty options and accidental damage protection. Our support team handles all warranty claims efficiently."
  };

  ngOnInit(): void {
    this.addWelcomeMessage();
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen && this.messages.length === 1) {
      // Add a helpful prompt after welcome message
      setTimeout(() => {
        this.addBotMessage("Feel free to ask me about gaming laptops, business computers, specifications, brands, pricing, or anything else!");
      }, 1000);
    }
  }

  sendMessage(): void {
    if (this.currentMessage.trim()) {
      this.addUserMessage(this.currentMessage);
      const userMessage = this.currentMessage.toLowerCase();
      this.currentMessage = '';
      
      // Simulate typing delay
      this.showTyping();
      setTimeout(() => {
        this.hideTyping();
        this.generateResponse(userMessage);
      }, 1500);
    }
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  private addWelcomeMessage(): void {
    const welcomeMessage = this.responses.greetings[0];
    this.messages.push({
      message: welcomeMessage,
      isUser: false,
      timestamp: new Date()
    });
  }

  private addUserMessage(message: string): void {
    this.messages.push({
      message: message,
      isUser: true,
      timestamp: new Date()
    });
  }

  private addBotMessage(message: string): void {
    this.messages.push({
      message: message,
      isUser: false,
      timestamp: new Date()
    });
  }

  private showTyping(): void {
    this.isTyping = true;
    this.messages.push({
      message: '',
      isUser: false,
      timestamp: new Date(),
      isTyping: true
    });
  }

  private hideTyping(): void {
    this.isTyping = false;
    this.messages = this.messages.filter(msg => !msg.isTyping);
  }

  private generateResponse(userMessage: string): void {
    let response = '';

    // Greeting detection
    if (this.containsWords(userMessage, ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'])) {
      response = this.getRandomResponse(this.responses.greetings);
    }
    // Product inquiries
    else if (this.containsWords(userMessage, ['gaming', 'game', 'games', 'gamer', 'gaming laptop', 'fps', 'graphics card', 'gpu'])) {
      response = this.responses.products.gaming;
    }
    else if (this.containsWords(userMessage, ['business', 'work', 'office', 'professional', 'enterprise', 'corporate'])) {
      response = this.responses.products.business;
    }
    else if (this.containsWords(userMessage, ['creative', 'design', 'video editing', 'photo editing', 'rendering', 'workstation'])) {
      response = this.responses.products.creative;
    }
    else if (this.containsWords(userMessage, ['budget', 'cheap', 'affordable', 'student', 'basic', 'entry level'])) {
      response = this.responses.products.budget;
    }
    else if (this.containsWords(userMessage, ['ultrabook', 'thin', 'light', 'portable', 'travel', 'lightweight'])) {
      response = this.responses.products.ultrabooks;
    }
    // Service inquiries
    else if (this.containsWords(userMessage, ['order', 'buy', 'purchase', 'how to order', 'checkout'])) {
      response = this.responses.ordering;
    }
    else if (this.containsWords(userMessage, ['specs', 'specifications', 'processor', 'cpu', 'ram', 'memory', 'storage', 'ssd'])) {
      response = this.responses.specs;
    }
    else if (this.containsWords(userMessage, ['brand', 'brands', 'apple', 'dell', 'hp', 'asus', 'lenovo', 'msi', 'alienware'])) {
      response = this.responses.brands;
    }
    else if (this.containsWords(userMessage, ['shipping', 'delivery', 'ship', 'courier', 'tracking'])) {
      response = this.responses.shipping;
    }
    else if (this.containsWords(userMessage, ['support', 'help', 'technical', 'setup', 'install', 'troubleshoot'])) {
      response = this.responses.support;
    }
    else if (this.containsWords(userMessage, ['price', 'cost', 'pricing', 'expensive', 'cheap', 'affordable', 'discount'])) {
      response = this.responses.pricing;
    }
    else if (this.containsWords(userMessage, ['warranty', 'guarantee', 'return', 'refund', 'exchange'])) {
      response = this.responses.warranty;
    }
    // Help or support
    else if (this.containsWords(userMessage, ['help', 'assistance', 'question', 'info', 'information'])) {
      response = "I'm here to help! You can ask me about gaming laptops, business computers, creative workstations, specifications, brands, ordering process, shipping, or any other questions about our laptop collection. What would you like to know?";
    }
    // Default response
    else {
      response = "I'd be happy to help you with that! Could you please be more specific? You can ask me about gaming laptops, business computers, specifications, brands, pricing, shipping, or any other laptop-related questions.";
    }

    this.addBotMessage(response);
  }

  private containsWords(text: string, words: string[]): boolean {
    return words.some(word => text.includes(word));
  }

  private getRandomResponse(responses: string[]): string {
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private scrollToBottom(): void {
    try {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Error scrolling to bottom:', err);
    }
  }

  trackByMessage(index: number, message: ChatMessage): any {
    return message.timestamp.getTime();
  }
}
