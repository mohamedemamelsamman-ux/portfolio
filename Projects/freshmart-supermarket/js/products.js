/* =========================================================================
   ملف تعديل بيانات المحل والأسعار — سهل التعديل بنفسك في أي وقت!
   =========================================================================
   طريقة تغيير أي سعر أو رقم واتساب:
   1. افتح هذا الملف بأي محرر نصوص (حتى المفكرة Notepad أو VS Code).
   2. لتغيير رقم الواتساب الذي يستقبل الطلبات: عدّل قيمة whatsappNumber
      بصيغة دولية بدون علامة + (مثال لمصر: "201012345678").
   3. لتغيير سعر أي منتج: ابحث عن اسم المنتج داخل قائمة PRODUCTS بالأسفل
      وعدّل الرقم أمام كلمة price: (والسعر القديم قبل الخصم oldPrice أو null).
   4. لإيقاف منتج مؤقتاً عند نفاذ الكمية: غيّر available: true إلى false.
   5. احفظ الملف (Ctrl + S) وسيظهر السعر الجديد على الموقع فوراً!
   ========================================================================= */

window.STORE_CONFIG = {
  whatsappNumber: "201000007788", // رقم واتساب تجريبي آمن — ضع رقمك الحقيقي هنا
  phoneDisplay: "+20 100 000 7788",
  landlineDisplay: "02 3330 0011",
  deliveryFee: 15, // رسوم التوصيل بالجنيه (ضع 0 لو التوصيل مجاني)
  currency: { ar: "ج.م", en: "EGP" },
  storeName: { ar: "سوبر ماركت البركة", en: "Al-Baraka Fresh Market" },
  address: {
    ar: "18 شارع التحرير، الدقي، الجيزة — بجوار محطة مترو الدقي",
    en: "18 El-Tahrir St., Dokki, Giza — Next to Dokki Metro Station"
  },
  hoursWeek: "8:00 AM – 1:00 AM",
  hoursFri: "9:00 AM – 2:00 AM"
};

window.PRODUCTS = [
  {
    id: "prod-1",
    category: "produce",
    iconType: "tomato",
    available: true,
    badge: { ar: "طازة اليوم", en: "Fresh Today" },
    name: { ar: "طماطم بلدي فرز أول", en: "Fresh Farm Tomatoes" },
    unit: { ar: "1 كجم", en: "1 kg" },
    price: 18,
    oldPrice: 24
  },
  {
    id: "prod-2",
    category: "produce",
    iconType: "apple",
    available: true,
    badge: { ar: "خصم 15%", en: "15% OFF" },
    name: { ar: "تفاح أحمر سكري مستورد", en: "Crisp Red Apples" },
    unit: { ar: "1 كجم", en: "1 kg" },
    price: 75,
    oldPrice: 88
  },
  {
    id: "prod-3",
    category: "dairy",
    iconType: "milk",
    available: true,
    badge: { ar: "الأكثر طلباً", en: "Best Seller" },
    name: { ar: "لبن طبيعي كامل الدسم", en: "Full Cream Fresh Milk" },
    unit: { ar: "1 لتر", en: "1 Liter" },
    price: 42,
    oldPrice: null
  },
  {
    id: "prod-4",
    category: "dairy",
    iconType: "cheese",
    available: true,
    badge: { ar: "عرض خاص", en: "Special Deal" },
    name: { ar: "جبنة بيضاء طبيعي برميلي", en: "Creamy White Feta Cheese" },
    unit: { ar: "500 جم", en: "500 g" },
    price: 68,
    oldPrice: 78
  },
  {
    id: "prod-5",
    category: "pantry",
    iconType: "rice",
    available: true,
    badge: null,
    name: { ar: "أرز مصري فاخر حبة عريضة", en: "Premium Egyptian White Rice" },
    unit: { ar: "1 كجم", en: "1 kg" },
    price: 34,
    oldPrice: 38
  },
  {
    id: "prod-6",
    category: "pantry",
    iconType: "oil",
    available: true,
    badge: { ar: "توفير", en: "Value Pack" },
    name: { ar: "زيت عباد شمس نقي للقلي والطهي", en: "Pure Sunflower Cooking Oil" },
    unit: { ar: "800 مل", en: "800 ml" },
    price: 72,
    oldPrice: 85
  },
  {
    id: "prod-7",
    category: "bakery",
    iconType: "bread",
    available: true,
    badge: { ar: "ساخن يومياً", en: "Baked Daily" },
    name: { ar: "توست وخبز الحبوب الكاملة", en: "Whole Grain Fresh Loaf" },
    unit: { ar: "باكيت 500 جم", en: "500 g Loaf" },
    price: 28,
    oldPrice: null
  },
  {
    id: "prod-8",
    category: "bakery",
    iconType: "coffee",
    available: true,
    badge: null,
    name: { ar: "بن تركي محوّج فاخر (وسط)", en: "Roasted Spiced Turkish Coffee" },
    unit: { ar: "200 جم", en: "200 g" },
    price: 95,
    oldPrice: 110
  },
  {
    id: "prod-9",
    category: "household",
    iconType: "clean",
    available: true,
    badge: { ar: "عرض التوفير", en: "Bundle Deal" },
    name: { ar: "مسحوق غسيل أوتوماتيك", en: "Automatic Laundry Detergent" },
    unit: { ar: "2.5 كجم", en: "2.5 kg" },
    price: 165,
    oldPrice: 195
  },
  {
    id: "prod-10",
    category: "pantry",
    iconType: "rice",
    available: true,
    badge: null,
    name: { ar: "مكرونة إيطاليانو سباغيتي / بينا", en: "Premium Durum Pasta" },
    unit: { ar: "400 جم", en: "400 g" },
    price: 22,
    oldPrice: null
  }
];
