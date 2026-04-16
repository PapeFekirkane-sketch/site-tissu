# Script pour copier les images générées dans le dossier du projet
$source = "C:\Users\papef\.gemini\antigravity\brain\a399404e-c2c8-4d09-840e-d3de7c379f2b"
$dest = "c:\Users\papef\Desktop\maison-du-tissu\images"

# Créer le dossier images s'il n'existe pas
New-Item -ItemType Directory -Force -Path $dest

# Copier et renommer les images
Copy-Item "$source\wax_ankara_1_*.png" "$dest\wax_ankara_1.png"
Copy-Item "$source\wax_ankara_2_*.png" "$dest\wax_ankara_2.png"
Copy-Item "$source\wax_ankara_3_*.png" "$dest\wax_ankara_3.png"
Copy-Item "$source\wax_ankara_4_*.png" "$dest\wax_ankara_4.png"
Copy-Item "$source\bazin_riche_1_*.png" "$dest\bazin_riche_1.png"
Copy-Item "$source\bazin_riche_2_*.png" "$dest\bazin_riche_2.png"
Copy-Item "$source\bazin_riche_3_*.png" "$dest\bazin_riche_3.png"
Copy-Item "$source\brode_floral_1_*.png" "$dest\brode_floral_1.png"
Copy-Item "$source\brode_gold_2_*.png" "$dest\brode_gold_2.png"
Copy-Item "$source\brode_tiedye_3_*.png" "$dest\brode_tiedye_3.png"
Copy-Item "$source\dentelle_1_*.png" "$dest\dentelle_1.png"
Copy-Item "$source\dentelle_2_*.png" "$dest\dentelle_2.png"
Copy-Item "$source\dentelle_3_*.png" "$dest\dentelle_3.png"
Copy-Item "$source\ndop_indigo_1_*.png" "$dest\ndop_indigo_1.png"
Copy-Item "$source\ndop_indigo_2_*.png" "$dest\ndop_indigo_2.png"
Copy-Item "$source\lepi_tisse_1_*.png" "$dest\lepi_tisse_1.png"
Copy-Item "$source\lepi_tisse_2_*.png" "$dest\lepi_tisse_2.png"

Write-Host "✅ 17 images copiées avec succès dans $dest" -ForegroundColor Green
