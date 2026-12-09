MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("sky_core:void_ore_transformer")
        .pattern("XXXXXXX", "MAAAAAM", "MAAAAAM", "MAAAAAM", "MAAAAAM", "MAAAAAM", "XXXXXXX")
        .pattern("XXXXXXX", "A     A", "A     A", "A  B  A", "A     A", "A     A", "XXXXXXX")
        .pattern("XXXXXXX", "A     A", "A  B  A", "A BBB A", "A  B  A", "A     A", "XXXXXXX")
        .pattern("XXXXXXX", "A  B  A", "A BBB A", "ABBBBBA", "A BBB A", "A  B  A", "XXXXXXX")
        .pattern("XXXXXXX", "A     A", "A  B  A", "A BBB A", "A  B  A", "A     A", "XXXXXXX")
        .pattern("XXXXXXX", "A     A", "A     A", "A  B  A", "A     A", "A     A", "XXXXXXX")
        .pattern("XXXXXXX", "MAACAAM", "MAAAAAM", "MAAAAAM", "MAAAAAM", "MAAAAAM", "XXXXXXX")
        .set('X', api.anyOf(
            api.block('create:brass_casing'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput()
        ))
        .set('M', api.block('create:brass_casing'))
        .set('A', api.block('create:framed_glass'))
        .set('B', api.block('sky_core:void_block'))
        .controller('C')
        .build()
})
