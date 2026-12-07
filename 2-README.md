# Spik en Span worker app (demo)

Static web app. index.html is design A, one self-contained file. Demo data only.
src/ holds the master template and barcode library. Build: replace /*__SCANLIB__*/ with html5-qrcode.min.js and __DESIGN__ with A.
Test data is stored in the browser (localStorage key sns_demo_v1), so updating this site keeps it as long as the address stays the same.
