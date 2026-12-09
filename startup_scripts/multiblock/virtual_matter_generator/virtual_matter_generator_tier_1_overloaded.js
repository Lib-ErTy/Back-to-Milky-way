MMCREvents.startup(event => {
    event
        .createMachine('sky_core:virtual_matter_generator_tier_1_overloaded')
        .recipePool('sky_core:virtual_matter_generator_tier_1_overloaded')
        .displayNameKey('machine.sky_core.virtual_matter_generator_tier_1_overloaded')
        .register()
})
