StartupEvents.registry( 'item' , event => {
    event.create('sky_core:void_dust')
        .displayName('虚空粉尘')

    event.create('sky_core:void_flake')
        .displayName('虚空物质片')
    
    event.create('sky_core:hard_ore_plank')
        .displayName('坚硬矿物原胚')

    event.create('sky_core:void_fuels')
        .displayName('虚空燃料')
        .burnTime('9600t')

    event.create('sky_core:nether_star_base')
        .displayName('下界之星基底')
    
    event.create('sky_core:alloy_reinforced_atomic')
        .displayName('强化原子合金')

    event.create('sky_core:dimension_core_base')
        .displayName('维度核心基板')
    
    event.create('sky_core:overworld_core')
        .displayName('主世界核心')

    event.create('sky_core:nether_core')
        .displayName('地狱核心')

    event.create('sky_core:end_core')
        .displayName('末地核心')
    
    event.create('sky_core:blaze_alloy')
        .displayName('烈焰合金')
})