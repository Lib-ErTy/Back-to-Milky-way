const UNIFY = [
  {
    ores: {
      'create:zinc_ore': 'create:raw_zinc',
      'create:deepslate_zinc_ore': 'create:raw_zinc',
      'alltheores:nether_zinc_ore': 'create:raw_zinc',
      'alltheores:end_zinc_ore': 'create:raw_zinc'
    },
    ban: [
      { id: 'alltheores:zinc_ingot', to: 'create:zinc_ingot' },
      { id: 'alltheores:zinc_nugget', to: 'create:zinc_nugget' },
      { id: 'alltheores:zinc_block', to: 'create:zinc_block' },
      { id: 'alltheores:raw_zinc', to: 'create:raw_zinc' },
      { id: 'alltheores:zinc_plate', to: 'createaddition:zinc_sheet' },
      { id: 'exdeorum:zinc_ore_chunk', to: null }
    ]
  },
  {
    ores: {
      'mekanism:lead_ore': 'mekanism:raw_lead',
      'mekanism:deepslate_lead_ore': 'mekanism:raw_lead',
      'alltheores:nether_lead_ore': 'mekanism:raw_lead',
      'alltheores:end_lead_ore': 'mekanism:raw_lead'
    },
    ban: [
      { id: 'alltheores:lead_crystal', to: 'mekanism:crystal_lead' },
      { id: 'alltheores:lead_shard', to: 'mekanism:shard_lead' },
      { id: 'alltheores:lead_clump', to: 'mekanism:clump_lead' },
      { id: 'alltheores:dirty_lead_dust', to: 'mekanism:dirty_dust_lead' },
      { id: 'exdeorum:lead_ore_chunk', to: null }
    ]
  },
  {
    ores: {
      'alltheores:aluminum_ore': 'alltheores:raw_aluminum',
      'alltheores:deepslate_aluminum_ore': 'alltheores:raw_aluminum',
      'alltheores:nether_aluminum_ore': 'alltheores:raw_aluminum',
      'alltheores:end_aluminum_ore': 'alltheores:raw_aluminum',
      'alltheores:other_aluminum_ore': 'alltheores:raw_aluminum'
    },
    ban: [
      { id: 'exdeorum:aluminum_ore_chunk', to: null }
    ]
  },
  {
    ores: {
      'alltheores:nickel_ore': 'alltheores:raw_nickel',
      'alltheores:deepslate_nickel_ore': 'alltheores:raw_nickel',
      'alltheores:nether_nickel_ore': 'alltheores:raw_nickel',
      'alltheores:end_nickel_ore': 'alltheores:raw_nickel',
      'alltheores:other_nickel_ore': 'alltheores:raw_nickel'
    },
    ban: [
      { id: 'exdeorum:nickel_ore_chunk', to: null }
    ]
  },
  {
    ores: {
      'mekanism:fluorite_ore': 'mekanism:fluorite_gem',
      'mekanism:deepslate_fluorite_ore': 'mekanism:fluorite_gem'
    },
    ban: []
  },
  {
    ores: {
      'alltheores:iridium_ore': 'alltheores:raw_iridium',
      'alltheores:deepslate_iridium_ore': 'alltheores:raw_iridium',
      'alltheores:nether_iridium_ore': 'alltheores:raw_iridium',
      'alltheores:end_iridium_ore': 'alltheores:raw_iridium',
      'alltheores:other_iridium_ore': 'alltheores:raw_iridium'
    },
    ban: [
      { id: 'exdeorum:iridium_ore_chunk', to: null }
    ]
  },
  {
    ores: {
      'mekanism:osmium_ore': 'mekanism:raw_osmium',
      'mekanism:deepslate_osmium_ore': 'mekanism:raw_osmium',
      'alltheores:nether_osmium_ore': 'mekanism:raw_osmium',
      'alltheores:end_osmium_ore': 'mekanism:raw_osmium'
    },
    ban: [
      { id: 'alltheores:osmium_crystal', to: 'mekanism:crystal_osmium' },
      { id: 'alltheores:osmium_shard', to: 'mekanism:shard_osmium' },
      { id: 'alltheores:osmium_clump', to: 'mekanism:clump_osmium' },
      { id: 'alltheores:dirty_osmium_dust', to: 'mekanism:dirty_dust_osmium' },
      { id: 'exdeorum:osmium_ore_chunk', to: null }
    ]
  },
  {
    ores: {
      'mekanism:tin_ore': 'mekanism:raw_tin',
      'mekanism:deepslate_tin_ore': 'mekanism:raw_tin',
      'alltheores:nether_tin_ore': 'mekanism:raw_tin',
      'alltheores:end_tin_ore': 'mekanism:raw_tin'
    },
    ban: [
      { id: 'alltheores:tin_crystal', to: 'mekanism:crystal_tin' },
      { id: 'alltheores:tin_shard', to: 'mekanism:shard_tin' },
      { id: 'alltheores:tin_clump', to: 'mekanism:clump_tin' },
      { id: 'alltheores:dirty_tin_dust', to: 'mekanism:dirty_dust_tin' },
      { id: 'exdeorum:tin_ore_chunk', to: null }
    ]
  },
  {
    ores: {
      'mekanism:uranium_ore': 'mekanism:raw_uranium',
      'mekanism:deepslate_uranium_ore': 'mekanism:raw_uranium',
      'alltheores:nether_uranium_ore': 'mekanism:raw_uranium',
      'alltheores:end_uranium_ore': 'mekanism:raw_uranium'
    },
    ban: [
      { id: 'alltheores:uranium_crystal', to: 'mekanism:crystal_uranium' },
      { id: 'alltheores:uranium_shard', to: 'mekanism:shard_uranium' },
      { id: 'alltheores:uranium_clump', to: 'mekanism:clump_uranium' },
      { id: 'alltheores:dirty_uranium_dust', to: 'mekanism:dirty_dust_uranium' },
      { id: 'exdeorum:uranium_ore_chunk', to: null }
    ]
  },
  {
    ores: {
      'alltheores:silver_ore': 'mekmm:raw_silver',
      'alltheores:deepslate_silver_ore': 'mekmm:raw_silver',
      'alltheores:nether_silver_ore': 'mekmm:raw_silver',
      'alltheores:end_silver_ore': 'mekmm:raw_silver',
      'alltheores:other_silver_ore': 'mekmm:raw_silver'
    },
    ban: []
  },
  {
    ores: {
      'mekanism_extras:naquadah_ore': 'mekanism_extras:raw_naquadah',
      'mekanism_extras:end_naquadah_ore': 'mekanism_extras:raw_naquadah'
    },
    ban: []
  },
  {
    ores: {
      'mysticalagriculture:inferium_ore': 'mysticalagriculture:inferium_essence',
      'mysticalagriculture:deepslate_inferium_ore': 'mysticalagriculture:inferium_essence',
      'mysticalagradditions:nether_inferium_ore': 'mysticalagriculture:inferium_essence',
      'mysticalagradditions:end_inferium_ore': 'mysticalagriculture:inferium_essence'
    },
    ban: []
  },
  {
    ores: {
      'mysticalagriculture:prosperity_ore': 'mysticalagriculture:prosperity_shard',
      'mysticalagriculture:deepslate_prosperity_ore': 'mysticalagriculture:prosperity_shard',
      'mysticalagradditions:nether_prosperity_ore': 'mysticalagriculture:prosperity_shard',
      'mysticalagradditions:end_prosperity_ore': 'mysticalagriculture:prosperity_shard'
    },
    ban: []
  },
  {
    ores: {},
    ban: [
      { id: 'mysticalagriculture:soulium_ore', to: null }
    ]
  }
]

