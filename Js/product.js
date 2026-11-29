const Products = [
  {
    Category: "Toner",
    Name: "Centella Toning Toner",
    Price: 16.2,
    id:1,
    WhatItIs:
      "A gentle, PHA exfoliating toner designed for daily use to promote smoother-looking skin",
    ProductBenefit: "Soothing, Mild Exfoliation",
    SkinType: "Normal, Sensitive looking skin",
    Capacity: "210ml",
    KeyIngredients: "Centella Asiatica Extract, Gluconolactone, Betaine",
    image:
      "https://i.pinimg.com/736x/fc/49/53/fc495374b2841c4cb73cd7388b21e68d.jpg",
  },
  {
    Category: "Toner",
    Name: "Hyalu-Cica Brightening Toner",
    id: 2,
    Price: 18.0,
    WhatItIs:
      "A highly hydrating toner with AHA and LHA that gently exfoliates while soothing and brightening the skin.",
    ProductBenefit: "Moisturizing, Soothing",
    SkinType: "Normal, Dry",
    Capacity: "210ml",
    image:"https://i.pinimg.com/736x/4b/b5/69/4bb569486db91cfe7a4e69207ae9bb54.jpg",
    KeyIngredients:
      "Centella Asiatica Leaf Water, Hyaluronic Acid, Ceramide NP, Citric Acid, Capryloyl Salicylic Acid",
  },
  {
    Category: "Toner",
    Name: "Probio-Cica Essence Toner",
    Price: 18.9,
    id:3,
    WhatItIs:
      "A rich essence toner with fermented Centella, 5 Hyaluronic acids and Ceramide NP soothes and moisturizes the skin.",
    ProductBenefit: "Soothing, Hydrating, Youthful-Looking",
    SkinType: "Dry, Normal, Combination",
    Capacity: "210ml",
    image:
      "https://i.pinimg.com/736x/23/a8/66/23a866b706e4b69e5653b72bf00f36ad.jpg",
    KeyIngredients:
      "Lactobacillus/Centella Asiatica Extract Ferment Filtrate, Centella Asiatica Extract, Madecassic Acid, Asiaticoside, Asiatic Acid, Hyaluronic Acid",
  },
  {
    Category: "Toner",
    Name: "Poremizing Clear Toner",
    Price: 17.1,
    id:4,
    WhatItIs:
      "An exfoliating toner with mineral salts and 4-HAs (AHA, BHA, PHA, LHA) helps remove surface impurities and dead skin cells.",
    ProductBenefit: "Soothing, Pore Care, Mild Exfoliating",
    SkinType: "Not specified",
    Capacity: "210ml",
    image:
      "https://i.pinimg.com/736x/31/04/de/3104deef4ee5b91ada33c364bef8231c.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Mineral Salts, Salix Alba (Willow) Bark Extract, Citric Acid, Capryloyl Salicylic Acid, Gluconolactone, Salicylic Acid, Citric Acid",
  },
  {
    Category: "Toner",
    Name: "Tea-Trica Purifying Toner",
    Price: 18.0,
    id:5,
    WhatItIs:
      "A Tea tree water toner with Cypress that balances oil & sebum, and removes dead skin cells.",
    ProductBenefit: "Soothing, Mild Exfoliation",
    SkinType: "Combination, Oily, Sensitive",
    Capacity: "210ml",
    image:
      "https://i.pinimg.com/736x/01/e4/39/01e43941c7a50157e63ca403f28b7ada.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Melaleuca Alternifolia (Tea Tree) Leaf Water, Pinus Palustris Leaf Extract, Chamaecyparis Obtusa Water",
  },
  {
    Category: "Toner",
    Name: "Tone Brightening Boosting Toner",
    Price: 18.0,
    id:6,
    WhatItIs:
      "A mild exfoliating toner with fruit extracts, Madewhite™, and Niacinamide that gently refines and preps the skin for the next step in your skincare routine.",
    ProductBenefit: "Soothing, Brightening, Skin Clarity, Dullness Reduction",
    SkinType: "Normal, Dry, Combination",
    Capacity: "210ml",
    image:
      "https://i.pinimg.com/736x/dd/61/7a/dd617aad161c1d6648cafc37f9f21f9c.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Niacinamide, 3-O-Ethyl Ascorbic Acid (Vitamin C derivative), Madecassoside",
  },
  // doblecate
  {
    Category: "Toner",
    Name: "Hyalu-Cica Soothing Toner",
    Price: 18.0,
    id:7,
    WhatItIs:
      "A mild exfoliating toner with fruit extracts, Madewhite™, and Niacinamide that gently refines and preps the skin for the next step in your skincare routine.",
    ProductBenefit: "Soothing, Brightening, Skin Clarity, Dullness Reduction",
    SkinType: "Normal, Dry, Combination",
    Capacity: "210ml",
    image:
      "https://i.pinimg.com/736x/1c/2b/45/1c2b45bcd67750941db07efbf7e5a0d9.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Niacinamide, 3-O-Ethyl Ascorbic Acid (Vitamin C derivative), Madecassoside",
  },
  {
    Category: "Toner",
    Name: "Tone Brightening Boosting Toner",
    Price: 18.0,
    id:8,
    WhatItIs:
      "A mild exfoliating toner with fruit extracts, Madewhite™, and Niacinamide that gently refines and preps the skin for the next step in your skincare routine.",
    ProductBenefit: "Soothing, Brightening, Skin Clarity, Dullness Reduction",
    SkinType: "Normal, Dry, Combination",
    Capacity: "210ml",
    image:
      "https://i.pinimg.com/736x/e4/85/10/e48510a0fb676147c6dcdada77e274c0.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Niacinamide, 3-O-Ethyl Ascorbic Acid (Vitamin C derivative), Madecassoside",
  },
  {
    Category: "Serum",
    Name: "Centella Ampoule",
    id: 9,
    Price: 19.8,
    WhatItIs:
      "An all-rounder ampoule formulated to help soothe visible redness and comfort sensitive-looking skin, featuring high quality Madagascan Centella Asiatica extract",
    ProductBenefit: "Soothing, Hydrating",
    SkinType: "Suitable for all skin types, especially dry and delicate skin.",
    Capacity: "100ml",
    image:
      "https://i.pinimg.com/736x/50/7f/c1/507fc1cc8cd34bb6273d1ca789df367f.jpg",
    KeyIngredients: "Centella Asiatica Extract",
  },
  {
    Category: "Serum",
    Name: "Hyalu-Cica Blue Serum",
    Price: 19.8,
    id:10,
    WhatItIs:
      "An all-in-one lightweight serum with Centella, 5 Hyaluronic acids, Ceramide NP, Niacinamide, and Adenosine to hydrate and soothe the skin.",
    ProductBenefit: "Moisturizing, Soothing",
    SkinType: "Normal, Dry",
    Capacity: "50ml",
    image:
      "https://i.pinimg.com/736x/9b/a9/24/9ba924f1350ce914d7bff0b6839e4ec6.jpg",
    KeyIngredients:
      "Centella Asiatica Leaf Water, Hyaluronic Acid, Ceramide NP, Hedera Helix (Ivy) Leaf/Stem Extract",
  },
  {
    Category: "Serum",
    Name: "Tone Brightening Capsule Ampoule",
    Price: 19.8,
    id:11,
    WhatItIs:
      "An ampoule for daily use, formulated with Niacinamide, Tranexamic Acid, and encapsulated Madewhite™ to help improve the look of uneven skin tone and dullness for a more radiant-looking complexion.",
    ProductBenefit: "Soothing, Radiance Care, Skin Clarity, Dullness Reduction",
    SkinType: "Normal, Dry, Combination",
    Capacity: "100ml",
    image:
      "https://i.pinimg.com/736x/0a/39/11/0a3911491ba80fee4bd19c4e72c6c56d.jpg",
    KeyIngredients:
      "Niacinamide, Tranexamic Acid, 3-O-Ethyl Ascorbic Acid, Centella Asiatica Extract, Madecassoside",
  },
  {
    Category: "Serum",
    Name: "Poremizing Fresh Ampoule",
    Price: 20.0,
    id:12,
    WhatItIs:
      "A Pore Care functional ampoule with Pink mineral salt and 9 Peptides cleanses pores and helps the skin look smoother.",
    ProductBenefit: "Soothing, Pore Clarifying",
    SkinType: "Oily, Combination, Sensitive",
    Capacity: "100ml",
    image:
      "https://i.pinimg.com/736x/b5/db/0b/b5db0bddeea7445f71f3ec5e09ec83ef.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Mineral Salts, Aloe Barbadensis Leaf Extract",
  },
  {
    Category: "Serum",
    Name: "Tea-Trica Relief Ampoule",
    Price: "$20.00",
    id:13,
    WhatItIs:
      "A non-comedogenic ampoule with Tea tree, Pine tree, and Cypress extracts that help care for troubled-looking skin and maintain a healthy-looking complexion.",
    ProductBenefit: "Soothing, Sensitive",
    SkinType: "Oily, Sensitive",
    Capacity: "100ml",
    image:
      "https://i.pinimg.com/736x/f7/ff/e5/f7ffe5e68309907439949143362c7a76.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Melaleuca Alternifolia (Tea Tree) Leaf Water, Pinus Palustris Leaf Extract, Oenothera Biennis (Evening Primrose) Flower Extract, Chamaecyparis Obtusa Water",
  },

  {
    Category: "Serum",
    Name: "Matrixyl 10 Boosting Shot Ampoule",
    Price: 20.0,
    id:14,
    WhatItIs:
      "With the power of Matrixyl and hyaluronic acid, the Boosting Shot helps provide intensive hydration and a firmer-looking appearance for visibly hydrated and plump skin.",
    ProductBenefit:
      "Hydration, Firming, Elasticity Boost, Skin Comfort, Smooth-Looking Texture",
    SkinType: "Dry, Dehydrated, Mature, Normal",
    Capacity: "30ml",
    image:
      "https://i.pinimg.com/1200x/08/00/35/080035a8ff015d2746a379e7757aec1f.jpg",
    KeyIngredients:
      "10% Matrixyl 3000®, Madagascar Centella Asiatica Extract, Panthenol, Hyaluronic Acid, Volufiline 5%, Hydrolyzed Sponge (Spicules)",
  },
  {
    Category: "Serum",
    Name: "Niacinamide 10 Boosting Shot Ampoule",
    Price: 20.0,
    id:15,
    WhatItIs:
      "Formulated with Niacinamide to help refine pores and visibly even the look of skin tone, Tranexamic Acid to enhance skin texture and help support the skin's natural barrier, and a Boosting Shot system that helps the skin feel hydrated and refreshed delivering a more even, healthy-looking glow.",
    ProductBenefit:
      "Pore Refining, Brightening, Radiance Boost, Skin Smoothing",
    SkinType: "Oily, Combination, Dull, Uneven Texture",
    Capacity: "30ml",
    image:
      "https://i.pinimg.com/1200x/ff/32/a2/ff32a269c4fa175ca92d38c3af2e4787.jpg",
    KeyIngredients:
      "10% Niacinamide, Madagascar Centella Asiatica Extract, Panthenol, Tranexamic Acid, Ascorbyl Glucoside, Hydrolyzed Sponge (Spicules)",
  },
  {
    Category: "Serum",
    Name: "Retinol 0.2 Boosting Shot Ampoule",
    Price: 20.0,
    id:16,
    WhatItIs:
      "A blend of Retinol and Retinal that helps improve the appearance of skin firmness and texture, delivered through a Boosting Shot system for healthier-looking skin",
    ProductBenefit:
      "Elasticity Boost, Smoother Texture, Helps reduce the appearance of wrinkles, Firming",
    SkinType: "Appearance of reduced firmness, Rough, Unbalanced, Normal",
    Capacity: "30ml",
    image:
      "https://i.pinimg.com/1200x/d8/39/0e/d8390edee7ec6057a177af035fdd5081.jpg",
    KeyIngredients:
      "0.2% Retinol, Retinal, Squalane, Madagascar Centella Asiatica Extract, Panthenol, Hydrolyzed Sponge (Spicules)",
  },
  {
    Category: "Serum",
    Name: "Azelaic Acid 10 Ampoule",
    Price: 20.0,
    id:17,
    WhatItIs:
      "A facial ampoule highly concentrated with azelaic acid, designed to help manage the appearance of breakouts, visible redness, and marks for clearer-looking skin.",
    ProductBenefit:
      "Blemish Care, Visible Redness Soothing, Texture Refinement",
    SkinType: "Not specified",
    SkinConcern: "Blemish-Prone Skin, Visible Redness, Visible Marks", // catalog lists "Skin Concern" instead of Skin Type
    Capacity: "30ml",
    image:
      "https://i.pinimg.com/1200x/42/9e/6c/429e6cc209227040567e26ef46f64893.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, 3X Azelaic Active Formula (Azelaic Acid 10%, Potassium Azeloyl Diglycinate, Azelamide MEA), Panthenol, Hyaluronic Acid (Sodium Hyaluronate), Licorice Root Extract",
  },
   {
    Category: "Moisturizer",
    Name: "Centella Soothing Cream",
    Price: 14.4,
    id:18,
    WhatItIs: null, // not in the first catalog
    ProductBenefit: "Soothing, Hydrating",
    SkinType: "Normal, Sensitive",
    Capacity: "75ml",
    image:
      "https://i.pinimg.com/1200x/b0/7b/de/b07bde97f5e0e8ec7a6ee4312631f21b.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Trehalose, Sodium Hyaluronate, Ceramide NP, Cholesterol",
  },
  {
    Category: "Moisturizer",
    Name: "Hyalu-Cica Moisture Cream",
    Price: 18.9,
    id: 19,
    WhatItIs: null, // not in the first catalog
    ProductBenefit: "Moisturizing, Soothing",
    SkinType: "Normal, Dry",
    Capacity: "75ml",
    image:
      "https://i.pinimg.com/736x/f5/d5/d8/f5d5d81a45c2438db33d863c5fd5ac47.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Hyaluronic Acid, Hydrolyzed Collagen",
  },
  {
    Category: "Moisturizer",
    Name: "Poremizing Light Gel Cream",
    Price: 18.9,
    id:20,
    WhatItIs: null, // not in the first catalog
    ProductBenefit: "Soothing, Pore Care, Mild Exfoliating",
    SkinType: "Not specified",
    Capacity: "75ml",
    image:
      "https://i.pinimg.com/736x/62/07/5e/62075eb08937ef1c5bb1060f96627e87.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Mineral Salts, Aloe Barbadensis Leaf Extract, Niacinamide, Adenosine, Hamamelis Virginiana (Witch Hazel) Leaf Water, Chamaecyparis Obtusa Water",
  },
  {
    Category: "Moisturizer",
    Name: "Tea-Trica B5 Cream",
    Price: 18.9,
    id:21,
    WhatItIs: null, // not in the first catalog
    ProductBenefit: "Soothing, Hydrating",
    SkinType: "Normal, Combination, Oily",
    Capacity: "75ml",
    image:
      "https://i.pinimg.com/736x/48/c5/e7/48c5e7d43bbfa2611da4575b2b643fb2.jpg",
    KeyIngredients:
      "5% Panthenol (Vitamin B5), Tea Tree Extract & Tea Tree Oil, Ceramide NP, Cica Exosome (Centella Asiatica Derived), Centella Asiatica Extract",
  },
  {
    Category: "Moisturizer",
    Name: "Probio-Cica Enrich Cream",
    Price: 21.6,
    id:22,
    WhatItIs: null, // not in the first catalog
    ProductBenefit: "Soothing, Hydrating, Youthful-Looking",
    SkinType: "Dry, Normal, Combination",
    Capacity: "50ml", // catalog also lists a 15ml size
    image:
      "https://i.pinimg.com/736x/fb/9d/9c/fb9d9cea393ee186deaebcda17976277.jpg",
    KeyIngredients:
      "Lactobacillus/Centella Asiatica Extract Ferment Filtrate, Centella Asiatica Extract, Madecassic Acid, Asiaticoside, Asiatic Acid, Phytosterols",
  },
   {
    Category: "Sunscreen",
    Name: "Hyalu-Cica Water-Fit Sun Serum",
    Price: 15.2,
    id: 23,
    WhatItIs:
      "A lightweight serum-like sunscreen that hydrates and soothes the skin for a fresh, no white cast finish. Reformulated with Panthenol and extracts of rice, oat, and soybean to help maintain hydration and comfort.",
    ProductBenefit: "Lightweight, UV Protection, Hydrating",
    SkinType: "Dry, Normal",
    Capacity: "50ml",
    image:
      "https://www.skin1004.com/cdn/shop/files/skin1004-hyalu-cica-water-fit-sun-serum-uv-1233347068.jpg?v=1776768550",
    KeyIngredients:
      "Centella Asiatica Extract, Hyaluronic Acid, Oryza Sativa (Rice) Extract, Avena Sativa (Oat) Meal Extract, Glycine Max (Soybean) Seed Extract",
  },
  {
    Category: "Sunscreen",
    Name: "Hyalu-Cica Silky-Fit Sun Stick",
    Price: 15.2,
    id:24,
    WhatItIs:
      "A chemical sun stick glides smoothly on the skin and provides moisture with a matte and silky finish",
    ProductBenefit: "Moisturizing, Sebum improvement, UV Protection",
    SkinType: "Sensitive, Normal, Dry",
    Capacity: "20g",
    image:
      "https://www.skin1004.com/cdn/shop/files/skin1004-sun-hyalu-cica-silky-fit-sun-stick-1244408710.png?v=1781513049",
    KeyIngredients:
      "Centella Asiatica Extract, Hyaluronic Acid, Castanea Crenata (Chestnut) Shell Extract",
  },
  {
    Category: "Sunscreen",
    Name: "Centella Air-Fit Suncream Plus",
    Price: 16.2,
    id:25,
    WhatItIs:
      "A lightweight physical sunscreen with a slight tint that blurs the skin and pores to a natural matte finish.",
    ProductBenefit: "Calming, SPF",
    SkinType: "Oily, Combination",
    Capacity: "50ml",
    image:
      "https://www.skin1004.com/cdn/shop/products/skin1004-sun-50ml-centella-air-fit-suncream-plus-spf50-pa-38409094267126.jpg?v=1677148859",
    KeyIngredients: "Centella Asiatica Extract, Multi BSASM, Madecassoside",
  },
  {
    Category: "Sunscreen",
    Name: "Centella Air-Fit Suncream Light",
    Price: 15.3,
    id:26,
    WhatItIs:
      "A physical sunscreen with a lightweight, non-whitecast formula gives a natural finish without clogging pores.",
    ProductBenefit: "Calming, SPF",
    SkinType: "Sensitive, Normal",
    Capacity: "50ml",
    image:
      "https://i.pinimg.com/1200x/5f/c3/c4/5fc3c48b3c3bddaa8d28a51f3827875e.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Portulaca Oleracea Extract, Houttuynia Cordata Extract",
  },
  {
    Category: "Sunscreen",
    Name: "Probio-Cica Glow Sun Ampoule",
    Price: 18.0,
    id:27,
    WhatItIs:
      "A super moisturizing sunscreen with fermented Centella and Panthenol",
    ProductBenefit: "Calming, Anti-Aging, Hydrating",
    SkinType: "Dry, Normal, Sensitive",
    Capacity: "50ml",
    image:
      "https://glowid.se/cdn/shop/files/8809913830573-5.jpg?v=1780481715&width=2000",
    KeyIngredients:
      "Lactobacillus/Centella Asiatica Extract Ferment Filtrate, Centella Asiatica Extract, TECA, Ceramide NP, Panthenol, Betaine",
  },
  {
    Category: "Sunscreen",
    Name: "Tea-Trica Soothing Sun Milk",
    Price: 18.0,
    id:28,
    WhatItIs:
      "A super lightweight, moisturizing sunscreen with natural dewy finish",
    ProductBenefit: "Calming, Acne, Sensitive",
    SkinType: "Acne, Normal, Sensitive",
    Capacity: "50ml",
    image:
      "https://skin1004india.com/cdn/shop/files/skin1004-madagascar-centella-tea-trica-soothing-sun-milk-50ml-7_1800x1800_47407da6-226d-4c5c-a61f-694d3fa273e2.webp?v=1770289845&width=1000",
    KeyIngredients:
      "Centella Asiatica Extract, Melaleuca Alternifolia (Tea Tree) Leaf Water, King Pine Leaf Extract (Pinus Palustris Leaf Extract), Asiaticoside, Madecassic Acid, Asiatic Acid",
  },
  {
    Category: "Sunscreen",
    Name: "Tone Brightening Tone-Up Sunscreen",
    Price: 17.1,
    id:29,
    WhatItIs:
      "A lightweight peach-colored tinted sunscreen with Madewhite™ corrects uneven skin tone with a natural finish.",
    ProductBenefit: "Calming, Spot Correcting, Dullness, SPF",
    SkinType: "Normal, Sensitive, Combination",
    Capacity: "50ml",
    image:
      "https://btime.om/cdn/shop/files/220425_Tone-up-Sunscreen_2.webp?v=1740265456&width=1000",
    KeyIngredients:
      "Centella Asiatica Extract, Niacinamide, Tranexamic Acid, Madecassoside, Sodium Hyaluronate",
  },
  {
    Category: "Sunscreen",
    Name: "Poremizing Velvet Finish Sunscreen",
    Price: 18.0,
    id:30,
    WhatItIs:
      "A lightweight sunscreen with natural coverage that shields against UV rays while blurring pores, uneven texture, and tone—for a flawless finish.",
    ProductBenefit: "UV Protection, Tone Correction, Pore Coverage",
    SkinType: "Oily, Normal, Combination",
    Capacity: "50ml",
    image:
      "https://kbeautyarabia.com/cdn/shop/files/MadagascarCentellaPoremizingVelvetFinishSunscreen4.png?v=1756667650&width=1080",
    KeyIngredients:
      "Centella Asiatica Extract, Sea Salt, Aloe Vera Leaf Extract, Niacinamide, Adenosine",
  },
  {
    Category: "Foam",
    Name: "Centella Light Cleansing Oil",
    Price: 18.9,
    id:31,
    WhatItIs: null, // not in the first catalog
    ProductBenefit: "Soothing, Hydrating, Mild Exfoliation",
    SkinType: "Normal, Dry, Combination",
    Capacity: "200ml",
    image:
      "https://i.pinimg.com/736x/51/22/1e/51221eeeee1117a2e6005a17b5d19f50.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Citrus Aurantium Bergamia (Bergamot) Fruit Oil, Helianthus Annuus (Sunflower) Seed Oil, Olea Europaea (Olive) Fruit Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Pelargonium Graveolens Flower Oil, Rosa Damascena Flower Oil",
  },
  {
    Category: "Foam",
    Name: "Poremizing Deep Cleansing Foam",
    Price: 11.2,
    id:32,
    WhatItIs: null, // not in the first catalog
    ProductBenefit: "Soothing, Pore Care, Mild Exfoliating",
    SkinType: "Oily, Normal, Combination",
    Capacity: "120ml",
    image:
      "https://i.pinimg.com/736x/16/d4/00/16d400e494b5660c65443b651a4f1840.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Mineral Salts, Kaolin, Papain, Pyrus Malus (Apple) Fruit Extract",
  },
  {
    Category: "Foam",
    Name: "Tea-Trica BHA Foam",
    Price: 13.5,
    id: 33,
    WhatItIs: null, // not in the first catalog
    ProductBenefit: "Soothing, Mild Exfoliating",
    SkinType: "Normal, Combination, Oily",
    Capacity: "120ml",
    image:
      "https://i.pinimg.com/1200x/0a/7f/76/0a7f7679a7e4bfeaf4c7336de4b886b2.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Melaleuca Alternifolia (Tea Tree) Leaf Water, Salicylic Acid, Pinus Palustris Leaf Extract, Chamaecyparis Obtusa Water",
  },
  {
    Category: "Foam",
    Name: "Centella Ampoule Foam",
    Price: 12.6,
    id:34,
    WhatItIs: null, // not in the first catalog
    ProductBenefit: "Soothing, Hydrating, Mild Exfoliation",
    SkinType: "Normal, Sensitivity-prone skin",
    Capacity: "120ml",
    image:
      "https://i.pinimg.com/736x/da/13/d0/da13d0909f338ef2e90f2b3a6c97e4af.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Citric Acid, Sodium Hyaluronate",
  },
  {
    Category: "Foam",
    Name: "Tone Brightening Cleansing Gel Foam",
    Price: 12.6,
    id:35,
    WhatItIs: null, // not in the first catalog
    ProductBenefit:
      "Soothing, Radiance, Clear-looking, Dullness, Mild Exfoliating",
    SkinType: "Normal, Combination, Oily",
    Capacity: "120ml",
    image:
      "https://i.pinimg.com/1200x/5a/1c/46/5a1c462792fbed4636be7c04c73224f9.jpg",
    KeyIngredients:
      "Centella Asiatica Extract, Niacinamide, 3-O-Ethyl Ascorbic Acid, Citric Acid",
  },
  {
    Category: "Mask",
    Name: "Centella Watergel Sheet Ampoule Mask",
    Price: 13.55,
    id:36,
    WhatItIs: "",
    ProductBenefit: " Hydrating, Soothing ",
    SkinType: "Normal, Combination, Oily, Sensitive ",
    Capacity: "25mlx5",
    image:
      "https://www.cultbeauty.com/images?url=https://static.thcdn.com/productimg/original/14867347-1565256686909571.jpg&format=webp&auto=avif&width=985&height=985&fit=cover ",
    KeyIngredients:
      "-Centella Asiatica Extract  -Glycerin, Chamomilla Recutita (Matricaria) Flower Extract ",
  },
  {
    Category: "Mask",
    Name: "Tea-Trica Relaxing Mask",
    Price: 23.99,
    id:37,
    WhatItIs: "",
    ProductBenefit: "Soothing, Pore Care, Skin Barrier Support ",
    SkinType: "- Normal, Oily, acne-prone ",
    Capacity: "24mlx5",
    image:
      "https://www.skin1004.com/cdn/shop/files/skin1004-tea-trica-relaxing-mask-1123859803.jpg?v=1738697065 ",
    KeyIngredients:
      "- Tea Tree Extract  -Centella Asiatica Extract, Salicylic Acid",
  },
  {
    Category: "Mask",
    Name: "Probio-Cica Nourishing Mask",
    Price: 13.09,
    id:38,
    WhatItIs: "",
    ProductBenefit: "Hydrating, Firming, Barrier Strengthening",
    SkinType: "Dry, Normal, Combination, Sensitive, aging ",
    Capacity: "22mlx5",
    image:
      "https://www.skin1004.com/cdn/shop/files/skin1004-probio-cica-nourishing-mask-1123859809.jpg?v=1738697068",
    KeyIngredients:
      "- Fermented Centella Asiatica Extract -Ceramide, Multi-Peptide",
  },
  {
    Category: "Mask",
    Name: "Hyalu Cica Hydrating Mask ",
    Price: 33.05,
    id: 39,
    WhatItIs: "",
    ProductBenefit: " Hydrating, Moisture-Barrier Strengthening, Soothing",
    SkinType: "Dry, Normal, Combination, dehydrated skin",
    Capacity: "23mlx5",
    image:
      "https://www.skin1004.com/cdn/shop/files/skin1004-hyalu-cica-hydrating-mask-1123859799.jpg?v=1738697062",
    KeyIngredients:
      "- Centella Asiatica Extract  -Hyaluronic Acid Complex, Ceramide",
  },
  {
    Category: "Mask",
    Name: "Tone Brightening Glow Mask ",
    Price: 13.55,
    id:40,
    WhatItIs: "",
    ProductBenefit:
      " Soothing, Radiance &Brightening Care, Dullness Reduction, Mild Exfoliation",
    SkinType: "Dry, Normal, Combination ,sensitive skin, dull",
    Capacity: "25mlx5",
    image: "https://saranghae.ch/cdn/shop/files/centella_1.jpg?v=1773250070",
    KeyIngredients:
      "- Centella Asiatica Extract  -Niacinamide, Tranexamic Acid",
  },
  {
    Category: "Mask",
    Name: "Poremizing Clarifying Mask",
    Price: 23.43,
    id:41,
    WhatItIs: "",
    ProductBenefit: " Soothing, Pore care,Refreshing ",
    SkinType: "Dry, Normal, Combination",
    Capacity: "25mlx5",
    image:
      "https://cdn.awsli.com.br/1370/1370661/produto/384287558/974f259ec8c155f7c1a6820e4bef283a-qeweav2lhb.jpg",
    KeyIngredients:
      "- Centella Asiatica Extract  -Mineral Salts, Succinic Acid ",
  },
   {
    Category: "TonerPad",
    Name: "Centella Quick Calming Pad ",
    Price: 18.9,
    id:42,
    WhatItIs: "",
    ProductBenefit: "Soothing, Hydrating ",
    SkinType: " Normal, Combination, Oily ",
    Capacity: "70Pads",
    image:
      "https://www.caretobeauty.com/media/catalog/product/s/k/skin1004-madagascar-centella-quick-calming-pad-x70.jpg",
    KeyIngredients: "Centella Asiatica Extract -Panthenol, Sodium Hyaluronate ",
  },
  {
    Category: "Mask",
    Name: "Tone Brightening Dark Spot Ampoule Pad",
    Price: 19.8,
    id:43,
    WhatItIs: "",
    ProductBenefit: "Dark Spot Fading, Tone Evening, Care for Dull S",
    SkinType: "Dull, Uneven, Sensitive Skin ",
    Capacity: "60Pads",
    image:
      "https://www.skin1004.com/cdn/shop/files/skin1004-60ea-tone-brightening-dark-spot-ampoule-pad-1191919746.jpg?v=1757386271",
    KeyIngredients:
      "Madewhite™(Centella-derived brightening complex), 5% Niacinamide, Vitamin C Complex, Kojic Acid, Glutathione, Ferulic Acid ",
  },
  {
    Category: "Mask",
    Name: "Hyalu-Cica Jelly-Fit Ampoule Pad",
    Price: 19.6,
    id:44,
    WhatItIs: "",
    ProductBenefit: " Hydrating Glow, Smooth Texture, Flawless Base Prep",
    SkinType: "Sensitive, Dry, Dull Skin ",
    Capacity: "60Pads",
    image:
      "https://www.glam-moda.com/cdn/shop/files/17-_-01-Photoroom_5c4de667-f132-479d-9580-5ddc8789df51.jpg?v=1780336227&width=1080",
    KeyIngredients:
      "Madagascar Centella Asiatica Extract, 8 Types of Hyaluronic Acid (Micro-encapsulated), Gluconolactone (PHA), Niacinamide ",
  },



];


