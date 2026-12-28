# POR-B, relevé commencé le 27/12/2026 (tâche de nuit) : les sièges européens portugais

Relevé sur les quarante-neuf pages d'édition de la Wikipédia anglaise (European Cup puis Champions League,
Cup Winners' Cup, UEFA Cup puis Europa League), par le drapeau POR des tableaux de participants et de matchs,
et par le motif entre parenthèses (rang, CW, CR, IC, CL Q3…). Pour 1991, 1992 et 1993, les tableaux de
participants ne donnent pas le rang : ordre pris aux classements finaux de la Primeira Divisão de la saison
d'avant (1990-91 : BEN, POR, SCP, BOA, SAL ; 1991-92 : POR, BEN, BOA, SCP, VGU ; 1992-93 : POR, BEN, SCP, BOA, MAR).

Mêmes règles que SIEGES_ESP : l'année de DÉBUT de la saison ; listes disjointes (un club reversé de la C1 en
Coupe UEFA n'est listé qu'en C1 : Porto 2000, Boavista 2002, Benfica 2003, 2004 et 2006, Sporting 2002, 2005,
2007 et 2009, Benfica 2007, Vitória de Guimarães 2008) ; le classement d'abord, puis la coupe (CW ou CR),
puis l'Intertoto (IC).

Écrit dans index.html le 28/12/2026 (v4.01, POR-B fini : voir « LE CADRE PORTUGAIS » dans championnat/CLAUDE.md).

```
const SIEGES_POR={
  1990:{C1:["FCP"],             C2:["EAM"], C3:["BEN","SPO","VGU"]},
  1991:{C1:["BEN"],             C2:["FCP"], C3:["SPO","BOA","SGS"]},
  1992:{C1:["FCP"],             C2:["BOA"], C3:["BEN","SPO","VGU"]},
  1993:{C1:["FCP"],             C2:["BEN"], C3:["SPO","BOA","MRT"]},
  1994:{C1:["BEN"],             C2:["FCP"], C3:["SPO","BOA","MRT"]},
  1995:{C1:["FCP"],             C2:["SPO"], C3:["BEN","VGU","FAR"]},
  1996:{C1:["FCP"],             C2:["BEN"], C3:["SPO","BOA","VGU"]},
  1997:{C1:["FCP","SPO"],       C2:["BOA"], C3:["BEN","BRG","VGU"]},
  1998:{C1:["FCP","BEN"],       C2:["BRG"], C3:["VGU","SPO","MRT"]},
  1999:{C1:["FCP","BOA"],       C2:[],      C3:["BEN","SPO","VSE","BEM"]},
  2000:{C1:["SPO","FCP"],       C2:[],      C3:["BEN","BOA"]},
  2001:{C1:["BOA","FCP"],       C2:[],      C3:["SPO","MRT"]},
  2002:{C1:["SPO","BOA"],       C2:[],      C3:["FCP","LXS"]},
  2003:{C1:["FCP","BEN"],       C2:[],      C3:["SPO","ULE"]},
  2004:{C1:["FCP","BEN"],       C2:[],      C3:["SPO","NAC","BRG","MRT"]},
  2005:{C1:["BEN","FCP","SPO"], C2:[],      C3:["BRG","VGU","VSE"]},
  2006:{C1:["FCP","SPO","BEN"], C2:[],      C3:["BRG","NAC","VSE"]},
  2007:{C1:["FCP","SPO","BEN"], C2:[],      C3:["BRG","BEL","PAC","ULE"]},
  2008:{C1:["FCP","SPO","VGU"], C2:[],      C3:["BEN","MRT","VSE","BRG"]},
  2009:{C1:["FCP","SPO"],       C2:[],      C3:["BEN","NAC","BRG","PAC"]},
};
```

Faits à retenir : Estrela da Amadora en Coupe des Coupes 1990-91 (vainqueur de la Taça 1990) ; Braga joue la
dernière Coupe des Coupes (1998-99), finaliste de la Taça derrière Porto, vainqueur du doublé ; Leixões en Coupe
UEFA 2002-03 depuis la troisième division (finaliste de la Taça derrière le Sporting du doublé) ; Beira-Mar en
Coupe UEFA 1999-2000 (vainqueur de la Taça 1999). La délégation va de quatre clubs (2000 à 2003) à sept (2007, 2008).

Reste à faire pour POR-B : PAYS.POR (libellés de division à vérifier : Primeira Divisão jusqu'en 1998-99 puis
Primeira Liga ; Divisão de Honra, Segunda Liga, Liga de Honra), HONNEURS_PAYS.POR (étés 1992-2024, à vérifier
sur « Portugal at the FIFA World Cup » et « Portugal at the UEFA European Championship » : le seul sacre de la
table est l'Euro 2016), NOMS_POR et PRENOMS_POR (cent quarante-deux candidats toponymiques préparés, aucun
contrôlé dans Wikidata), les petits clubs de la Taça, les deux incidents, JAMAIS_CHAMPION_POR, le harnais
harness-textes-por.cjs.
