MMCREvents.startup(event => {
    event
        .createMachine('sky_core:virtual_matter_generator_tier_2')
        .recipePool('sky_core:virtual_matter_generator_tier_2')
        .displayNameKey('machine.sky_core.virtual_matter_generator_tier_2')
        .register()
})
