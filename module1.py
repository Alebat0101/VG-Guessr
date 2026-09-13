# Créé par eleve, le 04/09/2026 en Python 3.7
import json
import os

DOSSIER = "MK8G"
extensions = (".jpg", ".jpeg", ".png", ".webp")

photos = []
id_photo = 1

for fichier in sorted(os.listdir(DOSSIER)):

  chemin_fichier = os.path.join(DOSSIER, fichier)

  if not os.path.isfile(chemin_fichier):
    continue

  if not fichier.lower().endswith(extensions):
    continue

  # Extraction explicite du nom et de l'extension
  nom, ext = os.path.splitext(fichier)

  morceaux = nom.split(" - ")

  if len(morceaux) < 3:
    print(f"Ignoré : {fichier}")
    continue

  # On extrait les éléments précis avec les indices et .strip()
  coupe = morceaux[0].strip()
  circuit = morceaux[1].strip()

  photos.append({
      "id": id_photo,
      "image": f"{DOSSIER}/{fichier}",
      "coupe": coupe,
      "circuit": circuit,
      "x": 0,
      "y": 0,
  })

  id_photo += 1

with open("photos-mk8.js", "w", encoding="utf-8") as f:
  f.write("const photos = ")
  json.dump(photos, f, indent=4, ensure_ascii=False)
  f.write(";")

print(f"{len(photos)} photos enregistrées.")