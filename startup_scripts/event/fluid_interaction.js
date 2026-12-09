// 规则表
const FLUID_INTERACTIONS = [
    //水
    { fluid: 'minecraft:water', block: 'sky_core:void_block', result: 'minecraft:cobblestone' },
    { fluid: 'minecraft:water', block: 'minecraft:gravel', result: 'minecraft:coal_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:coal_block', result: 'minecraft:iron_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:iron_block', result: 'minecraft:emerald_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:sand', result: 'minecraft:gold_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:gold_block', result: 'minecraft:copper_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:copper_block', result: 'minecraft:lapis_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:exposed_copper', result: 'minecraft:lapis_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:weathered_copper', result: 'minecraft:lapis_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:oxidized_copper', result: 'minecraft:lapis_ore'},
    { fluid: 'minecraft:water', block: 'exdeorum:dust', result: 'minecraft:diamond_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:diamond_block', result: 'ae2:quartz_block'},
    { fluid: 'minecraft:water', block: 'ae2cs:charged_certus_quartz_block', result: 'minecraft:nether_quartz_ore'},
    { fluid: 'minecraft:water', block: 'minecraft:quartz_block', result: 'minecraft:glowstone'},
    { fluid: 'minecraft:water', block:'minecraft:lapis_block', result:'minecraft:andesite'},

    // 虚空流体
    { fluid: 'sky_core:void_fluid', block: 'minecraft:glowstone', result: 'minecraft:ancient_debris' },
    { fluid: 'sky_core:void_fluid', block: 'minecraft:netherite_block', result: 'allthemodium:allthemodium_ore' },
    { fluid: 'sky_core:void_fluid', block: 'sky_core:vibranium_blank', result: 'allthemodium:vibranium_ore' },
    { fluid: 'sky_core:void_fluid', block: 'sky_core:unobtainium_blank', result: 'allthemodium:unobtainium_ore' },

    //熔岩
    { fluid: 'minecraft:lava', block:'mysticalagriculture:prosperity_ore', result:'mysticalagriculture:inferium_ore'},
    { fluid: 'minecraft:lava', block:'create:brass_block' , result: 'mysticalagriculture:soulium_ore'}
/*    { fluid: 'minecraft:water', block: , result: },
    { fluid: 'minecraft:water', block: , result: },
    { fluid: 'minecraft:water', block: , result: },
    { fluid: 'minecraft:water', block: , result: },
    */
]

function skyFiJeiId(fluid, block, result) {
    var b = [].concat(block)[0]
    return 'sky_core:FI_' + skyPath(fluid) + '_' + skyPath(b) + '_to_' + skyPath(result)
}

function registerFluidInteraction(fluid, block, result, options) {
    var opts = options || {}
    var blocks = [].concat(block)

    fiRegister({
        fluid: '' + fluid,
        blocks: blocks,
        result: '' + result,
        options: opts,
        jei: {
            id: skyFiJeiId(fluid, block, result),
            spec: {
                type: 'fluid_interaction',
                page: 'sky_jei:fliud_interaction',
                template: 'fluid_interaction',
                inputs: blocks,
                outputs: ['' + result],
                note: opts.note,
                fluid: '' + fluid,
                blocks: blocks,
                result: '' + result
            }
        }
    })
}

// 实现
const FI_PENDING = []
var FI_READY = false
var FI_OK = 0
var FI_FAIL = 0
var FI_CLASSES = null
var FI_BUSY = {}
var FI_PRED_WARNED = false
var FI_TAG_WARNED = false

function fiLoad(name) {
    try {
        return Java.loadClass(name)
    } catch (e) {
        console.warn('[fluid_interaction] 拿不到类 ' + name + ' → ' + e)
        return null
    }
}