// 1. Toner
const tonerfect = document.getElementById("tonerfeaturedata");
if (tonerfect) {
  const tonerproduct = typeof Products !== "undefined" ? Products.find((toner) => toner.id === 2) : null;
  if (tonerproduct) {
    tonerfect.innerHTML = `
      <div class="card_b">
        <div class="">
          <div class="productimg">
            <span class="card-badge">Best Seller</span>
            <img src="${tonerproduct.image}" alt="${tonerproduct.Name}">
          </div>
          <div class="cardinformation">
            <p class="card-category">${tonerproduct.Category}</p>
            <h5 class="card-title">${tonerproduct.Name}</h5>
            <div class="card-rating">
              <span class="stars">★★★★★</span>
              <span class="rating-count">(124)</span>
            </div>
            <div class="card-price">
              <span class="price-now">${"$" + tonerproduct.Price}</span>
              <span class="price-old">$22.00</span>
            </div>
            <button class="btn-add-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  } else {
    tonerfect.innerHTML = `<p>Product Not found</p>`;
  }
}

// 2. Serum
const serumfect = document.getElementById("serumfearturedata");
if (serumfect) {
  const serumproduct = typeof ProSerum !== "undefined" ? ProSerum.find((serum) => serum.id === 1) : null;
  if (serumproduct) {
    serumfect.innerHTML = `
      <div class="card_b">
        <div class="">
          <div class="productimg">
            <span class="card-badge">Best Seller</span>
            <img src="${serumproduct.image}" alt="${serumproduct.Name}">
          </div>
          <div class="cardinformation">
            <p class="card-category">${serumproduct.Category}</p>
            <h5 class="card-title">${serumproduct.Name}</h5>
            <div class="card-rating">
              <span class="stars">★★★★★</span>
              <span class="rating-count">(124)</span>
            </div>
            <div class="card-price">
              <span class="price-now">${"$" + serumproduct.Price}</span>
              <span class="price-old">$22.00</span>
            </div>
            <button class="btn-add-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  } else {
    serumfect.innerHTML = `<p>Serum Product not found</p>`;
  }
}

