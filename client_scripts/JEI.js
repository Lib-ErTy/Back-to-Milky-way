var SKY_JEI_CACHE_RAW = null
var SKY_JEI_CACHE = {}

function skyJeiRecords() {
    var raw
    try {
        raw = '' + global.sky_jei_records
    } catch (e) {
        raw = ''
    }

    if (raw === '' || raw === 'null' || raw === 'undefined') {
        if (SKY_JEI_CACHE_RAW !== raw) {
            console.warn('[sky_jei] 规则表未加载')
            SKY_JEI_CACHE_RAW = raw
            SKY_JEI_CACHE = {}
        }
        return SKY_JEI_CACHE
    }

    if (raw === SKY_JEI_CACHE_RAW)
        return SKY_JEI_CACHE

    try {
        SKY_JEI_CACHE = JSON.parse(raw)
    } catch (e) {
        console.error('[sky_jei] global.sky_jei_records 解析失败：' + e)
        SKY_JEI_CACHE = {}
    }
    SKY_JEI_CACHE_RAW = raw

    return SKY_JEI_CACHE
}

function skyJeiRecordById(id) {
    var all = skyJeiRecords()
    var key = '' + id
    return all[key] == null ? null : all[key]
}

function skyJeiMakeLayout(record, template) {
    return function (layout) {
        template(layout, record)
    }
}

function skyJeiMakeDraw(page) {
    return function (recipe, slotView, guiGraphics, mouseX, mouseY) {
        page.draw(recipe, slotView, guiGraphics, mouseX, mouseY)
    }
}

function skyJeiMakeModify(list) {
    return function (wrapper) {
        for (var i = 0; i < list.length; i++) {
            var record = list[i]
            var template = SKY_JEI_TEMPLATES[record.template]
            if (template == null) {
                console.warn('[sky_jei] ' + record.id + ' 使用了不存在的模板 "' + record.template + '"，改用 default')
                template = SKY_JEI_TEMPLATES.default
            }
            wrapper.add(record.id, skyJeiMakeLayout(record, template))
        }
    }
}

function skyJeiProgressBar(guiGraphics, x, y) {
    guiGraphics.blit('sky_jei:textures/gui/base_progress_empty.png', x, y, 0, 0, 24, 16, 24, 16)
    var progress = (Date.now() % 500) / 500
    var w = Math.floor(24 * progress)
    if (w > 0)
        guiGraphics.blit('sky_jei:textures/gui/base_progress_filled.png', x, y, 0, 0, w, 16, 24, 16)
}

var SKY_JEI_MINECRAFT = null

function skyJeiFont() {
    if (SKY_JEI_MINECRAFT == null)
        SKY_JEI_MINECRAFT = Java.loadClass('net.minecraft.client.Minecraft')
    return SKY_JEI_MINECRAFT.getInstance().font
}

function skyJeiDrawNote(recipe, guiGraphics, rightEdge) {
    var rec = skyJeiRecordById(recipe.getId())
    if (rec == null || rec.note == null)
        return

    var font = skyJeiFont()
    var text = '' + rec.note
    var note = Text.gray(text)
    var x = rightEdge - font.width(note)
    guiGraphics.drawStringWithBackdrop(font, note, x, 58, font.width(note), SKY_JEI_NOTE_COLOR)
}

const SKY_JEI_FLUID_ARROW_X = 57
const SKY_JEI_FLUID_ARROW_Y = 30
const SKY_JEI_FLUID_SLOT_X = 60
const SKY_JEI_FLUID_SLOT_Y = 6

const SKY_JEI_NOTE_COLOR = 0xFFAAAAAA | 0

const SKY_JEI_PAGES = [
    {
        id: 'sky_jei:fliud_interaction',
        title: '流体转化',
        icon: 'minecraft:water_bucket',
        catalysts: ['minecraft:water_bucket', 'sky_core:void_fluid_bucket', 'minecraft:lava_bucket'],
        draw: (recipe, slotView, guiGraphics, mouseX, mouseY) => {
            skyJeiProgressBar(guiGraphics, SKY_JEI_FLUID_ARROW_X, SKY_JEI_FLUID_ARROW_Y)
            skyJeiDrawNote(recipe, guiGraphics, 150)
        }
    },
    {
        id: 'sky_jei:right_click',
        title: '右键',
        icon: 'create:brass_hand',
        catalysts: ['create:brass_hand'],
        draw: (recipe, slotView, guiGraphics, mouseX, mouseY) => {
            skyJeiProgressBar(guiGraphics, 74, 30)
            skyJeiDrawNote(recipe, guiGraphics, 150)
        }
    }
]