function fiClasses() {
    if (FI_CLASSES !== null) return FI_CLASSES

    var c
    try {
        c = {
            registry: Java.loadClass('net.neoforged.neoforge.fluids.FluidInteractionRegistry'),
            info: Java.loadClass('net.neoforged.neoforge.fluids.FluidInteractionRegistry$InteractionInformation'),
            has: Java.loadClass('net.neoforged.neoforge.fluids.FluidInteractionRegistry$HasFluidInteraction'),
            act: Java.loadClass('net.neoforged.neoforge.fluids.FluidInteractionRegistry$FluidInteraction'),

            builtin: Java.loadClass('net.minecraft.core.registries.BuiltInRegistries'),
            registries: Java.loadClass('net.minecraft.core.registries.Registries'),
            rl: Java.loadClass('net.minecraft.resources.ResourceLocation'),
            tagKey: Java.loadClass('net.minecraft.tags.TagKey'),
            blocksClass: Java.loadClass('net.minecraft.world.level.block.Blocks'),
            fluidsClass: Java.loadClass('net.minecraft.world.level.material.Fluids'),
            direction: Java.loadClass('net.minecraft.core.Direction'),

            neo: fiLoad('net.neoforged.neoforge.registries.NeoForgeRegistries') 
        }
    } catch (e) {
        console.error('[fluid_interaction] falid to loaded：' + e)
        throw e
    }

    c.dirs = [
        c.direction.DOWN, c.direction.UP,
        c.direction.NORTH, c.direction.SOUTH,
        c.direction.WEST, c.direction.EAST
    ]

    FI_CLASSES = c
    return c
}

function fiStateMatch(C, state, blockIds, tags) {
    var id
    try {
        id = '' + C.builtin.BLOCK.getKey(state.getBlock())
    } catch (e) {
        return false
    }

    for (var i = 0; i < blockIds.length; i++) {
        if (id === blockIds[i]) return true
    }

    for (var j = 0; j < tags.length; j++) {
        try {
            if (state.is(tags[j])) return true
        } catch (e) {
            if (!FI_TAG_WARNED) {
                FI_TAG_WARNED = true
                console.warn('[fluid_interaction] 标签匹配失败（已跳过该标签）：' + e)
            }
        }
    }

    return false
}

function fiId(C, id) {
    var s = '' + id
    if (s.indexOf(':') < 0) s = 'minecraft:' + s
    try {
        return C.rl.parse(s)
    } catch (e) {
        console.error('[fluid_interaction] 物品id写法错误："' + id + '"')
        return null
    }
}

function fiFluidType(C, id) {
    var rl = fiId(C, id)
    if (rl == null) return null

    try {
        var fluid = C.builtin.FLUID.get(rl)
        if (fluid != null && fluid !== C.fluidsClass.EMPTY) {
            var t = fluid.getFluidType()
            if (t != null) return t
        }
    } catch (e) { }

    try {
        if (C.neo != null) {
            var t2 = C.neo.FLUID_TYPES.get(rl)
            if (t2 != null) return t2
        }
    } catch (e) { }

    return null
}

function fiResultState(C, id, forced) {
    var rl = fiId(C, id)
    if (rl == null) return null

    if (forced !== 'fluid') {
        var block = C.builtin.BLOCK.get(rl)
        if (block != null && block !== C.blocksClass.AIR) return block.defaultBlockState()
        if (forced === 'block') return null
    }

    var fluid = C.builtin.FLUID.get(rl)
    if (fluid != null && fluid !== C.fluidsClass.EMPTY) {
        return fluid.defaultFluidState().createLegacyBlock()
    }

    return null
}

function fiFunction(iface, fn) {
    try {
        return Java.cast(iface, fn)
    } catch (e) { }

    try {
        var TI = Java.loadClass('dev.latvian.mods.rhino.type.TypeInfo')
        return Java.makeFunctionProxy(TI.of(iface), fn)
    } catch (e) { }

    return fn
}

function fiNewInfo(C, predicate, action, state) {
    try {
        return C.info.getConstructor(C.has, C.act).newInstance(predicate, action)
    } catch (e) { }

    try {
        return new C.info(predicate, state)
    } catch (e) {
        console.error('[fluid_interaction] 构造 InteractionInformation 失败：' + e)
    }

    return null
}

function fiRegister(rule) {
    if (!FI_READY) {
        FI_PENDING.push(rule)
        return
    }

    try {
        fiRegisterNow(rule)
    } catch (e) {
        FI_FAIL++
        console.error('[fluid_interaction] 注册规则时出错，已跳过：' + rule.fluid + ' → ' + e)
    }
}

