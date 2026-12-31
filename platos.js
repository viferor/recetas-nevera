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
'Pasta y arroz':`Tagliatelle con setas y nata: tagliatelle, setas, nata
Tagliatelle con salmón: tagliatelle, salmón, nata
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
Ñoquis al pesto: ñoquis, pesto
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
Carrilleras o cerdo en salsa: cerdo, cebolla, vino
Lomo con salsa de queso: cerdo, queso, nata`,
'Pescado':`Salmón al vapor con verduras: salmón, brócoli
Salmón con salsa de mostaza: salmón, mostaza, nata
Merluza en salsa verde: merluza, ajo, espárragos
Bacalao al pil pil: bacalao, ajo
Brandada de bacalao: bacalao, patatas, leche
Gambas al ajillo: gambas, ajo
Marmitako de atún: atún, patatas, pimiento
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
Endibias al roquefort: endibias, gorgonzola, nata
Endibias con jamón y bechamel: endibias, jamón cocido, leche, harina
Berenjenas rellenas: berenjena, carne picada, tomate triturado, queso
Calabacines rellenos: calabacín, queso, tomate triturado
Pimientos rellenos de carne: pimiento, carne picada, tomate triturado
Pimientos rellenos de arroz: pimiento, arroz, tomate triturado
Puré de patatas: patatas, leche, mantequilla
Patatas a la importancia: patatas, huevos, harina, ajo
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
Huevos al vapor con espinacas: huevos, espinacas, nata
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
Tarta de Santiago: almendra, huevos, azúcar
Bolitas energéticas de dátiles: dátiles, almendra/nueces, chocolate
Batido de piña y yogur: piña, yogur
Sorbete de piña: piña, azúcar, limón
Tarta de piña: piña, huevos, azúcar, harina
Mousse de melocotón: melocotón en almíbar, nata
Mousse de limón: limón, nata, azúcar
Crema de chocolate y avellanas: chocolate, avellanas, leche
Tortitas: huevos, leche, harina
Crepes: huevos, leche, harina, mantequilla`};
// Un ingrediente genérico queda cubierto por otros más concretos
const VALE={'queso':['parmesano','mozzarella','provolone','queso de cabra'],'pasta':['tagliatelle'],'tagliatelle':['pasta'],'tomate triturado':['tomate'],'jamón cocido':['pavo'],'queso crema':['mascarpone'],'pan':[],'limón':[]};
const LISTA_PLATOS=Object.entries(PLATOS).flatMap(([tipo,t])=>t.split('\n').map(l=>{const[n,i]=l.split(': ');return{tipo,n,ing:i.split(', ').map(x=>x.split('/'))}}));
function platosPosibles(tengo){ // tengo: Set de ingredientes
  const hay=x=>tengo.has(x)||(VALE[x]||[]).some(y=>tengo.has(y));
  return LISTA_PLATOS.map(p=>({...p,usa:p.ing.filter(a=>a.some(hay)).map(a=>a.find(hay)),falta:p.ing.filter(a=>!a.some(hay)).map(a=>a[0])}))
    .filter(p=>p.usa.length&&p.falta.length<=2&&p.falta.length<p.usa.length).sort((a,b)=>a.falta.length-b.falta.length||b.usa.length-a.usa.length);
}
