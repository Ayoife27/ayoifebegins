# Ayomide & Nifemi Wedding Website — Starter

## What is included
- Responsive wedding invitation landing page
- Guest registration form for one person registering a party
- Demo QR ticket generation
- Print / save ticket option

## Open the website
1. Extract this ZIP file.
2. Open the `ayomide-nifemi-wedding` folder in Visual Studio Code.
3. Open `index.html` in Chrome, or install the VS Code extension "Live Server".
4. If using Live Server, right-click `index.html` and choose "Open with Live Server".

## Important: this is a prototype
The current form does NOT save registrations to a shared database. The QR code is generated in the visitor's browser and is not secure for real event entry. Do not publish this version as the final guest-registration system.

Before the real wedding launch, we will:
1. Create a Supabase project and guest-registration table.
2. Save each registration securely and create a server-generated unique ticket ID.
3. Put only a secure ticket URL / token in the QR code, not guests' personal information.
4. Add a check-in page so an usher can scan and validate a ticket and prevent duplicate entry.
5. Set the maximum party size to the couple's chosen limit.
6. Publish the finished site using GitHub Pages (and configure any required backend settings).

## Wedding details currently entered
- Groom: Ayomide
- Bride: Nifemi
- Date: 20 March 2027

## First setting to confirm
The demo currently allows up to 4 people total per registration (the main guest plus up to 3 companions). We can change this before connecting the database.
