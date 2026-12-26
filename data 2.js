/* عدّل هذا الملف فقط لإضافة الصور والمنتجات.
   مسار الصورة مثال: "images/hero.webp" (اتركه فارغاً إن لم تتوفر). */
const DATA = {
  hero: "",
  gallery: ["", "", "", "", ""],
  // ترتيب الأقسام في الموقع
  categories: ["V60", "Drinks", "Sweet", "Coffee", "Non-Coffee"],
  // price: رقم بالريال، أو null إذا لم يتأكد السعر (priceOptions تحفظ الأسعار المحتملة ولا تظهر للزوار)
  // description و image اختياريان. ضع صوراً حقيقية من الكوفي فقط.
  products: [
    // ───── V60 ─────
    { name: "إثيوبي", category: "V60", price: 15, description: "", image: "" },
    { name: "كولمبي", category: "V60", price: 15, description: "", image: "" },
    { name: "سعودي", category: "V60", price: 18, description: "", image: "" },
    { name: "يمني", category: "V60", price: 18, description: "", image: "" },
    { name: "كولمبي عنب", category: "V60", price: 18, description: "", image: "" },
    { name: "إندونيسي خوخ", category: "V60", price: 18, description: "", image: "" },

    // ───── Drinks ─────
    { name: "اسبريسو", category: "Drinks", price: 10, description: "", image: "" },
    { name: "اسبريسو فاخر", category: "Drinks", price: 15, description: "", image: "" },
    { name: "أفريدو", category: "Drinks", price: 11, description: "", image: "" },
    { name: "أفريدو فاخر", category: "Drinks", price: 16, description: "", image: "" },
    { name: "أمريكانو", category: "Drinks", price: 12, description: "", image: "" },
    { name: "أمريكانو فوم", category: "Drinks", price: 14, description: "", image: "" },
    { name: "فلات وايت", category: "Drinks", price: 13, description: "", image: "" },
    { name: "كابتشينو", category: "Drinks", price: 14, description: "", image: "" },
    { name: "لاتية", category: "Drinks", price: 14, description: "", image: "" },
    { name: "سبانش لاتية", category: "Drinks", price: 16, description: "", image: "" },
    { name: "ماتشا كلاسيك", category: "Drinks", price: 16, description: "", image: "" },
    { name: "ماتشا الايا", category: "Drinks", price: 18, description: "", image: "" },
    { name: "ماتشا ستروبري", category: "Drinks", price: 18, description: "", image: "" },
    { name: "كركدية الايا", category: "Drinks", price: 12, description: "", image: "" },

    // ───── Sweet ─────
    { name: "كوكيز", category: "Sweet", price: 10, description: "", image: "" },
    { name: "تشوروز تشوكلت", category: "Sweet", price: 10, description: "", image: "" },
    { name: "تشوروز كيندر", category: "Sweet", price: 10, description: "", image: "" },
    { name: "تشوروز مكس", category: "Sweet", price: 12, description: "", image: "" },
    { name: "تشيز كيك بلوبيري", category: "Sweet", price: 22, description: "", image: "" },
    { name: "بودينق", category: "Sweet", price: 20, description: "", image: "" },

    // ───── Coffee ─────
    { name: "إسبريسو", category: "Coffee", price: 10, description: "", image: "" },
    { name: "إسبريسو فاخر", category: "Coffee", price: 15, description: "", image: "" },
    { name: "افوجاتو", category: "Coffee", price: 11, description: "", image: "" },
    { name: "افوجاتو فاخر", category: "Coffee", price: 16, description: "", image: "" },
    { name: "أمريكانو", category: "Coffee", price: 14, description: "", image: "" },
    { name: "فلات وايت", category: "Coffee", price: 13, description: "", image: "" },
    { name: "كورتادو", category: "Coffee", price: 13, description: "", image: "" },
    { name: "كابتشينو", category: "Coffee", price: 14, description: "", image: "" },
    { name: "لاتيه", category: "Coffee", price: 14, description: "", image: "" },
    { name: "Spanish لاتيه", category: "Coffee", price: 16, description: "", image: "" },

    // ───── Non-Coffee ─────
    { name: "ماتشا كلاسيك", category: "Non-Coffee", price: null, priceOptions: [14, 16], description: "", image: "" },
    { name: "ماتشا فراولة", category: "Non-Coffee", price: 16, description: "", image: "" },
    { name: "كركديه", category: "Non-Coffee", price: 14, description: "", image: "" },
    { name: "كركديه الايا", category: "Non-Coffee", price: 16, description: "", image: "" },
    { name: "باشن فروت", category: "Non-Coffee", price: 14, description: "", image: "" },
    { name: "شاهي", category: "Non-Coffee", price: 5, description: "", image: "" },
  ]
};
