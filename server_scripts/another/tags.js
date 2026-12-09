ServerEvents.tags( 'item' , event => {
    
    event.add(
        'sky_tag:money',
        [
            'sky_core:copper_coin',
            'sky_core:silver_coin',
            'sky_core:gold_coin',
            'sky_core:diamond_coin',
            'sky_core:netherite_coin',
            'sky_core:ATM_coin',
            'sky_core:vibranium_coin',
            'sky_core:unobtainium_coin',
            'sky_core:piggy_coin',
            'sky_core:luckky_coin'
        ]
    )

    event.add(
        'sky_tag:sieve',
        [
            'exdeorum:oak_sieve',
            'exdeorum:spruce_sieve',
            'exdeorum:birch_sieve',
            'exdeorum:jungle_sieve',
            'exdeorum:acacia_sieve',
            'exdeorum:dark_oak_sieve',
            'exdeorum:mangrove_sieve',
            'exdeorum:cherry_sieve',
            'exdeorum:bamboo_sieve',
            'exdeorum:crimson_sieve',
            'exdeorum:warped_sieve'
        ]
    )

    event.add(
        'sky_tag:compressed_sieve',
        [
            'exdeorum:oak_compressed_sieve',
            'exdeorum:spruce_compressed_sieve',
            'exdeorum:birch_compressed_sieve',
            'exdeorum:jungle_compressed_sieve',
            'exdeorum:acacia_compressed_sieve',
            'exdeorum:dark_oak_compressed_sieve',
            'exdeorum:mangrove_compressed_sieve',
            'exdeorum:cherry_compressed_sieve',
            'exdeorum:bamboo_compressed_sieve',
            'exdeorum:warped_compressed_sieve',
            'exdeorum:crimson_compressed_sieve'
        ]
    )

    Ingredient.all.itemIds.forEach((itemId) => {
        event.add('sky_tag:emc_1', itemId);
    })
})