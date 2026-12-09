MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("sky_core:integrated_workstation")
        .pattern("XXXXX", "XXXXX", "XXXXX", "XXXXX", "XXXXX")
        .pattern("XXXXX", "XAABX", "X   X", "XDEFX", "XXXXX")
        .pattern("XXCXX", "XGGGX", "XGGGX", "XGGGX", "XXXXX")
        .set('X', api.anyOf(
            api.block('create:andesite_casing'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfFluidInput(),
            api.anyOfFluidOutput(),
            api.anyOfStressInput()
        ))
        .set('A', api.state('create:depot[waterlogged=false]'))
        .set('B', api.state('create:basin[facing=down]'))
        .set('D', api.state('create:mechanical_press[facing=south]'))
        .set('E', api.state('create:deployer[axis_along_first=false,facing=down]'))
        .set('F', api.block('create:mechanical_mixer'))
        .set('G', api.block('create:framed_glass'))
        .controller('C')
        .build()
})
