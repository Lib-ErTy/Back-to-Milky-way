ServerEvents.recipes(event => {
    //钢粉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'sky_core:void_ore_transformer',
        tick_time: 800,
        requirements: [
            {
                type: 'minecraft:item',
                io: 'input',
                item: [{ item: 'minecraft:iron_ingot' }],
                count: 2
            },
            {
                type: 'minecraft:item',
                io: 'input',
                item: [{ item: 'minecraft:coal' }],
                count: 1
            },
            {
                type: 'neoforge:energy',
                io: 'input',
                fe_per_tick:5
            },
            {
                type: 'minecraft:item',
                io: 'output',
                stack: {
                    id: 'mekanism:dust_steel',
                    count: 1
                }
            }
        ],
        outputs: [
            {
                type: 'item',
                stack: {
                    id: 'mekanism:dust_steel',
                    count: 1
                }
            }
        ]
    }).id('sky_core:dust_steel')

    //晶体双倍转化锭
    const addCrystal = (crystal, ingot) => {
        const stack = { id: ingot, count: 2 }
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: 'sky_core:void_ore_transformer',
            tick_time: 200,
            requirements: [
                { type: 'minecraft:item', io: 'input', item: [{ item: crystal }], count: 1 },
                { type: 'neoforge:energy', io: 'input', fe_per_tick: 10 },
                { type: 'minecraft:item', io: 'output', stack: stack }
            ],
            outputs: [
                { type: 'item', io: 'output', stack: stack }
            ]
        }).id('sky_core:' + ingot.split(':')[1] + '_crystal')
    }

    const CRYSTALS = [
        ['mekanism:crystal_lead', 'mekanism:ingot_lead'],
        ['mekanism:crystal_uranium', 'mekanism:ingot_uranium'],
        ['mekmm:crystal_silver', 'mekmm:ingot_silver'],
        ['mekanism:crystal_tin', 'mekanism:ingot_tin'],
        ['mekanism:crystal_osmium', 'mekanism:ingot_osmium'],
        ['mekanism:crystal_gold', 'minecraft:gold_ingot'],
        ['mekanism:crystal_iron', 'minecraft:iron_ingot'],
        ['mekanism:crystal_copper', 'minecraft:copper_ingot'],
        ['mekanism_extras:crystal_naquadah', 'mekanism_extras:ingot_naquadah'],
        ['alltheores:nickel_crystal', 'alltheores:nickel_ingot'],
        ['alltheores:platinum_crystal', 'alltheores:platinum_ingot'],
        ['alltheores:zinc_crystal', 'create:zinc_ingot'],
        ['allthemodium:allthemodium_crystal', 'allthemodium:allthemodium_ingot'],
        ['allthemodium:vibranium_crystal', 'allthemodium:vibranium_ingot'],
        ['allthemodium:unobtainium_crystal', 'allthemodium:unobtainium_ingot']
    ]

    CRYSTALS.forEach(c => addCrystal(c[0], c[1]))

    //粗矿3比2出锭
    const addRawOre = (ore, ingot) => {
      const stack = { id: ingot, count: 2 }
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: 'sky_core:void_ore_transformer',
            tick_time: 200,
            requirements: [
                { type: 'minecraft:item', io: 'input', item: [{ item: ore }], count: 3 },
                { type: 'neoforge:energy', io: 'input', fe_per_tick: 10 },
                { type: 'minecraft:item', io: 'output', stack: stack }
            ],
            outputs: [
                { type: 'item', io: 'output', stack: stack }
            ]
        }).id('sky_core:' + ingot.split(':')[1] + '_raw_ore')
    }

    const RAW_ORE = [
        ['mekanism:raw_lead', 'mekanism:ingot_lead'],
        ['mekanism:raw_uranium', 'mekanism:ingot_uranium'],
        ['mekmm:raw_silver', 'mekmm:ingot_silver'],
        ['mekanism:raw_tin', 'mekanism:ingot_tin'],
        ['mekanism:raw_osmium', 'mekanism:ingot_osmium'],
        ['minecraft:raw_gold', 'minecraft:gold_ingot'],
        ['minecraft:raw_iron', 'minecraft:iron_ingot'],
        ['minecraft:raw_copper', 'minecraft:copper_ingot'],
        ['mekanism_extras:raw_naquadah', 'mekanism_extras:ingot_naquadah'],
        ['alltheores:raw_nickel', 'alltheores:nickel_ingot'],
        ['alltheores:raw_platinum', 'alltheores:platinum_ingot'],
        ['create:raw_zinc', 'create:zinc_ingot'],
        ['allthemodium:raw_allthemodium', 'allthemodium:allthemodium_ingot'],
        ['allthemodium:raw_vibranium', 'allthemodium:vibranium_ingot'],
        ['allthemodium:raw_unobtainium', 'allthemodium:unobtainium_ingot']
    ]

    RAW_ORE.forEach(c => addRawOre(c[0], c[1]))
})
