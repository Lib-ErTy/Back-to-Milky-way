ServerEvents.recipes( event =>{
    //原木合成
    event.shaped(
        Item.of('minecraft:oak_slab', 24),
        [
            '   ',
            'AAA',
            '   '
        ],
        {
            A:'minecraft:oak_log'
        }
    ).id('sky_core:convenient_log_to_slab')
    
    event.shaped(
        Item.of('minecraft:chest', 4),
        [
            'AAA',
            'A A',
            'AAA'
        ],
        {
            A: 'minecraft:oak_log'
        }
    ).id('sky_core:convenient_log_to_chest')
    
    event.shaped(
        Item.of('minecraft:chest', 4),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            A: 'minecraft:oak_log',
            B: 'minecraft:lever'
        }
    ).id('sky_core:convenient_log_to_sophisticated_chest')
    //燧石合成
    event.shapeless(
        Item.of('minecraft:flint'),
        ['minecraft:gravel']
    ).id('sky_core:convenient_gravel_to_flint')
})