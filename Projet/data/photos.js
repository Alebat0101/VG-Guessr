const photos = [
    {
        "id": 1,
        "image": "LM3G/1/1-1-Hall d'entrée(1).jpg",
        "etage": "1",
        "palier": "1",
        "piece": "Hall d'entrée",
        "x": 58.7500,
        "y": 40.1478
    },
    {
        "id": 2,
        "image": "LM3G/1/1-1-Hall d'entrée(2).jpg",
        "etage": "1",
        "palier": "1",
        "piece": "Hall d'entrée",
        "x": 19.4853,
        "y": 48.7685
    },
    {
        "id": 3,
        "image": "LM3G/1/1-1-Hall d'entrée(3).jpg",
        "etage": "1",
        "palier": "1",
        "piece": "Hall d'entrée",
        "x": 63.6765,
        "y": 28.5714
    },
    {
        "id": 4,
        "image": "LM3G/1/1-1-Hall d'entrée.jpg",
        "etage": "1",
        "palier": "1",
        "piece": "Hall d'entrée",
        "x": 44.7059,
        "y": 23.1527
    },
    {
        "id": 5,
        "image": "LM3G/10/10-2-Chambre aux trésors.jpg",
        "etage": "10",
        "palier": "2",
        "piece": "Chambre aux trésors",
        "x": 55.8224,
        "y": 13.2184
    },
    {
        "id": 6,
        "image": "LM3G/10/10-2-Chambre centrale.jpg",
        "etage": "10",
        "palier": "2",
        "piece": "Chambre centrale",
        "x": 46.0699,
        "y": 51.8883
    },
    {
        "id": 7,
        "image": "LM3G/10/10-2-Chambre de la pesée(1).jpg",
        "etage": "10",
        "palier": "2",
        "piece": "Chambre de la pesée",
        "x": 27.4381,
        "y": 70.1149
    },
    {
        "id": 8,
        "image": "LM3G/10/10-2-Chambre de la pesée.jpg",
        "etage": "10",
        "palier": "2",
        "piece": "Chambre de la pesée",
        "x": 22.7802,
        "y": 64.2036
    },
    {
        "id": 9,
        "image": "LM3G/10/10-3-Passage secret.jpg",
        "etage": "10",
        "palier": "3",
        "piece": "Passage secret",
        "x": 63.0117,
        "y": 18.1893
    },
    {
        "id": 10,
        "image": "LM3G/10/10-4-Chambre sépulcrale.jpg",
        "etage": "10",
        "palier": "4",
        "piece": "Chambre sépulcrale",
        "x": 51.9118,
        "y": 30.4527
    },
    {
        "id": 11,
        "image": "LM3G/10/10-4-Cour ensablée.jpg",
        "etage": "10",
        "palier": "4",
        "piece": "Cour ensablée",
        "x": 35.5882,
        "y": 11.1934
    },
    {
        "id": 12,
        "image": "LM3G/10/10-4-Passage secret.jpg",
        "etage": "10",
        "palier": "4",
        "piece": "Passage secret",
        "x": 61.6176,
        "y": 35.0617
    },
    {
        "id": 13,
        "image": "LM3G/10/10-4-Vestibule.jpg",
        "etage": "10",
        "palier": "4",
        "piece": "Vestibule",
        "x": 49.2647,
        "y": 92.6749
    },
    {
        "id": 14,
        "image": "LM3G/11/11-1-Buanderie.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Buanderie",
        "x": 64.5221,
        "y": 59.7291
    },
    {
        "id": 15,
        "image": "LM3G/11/11-1-Chambre de la suspension.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Chambre de la suspension",
        "x": 31.8750,
        "y": 35.5911
    },
    {
        "id": 16,
        "image": "LM3G/11/11-1-Chambre du dresseur.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Chambre du dresseur",
        "x": 44.9632,
        "y": 10.7143
    },
    {
        "id": 17,
        "image": "LM3G/11/11-1-Chambre trompe-l'oeil.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Chambre trompe-l'oeil",
        "x": 70.2574,
        "y": 33.3744
    },
    {
        "id": 18,
        "image": "LM3G/11/11-1-Couloir(1).jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Couloir",
        "x": 84.3750,
        "y": 51.3547
    },
    {
        "id": 19,
        "image": "LM3G/11/11-1-Couloir.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Couloir",
        "x": 84.5221,
        "y": 52.8325
    },
    {
        "id": 20,
        "image": "LM3G/11/11-1-Salle de bain de l'échapée.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Salle de bain de l'échapée",
        "x": 72.7574,
        "y": 46.1823
    },
    {
        "id": 21,
        "image": "LM3G/11/11-1-Salle de bain trompe-l'oeil.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Salle de bain trompe-l'oeil",
        "x": 86.8750,
        "y": 48.1527
    },
    {
        "id": 22,
        "image": "LM3G/11/11-1-Salon(1).jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Salon",
        "x": 45.8456,
        "y": 37.8079
    },
    {
        "id": 23,
        "image": "LM3G/11/11-1-Salon.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Salon",
        "x": 55.4044,
        "y": 41.2562
    },
    {
        "id": 24,
        "image": "LM3G/11/11-1-Scène.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Scène",
        "x": 74.9265,
        "y": 69.4581
    },
    {
        "id": 25,
        "image": "LM3G/11/11-1-Vestiaire.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Vestiaire",
        "x": 60.1103,
        "y": 80.6650
    },
    {
        "id": 26,
        "image": "LM3G/11/11-1-Vestibule.jpg",
        "etage": "11",
        "palier": "1",
        "piece": "Vestibule",
        "x": 54.8529,
        "y": 71.9212
    },
    {
        "id": 27,
        "image": "LM3G/12/12-1-Plage(1).jpg",
        "etage": "12",
        "palier": "1",
        "piece": "Plage",
        "x": 34.8385,
        "y": 22.2906
    },
    {
        "id": 28,
        "image": "LM3G/12/12-1-Plage.jpg",
        "etage": "12",
        "palier": "1",
        "piece": "Plage",
        "x": 56.4244,
        "y": 44.2118
    },
    {
        "id": 29,
        "image": "LM3G/12/12-1-Taverne(1).jpg",
        "etage": "12",
        "palier": "1",
        "piece": "Taverne",
        "x": 28.8179,
        "y": 61.9458
    },
    {
        "id": 30,
        "image": "LM3G/12/12-1-Taverne.jpg",
        "etage": "12",
        "palier": "1",
        "piece": "Taverne",
        "x": 43.5022,
        "y": 61.6995
    },
    {
        "id": 31,
        "image": "LM3G/12/12-1-Vestibule.jpg",
        "etage": "12",
        "palier": "1",
        "piece": "Vestibule",
        "x": 47.4670,
        "y": 93.2266
    },
    {
        "id": 32,
        "image": "LM3G/13/13-1-13e niveau - façade.jpg",
        "etage": "13",
        "palier": "1",
        "piece": "13e niveau - façade",
        "x": 13.2526,
        "y": 29.1872
    },
    {
        "id": 33,
        "image": "LM3G/13/13-1-Douches.jpg",
        "etage": "13",
        "palier": "1",
        "piece": "Douches",
        "x": 48.4949,
        "y": 45.6897
    },
    {
        "id": 34,
        "image": "LM3G/13/13-1-Piscine(1).jpg",
        "etage": "13",
        "palier": "1",
        "piece": "Piscine",
        "x": 58.7739,
        "y": 25.0000
    },
    {
        "id": 35,
        "image": "LM3G/13/13-1-Piscine(2).jpg",
        "etage": "13",
        "palier": "1",
        "piece": "Piscine",
        "x": 57.7460,
        "y": 42.7340
    },
    {
        "id": 36,
        "image": "LM3G/13/13-1-Piscine.jpg",
        "etage": "13",
        "palier": "1",
        "piece": "Piscine",
        "x": 52.0191,
        "y": 43.9655
    },
    {
        "id": 37,
        "image": "LM3G/13/13-1-Salle de cardio.jpg",
        "etage": "13",
        "palier": "1",
        "piece": "Salle de cardio",
        "x": 11.4905,
        "y": 32.6355
    },
    {
        "id": 38,
        "image": "LM3G/13/13-1-Salle de musculation.jpg",
        "etage": "13",
        "palier": "1",
        "piece": "Salle de musculation",
        "x": 30.8737,
        "y": 79.9261
    },
    {
        "id": 39,
        "image": "LM3G/13/13-1-Vestiaire.jpg",
        "etage": "13",
        "palier": "1",
        "piece": "Vestiaire",
        "x": 59.0675,
        "y": 67.3645
    },
    {
        "id": 40,
        "image": "LM3G/14/14-1-Vestibule(1).jpg",
        "etage": "14",
        "palier": "1",
        "piece": "Vestibule",
        "x": 57.0117,
        "y": 60.7143
    },
    {
        "id": 41,
        "image": "LM3G/14/14-1-Vestibule.jpg",
        "etage": "14",
        "palier": "1",
        "piece": "Vestibule",
        "x": 73.7518,
        "y": 43.4729
    },
    {
        "id": 42,
        "image": "LM3G/14/14-2-Piste de danse(1).jpg",
        "etage": "14",
        "palier": "2",
        "piece": "Piste de danse",
        "x": 82.8561,
        "y": 17.1182
    },
    {
        "id": 43,
        "image": "LM3G/14/14-2-Piste de danse.jpg",
        "etage": "14",
        "palier": "2",
        "piece": "Piste de danse",
        "x": 68.3186,
        "y": 5.0493
    },
    {
        "id": 44,
        "image": "LM3G/14/14-2-Vestibule(1).jpg",
        "etage": "14",
        "palier": "2",
        "piece": "Vestibule",
        "x": 48.7885,
        "y": 90.2709
    },
    {
        "id": 45,
        "image": "LM3G/14/14-2-Vestibule(2).jpg",
        "etage": "14",
        "palier": "2",
        "piece": "Vestibule",
        "x": 57.5991,
        "y": 62.9310
    },
    {
        "id": 46,
        "image": "LM3G/14/14-2-Vestibule(3).jpg",
        "etage": "14",
        "palier": "2",
        "piece": "Vestibule",
        "x": 62.4449,
        "y": 77.4631
    },
    {
        "id": 47,
        "image": "LM3G/14/14-2-Vestibule(4).jpg",
        "etage": "14",
        "palier": "2",
        "piece": "Vestibule",
        "x": 72.7239,
        "y": 94.9507
    },
    {
        "id": 48,
        "image": "LM3G/14/14-2-Vestibule.jpg",
        "etage": "14",
        "palier": "2",
        "piece": "Vestibule",
        "x": 68.3186,
        "y": 86.0837
    },
    {
        "id": 49,
        "image": "LM3G/15/15-1-Bibliothèque(1).jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Bibliothèque",
        "x": 32.3421,
        "y": 65.3941
    },
    {
        "id": 50,
        "image": "LM3G/15/15-1-Bibliothèque(2).jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Bibliothèque",
        "x": 35.1322,
        "y": 70.3202
    },
    {
        "id": 51,
        "image": "LM3G/15/15-1-Bibliothèque.jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Bibliothèque",
        "x": 29.2584,
        "y": 71.5517
    },
    {
        "id": 52,
        "image": "LM3G/15/15-1-Chambre maîtresse.jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Chambre maîtresse",
        "x": 34.1043,
        "y": 36.3300
    },
    {
        "id": 53,
        "image": "LM3G/15/15-1-Couloir(1).jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Couloir",
        "x": 43.2085,
        "y": 33.1281
    },
    {
        "id": 54,
        "image": "LM3G/15/15-1-Couloir.jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Couloir",
        "x": 26.6153,
        "y": 61.6995
    },
    {
        "id": 55,
        "image": "LM3G/15/15-1-Salle de bain maîtresse.jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Salle de bain maîtresse",
        "x": 45.8517,
        "y": 45.9360
    },
    {
        "id": 56,
        "image": "LM3G/15/15-1-Salle de dessin(1).jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Salle de dessin",
        "x": 42.9148,
        "y": 70.0739
    },
    {
        "id": 57,
        "image": "LM3G/15/15-1-Salle de dessin(2).jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Salle de dessin",
        "x": 45.2643,
        "y": 69.8276
    },
    {
        "id": 58,
        "image": "LM3G/15/15-1-Salle de dessin.jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Salle de dessin",
        "x": 42.7680,
        "y": 72.7833
    },
    {
        "id": 59,
        "image": "LM3G/15/15-1-Salle de surveillance.jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Salle de surveillance",
        "x": 35.7195,
        "y": 6.0345
    },
    {
        "id": 60,
        "image": "LM3G/15/15-1-Salon(1).jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Salon",
        "x": 45.1175,
        "y": 95.6897
    },
    {
        "id": 61,
        "image": "LM3G/15/15-1-Salon(2).jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Salon",
        "x": 43.7959,
        "y": 82.3892
    },
    {
        "id": 62,
        "image": "LM3G/15/15-1-Salon.jpg",
        "etage": "15",
        "palier": "1",
        "piece": "Salon",
        "x": 31.1674,
        "y": 91.7488
    },
    {
        "id": 63,
        "image": "LM3G/2/2-2-Couloir(1).jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Couloir",
        "x": 43.4926,
        "y": 33.9506
    },
    {
        "id": 64,
        "image": "LM3G/2/2-2-Couloir.jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Couloir",
        "x": 54.2279,
        "y": 45.0617
    },
    {
        "id": 65,
        "image": "LM3G/2/2-2-Cuisine.jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Cuisine",
        "x": 64.6691,
        "y": 9.0123
    },
    {
        "id": 66,
        "image": "LM3G/2/2-2-Hall d'entrée(1).jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Hall d'entrée",
        "x": 30.6985,
        "y": 98.1481
    },
    {
        "id": 67,
        "image": "LM3G/2/2-2-Hall d'entrée.jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Hall d'entrée",
        "x": 30.6985,
        "y": 89.5062
    },
    {
        "id": 68,
        "image": "LM3G/2/2-2-Remise(1).jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Remise",
        "x": 25.4044,
        "y": 42.3457
    },
    {
        "id": 69,
        "image": "LM3G/2/2-2-Remise.jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Remise",
        "x": 22.7574,
        "y": 42.3457
    },
    {
        "id": 70,
        "image": "LM3G/2/2-2-Restaurant(1).jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Restaurant",
        "x": 45.6985,
        "y": 19.1358
    },
    {
        "id": 71,
        "image": "LM3G/2/2-2-Restaurant.jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Restaurant",
        "x": 44.0809,
        "y": 23.0864
    },
    {
        "id": 72,
        "image": "LM3G/2/2-2-Salle de bal(1).jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Salle de bal",
        "x": 29.5681,
        "y": 69.5034
    },
    {
        "id": 73,
        "image": "LM3G/2/2-2-Salle de bal.jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Salle de bal",
        "x": 34.0809,
        "y": 51.2346
    },
    {
        "id": 74,
        "image": "LM3G/2/2-2-Salle de jeux(1).jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Salle de jeux",
        "x": 49.0809,
        "y": 51.9753
    },
    {
        "id": 75,
        "image": "LM3G/2/2-2-Salle de jeux(2).jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Salle de jeux",
        "x": 51.5809,
        "y": 51.3242
    },
    {
        "id": 76,
        "image": "LM3G/2/2-2-Salle de jeux.jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Salle de jeux",
        "x": 52.9044,
        "y": 59.8765
    },
    {
        "id": 77,
        "image": "LM3G/2/2-2-Toilettes.jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Toilettes",
        "x": 57.7574,
        "y": 33.9506
    },
    {
        "id": 78,
        "image": "LM3G/2/2-2-Vestiaires(1).jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Vestiaires",
        "x": 33.1985,
        "y": 42.5926
    },
    {
        "id": 79,
        "image": "LM3G/2/2-2-Vestiaires.jpg",
        "etage": "2",
        "palier": "2",
        "piece": "Vestiaires",
        "x": 36.5809,
        "y": 40.8642
    },
    {
        "id": 80,
        "image": "LM3G/3/3-1-Boutique de vêtements(1).jpg",
        "etage": "3",
        "palier": "1",
        "piece": "Boutique de vêtements",
        "x": 34.8162,
        "y": 52.9630
    },
    {
        "id": 81,
        "image": "LM3G/3/3-1-Boutique de vêtements.jpg",
        "etage": "3",
        "palier": "1",
        "piece": "Boutique de vêtements",
        "x": 50.8456,
        "y": 51.7284
    },
    {
        "id": 82,
        "image": "LM3G/3/3-1-Coiffeur.jpg",
        "etage": "3",
        "palier": "1",
        "piece": "Coiffeur",
        "x": 25.9926,
        "y": 47.7778
    },
    {
        "id": 83,
        "image": "LM3G/3/3-1-Toilettes.jpg",
        "etage": "3",
        "palier": "1",
        "piece": "Toilettes",
        "x": 72.1691,
        "y": 62.2461
    },
    {
        "id": 84,
        "image": "LM3G/3/3-1-Vestibule.jpg",
        "etage": "3",
        "palier": "1",
        "piece": "Vestibule",
        "x": 88.6397,
        "y": 72.2222
    },
    {
        "id": 85,
        "image": "LM3G/3/3-2-Boutique d'accessoires.jpg",
        "etage": "3",
        "palier": "2",
        "piece": "Boutique d'accessoires",
        "x": 30.9926,
        "y": 23.8272
    },
    {
        "id": 86,
        "image": "LM3G/3/3-2-Boutique de souvenirs.jpg",
        "etage": "3",
        "palier": "2",
        "piece": "Boutique de souvenirs",
        "x": 52.3162,
        "y": 24.5679
    },
    {
        "id": 87,
        "image": "LM3G/3/3-2-Bureau de la sécurité.jpg",
        "etage": "3",
        "palier": "2",
        "piece": "Bureau de la sécurité",
        "x": 60.5515,
        "y": 38.8889
    },
    {
        "id": 88,
        "image": "LM3G/3/3-2-Café.jpg",
        "etage": "3",
        "palier": "2",
        "piece": "Café",
        "x": 34.2279,
        "y": 22.8395
    },
    {
        "id": 89,
        "image": "LM3G/3/3-2-Hall 2.jpg",
        "etage": "3",
        "palier": "2",
        "piece": "Hall 2",
        "x": 27.4632,
        "y": 36.4198
    },
    {
        "id": 90,
        "image": "LM3G/3/3-2-Vestibule.jpg",
        "etage": "3",
        "palier": "2",
        "piece": "Vestibule",
        "x": 69.9632,
        "y": 70.4938
    },
    {
        "id": 91,
        "image": "LM3G/4/4-1-Auditorium.jpg",
        "etage": "4",
        "palier": "1",
        "piece": "Auditorium",
        "x": 47.3162,
        "y": 0
    },
    {
        "id": 92,
        "image": "LM3G/4/4-1-Loge.jpg",
        "etage": "4",
        "palier": "1",
        "piece": "Loge",
        "x": 27.0221,
        "y": 24.7537
    },
    {
        "id": 93,
        "image": "LM3G/4/4-1-Souvenirs(1).jpg",
        "etage": "4",
        "palier": "1",
        "piece": "Souvenirs",
        "x": 66.8750,
        "y": 76.4778
    },
    {
        "id": 94,
        "image": "LM3G/4/4-1-Souvenirs.jpg",
        "etage": "4",
        "palier": "1",
        "piece": "Souvenirs",
        "x": 75.2574,
        "y": 76.7241
    },
    {
        "id": 95,
        "image": "LM3G/4/4-1-Toilettes femmes.jpg",
        "etage": "4",
        "palier": "1",
        "piece": "Toilettes femmes",
        "x": 39.2279,
        "y": 80.6650
    },
    {
        "id": 96,
        "image": "LM3G/4/4-1-Vestibule(1).jpg",
        "etage": "4",
        "palier": "1",
        "piece": "Vestibule",
        "x": 75.2574,
        "y": 87.3153
    },
    {
        "id": 97,
        "image": "LM3G/4/4-1-Vestibule.jpg",
        "etage": "4",
        "palier": "1",
        "piece": "Vestibule",
        "x": 33.3456,
        "y": 92.2414
    },
    {
        "id": 98,
        "image": "LM3G/5/5-1-5e niveau - façade(1).jpg",
        "etage": "5",
        "palier": "1",
        "piece": "5e niveau - façade",
        "x": 56.1397,
        "y": 47.2840
    },
    {
        "id": 99,
        "image": "LM3G/5/5-1-5e niveau - façade.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "5e niveau - façade",
        "x": 56.1397,
        "y": 73.9506
    },
    {
        "id": 100,
        "image": "LM3G/5/5-1-Ascenseur.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Ascenseur",
        "x": 43.4926,
        "y": 53.4568
    },
    {
        "id": 101,
        "image": "LM3G/5/5-1-Balcon 501.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Balcon 501",
        "x": 41.7279,
        "y": 50.2469
    },
    {
        "id": 102,
        "image": "LM3G/5/5-1-Balcon 508.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Balcon 508",
        "x": 87.9044,
        "y": 17.9012
    },
    {
        "id": 103,
        "image": "LM3G/5/5-1-Buanderie.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Buanderie",
        "x": 57.1691,
        "y": 51.7284
    },
    {
        "id": 104,
        "image": "LM3G/5/5-1-Chambre 501.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Chambre 501",
        "x": 36.2868,
        "y": 52.4691
    },
    {
        "id": 105,
        "image": "LM3G/5/5-1-Chambre 502.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Chambre 502",
        "x": 25.2574,
        "y": 50.2469
    },
    {
        "id": 106,
        "image": "LM3G/5/5-1-Chambre 505.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Chambre 505",
        "x": 54.3750,
        "y": 15.1852
    },
    {
        "id": 107,
        "image": "LM3G/5/5-1-Couloir(2).jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Couloir",
        "x": 67.4632,
        "y": 38.3951
    },
    {
        "id": 108,
        "image": "LM3G/5/5-1-Couloir.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Couloir",
        "x": 13.6397,
        "y": 68.7654
    },
    {
        "id": 109,
        "image": "LM3G/5/5-1-Salle de bain 502.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Salle de bain 502",
        "x": 16.7279,
        "y": 63.0864
    },
    {
        "id": 110,
        "image": "LM3G/5/5-1-Salle de bain 504.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Salle de bain 504",
        "x": 44.3750,
        "y": 33.2099
    },
    {
        "id": 111,
        "image": "LM3G/5/5-1-Salle de bain 507(1).jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Salle de bain 507",
        "x": 80.5515,
        "y": 31.4815
    },
    {
        "id": 112,
        "image": "LM3G/5/5-1-Salle de bain 507.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Salle de bain 507",
        "x": 81.1397,
        "y": 27.0370
    },
    {
        "id": 113,
        "image": "LM3G/5/5-1-Salle de bain 508.jpg",
        "etage": "5",
        "palier": "1",
        "piece": "Salle de bain 508",
        "x": 94.2279,
        "y": 29.7531
    },
    {
        "id": 114,
        "image": "LM3G/6/6-1-Arène.jpg",
        "etage": "6",
        "palier": "1",
        "piece": "Arène",
        "x": 58.7868,
        "y": 11.4815
    },
    {
        "id": 115,
        "image": "LM3G/6/6-1-Salle de la roue à aubes.jpg",
        "etage": "6",
        "palier": "1",
        "piece": "Salle de la roue à aubes",
        "x": 75.4044,
        "y": 72.9630
    },
    {
        "id": 116,
        "image": "LM3G/6/6-1-Salle du pont.jpg",
        "etage": "6",
        "palier": "1",
        "piece": "Salle du pont",
        "x": 32.9044,
        "y": 64.0741
    },
    {
        "id": 117,
        "image": "LM3G/6/6-1-Salle du trésor.jpg",
        "etage": "6",
        "palier": "1",
        "piece": "Salle du trésor",
        "x": 42.3162,
        "y": 10.7407
    },
    {
        "id": 118,
        "image": "LM3G/6/6-2-Antichambre.jpg",
        "etage": "6",
        "palier": "2",
        "piece": "Antichambre",
        "x": 61.7279,
        "y": 41.6049
    },
    {
        "id": 119,
        "image": "LM3G/6/6-2-Cave.jpg",
        "etage": "6",
        "palier": "2",
        "piece": "Cave",
        "x": 55.4044,
        "y": 27.5309
    },
    {
        "id": 120,
        "image": "LM3G/6/6-2-Escalier.jpg",
        "etage": "6",
        "palier": "2",
        "piece": "Escalier",
        "x": 35.8456,
        "y": 30.7407
    },
    {
        "id": 121,
        "image": "LM3G/6/6-3-Armurerie.jpg",
        "etage": "6",
        "palier": "3",
        "piece": "Armurerie",
        "x": 46.1397,
        "y": 36.1728
    },
    {
        "id": 122,
        "image": "LM3G/6/6-3-Balcon.jpg",
        "etage": "6",
        "palier": "3",
        "piece": "Balcon",
        "x": 69.9632,
        "y": 13.4568
    },
    {
        "id": 123,
        "image": "LM3G/6/6-3-Couloir aux armures.jpg",
        "etage": "6",
        "palier": "3",
        "piece": "Couloir aux armures",
        "x": 53.1985,
        "y": 54.4444
    },
    {
        "id": 124,
        "image": "LM3G/6/6-3-Grande porte.jpg",
        "etage": "6",
        "palier": "3",
        "piece": "Grande porte",
        "x": 65.6985,
        "y": 91.2346
    },
    {
        "id": 125,
        "image": "LM3G/7/7-1-Vestibule.jpg",
        "etage": "7",
        "palier": "1",
        "piece": "Vestibule",
        "x": 41.4338,
        "y": 54.6914
    },
    {
        "id": 126,
        "image": "LM3G/7/7-2-Salle de bain florale.jpg",
        "etage": "7",
        "palier": "2",
        "piece": "Salle de bain florale",
        "x": 63.4926,
        "y": 22.0988
    },
    {
        "id": 127,
        "image": "LM3G/7/7-3-Chambre noueuse.jpg",
        "etage": "7",
        "palier": "3",
        "piece": "Chambre noueuse",
        "x": 93.0515,
        "y": 45.5556
    },
    {
        "id": 128,
        "image": "LM3G/7/7-3-Salle de bain noueuse.jpg",
        "etage": "7",
        "palier": "3",
        "piece": "Salle de bain noueuse",
        "x": 74.0809,
        "y": 35.6790
    },
    {
        "id": 129,
        "image": "LM3G/7/7-3-Salle de bain épineuse.jpg",
        "etage": "7",
        "palier": "3",
        "piece": "Salle de bain épineuse",
        "x": 27.4632,
        "y": 13.4568
    },
    {
        "id": 130,
        "image": "LM3G/7/7-4-Atrium(1).jpg",
        "etage": "7",
        "palier": "4",
        "piece": "Atrium",
        "x": 69.5221,
        "y": 16.9136
    },
    {
        "id": 131,
        "image": "LM3G/7/7-4-Atrium.jpg",
        "etage": "7",
        "palier": "4",
        "piece": "Atrium",
        "x": 50.4044,
        "y": 11.7284
    },
    {
        "id": 132,
        "image": "LM3G/7/7-4-Suite fongique(1).jpg",
        "etage": "7",
        "palier": "4",
        "piece": "Suite fongique",
        "x": 15.1103,
        "y": 63.0864
    },
    {
        "id": 133,
        "image": "LM3G/7/7-4-Suite fongique.jpg",
        "etage": "7",
        "palier": "4",
        "piece": "Suite fongique",
        "x": 15.1103,
        "y": 64.5679
    },
    {
        "id": 134,
        "image": "LM3G/8/8-1-Coulisses(1).jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Coulisses",
        "x": 57.3162,
        "y": 38.8889
    },
    {
        "id": 135,
        "image": "LM3G/8/8-1-Coulisses.jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Coulisses",
        "x": 64.8162,
        "y": 46.2963
    },
    {
        "id": 136,
        "image": "LM3G/8/8-1-Plateau 2(1).jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Plateau 2",
        "x": 74.0809,
        "y": 22.0988
    },
    {
        "id": 137,
        "image": "LM3G/8/8-1-Plateau 2.jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Plateau 2",
        "x": 73.0515,
        "y": 20.3704
    },
    {
        "id": 138,
        "image": "LM3G/8/8-1-Plateau 3(1).jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Plateau 3",
        "x": 40.1103,
        "y": 25.0617
    },
    {
        "id": 139,
        "image": "LM3G/8/8-1-Plateau 3.jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Plateau 3",
        "x": 44.2279,
        "y": 21.1111
    },
    {
        "id": 140,
        "image": "LM3G/8/8-1-Plateau 4.jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Plateau 4",
        "x": 43.4926,
        "y": 47.0370
    },
    {
        "id": 141,
        "image": "LM3G/8/8-1-Plateau 5.jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Plateau 5",
        "x": 54.5221,
        "y": 24.0741
    },
    {
        "id": 142,
        "image": "LM3G/8/8-1-Salle de montage.jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Salle de montage",
        "x": 64.2279,
        "y": 55.4321
    },
    {
        "id": 143,
        "image": "LM3G/8/8-1-Vestibule.jpg",
        "etage": "8",
        "palier": "1",
        "piece": "Vestibule",
        "x": 52.9044,
        "y": 86.0494
    },
    {
        "id": 144,
        "image": "LM3G/9/9-1-Salle d'exposition.jpg",
        "etage": "9",
        "palier": "1",
        "piece": "Salle d'exposition",
        "x": 30.8456,
        "y": 6.0494
    },
    {
        "id": 145,
        "image": "LM3G/9/9-1-Vestibule(1).jpg",
        "etage": "9",
        "palier": "1",
        "piece": "Vestibule",
        "x": 33.6397,
        "y": 63.8272
    },
    {
        "id": 146,
        "image": "LM3G/9/9-1-Vestibule(2).jpg",
        "etage": "9",
        "palier": "1",
        "piece": "Vestibule",
        "x": 40.1103,
        "y": 91.7284
    },
    {
        "id": 147,
        "image": "LM3G/9/9-1-Vestibule.jpg",
        "etage": "9",
        "palier": "1",
        "piece": "Vestibule",
        "x": 46.1397,
        "y": 63.8272
    },
    {
        "id": 148,
        "image": "LM3G/B1/B1-1-Ascenseur.jpg",
        "etage": "B1",
        "palier": "1",
        "piece": "Ascenseur",
        "x": 76.2868,
        "y": 35.6790
    },
    {
        "id": 149,
        "image": "LM3G/B1/B1-1-Buanderie(1).jpg",
        "etage": "B1",
        "palier": "1",
        "piece": "Buanderie",
        "x": 16.7279,
        "y": 72.2222
    },
    {
        "id": 150,
        "image": "LM3G/B1/B1-1-Buanderie.jpg",
        "etage": "B1",
        "palier": "1",
        "piece": "Buanderie",
        "x": 11.5809,
        "y": 54.4444
    },
    {
        "id": 151,
        "image": "LM3G/B1/B1-1-Couloir de service(1).jpg",
        "etage": "B1",
        "palier": "1",
        "piece": "Couloir de service",
        "x": 68.4926,
        "y": 63.8272
    },
    {
        "id": 152,
        "image": "LM3G/B1/B1-1-Couloir de service.jpg",
        "etage": "B1",
        "palier": "1",
        "piece": "Couloir de service",
        "x": 64.0809,
        "y": 63.5802
    },
    {
        "id": 153,
        "image": "LM3G/B1/B1-1-Escalier de service(1).jpg",
        "etage": "B1",
        "palier": "1",
        "piece": "Escalier de service",
        "x": 96.8750,
        "y": 62.3457
    },
    {
        "id": 154,
        "image": "LM3G/B1/B1-1-Escalier de service(2).jpg",
        "etage": "B1",
        "palier": "1",
        "piece": "Escalier de service",
        "x": 89.2279,
        "y": 57.1605
    },
    {
        "id": 155,
        "image": "LM3G/B1/B1-1-Garage(1).jpg",
        "etage": "B1",
        "palier": "1",
        "piece": "Garage",
        "x": 37.0221,
        "y": 36.1728
    },
    {
        "id": 156,
        "image": "LM3G/B1/B1-1-Garage.jpg",
        "etage": "B1",
        "palier": "1",
        "piece": "Garage",
        "x": 28.0515,
        "y": 37.6543
    },
    {
        "id": 157,
        "image": "LM3G/B2/B2-1-Système hydrolique(1).jpg",
        "etage": "B2",
        "palier": "1",
        "piece": "Système hydrolique",
        "x": 29.9927,
        "y": 67.8571
    },
    {
        "id": 158,
        "image": "LM3G/B2/B2-1-Système hydrolique.jpg",
        "etage": "B2",
        "palier": "1",
        "piece": "Système hydrolique",
        "x": 26.7621,
        "y": 46.6749
    },
    {
        "id": 159,
        "image": "LM3G/B2/B2-1-Vestibule(1).jpg",
        "etage": "B2",
        "palier": "1",
        "piece": "Vestibule",
        "x": 7.8194,
        "y": 48.6453
    },
    {
        "id": 160,
        "image": "LM3G/B2/B2-1-Vestibule(2).jpg",
        "etage": "B2",
        "palier": "1",
        "piece": "Vestibule",
        "x": 13.5463,
        "y": 60.2217
    },
    {
        "id": 161,
        "image": "LM3G/B2/B2-1-Vestibule.jpg",
        "etage": "B2",
        "palier": "1",
        "piece": "Vestibule",
        "x": 22.0631,
        "y": 67.3645
    },
    {
        "id": 162,
        "image": "LM3G/B2/B2-2-Citerne principale.jpg",
        "etage": "B2",
        "palier": "2",
        "piece": "Citerne principale",
        "x": 31.7279,
        "y": 38.8889
    },
    {
        "id": 163,
        "image": "LM3G/B2/B2-2-Entrepôt.jpg",
        "etage": "B2",
        "palier": "2",
        "piece": "Entrepôt",
        "x": 25.8456,
        "y": 78.8889
    },
    {
        "id": 164,
        "image": "LM3G/B2/B2-2-Réservoir.jpg",
        "etage": "B2",
        "palier": "2",
        "piece": "Réservoir",
        "x": 42.7574,
        "y": 56.1728
    },
    {
        "id": 165,
        "image": "LM3G/B2/B2-2-Égout A.jpg",
        "etage": "B2",
        "palier": "2",
        "piece": "Égout A",
        "x": 60.8456,
        "y": 66.2963
    },
    {
        "id": 166,
        "image": "LM3G/B2/B2-2-Égout C(1).jpg",
        "etage": "B2",
        "palier": "2",
        "piece": "Égout C",
        "x": 81.2868,
        "y": 31.7284
    },
    {
        "id": 167,
        "image": "LM3G/B2/B2-2-Égout C.jpg",
        "etage": "B2",
        "palier": "2",
        "piece": "Égout C",
        "x": 78.6397,
        "y": 30.2469
    }
];