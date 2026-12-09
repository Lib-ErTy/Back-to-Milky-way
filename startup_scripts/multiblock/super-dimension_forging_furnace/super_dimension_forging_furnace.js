MMCREvents.startup(event => {
    event
        .createMachine('sky_core:super_dimension_forging_furnace')
        .recipePool('sky_core:super_dimension_forging_furnace')
        .displayNameKey('machine.sky_core.super_dimension_forging_furnace')
        .register()
})
