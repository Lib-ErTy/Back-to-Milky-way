MMCREvents.startup(event => {
    event
        .createMachine('sky_core:circuit_assembly_machine_overloaded')
        .recipePool('sky_core:circuit_assembly_machine_overloaded')
        .displayNameKey('machine.sky_core.circuit_assembly_machine_overloaded')
        .register()
})