const PURGE_RECIPES = [
  'alltheores:processing/lead/slurry/dirty/from_raw_block',
  'alltheores:processing/lead/slurry/dirty/from_ore',
  'alltheores:processing/lead/slurry/dirty/from_raw',
  'alltheores:processing/lead/slurry/from_dirty',
  'alltheores:processing/lead/crystal/from_slurry',
  'alltheores:processing/osmium/slurry/dirty/from_raw_block',
  'alltheores:processing/osmium/slurry/dirty/from_ore',
  'alltheores:processing/osmium/slurry/dirty/from_raw',
  'alltheores:processing/osmium/slurry/from_dirty',
  'alltheores:processing/osmium/crystal/from_slurry',
  'alltheores:processing/tin/slurry/dirty/from_raw_block',
  'alltheores:processing/tin/slurry/dirty/from_ore',
  'alltheores:processing/tin/slurry/dirty/from_raw',
  'alltheores:processing/tin/slurry/from_dirty',
  'alltheores:processing/tin/crystal/from_slurry',
  'alltheores:processing/uranium/slurry/dirty/from_raw_block',
  'alltheores:processing/uranium/slurry/dirty/from_ore',
  'alltheores:processing/uranium/slurry/dirty/from_raw',
  'alltheores:processing/uranium/slurry/from_dirty',
  'alltheores:processing/uranium/crystal/from_slurry'
]

