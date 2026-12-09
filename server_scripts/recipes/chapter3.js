ServerEvents.recipes(event => {
    //移除atm添加的钢粉配方，改为后续使用多方块结构
    event.remove(
        {id:'alltheores:crafting/steel/alloy_blending_from_dust'}
    )
    //模块化合金锭
    event.replaceInput(
        {id:'mmcr:modularium'},
        'minecraft:glowstone_dust',
        'createmoremachines:netherite_alloy_sheet'
    )
    //虚空矿物转化机 控制器
    event.shaped(
        Item.of('mmcr:void_ore_transformer_controller'),
        [
            'AAA',
            'ABA',
            'ACA'
        ],
        {
            A: 'mmcr:modularium',
            B: 'createmoremachines:netherite_alloy_sheet',
            C: 'create:brass_casing'
        }
    ).id('sky_core:void_ore_transformer_controller')
    //钢质机壳
    event.replaceInput(
        {id:'mekanism:steel_casing'},
        '#c:glass_blocks',
        'createmoremachines:netherite_alloy_sheet'
    )
    //冶金灌注机
    event.replaceInput(
        {id:'mekanism:metallurgic_infuser'},
        'minecraft:furnace',
        'mekanism:steel_casing'
    )
    //灌注合金
    event.replaceInput(
        {id:'mekanism:metallurgic_infusing/alloy/infused'},
        'minecraft:copper_ingot',
        'mekanism:ingot_steel'
    )
    //移除除mek粉碎机外的钻石粉配方
    event.remove(
        [
            {id:'createaddition:crushing/diamond'},
            {id:'appflux:inscriber/crush_diamond'},
            {id:'alltheores:crafting/hammer/diamond/dust_from_ore'},
            {id:'alltheores:crafting/hammer/diamond/dust_from_gem'}
        ]
    )
    //更改基础控制电路，改用虚空化合物
    event.remove(
        {id:'mekanism:control_circuit/basic'},
    )
    event.recipes.mekanism.metallurgic_infusing(
        'mekanism:basic_control_circuit',
        'mekanism:ingot_osmium',
        '20x sky_core:void_chemical'
    ).id('sky_core:basic_control_circuit')
    //修改化学氧化机的配方，以便获取虚空化合物
    event.remove(
        {id:'mekanism:chemical_oxidizer'},
    )
    event.shaped(
        Item.of('mekanism:chemical_oxidizer'),
        [
            'ABA',
            'CDE',
            'ABA'
        ],
        {
            A: 'mekanism:alloy_infused',
            B: 'mekanism:ingot_osmium',
            C: 'minecraft:chest',
            D: 'mekanism:dynamic_tank',
            E: 'mekanism:basic_chemical_tank'
        }
    ).id('sky_core:chemical_oxidizer_chest')
    event.shaped(
        Item.of('mekanism:chemical_oxidizer'),
        [
            'ABA',
            'CDE',
            'ABA'
        ],
        {
            A: 'mekanism:alloy_infused',
            B: 'mekanism:ingot_osmium',
            C: 'minecraft:barrel',
            D: 'mekanism:dynamic_tank',
            E: 'mekanism:basic_chemical_tank'
        }
    ).id('sky_core:chemical_oxidizer_barrel')
    //虚空化合物
    event.recipes.mekanism.oxidizing(
        MekanismChemical.stack(MekanismChemical.of('sky_core:void_chemical'), 10),
        'sky_core:void_dust'
    )
    //富集仓靠后
    event.replaceInput(
        {id:'mekanism:enrichment_chamber'},
        'mekanism:basic_control_circuit',
        'mekanism:advanced_control_circuit'
    )
})