// 3. Moisturizer
const monsterizefect = document.getElementById("monsterizefeaturedata");
if (monsterizefect) {
  const monsterizeproduct = typeof ProMoisturizer !== "undefined" ? ProMoisturizer.find((monsterizer) => monsterizer.id === 2) : null;
  if (monsterizeproduct) {
    monsterizefect.innerHTML = `
      <div class="card_b">
        <div class="">
          <div class="productimg">
            <span class="card-badge">Best Seller</span>
            <img src="${monsterizeproduct.image}" alt="${monsterizeproduct.Name}">
          </div>
          <div class="cardinformation">
            <p class="card-category">${monsterizeproduct.Category}</p>
            <h5 class="card-title">${monsterizeproduct.Name}</h5>
            <div class="card-rating">
              <span class="stars">★★★★★</span>
              <span class="rating-count">(124)</span>
            </div>
            <div class="card-price">
              <span class="price-now">${"$" + monsterizeproduct.Price}</span>
              <span class="price-old">$22.00</span>
            </div>
            <button class="btn-add-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  } else {
    monsterizefect.innerHTML = `<p>Product Monsterizer not Found</p>`;
  }
}

// 4. Sunscreen
const sumcreamfect = document.getElementById("suncreamfeatureproduct");
if (sumcreamfect) {
  const suncreamproduct = typeof ProSunscreen !== "undefined" ? ProSunscreen.find((suncream) => suncream.id === 1) : null;
  if (suncreamproduct) {
    sumcreamfect.innerHTML = `
      <div class="card_b">
        <div class="">
          <div class="productimg">
            <span class="card-badge">Best Seller</span>
            <img src="${suncreamproduct.image}" alt="${suncreamproduct.Name}">
          </div>
          <div class="cardinformation">
            <p class="card-category">${suncreamproduct.Category}</p>
            <h5 class="card-title">${suncreamproduct.Name}</h5>
            <div class="card-rating">
              <span class="stars">★★★★★</span>
              <span class="rating-count">(124)</span>
            </div>
            <div class="card-price">
              <span class="price-now">${"$" + suncreamproduct.Price}</span>
              <span class="price-old">$22.00</span>
            </div>
            <button class="btn-add-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  } else {
    sumcreamfect.innerHTML = `<p>Product suncream not Found</p>`;
  }
}

