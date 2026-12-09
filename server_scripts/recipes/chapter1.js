ServerEvents.recipes( event => {
    //虚空方块
    event.shaped(
        'sky_core:void_block',
        [ 'AA ', 'AA ', '   ' ],
        { A: 'sky_core:void_dust'}
    ).id('sky_core:void_block')
    //工作台
    event.shaped(
        'minecraft:crafting_table',
        [ 'AA ', 'BB ', '   '],
        { A: 'minecraft:dirt',
          B: 'sky_core:void_block'}
    ).id('sky_core:crafting_table')
    //木棍
    event.shaped(
        'minecraft:stick',
        [ 'A  ', 'A  ', 'A  '],
        { A: 'sky_core:void_dust'}
    ).id('sky_core:stick')
    //树苗
    event.shaped(
        'minecraft:oak_sapling',
        [ 'AAA', 'ABA', ' B '],
        { A: 'sky_core:void_block',
          B: 'minecraft:stick'}
    ).id('sky_core:oak_sapling')
    //移除钩子
    event.remove(
        {output:'exdeorum:oak_sieve'}
    )
    //移除使用木板或铁锭合成的筛子
    event.remove(
        {output:'#sky_tag:sieve',input:'#minecraft:planks'}
    )
    event.remove(
        {output:'#sky_tag:compressed_sieve',input:'minecraft:iron_ingot'}
    )
    //移除无中生有的桶
    event.remove(
        {output:'#exdeorum:barrels'}
    )
    //空桶
    event.shaped(
        'minecraft:bucket',
        [ '   ', 'ABA', ' A '],
        { A: 'sky_core:void_block',
          B: 'sky_core:void_dust'}
    ).id('sky_core:bucket')
    event.remove(
        {output:'minecraft:bucket',input:'minecraft:iron_ingot'}
    )
    //神秘方块
    event.shaped(
        'ae2:mysterious_cube',
        [ 'ABA', 'BCB', 'DBD'],
        { A: 'minecraft:diamond',
          B: 'ae2:certus_quartz_crystal',
          C: 'ae2:quartz_block',
          D: 'minecraft:quartz'}
    ).id('sky_core:mysterious_cube')
    //为充能赛特斯石英块添加原版配方
    event.shaped(
        'ae2cs:charged_certus_quartz_block',
        [ 'AA ', 'AA ', '   '],
        {
            A:'ae2:charged_certus_quartz_crystal'
        }
    ).id('ae2cs:charged_certus_quartz_block')
    event.shapeless(
        Item.of('ae2:charged_certus_quartz_crystal', 4),
        'ae2cs:charged_certus_quartz_block'
    ).id('ae2cs:charged_certus_quartz_crystal')
    //ME无限圆石元件
    event.replaceInput(
        {output:'extendedae:infinity_cobblestone_cell'},
        'minecraft:diamond',
        'minecraft:barrier'
    )
    //ME无限水元件
    event.replaceInput(
        {output:'extendedae:infinity_water_cell'},
        'minecraft:diamond',
        'minecraft:barrier'
    )
    //虚空流体
    event.recipes.create.mixing(
        Fluid.of('sky_core:void_fluid',500),
        [Fluid.of('minecraft:water',1000),'sky_core:void_block']
    ).id('sky_core:void_fluid_0')
    event.recipes.create.mixing(
        Fluid.of('sky_core:void_fluid',500),
        [Fluid.of('minecraft:water',500),'sky_core:void_block']
    ).id('sky_core:void_fluid_1').heated()
    event.recipes.create.mixing(
        Fluid.of('sky_core:void_fluid',500),
        [Fluid.of('minecraft:water',250),'sky_core:void_block']
    ).id('sky_core:void_fluid_2').superheated()
    //打火石
    event.replaceInput(
        { output: 'minecraft:flint_and_steel' },
        'minecraft:iron_ingot',
        'create:andesite_alloy'
    )
    //地狱岩
    event.shapeless(
        Item.of('minecraft:netherrack'),
        ['minecraft:cobblestone', 'minecraft:flint_and_steel']
    )
        .damageIngredient('minecraft:flint_and_steel', 8)
        .id('sky_core:netherrack_from_flint_and_steel')
    //烈焰棒
    event.shapeless(
        Item.of('minecraft:blaze_rod'),
        ['minecraft:stick', 'minecraft:flint_and_steel']
    )
        .damageIngredient('minecraft:flint_and_steel', 8)
        .id('sky_core:blaze_rod_from_flint_and_steel')
    //末地石配方移至data/sky_core/recipe/void_flake_end_stone.json，便于机动的机械手自动化
    //振金原胚
    event.shaped(
        Item.of('sky_core:vibranium_blank'),
        [
            'ABA',
            'BAB',
            'ABA'
        ],
        {
            A: 'allthemodium:allthemodium_nugget',
            B: 'minecraft:netherrack'
        }
    ).id('sky_core:vibranium_blank')
    //虚空物质片
    event.recipes.create.pressing(
        Item.of('sky_core:void_flake'),
        'sky_core:void_dust'
    ).id('sky_core:void_flake_from_pressing')
    //难得素原胚
    event.shaped(
        Item.of('sky_core:unobtainium_blank'),
        [
            'ABA',
            'BAB',
            'ABA'
        ],
        {
            A: 'allthemodium:vibranium_nugget',
            B: 'minecraft:end_stone'
        }
    ).id('sky_core:unobtainium_blank')
})

