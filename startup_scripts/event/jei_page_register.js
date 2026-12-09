const SKY_JEI_RECORDS = {}

function skyJeiList(value) {
    if (value == null)
        return []

    if (Object.prototype.toString.call(value) === '[object Array]') {
        var out = []
        for (var i = 0; i < value.length; i++)
            out.push('' + value[i])
        return out
    }

    return ['' + value]
}

function skyJeiFlush() {
    try {
        global.sky_jei_records = JSON.stringify(SKY_JEI_RECORDS)
    } catch (e) {
        console.error('[sky_jei] 规则表序列化失败：' + e)
    }
}

/*
 * @param {string} id
 * @param {object} spec
 * @returns {object}
*/

function skyRule(id, spec) {
    spec = spec || {}

    if (id == null || '' + id === '') {
        console.error('[sky_jei] skyRule() 没有id')
        return spec
    }

    var rec = {}
    var specKeys = Object.keys(spec)
    for (var i = 0; i < specKeys.length; i++)
        rec[specKeys[i]] = spec[specKeys[i]]

    rec.id = '' + id
    rec.type = spec.type == null ? null : '' + spec.type
    rec.page = spec.page == null ? null : '' + spec.page
    rec.template = '' + (spec.template == null ? 'default' : spec.template)
    rec.inputs = skyJeiList(spec.inputs !== undefined ? spec.inputs : spec.input)
    rec.outputs = skyJeiList(spec.outputs !== undefined ? spec.outputs : spec.output)
    rec.catalysts = skyJeiList(spec.catalysts !== undefined ? spec.catalysts : spec.catalyst)
    rec.note = spec.note == null ? null : '' + spec.note

    if (rec.page == null)
        console.warn('[sky_jei] ' + rec.id + ' 没有指定 page')

    var old = SKY_JEI_RECORDS[rec.id]
    if (old != null && old.page !== rec.page)
        console.warn('[sky_jei] ' + rec.id + ' 被注册到了不同页面（' + old.page + ' → ' + rec.page + '）')

    SKY_JEI_RECORDS[rec.id] = rec
    skyJeiFlush()

    return spec
}

function skyPath(id) {
    var s = '' + id
    var i = s.indexOf(':')
    return i < 0 ? s : s.substring(i + 1)
}

function skyRuleCount() {
    return Object.keys(SKY_JEI_RECORDS).length
}

function skyRuleCountByType(type) {
    var n = 0
    var ids = Object.keys(SKY_JEI_RECORDS)
    for (var i = 0; i < ids.length; i++) {
        if (SKY_JEI_RECORDS[ids[i]].type === type)
            n++
    }
    return n
}
