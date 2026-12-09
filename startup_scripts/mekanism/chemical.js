StartupEvents.registry("mekanism:chemical", (event) => {
    event.create("sky_core:void_chemical")
        .tint("#3d0066")
        .displayName("虚空化合物")

    event.create('sky_core:blaze_chemical')
        .tint('#e49124')
        .displayName('烈焰化合物')

    event.create('sky_core:end_chemical')
        .tint('#e100ff')
        .displayName('末影化合物')

    event.create('sky_core:beyond_chemical')
        .tint('#ffae00')
        .displayName('超越化合物')
})