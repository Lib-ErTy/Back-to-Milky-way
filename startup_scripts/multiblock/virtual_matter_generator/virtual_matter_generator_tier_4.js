MMCREvents.startup(event => {
    event
        .createMachine('sky_core:virtual_matter_generator_tier_4')
        .recipePool('sky_core:virtual_matter_generator_tier_4')
        .displayNameKey('machine.sky_core.virtual_matter_generator_tier_4')
        .register()
})
