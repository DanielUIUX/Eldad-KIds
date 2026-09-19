# Eldad Kids — Shop Kids V1.2 Cart Drawer

Update local peste Shop Kids V1.1.

## Ce aduce

- sidebar / mini-cart global, disponibil pe orice pagină
- când apeși „Adaugă”:
  - produsul intră în coș
  - sidebar-ul se deschide automat
  - apare o notificare vizibilă „Produs adăugat în coș”
- iconul de coș din navbar deschide acum sidebar-ul
- sidebar-ul arată:
  - produsele
  - imaginea
  - prețul
  - cantitatea
  - totalul pe linie
  - subtotalul
- quantity + / -
- eliminare produs
- link către coșul complet
- link către checkout
- backdrop + închidere la click
- închidere cu ESC
- scroll-ul paginii este blocat cât timp mini-cart-ul este deschis
- pe mobile sidebar-ul ocupă toată lățimea
- toast-ul este accesibil prin `aria-live`

## Instalare

```bash
unzip -o eldad-kids-shop-v1.2-cart-drawer-update.zip -d .
rm eldad-kids-shop-v1.2-cart-drawer-update.zip
npm run build
npm run dev
```

## Test

1. Intră pe `/shop`.
2. Apasă „Adaugă” pe orice produs.
3. Trebuie să apară imediat:
   - notificarea de confirmare
   - mini-cart-ul din dreapta
4. Adaugă încă un produs.
5. Testează + / - și remove direct în sidebar.
6. Închide din X, backdrop și ESC.
7. Apasă iconul coșului din navbar: trebuie să deschidă mini-cart-ul.
8. Testează pe mobil.
