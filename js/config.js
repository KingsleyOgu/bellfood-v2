/* =====================================================================
   BELLEFOOD: one place to edit the business details used across the site
   ===================================================================== */
window.BELLEFOOD = {
  brand: "BELLEFOOD",
  tagline: "Good Food, Great Memories.",
  whatsappNumber: "2348000000000",        // international format, no "+"
  phoneDisplay: "+234 800 000 0000",
  phoneHref: "+2348000000000",
  instagramUrl: "https://www.instagram.com/bellefoodlagos_/",
  instagramHandle: "@bellefoodlagos_",
  deliveryFee: 2500,
  cartKey: "bellefood_cart"
};

/* =====================================================================
   IMAGES: remote food photography from the supplied design export.
   To self-host, drop files into /assets/img/food/ and change the paths.
   ===================================================================== */
window.BELLEFOOD_IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida/ALJJyrDDjLjl8Xzr4p4EwzLc9w5biEICFau61mnV8yKQiw8bIbwyylR7FzjEl8A7yOGqvYN4LsK1ELEj837Pglg20ipiNRVnrR1-6e2b9tbi3GxymwwPHYK2yNAXsskg_3ftsWq6CBg3DCS8llcRjBkH1Q5JmyEB1csuXtCMJ724tJaW3YQN_uPtFtQ6oZLSLFiSXYIJmDsEt9KpC_oDT24S0hLrfiJUaWn5MH1crZ1wpfMmCfCVBFzZJJ2sWg7z6Z4",
  chef: "https://lh3.googleusercontent.com/aida/ALJJyrCHYtPNkWFt2qhr4anTE64pGjMzzghE65WIjcHAwnL5K1vP6RkoQjxW9jsuk10vWL62cVk50J58XtHAaVpHxudWKBVEnRp4NeHJtl8QNxRgU-Q8uwPsiGSfq_gkCHmX2wKhB9knuEemLiEEY4MkSHPtrm1tuN4qxC5RZpFz4enF9hEGIsV51sCEWMgPmQyrjvMheRUKJ4AL7RvDcg4eufRIFzpoFlxh_EkCuVIZkAcTVNyqMmIWlBEK",
  jollof: "https://lh3.googleusercontent.com/aida/ALJJyrCcQ_f35uwGmaYa8PEO-N21-iJ4tl_i5ttvQ-rIfWPrcq9NjzPsWIntKqT5sgiGE3CtQ92BVCXOJKclifE0IPH0FfCQcrEMhzkBSUs_C1pbTrrEliVb2x6JrB3TPxc0Xle7OdpHFekrYmQTERDGCys5BIYOZvg1zq597jxrowEbxbTchUzLFpEowTbgyOaU-xzYBWHuCL3Plfix1JwDeXEaBw237jjJ4jNGzVp1ADQmNTbuFrvt5OY7-a8dXP0",
  ofada: "https://lh3.googleusercontent.com/aida/ALJJyrBXvboBVjAA7s_L13xoTl_22lNr4Jeh2ANTiq63qekAgkv765eggtsNnxa8bL-WMfyia1PaVwZugRh0bNttvdjUki5Yj0IVRDMSjB37E1vS5EBV97X8AfISJNMesXGWXgYUUL154mgxuNp7H7rfrx4VnCi-uUITKPB5f2Vw2dehrBU2cn5sFh9yxV2oykgOVMzKUNGANrazsDv1WxyXNR9f5Uh_1pmQqeop14v3URxb-oPtLlzsLGFd-l3IqA",
  friedRice: "https://lh3.googleusercontent.com/aida/ALJJyrDxU-fFKS2ahY3HeLf7a1tRpYqHjXtg1qa-SZYNNgmFORxDEBf-SAPLz2oxn9w9m6SNRaKkldTHUBFAYe9eleHFxOlR0R8NJ84pRf3zjvaVfvCCoCja7q7oDWcSUEEu1EBKL6k74U449ZBMynUX30UTJ_zml0Qx3k64XolCGFlx3ug-FOrC2YMGJk1uF5ySbt1r0Po3NHlF8UCM_z5wqzo2rKAA-lmkYkg3eTmdwBmxR1KIOgKmDLJKe90",
  egusi: "https://lh3.googleusercontent.com/aida/ALJJyrDM72ZJIqCQLfLYTEm3yKZxwtB56H62LvpXJGm0AJiCXgT7pmbJvs_j1zBPdNj4GAQboODLSOLBAMCdEF-F4h2HPx6f_xfSUMt9-7LLCfmvE2i3Hxr_3rCqnx1BQUm98gXnYN5I6Sws8ULf86zEUPzT6Uzl7-RF6jwWLoPyRW99fv2rjO8-qRxDOi9GpdLOup8b87MPNdTbIWbl2QZRxK6rhDGns1hEUo7STIUuDzlBRvAqOXr2K3OsPr4dqg",
  okra: "https://lh3.googleusercontent.com/aida/ALJJyrAEJWCcXlpqVPuB2Cn0Z9OnY8ILOtGjn9rIl6dZiXj4l-BisqKtMhOdDuWwEaUcB_NmVJXnBqlvfYlU5GuUFNylTj5TYtPeaEWorArC1UH3GtlgaCW6r51CYvSG5zf6_gi0nHAmzcajeYmDLNAs5JuvsZa-ye3rnm6TaQj62_wLHH1DvXIDxkofusIJOND-Q2tAtYDShZYnsa1i6VNCtYG-6NaUIEsCuKY5BaEtKsyFl3xNOnCOmErDYg",
  suya: "https://lh3.googleusercontent.com/aida/ALJJyrCA7V4wzzQ9DwZW502XW78JVSIBJu7PJVVFTctLGXv4H_q-T9GmNkk7ls4SdfBuXY7wcnxmSn9IZsPoVYOqqRlQBr00XGqsoHJHnqGcrgkgeZoripVBwpwcG_TFpC9vlvmmrNiIMvgt5kw--JwZETJh3BA_IKxFYGOYXoIk8tdWabxshHF0YP6B6m09xU2pVcBAqdUdFzE7ltU9Asug5nPDQDxGUe3IfKxQPEv87jP8Yv0DoRNWaA",
  smallChops: "https://lh3.googleusercontent.com/aida/ALJJyrB_ZBJvoJj0Cp2N9nabiRNCVJincJJC5QtP8wssxymhs_-ABFbf5_TmbHUnzCl0xGNOQCiSjlHw70DRSZj0DT7y8B3YE5Kmy0KuhAlSQVKd-GuCT8XgPY1PVJfQHONV9DkfFdk8gLfP1o_YsM9Sn-ae43FYFW-xzxWCt22ij-Uux1vNdUcSHAg9wrzNVQEN-GMHTOSrjWdlKbmBrmGutkxpVv7XrRthogx2Y7wQbyLTnv5Lk5Ks2sLFP8c",
  meatPie: "https://lh3.googleusercontent.com/aida/ALJJyrAIYaHoLNyYQKU2IoTW9yLJxrBRQlk2Mk7McJPsK_0Ii0Y7-LhEKEvsDjRkR9WQCBm9N2K2aT9TRVpOYQcxi-xGs1JK-ZlFrZMHsQ7JnV7BG8RZn1tLLWp9zGpJo-K7xaRq5z_sbkXd_VJ3VSWhxYpnCLnFJVxNyioxBPPlScdXPcuRhe4C1SLVKdhN3qRlt82QrR2EXoIwTN98bu9PY_fbpYTJONPz_QhfAZZhjEiWiTFMhPVCDKxFBk1elcg",
  zobo: "https://lh3.googleusercontent.com/aida/ALJJyrA9aqaSgZbvD3tsckd9gwfem5ez82G1TmaJJ-9WExivqEcEcRABQBT0oNOOzwBpBkVQHEv5A-3rY47y8-nCrfsEaLPYDm_f1K7Udqkm3n83eWEuJTia_GbGwdfTa_DFuY-39PC9azVF3-ZaHDoJKspRmVwmHuuUhARXHD4E5TSYOduznuHMpSYaDWON1994HjmVGBXnHo2sKx-8C1EZwR-zkDm4KtHxeq7nCjqw3LKyn6Fbbw"
};

