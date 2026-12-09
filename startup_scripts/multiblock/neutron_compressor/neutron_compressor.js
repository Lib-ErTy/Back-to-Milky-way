MMCREvents.startup(event => {
    event
        .createMachine('sky_core:neutron_compressor')
        .recipePool('sky_core:neutron_compressor')
        .displayNameKey('machine.sky_core.neutron_compressor')
        .register()
})
