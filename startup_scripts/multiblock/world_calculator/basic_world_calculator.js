MMCREvents.startup(event => {
    event
        .createMachine('sky_core:basic_world_calculator')
        .recipePool('sky_core:basic_world_calculator')
        .displayNameKey('machine.sky_core.basic_world_calculator')
        .register()
})