// Ideas de platos: "Nombre: ingredientes principales". "a/b" = vale cualquiera de los dos.
// Solo son nombres e ingredientes principales; la receta completa se abre en Cookidoo.
// Se dan por hechos agua, aceite, sal y especias.
const PLATOS={
'Cremas y sopas':`Crema de brócoli y gorgonzola: brócoli, gorgonzola, nata
Crema de brócoli: brócoli, patatas, cebolla
Crema de espinacas: espinacas, patatas, cebolla
Crema de setas: setas, cebolla, nata
Crema de espárragos: espárragos, patatas, cebolla
Crema de calabacín: calabacín, patatas, cebolla
Crema de calabaza: calabaza, cebolla, zanahoria
Crema de zanahoria: zanahoria, cebolla, patatas
Vichyssoise: puerro, patatas, nata
Crema de coliflor: coliflor, cebolla, leche
Crema de maíz: maíz, cebolla, leche
Crema de alcachofas: alcachofas, patatas, cebolla
Crema de tomate: tomate/tomate triturado, cebolla, nata
Crema de garbanzos: garbanzos, cebolla, tomate triturado
Crema fría de aguacate: aguacate, yogur, limón
Gazpacho: tomate, pimiento, pepino, ajo
Salmorejo: tomate, pan, ajo, huevos
Ajoblanco: almendra, pan, ajo
Sopa de cebolla: cebolla, pan, queso
Sopa de pollo con fideos: pollo, fideos, zanahoria
Sopa de ajo: ajo, pan, huevos, jamón serrano`,
'Pasta y arroz':`Tagliatelle con salmón: tagliatelle, salmón, nata
Pasta carbonara: pasta, bacon, huevos, parmesano
Pasta con nata y bacon: pasta, nata, bacon
Pasta a la boloñesa: pasta, carne picada, tomate triturado, cebolla
Pasta con pollo y pesto: pasta, pollo, pesto
Pasta con brócoli: pasta, brócoli, ajo, parmesano
Pasta con atún y tomate: pasta, atún, tomate triturado/tomate frito
Pasta con espinacas y mascarpone: pasta, espinacas, mascarpone
Pasta con gorgonzola y nueces: pasta, gorgonzola, nueces, nata
Pasta con tomate cherry y mozzarella: pasta, tomate, mozzarella
Pasta rellena con salsa de queso: pasta rellena, nata, queso
Ñoquis con gorgonzola: ñoquis, gorgonzola, nata
Ñoquis con tomate y mozzarella: ñoquis, tomate triturado/tomate frito, mozzarella
Lasaña de carne: lasaña, carne picada, tomate triturado, leche, queso
Lasaña de espinacas: lasaña, espinacas, ricotta/mascarpone, leche, queso
Risotto de setas: arroz, setas, parmesano, cebolla
Risotto de espárragos: arroz, espárragos, parmesano, cebolla
Risotto de gorgonzola y nueces: arroz, gorgonzola, nueces
Arroz con pollo: arroz, pollo, pimiento, tomate triturado
Arroz con verduras: arroz, pimiento, alcachofas, tomate triturado
Arroz con leche: arroz, leche, azúcar
Ensalada de pasta: pasta, atún, maíz, tomate
Quinoa con verduras: quinoa, pimiento, brócoli
Cuscús con pollo y verduras: cuscús, pollo, zanahoria`,
'Carne y pollo':`Pollo al curry con leche de coco: pollo, leche de coco, cebolla
Pollo con salsa de nata y setas: pollo, nata, setas
Pollo con almendras: pollo, almendra, cebolla
Pollo a la mostaza: pollo, mostaza, nata
Pollo con salsa de queso azul: pollo, gorgonzola, nata
Pollo al chilindrón: pollo, pimiento, tomate triturado, cebolla
Pollo con salsa de soja y miel: pollo, salsa de soja, miel
Pollo al limón: pollo, limón
Pollo en pepitoria: pollo, almendra, huevos, cebolla
Rollitos de pollo con jamón y queso: pollo, jamón serrano, queso
Pechugas de pollo al vapor con brócoli: pollo, brócoli
Pollo con espinacas y mascarpone: pollo, espinacas, mascarpone
Fajitas de pollo: pollo, pimiento, cebolla
Croquetas de pollo: pollo, leche, harina, huevos
Croquetas de jamón: jamón serrano, leche, harina, huevos
Albóndigas en salsa de tomate: carne picada, tomate triturado, huevos, cebolla
Albóndigas en salsa de almendras: carne picada, almendra, huevos
Chili con carne: carne picada, alubias, tomate triturado, pimiento
Pastel de carne con patata: carne picada, patatas, queso
Ternera guisada: ternera, zanahoria, cebolla, patatas
Carrilleras o cerdo en salsa: cerdo, cebolla, vino`,
'Pescado':`Salmón al vapor con verduras: salmón, brócoli
Salmón con salsa de mostaza: salmón, mostaza, nata
Merluza en salsa verde: merluza, ajo, espárragos
Bacalao al pil pil: bacalao, ajo
Brandada de bacalao: bacalao, patatas, leche
Gambas al ajillo: gambas, ajo
Paté de atún: atún, queso crema/mascarpone
Pastel de atún: atún, huevos, tomate frito, pan
Empanada de atún: atún, harina, tomate frito, pimiento
Huevos rellenos de atún: huevos, atún, mayonesa
Ensalada de garbanzos con atún: garbanzos, atún, tomate`,
'Verdura y legumbre':`Hummus: garbanzos, limón, ajo
Garbanzos con espinacas: garbanzos, espinacas, ajo
Curry de garbanzos: garbanzos, leche de coco, tomate triturado
Falafel: garbanzos, cebolla, ajo
Lentejas con verduras: lentejas, zanahoria, cebolla
Lentejas con chorizo: lentejas, chorizo, zanahoria, cebolla
Alubias con verduras: alubias, zanahoria, cebolla
Pisto: calabacín, pimiento, tomate/tomate triturado, cebolla
Alcachofas con jamón: alcachofas, jamón serrano
Setas al ajillo con jamón: setas, ajo, jamón serrano
Champiñones rellenos de queso: setas, queso, bacon/jamón serrano
Espinacas a la crema: espinacas, nata, parmesano
Espinacas con pasas y frutos secos: espinacas, nueces/almendra, ajo
Brócoli gratinado con bechamel: brócoli, leche, harina, queso
Coliflor gratinada: coliflor, leche, harina, queso
Endibias con jamón y bechamel: endibias, jamón cocido, leche, harina
Berenjenas rellenas: berenjena, carne picada, tomate triturado, queso
Calabacines rellenos: calabacín, queso, tomate triturado
Pimientos rellenos de carne: pimiento, carne picada, tomate triturado
Pimientos rellenos de arroz: pimiento, arroz, tomate triturado
Puré de patatas: patatas, leche, mantequilla
Patatas gratinadas: patatas, nata, queso
Ensaladilla rusa: patatas, atún, huevos, mayonesa
Ensalada de queso de cabra y nueces: ensalada, queso de cabra, nueces
Ensalada griega: tomate, queso feta, pepino
Ensalada de aguacate y feta: ensalada, aguacate, queso feta
Ensalada de pollo: ensalada, pollo, parmesano, pan
Ensalada de brócoli: brócoli, zanahoria/tomate, nueces/almendra
Guacamole: aguacate, tomate, cebolla, limón`,
'Huevos, masas y pan':`Tortilla de patatas: huevos, patatas, cebolla
Tortilla de calabacín: huevos, calabacín, cebolla
Quiche lorraine: huevos, nata, bacon, queso, hojaldre/harina
Quiche de espinacas y queso de cabra: huevos, nata, espinacas, queso de cabra, hojaldre/harina
Quiche de brócoli: huevos, nata, brócoli, queso, hojaldre/harina
Quiche de setas: huevos, nata, setas, queso, hojaldre/harina
Pizza margarita: masa de pizza/harina, tomate triturado, mozzarella
Pizza cuatro quesos: masa de pizza/harina, mozzarella, gorgonzola, parmesano, queso
Pizza de jamón y setas: masa de pizza/harina, tomate triturado, mozzarella, setas, jamón cocido/jamón serrano
Pizza de pollo y bacon: masa de pizza/harina, pollo, bacon, mozzarella
Focaccia de tomate cherry: harina, levadura, tomate
Pan casero: harina, levadura
Buñuelos de queso: queso, huevos, harina
Pan de queso: queso, huevos, harina, levadura
Tostas de queso de cabra y mermelada: pan, queso de cabra, mermelada
Tostas de guacamole y huevo: pan, aguacate/guacamole, huevos
Paté de queso y nueces: queso, nueces, nata
Salsa pesto rojo: tomate, almendra/nueces, parmesano`,
'Postres y dulces':`Tiramisú: mascarpone, huevos, azúcar, café, bizcochos
Crema de mascarpone con fresas: mascarpone, azúcar, fresas
Tarta de queso: queso crema/mascarpone, huevos, nata, azúcar
Mousse de chocolate: chocolate, huevos, nata/mantequilla
Coulant de chocolate: chocolate, huevos, mantequilla, azúcar, harina
Brownie con nueces: chocolate, nueces, huevos, mantequilla, azúcar, harina
Trufas de chocolate: chocolate, nata, mantequilla
Flan de huevo: huevos, leche, azúcar
Natillas: huevos, leche, azúcar
Crema catalana: huevos, leche, azúcar, limón
Panna cotta con mermelada: nata, azúcar, mermelada, gelatina
Torrijas: pan, leche, huevos, azúcar
Budín de pan: pan, leche, huevos, azúcar
Bizcocho de yogur: yogur, huevos, harina, azúcar, levadura
Bizcocho de zanahoria: zanahoria, huevos, harina, azúcar, nueces
Bolitas energéticas de dátiles: dátiles, almendra/nueces, chocolate
Batido de piña y yogur: piña, yogur
Sorbete de piña: piña, azúcar, limón
Tarta de piña: piña, huevos, azúcar, harina
Mousse de limón: limón, nata, azúcar
Crema de chocolate y avellanas: chocolate, avellanas, leche
Tortitas: huevos, leche, harina
Crepes: huevos, leche, harina, mantequilla`};
// Un ingrediente genérico queda cubierto por otros más concretos
const VALE={'queso':['parmesano','mozzarella','provolone','queso de cabra'],'pasta':['tagliatelle'],'tagliatelle':['pasta'],'tomate triturado':['tomate'],'jamón cocido':['pavo'],'queso crema':['mascarpone'],'pan':[],'limón':[]};
// Búsqueda comprobada en Cookidoo para cada plato (su buscador exige todas las palabras)
const BUSCA={"Crema de brócoli y gorgonzola":"Crema brócoli gorgonzola",
"Crema de espinacas":"Crema espinacas",
"Crema de brócoli":"Crema brócoli",
"Crema de espárragos":"Crema espárragos",
"Crema de setas":"Crema setas",
"Crema de calabacín":"Crema calabacín",
"Crema de calabaza":"Crema calabaza",
"Vichyssoise":"Vichyssoise",
"Crema de zanahoria":"Crema zanahoria",
"Crema de coliflor":"Crema coliflor",
"Crema de alcachofas":"Crema alcachofas",
"Crema de maíz":"Crema maíz",
"Crema de garbanzos":"Crema garbanzos",
"Crema de tomate":"Crema tomate",
"Crema fría de aguacate":"Crema aguacate",
"Gazpacho":"Gazpacho",
"Salmorejo":"Salmorejo",
"Ajoblanco":"Ajoblanco",
"Sopa de cebolla":"Sopa cebolla",
"Sopa de pollo con fideos":"Sopa pollo fideos",
"Sopa de ajo":"Sopa ajo",
"Tagliatelle con salmón":"Tagliatelle salmón",
"Pasta carbonara":"Pasta carbonara",
"Pasta con nata y bacon":"Pasta nata bacon",
"Pasta a la boloñesa":"Pasta boloñesa",
"Pasta con pollo y pesto":"Pasta pollo pesto",
"Pasta con atún y tomate":"Pasta atún tomate",
"Pasta con brócoli":"Pasta brócoli",
"Pasta con espinacas y mascarpone":"Pasta espinacas mascarpone",
"Pasta con gorgonzola y nueces":"Pasta gorgonzola nueces",
"Pasta con tomate cherry y mozzarella":"Pasta tomate cherry mozzarella",
"Pasta rellena con salsa de queso":"Pasta rellena salsa queso",
"Ñoquis con tomate y mozzarella":"Ñoquis tomate",
"Lasaña de carne":"Lasaña carne",
"Lasaña de espinacas":"Lasaña espinacas",
"Ñoquis con gorgonzola":"Ñoquis gorgonzola",
"Risotto de setas":"Risotto setas",
"Risotto de espárragos":"Risotto espárragos",
"Arroz con verduras":"Arroz verduras",
"Arroz con pollo":"Arroz pollo",
"Risotto de gorgonzola y nueces":"Risotto gorgonzola",
"Arroz con leche":"Arroz leche",
"Ensalada de pasta":"Ensalada pasta",
"Quinoa con verduras":"Quinoa verduras",
"Cuscús con pollo y verduras":"Cuscús pollo verduras",
"Pollo al curry con leche de coco":"Pollo curry leche coco",
"Pollo con salsa de nata y setas":"Pollo salsa nata setas",
"Pollo con almendras":"Pollo almendras",
"Pollo a la mostaza":"Pollo mostaza",
"Pollo con salsa de queso azul":"Pollo salsa queso azul",
"Pollo al chilindrón":"Pollo chilindrón",
"Pollo con salsa de soja y miel":"Pollo salsa soja miel",
"Pollo al limón":"Pollo limón",
"Pollo en pepitoria":"Pollo pepitoria",
"Rollitos de pollo con jamón y queso":"Rollitos pollo jamón queso",
"Fajitas de pollo":"Fajitas pollo",
"Pechugas de pollo al vapor con brócoli":"Pechugas pollo",
"Croquetas de pollo":"Croquetas pollo",
"Pollo con espinacas y mascarpone":"Pollo espinacas",
"Croquetas de jamón":"Croquetas jamón",
"Albóndigas en salsa de tomate":"Albóndigas salsa tomate",
"Albóndigas en salsa de almendras":"Albóndigas salsa almendras",
"Chili con carne":"Chili carne",
"Pastel de carne con patata":"Pastel carne patata",
"Ternera guisada":"Ternera guisada",
"Carrilleras o cerdo en salsa":"Carrilleras cerdo salsa",
"Salmón al vapor con verduras":"Salmón vapor verduras",
"Salmón con salsa de mostaza":"Salmón salsa mostaza",
"Merluza en salsa verde":"Merluza salsa verde",
"Bacalao al pil pil":"Bacalao pil pil",
"Brandada de bacalao":"Brandada bacalao",
"Gambas al ajillo":"Gambas ajillo",
"Paté de atún":"Paté atún",
"Pastel de atún":"Pastel atún",
"Empanada de atún":"Empanada atún",
"Huevos rellenos de atún":"Huevos rellenos atún",
"Ensalada de garbanzos con atún":"Ensalada garbanzos atún",
"Hummus":"Hummus",
"Garbanzos con espinacas":"Garbanzos espinacas",
"Curry de garbanzos":"Curry garbanzos",
"Lentejas con verduras":"Lentejas verduras",
"Falafel":"Falafel",
"Lentejas con chorizo":"Lentejas chorizo",
"Alubias con verduras":"Alubias verduras",
"Pisto":"Pisto",
"Alcachofas con jamón":"Alcachofas jamón",
"Champiñones rellenos de queso":"Champiñones rellenos queso",
"Espinacas a la crema":"Espinacas crema",
"Setas al ajillo con jamón":"Setas ajillo",
"Espinacas con pasas y frutos secos":"Espinacas pasas",
"Coliflor gratinada":"Coliflor gratinada",
"Brócoli gratinado con bechamel":"Brócoli gratinado",
"Berenjenas rellenas":"Berenjenas rellenas",
"Endibias con jamón y bechamel":"Endibias jamón",
"Calabacines rellenos":"Calabacines rellenos",
"Pimientos rellenos de carne":"Pimientos rellenos carne",
"Pimientos rellenos de arroz":"Pimientos rellenos arroz",
"Puré de patatas":"Puré patatas",
"Patatas gratinadas":"Patatas gratinadas",
"Ensaladilla rusa":"Ensaladilla rusa",
"Ensalada de queso de cabra y nueces":"Ensalada queso cabra nueces",
"Ensalada griega":"Ensalada griega",
"Ensalada de aguacate y feta":"Ensalada aguacate feta",
"Ensalada de pollo":"Ensalada pollo",
"Ensalada de brócoli":"Ensalada brócoli",
"Guacamole":"Guacamole",
"Tortilla de patatas":"Tortilla patatas",
"Tortilla de calabacín":"Tortilla calabacín",
"Quiche lorraine":"Quiche lorraine",
"Quiche de brócoli":"Quiche brócoli",
"Quiche de setas":"Quiche setas",
"Pizza margarita":"Pizza margarita",
"Quiche de espinacas y queso de cabra":"Quiche espinacas",
"Pizza cuatro quesos":"Pizza cuatro",
"Pizza de jamón y setas":"Pizza jamón",
"Pizza de pollo y bacon":"Pizza pollo",
"Focaccia de tomate cherry":"Focaccia tomate cherry",
"Buñuelos de queso":"Buñuelos queso",
"Pan casero":"Pan",
"Pan de queso":"Pan queso",
"Paté de queso y nueces":"Paté queso nueces",
"Tostas de queso de cabra y mermelada":"Tostas queso",
"Salsa pesto rojo":"Salsa pesto rojo",
"Tiramisú":"Tiramisú",
"Tostas de guacamole y huevo":"Tostas huevo",
"Crema de mascarpone con fresas":"Crema mascarpone fresas",
"Tarta de queso":"Tarta queso",
"Mousse de chocolate":"Mousse chocolate",
"Coulant de chocolate":"Coulant chocolate",
"Brownie con nueces":"Brownie nueces",
"Trufas de chocolate":"Trufas chocolate",
"Flan de huevo":"Flan huevo",
"Natillas":"Natillas",
"Crema catalana":"Crema catalana",
"Torrijas":"Torrijas",
"Budín de pan":"Budín pan",
"Panna cotta con mermelada":"Panna cotta",
"Bizcocho de yogur":"Bizcocho yogur",
"Bizcocho de zanahoria":"Bizcocho zanahoria",
"Batido de piña y yogur":"Batido piña yogur",
"Sorbete de piña":"Sorbete piña",
"Tarta de piña":"Tarta piña",
"Bolitas energéticas de dátiles":"Bolitas dátiles",
"Mousse de limón":"Mousse limón",
"Crema de chocolate y avellanas":"Crema chocolate avellanas",
"Tortitas":"Tortitas",
"Crepes":"Crepes"};
const LISTA_PLATOS=Object.entries(PLATOS).flatMap(([tipo,t])=>t.split('\n').map(l=>{const[n,i]=l.split(': ');return{tipo,n,q:BUSCA[n]||n,ing:i.split(', ').map(x=>x.split('/'))}}));
function platosPosibles(tengo,todas){ // tengo: Set de ingredientes
  const hay=x=>tengo.has(x)||(VALE[x]||[]).some(y=>tengo.has(y));
  return LISTA_PLATOS.map(p=>({...p,usa:p.ing.filter(a=>a.some(hay)).map(a=>a.find(hay)),falta:p.ing.filter(a=>!a.some(hay)).map(a=>a[0])}))
    .filter(p=>todas||p.usa.length&&p.falta.length<=2&&p.falta.length<p.usa.length).sort((a,b)=>a.falta.length-b.falta.length||b.usa.length-a.usa.length);
}