const SKY_JEI_TEMPLATES = {
    fluid_interaction: (layout, record) => {
        skyJeiSlot(layout, 'input', record, 0, 0, 30)
        skyJeiFluidSlot(layout, record, SKY_JEI_FLUID_SLOT_X, SKY_JEI_FLUID_SLOT_Y)
        skyJeiSlot(layout, 'output', record, 0, 120, 30)
    },

    right_click: (layout, record) => {
        skyJeiSlot(layout, 'input', record, 0, 0, 30)
        skyJeiSlot(layout, 'input', record, 1, 30, 30)
        skyJeiSlot(layout, 'output', record, 0, 120, 30)
    },

    default: (layout, record) => {
        var inputs = record.inputs == null ? [] : record.inputs
        var outputs = record.outputs == null ? [] : record.outputs

        for (var i = 0; i < inputs.length; i++)
            skyJeiSlot(layout, 'input', record, i, i * 30, 30)
        for (var j = 0; j < outputs.length; j++)
            skyJeiSlot(layout, 'output', record, j, 120 + j * 30, 30)
    }
}

function skyJeiItemStack(id) {
    var stack = null
    try {
        stack = Item.of('' + id)
    } catch (e) {
        stack = null
    }
    return (stack == null || stack.isEmpty()) ? null : stack
}

function skyJeiAddItem(layout, role, id, x, y, ownerId) {
    var stack = skyJeiItemStack(id)
    if (stack == null) {
        console.warn('[sky_jei] ' + ownerId + ' 的 ' + role + ' 物品 "' + id + '" 取不到，已跳过')
        return
    }
    var slot = role === 'output' ? layout.addOutput(x, y) : layout.addInput(x, y)
    slot.addItemStack(stack)
}

function skyJeiSlot(layout, role, record, index, x, y) {
    var list = role === 'output' ? record.outputs : record.inputs
    if (list == null || index >= list.length)
        return

    var id = list[index]
    if (id == null)
        return

    skyJeiAddItem(layout, role, id, x, y, record.id)
}

function skyJeiFluidSlot(layout, record, x, y) {
    var id = record.fluid
    if (id == null) {
        console.warn('[sky_jei] ' + record.id + ' 的记录里没有 fluid，留空')
        return
    }

    var stack = null
    try {
        stack = Fluid.of('' + id)
    } catch (e) {
        stack = null
    }

    if (stack != null && !stack.isEmpty()) {
        layout.addInput(x, y).addFluidStack(stack)
        return
    }

    var bucket = '' + id + '_bucket'
    console.warn('[sky_jei] ' + record.id + ' 的流体 "' + id + '" 取不到，改用 ' + bucket)
    skyJeiAddItem(layout, 'input', bucket, x, y, record.id)
}

KubeJEIEvents.categories(event => {
    for (var i = 0; i < SKY_JEI_PAGES.length; i++) {
        var page = SKY_JEI_PAGES[i]
        var builder = event.create(page.id).setIcon(page.icon).setTitle(page.title)

        for (var c = 0; c < page.catalysts.length; c++)
            builder.addCatalyst(page.catalysts[c])

        builder.setDrawHandler(skyJeiMakeDraw(page))
    }
})

KubeJEIEvents.recipes(event => {
    var records = skyJeiRecords()

    var knownPage = {}
    for (var i = 0; i < SKY_JEI_PAGES.length; i++)
        knownPage[SKY_JEI_PAGES[i].id] = true

    var byPage = {}
    var placed = 0
    var ids = Object.keys(records)

    for (var k = 0; k < ids.length; k++) {
        var r = records[ids[k]]
        if (r == null || r.page == null)
            continue

        if (knownPage[r.page] !== true) {
            console.warn('[sky_jei] 规则 ' + r.id + ' 指定了不存在的页面 "' + r.page + '"，已跳过')
            continue
        }

        if (byPage[r.page] == null)
            byPage[r.page] = []
        byPage[r.page].push(r)
        placed++
    }

    var pageIds = Object.keys(byPage)
    for (var p = 0; p < pageIds.length; p++) {
        event.modify(pageIds[p], skyJeiMakeModify(byPage[pageIds[p]]))
    }

    console.info('[sky_jei] 自动生成 JEI 条目 ' + placed + ' 条，覆盖 ' + pageIds.length + ' 个页面')
})
