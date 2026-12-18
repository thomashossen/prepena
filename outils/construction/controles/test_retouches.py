import sys,os; sys.path.insert(0,'/home/claude/prepena/outils/construction')
os.chdir('/home/claude/prepena/outils/construction')
import cours, retouches
arbres, niv = cours.charger('/home/claude/src/ena/ENA/02_chapitres')
retouches.appliquer(arbres)
