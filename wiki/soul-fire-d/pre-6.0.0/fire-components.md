# Fire Components

## Use

Fire Components are essential to work with `Fire` related objects, such as blocks and items.  
Each Fire Component is mapped to a specific registry and stores a `ResourceLocation` that identifies the related object.

* `Fire.Component#SOURCE_BLOCK`: References the fire source block.

* `Fire.Component#CAMPFIRE_BLOCK`: References the campfire block.

* `Fire.Component#CAMPFIRE_ITEM`: References the campfire item, should be used together with the campfire block.

* `Fire.Component#LANTERN_BLOCK`: References the lantern block.

* `Fire.Component#LANTERN_ITEM`: References the lantern item, should be used together with the campfire block.

* `Fire.Component#TORCH_BLOCK`: References the torch block, standing on the ground version.

* `Fire.Component#WALL_TORCH_BLOCK`: References the wall torch block, attached to a wall version.

* `Fire.Component#TORCH_ITEM`: References the torch item, should be used together with the torch block.

* `Fire.Component#FLAME_PARTICLE`: References the flame particle, should be used at least with the torch block.

### Before 1.21

Before Minecraft 1.21, data driven enchantments weren't a thing, so there were two more Fire Components:

* `Fire.Component#FIRE_ASPECT_ENCHANTMENT`: References the custom Fire Aspect enchantment.

* `Fire.Component#FLAME_ENCHANTMENT`: References the custom Flame enchantment.

## Registration

Registering Fire Components is **essential** for the API to work properly.  
Fire Components are registered when building a `Fire`.  
If you don't need a specific Fire Component, you have to explicitly remove it from the `Fire`, otherwise it will be set with a default value.  
Generally, changing the value from the default is not suggested, unless you are removing them or cannot do otherwise (such as when registering for another mod).

Removing a Fire Component is as easy as:
```java
// Replace SOURCE_BLOCK with the Fire Component you want to remove.
FireManager.fireBuilder(CUSTOM_FIRE_TYPE).removeComponent(Fire.Component.SOURCE_BLOCK);
```

Changing the value of a Fire Component from default is as easy as:
```java
// Replace SOURCE_BLOCK with the Fire Component you want to change.
FireManager.fireBuilder(CUSTOM_FIRE_TYPE).setComponent(Fire.Component.SOURCE_BLOCK, new ResourceLocation(MOD_ID, "custom_value"));
```

The list below also includes registration for the related game object referenced by the Fire Component.  
If you register such objects with Soul Fire'd API as described below, you must not change the default value of the associated Fire Component.

