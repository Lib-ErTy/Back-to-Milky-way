ServerEvents.recipes( event => {
    //难得素板
    event.remove(
        {id:'allthemodium:unobtainium_plate'}
    )
    event.recipes.create.pressing(
        'allthemodium:unobtainium_plate',
        'allthemodium:unobtainium_ingot'
    ).id('sky_core:unobtainium_plate')
    //烈焰人燃烧室
    event.replaceInput(
        {id:'create:crafting/kinetics/empty_blaze_burner'},
        'create:iron_sheet',
        'allthemodium:unobtainium_plate'
    )
    //坚硬矿物原胚
    event.recipes.create.mixing(
        Item.of('sky_core:hard_ore_plank', 16),
        [
            Fluid.of('sky_core:void_fluid', 250),
            Item.of('minecraft:diamond', 16),
            Item.of('minecraft:netherite_ingot', 4)
        ]
    ).id('sky_core:hard_ore_plank_1').heated()
    event.recipes.create.mixing(
        Item.of('sky_core:hard_ore_plank', 32),
        [
            Fluid.of('sky_core:void_fluid', 500),
            Item.of('minecraft:diamond', 16),
            Item.of('minecraft:netherite_ingot', 4)
        ]
    ).id('sky_core:hard_ore_plank_2').superheated()
    //活化水晶矿石
    event.recipes.create.mixing(
        Item.of('mysticalagriculture:prosperity_ore'),
        [
            Fluid.of('sky_core:void_fluid', 500),
            Item.of('minecraft:diamond', 16),
            Item.of('ae2:certus_quartz_crystal' ,16),
            Item.of('sky_core:hard_ore_plank', 4)
        ]
    ).id('sky_core:prosperity_ore').heated()
    //锇
    event.recipes.create.mixing(
        Item.of('mekanism:raw_osmium', 4),
        [
            Fluid.of('sky_core:void_fluid', 500),
            Item.of('sky_core:hard_ore_plank', 4),
            Item.of('minecraft:iron_nugget', 3)
        ]
    ).id('sky_core:raw_osmium').heated()
    //锌锭
    event.recipes.create.mixing(
        Item.of('create:raw_zinc', 4),
        [
            Fluid.of('sky_core:void_fluid', 500),
            Item.of('sky_core:hard_ore_plank', 4),
            Item.of('minecraft:gold_nugget', 3)
        ]
    ).id('sky_core:raw_zinc').heated()
    //锡锭
    event.recipes.create.mixing(
        Item.of('mekanism:raw_tin', 4),
        [
            Fluid.of('sky_core:void_fluid', 500),
            Item.of('sky_core:hard_ore_plank', 4),
            Item.of('create:copper_nugget', 3)
        ]
    ).id('sky_core:raw_tin').heated()
    //黄铜
    event.remove(
        {id:'create:mixing/brass_ingot'}
    )
    event.remove(
        {id:'alltheores:crafting/brass/alloy_blending_from_dust'}
    )
    event.remove(
        {id:'alltheores:crafting/hammer/brass/dust_from_ingot'}
    )
    event.recipes.create.mixing(
        Item.of('create:brass_ingot', 2),
        [
            Fluid.of('sky_core:void_fluid', 500),
            Item.of('create:zinc_ingot', 4),
            Item.of('mekanism:ingot_osmium', 4)
        ]
    ).id('sky_core:brass_ingot_1').heated()
    event.recipes.create.mixing(
        Item.of('create:brass_ingot', 4),
        [
            Fluid.of('sky_core:void_fluid', 1000),
            Item.of('create:zinc_ingot', 4),
            Item.of('mekanism:ingot_osmium', 4)
        ]
    ).id('sky_core:brass_ingot_2').superheated()
    //虚空燃料
    event.recipes.create.mixing(
        Item.of('sky_core:void_fuels'),
        [
            Fluid.of('sky_core:void_fluid', 1000),
            Item.of('minecraft:coal', 4),
            Item.of('minecraft:charcoal', 4)
        ]
    ).id('sky_core:void_fuels').heated()
    //下界之星基底
    event.shaped(
        Item.of('sky_core:nether_star_base'),
        [
            'ABA',
            'BCB',
            'ABA'
        ],
        {
            A:'allthemodium:unobtainium_plate',
            B:'mekanism:ingot_tin',
            C:'create:brass_block'
        }
    )
    //下界之星
    event.recipes.create.filling(
        'minecraft:nether_star',
        [Fluid.of('sky_core:void_fluid',2000),'sky_core:nether_star_base']
    )
    //注魔祭坛
    event.replaceInput(
        {id:'mysticalagriculture:infusion_altar'},
        'minecraft:red_wool',
        'mysticalagradditions:insanium_block'
    )
    //注魔基座
    event.remove(
        {id:'mysticalagriculture:infusion_pedestal'}
    )
    event.shaped(
        Item.of('mysticalagriculture:infusion_pedestal', 8),
        [
            'ABA',
            ' C ',
            ' C '
        ],
        {
            A:'minecraft:gold_ingot',
            B:'mysticalagradditions:insanium_block',
            C:'minecraft:stone'
        }
    )
    
})
