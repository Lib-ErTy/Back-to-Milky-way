ServerEvents.recipes(event => {
    event.remove(
        {id:'minecraft:compressed_crafting_table'}
    )
    event.shaped(
        'avaritia:compressed_crafting_table',
        ['AAA',
         'ABA',
         'AAA'
        ],
        {
            A: 'minecraft:crafting_table',
            B: 'createmoremachines:beyond_alloy'
        }
    ).id('sky_core:compressed_crafting_table')
})