For each registration method, there is at least one overload that allows for greater customizability for the game object, but this guide focuses on the simplest overloads instead.  
When you register game objects, remember to add the required [assets](https://github.com/Crystal-Nest/soul-fire-d/wiki/Client-resources#fire-components-assets) and [data](https://github.com/Crystal-Nest/soul-fire-d/wiki/Server-resources#fire-components-data).

Beware that now the order in which you register stuff is very important.  
Each items requires the related block, so you must register the block before the item.  
The torch blocks require the flame particle, so you must register the particle before the torch blocks.  
The fire itself must be registered before each of the other components.  
That's all, but it's mandatory to respect these rules.

<details>
  <summary><b><code>SOURCE_BLOCK</code></b></summary>
  <br>
  <details>
    <summary><i>Since 1.21.3</i></summary>

```java
/**
 * Create the Block Tag reference for your base blocks.
 */
public static final TagKey<Block> CUSTOM_FIRE_BASE_BLOCKS = TagKey.create(Registries.BLOCK, new ResourceLocation(MOD_ID, "custom_fire_base_blocks"));

/**
 * Register your fire source block, the actual fire block in-game.
 * Choose a block tag, which can also be custom, that will serve as your fire base block: when a block of that kind is set on fire, your fire will be used instead of the normal one.
 * 
 * Note that MapColor is called MaterialColor before 1.19.4
 */
public static final Supplier<CustomFireBlock> CUSTOM_FIRE_SOURCE = FireManager.registerFireSource(CUSTOM_FIRE_TYPE, CUSTOM_FIRE_BASE_BLOCKS, MapColor.COLOR_PURPLE, CustomFireBlock::new);
```

`CustomFireBlock` is a class provided by Soul Fire'd API to easily create fire blocks that integrate with the API.  
If you want to customize it  further, you should subclass it.
  </details>
  <details>
    <summary><i>Before 1.21.3</i></summary>

```java
/**
 * Create the Block Tag reference for your base blocks.
 */
public static final TagKey<Block> CUSTOM_FIRE_BASE_BLOCKS = TagKey.create(Registries.BLOCK, new ResourceLocation(MOD_ID, "custom_fire_base_blocks"));

/**
 * Register your fire source block, the actual fire block in-game.
 * Choose a block tag, which can also be custom, that will serve as your fire base block: when a block of that kind is set on fire, your fire will be used instead of the normal one.
 * 
 * Note that MapColor is called MaterialColor before 1.19.4
 */
public static final CobwebEntry<CustomFireBlock> CUSTOM_FIRE_SOURCE = FireManager.registerFireSource(CUSTOM_FIRE_TYPE, CUSTOM_FIRE_BASE_BLOCKS, MapColor.COLOR_PURPLE);
```

`CustomFireBlock` is a class provided by Soul Fire'd API to easily create fire blocks that integrate with the API.  
If you want to customize it further, you should subclass it.
  </details>
</details>

<details>
  <summary><b><code>CAMPFIRE_BLOCK</code></b></summary>
  <br>
  <details>
    <summary><i>Since 1.21.3</i></summary>

```java
/**
 * Register your campfire block.
 * The boolean determines whether it should spawn ember particles.
 */
public static final CobwebEntry<CustomCampfireBlock> CUSTOM_CAMPFIRE = FireManager.registerCampfire(fireType, spawnParticles, CustomCampfireBlock::new);
```

`CustomCampfireBlock` is a class provided by Soul Fire'd API to easily create campfire blocks that integrate with the API.  
If you want to customize it further, you should subclass it.

When customizing campfires there are a few things to know to do it properly.  
Vanilla campfires a Block Entity to handle their inventory and behavior.  
`CustomCampfireBlock`s are no different, but they don't use the same Vanilla Block Entity. This is because Vanilla Block Entities can tick only on a specific set of blocks, so when creating new blocks there is a need to create new Block Entities.  
Luckily, Soul Fire'd API provides a `DynamicBlockEntityType` to register custom Block Entities that can be applied to a dynamic list of blocks.  
By default, campfires registered with the API will already have a ticking Block Entity for them, but you might want to customize the ticking behavior.

To fully customize any campfire behavior, first create two classes, let's call them `MyCampfireBlock` and `MyCampfireBlockEntity`, which subclass `CustomCampfireBlockEntity` and `CustomCampfireBlock` respectively.

Customizing a campfire block mostly means customizing the ticking Block Entity behaviors.  
Inside `MyCampfireBlockEntity`, override the method `getType()` to return a new Block Entity Type you'll need to register as follows:
```java
public static final CobwebEntry<DynamicBlockEntityType<MyCampfireBlockEntity>> MY_CAMPFIRE_ENTITY_TYPE = CobwebRegistry.of(Registries.BLOCK_ENTITY_TYPE, MOD_ID).register(
  // Use the same name as the campfire, which defaults to Fire Id + "_campfire"
  "custom_campfire",
  () -> new DynamicBlockEntityType<>(MyCampfireBlockEntity::new)
);
```
And in your `MyCampfireBlock` class override the following methods:
```java
// In your MyCampfireBlock class...

/**
 * Override to return your MyCampfireBlockEntity instance.
 */
@Override
public BlockEntity newBlockEntity(@NotNull BlockPos pos, @NotNull BlockState state) {
  return new MyCampfireBlockEntity(pos, state);
}

/**
 * Override to return your MY_CAMPFIRE_ENTITY_TYPE.
 */
@Override
protected DynamicBlockEntityType<CustomCampfireBlockEntity> getBlockEntityType() {
  return MY_CAMPFIRE_ENTITY_TYPE.get();
}
```
Then, you can override any method you want in either classes to customize your behavior.

However, there are three static methods from the Block Entity that need further care to be customized properly.  
Since they are static, they cannot be overridden, and you instead need to create new static methods in your `MyCampfireBlockEntity`.  
Once that's done, to make the campfire actually use them you need to override the following methods:
```java
// In your MyCampfireBlock class...

/**
 * Return the particleTick override for the custom campfire block entity.
 */
@Override
protected BlockEntityTicker<CampfireBlockEntity> particleTick() {
  return MyCampfireBlockEntity::customParticleTick;
}

/**
 * Return the cookTick override for the custom campfire block entity.
 */
@Override
protected <T extends Recipe<SingleRecipeInput>> BlockEntityTicker<CampfireBlockEntity> cookTick(RecipeManager.CachedCheck<SingleRecipeInput, T> cachedCheck) {
  return (level, pos, state, blockEntity) -> MyCampfireBlockEntity.customCookTick((ServerLevel) level, pos, state, blockEntity, cachedCheck);
}

/**
 * Return the cooldownTick override for the custom campfire block entity.
 */
@Override
protected BlockEntityTicker<CampfireBlockEntity> cooldownTick() {
  return MyCampfireBlockEntity::customCooldownTick;
}

/**
 * Return your custom recipe type.
 * This does not require any change in your "MyCampfireBlockEntity".
 * Generally, there is no need to override this.
 */
@Override
protected RecipeType<? extends Recipe<SingleRecipeInput>> recipeType() {
  return CUSTOM_RECIPE_TYPE;
}
```
  </details>
  <details>
    <summary><i>Before 1.21.3</i></summary>

```java
/**
 * Register your campfire block.
 * The boolean determines whether it should spawn ember particles.
 */
public static final CobwebEntry<CustomCampfireBlock> CUSTOM_CAMPFIRE = FireManager.registerCampfire(CUSTOM_FIRE_TYPE, false);
```

`CustomCampfireBlock` is a class provided by Soul Fire'd API to easily create campfire blocks that integrate with the API.  
If you want to customize it further, you should subclass it.

When customizing campfires there are a few things to know to do it properly.  
Vanilla campfires a Block Entity to handle their inventory and behavior.  
`CustomCampfireBlock`s are no different, but they don't use the same Vanilla Block Entity. This is because Vanilla Block Entities can tick only on a specific set of blocks, so when creating new blocks there is a need to create new Block Entities.  
Luckily, Soul Fire'd API provides a `DynamicBlockEntityType` to register custom Block Entities that can be applied to a dynamic list of blocks.  
By default, campfires registered with the API will already have a ticking Block Entity for them, but you might want to customize the ticking behavior.

To fully customize any campfire behavior, first create two classes, let's call them `MyCampfireBlock` and `MyCampfireBlockEntity`, which subclass `CustomCampfireBlockEntity` and `CustomCampfireBlock` respectively.

Customizing a campfire block mostly means customizing the ticking Block Entity behaviors.  
Inside `MyCampfireBlockEntity`, override the method `getType()` to return a new Block Entity Type you'll need to register as follows:
```java
public static final CobwebEntry<DynamicBlockEntityType<MyCampfireBlockEntity>> MY_CAMPFIRE_ENTITY_TYPE = CobwebRegistry.of(Registries.BLOCK_ENTITY_TYPE, MOD_ID).register(
  // Use the same name as the campfire, which defaults to Fire Id + "_campfire"
  "custom_campfire",
  () -> new DynamicBlockEntityType<>(MyCampfireBlockEntity::new)
);
```
And in your `MyCampfireBlock` class override the following methods:
```java
// In your MyCampfireBlock class...

/**
 * Override to return your MyCampfireBlockEntity instance.
 */
@Override
public BlockEntity newBlockEntity(@NotNull BlockPos pos, @NotNull BlockState state) {
  return new MyCampfireBlockEntity(pos, state);
}

/**
 * Override to return your MY_CAMPFIRE_ENTITY_TYPE.
 */
@Override
protected DynamicBlockEntityType<CustomCampfireBlockEntity> getBlockEntityType() {
  return MY_CAMPFIRE_ENTITY_TYPE.get();
}
```
Then, you can override any method you want in either classes to customize your behavior.

However, there are three static methods from the Block Entity that need further care to be customized properly.  
Since they are static, they cannot be overridden, and you instead need to create new static methods in your `MyCampfireBlockEntity`.  
Once that's done, to make the campfire actually use them you need to override the following methods:
```java
// In your MyCampfireBlock class...

/**
 * Return the particleTick override for the custom campfire block entity.
 */
@Override
protected BlockEntityTicker<CampfireBlockEntity> particleTick() {
  return MyCampfireBlockEntity::customParticleTick;
}

/**
 * Return the cookTick override for the custom campfire block entity.
 */
@Override
protected BlockEntityTicker<CampfireBlockEntity> cookTick() {
  return MyCampfireBlockEntity::customCookTick;
}

/**
 * Return the cooldownTick override for the custom campfire block entity.
 */
@Override
protected BlockEntityTicker<CampfireBlockEntity> cooldownTick() {
  return MyCampfireBlockEntity::customCooldownTick;
}
```
  </details>
</details>

<details>
  <summary><b><code>CAMPFIRE_ITEM</code></b></summary>

```java
/**
 * Register your campfire item.
 * If you want to register a subclass of BlockItem you can use the other registerCampfireItem overloads.
 */
public static final CobwebEntry<BlockItem> CUSTOM_CAMPFIRE_ITEM = FireManager.registerCampfireItem(CUSTOM_FIRE_TYPE);
```
</details>

<details>
  <summary><b><code>LANTERN_BLOCK</code></b></summary>

```java
/**
 * Register your lantern block.
 * If you want to register a subclass of CustomLanternBlock, you can use the other registerLantern overload.
 */
public static final CobwebEntry<CustomLanternBlock> CUSTOM_LANTERN = FireManager.registerLantern(CUSTOM_FIRE_TYPE);
```

`CustomLanternBlock` is a class provided by Soul Fire'd API to easily create lantern blocks that integrate with the API.  
If you want to customize it further, you should subclass it.
</details>

<details>
  <summary><b><code>LANTERN_ITEM</code></b></summary>

```java
/**
 * Register your lantern item.
 * If you want to register a subclass of BlockItem you can use the other registerLanternItem overloads.
 */
public static final CobwebEntry<BlockItem> CUSTOM_LANTERN_ITEM = FireManager.registerLanternItem(CUSTOM_FIRE_TYPE);
```
</details>

<details>
  <summary><b><code>TORCH_BLOCK</code></b> and <b><code>WALL_TORCH_BLOCK</code></b></summary>

```java
/**
 * Register both your torch and wall torch blocks.
 * If you want to register subclasses of CustomTorchBlock and CustomWallTorchBlock you can use the other registerTorch overloads.
 */
public static final Pair<CobwebEntry<CustomTorchBlock>, CobwebEntry<CustomWallTorchBlock>> CUSTOM_TORCH = FireManager.registerTorch(CUSTOM_FIRE_TYPE);
```

`CustomTorchBlock` and `CustomWallTorchBlock` are classes provided by Soul Fire'd API to easily create torch blocks that integrate with the API.  
If you want to customize them further, you should subclass them.
</details>

<details>
  <summary><b><code>TORCH_ITEM</code></b></summary>

```java
/**
 * Register your torch item.
 * If you want to register a subclass of BlockItem you can use the other registerTorchItem overloads.
 */
public static final CobwebEntry<StandingAndWallBlockItem> CUSTOM_TORCH_ITEM = FireManager.registerTorchItem(CUSTOM_FIRE_TYPE);
```
</details>

<details>
  <summary><b><code>FLAME_PARTICLE</code></b></summary>

```java
/**
 * Register your flame particle.
 * If you want to register a subclass of SimpleParticleType, you can use the other registerParticle overload.
 */
public static final CobwebEntry<SimpleParticleType> CUSTOM_FIRE_FLAME = FireManager.registerParticle(CUSTOM_FIRE_TYPE);
```
</details>
