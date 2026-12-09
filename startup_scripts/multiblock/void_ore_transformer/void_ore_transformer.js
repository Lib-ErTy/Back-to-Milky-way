MMCREvents.startup(event => {
    event
        .createMachine('sky_core:void_ore_transformer')
        .recipePool('sky_core:void_ore_transformer')
        .displayNameKey('machine.sky_core.void_ore_transformer')
        .register()
})