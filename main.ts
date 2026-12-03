import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const entry = `Shrimp-Oil Fried Rice serves 2
400g day-old rice;1 salted yolk
2T sweet soy,1T soy,1t each fish+oyster sauce,2t lime,1t sambal
150g shrimp,shells saved;100g chicken 1cm;soy+pepper 10min
80g peas;60g pickled mustard greens dry;4 scallions;2 eggs
4 garlic;3 shallots,2 chillies;4 makrut leaves;1t shrimp paste;3T oil;1t sesame;2T crispy shallots;lime
1 Off 3min:rub yolk in rice,separate
2 Med 2min:shells in oil;strain oil back to wok,discard shells
3 High:chicken 2min caramelised,shrimp 60s pink;plate
4 High:shallots,whites,chillies,paste 30s;garlic,leaves 15s;press rice 60s
5 High:sauce on wall 45s;peas,pickle 60s;rice aside,egg 30s,fold;protein 30s
6 Off 30s:greens,sesame,shallots,lime.Smoky-sweet,shrimpy,sour-crisp,golden apart.
Variations:A 80g lap cheong for protein;soy+pepper.B 150g kimchi dry,1T gochujang,no sweet soy
Tips:Separate:cold rice+yolk+roomy wok=apart.Smoky:wok smoking(water skitters),wall sauce,press crusts.Never soggy:squeeze dry,scant sauce,high heat;no lid,serve`;

writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
