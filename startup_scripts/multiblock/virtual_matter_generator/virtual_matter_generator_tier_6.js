MMCREvents.startup(event => {
    event
        .createMachine('sky_core:virtual_matter_generator_tier_6')
        .recipePool('sky_core:virtual_matter_generator_tier_6')
        .displayNameKey('machine.sky_core.virtual_matter_generator_tier_6')
        .register()
})
