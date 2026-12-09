MMCREvents.startup(event => {
    event
        .createMachine('sky_core:crystal_power_generator')
        .recipePool('sky_core:crystal_power_generator')
        .displayNameKey('machine.sky_core.crystal_power_generator')
        .register()
})