// 5. Mask
const maskfect = document.getElementById("maskfeatureproduct");
if (maskfect) {
  const maskproduct = typeof ProMask !== "undefined" ? ProMask.find((mask) => mask.id === 4) : null;
  if (maskproduct) {
    maskfect.innerHTML = `
      <div class="card_b">
        <div class="">
          <div class="productimg">
            <span class="card-badge">Best Seller</span>
            <img src="${maskproduct.image}" alt="${maskproduct.Name}">
          </div>
          <div class="cardinformation">
            <p class="card-category">${maskproduct.Category}</p>
            <h5 class="card-title">${maskproduct.Name}</h5>
            <div class="card-rating">
              <span class="stars">★★★★★</span>
              <span class="rating-count">(124)</span>
            </div>
            <div class="card-price">
              <span class="price-now">${"$" + maskproduct.Price}</span>
              <span class="price-old">$22.00</span>
            </div>
            <button class="btn-add-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  } else {
    maskfect.innerHTML = `<p>Product mask not Found</p>`;
  }
}

// 6. Foam
const faomfect = document.getElementById("faomfeatureproduct");
if (faomfect) {
  const faomproduct = typeof ProFoam !== "undefined" ? ProFoam.find((foam) => foam.id === 3) : null;
  if (faomproduct) {
    faomfect.innerHTML = `
      <div class="card_b">
        <div class="">
          <div class="productimg">
            <span class="card-badge">Best Seller</span>
            <img src="${faomproduct.image}" alt="${faomproduct.Name}">
          </div>
          <div class="cardinformation">
            <p class="card-category">${faomproduct.Category}</p>
            <h5 class="card-title">${faomproduct.Name}</h5>
            <div class="card-rating">
              <span class="stars">★★★★★</span>
              <span class="rating-count">(124)</span>
            </div>
            <div class="card-price">
              <span class="price-now">${"$" + faomproduct.Price}</span>
              <span class="price-old">$22.00</span>
            </div>
            <button class="btn-add-cart">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  } else {
    faomfect.innerHTML = `<p>Product foam not Found</p>`;
  }
}

// Search Product Feature
const productsearch = document.getElementById("resultsearch");
const search = document.getElementById("searchInput");

if (search && productsearch) {
  function displayProduct(data) {
    productsearch.innerHTML = "";
    if (data.length === 0) {
      productsearch.innerHTML = "<p>Product not found!</p>";
      return;
    }

    data.forEach((item) => {
      productsearch.innerHTML += `
        <div class="resultsearch">${item.Name}</div>
      `;
    });
  }

  search.addEventListener("input", function () {
    const keyword = search.value.toLowerCase();
    
    const result = typeof Products !== "undefined" ? Products.filter((P) => {
      return P.Name.toLowerCase().includes(keyword);
    }) : [];

    displayProduct(result);
  });
}