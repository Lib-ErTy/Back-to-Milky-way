MMCREvents.startup(event => {
    event
        .createMachine('sky_core:advanced_world_calculator_end')
        .recipePool('sky_core:advanced_world_calculator_end')
        .displayNameKey('machine.sky_core.advanced_world_calculator_end')
        .register()
})
