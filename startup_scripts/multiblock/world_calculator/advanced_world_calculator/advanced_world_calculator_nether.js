MMCREvents.startup(event => {
    event
        .createMachine('sky_core:advanced_world_calculator_nether')
        .recipePool('sky_core:advanced_world_calculator_nether')
        .displayNameKey('machine.sky_core.advanced_world_calculator_nether')
        .register()
})
