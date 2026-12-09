//贴图来自AE2水晶科技
//Texture are from AE2 Crystal Science
StartupEvents.registry('block', event => {
    event.create('ae2cs:charged_certus_quartz_block')
        .displayName('充能赛特斯石英块')
        .copyPropertiesFrom('minecraft:iron_block')
        .texture('ae2cs:block/charged_certus_quartz_block')
        .tagBoth([
            'minecraft:mineable/pickaxe',
            'minecraft:beacon_base_blocks',
            'c:storage_blocks/pure_crystal',
            'c:storage_blocks/pure_crystal/charged_certus_quartz_block'
        ])
})