function fiRegisterNow(rule) {
    var C = fiClasses()
    var label = rule.fluid + ' + ' + rule.blocks.join(' / ') + ' -> ' + rule.result

    var type = fiFluidType(C, rule.fluid)
    if (type == null) {
        FI_FAIL++
        console.error('[fluid_interaction] 找不到流体 "' + rule.fluid + '"，规则已跳过：' + label)
        return
    }

    var blocks = []
    var tags = []

    for (var i = 0; i < rule.blocks.length; i++) {
        var raw = '' + rule.blocks[i]

        if (raw.charAt(0) === '#') {
            var tagRl = fiId(C, raw.substring(1))
            if (tagRl == null) {
                FI_FAIL++
                console.error('[fluid_interaction] 标签写法错误："' + raw + '"，规则已跳过：' + label)
                return
            }
            tags.push(C.tagKey.create(C.registries.BLOCK, tagRl))
            continue
        }

        var bRl = fiId(C, raw)
        var block = (bRl == null) ? null : C.builtin.BLOCK.get(bRl)
        if (block == null || block === C.blocksClass.AIR) {
            FI_FAIL++
            console.error('[fluid_interaction] 找不到方块 "' + raw + '"，规则已跳过：' + label)
            return
        }

        var key = C.builtin.BLOCK.getKey(block)
        if (key == null) {
            FI_FAIL++
            console.error('[fluid_interaction] 方块 "' + raw + '" 没有注册 ID，规则已跳过：' + label)
            return
        }
        blocks.push('' + key)
    }

    if (blocks.length === 0 && tags.length === 0) {
        FI_FAIL++
        console.error('[fluid_interaction] block 是空的，规则已跳过：' + label)
        return
    }

    // 输出
    var state = fiResultState(C, rule.result, rule.options.resultType)
    if (state == null) {
        FI_FAIL++
        console.error('[fluid_interaction] 输出 "' + rule.result + '" 既不是方块也不是流体，规则已跳过：' + label)
        return
    }

    var fizz = rule.options.sound !== false

    // 判定
    var predicate = fiFunction(C.has, function (level, currentPos, relativePos, currentState) {
        try {
            if (relativePos != null && fiStateMatch(C, level.getBlockState(relativePos), blocks, tags)) return true

            for (var d = 0; d < C.dirs.length; d++) {
                if (fiStateMatch(C, level.getBlockState(currentPos.relative(C.dirs[d])), blocks, tags)) return true
            }
        } catch (e) {
            if (!FI_PRED_WARNED) {
                FI_PRED_WARNED = true
                console.warn('[fluid_interaction] 判定时出错（已忽略）：' + e)
            }
        }
        return false
    })

    // 执行
    var action = fiFunction(C.act, function (level, currentPos, relativePos, currentState) {
        var key = '' + currentPos

        if (FI_BUSY[key] === true) return

        FI_BUSY[key] = true
        try {
            level.setBlockAndUpdate(currentPos, state)
            if (fizz) level.levelEvent(1501, currentPos, 0)
        } finally {
            delete FI_BUSY[key]
        }
    })

    var info = fiNewInfo(C, predicate, action, state)
    if (info == null) {
        FI_FAIL++
        console.error('[fluid_interaction] 组装失败，规则已跳过：' + label)
        return
    }

    try {
        C.registry.addInteraction(type, info)
    } catch (e) {
        FI_FAIL++
        console.error('[fluid_interaction] addInteraction 失败：' + label + ' → ' + e)
        return
    }

    FI_OK++

    if (rule.jei != null && rule.jei.id != null)
        skyRule(rule.jei.id, rule.jei.spec)

    console.info('[fluid_interaction] 已注册：' + label)
}


StartupEvents.postInit(function (event) {
    FI_READY = true

    // 规则表
    for (var i = 0; i < FLUID_INTERACTIONS.length; i++) {
        var rule = FLUID_INTERACTIONS[i]

        if (rule && rule.fluid && rule.block && rule.result) {
            registerFluidInteraction(rule.fluid, rule.block, rule.result, rule.options)
        } else {
            FI_FAIL++
            console.warn('[fluid_interaction] 第 ' + (i + 1) + ' 条规则缺少 fluid / block / result，已跳过')
        }
    }

    var queued = FI_PENDING.splice(0, FI_PENDING.length)
    for (var j = 0; j < queued.length; j++) {
        fiRegister(queued[j])
    }

    // 自检
    console.info('[fluid_interaction] 完成：成功 ' + FI_OK + ' 条，失败 ' + FI_FAIL + ' 条'
        + '，已登记 JEI 条目 ' + skyRuleCountByType('fluid_interaction') + ' 条'
        + '（报错头部为[fluid_interaction]）')
})
