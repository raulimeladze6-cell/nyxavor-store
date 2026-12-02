import type { Localized } from "@/i18n/dictionary";

export type LegalSlug =
  | "shipping"
  | "returns"
  | "privacy"
  | "terms"
  | "contact";
export const LEGAL_SLUGS: LegalSlug[] = [
  "shipping",
  "returns",
  "privacy",
  "terms",
  "contact",
];

type Section = { heading: Localized; body: Localized };
type Page = { title: Localized; sections: Section[] };

export const legalPages: Record<LegalSlug, Page> = {
  shipping: {
    title: {
      en: "Shipping Policy",
      ka: "მიწოდების პოლიტიკა",
      ru: "Политика доставки",
      de: "Versandkosten",
      es: "Política de envío",
      fr: "Politique de livraison",
      it: "Politica di spedizione",
      tr: "Kargo Politikası",
      zh: "配送政策",
      ja: "配送ポリシー",
      ar: "سياسة الشحن",
      pt: "Política de Envio",
      pl: "Polityka wysyłki",
      uk: "Політика доставки",
    },
    sections: [
      {
        heading: { en: "Processing time", ka: "დამუშავების დრო" },
        body: {
          en: "Orders are processed within 1–3 business days after payment is confirmed.",
          ka: "შეკვეთა მუშავდება გადახდის დადასტურებიდან 1-3 სამუშაო დღეში.",
        },
      },
      {
        heading: { en: "Delivery time", ka: "მიწოდების ვადა" },
        body: {
          en: "Products are shipped from partner fulfillment warehouses (CJ Dropshipping). Delivery usually takes between 8 and 50 days depending on the product, the warehouse and your destination country. These are estimates, not guaranteed delivery dates.",
          ka: "პროდუქტი იგზავნება პარტნიორი საწყობებიდან (CJ Dropshipping). მიწოდებას ჩვეულებრივ სჭირდება 8-დან 50 დღემდე, პროდუქტის, საწყობისა და დანიშნულების ქვეყნის მიხედვით. ეს ვადები სავარაუდოა და გარანტირებული არ არის.",
        },
      },
      {
        heading: { en: "Tracking", ka: "თვალთვალი" },
        body: {
          en: "When tracking information becomes available for your parcel, we will send it to you by email.",
          ka: "როცა ამანათის თვალთვალის ინფორმაცია ხელმისაწვდომი გახდება, გამოგიგზავნით ელფოსტით.",
        },
      },
      {
        heading: {
          en: "Late or lost parcels",
          ka: "დაგვიანებული ან დაკარგული ამანათი",
        },
        body: {
          en: "If your parcel is very late or appears to be lost, write to us at {email} with your order number and we will arrange a re-shipment or a refund.",
          ka: "თუ ამანათი ძალიან აგვიანდება ან დაკარგულად ჩანს, მოგვწერეთ {email}-ზე შეკვეთის ნომრით და შევთავაზებთ ხელახლა გაგზავნას ან თანხის დაბრუნებას.",
        },
      },
      {
        heading: { en: "Delivery address", ka: "მიწოდების მისამართი" },
        body: {
          en: "Please check your address carefully before placing the order. If you notice a mistake, contact us as soon as possible at {email}.",
          ka: "შეკვეთის გაფორმებამდე გულდასმით შეამოწმეთ მისამართი. თუ შეცდომას შეამჩნევთ, რაც შეიძლება სწრაფად მოგვწერეთ {email}-ზე.",
        },
      },
    ],
  },
  returns: {
    title: {
      en: "Returns Policy",
      ka: "დაბრუნების პოლიტიკა",
      ru: "Политика возврата",
      de: "Rückgaberecht",
      es: "Política de devoluciones",
      fr: "Politique de retours",
      it: "Politica di reso",
      tr: "İade Politikası",
      zh: "退货政策",
      ja: "返品ポリシー",
      ar: "سياسة الإرجاع",
      pt: "Política de Reembolso",
      pl: "Polityka zwrotów",
      uk: "Політика повернення",
    },
    sections: [
      {
        heading: { en: "14-day returns", ka: "14 დღიანი დაბრუნება" },
        body: {
          en: "You may request a return within 14 days of receiving your order if the item is unused and in its original packaging.",
          ka: "შეგიძლიათ მოითხოვოთ დაბრუნება შეკვეთის მიღებიდან 14 დღის განმავლობაში, თუ ნივთი გამოუყენებელია და ორიგინალ შეფუთვაშია.",
        },
      },
      {
        heading: { en: "How to return", ka: "როგორ დავაბრუნოთ" },
        body: {
          en: "Write to us at {email} with your order number and the reason for the return. We will reply with return instructions. Please do not send anything back before you hear from us.",
          ka: "მოგვწერეთ {email}-ზე შეკვეთის ნომრითა და დაბრუნების მიზეზით. პასუხად გამოგიგზავნით დაბრუნების ინსტრუქციას. გთხოვთ, ჩვენგან პასუხამდე არაფერი გამოგზავნოთ.",
        },
      },
      {
        heading: { en: "Return shipping cost", ka: "დაბრუნების ფასი" },
        body: {
          en: "Unless the item is defective, damaged or not what you ordered, the cost of returning it is paid by the customer.",
          ka: "თუ ნივთი ხარვეზიანია, დაზიანებულია ან არ შეესაბამება შეკვეთას, დაბრუნების ხარჯს ჩვენ ვფარავთ. სხვა შემთხვევაში დაბრუნების ხარჯი მყიდველს ეკისრება.",
        },
      },
      {
        heading: {
          en: "Defective, damaged or wrong items",
          ka: "ხარვეზიანი, დაზიანებული ან არასწორი ნივთი",
        },
        body: {
          en: "If your item arrives defective, damaged or different from what you ordered, contact us within 14 days of receiving it and attach photos. We will send a replacement or refund you.",
          ka: "თუ ნივთი ხარვეზიანი, დაზიანებული ან შეკვეთისგან განსხვავებული მოგივიდათ, მიღებიდან 14 დღეში დაგვიკავშირდით და ფოტოები დაურთეთ. გამოგიგზავნით ახალს ან დაგიბრუნებთ თანხას.",
        },
      },
      {
        heading: { en: "Refunds", ka: "თანხის დაბრუნება" },
        body: {
          en: "Once we receive and check the returned item, the refund is made to the original payment method within 14 days.",
          ka: "დაბრუნებული ნივთის მიღებისა და შემოწმების შემდეგ თანხა თავდაპირველ გადახდის მეთოდზე 14 დღეში დაგიბრუნდებათ.",
        },
      },
    ],
  },
  privacy: {
    title: {
      en: "Privacy Policy",
      ka: "კონფიდენციალურობის პოლიტიკა",
      ru: "Политика конфиденциальности",
      de: "Datenschutz",
      es: "Política de privacidad",
      fr: "Politique de confidentialité",
      it: "Informativa sulla privacy",
      tr: "Gizlilik Politikası",
      zh: "隐私政策",
      ja: "プライバシーポリシー",
      ar: "سياسة الخصوصية",
      pt: "Política de Privacidade",
      pl: "Polityka prywatności",
      uk: "Політика конфіденційності",
    },
    sections: [
      {
        heading: { en: "Who we are", ka: "ვინ ვართ ჩვენ" },
        body: {
          en: "Nyxavor Store is an online store. You can contact us about your personal data at {email}.",
          ka: "Nyxavor Store არის ონლაინ მაღაზია. პირად მონაცემებთან დაკავშირებით შეგიძლიათ მოგვწეროთ {email}-ზე.",
        },
      },
      {
        heading: { en: "Data we collect", ka: "რა მონაცემებს ვაგროვებთ" },
        body: {
          en: "When you create an account or place an order we collect your name, email address, phone number, shipping address, the contents of your order, any notes you add, and your language and currency choice.",
          ka: "ანგარიშის შექმნისას ან შეკვეთის გაფორმებისას ვაგროვებთ თქვენს სახელს, ელფოსტას, ტელეფონს, მისამართს, შეკვეთის შემადგენლობას, თქვენს მიერ დამატებულ შენიშვნას და ენისა და ვალუტის არჩევანს.",
        },
      },
      {
        heading: { en: "Why we use it", ka: "რისთვის ვიყენებთ" },
        body: {
          en: "We use your data to process and deliver your order, to contact you about it, to answer your questions, and to meet legal and accounting obligations.",
          ka: "მონაცემებს ვიყენებთ შეკვეთის დასამუშავებლად და მისაწოდებლად, შეკვეთასთან დაკავშირებით თქვენთან კონტაქტისთვის, კითხვებზე საპასუხოდ და კანონისმიერი და საბუღალტრო ვალდებულებების შესასრულებლად.",
        },
      },
      {
        heading: { en: "Who receives your data", ka: "ვინ იღებს მონაცემებს" },
        body: {
          en: "We share data only with the services needed to run the store: Supabase (database and accounts), Vercel (website hosting and analytics), Resend (order emails), Crisp (customer chat), our payment provider once online payments are enabled, and CJ Dropshipping together with delivery carriers, who need your name, address and phone number to deliver your parcel. We do not sell your data.",
          ka: "მონაცემებს ვუზიარებთ მხოლოდ მაღაზიის მუშაობისთვის საჭირო სერვისებს: Supabase (მონაცემთა ბაზა და ანგარიშები), Vercel (ვებგვერდის ჰოსტინგი და ანალიტიკა), Resend (შეკვეთის ელფოსტა), Crisp (მომხმარებელთა ჩატი), გადახდის პროვაიდერი (ონლაინ გადახდის ჩართვის შემდეგ), ასევე CJ Dropshipping და მიმწოდებელი გადამზიდავები, რომელთაც ამანათის მისაწოდებლად გჭირდებათ თქვენი სახელი, მისამართი და ტელეფონი. მონაცემებს არ ვყიდით.",
        },
      },
      {
        heading: {
          en: "International transfers",
          ka: "მონაცემების საზღვარგარეთ გადაცემა",
        },
        body: {
          en: "Some of these services and fulfillment warehouses are located outside your country, including outside the European Union, so your data may be processed there.",
          ka: "ზოგიერთი ეს სერვისი და საწყობი თქვენი ქვეყნის, მათ შორის ევროკავშირის, გარეთ მდებარეობს, ამიტომ მონაცემები იქ შეიძლება დამუშავდეს.",
        },
      },
      {
        heading: { en: "Payments", ka: "გადახდები" },
        body: {
          en: "When online payments are enabled, card details are handled by the payment provider. We do not store your card number.",
          ka: "ონლაინ გადახდის ჩართვის შემდეგ ბარათის მონაცემებს გადახდის პროვაიდერი ამუშავებს. ბარათის ნომერს ჩვენ არ ვინახავთ.",
        },
      },
      {
        heading: {
          en: "Cookies and local storage",
          ka: "ქუქიები და ლოკალური მეხსიერება",
        },
        body: {
          en: "We store your cart, language, currency and theme in your browser. The Crisp chat widget may set its own cookies. Vercel Analytics measures page visits. The chat and the statistics are loaded only if you accept them in the cookie banner.",
          ka: "კალათას, ენას, ვალუტასა და თემას თქვენს ბრაუზერში ვინახავთ. Crisp ჩატის ვიჯეტმა შეიძლება საკუთარი ქუქიები გამოიყენოს. Vercel Analytics ზომავს გვერდების ვიზიტებს. ჩატი და სტატისტიკა იტვირთება მხოლოდ იმ შემთხვევაში, თუ ქუქიების ბანერში დაეთანხმებით.",
        },
      },
      {
        heading: { en: "How long we keep data", ka: "რამდენ ხანს ვინახავთ" },
        body: {
          en: "We keep order data for as long as needed to fulfil the order and to meet legal and accounting requirements. Account data is kept until you ask us to delete it.",
          ka: "შეკვეთის მონაცემებს ვინახავთ იმდენ ხანს, რამდენიც საჭიროა შეკვეთის შესასრულებლად და კანონისმიერი და საბუღალტრო მოთხოვნების დასაკმაყოფილებლად. ანგარიშის მონაცემებს ვინახავთ, სანამ წაშლას არ მოგვთხოვთ.",
        },
      },
      {
        heading: { en: "Your rights", ka: "თქვენი უფლებები" },
        body: {
          en: "You can ask us to access, correct, delete, restrict or export your personal data, and you can object to its use. Write to {email}. You also have the right to complain to your local data protection authority.",
          ka: "შეგიძლიათ მოგვთხოვოთ თქვენს პირად მონაცემებზე წვდომა, მათი გასწორება, წაშლა, დამუშავების შეზღუდვა ან გადმოცემა, და შეგიძლიათ გააპროტესტოთ მათი გამოყენება. მოგვწერეთ {email}-ზე. ასევე გაქვთ უფლება, საჩივრით მიმართოთ თქვენი ქვეყნის მონაცემთა დაცვის ორგანოს.",
        },
      },
    ],
  },
  terms: {
    title: {
      en: "Terms of Service",
      ka: "გამოყენების წესები",
      ru: "Условия использования",
      de: "Nutzungsbedingungen",
      es: "Términos de servicio",
      fr: "Conditions d'utilisation",
      it: "Termini di servizio",
      tr: "Kullanım Şartları",
      zh: "服务条款",
      ja: "利用規約",
      ar: "شروط الخدمة",
      pt: "Termos de Serviço",
      pl: "Warunki korzystania",
      uk: "Умови використання",
    },
    sections: [
      {
        heading: { en: "Demo mode", ka: "დემო-რეჟიმი" },
        body: {
          en: "While the store is marked as a demonstration, products are for testing, orders are not fulfilled and no real payments are accepted. Please do not enter real payment details.",
          ka: "სანამ მაღაზია დემონსტრაციად არის მონიშნული, პროდუქტები სატესტოა, შეკვეთები არ სრულდება და რეალური გადახდები არ მიიღება. გთხოვთ, რეალური გადახდის მონაცემები არ შეიყვანოთ.",
        },
      },
      {
        heading: { en: "Orders", ka: "შეკვეთები" },
        body: {
          en: "Placing an order is an offer to buy. A contract is formed when we confirm the order by email. We may cancel an order, with a full refund, if an item is unavailable or a price was shown by mistake.",
          ka: "შეკვეთის გაფორმება ყიდვის შეთავაზებაა. ხელშეკრულება დაიდება, როცა შეკვეთას ელფოსტით დავადასტურებთ. თუ ნივთი ხელმისაწვდომი არ არის ან ფასი შეცდომით იყო მითითებული, შეკვეთა შეიძლება გავაუქმოთ და თანხა სრულად დაგიბრუნოთ.",
        },
      },
      {
        heading: { en: "Prices", ka: "ფასები" },
        body: {
          en: "Prices are set in US dollars. Other currencies are shown as approximate conversions for convenience.",
          ka: "ფასები დადგენილია აშშ დოლარში. სხვა ვალუტები მოხერხებულობისთვის სავარაუდო კონვერტაციითაა ნაჩვენები.",
        },
      },
      {
        heading: { en: "Delivery and returns", ka: "მიწოდება და დაბრუნება" },
        body: {
          en: "Delivery times and return conditions are described in our Shipping Policy and Returns Policy, which form part of these terms.",
          ka: "მიწოდების ვადები და დაბრუნების პირობები აღწერილია მიწოდებისა და დაბრუნების პოლიტიკაში, რომლებიც ამ წესების ნაწილია.",
        },
      },
      {
        heading: { en: "Product information", ka: "პროდუქტის ინფორმაცია" },
        body: {
          en: "We try to describe products accurately. Colors and details may differ slightly from the photos.",
          ka: "პროდუქტებს რაც შეიძლება ზუსტად ვაღწერთ. ფერები და დეტალები ფოტოებისგან ოდნავ შეიძლება განსხვავდებოდეს.",
        },
      },
      {
        heading: { en: "Liability", ka: "პასუხისმგებლობა" },
        body: {
          en: "Nothing in these terms limits your legal rights as a consumer. Beyond that, we are not liable for indirect losses to the extent the law allows.",
          ka: "ეს წესები არ ზღუდავს თქვენს კანონისმიერ უფლებებს, როგორც მომხმარებლისას. ამის გარდა, არაპირდაპირ ზარალზე პასუხს არ ვაგებთ კანონით დაშვებულ ფარგლებში.",
        },
      },
      {
        heading: { en: "Questions", ka: "შეკითხვები" },
        body: {
          en: "If you have questions about these terms, write to {email}.",
          ka: "ამ წესებთან დაკავშირებული შეკითხვებისთვის მოგვწერეთ {email}-ზე.",
        },
      },
    ],
  },
  contact: {
    title: {
      en: "Contact",
      ka: "კონტაქტი",
      ru: "Контакты",
      de: "Kontakt",
      es: "Contacto",
      fr: "Contact",
      it: "Contatti",
      tr: "İletişim",
      zh: "联系我们",
      ja: "お問い合わせ",
      ar: "اتصل بنا",
      pt: "Contato",
      pl: "Kontakt",
      uk: "Контакти",
    },
    sections: [
      {
        heading: { en: "Email", ka: "ელფოსტა" },
        body: {
          en: "Write to us at {email}. If your question is about an order, please include the email address you used and the order number shown after checkout.",
          ka: "მოგვწერეთ {email}-ზე. თუ შეკითხვა შეკვეთას ეხება, მიუთითეთ ელფოსტა, რომლითაც შეუკვეთეთ, და შეკვეთის ნომერი, რომელიც გაფორმების შემდეგ გამოჩნდა.",
        },
      },
      {
        heading: { en: "Reply time", ka: "პასუხის ვადა" },
        body: {
          en: "We aim to reply within 2 business days.",
          ka: "ვცდილობთ, 2 სამუშაო დღეში გიპასუხოთ.",
        },
      },
      {
        heading: { en: "Live chat", ka: "ონლაინ ჩატი" },
        body: {
          en: "When available, you can also use the chat widget at the bottom of the page.",
          ka: "ხელმისაწვდომობის შემთხვევაში შეგიძლიათ გამოიყენოთ გვერდის ქვედა კუთხეში არსებული ჩატიც.",
        },
      },
    ],
  },
};
