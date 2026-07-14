export const restaurantsData = [
  {
    id: 1,
    name: "Dar Jerba",
    type: "Traditionnel",
    tags: ["Couscous", "Brik", "Plats Traditionnels"],
    category: "traditionnel",
    rating: 4.9,
    time: "20-30 min",
    deliveryFee: "2.500",
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80",
    openingHours: "11:30 - 23:00",
    menu: [
      {
        id: 10,
        name: "Couscous Royal",
        price: 18.5,
        description: "Couscous tunisien cuit à la vapeur, servi avec légumes frais du marché, pois chiches et viande tendre.",
        image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 11,
        name: "Brick au Thon",
        price: 7.0,
        description: "Feuille de Malsouka croustillante garnie de thon de qualité, persil haché, oignons, câpres et un œuf coulant.",
        image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 12,
        name: "Kafteji Tunisien",
        price: 12.0,
        description: "Mélange traditionnel frit et haché de courgettes, piments, tomates, pommes de terre, couronné d'un œuf frit.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 13,
        name: "Ojja aux Merguez",
        price: 14.5,
        description: "Mijoté épicé de tomates fraîches, poivrons doux, ail, épices tunisiennes (tabel karouia), merguez maison et œufs pochés.",
        image: "https://images.unsplash.com/photo-1590412200988-a436bb7050a8?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 14,
        name: "Salade Méchouia",
        price: 9.0,
        description: "Poivrons et tomates grillés au feu de bois, hachés avec de l'ail, de l'huile d'olive tunisienne, garnie de thon et d'œufs durs.",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 15,
        name: "Lablebi Tunisien",
        price: 8.5,
        description: "Plat populaire d'hiver à base de pain rassis croustillant, pois chiches chauds, cumin, harissa, huile d'olive et ail.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: 2,
    name: "Pizza Medina",
    type: "Italien & Tunisien",
    tags: ["Pizza au Thon", "Merguez", "Calzone"],
    category: "pizza",
    rating: 4.7,
    time: "15-25 min",
    deliveryFee: "2.500",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=1200&q=80",
    openingHours: "12:00 - 00:00",
    menu: [
      {
        id: 20,
        name: "Pizza Margherita",
        price: 10.0,
        description: "Sauce tomate maison aux herbes, mozzarella fondante, huile d'olive et basilic frais.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 21,
        name: "Pizza au Thon",
        price: 14.0,
        description: "Sauce tomate, mozzarella, thon émietté tunisien, oignons, olives noires et câpres.",
        image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 22,
        name: "Pizza Merguez",
        price: 15.5,
        description: "Sauce tomate piquante, mozzarella, rondelles de merguez grillées, piments frais et œuf coulant au centre.",
        image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 23,
        name: "Calzone Tunisienne",
        price: 13.0,
        description: "Pizza pliée farcie de harissa du Cap Bon, thon, œuf, fromage râpé et crème fraîche.",
        image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 24,
        name: "Pizza Quatre Fromages",
        price: 16.0,
        description: "Sauce tomate ou crème fraîche, mozzarella, bleu de Tunis, gruyère râpé et parmesan.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: 3,
    name: "Sushi Carthage",
    type: "Asiatique",
    tags: ["Rolls", "Maki", "Noodles", "Sushis Premium"],
    category: "sushi",
    rating: 4.8,
    time: "30-40 min",
    deliveryFee: "2.500",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80",
    openingHours: "12:00 - 23:00",
    menu: [
      {
        id: 30,
        name: "California Rolls",
        price: 12.5,
        description: "8 pièces. Bâtonnets de crabe, avocat fondant, concombre croquant, enrobés de riz vinaigré et sésame grillé.",
        image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 31,
        name: "Salmon Maki",
        price: 9.5,
        description: "6 pièces. Petit rouleau classique d'algue Nori farci de saumon frais et riz vinaigré.",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 32,
        name: "Tempura Shrimp",
        price: 15.0,
        description: "4 pièces. Beignets de crevettes géantes enrobées de chapelure Panko croustillante, servies avec sauce sucrée.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 33,
        name: "Crunchy Chicken Roll",
        price: 11.0,
        description: "8 pièces. Poulet pané croustillant, fromage à la crème, avocat, recouvert d'oignons frits croquants et filet teriyaki.",
        image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 34,
        name: "Noodles au Poulet",
        price: 13.5,
        description: "Nouilles de blé sautées au wok chaud avec julienne de légumes croquants, blanc de poulet émincé et sauce soja.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: 4,
    name: "Burger Bardo",
    type: "Fast-Food",
    tags: ["Burgers Gourmets", "Double Smash", "Frites"],
    category: "burger",
    rating: 4.6,
    time: "10-20 min",
    deliveryFee: "2.500",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
    openingHours: "11:00 - 02:00",
    menu: [
      {
        id: 40,
        name: "Classic Beef Burger",
        price: 11.5,
        description: "Pain brioché toasté, steak de bœuf pur jus de 150g, tranche de cheddar, laitue, tomates fraîches et sauce signature.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 41,
        name: "Double Smash Burger",
        price: 15.0,
        description: "Deux steaks de bœuf écrasés à chaud sur plaque, double cheddar fondant, oignons caramélisés doux et cornichons marinés.",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 42,
        name: "Crispy Chicken Burger",
        price: 13.0,
        description: "Filet de poulet pané aux épices secretes, mayonnaise légèrement moutardée, choux rouge croquant et cornichons.",
        image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 43,
        name: "Cheese Lovers Burger",
        price: 14.0,
        description: "Pour les passionnés de fromage: steak de bœuf, cheddar, mozzarella panée coulante et sauce cheddar chaude.",
        image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 44,
        name: "Frites Maison",
        price: 4.5,
        description: "Portion généreuse de frites de pommes de terre locales coupées à la main et cuites en double bain de friture.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80"
      }
    ]
  }
];
