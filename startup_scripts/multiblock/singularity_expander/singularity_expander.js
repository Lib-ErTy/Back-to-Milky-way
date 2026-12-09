MMCREvents.startup(event => {
    event
        .createMachine('sky_core:singularity_expander')
        .recipePool('sky_core:singularity_expander')
        .displayNameKey('machine.sky_core.singularity_expander')
        .register()
})
