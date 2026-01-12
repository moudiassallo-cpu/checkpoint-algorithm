Variables:
    longueur← 0
mots← 1
voyelles← 0
c← caractère

Début
Lire c
Tant que c≠ '.'
longueur← longueur + 1

Si c = ' '
alors
mots← mots + 1
FinSi

Si c∈ {
    'a',
    'e',
    'i',
    'o',
    'u',
    'y',
    'A',
    'E',
    'I',
    'O',
    'U',
    'Y'
}
alors
voyelles← voyelles + 1
FinSi

Lire c
FinTantQue

longueur← longueur + 1

Afficher "Longueur :", longueur
Afficher "Nombre de mots :", mots
Afficher "Nombre de voyelles :", voyelles
Fin