StartupEvents.registry('fluid', event => {

    const PathType = Java.loadClass('net.minecraft.world.level.pathfinder.PathType')
    const SoundActions = Java.loadClass('net.neoforged.neoforge.common.SoundActions')
    const SoundEvents = Java.loadClass('net.minecraft.sounds.SoundEvents')

    const voidFluid = event.create('sky_core:void_fluid')

    voidFluid.displayName('虚空流体')

    voidFluid.type(fluid => fluid
        .canExtinguish(false)
        .canDrown(true)
        .canSwim(false)
        .supportsBoating(false)
        .canPushEntity(false)
        .fallDistanceModifier(0.5)
        .canConvertToSource(false)
        .lightLevel(8)
        .density(3000)
        .viscosity(3000)
        .temperature(250)
        .pathType(PathType.BLOCKED)
        .adjacentPathType(PathType.BLOCKED)
        .sound(SoundActions.BUCKET_FILL, SoundEvents.BUCKET_FILL)
        .sound(SoundActions.BUCKET_EMPTY, SoundEvents.BUCKET_EMPTY)
    )

    voidFluid.stillTexture('minecraft:block/water_still')
    voidFluid.flowingTexture('minecraft:block/water_flow')
    voidFluid.tint(0xFF1A0B2E)
    voidFluid.translucent()

    voidFluid.slopeFindDistance(2)
    voidFluid.levelDecreasePerBlock(2)
    voidFluid.explosionResistance(100)
    voidFluid.tickRate(15)

    voidFluid.block.displayName('虚空流体')
    voidFluid.bucketItem.displayName('虚空流体桶')
})
