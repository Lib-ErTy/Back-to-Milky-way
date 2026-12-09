MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("sky_core:basic_world_calculator")
        .pattern("AAAAAA", "AXXXXA", "AXXXXA", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BBBBBB")
        .pattern("AXXXXA", "X    X", "X    X", "X DD X", "X    X", "X    X", "X    X", "X    X", "X EE X", "X    X", "X  F X", "X    X", "X    X", "X    X", "X GG X", "X    X", "X    X", "X    X", "BXXXXB")
        .pattern("AXXXXA", "X    X", "X DD X", "XDHDDX", "X    X", "X    X", "X    X", "X II X", "XEEIEX", "X  J X", "X FJFX", "X  F X", "X    X", "X GG X", "XGGGGX", "X    X", "X    X", "X    X", "BXXXXB")
        .pattern("AXXXXA", "X    X", "X DD X", "XDKKDX", "X    X", "X    X", "X    X", "X II X", "XEEEEX", "X L  X", "X  F X", "X    X", "X    X", "X GG X", "XGGGGX", "X    X", "X    X", "X    X", "BXXXXB")
        .pattern("AXXXXA", "X    X", "X    X", "X DD X", "X    X", "X    X", "X    X", "X    X", "X EE X", "X    X", "X    X", "X    X", "X    X", "X    X", "X GG X", "X    X", "X    X", "X    X", "BXXXXB")
        .pattern("AAAAAC", "AXXXXA", "AXXXXA", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BXXXXB", "BBBBBB")
        .set('X', api.block('mekanism:structural_glass'))
        .set('A', api.anyOf(
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfFluidOutput(),
            api.anyOfEnergyInput(),
            api.block('mekanism:block_refined_obsidian')
        ))
        .set('B', api.block('mekanism:block_refined_obsidian'))
        .set('D', api.block('minecraft:netherrack'))
        .set('E', api.state('minecraft:grass_block[snowy=false]'))
        .set('F', api.state('minecraft:oak_leaves[distance=1,persistent=true,waterlogged=false]'))
        .set('G', api.block('minecraft:end_stone'))
        .set('H', api.block('minecraft:magma_block'))
        .set('I', api.block('minecraft:dirt'))
        .set('J', api.state('minecraft:oak_log[axis=y]'))
        .set('K', api.block('minecraft:nether_quartz_ore'))
        .set('L', api.block('minecraft:poppy'))
        .controller('C')
        .build()
})
