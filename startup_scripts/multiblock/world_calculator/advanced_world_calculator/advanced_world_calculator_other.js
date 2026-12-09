MMCREvents.startup(event => {
    event
        .createMachine('sky_core:advanced_world_calculator_other')
        .recipePool('sky_core:advanced_world_calculator_other')
        .displayNameKey('machine.sky_core.advanced_world_calculator_other')
        .register()
})
