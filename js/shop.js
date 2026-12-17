/* ==========================================================
   SHOP SETTINGS — the only file you need to edit to sell.
   ----------------------------------------------------------
   price:  number in BRL for physical works (e.g. 2300).
           null  = "Price on request".
   status: "available" | "sold"
   img:    file inside the images/ folder.
   buyUrl: optional. When set, the Buy button opens this page
           (e.g. a gallery that sells the work) instead of the checkout.
   url / links: the work's NFT platform page(s). Shown as buttons on the
           card. links = [{ label, url }, …]; if only url is set, it is
           shown as "Manifold".
   claimId: Manifold claim instance ID. When filled in (and
           manifold.clientId below is set), buyers connect their
           wallet and mint right on your page.
   ========================================================== */

window.SHOP = {
  email: "sina.awd@gmail.com",

  /* PIX — fill in your key to switch on the QR code checkout.
     key: your PIX key (CPF, phone, e-mail or random key)
     name: as registered at the bank (max 25 letters, no accents)
     city: max 15 letters, no accents                            */
  pix: { key: "+5511966474307", label: "+55 (11) 96647-4307", name: "SINA BEIZAVI", city: "SAO PAULO" },

  /* MANIFOLD — on-page NFT checkout.
     1. In Manifold Studio, create a developer app to get a client ID.
     2. Paste each work's claim instance ID into its claimId below.  */
  manifold: {
    clientId: "",
    appName: "Sina Beizavi",
    network: 1,
    connectJs: "https://connect.manifoldxyz.dev/latest/connect.umd.min.js",
    connectCss: "https://connect.manifoldxyz.dev/latest/connect.css",
    claimJs: "",   /* claim widget script URL from Manifold's widget directory */
    claimCss: ""
  },

  /* FILM SUPPORT — "Support the film" box on the News page.
     PIX uses the key above (any amount). For Visa / card, paste a
     payment link from Mercado Pago, PagBank or Stripe here.        */
  support: { cardLink: "" },

  physical: [
    {
      id: "blue",
      title: "Blue: the Color of Desire",
      titles: { pt: "Azul: a cor do desejo", fr: "Bleu : la couleur du désir", fa: "آبی: رنگ میل" },
      year: 2025,
      medium: "gen",
      size: "45 × 32.8 cm",
      price: 2300,
      status: "available",
      img: "blue-the-color-of-desire.jpg",
      note: "vortice",
      /* Sold through the Vórtice gallery: the Buy button opens this page */
      buyUrl: "https://vorticecultural.com/galeria/obras/p/sina-beizavi-blue-the-color-of-desire"
    }
  ],

  nfts: [
    { id: "ahura", title: "The Birth of Ahura Mazda", series: "Daevas", kind: "edition", img: "Birth of Ahura Mazda-01.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/4187664624",
      links: [{ label: "Manifold", url: "https://manifold.xyz/@awd-3c844ed0/id/4187664624" }, { label: "NFT.NYC 2026", url: "https://collect.kred/token/thebirthofahuramazdanftnycposter/1" }] },
    { id: "ifonly", title: "If Only Love Wasn't So Threatening", series: "Post-Pride", kind: "unique", img: "Post Pride-If Only Love-01.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/4179382512" },
    { id: "stinging", title: "Stinging Kiss", series: "Daevas", kind: "unique", img: "daevas/stinging-kiss.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/496326896" },
    { id: "skull", title: "Skull Wizard", series: "Daevas", kind: "unique", img: "daevas/skull-wizard.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/496470256" },
    { id: "seducing", title: "Seducing The Art", series: "Daevas", kind: "unique", img: "daevas/seducing-the-art.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/502249712" },
    { id: "begging", title: "Begging The Art", series: "Daevas", kind: "unique", img: "daevas/begging-the-art.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/502137072" },
    { id: "weakness", title: "Moment Of Weakness", series: "Daevas", kind: "unique", img: "daevas/moment-of-weakness.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/502163696" },
    { id: "transcendent", title: "Transcendent", series: "Daevas", kind: "unique", img: "daevas/transcendent.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/502241520" },
    { id: "thirst", title: "Thirst For Emotions", series: "Daevas", kind: "unique", img: "daevas/thirst-for-emotions.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/502264048" },
    { id: "newworld", title: "New To This World", series: "Daevas", kind: "unique", img: "daevas/new-to-this-world.jpg", status: "available", claimId: "", url: "https://manifold.xyz/@awd-3c844ed0/id/502212848" }
  ]
};