/* =====================================================================
   MENU DATA
   ===================================================================== */
window.BELLEFOOD_CATEGORIES = [
  "All Meals", "Rice & Specials", "Soups & Swallows", "Proteins",
  "Small Chops", "Snacks & Pastries", "Drinks"
];

(function () {
  const I = window.BELLEFOOD_IMAGES;
  window.BELLEFOOD_MENU = [
    { id: "jollof-chicken", name: "Smoky Party Jollof & Peppered Chicken", category: "Rice & Specials", price: 6500,
      desc: "Firewood-style Nigerian party jollof rice with glazed peppered chicken, sweet fried plantain and fresh coleslaw.", image: I.jollof },
    { id: "ofada-ayamase", name: "Ofada Rice & Ayamase Designer Stew", category: "Rice & Specials", price: 7500,
      desc: "Aromatic local Ofada rice paired with rich green pepper Ayamase sauce, assorted beef, boiled egg and dodo.", image: I.ofada },
    { id: "special-fried-rice", name: "Special Prawn Fried Rice & Chicken", category: "Rice & Specials", price: 7200,
      desc: "Fragrant Nigerian fried rice tossed with plump prawns, sweet corn, green peas and roasted chicken.", image: I.friedRice },
    { id: "egusi-pounded-yam", name: "Egusi Soup & Pounded Yam", category: "Soups & Swallows", price: 7000,
      desc: "Slow-simmered melon seed soup with leafy greens, tender beef and stockfish alongside smooth pounded yam.", image: I.egusi },
    { id: "seafood-okra-amala", name: "Seafood Okra Soup & Amala", category: "Soups & Swallows", price: 8800,
      desc: "Freshly chopped okra cooked with tiger prawns and croaker fish, served with smooth dark amala.", image: I.okra },
    { id: "suya-platter", name: "Yaji Beef Suya & Peppered Turkey", category: "Proteins", price: 8500,
      desc: "Flame-grilled spiced beef suya skewers and peppered turkey wings with red onions and fresh tomatoes.", image: I.suya },
    { id: "small-chops-box", name: "Bellefood Signature Small Chops Box", category: "Small Chops", price: 6000,
      desc: "Golden puff-puff, crispy samosas, vegetable spring rolls and spicy peppered gizzard skewers for sharing.", image: I.smallChops },
    { id: "meat-pie-box", name: "Flaky Nigerian Meat Pies & Chin-Chin", category: "Snacks & Pastries", price: 4200,
      desc: "Warm buttery pastry filled with seasoned minced beef and potatoes, paired with crunchy chin-chin.", image: I.meatPie },
    { id: "zobo-hibiscus", name: "Chilled Pineapple Spiced Zobo (500ml)", category: "Drinks", price: 2000,
      desc: "Refreshing ruby-red hibiscus infusion brewed with fresh pineapple, ginger and cloves.", image: I.zobo }
  ];
})();
