"use strict";

ServerEvents.tags("item", event => {
	event.add("tfg:kelp_plants", [
		"tfc:plant/leafy_kelp",
		"tfc:plant/winged_kelp",
		"tfc:plant/giant_kelp_flower"
	]);
});

ServerEvents.recipes(event => {
	const kelpPlant = "#tfg:kelp_plants";

	// Kelp is plentiful and renewable, so six plants and a straw binding are
	// condensed before one bundle can become one glue.
	event.shapeless("tfg:kelp_bundle", [
		kelpPlant,
		kelpPlant,
		kelpPlant,
		kelpPlant,
		kelpPlant,
		kelpPlant,
		"tfc:straw"
	]).id("gregnautics:shapeless/kelp_bundle");

	// Firmalife 3.0.11 has no KubeJS recipe builder for stomping, so use its
	// native data recipe shape directly.
	event.custom({
		type: "firmalife:stomping",
		ingredient: { item: "tfg:kelp_bundle" },
		input_texture: "tfg:item/kelp_bundle",
		output_texture: "tfc:block/glue_block",
		result: { count: 1, id: "tfc:glue" },
		sound: "minecraft:entity.slime.squish"
	}).id("gregnautics:stomping/kelp_bundle_to_glue");

	// Preserve TFG Modern's manual/automated parity for plant-based glue.
	event.recipes.gtceu.compressor("gregnautics:kelp_bundle_to_glue")
		.itemInputs("tfg:kelp_bundle")
		.itemOutputs("tfc:glue")
		.duration(100)
		.EUt(5);
});
