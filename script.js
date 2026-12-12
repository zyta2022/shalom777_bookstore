"use strict";

(() => {
  const STORAGE_KEY = "shalom777.cart.v1";
  const MAX_HISTORY = 30;
  const MAX_SETTING_BUDGET = 100000;
  const MAX_SETTING_QUANTITY = 30;
  const DEMO_NOTICE_TEXT =
    "書籍價格與可供數量僅供前端操作示範。福音文創商品依列表所示價格與初始庫存進行前端檢查；庫存未連接後端，不提供跨使用者或裝置同步。";

  const categoryNames = {
    theology: "神學",
    devotion: "靈修",
    bible: "聖經研究",
    faith: "信仰生活",
    literature: "基督教文學",
    other: "其他",
    bookmark: "福音書籤",
    mug: "福音馬克杯",
    tote: "福音帆布袋",
    card: "經文卡片",
    "faith-gift": "信仰主題禮品",
  };

  // 書名與封面取自 image/books；價格和數量刻意使用可辨識的示意資料。
  const bookSamples = [
    ["book-dp-autobiography", "大衛鮑森自傳", "大衛鮑森", "image/books/01-大衛鮑森-大衛鮑森自傳.jpg", "other", 320, false, ["自傳", "見證"]],
    ["book-dp-new-testament", "新約縱覽", "大衛鮑森", "image/books/01-大衛鮑森-新約縱覽.jpg", "bible", 320, true, ["新約", "聖經研究"]],
    ["book-dp-truth-spirit", "真道與聖靈", "大衛鮑森", "image/books/01-大衛鮑森-真道與聖靈.jpg", "theology", 320, false, ["真道", "聖靈"]],
    ["book-dp-covenant", "與神立約", "大衛鮑森", "image/books/01-大衛鮑森-與神立約.jpg", "theology", 320, false, ["立約", "信仰"]],
    ["book-dp-old-testament", "舊約縱覽", "大衛鮑森", "image/books/01-大衛鮑森-舊約縱覽.jpg", "bible", 320, true, ["舊約", "聖經研究"]],
    ["book-lewis-screwtape", "小心魔鬼很聰明", "C.S. 魯益師", "image/books/02-CS魯益師-小心魔鬼很聰明.jpg", "literature", 320, false, ["寓言", "信仰"]],
    ["book-lewis-pain", "痛苦的奧秘", "C.S. 魯益師", "image/books/02-CS魯益師-痛苦的奧秘.jpg", "theology", 320, true, ["苦難", "信仰"]],
    ["book-lewis-narnia", "納尼亞傳奇套書", "C.S. 魯益師", "image/books/02-CS魯益師-納尼亞傳奇套書.jpg", "literature", 320, true, ["奇幻", "文學"]],
    ["book-bunyan-pilgrim", "天路歷程", "約翰班揚", "image/books/03-約翰班揚-天路歷程.jpg", "literature", 320, false, ["寓意文學", "信仰"]],
    ["book-stormie-husband", "如何為你丈夫禱告", "史多美・奧瑪森", "image/books/04-史多美奧瑪森-如何為你丈夫禱告.jpg", "devotion", 320, false, ["禱告", "家庭"]],
    ["book-stormie-wife", "如何為你妻子禱告", "史多美・奧瑪森", "image/books/04-史多美奧瑪森-如何為你妻子禱告.jpg", "devotion", 320, false, ["禱告", "家庭"]],
    ["book-stormie-adult-child", "如何為你成年的孩子禱告", "史多美・奧瑪森", "image/books/04-史多美奧瑪森-如何為你成年的孩子禱告.jpg", "devotion", 320, false, ["禱告", "家庭"]],
    ["book-stormie-marriage", "如何為婚姻的難題禱告", "史多美・奧瑪森", "image/books/04-史多美奧瑪森-如何為婚姻的難題禱告.jpg", "devotion", 320, false, ["禱告", "婚姻"]],
    ["book-joyce-battlefield", "心思的戰場", "喬依絲・邁爾", "image/books/05-喬依絲邁爾-心思的戰場.jpg", "faith", 320, true, ["思想", "生命成長"]],
    ["book-joyce-thoughts", "逆轉人生的思想", "喬依絲・邁爾", "image/books/05-喬依絲邁爾-逆轉人生的思想.jpg", "faith", 320, false, ["思想", "信仰生活"]],
    ["book-stott-jesus-invitation", "耶穌的邀請", "約翰斯托得", "image/books/07-約翰斯托得-耶穌的邀請.jpg", "theology", 320, false, ["耶穌", "信仰"]],
    ["book-stott-gospel-power", "福音的大能", "約翰斯托得", "image/books/07-約翰斯托得-福音的大能.jpg", "theology", 320, false, ["福音", "信仰"]],
    ["book-stott-new-community", "上帝的新群體", "約翰斯托得", "image/books/07-約翰斯托得-上帝的新群體.jpg", "bible", 320, false, ["教會", "聖經研究"]],
    ["book-tozer-supernatural-experience", "超自然的經歷", "陶恕", "image/books/06-陶恕-超自然的經歷.jpg", "faith", 320, false, ["信仰生活", "屬靈經歷"]],
    ["book-tozer-root-of-righteous", "義人之根", "陶恕", "image/books/06-陶恕-義人之根.jpg", "theology", 320, false, ["信仰", "屬靈生命"]],
    ["book-tozer-pursuit-of-god", "渴慕神", "陶恕", "image/books/06-陶恕-渴慕神.jpg", "devotion", 320, false, ["敬拜", "靈修"]],
    ["book-bunyan-pilgrim-picture-book", "天路歷程繪本", "約翰班揚", "image/books/03-約翰班揚-天路歷程繪本.jpg", "literature", 320, false, ["天路歷程", "繪本"]],
  ].map(([id, name, author, image, category, price, featured, tags]) => ({
    id,
    name,
    type: "used-book",
    category,
    author,
    publisher: "待確認（示意商品資料）",
    price,
    condition: "品況待確認（示意商品資料）",
    description: `${name}。商品介紹與實際版本待品牌確認；此筆資料只用於操作示範。`,
    image,
    stock: 3,
    featured,
    tags,
    specifications: [],
    customization: "非客製商品",
    demo: true,
  }));

  const giftSamples = [
    {
      id: "gift-bookmark-01",
      name: "福音書籤－人物插畫款",
      type: "gift",
      category: "bookmark",
      author: "",
      publisher: "",
      price: 50,
      condition: "材質與尺寸資訊待確認。",
      description: "圖片呈現附綠色掛繩的人物插畫書籤；材質、尺寸及實際款式待確認。",
      image: "image/gifts/福音書籤-01.jpg",
      imageAlt: "彩色人物插畫書籤，附綠色掛繩",
      images: [{ src: "image/gifts/福音書籤-01.jpg", alt: "彩色人物插畫書籤，附綠色掛繩", width: 609, height: 504 }],
      stock: 100,
      inventoryStatus: "有庫存",
      status: "有庫存",
      featured: true,
      tags: ["福音書籤", "書籤", "人物插畫", "福音文創", "文創商品"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: false,
    },
    {
      id: "gift-bookmark-02",
      name: "福音書籤－文字插畫款",
      type: "gift",
      category: "bookmark",
      author: "",
      publisher: "",
      price: 80,
      condition: "材質與尺寸資訊待確認。",
      description: "圖片呈現淺色系文字與插畫書籤；實際圖樣、材質與尺寸待確認。",
      image: "image/gifts/福音書籤-02.jpg",
      imageAlt: "多款淺色系文字與插畫書籤",
      images: [{ src: "image/gifts/福音書籤-02.jpg", alt: "多款淺色系文字與插畫書籤", width: 1000, height: 1000 }],
      stock: 60,
      inventoryStatus: "有庫存",
      status: "有庫存",
      featured: false,
      tags: ["福音書籤", "書籤", "文字插畫", "福音文創", "文創商品"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: false,
    },
    {
      id: "gift-bookmark-03",
      name: "福音書籤－十字架造型款",
      type: "gift",
      category: "bookmark",
      author: "",
      publisher: "",
      price: 100,
      condition: "材質與尺寸資訊待確認。",
      description: "圖片呈現十字架造型書籤及包裝；材質、尺寸與款式資訊待確認。",
      image: "image/gifts/福音書籤-03.jpg",
      imageAlt: "十字架造型商品，置於商品包裝中",
      images: [{ src: "image/gifts/福音書籤-03.jpg", alt: "十字架造型商品，置於商品包裝中", width: 500, height: 500 }],
      stock: 120,
      inventoryStatus: "有庫存",
      featured: false,
      tags: ["福音書籤", "書籤", "十字架造型", "福音文創", "文創商品"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: false,
    },
    {
      id: "gift-mug-01",
      name: "福音馬克杯－花卉圖樣款",
      type: "gift",
      category: "mug",
      author: "",
      publisher: "",
      price: 500,
      condition: "材質、容量與尺寸資訊待確認。",
      description: "圖片呈現花卉圖樣馬克杯與紙盒包裝；材質、容量及規格待確認。",
      image: "image/gifts/福音馬克杯-01.jpg",
      imageAlt: "花卉圖樣馬克杯與紙盒包裝",
      images: [{ src: "image/gifts/福音馬克杯-01.jpg", alt: "花卉圖樣馬克杯與紙盒包裝", width: 515, height: 388 }],
      stock: 30,
      inventoryStatus: "有庫存",
      status: "有庫存",
      featured: true,
      tags: ["福音馬克杯", "馬克杯", "花卉圖樣", "福音文創"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: false,
    },
    {
      id: "gift-mug-02",
      name: "福音馬克杯－詩篇 23:1 款",
      type: "gift",
      category: "mug",
      author: "",
      publisher: "",
      price: 350,
      condition: "材質、容量與尺寸資訊待確認。",
      description: "圖片呈現印有詩篇 23:1 經文的白色馬克杯；材質、容量及規格待確認。",
      image: "image/gifts/福音馬克杯-02.jpg",
      imageAlt: "印有詩篇 23:1 經文的白色馬克杯",
      images: [{ src: "image/gifts/福音馬克杯-02.jpg", alt: "印有詩篇 23:1 經文的白色馬克杯", width: 750, height: 750 }],
      stock: 60,
      inventoryStatus: "有庫存",
      status: "有庫存",
      featured: false,
      tags: ["福音馬克杯", "馬克杯", "詩篇 23:1", "福音文創"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: false,
    },
    {
      id: "gift-mug-03",
      name: "福音馬克杯－英文信仰文字款",
      type: "gift",
      category: "mug",
      author: "",
      publisher: "",
      price: 280,
      condition: "材質、容量與尺寸資訊待確認。",
      description: "圖片呈現英文信仰文字圖樣馬克杯；實際圖樣、材質與規格待確認。",
      image: "image/gifts/福音馬克杯-03.jpg",
      imageAlt: "印有英文信仰文字圖樣的馬克杯",
      images: [{ src: "image/gifts/福音馬克杯-03.jpg", alt: "印有英文信仰文字圖樣的馬克杯", width: 500, height: 500 }],
      stock: 90,
      inventoryStatus: "有庫存",
      status: "有庫存",
      featured: false,
      tags: ["福音馬克杯", "馬克杯", "英文信仰文字", "福音文創"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: false,
    },
    {
      id: "gift-tote-01",
      name: "福音帆布袋－信仰文字圖案款",
      type: "gift",
      category: "tote",
      author: "",
      publisher: "",
      price: 350,
      condition: "商品款式、材質與尺寸資訊待確認。",
      description: "圖片呈現多款印有信仰文字與圖案的提袋；本圖所對應的實際單款商品仍待確認。",
      image: "image/gifts/福音帆布袋-01.jpg",
      imageAlt: "多款印有信仰文字與圖案的提袋",
      images: [{ src: "image/gifts/福音帆布袋-01.jpg", alt: "多款印有信仰文字與圖案的提袋", width: 194, height: 259 }],
      stock: 100,
      inventoryStatus: "有庫存",
      status: "有庫存",
      featured: false,
      tags: ["福音帆布袋", "帆布袋", "信仰文字", "福音文創"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: false,
    },
    {
      id: "gift-tote-02",
      name: "福音帆布袋－十字架英文款",
      type: "gift",
      category: "tote",
      author: "",
      publisher: "",
      price: 399,
      condition: "材質、尺寸與顏色資訊待確認。",
      description: "圖片呈現印有十字架及「God is Love」字樣的白色帆布袋；材質與尺寸待確認。",
      image: "image/gifts/福音帆布袋-02.jpg",
      imageAlt: "白色帆布袋印有十字架與 God is Love 字樣",
      images: [{ src: "image/gifts/福音帆布袋-02.jpg", alt: "白色帆布袋印有十字架與 God is Love 字樣", width: 800, height: 800 }],
      stock: 150,
      inventoryStatus: "有庫存",
      status: "有庫存",
      featured: true,
      tags: ["福音帆布袋", "帆布袋", "十字架", "God is Love", "福音文創"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: false,
    },
    {
      id: "gift-verse-card",
      name: "客製化經文卡片",
      type: "gift",
      category: "card",
      author: "",
      publisher: "",
      price: null,
      condition: "商品規格與供應狀態待確認。",
      description: "現有圖片展示十字架圖樣的卡片；實際設計、紙材、規格與供應資訊待品牌確認。",
      image: "image/gifts/客製化經文卡片.jpg",
      imageAlt: "多款以十字架圖樣呈現的祝福卡片商品",
      stock: null,
      inventoryStatus: "待確認",
      featured: true,
      tags: ["經文卡", "卡片", "客製"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: true,
    },
    {
      id: "gift-faith-gift",
      name: "信仰主題禮品",
      type: "gift",
      category: "faith-gift",
      author: "",
      publisher: "",
      price: null,
      condition: "商品內容與供應狀態待確認。",
      description: "現有圖片呈現信仰主題禮品意象；實際商品內容、規格與供應資訊待品牌確認。",
      image: "image/gifts/信仰主題禮品.jpg",
      imageAlt: "木桌上展示十字架造型禮品、馬克杯與帆布袋",
      stock: null,
      inventoryStatus: "待確認",
      featured: false,
      tags: ["信仰", "禮品"],
      specifications: [],
      customization: "是否提供客製化服務待確認。",
      demo: true,
    },
  ];

  const rawCatalog = [...bookSamples, ...giftSamples];
  const productIds = new Set();
  const products = rawCatalog.filter((product) => {
    const validPrice =
      product.price === null ||
      (Number.isSafeInteger(product.price) && product.price > 0);
    const validStock =
      product.stock === null ||
      (Number.isSafeInteger(product.stock) && product.stock >= 0);
    const valid =
      typeof product.id === "string" &&
      product.id.length > 0 &&
      !productIds.has(product.id) &&
      typeof product.name === "string" &&
      ["used-book", "rare-book", "gift"].includes(product.type) &&
      validPrice &&
      validStock &&
      Array.isArray(product.tags);
    if (valid) {
      productIds.add(product.id);
      return true;
    }
    return false;
  });
  const productById = new Map(products.map((product) => [product.id, product]));

  const authors = [
    {
      id: "david-pawson",
      name: "大衛鮑森",
      bio: "英國聖經教師與牧者，以聖經教導及研經信息為人熟悉。",
      image: "image/authors/01-大衛鮑森.jpg",
      imageWidth: 250,
      imageHeight: 315,
      representativeWorks: ["新約縱覽", "舊約縱覽", "真道與聖靈"],
      relatedBookIds: ["book-dp-autobiography", "book-dp-new-testament", "book-dp-truth-spirit", "book-dp-covenant", "book-dp-old-testament"],
      keywords: ["聖經", "研經", "舊約", "新約"],
    },
    {
      id: "c-s-lewis",
      name: "C.S. 魯益師",
      bio: "英國作家與學者，著有基督教思想作品及奇幻文學。",
      image: "image/authors/02-CS魯益師.jpg",
      imageWidth: 495,
      imageHeight: 619,
      representativeWorks: ["痛苦的奧秘", "納尼亞傳奇套書", "小心魔鬼很聰明"],
      relatedBookIds: ["book-lewis-screwtape", "book-lewis-pain", "book-lewis-narnia"],
      keywords: ["魯益師", "Lewis", "神學", "文學"],
    },
    {
      id: "john-stott",
      name: "約翰斯托得",
      bio: "英國聖公會牧者與神學作者，著作涵蓋聖經、門徒生活與基督教信仰。",
      image: "image/authors/07-約翰斯托得.jpg",
      imageAlt: "作者圖片素材，檔名標示約翰斯托得，人物身分待人工確認",
      imageWidth: 202,
      imageHeight: 249,
      representativeWorks: ["耶穌的邀請", "福音的大能", "上帝的新群體"],
      relatedBookIds: ["book-stott-jesus-invitation", "book-stott-gospel-power", "book-stott-new-community"],
      keywords: ["約翰斯托得", "John Stott", "神學"],
    },
    {
      id: "a-w-tozer",
      name: "陶恕",
      bio: "美國牧者與基督教作者，作品常探討敬拜、信仰生命與屬靈追求。",
      image: "image/authors/06-陶恕.jpg",
      imageAlt: "作者圖片素材，檔名標示陶恕，人物身分待人工確認",
      imageWidth: 407,
      imageHeight: 491,
      representativeWorks: ["超自然的經歷", "義人之根", "渴慕神"],
      relatedBookIds: ["book-tozer-supernatural-experience", "book-tozer-root-of-righteous", "book-tozer-pursuit-of-god"],
      keywords: ["陶恕", "A. W. Tozer", "敬拜"],
    },
    {
      id: "john-bunyan",
      name: "約翰班揚",
      bio: "英國清教徒作家與傳道人，以寓意文學作品聞名。",
      image: "image/authors/03-約翰班揚.jpg",
      imageWidth: 443,
      imageHeight: 451,
      representativeWorks: ["天路歷程", "天路歷程繪本"],
      relatedBookIds: ["book-bunyan-pilgrim", "book-bunyan-pilgrim-picture-book"],
      keywords: ["約翰班揚", "天路歷程", "文學"],
    },
    {
      id: "stormie-omartian",
      name: "史多美・奧瑪森",
      bio: "基督教作者，著有以禱告與家庭生活為主題的書籍。",
      image: "image/authors/04-史多美奧瑪森.jpg",
      imageWidth: 347,
      imageHeight: 347,
      representativeWorks: ["如何為你丈夫禱告", "如何為你妻子禱告"],
      relatedBookIds: ["book-stormie-husband", "book-stormie-wife", "book-stormie-adult-child", "book-stormie-marriage"],
      keywords: ["史多美", "奧瑪森", "禱告", "家庭"],
    },
    {
      id: "joyce-meyer",
      name: "喬依絲・邁爾",
      bio: "基督教講員與作者，著作涵蓋信仰實踐與生命成長。",
      image: "image/authors/05-喬依絲邁爾.jpg",
      imageWidth: 1200,
      imageHeight: 630,
      representativeWorks: ["心思的戰場", "逆轉人生的思想"],
      relatedBookIds: ["book-joyce-battlefield", "book-joyce-thoughts"],
      keywords: ["喬依絲", "邁爾", "生命成長"],
    },
  ];

  const authorById = new Map(authors.map((author) => [author.id, author]));
  const authorByName = new Map(authors.map((author) => [author.name, author]));
  for (const product of products) {
    product.authorId = authorByName.get(product.author)?.id || null;
  }

  const state = {
    cart: [],
    undoStack: [],
    redoStack: [],
    storageAvailable: true,
    currentDialogProduct: null,
    lastAnnounced: "",
  };

  const money = new Intl.NumberFormat("zh-TW", {
    maximumFractionDigits: 0,
  });

  function byId(id) {
    return document.getElementById(id);
  }

  function makeElement(tagName, text, className) {
    const element = document.createElement(tagName);
    if (text !== undefined && text !== null) {
      element.textContent = text;
    }
    if (className) {
      element.className = className;
    }
    return element;
  }

  function announce(message) {
    const status = byId("site-status");
    if (!status || !message) {
      return;
    }
    status.hidden = false;
    status.textContent = "";
    window.requestAnimationFrame(() => {
      status.textContent = message;
      state.lastAnnounced = message;
    });
  }

  function hasReducedMotion() {
    return typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function isMobileViewport() {
    return typeof window.matchMedia === "function"
      ? window.matchMedia("(max-width: 767px)").matches
      : window.innerWidth <= 767;
  }

  function replayAnimation(element, className) {
    if (!element) return;
    element.classList.remove(className);
    window.requestAnimationFrame(() => {
      if (element.isConnected) element.classList.add(className);
    });
  }

  function setNavigationOpen(button, open) {
    const navigation = byId(button.getAttribute("aria-controls"));
    if (!navigation) return;
    navigation.classList.toggle("is-open", open);
    navigation.inert = isMobileViewport() && !open;
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "關閉主要導覽" : "開啟主要導覽");
    button.textContent = open ? "關閉導覽" : "開啟導覽";
  }

  function initNavigation() {
    const toggle = document.querySelector("[data-menu-toggle]");
    if (toggle) {
      setNavigationOpen(toggle, false);
      const mobileQuery = typeof window.matchMedia === "function"
        ? window.matchMedia("(max-width: 767px)")
        : null;
      const updateNavigation = () => {
        setNavigationOpen(toggle, false);
      };
      if (mobileQuery && typeof mobileQuery.addEventListener === "function") {
        mobileQuery.addEventListener("change", updateNavigation);
      } else if (mobileQuery && typeof mobileQuery.addListener === "function") {
        mobileQuery.addListener(updateNavigation);
      } else {
        window.addEventListener("resize", updateNavigation);
      }
    }

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-menu-toggle]");
      if (button) {
        setNavigationOpen(button, button.getAttribute("aria-expanded") !== "true");
        return;
      }

      if (event.target.closest("#site-navigation a")) {
        const toggle = document.querySelector("[data-menu-toggle]");
        if (toggle && toggle.getAttribute("aria-expanded") === "true") {
          setNavigationOpen(toggle, false);
        }
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      const toggle = document.querySelector("[data-menu-toggle][aria-expanded='true']");
      if (!toggle) return;
      setNavigationOpen(toggle, false);
      toggle.focus();
    });
  }

  function initScrollReveals() {
    if (hasReducedMotion() || !("IntersectionObserver" in window)) return;

    const headingIds = [
      "welcome-heading", "today-heading", "authors-heading", "gifts-heading",
      "brand-heading",
      "rare-heading", "budget-heading", "list-heading",
      "service-heading", "popular-heading", "process-heading", "request-heading",
      "author-list-heading", "gift-list-heading",
      "budget-form-heading", "cart-heading",
      "steps-heading", "order-summary-heading", "customer-form-heading",
      "story-heading", "vision-heading", "reading-heading", "craft-heading",
      "services-heading", "faq-heading", "contact-heading",
    ];
    const sections = headingIds
      .map(byId)
      .filter(Boolean)
      .map((heading) => heading.closest("section"))
      .filter((section, index, list) => section && list.indexOf(section) === index);
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });

    for (const section of sections) {
      section.classList.add("reveal-on-scroll");
      observer.observe(section);
    }
  }

  function initFormMotionFeedback() {
    document.addEventListener("invalid", (event) => {
      const field = event.target;
      if (!field.matches("input, select, textarea")) return;
      field.classList.add("is-invalid");
      field.setAttribute("aria-invalid", "true");
      field.closest("form")?.classList.add("has-validation-error");
    }, true);

    const clearInvalidField = (event) => {
      const field = event.target;
      if (!field.matches("input, select, textarea") || !field.validity.valid) return;
      field.classList.remove("is-invalid");
      field.removeAttribute("aria-invalid");
      const form = field.closest("form");
      if (form && !form.querySelector(".is-invalid")) {
        form.classList.remove("has-validation-error");
      }
    };
    document.addEventListener("input", clearInvalidField);
    document.addEventListener("change", clearInvalidField);
    document.addEventListener("submit", (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      form.classList.remove("has-validation-error");
      for (const field of form.querySelectorAll(".is-invalid")) {
        field.classList.remove("is-invalid");
        field.removeAttribute("aria-invalid");
      }
    });
    document.addEventListener("reset", (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      window.setTimeout(() => {
        form.classList.remove("has-validation-error");
        for (const field of form.querySelectorAll(".is-invalid")) {
          field.classList.remove("is-invalid");
          field.removeAttribute("aria-invalid");
        }
      }, 0);
    });
  }

  function addSharedStatusRegions() {
    const header = document.querySelector("body > header");
    const main = document.querySelector("body > main");
    if (!header || !main) {
      return;
    }

    const notice = makeElement("aside", DEMO_NOTICE_TEXT, "demo-notice");
    notice.setAttribute("role", "note");
    header.after(notice);

    const status = makeElement("p", "", "site-status");
    status.id = "site-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.setAttribute("aria-atomic", "true");
    status.hidden = true;
    notice.after(status);
  }

  function currency(value) {
    return `NT$ ${money.format(value)}`;
  }

  function normalizeText(value) {
    return String(value || "").normalize("NFKC").trim().toLocaleLowerCase("zh-Hant");
  }

  function scrollToHashTarget(targetId) {
    if (!targetId) return;
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: "start" });
    });
  }

  function cloneCart(cart) {
    return JSON.parse(JSON.stringify(cart));
  }

  function validQuantity(value) {
    return Number.isSafeInteger(value) && value > 0;
  }

  function isPurchasable(product) {
    return Boolean(
      hasConfirmedPrice(product) &&
      Number.isSafeInteger(product.stock) &&
      product.stock > 0,
    );
  }

  function hasConfirmedPrice(product) {
    return Boolean(
      product &&
      Number.isSafeInteger(product.price) &&
      product.price > 0,
    );
  }

  function purchaseUnavailableLabel(product) {
    if (!hasConfirmedPrice(product)) return "價格待確認，暫不開放購買";
    if (product.stock === 0) return "目前缺貨";
    return "供應狀態待確認，暫不開放購買";
  }

  function readCartFromStorage() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        return [];
      }

      const parsed = JSON.parse(saved);
      if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.items)) {
        throw new TypeError("購物車資料格式不正確。");
      }

      let discarded = false;
      const restored = [];
      for (const savedItem of parsed.items) {
        const product = productById.get(savedItem && savedItem.productId);
        const quantity = savedItem && savedItem.quantity;
        if (!isPurchasable(product) || !validQuantity(quantity) || quantity > product.stock) {
          discarded = true;
          continue;
        }
        restored.push(createCartItem(product, quantity, cleanCustomizations(savedItem.customizations)));
      }

      if (discarded) {
        let storageMessage = "清理後的購物車已同步至本機。";
        try {
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ version: 1, items: restored }),
          );
        } catch {
          state.storageAvailable = false;
          storageMessage = "本機資料同步失敗，但目前畫面不會使用這些未確認商品。";
        }
        announce(`部分本機購物車資料無法驗證，已略過不存在、未定價或供應狀態未確認的商品。${storageMessage}`);
      }
      return restored;
    } catch (error) {
      state.storageAvailable = false;
      announce("LocalStorage 資料無法讀取；購物車會暫存在目前頁面。");
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // 儲存空間不可用時保留記憶體中的空購物車即可。
      }
      return [];
    }
  }

  function cleanCustomizations(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return {};
    }
    const cleaned = {};
    for (const key of ["text", "verse", "specification", "description"]) {
      if (typeof value[key] === "string") {
        cleaned[key] = value[key].slice(0, 1000);
      }
    }
    return cleaned;
  }

  function saveCartToStorage() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ version: 1, items: state.cart }),
      );
      state.storageAvailable = true;
    } catch {
      state.storageAvailable = false;
      announce("LocalStorage 無法保存購物車；本次頁面仍可暫時操作，但重新載入後資料可能消失。");
    }
  }

  function createCartItem(product, quantity, customizations = {}) {
    const safeCustomizations = cleanCustomizations(customizations);
    return {
      productId: product.id,
      name: product.name,
      type: product.type,
      image: product.image,
      unitPrice: product.price,
      quantity,
      subtotal: product.price * quantity,
      customizations: safeCustomizations,
    };
  }

  function cartItemKey(item) {
    return `${item.productId}::${JSON.stringify(cleanCustomizations(item.customizations))}`;
  }

  function totalQuantityForProduct(cart, productId) {
    return cart.reduce(
      (total, item) => total + (item.productId === productId ? item.quantity : 0),
      0,
    );
  }

  function pushUndoState() {
    state.undoStack.push(cloneCart(state.cart));
    if (state.undoStack.length > MAX_HISTORY) {
      state.undoStack.shift();
    }
    state.redoStack = [];
  }

  function commitCart(nextCart, message) {
    pushUndoState();
    state.cart = nextCart;
    saveCartToStorage();
    renderCart();
    renderCartToOrderForm();
    updateCartBadge(true);
    announce(message);
  }

  function createImage(product, altText, className) {
    if (!product.image) {
      return makeElement("p", "商品圖片素材待提供", "image-placeholder");
    }

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = altText;
    image.loading = "lazy";
    image.decoding = "async";
    const dimensions = product.images?.find((asset) => asset.src === product.image);
    const width = product.imageWidth || dimensions?.width;
    const height = product.imageHeight || dimensions?.height;
    if (Number.isSafeInteger(width) && Number.isSafeInteger(height)) {
      image.width = width;
      image.height = height;
    }
    if (className) {
      image.className = className;
    }
    image.addEventListener("error", () => {
      const fallback = makeElement("p", `圖片無法載入：${altText}`, "image-placeholder");
      image.replaceWith(fallback);
    }, { once: true });
    return image;
  }

  function createActionButton(label, action, productId, className = "") {
    const button = makeElement("button", label, className);
    button.type = "button";
    button.dataset.action = action;
    button.dataset.productId = productId;
    return button;
  }

  function createProductCard(product, options = {}) {
    const card = document.createElement("article");
    card.classList.add("product-card");
    const compactBookMetadata =
      options.compactBookMetadata && product.type === "used-book";
    if (compactBookMetadata) {
      card.classList.add("author-book-card");
    }
    if (product.type === "gift" && options.showGiftMetadata) {
      card.classList.add("gift-product-card");
    }
    const idPrefix = options.idPrefix ? `${options.idPrefix}-` : "";
    card.id = `${idPrefix}product-${product.id}`;
    card.dataset.productId = product.id;

    if (
      options.showGiftGallery &&
      product.type === "gift" &&
      Array.isArray(product.images) &&
      product.images.length
    ) {
      const gallery = makeElement("div", "", "product-image-gallery");
      gallery.setAttribute("role", "group");
      gallery.setAttribute("aria-label", `${product.name}商品圖片`);
      product.images.forEach((asset, index) => {
        const image = createImage({
          image: asset.src,
          imageWidth: asset.width,
          imageHeight: asset.height,
        }, asset.alt, "product-image");
        if (index === 0) image.loading = "eager";
        gallery.append(image);
      });
      card.append(gallery);
    } else {
      card.append(createImage(product, product.imageAlt || `${product.name}商品圖片`, "product-image"));
    }
    card.append(makeElement("h3", product.name));

    if (compactBookMetadata) {
      const metadata = document.createElement("dl");
      metadata.className = "author-book-card__metadata";
      const publisher = product.publisher && !product.publisher.includes("待確認")
        ? product.publisher
        : "待確認";
      const description = product.description && !product.demo
        ? product.description
        : "待確認";
      const condition = product.condition && !product.condition.includes("待確認")
        ? product.condition
        : "待確認";
      const fields = [
        ["ISBN", product.isbn || "待確認"],
        ["介紹", description],
        ["出版社", publisher],
        ["價格", hasConfirmedPrice(product) ? currency(product.price) : "待確認"],
        ["品況", condition],
        [
          "庫存",
          Number.isSafeInteger(product.stock) ? `${product.stock} 件` : "待確認",
        ],
      ];
      for (const [label, value] of fields) {
        metadata.append(makeElement("dt", `${label}：`));
        const valueElement = makeElement("dd", value);
        if (label === "價格") valueElement.className = "author-book-card__price";
        if (label === "庫存") valueElement.className = "author-book-card__quantity";
        metadata.append(valueElement);
      }
      card.append(metadata);
    } else {
      const category = categoryNames[product.category] || "分類待確認";
      const byline = product.author
        ? `作者：${product.author}｜分類：${category}`
        : `分類：${category}`;
      card.append(makeElement("p", byline));
      card.append(makeElement("p", product.description));

      card.append(makeElement(
        "p",
        hasConfirmedPrice(product)
          ? product.type === "gift" && options.showGiftMetadata
            ? currency(product.price)
            : `示意價格：${currency(product.price)}`
          : "價格待確認",
        "product-card__price",
      ));
      const inventoryLabel = product.type === "gift" && options.showGiftMetadata
        ? Number.isSafeInteger(product.stock)
          ? product.stock === 0
            ? "目前缺貨"
            : `庫存：${product.stock} 件`
          : "庫存待確認"
        : Number.isSafeInteger(product.stock) && product.stock > 0
          ? `示意可供數量：${product.stock}（非實際庫存）`
          : "供應狀態待確認";
      card.append(makeElement(
        "p",
        inventoryLabel,
        "product-card__inventory",
      ));

      if (product.condition) {
        card.append(makeElement("p", product.condition));
      }
    }

    if (product.authorId && !compactBookMetadata) {
      const authorLink = makeElement("a", `認識作者：${product.author}`);
      authorLink.href = `authors.html#author-${product.authorId}`;
      card.append(authorLink);
    }

    const actions = document.createElement("div");
    actions.className = "product-card__actions";
    if (options.showDetails !== false) {
      actions.append(createActionButton("商品詳情", "open-details", product.id));
    }

    if (options.showAdd !== false) {
      const addButton = createActionButton(
        isPurchasable(product) ? "加入購物車" : purchaseUnavailableLabel(product),
        "add-product",
        product.id,
      );
      addButton.disabled = !isPurchasable(product);
      actions.append(addButton);
    }
    if (actions.childElementCount) {
      if (actions.childElementCount === 1) {
        actions.classList.add("product-card__actions--single");
      }
      card.append(actions);
    }
    return card;
  }

  function createProductDialog() {
    const dialog = document.createElement("dialog");
    dialog.id = "product-dialog";
    dialog.setAttribute("aria-labelledby", "product-dialog-title");
    dialog.setAttribute("aria-describedby", "product-dialog-description");

    const heading = makeElement("h2", "", "");
    heading.id = "product-dialog-title";
    const closeButton = makeElement("button", "關閉商品詳情");
    closeButton.type = "button";
    closeButton.dataset.action = "close-details";

    const imageContainer = makeElement("div", "", "dialog-image");
    imageContainer.id = "product-dialog-image";

    const description = makeElement("p", "");
    description.id = "product-dialog-description";
    const metadata = makeElement("dl", "");
    metadata.id = "product-dialog-metadata";

    const specificationLabel = makeElement("label", "商品規格");
    specificationLabel.htmlFor = "dialog-specification";
    const specification = document.createElement("select");
    specification.id = "dialog-specification";
    specification.name = "dialog-specification";

    const quantityLabel = makeElement("label", "商品數量");
    quantityLabel.htmlFor = "dialog-quantity";
    const quantity = document.createElement("input");
    quantity.id = "dialog-quantity";
    quantity.name = "dialog-quantity";
    quantity.type = "number";
    quantity.min = "1";
    quantity.step = "1";
    quantity.value = "1";
    quantity.required = true;

    const customTextLabel = makeElement("label", "客製化文字（選填）");
    customTextLabel.htmlFor = "dialog-custom-text";
    const customText = document.createElement("input");
    customText.id = "dialog-custom-text";
    customText.name = "dialog-custom-text";
    customText.type = "text";
    customText.maxLength = 200;

    const verseLabel = makeElement("label", "經文內容（選填）");
    verseLabel.htmlFor = "dialog-verse";
    const verse = document.createElement("textarea");
    verse.id = "dialog-verse";
    verse.name = "dialog-verse";
    verse.maxLength = 1000;
    verse.rows = 3;

    const addButton = makeElement("button", "加入購物車");
    addButton.type = "button";
    addButton.dataset.action = "dialog-add";

    dialog.append(
      closeButton,
      heading,
      imageContainer,
      description,
      metadata,
      specificationLabel,
      specification,
      quantityLabel,
      quantity,
      customTextLabel,
      customText,
      verseLabel,
      verse,
      addButton,
    );

    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      dialog.close();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dialog.open) {
        event.preventDefault();
        dialog.close();
      }
    });
    dialog.addEventListener("close", () => {
      state.currentDialogProduct = null;
    });
    document.body.append(dialog);
    return dialog;
  }

  function setDialogMetadata(dialog, product) {
    const metadata = byId("product-dialog-metadata");
    metadata.replaceChildren();
    const isGift = product.type === "gift";
    const rows = [
      ["商品類型", isGift ? "福音文創" : "基督教書籍（示意）"],
      ["商品分類", categoryNames[product.category] || "待確認"],
      ["作者", product.author || "不適用"],
      ["出版社", product.publisher || "不適用"],
      ["價格", hasConfirmedPrice(product)
        ? `${isGift ? "" : "示意價格："}${currency(product.price)}`
        : "價格待確認"],
      ["品況／規格", product.condition || "待確認"],
      ["可供數量", Number.isSafeInteger(product.stock) && product.stock > 0
        ? `${product.stock} 件${isGift ? "" : "（示意數量，非實際庫存）"}`
        : "供應狀態待確認"],
      ["客製資訊", product.customization || "不適用"],
    ];
    for (const [label, value] of rows) {
      metadata.append(makeElement("dt", label), makeElement("dd", value));
    }
  }

  function openProductDetails(productId, trigger) {
    const product = productById.get(productId);
    if (!product) {
      announce("找不到這項商品，請重新整理商品列表後再試。");
      return;
    }

    const dialog = byId("product-dialog");
    state.currentDialogProduct = product;
    byId("product-dialog-title").textContent = product.name;
    byId("product-dialog-description").textContent = product.description;
    setDialogMetadata(dialog, product);

    const imageContainer = byId("product-dialog-image");
    const assets = product.images || (product.image ? [{
      src: product.image,
      alt: `${product.name}商品圖片`,
    }] : []);
    imageContainer.replaceChildren(...assets.map((asset) => createImage({
      image: asset.src,
      imageWidth: asset.width,
      imageHeight: asset.height,
    }, asset.alt, "product-detail-image")));

    const specification = byId("dialog-specification");
    specification.replaceChildren();
    const choices = product.specifications.length ? product.specifications : ["規格待確認"];
    for (const choice of choices) {
      const option = document.createElement("option");
      option.value = choice;
      option.textContent = choice;
      specification.append(option);
    }
    specification.disabled = !product.specifications.length;

    const quantity = byId("dialog-quantity");
    if (Number.isSafeInteger(product.stock)) {
      quantity.max = String(product.stock);
    } else {
      quantity.removeAttribute("max");
    }
    quantity.value = "1";
    quantity.disabled = !isPurchasable(product);
    const addButton = dialog.querySelector('[data-action="dialog-add"]');
    addButton.disabled = !isPurchasable(product);
    addButton.textContent = isPurchasable(product)
      ? "加入購物車"
      : purchaseUnavailableLabel(product);
    byId("dialog-custom-text").value = "";
    byId("dialog-verse").value = "";
    dialog.dataset.triggerId = trigger && trigger.id ? trigger.id : "";
    dialog.showModal();
  }

  function openDialogCartItem() {
    const product = state.currentDialogProduct;
    if (!product) {
      announce("請先選擇有效商品再加入購物車。");
      return;
    }
    if (!isPurchasable(product)) {
      announce("商品價格或供應狀態待確認，目前無法加入購物車。");
      return;
    }
    const quantity = byId("dialog-quantity").valueAsNumber;
    if (!validQuantity(quantity)) {
      announce("商品數量必須是大於 0 的整數。");
      byId("dialog-quantity").focus();
      return;
    }
    if (quantity > product.stock) {
      announce(`商品數量超過目前庫存（${product.stock} 件），請調整數量。`);
      byId("dialog-quantity").focus();
      return;
    }

    const customizations = cleanCustomizations({
      text: byId("dialog-custom-text").value.trim(),
      verse: byId("dialog-verse").value.trim(),
      specification: byId("dialog-specification").disabled
        ? ""
        : byId("dialog-specification").value,
    });
    if (addToCart(product.id, quantity, customizations)) {
      byId("product-dialog").close();
    }
  }

  function updateCartBadge(animate = false) {
    const link = document.querySelector('header nav a[href="budget-cart.html"]');
    if (!link) {
      return;
    }
    let badge = link.querySelector("[data-cart-count]");
    if (!badge) {
      badge = makeElement("span", "", "cart-count");
      badge.dataset.cartCount = "true";
      link.append(" ", badge);
    }
    const quantity = state.cart.reduce((total, item) => total + item.quantity, 0);
    badge.textContent = `（${quantity}）`;
    badge.setAttribute("aria-label", `購物車共有 ${quantity} 件商品`);
    link.setAttribute("aria-label", `購物車，${quantity} 件商品`);
    if (animate) replayAnimation(badge, "is-pulsing");
  }

  function createCartAfterAdd(currentCart, product, quantity, customizations) {
    const next = cloneCart(currentCart);
    const key = cartItemKey({ productId: product.id, customizations });
    const existing = next.find((item) => cartItemKey(item) === key);
    if (existing) {
      existing.quantity += quantity;
      existing.subtotal = existing.unitPrice * existing.quantity;
    } else {
      next.push(createCartItem(product, quantity, customizations));
    }
    return next;
  }

  function addToCart(productId, quantity = 1, customizations = {}) {
    const product = productById.get(productId);
    if (!product) {
      announce("找不到這項商品，無法加入購物車。");
      return false;
    }
    if (!isPurchasable(product)) {
      announce("商品價格或供應狀態待確認，目前無法加入購物車。");
      return false;
    }
    if (!validQuantity(quantity)) {
      announce("商品數量必須是大於 0 的整數。");
      return false;
    }
    if (totalQuantityForProduct(state.cart, productId) + quantity > product.stock) {
      announce(`商品數量超過目前庫存（${product.stock} 件），請調整數量。`);
      return false;
    }

    const nextCart = createCartAfterAdd(
      state.cart,
      product,
      quantity,
      cleanCustomizations(customizations),
    );
    commitCart(nextCart, `${product.name}已加入購物車。`);
    return true;
  }

  function removeCartItem(key) {
    const nextCart = state.cart.filter((item) => cartItemKey(item) !== key);
    if (nextCart.length === state.cart.length) {
      announce("找不到要移除的購物車商品。");
      return;
    }
    commitCart(nextCart, "商品已從購物車移除。");
  }

  function animateCartRemoval(key, button) {
    const row = button.closest("tr");
    if (!row || row.dataset.removalPending) return;

    let finished = false;
    let fallbackTimer;
    const finishRemoval = () => {
      if (finished || !row.isConnected) return;
      finished = true;
      window.clearTimeout(fallbackTimer);
      removeCartItem(key);
      document.querySelector('[data-cart-action="undo"]')?.focus();
    };
    if (
      hasReducedMotion() ||
      document.visibilityState === "hidden" ||
      typeof row.animate !== "function"
    ) {
      finishRemoval();
      return;
    }

    row.dataset.removalPending = "true";
    row.setAttribute("aria-busy", "true");
    for (const control of row.querySelectorAll("button, input")) {
      control.disabled = true;
    }
    const animation = row.animate(
      [
        { opacity: 1, transform: "translateX(0)" },
        { opacity: 0, transform: "translateX(0.75rem)" },
      ],
      { duration: 180, easing: "ease", fill: "forwards" },
    );
    animation.onfinish = finishRemoval;
    fallbackTimer = window.setTimeout(finishRemoval, 500);
  }

  function updateCartItemQuantity(key, quantity) {
    const index = state.cart.findIndex((item) => cartItemKey(item) === key);
    if (index < 0) {
      announce("找不到要更新的購物車商品。");
      return;
    }

    const item = state.cart[index];
    const product = productById.get(item.productId);
    if (!isPurchasable(product) || !validQuantity(quantity)) {
      announce("商品數量必須是大於 0 的整數。");
      renderCart();
      return;
    }
    const otherQuantity = totalQuantityForProduct(state.cart, product.id) - item.quantity;
    if (otherQuantity + quantity > product.stock) {
      announce(`商品數量超過目前庫存（${product.stock} 件），請調整數量。`);
      renderCart();
      return;
    }

    const nextCart = cloneCart(state.cart);
    nextCart[index].quantity = quantity;
    nextCart[index].subtotal = nextCart[index].unitPrice * quantity;
    commitCart(nextCart, "購物車數量與小計已更新。");
  }

  function renderCart() {
    const table = byId("cart-table");
    if (!table) {
      return;
    }

    const tbody = table.querySelector("tbody");
    const emptyStatus = byId("cart-empty-status");
    tbody.replaceChildren();
    if (emptyStatus) {
      emptyStatus.hidden = state.cart.length > 0;
      emptyStatus.textContent = state.cart.length
        ? ""
        : "購物車目前沒有商品。";
    }
    table.hidden = state.cart.length === 0;

    for (const item of state.cart) {
      const product = productById.get(item.productId);
      if (!product) {
        continue;
      }
      const key = cartItemKey(item);
      const row = document.createElement("tr");
      row.classList.add("cart-row-enter");
      const imageCell = document.createElement("td");
      imageCell.append(createImage(product, product.imageAlt || `${product.name}商品圖片`));

      const nameCell = makeElement("td", item.name);
      for (const [label, value] of Object.entries(item.customizations || {})) {
        if (value) {
          nameCell.append(makeElement("small", `${customizationLabel(label)}：${value}`));
        }
      }

      const priceCell = makeElement("td", currency(product.price));
      priceCell.append(makeElement("small", product.type === "gift" ? "單價" : "示意單價"));

      const quantityCell = document.createElement("td");
      const inputId = `cart-quantity-${item.productId}-${state.cart.indexOf(item)}`;
      const productQuantity = totalQuantityForProduct(state.cart, product.id);
      const availableForItem = product.stock - (productQuantity - item.quantity);
      const quantityLabel = makeElement("label", "數量");
      quantityLabel.htmlFor = inputId;
      const decreaseButton = makeElement("button", "−");
      decreaseButton.type = "button";
      decreaseButton.dataset.action = "decrease-quantity";
      decreaseButton.dataset.cartKey = key;
      decreaseButton.setAttribute("aria-label", `減少${item.name}數量`);
      decreaseButton.disabled = item.quantity <= 1;
      const quantityInput = document.createElement("input");
      quantityInput.id = inputId;
      quantityInput.type = "number";
      quantityInput.min = "1";
      quantityInput.max = String(availableForItem);
      quantityInput.step = "1";
      quantityInput.value = String(item.quantity);
      quantityInput.dataset.cartQuantity = key;
      quantityInput.setAttribute("aria-label", `${item.name}數量`);
      const increaseButton = makeElement("button", "+");
      increaseButton.type = "button";
      increaseButton.dataset.action = "increase-quantity";
      increaseButton.dataset.cartKey = key;
      increaseButton.setAttribute("aria-label", `增加${item.name}數量`);
      increaseButton.disabled = productQuantity >= product.stock;
      quantityCell.append(quantityLabel, decreaseButton, quantityInput, increaseButton);

      const subtotalCell = makeElement("td", currency(product.price * item.quantity));
      subtotalCell.append(makeElement("small", product.type === "gift" ? "小計" : "示意小計"));
      const actionCell = document.createElement("td");
      const removeButton = makeElement("button", "移除商品");
      removeButton.type = "button";
      removeButton.dataset.action = "remove-cart-item";
      removeButton.dataset.cartKey = key;
      actionCell.append(removeButton);

      row.append(imageCell, nameCell, priceCell, quantityCell, subtotalCell, actionCell);
      tbody.append(row);
    }

    const totalQuantity = state.cart.reduce((total, item) => total + item.quantity, 0);
    const totalAmount = state.cart.reduce(
      (total, item) => total + productById.get(item.productId).price * item.quantity,
      0,
    );
    const quantitySummary = byId("cart-total-quantity");
    if (quantitySummary) {
      quantitySummary.textContent = `${totalQuantity} 件`;
    }
    const amountSummary = byId("cart-total-amount");
    if (amountSummary) {
      amountSummary.textContent = currency(totalAmount);
    }
    const summaryNote = byId("cart-summary-note");
    if (summaryNote) {
      const containsDemoBooks = state.cart.some((item) => {
        const product = productById.get(item.productId);
        return product && product.type !== "gift";
      });
      summaryNote.textContent = containsDemoBooks
        ? "書籍金額為示意價格。"
        : "文創商品庫存僅為本機初始資料，未連接即時庫存服務。";
    }

    const actions = document.querySelector('[aria-labelledby="cart-actions-heading"]');
    if (actions) {
      const undoButton = actions.querySelector('[data-cart-action="undo"]');
      const redoButton = actions.querySelector('[data-cart-action="redo"]');
      if (undoButton) undoButton.disabled = state.undoStack.length === 0;
      if (redoButton) redoButton.disabled = state.redoStack.length === 0;
    }
  }

  function customizationLabel(key) {
    return {
      text: "客製文字",
      verse: "經文",
      specification: "規格",
      description: "需求",
    }[key] || "客製內容";
  }

  function undoCart() {
    if (!state.undoStack.length) {
      announce("目前沒有可復原的購物車操作。");
      return;
    }
    state.redoStack.push(cloneCart(state.cart));
    state.cart = state.undoStack.pop();
    saveCartToStorage();
    renderCart();
    renderCartToOrderForm();
    updateCartBadge(true);
    announce("已復原上一個購物車操作。");
  }

  function redoCart() {
    if (!state.redoStack.length) {
      announce("目前沒有可重做的購物車操作。");
      return;
    }
    state.undoStack.push(cloneCart(state.cart));
    if (state.undoStack.length > MAX_HISTORY) {
      state.undoStack.shift();
    }
    state.cart = state.redoStack.pop();
    saveCartToStorage();
    renderCart();
    renderCartToOrderForm();
    updateCartBadge(true);
    announce("已重做購物車操作。");
  }

  function clearCart() {
    if (!state.cart.length) {
      announce("購物車目前沒有商品。");
      return;
    }
    if (!window.confirm("確定要清空購物車嗎？")) {
      return;
    }
    commitCart([], "購物車已清空。");
  }

  function getPageSection(id) {
    const heading = byId(id);
    return heading ? heading.closest("section") : null;
  }

  function sortProducts(items, sortBy) {
    const sorted = [...items];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => {
        if (a.price === null || b.price === null) {
          return a.price === b.price ? a.name.localeCompare(b.name, "zh-Hant") : a.price === null ? 1 : -1;
        }
        return a.price - b.price || a.name.localeCompare(b.name, "zh-Hant");
      });
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => {
        if (a.price === null || b.price === null) {
          return a.price === b.price ? a.name.localeCompare(b.name, "zh-Hant") : a.price === null ? 1 : -1;
        }
        return b.price - a.price || a.name.localeCompare(b.name, "zh-Hant");
      });
    } else if (sortBy === "featured") {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name, "zh-Hant"));
    }
    return sorted;
  }

  function renderProductsInSection(section, items, options = {}) {
    if (!section) {
      return;
    }
    for (const article of section.querySelectorAll(":scope > article")) {
      article.remove();
    }
    const fragment = document.createDocumentFragment();
    for (const product of items) {
      fragment.append(createProductCard(product, options));
    }
    section.append(fragment);
  }

  function initBooksCatalog() {
    const form = byId("book-filter-form");
    const section = byId("book-list");
    const status = byId("book-result-status");
    if (!form || !section || !status) {
      return;
    }

    const searchInput = byId("book-search");
    const category = byId("book-category");
    const sort = byId("book-sort");
    if (!searchInput || !category || !sort) {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const authorParam = params.get("author");
    const bookParam = params.get("book");
    let requestedAuthor = authorParam
      ? authors.find((author) =>
        author.id === authorParam || normalizeText(author.name) === normalizeText(authorParam))
      : null;
    let requestedBook = bookParam ? productById.get(bookParam) : null;
    let invalidAuthor = Boolean(authorParam && !requestedAuthor);
    let invalidBook = Boolean(bookParam && (!requestedBook || requestedBook.type !== "used-book"));
    if (authorParam) {
      searchInput.value = requestedAuthor ? requestedAuthor.name : authorParam;
    } else if (requestedBook) {
      searchInput.value = requestedBook.name;
    }
    const knownCategories = new Set([...category.options].map((option) => option.value));
    for (const [value, label] of Object.entries(categoryNames)) {
      if (["theology", "devotion", "bible", "faith", "literature", "other"].includes(value) && !knownCategories.has(value)) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        category.append(option);
      }
    }

    const render = () => {
      const query = normalizeText(searchInput.value);
      const selectedCategory = category.value;
      const matches = products.filter((product) => {
        if (product.type !== "used-book") return false;
        if (invalidAuthor || invalidBook) return false;
        if (requestedAuthor && product.authorId !== requestedAuthor.id) return false;
        if (requestedBook && product.id !== requestedBook.id) return false;
        if (selectedCategory && product.category !== selectedCategory) return false;
        const searchable = normalizeText([
          product.name,
          product.author,
          product.publisher,
          categoryNames[product.category],
          ...product.tags,
        ].join(" "));
        return !query || searchable.includes(query);
      });
      const sorted = sortProducts(matches, sort.value);
      renderProductsInSection(section, sorted);
      status.textContent = invalidAuthor || invalidBook
        ? "找不到符合條件的書籍，請返回作者介紹或調整查詢條件。"
        : sorted.length
          ? `符合條件的書籍：${sorted.length} 本。價格與可供數量均為示意資料。`
          : requestedAuthor
            ? `目前沒有可確認並連結至「${requestedAuthor.name}」的本站書籍資料。`
            : "找不到符合條件的書籍，請調整關鍵字或分類。";
      replayAnimation(status, "status-refresh");
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      render();
      announce(status.textContent);
    });
    searchInput.addEventListener("input", render);
    category.addEventListener("change", render);
    sort.addEventListener("change", render);
    form.addEventListener("reset", () => window.setTimeout(() => {
      category.value = "";
      if (authorParam || bookParam) {
        window.history.replaceState(null, "", window.location.pathname);
        requestedAuthor = null;
        requestedBook = null;
        invalidAuthor = false;
        invalidBook = false;
      }
      render();
    }, 0));
    render();
    if (requestedBook && !invalidBook) {
      scrollToHashTarget(`product-${requestedBook.id}`);
    }
  }

  function initAuthorProfiles() {
    const selectedPanel = byId("selected-author-panel");
    const selectedContent = byId("selected-author-content");
    const picker = byId("author-picker-grid");
    const searchForm = byId("author-search-form");
    if (!selectedPanel || !selectedContent || !picker || !searchForm) {
      return;
    }

    const searchInput = byId("author-search-input");
    const searchResults = byId("author-search-results");
    const searchStatus = byId("author-search-status");
    let selectedAuthorId = "";

    const authorBooks = (authorId) => products.filter(
      (product) => product.type === "used-book" && product.authorId === authorId,
    );

    const updateSelectionState = () => {
      for (const button of document.querySelectorAll(
        "#author-picker-grid [data-author-id], #author-search-results [data-author-id]",
      )) {
        button.setAttribute("aria-pressed", String(button.dataset.authorId === selectedAuthorId));
      }
    };

    const createAuthorChoice = (author, className) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = className;
      button.dataset.authorId = author.id;
      button.setAttribute("aria-pressed", "false");
      button.append(createImage(
        author,
        author.imageAlt || `${author.name}作者照片`,
        `${className}__image`,
      ));
      button.append(makeElement("span", author.name));
      button.addEventListener("click", () => selectAuthor(author.id, true));
      return button;
    };

    const selectAuthor = (authorId, shouldScroll = false) => {
      const author = authorById.get(authorId);
      if (!author) {
        return;
      }
      selectedAuthorId = author.id;

      const detail = document.createElement("article");
      detail.className = "author-detail";
      detail.id = `author-${author.id}`;
      detail.dataset.authorId = author.id;
      detail.append(createImage(
        author,
        author.imageAlt || `${author.name}作者照片`,
        "author-detail__photo",
      ));

      const content = document.createElement("div");
      content.className = "author-detail__content";
      const nameHeading = makeElement("h3", author.name);
      nameHeading.id = "selected-author-name";
      content.append(nameHeading);
      content.append(makeElement("p", author.bio, "author-detail__bio"));
      if (author.imageAlt && author.imageAlt.includes("待人工確認")) {
        content.append(makeElement(
          "p",
          "此圖片依素材檔名配對，人物身分尚待人工確認。",
          "author-profile__image-note",
        ));
      }

      const books = authorBooks(author.id);
      content.append(makeElement(
        "h4",
        books.length ? `本站著作（${books.length} 本）` : "本站著作",
      ));
      content.append(makeElement(
        "p",
        "本頁商品資訊為示意資料，實際價格、庫存及商品內容待確認。",
        "author-detail__demo-notice",
      ));
      if (books.length) {
        const bookGrid = document.createElement("div");
        bookGrid.className = "author-detail__book-grid";
        renderProductsInSection(bookGrid, books, { compactBookMetadata: true });
        content.append(bookGrid);
      } else {
        content.append(makeElement("p", "目前沒有可確認並連結至此作者的本站書籍資料。"));
      }

      const searchLink = makeElement("a", `在書籍查詢中查看${author.name}的著作`);
      searchLink.href = `book-search.html?author=${encodeURIComponent(author.id)}`;
      content.append(searchLink);
      detail.append(content);
      selectedContent.replaceChildren(detail);
      updateSelectionState();

      if (shouldScroll) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}#author-${encodeURIComponent(author.id)}`,
        );
        selectedPanel.scrollIntoView({
          behavior: hasReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      }
    };

    const renderSearchResults = (value) => {
      searchResults.replaceChildren();
      const query = normalizeText(value);
      if (!query) {
        searchStatus.textContent = "輸入作者名稱後搜尋。";
        return;
      }

      const matches = authors.filter((author) =>
        normalizeText(author.name).includes(query),
      );
      if (!matches.length) {
        searchStatus.textContent = "找不到符合條件的作者";
        return;
      }

      searchStatus.textContent = `找到 ${matches.length} 位作者，選取姓名即可查看介紹。`;
      for (const author of matches) {
        searchResults.append(createAuthorChoice(author, "author-search-result"));
      }
      updateSelectionState();
    };

    for (const author of authors) {
      picker.append(createAuthorChoice(author, "author-picker-button"));
    }

    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      renderSearchResults(searchInput.value);
    });
    searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
    searchForm.addEventListener("reset", () => {
      window.setTimeout(() => renderSearchResults(""), 0);
    });

    const hashAuthorId = window.location.hash.startsWith("#author-")
      ? window.location.hash.slice("#author-".length)
      : "";
    const queryAuthorId = new URLSearchParams(window.location.search).get("author") || "";
    const initialAuthorId = authorById.has(hashAuthorId)
      ? hashAuthorId
      : authorById.has(queryAuthorId)
        ? queryAuthorId
        : selectedPanel.dataset.defaultAuthorId;
    selectAuthor(authorById.has(initialAuthorId) ? initialAuthorId : authors[0].id);
    if (hashAuthorId && authorById.has(hashAuthorId)) {
      selectedPanel.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }

  function initGiftsPage() {
    const form = byId("gift-filter-form");
    const searchInput = byId("gift-search");
    const categoryFilter = byId("gift-category");
    const sortSelect = byId("gift-sort");
    const section = byId("gift-product-list");
    const status = byId("gift-result-status");
    const groups = [
      { category: "bookmark", section: byId("gift-bookmark-category"), list: byId("gift-bookmark-products") },
      { category: "mug", section: byId("gift-mug-category"), list: byId("gift-mug-products") },
      { category: "tote", section: byId("gift-tote-category"), list: byId("gift-tote-products") },
    ];
    if (!section || !status || groups.some((group) => !group.section || !group.list)) return;
    const visibleCategories = new Set(groups.map((group) => group.category));

    const params = new URLSearchParams(window.location.search);
    const productParam = params.get("product");
    const requestedProduct = productParam
      ? products.find((product) =>
        product.id === productParam &&
        product.type === "gift" &&
        visibleCategories.has(product.category))
      : null;
    const invalidProduct = Boolean(productParam && !requestedProduct);
    if (requestedProduct && categoryFilter) {
      categoryFilter.value = requestedProduct.category;
    }

    const render = () => {
      const query = normalizeText(searchInput ? searchInput.value : "");
      const selectedCategory = categoryFilter ? categoryFilter.value : "";
      const matches = products.filter((product) => {
        if (product.type !== "gift") return false;
        if (!visibleCategories.has(product.category)) return false;
        if (invalidProduct) return false;
        if (requestedProduct && product.id !== requestedProduct.id) return false;
        if (selectedCategory && product.category !== selectedCategory) return false;
        const searchable = normalizeText([
          product.name,
          categoryNames[product.category],
          product.description,
          ...product.tags,
        ].join(" "));
        return !query || searchable.includes(query);
      });
      const sorted = sortProducts(matches, sortSelect ? sortSelect.value : "default");
      for (const group of groups) {
        const groupProducts = sorted.filter((product) => product.category === group.category);
        group.section.hidden = groupProducts.length === 0;
        renderProductsInSection(group.list, groupProducts, {
          showGiftGallery: true,
          showGiftMetadata: true,
        });
      }
      status.textContent = sorted.length
        ? `符合條件的文創品項：${sorted.length} 項。價格與庫存依商品資料列示，可加入購物車。`
        : invalidProduct
          ? "找不到網址指定的文創商品，請回到首頁或商品列表重新選擇。"
          : "沒有符合搜尋條件的文創品項，請調整關鍵字或分類。";
      replayAnimation(status, "status-refresh");
    };

    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        render();
        announce(status.textContent);
      });
      form.addEventListener("input", render);
      form.addEventListener("change", render);
      form.addEventListener("reset", () => window.setTimeout(render, 0));
    }

    render();
    if (requestedProduct && !invalidProduct) {
      scrollToHashTarget(`product-${requestedProduct.id}`);
    }
  }

  function initBudgetSettings() {
    const form = byId("budget-form");
    if (!form) return;

    const budget = byId("budget-amount");
    const quantity = byId("item-quantity");
    const status = byId("budget-settings-status");
    budget.min = "1";
    budget.max = String(MAX_SETTING_BUDGET);
    budget.step = "1";
    budget.required = true;
    quantity.min = "1";
    quantity.max = String(MAX_SETTING_QUANTITY);
    quantity.step = "1";
    quantity.required = true;

    form.addEventListener("invalid", () => {
      announce("請輸入有效預算及正整數商品數量。");
    }, true);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const budgetValue = budget.valueAsNumber;
      const quantityValue = quantity.valueAsNumber;
      if (!Number.isSafeInteger(budgetValue) || budgetValue < 1 || budgetValue > MAX_SETTING_BUDGET) {
        announce(`請輸入 1 至 ${currency(MAX_SETTING_BUDGET)} 之間的整數預算。`);
        budget.focus();
        return;
      }
      if (!validQuantity(quantityValue) || quantityValue > MAX_SETTING_QUANTITY) {
        announce(`商品數量須為 1 至 ${MAX_SETTING_QUANTITY} 的整數。`);
        quantity.focus();
        return;
      }

      const productType = form.elements.namedItem("product-type").selectedOptions[0].textContent;
      const category = form.elements.namedItem("book-category").selectedOptions[0].textContent;
      const author = form.elements.namedItem("author-preference").value.trim();
      const preferences = [
        `商品類型：${productType}`,
        `書籍分類：${category}`,
        author ? `作者偏好：${author}` : "",
      ].filter(Boolean).join("、");
      status.textContent =
        `設定摘要：預算 ${currency(budgetValue)}、商品數量 ${quantityValue} 件；${preferences}。僅供本頁參考，不會配對、產生推薦或儲存。`;
      replayAnimation(status, "status-refresh");
      announce(status.textContent);
    });
  }

  function createHomeAuthorCard(author) {
    const card = document.createElement("article");
    card.classList.add("author-card");
    card.id = `author-${author.id}`;
    if (author.image) {
      card.append(createImage({
        image: author.image,
        imageWidth: author.imageWidth,
        imageHeight: author.imageHeight,
      }, author.imageAlt || `${author.name}作者照片`, "author-image"));
    } else {
      card.append(makeElement("p", "作者照片素材待提供", "image-placeholder"));
    }

    card.append(makeElement("h3", author.name));
    card.append(makeElement("p", author.bio));
    card.append(makeElement(
      "p",
      author.representativeWorks.length
        ? `代表作品：${author.representativeWorks.join("、")}`
        : "代表作品：目前沒有可確認的本站書籍資料。",
    ));
    const profileLink = makeElement("a", "查看作者介紹");
    profileLink.href = `authors.html#author-${author.id}`;
    card.append(profileLink);
    return card;
  }

  function addFeaturedHomeProducts() {
    const giftSection = getPageSection("gifts-heading");
    if (giftSection) {
      const featuredGifts = ["bookmark", "mug", "tote"]
        .map((category) => products.find((product) =>
          product.type === "gift" && product.category === category))
        .filter(Boolean);
      const fragment = document.createDocumentFragment();
      for (const product of featuredGifts) {
        const card = createProductCard(product, { showDetails: false, showAdd: false });
        const link = makeElement("a", "查看商品");
        link.href = `gifts.html?product=${encodeURIComponent(product.id)}#product-${product.id}`;
        card.append(link);
        fragment.append(card);
      }
      giftSection.append(fragment);
    }

    const authorSection = getPageSection("authors-heading");
    if (authorSection) {
      const featuredAuthorIds = ["david-pawson", "c-s-lewis", "john-stott", "a-w-tozer"];
      const fragment = document.createDocumentFragment();
      for (const authorId of featuredAuthorIds) {
        const author = authorById.get(authorId);
        if (author) {
          fragment.append(createHomeAuthorCard(author));
        }
      }
      authorSection.append(fragment);
    }

    const bookSection = getPageSection("today-heading");
    if (!bookSection) return;
    for (const card of bookSection.querySelectorAll(":scope > article")) {
      const title = card.querySelector("h3")?.textContent.trim();
      const product = products.find((item) => item.name === title);
      if (!product) continue;
      card.classList.add("product-card");
      const link = card.querySelector("a[href^='book-search.html']");
      if (link) {
        link.href = `book-search.html?book=${encodeURIComponent(product.id)}#product-${product.id}`;
      }
      card.append(makeElement("p", `互動示意價格：${currency(product.price)}；實際價格待確認。`));
      const actions = document.createElement("div");
      actions.className = "product-card__actions";
      actions.append(
        createActionButton("商品詳情", "open-details", product.id),
        createActionButton("加入購物車", "add-product", product.id),
      );
      card.append(actions);
    }
  }

  function renderCartToOrderForm() {
    const orderForm = byId("order-form");
    if (!orderForm) return;
    const productField = byId("order-products");
    const quantityField = byId("order-quantity");
    const totalQuantity = state.cart.reduce((total, item) => total + item.quantity, 0);
    productField.value = state.cart
      .map((item) => {
        const product = productById.get(item.productId);
        const priceLabel = product && product.type === "gift" ? "單價" : "示意單價";
        return `${item.name} × ${item.quantity}（${priceLabel} ${currency(item.unitPrice)}）`;
      })
      .join("\n");
    quantityField.value = state.cart.length ? String(totalQuantity) : "";
    productField.dispatchEvent(new Event("input", { bubbles: true }));
    quantityField.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function validPhone(phone) {
      if (!/^[\d+\-\s()]+$/.test(phone)) {
        return false;
      }
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
  }

  function initOrderForm() {
    const form = byId("order-form");
    if (!form) return;
    renderCartToOrderForm();

    form.addEventListener("invalid", () => {
      announce("請檢查訂購表單中的必填欄位及格式。");
    }, true);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const phone = byId("order-phone");
      if (!validPhone(phone.value.trim())) {
        phone.setCustomValidity("請輸入 8 至 15 位數字的聯絡電話。");
        phone.reportValidity();
        phone.setCustomValidity("");
        announce("聯絡電話格式不正確，請輸入 8 至 15 位數字。");
        phone.focus();
        return;
      }

      const quantity = byId("order-quantity").valueAsNumber;
      if (!validQuantity(quantity)) {
        announce("訂購數量必須是大於 0 的整數。");
        byId("order-quantity").focus();
        return;
      }
      const delivery = form.querySelector('input[name="delivery-method"]:checked');
      const payment = form.querySelector('input[name="payment-method"]:checked');
      if (!delivery || !payment) {
        announce("請選擇配送方式及付款方式（方式仍待品牌確認）。");
        return;
      }

      const summaryText = byId("order-summary-result-text");
      const cartTotal = state.cart.reduce(
        (total, item) => total + item.unitPrice * item.quantity,
        0,
      );
      const productSummary = byId("order-products").value.trim();
      summaryText.textContent =
        `商品：${productSummary}；數量：${quantity} 件；配送方式：${delivery.labels[0]?.textContent || delivery.value}；付款選項：${payment.labels[0]?.textContent || payment.value}。` +
        (state.cart.length ? ` 購物車示意總額：${currency(cartTotal)}。` : "") +
        " 尚未傳送訂單或完成付款。";
      byId("order-summary-result").hidden = false;
      replayAnimation(byId("order-summary-result"), "feedback-success");
      announce("訂購資料格式檢查完成；目前為網站展示與前端操作功能，尚未連接正式訂單系統。");
    });
  }

  function initRareBookForm() {
    const form = byId("rare-book-form");
    if (!form) return;
    const result = byId("rare-form-result");
    byId("budget").step = "1";

    form.addEventListener("invalid", () => {
      announce("請檢查協尋表單中的必填欄位及格式。");
    }, true);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = byId("customer-email");
      const phone = byId("customer-phone");
      const budget = byId("budget");
      if (phone.value.trim() && !validPhone(phone.value.trim())) {
        phone.setCustomValidity("請輸入 8 至 15 位數字的聯絡電話。");
        phone.reportValidity();
        phone.setCustomValidity("");
        announce("聯絡電話格式不正確，請檢查後再整理需求。");
        phone.focus();
        return;
      }
      if (budget.value !== "" && (!Number.isFinite(budget.valueAsNumber) || budget.valueAsNumber < 0)) {
        announce("可接受預算請輸入 0 或以上的有效數字。");
        budget.focus();
        return;
      }
      if (!email.validity.valid) {
        announce("電子郵件格式不正確，請檢查後再整理需求。");
        email.focus();
        return;
      }

      result.textContent = [
        `書籍：${byId("book-title").value.trim()}`,
        byId("author-name").value.trim() ? `作者：${byId("author-name").value.trim()}` : "",
        byId("publisher-name").value.trim() ? `出版社：${byId("publisher-name").value.trim()}` : "",
        byId("edition").value.trim() ? `版本：${byId("edition").value.trim()}` : "",
        budget.value !== "" ? `可接受預算：${currency(budget.valueAsNumber)}` : "",
        "協尋需求已完成前端整理，目前尚未連接正式客服或後端訂單系統。",
      ].filter(Boolean).join("｜");
      replayAnimation(result, "feedback-success");
      announce(result.textContent);
    });

    form.addEventListener("reset", () => {
      window.setTimeout(() => {
        result.textContent = "";
      }, 0);
    });
  }

  function initCustomGiftForm() {
    const form = byId("custom-gift-form");
    if (!form) return;
    const specifications = document.createElement("p");
    const label = makeElement("label", "商品規格");
    label.htmlFor = "gift-specification";
    const select = document.createElement("select");
    select.id = "gift-specification";
    select.name = "gift-specification";
    for (const value of ["標準款", "客製款"]) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.append(option);
    }
    specifications.append(label, select);
    byId("gift-type").closest("p").after(specifications);

    const typeSelect = byId("gift-type");
    const quantity = byId("gift-quantity");
    const updateSpecifications = () => {
      const product = products.find((item) => item.category === typeSelect.value && item.type === "gift");
      select.replaceChildren();
      if (!product) {
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "請先選擇商品類型";
        select.append(option);
        quantity.removeAttribute("max");
        select.disabled = true;
        return;
      }
      if (product.specifications.length) {
        for (const value of product.specifications) {
          const option = document.createElement("option");
          option.value = value;
          option.textContent = value;
          select.append(option);
        }
        select.disabled = false;
      } else {
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "規格待確認";
        option.disabled = true;
        select.append(option);
        select.disabled = true;
      }
      if (Number.isSafeInteger(product.stock)) {
        quantity.max = String(product.stock);
      } else {
        quantity.removeAttribute("max");
      }
    };
    typeSelect.addEventListener("change", updateSpecifications);
    updateSpecifications();

    const feedback = byId("custom-gift-status");
    quantity.required = true;
    quantity.min = "1";
    quantity.step = "1";

    form.addEventListener("invalid", () => {
      feedback.textContent = "請檢查客製化需求表單中的必填欄位。";
      replayAnimation(feedback, "status-refresh");
      announce("請檢查客製化需求表單中的必填欄位。");
    }, true);
    form.addEventListener("reset", () => {
      window.setTimeout(() => {
        feedback.textContent = "此表單僅供前端示範；需求資料不會保存或傳送。";
      }, 0);
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const selected = typeSelect.value;
      const categoryProducts = products.filter(
        (item) => item.type === "gift" && item.category === selected,
      );
      if (!categoryProducts.length) {
        feedback.textContent = "請選擇有效的文創商品類型。";
        replayAnimation(feedback, "status-refresh");
        announce(feedback.textContent);
        return;
      }
      if (categoryProducts.length > 1) {
        feedback.textContent = "此分類有多款獨立商品，需求表單不會代選款式或加入購物車；請待款式與訂購資料確認後再下單。";
        replayAnimation(feedback, "status-refresh");
        announce(feedback.textContent);
        return;
      }
      const product = categoryProducts[0];
      if (!isPurchasable(product)) {
        feedback.textContent = "商品價格與供應狀態尚待確認；此需求表單不會將商品加入購物車、儲存資料或傳送給客服。";
        replayAnimation(feedback, "status-refresh");
        announce(feedback.textContent);
        return;
      }
      const count = quantity.valueAsNumber;
      if (!validQuantity(count)) {
        feedback.textContent = "商品數量必須是大於 0 的整數。";
        replayAnimation(feedback, "status-refresh");
        announce("商品數量必須是大於 0 的整數。");
        quantity.focus();
        return;
      }
      const customizations = {
        text: byId("custom-text").value.trim(),
        verse: byId("verse-content").value.trim(),
        specification: byId("gift-specification")?.value || "",
        description: byId("gift-description").value.trim(),
      };
      const added = addToCart(product.id, count, customizations);
      if (added) {
        form.reset();
        window.setTimeout(() => {
          feedback.textContent = "需求內容僅加入本機前端示意購物車，沒有保存或傳送給客服。";
          replayAnimation(feedback, "feedback-success");
        }, 0);
        announce("客製化內容已附加至購物車示意品項；聯絡方式不會保存，也未傳送給客服。");
      }
    });
  }

  function initOrderAndRequestForms() {
    initRareBookForm();
    initOrderForm();
  }

  function handleDocumentClick(event) {
    const actionElement = event.target.closest("[data-action]");
    if (!actionElement) return;
    const { action, productId, cartKey } = actionElement.dataset;

    if (action === "open-details") {
      openProductDetails(productId, actionElement);
    } else if (action === "close-details") {
      byId("product-dialog")?.close();
    } else if (action === "dialog-add") {
      openDialogCartItem();
    } else if (action === "add-product") {
      addToCart(productId);
    } else if (action === "remove-cart-item") {
      animateCartRemoval(cartKey, actionElement);
    } else if (action === "increase-quantity" || action === "decrease-quantity") {
      const item = state.cart.find((candidate) => cartItemKey(candidate) === cartKey);
      if (!item) {
        announce("找不到要調整的購物車商品。");
        return;
      }
      const change = action === "increase-quantity" ? 1 : -1;
      updateCartItemQuantity(cartKey, item.quantity + change);
    } else if (action === "cart-undo") {
      undoCart();
    } else if (action === "cart-redo") {
      redoCart();
    } else if (action === "cart-clear") {
      clearCart();
    }
  }

  function handleDocumentChange(event) {
    const input = event.target.closest("[data-cart-quantity]");
    if (!input) return;
    const key = input.dataset.cartQuantity;
    updateCartItemQuantity(key, input.valueAsNumber);
  }

  function connectCartButtons() {
    const actions = document.querySelector('[aria-labelledby="cart-actions-heading"]');
    if (!actions) return;
    const buttons = [...actions.querySelectorAll("button")];
    const labels = ["清空購物車", "復原", "重做"];
    const actionsByIndex = ["cart-clear", "cart-undo", "cart-redo"];
    buttons.forEach((button, index) => {
      if (actionsByIndex[index]) {
        button.dataset.action = actionsByIndex[index];
        button.textContent = labels[index];
      }
    });
  }

  function connectCheckoutLink() {
    const link = document.querySelector('main a[href="order-service.html"]');
    if (!link || !byId("cart-table")) return;
    link.addEventListener("click", (event) => {
      if (!state.cart.length) {
        event.preventDefault();
        announce("購物車目前沒有商品，請先加入示意商品再前往訂購介面。");
      }
    });
  }

  function initializeSite() {
    addSharedStatusRegions();
    state.cart = readCartFromStorage();
    createProductDialog();
    updateCartBadge();
    renderCart();
    connectCartButtons();
    connectCheckoutLink();

    initAuthorProfiles();
    initBooksCatalog();
    initCustomGiftForm();
    initGiftsPage();
    initBudgetSettings();
    initOrderAndRequestForms();
    addFeaturedHomeProducts();

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("change", handleDocumentChange);
    initNavigation();
    initFormMotionFeedback();
    initScrollReveals();
    document.body.classList.add("js-ready");
  }

  initializeSite();
})();