MMCREvents.startup(event => {
    event
        .createMachine('sky_core:integrated_workstation')
        .recipePool('sky_core:integrated_workstation')
        .displayNameKey('machine.sky_core.integrated_workstation')
        .register()
})