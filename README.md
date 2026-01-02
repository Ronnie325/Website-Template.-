# 🛍️ Premium Webshop Template

Een moderne, universeel herbruikbare webshop layout met premium design en volledig responsive interface.

## ✨ Features

### Design
- 🎨 **Modern Dark Theme** - Stijlvol donker kleurenschema met gradients
- 💫 **Smooth Animations** - Vloeiende overgangen en micro-interacties
- 📱 **Fully Responsive** - Werkt perfect op desktop, tablet en mobiel
- 🎯 **Glassmorphism Effects** - Moderne blur en transparantie effecten

### Functionaliteit
- 🛒 **Shopping Cart** - Volledig werkende winkelwagen met sidebar
- 🔍 **Search Functionality** - Zoekfunctie voor producten
- 🏷️ **Product Filters** - Filter producten op categorie en badges
- ⭐ **Product Ratings** - Sterrenbeoordeling systeem
- 📧 **Newsletter Signup** - Nieuwsbrief aanmelding in footer
- 🎪 **Category Browse** - Duidelijke categorieën sectie

## 🚀 Gebruik

### Direct openen
1. Open `index.html` in je browser
2. Klaar! De webshop is direct te gebruiken

### Live Server (aanbevolen)
Voor de beste ervaring, gebruik een lokale server:
```bash
# Met Python
python -m http.server 8000

# Met Node.js (npx)
npx serve

# Met VS Code Live Server extensie
Rechtermuisklik op index.html > "Open with Live Server"
```

## 📁 Bestanden Structuur

```
webshop/
│
├── index.html      # Hoofd HTML bestand
├── style.css       # Alle styling en design
├── script.js       # Interactiviteit en functionaliteit
└── README.md       # Documentatie
```

## 🎨 Aanpassen

### Kleuren wijzigen
Open `style.css` en pas de CSS variabelen aan (regel 7-32):

```css
:root {
    --primary: hsl(260, 85%, 58%);        /* Hoofdkleur */
    --secondary: hsl(340, 82%, 52%);      /* Secundaire kleur */
    --accent: hsl(180, 100%, 42%);        /* Accent kleur */
    /* ... meer kleuren */
}
```

### Producten toevoegen
Open `script.js` en voeg producten toe aan de `state.products` array:

```javascript
{
    id: 7,
    name: 'Jouw Product Naam',
    category: 'Categorie',
    price: 99.99,
    originalPrice: 149.99,  // Optioneel voor sale items
    icon: '🎁',              // Emoji icon
    badge: 'new',            // 'new', 'sale', 'popular', of weglaten
    rating: 5,               // 1-5 sterren
    reviews: 100
}
```

### Logo en Branding aanpassen
In `index.html`, zoek naar de `.logo` elementen:

```html
<a href="#" class="logo">
    <span class="logo-icon">✦</span>
    <span class="logo-text">JouwMerkNaam</span>
</a>
```

### Categorieën aanpassen
In `index.html`, sectie `categories-grid`:

```html
<div class="category-card">
    <div class="category-image"><div class="category-icon">🎯</div></div>
    <h3 class="category-name">Jouw Categorie</h3>
    <p class="category-count">X+ producten</p>
</div>
```

## 🔧 Technologieën

- **HTML5** - Semantische markup
- **CSS3** - Modern styling met CSS Variables, Flexbox & Grid
- **Vanilla JavaScript** - Geen dependencies, pure JS
- **Google Fonts** - Inter & Outfit lettertypen

## 📱 Responsive Breakpoints

- **Desktop**: > 968px
- **Tablet**: 640px - 968px
- **Mobile**: < 640px

## 🎯 Gebruik Cases

Deze template is perfect voor:
- E-commerce websites
- Online winkels
- Product catalogi
- Marketplace platforms
- Fashion stores
- Tech shops
- En meer!

## ⚡ Performance

- Geen externe frameworks (snel laden)
- Geoptimaliseerde CSS met variabelen
- Lazy loading voor smooth scrolling
- Minimal JavaScript overhead

## 🎨 Design Philosophie

Het design volgt moderne webdesign principes:
1. **Visual Hierarchy** - Duidelijke informatie architectuur
2. **White Space** - Ruimte voor ademruimte
3. **Consistency** - Uniforme design patterns
4. **Interactivity** - Engaging hover states en animaties
5. **Accessibility** - Duidelijke labels en semantische HTML

## 🔮 Toekomstige Uitbreidingen

Mogelijke uitbreidingen voor deze template:
- [ ] Product detail pagina's
- [ ] Checkout flow
- [ ] User accounts / login
- [ ] Product zoek met autocomplete
- [ ] Wishlist functionaliteit
- [ ] Product vergelijking
- [ ] Backend integratie (API)
- [ ] Payment gateway integratie

## 📄 Licentie

Deze template is vrij te gebruiken voor persoonlijke en commerciële projecten.

## 🤝 Bijdragen

Voel je vrij om deze template aan te passen aan jouw behoeften!

---

**Gemaakt met 💜 voor moderne webshops**
