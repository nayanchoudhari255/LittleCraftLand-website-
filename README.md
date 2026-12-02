# LittleCraftland website

A responsive, colourful starter storefront for LittleCraftland. It uses WhatsApp for order enquiries and is ready to publish with GitHub Pages.

## Files
- `index.html` — website content and product listings
- `styles.css` — layout, colours and mobile styling
- `script.js` — WhatsApp buttons, category filters and menu

## Before publishing
1. Open `script.js`.
2. Replace `91XXXXXXXXXX` with your WhatsApp number in international format, digits only. Example format: `919876543210`.
3. In `index.html`, replace the Instagram URL if your exact profile URL differs.
4. Replace the sample product names/descriptions with the products you actually sell.
5. Add your real prices and product photos. The current product artwork is illustrative emoji/CSS artwork, not photographs of your actual moulds.
6. Check your product age guidance, kit contents, delivery terms and return policy before making claims.

## Online payments with WhatsApp ordering
This website does not process payments or collect card/UPI details. With WhatsApp ordering, the safer simple workflow is:
1. Customer taps Order on WhatsApp.
2. You confirm stock, total price and delivery charge in chat.
3. You send your verified UPI QR or payment link to the customer.
4. Confirm payment in your own UPI/bank app before dispatch.

If you later want automatic online checkout, integrate a payment provider such as Razorpay or Cashfree using its official hosted checkout and follow its account/KYC requirements. Do not put secret API keys in these public website files.

## Publish on your existing GitHub Pages site
1. Download and unzip `littlecraftland-website.zip`.
2. Open your GitHub repository: `https://github.com/nayanchoudhari255/LittleCraftLand`
3. Select **Add file → Upload files**.
4. Upload `index.html`, `styles.css`, and `script.js` to the repository root (not inside an extra folder).
5. If GitHub asks, choose **Commit changes**.
6. Open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save. If it is already configured, you do not need to change it.
7. Wait a minute or two, then visit `https://nayanchoudhari255.github.io/LittleCraftLand/` and refresh.

## Updating later
Edit the relevant file in GitHub and commit the change. GitHub Pages will publish the update automatically.

## Important
This is a static catalogue + WhatsApp enquiry website, not a full cart/stock-management system. The “online payment” part is completed manually by sending a verified payment link/UPI QR in WhatsApp after confirming the order.
