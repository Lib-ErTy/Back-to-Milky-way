function skyRcRules() {
    var raw
    try {
        raw = '' + global.sky_jei_records
    } catch (e) {
        raw = ''
    }

    if (raw === '' || raw === 'null' || raw === 'undefined') {
        console.warn('[right_click] 读不到 global.sky_jei_records')
        return []
    }

    var all
    try {
        all = JSON.parse(raw)
    } catch (e) {
        console.error('[right_click] global.sky_jei_records 解析失败：' + e)
        return []
    }

    var out = []
    var ids = Object.keys(all)
    for (var i = 0; i < ids.length; i++) {
        var r = all[ids[i]]
        if (r != null && r.type === 'right_click')
            out.push(r)
    }
    return out
}

function getStackCount(stack) {
    if (stack == null)
        return 0

    let c = stack.count
    if (typeof c == 'number')
        return c

    try {
        const f = stack.getClass().getDeclaredField('count')
        f.setAccessible(true)
        return f.getInt(stack)
    } catch (e) {
        return 0
    }
}

function getHeldItemCount(player) {
    if (!player)
        return 0
    if (player.isCreative())
        return 1
    const main = getStackCount(player.mainHandItem)
    if (main > 0)
        return main
    return getStackCount(player.offHandItem)
}

function popFromFace(block, output, direction, times) {
    for (let i = 0; i < times; i++)
        block.popItemFromFace(output, direction)
}

var SKY_RC_FACE_WARNED = false

function rightClickFace(event) {
    var d = event.direction
    if (d == null && event.getFacing != null) d = event.getFacing()
    if (d == null && event.hitResult != null && event.hitResult.direction != null) d = event.hitResult.direction
    if (d == null && event.hitResult != null && event.hitResult.getDirection != null) d = event.hitResult.getDirection()

    if (d == null) {
        if (!SKY_RC_FACE_WARNED) {
            SKY_RC_FACE_WARNED = true
            console.warn('[right_click] 取不到右键面（event.direction=' + event.direction
                + '，getFacing=' + (event.getFacing != null ? event.getFacing() : 'n/a')
                + '，hitResult=' + event.hitResult + '）')
        }
        d = 'up'
    }
    return d
}

function consumeHeld(player, hand, stack, times) {
    if (player.isCreative() || stack == null || times <= 0)
        return

    var damageable = false
    try {
        damageable = stack.isDamageableItem != null && stack.isDamageableItem()
    } catch (e) {
        damageable = false
    }

    if (damageable) {
        player.damageHeldItem(hand, times)
        return
    }

    var left = (stack.count | 0) - times
    stack.count = left < 0 ? 0 : left
}

function rightClickTransform(rule) {
    const handItem = rule.item
    const output = rule.output
    const consume = rule.consume !== false
    const setBlock = rule.setBlock

    BlockEvents.rightClicked(rule.block, event => {
        const { block, item, player, hand } = event

        if (item != handItem)
            return

        if (getHeldItemCount(player) <= 0)
            return

        const times = (consume && setBlock == null && player.isShiftKeyDown())
            ? getHeldItemCount(player) : 1

        popFromFace(block, output, rightClickFace(event), times)

        if (setBlock != null)
            block.set(setBlock)

        if (consume)
            consumeHeld(player, hand, item, times)

        event.cancel()
    })
}

function rightClickSetBlock(rule) {
    BlockEvents.rightClicked(rule.block, event => {
        const { block, item, player, hand } = event

        if (item != rule.item)
            return
        block.set(rule.output)
        consumeHeld(player, hand, item, 1)
        event.cancel()
    })
}

function rightClickFillBlazeBurner(rule) {
    BlockEvents.rightClicked(rule.block, event => {
        const { block, item, player, hand } = event

        if (item != rule.item)
            return

        if (getHeldItemCount(player) <= 0)
            return

        block.set('minecraft:air')
        consumeHeld(player, hand, item, 1)
        player.give(rule.output)
        event.cancel()
    })
}

const BURN_TIME = 200 * 128

function rightClickFuelBlazeBurner(rule) {
    BlockEvents.rightClicked(rule.block, event => {
        const { block, item, player, hand } = event

        if (item != rule.item)
            return

        if (getHeldItemCount(player) <= 0)
            return

        let be = block.getEntity()
        if (be == null || !be.getClass)
            return

        let fuelField = null
        let timeField = null
        let fields = be.getClass().getDeclaredFields()
        for (let i = 0; i < fields.length; i++) {
            if (fields[i].name == 'activeFuel') fuelField = fields[i]
            else if (fields[i].name == 'remainingBurnTime') timeField = fields[i]
        }
        if (fuelField == null || timeField == null)
            return

        fuelField.setAccessible(true)
        timeField.setAccessible(true)

        if ('' + fuelField.get(be) != 'NONE')
            return

        let fuelType = null
        let consts = fuelField.getType().getEnumConstants()
        for (let i = 0; i < consts.length; i++) {
            if ('' + consts[i] == 'NORMAL') fuelType = consts[i]
        }
        if (fuelType == null)
            return

        fuelField.set(be, fuelType)
        timeField.setInt(be, BURN_TIME)

        be.updateBlockState()

        consumeHeld(player, hand, item, 1)
        event.cancel()
    })
}

const SKY_RC_RULES = skyRcRules()
var SKY_RC_OK = 0
var SKY_RC_SKIP = 0

for (var i = 0; i < SKY_RC_RULES.length; i++) {
    var rule = SKY_RC_RULES[i]

    switch (rule.kind) {
        case 'transform':
            rightClickTransform(rule)
            SKY_RC_OK++
            break
        case 'set_block':
            rightClickSetBlock(rule)
            SKY_RC_OK++
            break
        case 'blaze_fill':
            rightClickFillBlazeBurner(rule)
            SKY_RC_OK++
            break
        case 'blaze_fuel':
            rightClickFuelBlazeBurner(rule)
            SKY_RC_OK++
            break
        default:
            SKY_RC_SKIP++
            console.warn('[right_click] 规则 ' + rule.id + ' 的 kind 错误（' + rule.kind + '），已跳过')
            break
    }
}

console.info('[right_click] 已注册 ' + SKY_RC_OK + ' 条右键行为'
    + (SKY_RC_SKIP > 0 ? '，跳过 ' + SKY_RC_SKIP + ' 条' : ''))
