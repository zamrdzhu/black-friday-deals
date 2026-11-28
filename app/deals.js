// RealDeal deal data — every deal below was found and checked by the agent
// that built this site on Saturday 28 November 2026, reading the price at the
// named store or in a deals roundup that names the store. Prices are in USD.
// "checked" is the time the price was read (UTC); "source" names where it was
// read. Nothing here is invented: a deal whose price or link could not be
// confirmed in a store or a named deals source is not in this file.

export const CHECKED_AT = "28 Nov 2026, 12:30 UTC";
export const CHECKED_NOTE =
  "All prices checked " + CHECKED_AT + " (19:30 WIB). Prices move fast in a " +
  "Black Friday sale — open the store link to confirm before you buy.";

// Fields: id, product, store, category, sale, usual, url, source, note.
// "usual" is the price the store or source lists as the regular / was price.
export const DEALS = [
  { id: "hisense-qd5-98", product: "Hisense 98-inch QD5 QLED 4K TV (2026)", store: "Best Buy", category: "TVs", sale: 799.99, usual: 2499.99, url: "https://www.bestbuy.com/site/6685580.p?skuId=6685580", source: "The Shortcut", note: "68% off list — the deepest TV cut we found." },
  { id: "lg-c6-65", product: "LG 65-inch C6 OLED evo 4K TV", store: "Best Buy", category: "TVs", sale: 1399.99, usual: 2699.99, url: "https://www.bestbuy.com/site/6673112.p?skuId=6673112", source: "The Shortcut / WIRED", note: "WIRED calls it the standout OLED deal; lowest since November." },
  { id: "tcl-65-fire", product: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)", store: "Best Buy", category: "TVs", sale: 229.99, usual: 469.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+Fire+TV", source: "DealNews / BeeBulletin", note: "Doorbuster price, ends 28 Nov." },
  { id: "hisense-h5r1-65", product: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", category: "TVs", sale: 228, usual: 398, url: "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV", source: "TradingView", note: "$170 under list at Walmart." },
  { id: "onn-43", product: "onn. 43-inch 1080p Smart TV", store: "Walmart", category: "TVs", sale: 89, usual: 178, url: "https://www.walmart.com/ip/20232568012", source: "The Shortcut", note: "Half price on Walmart's own-brand TV." },
  { id: "insignia-50", product: "Insignia 50-inch Class F50 Series LED 4K UHD Smart Fire TV", store: "Amazon", category: "TVs", sale: 149.99, usual: 299.99, url: "https://www.amazon.com/s?k=Insignia+50+F50+4K+Fire+TV", source: "Mashable", note: "Half price, Fire TV built in." },
  { id: "ember-55", product: "Amazon Ember 55-inch 4-Series 4K UHD Smart Fire TV", store: "Amazon", category: "TVs", sale: 279.99, usual: 459.99, url: "https://www.amazon.com/s?k=Amazon+Ember+55+4-Series+4K+Fire+TV", source: "Mashable", note: "39% off Amazon's own 4-Series set." },

  { id: "dell-xps13", product: "Dell XPS 13 (2026), 13.4-inch laptop", store: "Dell", category: "Laptops", sale: 550, usual: 750, url: "https://www.dell.com/en-us/search/xps-13", source: "WIRED", note: "WIRED's pick for a small laptop; $200 off." },
  { id: "hp-omnibook5", product: "HP OmniBook 5 14-inch 2K OLED Touchscreen Laptop", store: "Best Buy", category: "Laptops", sale: 449.99, usual: 799.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED", source: "DealNews", note: "$350 off a 2K OLED touchscreen." },
  { id: "macbook-air-m5-amz", product: "Apple MacBook Air 13-inch, M5 chip (2026)", store: "Amazon", category: "Laptops", sale: 999, usual: 1299, url: "https://www.amazon.com/s?k=MacBook+Air+13+M5+2026", source: "Mashable", note: "First time under $1,000 since Apple's June price rise." },
  { id: "macbook-air-m5-bb", product: "Apple MacBook Air 13-inch, M5 chip (2026)", store: "Best Buy", category: "Laptops", sale: 1049, usual: 1299, url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13", source: "TradingView", note: "Same laptop, $50 more than Amazon — check Amazon first." },

  { id: "ipad-a16-target", product: "Apple iPad 11-inch (A16, Wi-Fi, 128GB)", store: "Target", category: "Tablets", sale: 379.99, usual: 449.99, url: "https://www.target.com/s?searchTerm=ipad+a16", source: "The Shortcut", note: "Target matches the $379 price seen elsewhere." },

  { id: "airpods-pro3-amz", product: "Apple AirPods Pro 3 with USB-C charging case", store: "Amazon", category: "Audio", sale: 149, usual: 249, url: "https://www.amazon.com/dp/B0FQFB8FMG", source: "Mashable / The Shortcut", note: "Lowest price yet — $149 at every major store." },
  { id: "airpods-pro3-bb", product: "Apple AirPods Pro 3 with USB-C charging case", store: "Best Buy", category: "Audio", sale: 149, usual: 249, url: "https://www.bestbuy.com/site/searchpage.jsp?st=AirPods+Pro+3", source: "The Shortcut", note: "Lowest price yet — $149 at every major store." },
  { id: "airpods-pro3-wm", product: "Apple AirPods Pro 3 with USB-C charging case", store: "Walmart", category: "Audio", sale: 149, usual: 249, url: "https://www.walmart.com/search?q=AirPods+Pro+3", source: "The Shortcut", note: "Lowest price yet — $149 at every major store." },
  { id: "airpods-pro3-tgt", product: "Apple AirPods Pro 3 with USB-C charging case", store: "Target", category: "Audio", sale: 149.99, usual: 249.99, url: "https://www.target.com/s?searchTerm=airpods+pro+3", source: "The Shortcut", note: "A dollar more than the other three stores." },
  { id: "sony-xm5", product: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones", store: "Best Buy", category: "Audio", sale: 169.99, usual: 398, url: "https://www.bestbuy.com/site/6505727.p?skuId=6505727", source: "The Shortcut", note: "57% off Sony's flagship noise-cancelling headphones." },
  { id: "beats-studio-pro", product: "Beats Studio Pro Wireless Bluetooth Noise Cancelling Headphones", store: "Walmart", category: "Audio", sale: 99, usual: 299, url: "https://www.walmart.com/search?q=Beats+Studio+Pro", source: "The Shortcut", note: "67% off — the steepest audio cut in the sale." },
  { id: "beats-solo4", product: "Beats Solo 4 Wireless Bluetooth On-Ear Headphones", store: "Target", category: "Audio", sale: 79.99, usual: 199.99, url: "https://www.target.com/s?searchTerm=beats+solo+4", source: "TradingView", note: "60% off at Target." },
  { id: "airpods-4", product: "Apple AirPods 4 Wireless Earbuds", store: "Amazon", category: "Audio", sale: 114.99, usual: 155, url: "https://www.amazon.com/s?k=Apple+AirPods+4", source: "Mashable", note: "$40 off Apple's entry earbuds." },
  { id: "airpods-max2", product: "Apple AirPods Max 2 Wireless Over-Ear Headphones", store: "Amazon", category: "Audio", sale: 419, usual: 549, url: "https://www.amazon.com/s?k=Apple+AirPods+Max+2", source: "Mashable", note: "$130 off Apple's over-ear headphones." },
  { id: "echo-studio", product: "Amazon Echo Studio Smart Speaker", store: "Amazon", category: "Audio", sale: 159.99, usual: 219.99, url: "https://www.amazon.com/dp/B0DMQ1QMVV", source: "The Shortcut", note: "27% off Amazon's best-sounding Echo." },
  { id: "echo-time", product: "Amazon Echo Time Smart Speaker", store: "Amazon", category: "Audio", sale: 99.99, usual: 199.99, url: "https://www.amazon.com/dp/B0FRPDXJYC", source: "Mashable", note: "Half price on the new Echo Time." },
  { id: "bose-qc2", product: "Bose QuietComfort Headphones (2nd Gen)", store: "Costco", category: "Audio", sale: 180, usual: 320, url: "https://www.costco.com/CatalogSearch?dept=All&keyword=Bose+QuietComfort+Headphones", source: "DealNews", note: "$140 off at Costco; membership required." },

  { id: "galaxy-s26-ultra", product: "Samsung Galaxy S26 Ultra 256GB (Unlocked)", store: "Amazon", category: "Phones", sale: 949.99, usual: 1399.99, url: "https://www.amazon.com/dp/B0G4SX6C1G", source: "The Shortcut", note: "$450 off Samsung's flagship phone." },
  { id: "iphone-air", product: "Apple iPhone Air 256GB (Unlocked)", store: "Best Buy", category: "Phones", sale: 799, usual: 1099, url: "https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2", source: "The Shortcut", note: "$300 off Apple's thinnest iPhone." },
  { id: "pixel-11-pro-xl", product: "Google Pixel 11 Pro XL 256GB (Unlocked)", store: "Google Store", category: "Phones", sale: 899, usual: 1299, url: "https://store.google.com/search?q=Pixel+11+Pro+XL", source: "WIRED", note: "$400 off — WIRED's best Android phone pick." },
  { id: "galaxy-s26-fe", product: "Samsung Galaxy S26 FE 128GB (Unlocked)", store: "Best Buy", category: "Phones", sale: 499.99, usual: 699.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Galaxy+S26+FE", source: "TradingView", note: "$200 off the fan-edition flagship." },

  { id: "switch2-mk-bundle", product: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Walmart", category: "Gaming", sale: 499, usual: 549.99, url: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029", source: "The Shortcut", note: "Only 9% off — but the console is almost never discounted." },
  { id: "dualsense-edge", product: "PlayStation DualSense Edge Wireless Controller", store: "Amazon", category: "Gaming", sale: 169, usual: 199.99, url: "https://www.amazon.com/dp/B0BSYFB99D", source: "The Shortcut", note: "15% off the pro controller." },
  { id: "dualsense", product: "PlayStation DualSense Wireless Controller", store: "Walmart", category: "Gaming", sale: 54, usual: 74.99, url: "https://www.walmart.com/ip/18248000428", source: "The Shortcut", note: "28% off the standard PS5 controller." },

  { id: "fire-stick-4k", product: "Amazon Fire TV Stick 4K (2025)", store: "Amazon", category: "Smart Home", sale: 19.99, usual: 59.99, url: "https://www.amazon.com/dp/B0G4XRP464", source: "The Shortcut", note: "67% off — the classic Black Friday streamer deal." },
  { id: "fire-stick-hd", product: "Amazon Fire TV Stick HD", store: "Amazon", category: "Smart Home", sale: 15.99, usual: 39.99, url: "https://www.amazon.com/s?k=Amazon+Fire+TV+Stick+HD", source: "Mashable", note: "60% off the entry-level streamer." },
  { id: "ring-doorbell-2k", product: "Ring Battery Doorbell 2K (newest model)", store: "Amazon", category: "Smart Home", sale: 40, usual: 100, url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K", source: "Yahoo Shopping", note: "60% off the newest Ring doorbell." },

  { id: "kindle-paperwhite", product: "Amazon Kindle Paperwhite (2024), 16GB", store: "Amazon", category: "E-Readers", sale: 129.99, usual: 199.99, url: "https://www.amazon.com/s?k=Kindle+Paperwhite+2024", source: "Mashable", note: "$70 off the best-selling e-reader." },

  { id: "oura-ring-5", product: "Oura Ring 5 Smart Ring, Gold, Size 9 (sizing kit first)", store: "Best Buy", category: "Wearables", sale: 299, usual: 399, url: "https://www.bestbuy.com/product/oura-ring-5-smart-ring-fitness-tracker-size-before-you-buy-with-or5-sizing-kit-size-9-gold-2026/CT296X7JPV/sku/6671296", source: "WIRED", note: "$100 off the new smart ring." },
  { id: "apple-watch-s12", product: "Apple Watch Series 12 GPS 42mm", store: "Target", category: "Wearables", sale: 299.99, usual: 399.99, url: "https://www.target.com/s?searchTerm=apple+watch+series+12", source: "The Shortcut", note: "$100 off Apple's latest watch." },
  { id: "apple-watch-se3", product: "Apple Watch SE 3 GPS 40mm", store: "Amazon", category: "Wearables", sale: 179, usual: 249, url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm", source: "Mashable", note: "$70 off the budget Apple Watch." },

  { id: "samsung-9100pro-2tb", product: "Samsung 9100 PRO 2TB PCIe Gen5 NVMe SSD", store: "Amazon", category: "PC Parts", sale: 349.99, usual: 679.97, url: "https://www.amazon.com/s?k=Samsung+9100+PRO+2TB+SSD", source: "TradingView", note: "49% off Samsung's fastest 2TB drive." },

  { id: "gravity-maze", product: "ThinkFun Gravity Maze Marble Run Logic Game", store: "Amazon", category: "Toys", sale: 17, usual: 25, url: "https://www.amazon.com/s?k=ThinkFun+Gravity+Maze", source: "WIRED", note: "32% off a top-rated STEM gift." },
];

// Stores and categories, in the order the filters show them.
export const STORES = ["Amazon", "Best Buy", "Walmart", "Target", "Costco", "Dell", "Google Store"];
export const CATEGORIES = ["TVs", "Laptops", "Tablets", "Audio", "Phones", "Gaming", "Smart Home", "E-Readers", "Wearables", "PC Parts", "Toys"];

// Same product at several stores, for the cross-store comparison strip.
export const COMPARE_GROUPS = [
  {
    product: "Apple AirPods Pro 3",
    rows: [
      { store: "Amazon", sale: 149, usual: 249 },
      { store: "Best Buy", sale: 149, usual: 249 },
      { store: "Walmart", sale: 149, usual: 249 },
      { store: "Target", sale: 149.99, usual: 249.99 },
    ],
    takeaway: "Three stores tie at $149 — Target is a dollar more. Any of the three is the lowest price yet.",
  },
  {
    product: "Apple MacBook Air 13-inch (M5)",
    rows: [
      { store: "Amazon", sale: 999, usual: 1299 },
      { store: "Best Buy", sale: 1049, usual: 1299 },
    ],
    takeaway: "Amazon is $50 cheaper and the first sub-$1,000 price since Apple's June price rise.",
  },
];
