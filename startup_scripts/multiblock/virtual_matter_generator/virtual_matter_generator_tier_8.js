MMCREvents.startup(event => {
    event
        .createMachine('sky_core:virtual_matter_generator_tier_8')
        .recipePool('sky_core:virtual_matter_generator_tier_8')
        .displayNameKey('machine.sky_core.virtual_matter_generator_tier_8')
        .register()
})
