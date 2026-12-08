export interface MenuItem {
  name: string;
  description: string;
  story?: string;
}

export interface MenuConcept {
  id: string;
  title: string;
  subtitle: string;
  theme: string;
  cuisine: string;
  date?: string;
  heroImage?: string;
  heroImageAlt?: string;
  galleryImages?: string[];
  items: MenuItem[];
}

export const concepts: Record<string, MenuConcept> = {
  "000": {
    id: "000",
    title: "Heritage",
    subtitle: "A Journey Through Memory & Flavor",
    theme: "Merging Filipino flavours to Chinese staples, Filipino street style, but home edition",
    cuisine: "Filipino / Chinese influence",
    date: "October 15, 2025",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_1400,h_700,g_auto,q_auto,f_auto/v1760736556/DSC04934_patl78.jpg",
    heroImageAlt: "Heritage concept hero image showcasing Filipino-Chinese fusion cuisine",
    galleryImages: [
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1760736558/IMG_9791_oxir7g.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1760736557/IMG_0463_crlvzg.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1760736556/DSC04934_patl78.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1760736557/DSC04942_shrd2p.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1760736557/DSC04936_fzk9nu.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1760736558/IMG_9826_zgimy7.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1760736557/DSC04937_cwopwi.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1760736557/IMG_0457_jsso25.jpg"
    ],
    items: [
      {
        name: "Munchers Dip",
        description: "Hummus-inspired dip with green peas, soy bean paste, sesame, yogurt, parsley, and lemon juice",
        story: "Munchers is a typical green peas snack for Filipino kids, and I used to have it with my brother after school. This simply, is the memory of my brother and I after school, in dip form :)"
      },
      {
        name: "Skirted Chicken Dumplings",
        description: "Dumplings with a crispy skirt topped with a Filipino/Chinese fused sauce",
        story: "The sauce is a combination of chilies, scallions, soy sauce, vinegar, and ginger. A dish my favorite chef Sohla el Waylly taught me during the pandemic as I was preparing to move to Europe. I promised myself to cook this one day, and it's a full circle moment serving this now."
      },
      {
        name: "Fresh Lumpia",
        description: "Chinese crepe filled with Filipino flavours",
        story: "Never was my childhood favourite, but because I've always thought it was the rich person's version of a normal lumpia. This is me reclaiming the lost time on such a simple yet amazing dish. Chinese crepe filled with enoki mushrooms, bean sprouts, sweet potato, carrots, and chicken, all infused with miso and garlic, topped with a soy peanut glaze."
      },
      {
        name: "Humba Baos",
        description: "Homemade baos paired with sweet and savory braised pork",
        story: "Humba has been my childhood favourite dish, eating it during lunch break with my mom in a wet market, the vividness of that memory has never faded a single color nor feeling. Braised with laurel leaves, dried flower blossoms, soy sauce, vinegar, and sugar, this filling punches you with flavor, and to pair it with the homemade baos, will hopefully allow you to have memories as simple and strong as mine."
      },
      {
        name: "??? - Surprise Dessert",
        description: "A secret sweet ending that honors tradition with a modern twist",
        story: "Some stories are best told in the moment, some flavors are meant to be discovered. This final dish remains a mystery until the day of the event — a sweet surprise that will complete your journey through heritage and memory."
      }
    ]
  },
  "001": {
    id: "001",
    title: "Silingan",
    subtitle: "reinforcing neighborhood culture and codependency through food",
    theme: "Integrating Filipino culture to the brunch scene with the hopes of tearing down hyperindependence and fostering the culture of neighborhood and community",
    cuisine: "Filipino / brunch style",
    date: "November 2, 2025",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_crop,w_1400,h_1200,g_auto/v1761502094/IMG_7503_e9t2cs.jpg",
    heroImageAlt: "Silingan concept hero image showcasing Filipino brunch culture and neighborhood connections",
    galleryImages: [
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1762108693/IMG_0971_tkknyi.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1762108693/64379B5C-9694-4D92-AC92-25C17DBB4079_veydjj.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1762108694/DSC05130_ewdg6x.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1762108694/DSC05118_j9hu7w.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1762108694/IMG_0953_yf4jhg.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1762108694/DSC05120_n37hqb.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1762108814/DSC05114_ctmwkg.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1762108693/5b1fb3f5-b99b-481f-ae41-b5d876070741_scduug.jpg"
    ],
    items: [
      {
        name: "Pandesal Sandwich",
        description: "Pandesal, the beloved Filipino breakfast bread, transformed into a hearty sandwich with creamy avocado, tangy pickled onions, fluffy scrambled eggs, and crispy bacon",
        story: "Pandesal is the cornerstone of Filipino breakfast culture - soft, slightly sweet bread that brings families together every morning. We're reimagining this classic by turning it into a satisfying sandwich that celebrates both tradition and innovation."
      },
      {
        name: "Tocino Skewers",
        description: "Homemade tocino, the sweet and savory Filipino cured pork, grilled to perfection and served on skewers for easy sharing",
        story: "Tocino is traditionally a breakfast staple in Filipino households, cured with sugar, salt, and spices. Our homemade version takes this beloved comfort food and presents it as shareable skewers, perfect for bringing neighbors together around the table."
      },
      {
        name: "Turon French Toast",
        description: "French toast reimagined with turon ingredients - ripe banana and jackfruit - served with a luxurious whipped maple mascarpone cream",
        story: "Turon is a popular Filipino street food - banana and jackfruit wrapped in spring roll wrapper and fried. We've taken these beloved flavors and transformed them into a decadent French toast, bridging Filipino street food culture with brunch sophistication."
      },
      {
        name: "Espresso",
        description: "Rich, bold espresso to start your morning right"
      },
      {
        name: "Americano",
        description: "Smooth, balanced americano for those who prefer a longer coffee experience"
      },
      {
        name: "Orange Juice",
        description: "Fresh, vibrant orange juice to complement your brunch experience"
      }
    ]
  },
  "002": {
    id: "002",
    title: "Christmas",
    subtitle: "a moment to pause, slow down, and share a table with the people that we love",
    theme: "gather around the table to share Lamisa's favorite dishes across the entire year",
    cuisine: "Multicultural",
    date: "December 24, 2025",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1766441465/IMG_9316_b56pps.jpg",
    heroImageAlt: "Christmas dinner with candles and festive table setting",
    galleryImages: [
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1766687964/DSC05490_t1lqvl.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1766687963/DSC05455_ap9iot.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1766687962/IMG_6223_euutyn.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1766687963/DSC05481_ux0ld9.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1766687962/IMG_6221_duhc0h.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1766687962/IMG_6192_f58cry.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1766687962/IMG_6224_mhphfs.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1766687963/IMG_6165_tnvcij.jpg"
    ],
    items: [
      {
        name: "Biscuits & Spanish Turrón",
        description: "Homemade biscuits, warm and buttery, paired with traditional Spanish nougat - a sweet holiday classic that brings the warmth of Mediterranean Christmas traditions to the table, served as a welcoming start to the evening"
      },
      {
        name: "Opening Drinks",
        description: "A selection of festive beverages to welcome you and set the tone for an evening of celebration and connection"
      },
      {
        name: "Jamón Melon Brie Jam Canapé Roll",
        description: "An elegant starter combining the saltiness of Spanish jamón, the sweetness of fresh melon, creamy brie, and a touch of jam, all rolled into a delicate canapé that celebrates the harmony of flavors"
      },
      {
        name: "Lumpia",
        description: "Crispy Filipino spring rolls, filled with a savory blend of vegetables and meat, fried to golden perfection - a beloved dish that brings comfort and joy to any gathering"
      },
      {
        name: "Classic Butter Basted Steak",
        description: "A perfectly cooked steak, basted with rich butter and aromatic herbs, creating a tender, flavorful centerpiece that honors the tradition of gathering around a beautiful main course"
      },
      {
        name: "Crunchy Fennel Salad",
        description: "Fresh fennel, crisp and refreshing, tossed in a light dressing to complement the richness of the steak with its bright, anise-like flavor"
      },
      {
        name: "Arroz con Leche with Biscoff and Almond Liqueur",
        description: "Creamy Spanish rice pudding, elevated with the warm spice of Biscoff cookies and the subtle sweetness of almond liqueur - a comforting dessert that brings together the best of European traditions"
      },
      {
        name: "Hot Chocolate",
        description: "Rich, velvety hot chocolate to warm your hands and heart on this special evening"
      },
      {
        name: "Wine",
        description: "A carefully selected wine to complement the flavors of the evening and enhance the celebration"
      },
      {
        name: "Tea",
        description: "A selection of fine teas to enjoy as you linger at the table, continuing conversations with loved ones"
      }
    ]
  },
  "003": {
    id: "003",
    title: "beginnings",
    subtitle: "looking back on things we've started, and looking onwards for the things we'll be doing",
    theme: "sharing a table with the people who started my journey here in Europe",
    cuisine: "Brunch",
    date: "January 10, 2026",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1762641601/346C396F-E38E-4D3E-8FEA-F13DEEAF76A5_qi6pgc.jpg",
    heroImageAlt: "beginnings concept hero image showcasing brunch cuisine",
    galleryImages: [
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1768299446/80104D71-91AC-490B-B213-D5CA1C99B3BA_m93j9a.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1768299447/33274736-e4de-4628-a393-c831273970af_w9guum.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1768299448/IMG_6877_et03re.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1768299447/f77f3d37-cffc-4517-8a5e-10a16d830339_pigibf.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1768299447/IMG_6867_tjeyy5.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1768299447/IMG_6888_xzln2h.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1768299448/IMG_6872_sww3gj.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1768299446/IMG_6879_azg5nf.jpg"
    ],
    items: [
      {
        name: "Filipino Chicken Sandwich",
        description: "Crispy buttermilk fried chicken kissed with Filipino spices and a hint of calamansi heat, nestled in a toasted brioche bun with tangy coleslaw and house-made pickles that cut through the richness with every bite",
        story: "The fried chicken sandwich has become a brunch staple around the world, but we wanted to bring it home. By infusing the marinade with Filipino aromatics and finishing with a calamansi-spiked aioli, this sandwich becomes a love letter to Filipino flavors wrapped in familiar comfort."
      },
      {
        name: "Ube Pancakes",
        description: "Fluffy violet-hued pancakes infused with real ube, stacked high and crowned with a cloud of ube maple whipped cream - a celebration of Filipino purple yam in the most indulgent way",
        story: "Ube has taken the world by storm, but for Filipinos, it's always been home. These pancakes honor that heritage, transforming the beloved purple yam into a dreamy brunch centerpiece that's as beautiful as it is delicious."
      },
      {
        name: "Turon French Toast",
        description: "French toast reimagined with turon ingredients - ripe banana and jackfruit - served with a luxurious whipped maple mascarpone cream",
        story: "Turon is a popular Filipino street food - banana and jackfruit wrapped in spring roll wrapper and fried. We've taken these beloved flavors and transformed them into a decadent French toast, bridging Filipino street food culture with brunch sophistication."
      },
      {
        name: "Orange Juice",
        description: "Fresh, vibrant orange juice to complement your brunch experience"
      },
      {
        name: "Coffee",
        description: "Rich, aromatic coffee to awaken your senses and fuel meaningful conversations around the table"
      }
    ]
  },
  "004": {
    id: "004",
    title: "Community",
    subtitle: "together in hard times and happier ones",
    theme: "gathering the office community over coffee and brunch",
    cuisine: "Filipino brunch",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/v1768299446/80104D71-91AC-490B-B213-D5CA1C99B3BA_m93j9a.jpg",
    heroImageAlt: "brunch concept hero image showcasing Filipino brunch cuisine",
    date: "February 17, 2026",
    items: [
      {
        name: "Filipino Chicken Sandwich",
        description: "Crispy buttermilk fried chicken kissed with Filipino spices and a hint of calamansi heat, nestled in a toasted brioche bun with tangy coleslaw and house-made pickles that cut through the richness with every bite",
        story: "The fried chicken sandwich has become a brunch staple around the world, but we wanted to bring it home. By infusing the marinade with Filipino aromatics and finishing with a calamansi-spiked aioli, this sandwich becomes a love letter to Filipino flavors wrapped in familiar comfort."
      },
      {
        name: "Kimchi Fried Chicken Sandwich",
        description: "Crispy fried chicken coated in a tangy gochujang lime mayo sauce, served on a soft bun with kimchi coleslaw",
        story: "Your famous brunch classic, but with a Korean twist. Kimchi is a beloved Korean side dish, made from fermented cabbage, and it's a perfect complement to the crispy fried chicken. We've taken this beloved flavor and transformed it into a sandwich, keeping all the essential flavors - the crispy chicken, the tangy kimchi sauce, and the crunchy pickled vegetables - making it perfect for a brunch that honors tradition while embracing something new."
      },
      {
        name: "Turon French Toast",
        description: "French toast reimagined with turon ingredients - ripe banana and jackfruit - served with a luxurious whipped maple mascarpone cream",
        story: "Turon is a popular Filipino street food - banana and jackfruit wrapped in spring roll wrapper and fried. We've taken these beloved flavors and transformed them into a decadent French toast, bridging Filipino street food culture with brunch sophistication."
      },
      {
        name: "Americano",
        description: "Smooth, balanced americano for those who prefer a longer coffee experience"
      },
      {
        name: "Orange Juice",
        description: "Fresh, vibrant orange juice to complement your brunch experience"
      }
    ]
  },
  "005": {
    id: "005",
    title: "Huyuhoy",
    subtitle: "like summer breezes, how friends lighten the harder seasons in life",
    theme: "tropical fruits tucked into unexpected dishes",
    cuisine: "Lamisa dinner",
    date: "July 24, 2026",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_1400,h_700,g_auto,q_auto,f_auto/v1784389013/IMG_6768_shjcx2.heic",
    heroImageAlt: "Huyuhoy concept hero image showcasing a tropical Lamisa dinner spread",
    galleryImages: [
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1785226256/754824223_2239061560199338_10516654598091405_n_ycruib.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1785226256/756524073_1433227318834907_3106555175855274142_n_dnffx2.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1785226255/754247930_1566871671556537_1491292756988950283_n_yvbq0t.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1785226255/757076453_3623475221140639_8309225770925014244_n_oo5uzy.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1785226255/757236074_1777661889892256_1032596966739288561_n_ndofqe.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1785226255/756219209_1752403975955502_3058316886517171469_n_ub8qhi.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1785226255/754871777_38423456747245076_163867280750259217_n_u9jdkc.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1785226255/756609605_1078333151629206_2287025724670505888_n_lv4m9b.jpg"
    ],
    items: [
      {
        name: "Gazpacho with Pear",
        description: "Chilled Spanish gazpacho brightened with ripe pear — a silky, refreshing opener where Mediterranean cool meets tropical sweetness",
        story: "Huyuhoy is the breeze that makes a Filipino summer bearable. This dish captures that same relief — cold, bright, and unexpectedly sweet. Pear softens the tomato's acidity and turns a classic gazpacho into something that feels like shade on a hot afternoon."
      },
      {
        name: "Hummus with Edamame and Sesame",
        description: "Creamy hummus blended with edamame and finished with toasted sesame — earthy, nutty, and made for scooping and sharing around the table",
        story: "Not every dish here needs mango to feel tropical. Edamame brings a green, grassy sweetness that pairs beautifully with sesame's warmth — a dip that invites everyone to lean in, break bread, and stay a little longer."
      },
      {
        name: "Kinilaw with Mango",
        description: "Filipino ceviche — fresh fish cured in vinegar and citrus — elevated with ripe mango that adds a burst of tropical sweetness against the sharp, bright acidity",
        story: "Kinilaw is the dish Filipinos reach for when the heat is unbearable — raw, clean, and electric with vinegar and calamansi. Adding mango is a small rebellion and a big reward: the sweetness doesn't tame the acidity, it dances with it, the way good friends make hard seasons easier to swallow."
      },
      {
        name: "Ensaladang Talong with Mango",
        description: "Smoky grilled eggplant salad tossed with tomatoes, onions, and herbs, crowned with sweet mango that cuts through the char and brings everything into balance",
        story: "Ensaladang talong is humble home cooking — eggplant grilled until silky, dressed simply, eaten with rice and your hands if no one's looking. The mango here is the huyuhoy: a cooling counterpoint to the smoke, turning a familiar side dish into something that feels new and celebratory."
      },
      {
        name: "Filipino Fried Chicken with Dried Limes",
        description: "Crispy Filipino-style fried chicken with a shatteringly golden crust, finished with dried lime that adds a fragrant, tangy lift to every crunchy bite",
        story: "Fried chicken is the dish that brings people to the table no matter what. Here, dried lime adds a citrus perfume that cuts through the richness — sharp and aromatic, like the friend who shows up exactly when you need them and somehow makes everything lighter."
      },
      {
        name: "Mangobaay",
        description: "A Filipino mango mint cocktail — ripe mango blended with fresh mint and a touch of sparkle, sweet, cooling, and impossibly drinkable on a warm evening",
        story: "Built around ripe Filipino mango and fresh mint, this cocktail is sweet, cooling, and impossibly drinkable on a warm evening — for the friends who've been through the hard parts and still know how to laugh until the glasses are empty."
      },
      {
        name: "Wine",
        description: "A carefully selected wine to complement the tropical flavors of the evening and keep the table talking long after the plates are cleared"
      }
    ]
  },
  "006": {
    id: "006",
    title: "Family",
    subtitle: "the bonds that hold us together",
    theme: "a filipino and middle eastern fusion",
    cuisine: "Lamisa dinner",
    date: "September 8, 2026",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_1400,h_700,g_auto,q_auto,f_auto/v1785226255/757236074_1777661889892256_1032596966739288561_n_ndofqe.jpg",
    heroImageAlt: "Family concept hero image showcasing a Lamisa dinner gathered around the table",
    galleryImages: [
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792345225/IMG_0725_jho2xy.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792345223/IMG_0750_isjc0m.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792345221/IMG_0679_v68wgs.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792345224/IMG_0720_o9uq4k.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792345220/IMG_0730_ecro4d.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792345214/IMG_1578_mzlhkq.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792345220/IMG_0687_a6txp0.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792345220/IMG_0731_zz9xit.heic"
    ],
    items: [
      {
        name: "Kinilaw with Mango",
        description: "Our all-time classic Filipino ceviche — fresh fish cured in punchy coconut vinegar, brightened with ripe mangoes that add a burst of tropical sweetness against the sharp acidity",
        story: "Some dishes become family simply by showing up again and again. This kinilaw is that classic — coconut vinegar for the bite, mango for the soft landing — the kind of opener that tastes like home no matter whose table you're at."
      },
      {
        name: "Tomato Salad",
        description: "A bright tomato salad — juicy, herbaceous, and simply dressed — the fresh counterpoint that keeps the table light alongside the richer plates",
        story: "Not every dish needs to compete for attention. This tomato salad is the quiet one at the table — clean, colorful, and always welcome next to kinilaw and fried chicken alike."
      },
      {
        name: "Quinoa Salad with Feta, Parmesan, and Pickled Pomegranates",
        description: "A new favorite — fluffy quinoa tossed with creamy feta, shaved parmesan, and pickled pomegranates that pop with sweet-tart brightness in every forkful",
        story: "Family grows when something new earns a seat at the table. This salad borrows Middle Eastern brightness — feta, pomegranate, a little sharpness — and settles in beside Filipino flavors like it always belonged there."
      },
      {
        name: "Jamón Brie Canapés with Fig and Strawberry Marmalade",
        description: "A comeback recipe — delicate canapés layered with salty jamón, creamy brie, and a sweet fig and strawberry marmalade that ties salt and fruit together in one bite",
        story: "Some recipes leave and come back stronger — like relatives who return for the holidays. Jamón and brie meet fig and strawberry marmalade in a canapé that feels familiar and celebratory at once, a small reminder that good things deserve a second life at the table."
      },
      {
        name: "Lamisa Fried Chicken with Lime",
        description: "The go-to staple — crispy Lamisa fried chicken with a shatteringly golden crust, finished with lime that cuts through the richness and keeps every bite bright",
        story: "Every family has a dish that never needs explaining. This is ours — fried chicken that brings people to the table, lime that keeps it lively, and a plate that always feels like the center of the night."
      },
      {
        name: "Rose Granita with Date Caramel and Candied Pomegranates",
        description: "A new recipe we've been trying out — icy rose granita layered with sticky date caramel and candied pomegranates for a cool, fragrant, sweetly spiced finish",
        story: "Dessert is where Filipino warmth and Middle Eastern perfume meet most clearly — floral rose, deep date caramel, jewel-like pomegranate. A closing course that feels like two kitchens talking across the table, held together by something sweet."
      }
    ]
  },
  "007": {
    id: "007",
    title: "Milk",
    subtitle: "testing the flexibility of milk in filipino food",
    theme: "filipino food built around milk, from first bite to last",
    cuisine: "Lamisa dinner",
    date: "October 23, 2026",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_1400,h_700,g_auto,q_auto,f_auto/v1785226255/754871777_38423456747245076_163867280750259217_n_u9jdkc.jpg",
    heroImageAlt: "Milk concept hero image showcasing Filipino buttermilk fried chicken",
    galleryImages: [
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792951686/IMG_3922_tqgtqo.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792951687/IMG_3967_z9cmv2.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792951687/IMG_4030_ftilbq.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792951687/IMG_3952_bvze2v.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792951687/IMG_4006_zloyle.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792951686/IMG_4048_hpyhez.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792951687/IMG_4055_yduhik.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1792951685/IMG_4043_lsgowa.heic"
    ],
    items: [
      {
        name: "Kinilaw with Coconut Milk Dressing",
        description: "Filipino ceviche — fresh fish cured in vinegar and citrus — finished with a silky coconut milk dressing that softens the acidity and brings a gentle, tropical creaminess to every bite",
        story: "Kinilaw is usually sharp and electric — all vinegar, citrus, and heat. Here, coconut milk is the quiet guest that changes the mood: it rounds the edges without muting the brightness, the way milk softens a strong coffee. A coastal classic, rewritten through the lens of cream."
      },
      {
        name: "Brioche Anchovy Toasties with Sour Cream and Lemon",
        description: "Golden brioche toasties topped with salty anchovy, cool sour cream, and a bright squeeze of lemon — rich, punchy, and made for sharing before the main course arrives",
        story: "Sour cream is milk's tangy cousin — cultured, cool, and built for contrast. Paired with briny anchovy and buttery brioche, it turns a simple toastie into something that feels indulgent and sharp at once, priming the palate for everything still to come."
      },
      {
        name: "Filipino Buttermilk Fried Chicken with Quinoa Salad",
        description: "Crispy Filipino-style fried chicken marinated in buttermilk for a tender, shatteringly golden crust, paired with a bright quinoa salad that cuts through the richness with every forkful",
        story: "Buttermilk is the secret behind great fried chicken — it tenderizes, flavors, and builds that unmistakable crust. This plate is the heart of the evening: milk working overtime in the marinade, then balanced by a fresh quinoa salad so the richness never weighs the table down."
      },
      {
        name: "Filipino Leche Flan",
        description: "Silky Filipino leche flan — eggs and condensed milk baked into a custard so smooth it trembles, crowned with a deep amber caramel that pools around each spoonful",
        story: "Leche flan is milk at its most celebratory — condensed milk and egg yolks transformed into the dessert every Filipino fiesta ends with. Creamy, caramel-kissed, and quietly luxurious, it's the natural closing note for a dinner that began and ended with milk."
      }
    ]
  },
  "008": {
    id: "008",
    title: "Squash",
    subtitle: "squash, from the first fritter to the last slice of cake",
    theme: "comfort classics rewritten with squash at every turn",
    cuisine: "Lamisa dinner",
    date: "November 27, 2026",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_1400,h_700,g_auto,q_auto,f_auto/v1792951686/IMG_3922_tqgtqo.heic",
    heroImageAlt: "Squash concept hero image showcasing a Lamisa thanksgiving dinner",
    galleryImages: [
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1796757703/IMG_5755_w8vi5e.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1796757742/IMG_5877_iehgqq.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1796757730/IMG_5729_j1m8tq.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1796757715/IMG_3362_2_x12ml3.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1796757710/IMG_5811_wyimih.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1796757709/IMG_5771_fdlec4.heic",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1796757710/IMG_2057_myfns6.jpg",
      "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_600,h_600,g_auto,q_auto,f_auto/v1796757714/IMG_5829_pc2ptp.heic"
    ],
    items: [
      {
        name: "Okoy with Spiced Vinegar",
        description: "Filipino fried vegetable fritters — crisp, golden, and shatteringly crunchy — served with a punchy spiced vinegar for dipping",
        story: "Okoy is street-food comfort that belongs at any gathering. Fried until the edges go thin and crisp, then dunked in spiced vinegar — the sharp, bright bite that opens the table before the richer squash dishes arrive."
      },
      {
        name: "Burrata Salad with Pumpkin Dressing",
        description: "Creamy burrata with cherry tomatoes and rucola, finished with a silky pumpkin dressing and roasted pumpkin seeds for a sweet-savory crunch",
        story: "Burrata is richness you can cut with a spoon — cool, soft, and made for sharing. Cherry tomatoes and rucola keep it bright, while pumpkin dressing and roasted seeds pull the whole plate into the season without weighing it down."
      },
      {
        name: "Homemade Labneh with Honey Saffron and Toasted Pumpkin Seeds",
        description: "Cool, tangy homemade labneh crowned with honey saffron and toasted pumpkin seeds — creamy, floral, and nutty in every spoonful",
        story: "Labneh is milk strained until thick and lush — a soft landing between the fried and the stewed. Honey saffron brings a golden perfume, pumpkin seeds the crunch of the season, and suddenly a simple dip feels like celebration."
      },
      {
        name: "Homemade Bread",
        description: "Warm homemade bread, made for tearing, dipping, and soaking up every last bit of sauce and labneh on the table"
      },
      {
        name: "Garlic Rice",
        description: "Fragrant garlic rice — toasted until golden and aromatic — the simple, essential base for soaking up every spoonful of ginataan"
      },
      {
        name: "Ginataang Baka and Calabasa",
        description: "Filipino beef stew simmered in coconut milk with squash — tender, rich, and gently sweet, the kind of main that fills the room before it fills the plate",
        story: "Ginataan is coconut milk doing what it does best — wrapping everything in quiet richness. Here, beef and calabasa cook down together until the squash softens into the sauce and the stew tastes like thanksgiving filtered through a Filipino kitchen."
      },
      {
        name: "Pumpkin Pecan Sheet Cake",
        description: "A soft pumpkin sheet cake studded with toasted pecans — warm spice, gentle sweetness, and the kind of dessert made for slicing and sharing at the end of the table",
        story: "Sheet cake is thanksgiving dessert without the fuss — one pan, many slices, everyone served. Pumpkin keeps it moist and seasonal, pecans bring the crunch, and the whole thing tastes like the season closing on a sweet note."
      }
    ]
  },
  "009": {
    id: "009",
    title: "Pomegranate",
    subtitle: "pomegranate, the christmas centerpiece",
    theme: "a christmas dinner built around pomegranate, from first bite to last",
    cuisine: "Lamisa dinner",
    date: "December 24, 2026",
    heroImage: "https://res.cloudinary.com/dl4k6vvvc/image/upload/c_fill,w_1400,h_700,g_auto,q_auto,f_auto/v1796757710/IMG_5811_wyimih.heic",
    heroImageAlt: "Pomegranate concept hero image showcasing a Lamisa christmas dinner",
    items: [
      {
        name: "Hummus with Lamb and Pomegranate",
        description: "Silky hummus topped with spiced lamb and jewel-bright pomegranate seeds — earthy, rich, and made for scooping with warm homemade bread",
        story: "Hummus is the soft landing that opens a Middle Eastern table. Here, lamb brings warmth and depth, while pomegranate cuts through with sweet-tart brightness — the first signal that every course tonight belongs to the fruit."
      },
      {
        name: "Homemade Bread",
        description: "Warm homemade bread, made for tearing, dipping, and carrying every last bit of hummus and relish to the mouth"
      },
      {
        name: "Whipped Feta Toastie with Rosemary and Pomegranate Relish",
        description: "Golden toasties piled with whipped feta, fragrant rosemary, and a sharp-sweet pomegranate relish that pops against the creamy cheese",
        story: "Whipped feta is richness you can spread — cool, salty, and lush. Rosemary perfume and pomegranate relish turn a simple toastie into something festive: creamy, herbal, and bright enough to keep the table leaning in for another bite."
      },
      {
        name: "Pomegranate Tabbouleh",
        description: "A bright tabbouleh studded with pomegranate seeds — herbs, lemon, and grain lifted by bursts of sweet-tart fruit in every forkful",
        story: "Tabbouleh is usually all herb and acid — green, sharp, and refreshing. Pomegranate softens the edges without muting the brightness, turning a classic salad into the cool, jewel-toned counterpoint the richer plates need."
      },
      {
        name: "Pomegranate Sumac Chicken",
        description: "Roasted chicken finished with tangy sumac and pomegranate — fragrant, gently tart, and deeply savory, the kind of main that fills the room before it fills the plate",
        story: "Sumac and pomegranate are natural partners — both sharp, both bright, both built to cut through roasted richness. This is the heart of the evening: chicken that tastes like celebration, with the fruit still carrying the table from first course to last."
      },
      {
        name: "Butter Dill Rice",
        description: "Buttery rice scented with dill — soft, fragrant, and the simple essential base for soaking up every spoonful of chicken juices"
      },
      {
        name: "Pavlova with Pomegranate Compote",
        description: "A crisp-chewy pavlova crowned with pomegranate compote — cloud-light meringue, soft cream, and jewel-bright fruit syrup pooling into every spoonful",
        story: "Pavlova is dessert at its most celebratory — shatter, cream, and something sharp-sweet on top. Pomegranate compote is the natural closing note for a dinner that began and ended with the fruit: tart enough to wake the palate, pretty enough for christmas."
      }
    ]
  }
};

export function getConcept(id: string): MenuConcept | undefined {
  return concepts[id];
}

export function getAllConceptIds(): string[] {
  return Object.keys(concepts);
}