const EXTRA_BANNED = [
  'alltheores:sapphire',
  'alltheores:sapphire_block',
  'alltheores:sapphire_dust',
  'alltheores:sapphire_ore',
  'alltheores:deepslate_sapphire_ore',
  'mysticalagriculture:sapphire_seeds',
  'mysticalagriculture:sapphire_essence',
  'alltheores:ruby',
  'alltheores:ruby_block',
  'alltheores:ruby_dust',
  'alltheores:ruby_ore',
  'alltheores:deepslate_ruby_ore',
  'mysticalagriculture:ruby_seeds',
  'mysticalagriculture:ruby_essence',
  'alltheores:peridot',
  'alltheores:peridot_block',
  'alltheores:peridot_dust',
  'alltheores:peridot_ore',
  'alltheores:deepslate_peridot_ore',
  'mekanism:silver_ore',
  'mekanism:deepslate_silver_ore',
  'mysticalagriculture:soulium_ore',
  'mysticalagriculture:soulium_block',
  'mysticalagriculture:soulium_ingot_block',
  'mysticalagriculture:soulium_ingot',
  'mysticalagriculture:soulium_nugget',
  'mysticalagriculture:soulium_gemstone',
  'mysticalagriculture:soulium_gemstone_block',
  'mysticalagriculture:soulium_dust',
  'mysticalagriculture:soulium_seed_base',
  'mysticalagriculture:soulium_dagger',
  'mysticalagriculture:soul_dust',
  'mysticalagriculture:soul_glass',
  'mysticalagriculture:soulstone',
  'mysticalagriculture:soulstone_cracked_bricks',
  'mysticalagriculture:soulstone_chiseled_bricks',
  'mysticalagriculture:soulstone_bricks',
  'mysticalagriculture:soulstone_bricks_slab',
  'mysticalagriculture:soulstone_bricks_stairs',
  'mysticalagriculture:soulstone_bricks_wall',
  'mysticalagriculture:soulstone_cobble',
  'mysticalagriculture:soulstone_cobble_slab',
  'mysticalagriculture:soulstone_cobble_stairs',
  'mysticalagriculture:soulstone_cobble_wall',
  'mysticalagriculture:soulstone_slab',
  'mysticalagriculture:soulstone_smooth',
  'mysticalagriculture:soulstone_smooth_slab',
  'mysticalagriculture:soulstone_stairs',
  'mysticalagriculture:hostile_soulium_dagger',
  'mysticalagriculture:passive_soulium_dagger',
  'mysticalagradditions:molten_soulium_bucket',
  'mysticalagriculture:tilling_aoe_iii_augment',
  'mysticalagriculture:wither_resistance_augment',
  'mysticalagriculture:pathing_aoe_iv_augment',
  'mysticalagriculture:tilling_aoe_ii_augment',
  'mysticalagriculture:slowness_resistance_augment',
  'mysticalagriculture:pathing_aoe_ii_augment',
  'mysticalagriculture:fire_resistance_augment',
  'mysticalagriculture:absorption_v_augment',
  'mysticalagriculture:haste_ii_augment',
  'mysticalagriculture:water_breathing_augment',
  'mysticalagriculture:health_boost_v_augment',
  'mysticalagriculture:no_fall_damage_augment',
  'mysticalagriculture:jump_boost_iii_augment',
  'mysticalagriculture:jump_boost_i_augment',
  'mysticalagriculture:strength_i_augment',
  'mysticalagriculture:attack_aoe_i_augment',
  'mysticalagriculture:mining_aoe_iii_augment',
  'mysticalagriculture:mining_fatigue_resistance_augment',
  'mysticalagriculture:weakness_resistance_augment',
  'mysticalagriculture:speed_i_augment',
  'mysticalagriculture:hunger_resistance_augment',
  'mysticalagriculture:luck_ii_augment',
  'mysticalagriculture:pathing_aoe_iii_augment',
  'mysticalagriculture:speed_ii_augment',
  'mysticalagriculture:luck_i_augment',
  'mysticalagriculture:mining_aoe_i_augment',
  'mysticalagriculture:attack_aoe_ii_augment',
  'mysticalagriculture:health_boost_iii_augment',
  'mysticalagriculture:pathing_aoe_i_augment',
  'mysticalagriculture:blindness_resistance_augment',
  'mysticalagriculture:strength_iii_augment',
  'mysticalagriculture:mining_aoe_iv_augment',
  'mysticalagriculture:tilling_aoe_i_augment',
  'mysticalagriculture:mining_aoe_ii_augment',
  'mysticalagriculture:speed_iii_augment',
  'mysticalagriculture:tilling_aoe_iv_augment',
  'mysticalagriculture:absorption_iii_augment',
  'mysticalagriculture:attack_aoe_iii_augment',
  'mysticalagriculture:health_boost_iv_augment',
  'mysticalagriculture:haste_iii_augment',
  'mysticalagriculture:luck_iii_augment',
  'mysticalagriculture:absorption_ii_augment',
  'mysticalagriculture:nausea_resistance_augment',
  'mysticalagriculture:night_vision_augment',
  'mysticalagriculture:slow_falling_augment',
  'mysticalagriculture:jump_boost_ii_augment',
  'mysticalagriculture:absorption_iv_augment',
  'mysticalagriculture:poison_resistance_augment',
  'mysticalagriculture:health_boost_i_augment',
  'mysticalagriculture:flight_augment',
  'mysticalagriculture:strength_ii_augment',
  'mysticalagriculture:absorption_i_augment',
  'mysticalagriculture:haste_i_augment',
  'mysticalagriculture:health_boost_ii_augment',
  'mysticalagriculture:blaze_seeds',
  'mysticalagriculture:fire_seeds',
  'mysticalagriculture:honey_seeds',
  'mysticalagriculture:air_seeds',
  'mysticalagriculture:skeleton_seeds',
  'mysticalagriculture:fish_seeds',
  'mysticalagriculture:squid_seeds',
  'mysticalagriculture:dragon_egg_seeds',
  'mysticalagriculture:chicken_seeds',
  'mysticalagriculture:nether_star_seeds',
  'mysticalagriculture:nether_seeds',
  'mysticalagriculture:zombie_seeds',
  'mysticalagriculture:rabbit_seeds',
  'mysticalagriculture:wither_skeleton_seeds',
  'mysticalagriculture:ice_seeds',
  'mysticalagriculture:end_seeds',
  'mysticalagriculture:wood_seeds',
  'mysticalagriculture:ghast_seeds',
  'mysticalagriculture:earth_seeds',
  'mysticalagriculture:enderman_seeds',
  'mysticalagriculture:dye_seeds',
  'mysticalagriculture:water_seeds',
  'mysticalagriculture:dirt_seeds',
  'mysticalagriculture:prismarine_seeds',
  'mysticalagriculture:turtle_seeds',
  'mysticalagriculture:deepslate_seeds',
  'mysticalagriculture:pig_seeds',
  'mysticalagriculture:spider_seeds',
  'mysticalagriculture:creeper_seeds',
  'mysticalagriculture:nature_seeds',
  'mysticalagriculture:sheep_seeds',
  'mysticalagriculture:experience_seeds',
  'mysticalagriculture:limestone_seeds',
  'mysticalagriculture:stone_seeds',
  'mysticalagriculture:coral_seeds',
  'mysticalagriculture:cow_seeds',
  'mysticalagriculture:slime_seeds',
  'mysticalagriculture:armadillo_seeds',
  'mysticalagriculture:breeze_seeds',
  'mysticalagriculture:peridot_seeds',
  'mysticalagriculture:phantom_seeds',
  'mysticalagriculture:sculk_seeds',
  'mysticalagriculture:soulium_seeds'
]

const ORE_DROPS = {}

UNIFY.forEach(function (m) {
  for (var k in m.ores) {
    ORE_DROPS[k] = m.ores[k]
  }
})

BlockEvents.drops(function (event) {
  var target = ORE_DROPS[event.block.id]
  if (!target) return
  event.getDrops().clear()
  event.drop(Item.of(target))
})

ServerEvents.recipes(function (event) {
  PURGE_RECIPES.forEach(function (id) {
    event.remove({ id: id })
  })
  EXTRA_BANNED.forEach(function (id) {
    event.remove({ output: id })
    event.remove({ input: id })
  })
  UNIFY.forEach(function (m) {
    m.ban.forEach(function (b) {
      if (b.to) event.replaceInput({}, b.id, b.to)
      event.remove({ output: b.id })
      if (!b.to) event.remove({ input: b.id })
    })
  })
})

RecipeViewerEvents.removeEntriesCompletely('item', function (event) {
  EXTRA_BANNED.forEach(function (id) {
    event.remove(id)
  })
  UNIFY.forEach(function (m) {
    m.ban.forEach(function (b) {
      event.remove(b.id)
    })
  })
})
