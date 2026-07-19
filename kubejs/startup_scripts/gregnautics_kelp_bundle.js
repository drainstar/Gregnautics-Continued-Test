"use strict";

// A quantity-gated kelp input for renewable glue recipes.
StartupEvents.registry("item", event => {
	event.create("tfg:kelp_bundle")
		.displayName("Kelp Bundle")
		.texture("tfg:item/kelp_bundle");
});
