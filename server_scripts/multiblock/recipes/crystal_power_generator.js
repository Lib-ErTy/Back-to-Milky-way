ServerEvents.recipes(event => {
    //1:1000
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'sky_core:crystal_power_generator',
        tick_time: 20,
        requirements: [
            {
                type: 'minecraft:item',
                io: 'input',
                item: [{ item: 'ae2:fluix_crystal' }],
                count: 1
            },
            {
                type:'neoforge:energy',
                io: 'output',
                fe_per_tick: 500
            }
        ]
    })

})