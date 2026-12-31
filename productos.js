// [patrón sin acentos, palabra que se busca en Cookidoo, grupo]
// f = fresco, conviene gastarlo; d = despensa y congelador; b = básicos, picoteo y bebidas
const PRODUCTOS=[
[/mantequilla/,'mantequilla','f'],
[/en polvo hac|cebolla en polvo|ajo en polvo|canela|perejil|oregano|pimenton|comino|curry|laurel|especia|bicarbonato|levadura|\bsal\b|vinagre|aceite|mostaza|mayonesa|ketchup|azucar|panela|edulcorante/,'','b'],
[/salsa de soja/,'salsa de soja','b'],[/pesto/,'pesto','d'],
[/salsa de tomate|tomate frito/,'tomate frito','d'],[/tomate triturado/,'tomate triturado','d'],[/tomate rallado/,'tomate','f'],[/tomate|cherry/,'tomate','f'],
[/guacamole/,'guacamole','f'],[/hummus/,'hummus','f'],
[/chocolate|cacao/,'chocolate','d'],[/mermelada/,'mermelada','d'],[/miel/,'miel','b'],
[/almendra/,'almendra','d'],[/nuez|nueces/,'nueces','d'],[/anacardo/,'anacardos','d'],[/pistacho/,'pistachos','d'],[/avellana/,'avellanas','d'],[/datil/,'dátiles','d'],
[/cocktail|combinado fruto|encurtido|aceituna|patatas fritas|snack/,'','b'],
[/cerveza|vino|refresco|\bagua\b|zumo|cafe|infusion/,'','b'],
[/gnocchi|noqui/,'ñoquis','d'],[/girasoles|ravioli|tortellini|rellen[oa]/,'pasta rellena','d'],[/tagliatelle|tallarin/,'tagliatelle','d'],[/lasana/,'lasaña','d'],[/fideo/,'fideos','d'],[/pajaritas|macarron|espagueti|helices|pasta/,'pasta','d'],
[/arroz/,'arroz','d'],[/quinoa/,'quinoa','d'],[/cuscus/,'cuscús','d'],[/garbanzo/,'garbanzos','d'],[/lenteja/,'lentejas','d'],[/alubia|judia blanca/,'alubias','d'],
[/pechuguita|jamon cocido|pavo lonchas/,'jamón cocido','f'],[/pollo|pechuga/,'pollo','f'],[/pavo/,'pavo','f'],[/ternera|vacuno/,'ternera','f'],[/lomo|cerdo|solomillo|costilla/,'cerdo','f'],[/carne picada|burger|hamburguesa/,'carne picada','f'],
[/taquitos|jamon/,'jamón serrano','f'],[/bacon|beicon|panceta/,'bacon','f'],[/chorizo/,'chorizo','f'],[/salchicha/,'salchichas','f'],
[/salmon/,'salmón','f'],[/merluza/,'merluza','f'],[/bacalao/,'bacalao','f'],[/gamba|langostino/,'gambas','f'],[/calamar|sepia/,'calamares','f'],[/mejillon/,'mejillones','d'],[/atun/,'atún','d'],[/sardina/,'sardinas','d'],
[/mascarpone/,'mascarpone','f'],[/gorgonzola|queso azul|roquefort/,'gorgonzola','f'],[/mozz?arella/,'mozzarella','f'],[/feta/,'queso feta','f'],[/provolone/,'provolone','f'],[/rulo|cabra/,'queso de cabra','f'],[/grana|parmesano/,'parmesano','f'],[/ricota|requeson/,'ricotta','f'],[/queso (crema|untar)/,'queso crema','f'],[/queso/,'queso','f'],
[/\bnata\b/,'nata','f'],[/yogur/,'yogur','f'],[/leche de coco/,'leche de coco','d'],[/leche|bebida lactea/,'leche','f'],[/huevo/,'huevos','f'],
[/seta|champinon/,'setas','d'],[/alcachofa/,'alcachofas','d'],[/ajo\b/,'ajo','d'],[/cebolla/,'cebolla','d'],[/esparrago/,'espárragos','d'],[/maiz/,'maíz','d'],[/patata/,'patatas','d'],[/guisante/,'guisantes','d'],[/melocoton/,'melocotón en almíbar','d'],
[/endibia/,'endibias','f'],[/espinaca/,'espinacas','f'],[/canonigo|rucula|ensalada|lechuga|brotes/,'ensalada','f'],[/brocoli/,'brócoli','f'],[/coliflor/,'coliflor','f'],[/pimiento/,'pimiento','f'],[/calabacin/,'calabacín','f'],[/calabaza/,'calabaza','f'],[/berenjena/,'berenjena','f'],[/zanahoria/,'zanahoria','f'],[/puerro/,'puerro','f'],[/pepino/,'pepino','f'],[/judia/,'judías verdes','f'],[/apio/,'apio','f'],[/remolacha/,'remolacha','f'],[/boniato/,'boniato','f'],
[/aguacate/,'aguacate','f'],[/pina/,'piña','f'],[/platano/,'plátano','f'],[/manzana/,'manzana','f'],[/pera\b/,'pera','f'],[/fresa/,'fresas','f'],[/limon/,'limón','f'],[/naranja/,'naranja','f'],[/mango/,'mango','f'],[/arandano/,'arándanos','f'],
[/masa.*pizza/,'masa de pizza','f'],[/hojaldre/,'hojaldre','f'],[/harina/,'harina','d'],[/\bpan(es)?\b|mollete|medias noches|tostada/,'pan','d'],[/tofu/,'tofu','f']
];
const CARNES=['pollo','pavo','ternera','cerdo','carne picada','jamón serrano','bacon','salmón','merluza','bacalao','gambas','huevos','atún','garbanzos','lentejas','tofu'];
const VERDES=['brócoli','espinacas','setas','alcachofas','calabacín','pimiento','tomate','espárragos','coliflor','calabaza','berenjena','zanahoria','puerro','patatas','endibias','aguacate'];
const llano=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function clasifica(nombre){
  const n=llano(nombre),p=PRODUCTOS.find(x=>x[0].test(n));
  return{busca:p?.[1]||n.replace(/[^a-z ]/g,' ').trim().split(/\s+/).slice(0,2).join(' '),grupo:p?p[2]:'d'};
}
