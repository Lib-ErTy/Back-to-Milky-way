MMCREvents.startup(event => {
    event
        .createMachine('sky_core:virtual_matter_generator_tier_3')
        .recipePool('sky_core:virtual_matter_generator_tier_3')
        .displayNameKey('machine.sky_core.virtual_matter_generator_tier_3')
        .register()
})
