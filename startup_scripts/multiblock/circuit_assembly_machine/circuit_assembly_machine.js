MMCREvents.startup(event => {
    event
        .createMachine('sky_core:circuit_assembly_machine')
        .recipePool('sky_core:circuit_assembly_machine')
        .displayNameKey('machine.sky_core.circuit_assembly_machine')
        .register()
})
