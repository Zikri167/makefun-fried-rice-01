import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = `Golden Wok-Hei Fried Rice serves 2
400g cold rice.Sauce:2T kecap manis,1T light soy,1t fish sauce,1t oyster sauce,1/2t white pepper.
150g shrimp,100g chicken thigh 1cm,marinate 10min:1t soy+pepper.80g peas,60g carrot diced,4 scallions split.
2 eggs beaten;1 salted yolk mashed.4 garlic,3 shallots,2 red chillies minced,1t toasted shrimp paste,2T oil,1t sesame oil.
1 Loosen rice,rub yolk till gold
2 High,smoking:shrimp+chicken 90s,out;med-high egg 20s,out.
3 High:shallot/whites/chilli/paste 30s,garlic 15s;rice,press 60s,toss 1min;sauce on wok wall,caramelise,toss 45s glossy.
4 High:peas/carrot 1min;meat/egg in 30s;greens,sesame,salt
5 Serve:2T crisp shallots+lime:smoky-sweet gold grains,juicy shrimp.
Variations:A Cantonese 80g lap cheong,more peas;no paste/kecap,light soy,more pepper.B Kimchi 150g squeezed,1T gochujang in sauce,sesame;no kecap.
Tips:Separate:cold coated rice,big wok.Smoky:smoking wok,sauce on wall,60s press.Never soggy:dry food,scant sauce,high heat,no lid,eat now.
`;

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
