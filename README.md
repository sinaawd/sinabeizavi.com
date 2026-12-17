# sinabeizavi.com: new site

Seven pages (`index`, `films`, `art`, `theater`, `news`, `collect`, `contact`) in English, Português, Français and فارسی.
The language buttons are top right. Farsi switches the whole layout to right-to-left.

## 1. Upload
Upload everything in this folder to your web host's main folder, in place of the old `index.html` and `left-sidebar.html`.
**Keep your existing `images/` folder.** The pages load your current photos from it, by their current file names.

## 2. New images to add to `images/`
Until a file is added, its frame shows a dark panel with the title, so nothing looks broken.

| File name | What |
|---|---|
| `blue-the-color-of-desire.jpg` | Blue: the Color of Desire (Vórtice) |
| `ichor.jpg` | A photo from Ichor (Pombagira, Casa NUA) |
| `calendar-2027-june.jpg` | Your June photo by André Moreira, Grand Studio Hotel 2027 |
| `daevas/stinging-kiss.jpg` | and the same pattern for each Daevas piece: `skull-wizard`, `seducing-the-art`, `begging-the-art`, `moment-of-weakness`, `transcendent`, `thirst-for-emotions`, `new-to-this-world` |

## 3. Shop settings: `js/shop.js`
- **PIX:** put your PIX key in `pix.key`. The checkout then shows a real PIX QR code and a "copia e cola" code with the price already in it.
- **Prices:** `price: 2300` for physical works. Set `status: "sold"` when a work sells.
- **Orders** arrive by email (the buyer's email app opens with the order filled in).
- **NFTs with Manifold (on-page minting):**
  1. In Manifold Studio, create a developer app and copy its **client ID** into `manifold.clientId`.
  2. Copy the **claim widget** script and CSS URLs from Manifold's widget directory into `manifold.claimJs` and `manifold.claimCss`.
  3. For each work, paste its claim **instance ID** into `claimId`.

  Buyers then connect their wallet and mint inside your site. Until this is set, NFT buttons open a reservation form: you send payment details (ETH or PIX) and transfer the NFT to the wallet they give.
  Note: Manifold claim widgets are for claims (editions or 1/1 claims). Works listed as auctions or Gallery listings need Manifold's marketplace widgets.

## 4. Editing text
English text lives in the HTML files. The Portuguese, French and Farsi versions are in `js/i18n.js`, under the same keys.
