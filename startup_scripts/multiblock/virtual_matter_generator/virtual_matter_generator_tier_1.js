MMCREvents.startup(event => {
    event
        .createMachine('sky_core:virtual_matter_generator_tier_1')
        .recipePool('sky_core:virtual_matter_generator_tier_1')
        .displayNameKey('machine.sky_core.virtual_matter_generator_tier_1')
        .register()
})
