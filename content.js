/* =========================================================
   GOB GIRL VINTAGE — SITE CONTENT
   This is the only file you need to edit to update the site.
   ========================================================= */

/* 1) Shop links */
window.GGV_LINKS = {
  depop: "https://www.depop.com/katie4988/",
  poshmark: "https://poshmark.com/closet/kfanella",
  instagram: "" // optional — leave "" to hide
};

/* 2) Featured Finds gallery
   To add a piece:
     • Copy one of the { ... } blocks below and fill it in
     • platform is either "depop" or "poshmark"
     • image can be a photo uploaded to images/finds/ (e.g. "images/finds/dress.jpg")
       or the photo address copied from the listing (right-click the photo → Copy Image Address)
     • leave image "" to show a pink placeholder
   When something sells, delete its block (or swap in a new piece).
   Order here = order on the site. */

var DEPOP_IMG = "https://media-photos.depop.com/r1/32484512/";
var POSH_IMG = "https://di2ponv0v5otw.cloudfront.net/posts/";

window.GGV_FINDS = [
  {
    title: "Vintage A.J. Bari Silk Beaded Sequin Bolero",
    price: "$110",
    platform: "poshmark",
    url: "https://poshmark.com/listing/VINTAGE-AJ-BARI-SILK-BEADED-SEQUIN-BOLERO-JACKET-6b29787a4adcb3e63c568a52",
    image: POSH_IMG + "2026/12/21/6b29787a4adcb3e63c568a52/l_wp_6b29787a4adcb3e63c568a53.webp"
  },
  {
    title: "Vintage L.L.Bean Floral Corduroy Button-Up",
    price: "$35",
    platform: "depop",
    url: "https://www.depop.com/products/kaaie4988-vintage-llbean-floral-corduroy-button-up-4a49/",
    image: DEPOP_IMG + "5478725369_5766c224714f49e8991a9a3bd8722edd/P0.jpg"
  },
  {
    title: "Vintage Etienne Aigner Ballet Flats with Kiltie Bow",
    price: "$35",
    platform: "poshmark",
    url: "https://poshmark.com/listing/Vintage-Etienne-Aigner-Leather-Ballet-Flats-w-Kiltie-Bow-Size-6-6b26e534221dcb672fd44453",
    image: POSH_IMG + "2026/12/19/6b26e534221dcb672fd44453/l_6b26e534221dcb672fd44454.jpg"
  },
  {
    title: "Vintage Talbots Chunky Multicolor Cardigan",
    price: "$38",
    platform: "depop",
    url: "https://www.depop.com/products/kativ4988-vintage-talbots-petites-multicolor-chunky-0511/",
    image: DEPOP_IMG + "5474404691_b662f896e8464098879f21f1353cecca/P0.jpg"
  },
  {
    title: "Vintage 70s/80s Raspberry Swing Rain Coat",
    price: "$48",
    platform: "poshmark",
    url: "https://poshmark.com/listing/Vintage-70s80s-The-Totes-Coat-Raspberry-Nylon-ALine-Swing-Rain-Coat-Sz-8-6b1f3700a0b93518f4d60e96",
    image: POSH_IMG + "2026/12/13/6b1f3700a0b93518f4d60e96/l_6b1f37de7e297b0f194a322b.jpg"
  },
  {
    title: "Green Velvet Mini Dress",
    price: "$23",
    platform: "depop",
    url: "https://www.depop.com/products/katie4988-green-velvet-mini-dress-with-d6c6/",
    image: DEPOP_IMG + "5466196986_2cfaca683fee4a5b998d6fa0b1460aa6/P0.jpg"
  },
  {
    title: "Cara Cara Green Floral Ruffle Mini Dress",
    price: "$70",
    platform: "poshmark",
    url: "https://poshmark.com/listing/Cara-Cara-Green-Floral-Ruffle-Strap-Mini-Dress-6b2d323e571a7ea9b42a7ab3",
    image: POSH_IMG + "2026/12/24/6b2d323e571a7ea9b42a7ab3/l_wp_6b2d323e571a7ea9b42a7ab4.webp"
  },
  {
    title: "Vintage 90s Black Suede Vest",
    price: "$48",
    platform: "depop",
    url: "https://www.depop.com/products/katier988-vintage-90s-black-suede-vest-0775/",
    image: DEPOP_IMG + "4984230992_112efc5eb21c43b58e3e0f784179993a/P0.jpg"
  },
  {
    title: "Vintage Forecaster of Boston Green Trench Coat",
    price: "$95",
    platform: "poshmark",
    url: "https://poshmark.com/listing/Vintage-Forecaster-of-Boston-Womens-Green-Trench-Coat-Size-910-6b27e8b117a3c4ff00fff5f2",
    image: POSH_IMG + "2026/12/20/6b27e8b117a3c4ff00fff5f2/l_wp_6b27e8b117a3c4ff00fff5f3.webp"
  },
  {
    title: "Vintage 90s L.L.Bean Pastel Floral",
    price: "$38",
    platform: "depop",
    url: "https://www.depop.com/products/kakie4988-vintage-90s-llbean-pastel-floral-b69f/",
    image: DEPOP_IMG + "5439363248_c3737c5195d34b809a53501bb5d3504d/P0.jpg"
  },
  {
    title: "Compañía Fantástica Striped Ruffle Shoulder Bag",
    price: "$38",
    platform: "poshmark",
    url: "https://poshmark.com/listing/Compaa-Fantstica-Striped-Ruffle-Shoulder-Bag-Pink-White-NWOT-6b2b15e54fcf26ac0c37c396",
    image: POSH_IMG + "2026/12/22/6b2b15e54fcf26ac0c37c396/l_wp_6b2b15f550273ee39de19cc0.webp"
  },
  {
    title: "Vintage Peter Caruso Blue Leather",
    price: "$52",
    platform: "depop",
    url: "https://www.depop.com/products/katie498i-vintage-peter-caruso-blue-leather-f224/",
    image: DEPOP_IMG + "4163519449_2fbe30e68c7245df9c96c65a887fa379/P0.jpg"
  },
  {
    title: "BCBGMaxAzria Red Silk Ruffled Mini Dress",
    price: "$45",
    platform: "poshmark",
    url: "https://poshmark.com/listing/BCBGMaxAzria-Red-Silk-Ruffled-Strap-Mini-Dress-6b26b0b84adcb3f6663a8951",
    image: POSH_IMG + "2026/12/19/6b26b0b84adcb3f6663a8951/l_6b26b0b84adcb3f6663a8952.jpg"
  },
  {
    title: "Vintage Black & Gold Sequin Top",
    price: "$15",
    platform: "depop",
    url: "https://www.depop.com/products/katde4988-vintage-black-and-gold-sequin-c45f/",
    image: DEPOP_IMG + "5470078544_fdee946427d54553a9467538e1d18454/P0.jpg"
  },
  {
    title: "J.Crew Pleated Midi Skirt in Shimmering Plaid",
    price: "$47",
    platform: "poshmark",
    url: "https://poshmark.com/listing/J-Crew-Pleated-Midi-Skirt-in-Shimmering-Plaid-6b2ad194b552231130650f1d",
    image: POSH_IMG + "2026/12/22/6b2ad194b552231130650f1d/l_wp_6b2ad194b552231130650f1e.webp"
  },
  {
    title: "Compañía Fantástica Pink & Red",
    price: "$38",
    platform: "depop",
    url: "https://www.depop.com/products/katwe4988-compania-fantastica-pink-and-red-d2c1/",
    image: DEPOP_IMG + "5365621281_19230897a2254dc98d7b35ba9dc2be28/P0.jpg"
  },
  {
    title: "Fuchsia Suede Button-Up Jacket",
    price: "$55",
    platform: "poshmark",
    url: "https://poshmark.com/listing/Womens-Fuchsia-Suede-ButtonUp-Jacket-Size-XL-6b206b9a1b53fe08aa30326a",
    image: POSH_IMG + "2026/12/14/6b206b9a1b53fe08aa30326a/l_6b206b9a1b53fe08aa30326b.jpg"
  },
  {
    title: "Vintage Casual Corner Glen Plaid",
    price: "$48",
    platform: "depop",
    url: "https://www.depop.com/products/katie4938-vintage-casual-corner-glen-plaid-489e/",
    image: DEPOP_IMG + "5350679600_fe18b4ca7b3d468c9925fdb2712b670f/P0.jpg"
  },
  {
    title: "Rebecca Taylor Polka Dot V-Neck Maxi Dress",
    price: "$65",
    platform: "poshmark",
    url: "https://poshmark.com/listing/Rebecca-Taylor-Black-White-Polka-Dot-VNeck-Maxi-Dress-Size-4-6af47a2f7282536e1a843d0e",
    image: POSH_IMG + "2026/11/11/6af47a2f7282536e1a843d0e/l_6af47a2f7282536e1a843d0f.jpg"
  },
  {
    title: "90s Vintage Navy Pinstripe Vest",
    price: "$50",
    platform: "depop",
    url: "https://www.depop.com/products/katie4o88-90s-vintage-navy-pinstripe-vest-6b1f/",
    image: DEPOP_IMG + "5350664245_1d5bd7e9b5324ba4a886f147aa340973/P0.jpg"
  },
  {
    title: "La Vie Rebecca Taylor Toile Velour Dress",
    price: "$40",
    platform: "poshmark",
    url: "https://poshmark.com/listing/La-Vie-Rebecca-Taylor-Toile-Fleur-Velour-Dress-Size-Small-6b108fa531f0f619e55bf26a",
    image: POSH_IMG + "2026/12/02/6b108fa531f0f619e55bf26a/l_6b108fa531f0f619e55bf26b.jpg"
  },
  {
    title: "Vintage Evan Picone Striped",
    price: "$48",
    platform: "depop",
    url: "https://www.depop.com/products/katief988-vintage-evan-picone-multicoloured-striped-549d/",
    image: DEPOP_IMG + "5345809812_b55bb9ba556c49cab5e44bc6cd156d84/P0.jpg"
  },
  {
    title: "Terry Lewis Tan Leather Button-Up Jacket",
    price: "$65",
    platform: "poshmark",
    url: "https://poshmark.com/listing/Terry-Lewis-Womens-Tan-Leather-ButtonUp-Jacket-Size-L-6b26b08956502bede8079d32",
    image: POSH_IMG + "2026/12/19/6b26b08956502bede8079d32/l_6b26b08956502bede8079d33.jpg"
  },
  {
    title: "Vintage Liz Claiborne Black & White Blouse",
    price: "$25",
    platform: "depop",
    url: "https://www.depop.com/products/katie49g8-vintage-liz-claiborne-black-long-sleeve-ad0e/",
    image: DEPOP_IMG + "5553561493_beb2d5c05c194ca68986ffb11d5bd195/P0.jpg"
  }
];
