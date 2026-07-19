// priority: 0
"use strict";

// [PORT] Портировано из tfc/recipes.removes.js (TerraFirmaGreg-Modern 1.20.1 -> 1.21.1)
// [PORT] removeTFCRecipes(event) вызывался из tfc/recipes.js -> прямой обработчик ServerEvents.recipes (KubeJS 7)
// [PORT-FIX] TFC 4.2.5 перенёс id рецептов кверна руды (tfc:quern/<grade>_<ore> -> tfc:quern/powder/<ore>_<grade>)
// [PORT-FIX] и теста (tfc:crafting/dough/* -> tfc:crafting/food/*) — id обновлены по data/tfc/recipe в jar

ServerEvents.recipes(event => {
	console.info('[Gregnautics] progress: tfg_port tfc.recipes.removes start')

	// Keep TFC's native welding catalogue. TFG Modern removes these recipes only
	// because its material generator immediately rebuilds them; that generator is
	// not active in the 1.21 port, so removing them here makes welding progression
	// (starting with copper double ingots) impossible.
	event.remove({ id: /tfc:heating\/metal\/.*/ })
	event.remove({ id: /tfc:heating\/ore\/.*/ })

	global.TFC_METALS.forEach(metal => {
		event.remove({ id: `tfc:crafting/metal/block/${metal}` })
		event.remove({ id: `tfc:crafting/metal/block/${metal}_stairs` })
		event.remove({ id: `tfc:crafting/metal/block/${metal}_slab` })
	})

	// #region Reliable recipe remover doesn't work with the quern
	// [PORT-FIX] TFC 4.2.5: id кверна руды теперь tfc:quern/powder/<ore>_<grade> — список свёрнут в цикл
	const QUERN_ORES = [
		'bismuthinite',
		'cassiterite',
		'garnierite',
		'hematite',
		'limonite',
		'magnetite',
		'malachite',
		'native_copper',
		'native_gold',
		'native_silver',
		'sphalerite',
		'tetrahedrite'
	];
	const QUERN_GRADES = ['small', 'normal', 'poor', 'rich'];
	QUERN_ORES.forEach(ore => {
		QUERN_GRADES.forEach(grade => {
			event.remove({ id: `tfc:quern/powder/${ore}_${grade}` })
		})
	})
	//#endregion

	global.TFC_DOUGHS.forEach(dough => {
		for (let i = 1; i <= 8; i++) {
			event.remove({ id: `tfc:crafting/food/${dough}_dough_${i}` }) // [PORT-FIX] TFC 4.2.5: crafting/dough/ -> crafting/food/
		}
	})
})
