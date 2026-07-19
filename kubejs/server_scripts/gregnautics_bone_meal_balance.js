"use strict";

// Keep primitive bone meal sources interchangeable without making fish
// disproportionately more efficient than a full-sized animal bone.
ServerEvents.recipes(event => {
	const fishCuttingRecipes = [
		{
			id: "farmersdelight:cutting/cod",
			input: "c:foods/raw_fish/cod",
			slices: "farmersdelight:cod_slice"
		},
		{
			id: "farmersdelight:cutting/cooked_cod",
			input: "c:foods/cooked_fish/cod",
			slices: "farmersdelight:cooked_cod_slice"
		},
		{
			id: "farmersdelight:cutting/salmon",
			input: "c:foods/raw_fish/salmon",
			slices: "farmersdelight:salmon_slice"
		},
		{
			id: "farmersdelight:cutting/cooked_salmon",
			input: "c:foods/cooked_fish/salmon",
			slices: "farmersdelight:cooked_salmon_slice"
		}
	];

	fishCuttingRecipes.forEach(recipe => {
		event.remove({ id: recipe.id });
		event.custom({
			type: "farmersdelight:cutting",
			ingredients: [{
				type: "tfc:and",
				children: [
					{ tag: recipe.input },
					{ type: "tfc:not_rotten" }
				]
			}],
			tool: { tag: "c:tools/knife" },
			result: [
				{ item: { count: 2, id: recipe.slices } },
				{ item: { count: 1, id: "minecraft:bone_meal" } }
			],
			modifiers: ["tfc:copy_food"]
		}).id(recipe.id);
	});

	event.remove({ id: "htm:compat/farmersdelight/cutting/fish_bone" });
	event.custom({
		type: "farmersdelight:cutting",
		ingredients: [{ item: "htm:fish_bone" }],
		tool: { tag: "c:tools/knife" },
		result: [{ item: { count: 1, id: "minecraft:bone_meal" } }]
	}).id("htm:compat/farmersdelight/cutting/fish_bone");

	global.TFGDamageShapeless(event, "minecraft:bone_meal", [
		"minecraft:bone",
		"#c:tools/hammer"
	]).id("gregnautics:shapeless/bone_meal_from_hammered_bone");
});
