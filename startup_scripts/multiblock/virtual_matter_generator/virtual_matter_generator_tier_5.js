MMCREvents.startup(event => {
    event
        .createMachine('sky_core:virtual_matter_generator_tier_5')
        .recipePool('sky_core:virtual_matter_generator_tier_5')
        .displayNameKey('machine.sky_core.virtual_matter_generator_tier_5')
        .register()
})
