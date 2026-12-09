MMCREvents.startup(event => {
    event
        .createMachine('sky_core:advanced_world_calculator_overworld')
        .recipePool('sky_core:advanced_world_calculator_overworld')
        .displayNameKey('machine.sky_core.advanced_world_calculator_overworld')
        .register()
})
