const SKY_RC_PAGE = 'sky_jei:right_click'

/**
 * @param {string} id
 * @param {object} opts
**/

function skyRightClickRule(id, opts) {
    opts = opts || {}
    opts.type = 'right_click'
    opts.page = SKY_RC_PAGE
    opts.template = 'right_click'

    if (opts.inputs == null)
        opts.inputs = opts.item == null ? [opts.block] : [opts.item, opts.block]
    if (opts.outputs == null && opts.output != null)
        opts.outputs = [opts.output]

    return skyRule(id, opts)
}

const SKY_RIGHT_CLICK_RULES = [

    skyRightClickRule('sky_core:RC_stick_white_concrete', {        kind: 'transform',
        block: 'minecraft:white_concrete',
        item: 'minecraft:stick',
        output: 'sky_core:void_dust',
        consume: false
    }),

    skyRightClickRule('sky_core:RC_stick_void_block', {
        kind: 'transform',
        block: 'sky_core:void_block',
        item: 'minecraft:stick',
        output: 'minecraft:dirt',
        consume: true
    }),

    skyRightClickRule('sky_core:RC_stick_oak_sapling', {
        kind: 'transform',
        block: 'minecraft:oak_sapling',
        item: 'minecraft:stick',
        output: 'minecraft:oak_log',
        consume: true
    }),

    skyRightClickRule('sky_core:RC_stick_sand', {
        kind: 'transform',
        block: 'minecraft:sand',
        item: 'minecraft:stick',
        output: 'minecraft:kelp',
        setBlock: 'minecraft:dirt',
        consume: true,
        note: '消耗 1 个木棍，沙子会变成泥土'
    }),

    skyRightClickRule('sky_core:RC_empty_blaze_burner', {
        kind: 'blaze_fill',
        block: 'sky_core:void_block',
        item: 'create:empty_blaze_burner',
        output: 'create:blaze_burner',
        note: '消耗 1 个虚空方块'
    }),

    skyRightClickRule('sky_core:RC_void_fuel_blaze_burner', {
        kind: 'blaze_fuel',
        block: 'create:blaze_burner',
        item: 'sky_core:void_fuels',
        note: '虚空燃料：为燃烧室补满燃烧时间'
    })

]
