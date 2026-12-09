MMCREvents.startup(event => {
    event
        .createMachine('sky_core:virtual_matter_generator_tier_7')
        .recipePool('sky_core:virtual_matter_generator_tier_7')
        .displayNameKey('machine.sky_core.virtual_matter_generator_tier_7')
        .register()
})
