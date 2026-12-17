# Client resources

## Fire sprites

Vanilla fires (normal fire and soul fire), use two different sprite animations to render. Let's call them _sprite0_ and _sprite1_.  
They are both used to render the fire you see on entities, but _sprite1_ is the only one used to render the player's screen overlay.  

The first thing you need is your own pair of fire animated sprites. They need to be animated PNGs with a `.mcmeta` file describing the order of each frame.  
It's required to follow this format when naming your fire sprites:

**_fire_id_**_fire_0.png  
**_fire_id_**_fire_0.png.mcmeta  
**_fire_id_**_fire_1.png  
**_fire_id_**_fire_1.png.mcmeta

(you should put your own custom Fire Id in the place of `fire_id`)  
The following are the sprites used for soul fire, which set the example you should follow: [soul_fire_sprites.zip](https://github.com/Crystal-Nest/soul-fire-d/files/9477833/soul_fire_sprites.zip)

Once you have your own sprites, you need to put them under `assets/mod_id/textures/block/` (`mod_id` should be your own Mod Id).

## Slim Fire

If you wish for your mod to be supported by [Slim Fire](https://modrinth.com/resourcepack/slim-fire), a texture pack to reduce the space taken up by the fire overlay, you can either:

* Open an issue [here](https://github.com/Crystal-Nest/slim-fire/issues) asking for support.
* Come chat on our [Discord](https://discord.gg/BP6EdBfAmt) and open a support ticket selecting the tag for Slim Fire.

In both cases, you will need to provide your mod name and either a link to the source code or the fire sprites and fire source block JSON models.  
We will take care of adding full support, even by creating the new lowered sprites!

## Enchantments localization

If you add custom Fire enchantments, you also need to add translations for them.  
Luckily, this is very simple, just put under `assets/mod_id/lang/` a JSON file named `en_us.json` with the following entries:
```json
{
  "enchantment.mod_id.fire_id_fire_aspect": "",
  "enchantment.mod_id.fire_id_flame": "",
  "enchantment.mod_id.fire_id_fire_aspect.desc": "",
  "enchantment.mod_id.fire_id_flame.desc": ""
}
```
and fill them with the name you wish the enchantments to display and a brief description of what the enchantment does.  
Of course remember to change `mod_id` with your Mod Id and `fire_id` with your Fire Id.  

The entries that end with `desc` are technically optional, but adding them is a good practice for compatibility with [Enchantment Descriptions](https://modrinth.com/mod/enchantment-descriptions) and similar mods.  
If you wish to add more languages other than English, you can find a list of other language tags [here](https://minecraft.wiki/w/Language#Languages).

## Fire Components assets

Depending on the Fire Component, there are different required assets.  
Below you can find all the required assets for each Fire Component.

Make sure to replace `mod_id` and `fire_id` with the correct ones.  
You'll also need to add translation entries for each Fire Component.

<details>
  <summary><b><code>SOURCE_BLOCK</code></b></summary>

### Required textures

The textures for your custom fire source block should already be there. See the [Fire sprites](https://github.com/Crystal-Nest/soul-fire-d/wiki/Client-resources#fire-sprites) section otherwise.

### Required models

**Location**: `assets/mod_id/models/block/`

There 3 files to add for each fire sprite, for a total of 6 files:

**_fire_id_**_fire_floor0.png  
**_fire_id_**_fire_floor1.png  
**_fire_id_**_fire_side0.png  
**_fire_id_**_fire_side1.png  
**_fire_id_**_fire_side_alt0.png  
**_fire_id_**_fire_side_alt1.png

Each of these files should have the following content:  
```jsonc
{
  "parent": "minecraft:block/template_fire_floor", // Change this to use the file name without the number.
  "textures": {
    "fire": "mod_id:block/fire_id_fire_0" // Change the number to match the one in the file name.
  }
}
```

### Required blockstates

**Location**: `assets/mod_id/blockstates/`

```json
{
  "multipart": [
    {
      "apply": [
        {
          "model": "mod_id:block/fire_id_fire_floor0"
        },
        {
          "model": "mod_id:block/fire_id_fire_floor1"
        }
      ]
    },
    {
      "apply": [
        {
          "model": "mod_id:block/fire_id_fire_side0"
        },
        {
          "model": "mod_id:block/fire_id_fire_side1"
        },
        {
          "model": "mod_id:block/fire_id_fire_side_alt0"
        },
        {
          "model": "mod_id:block/fire_id_fire_side_alt1"
        }
      ]
    },
    {
      "apply": [
        {
          "model": "mod_id:block/fire_id_fire_side0",
          "y": 90
        },
        {
          "model": "mod_id:block/fire_id_fire_side1",
          "y": 90
        },
        {
          "model": "mod_id:block/fire_id_fire_side_alt0",
          "y": 90
        },
        {
          "model": "mod_id:block/fire_id_fire_side_alt1",
          "y": 90
        }
      ]
    },
    {
      "apply": [
        {
          "model": "mod_id:block/fire_id_fire_side0",
          "y": 180
        },
        {
          "model": "mod_id:block/fire_id_fire_side1",
          "y": 180
        },
        {
          "model": "mod_id:block/fire_id_fire_side_alt0",
          "y": 180
        },
        {
          "model": "mod_id:block/fire_id_fire_side_alt1",
          "y": 180
        }
      ]
    },
    {
      "apply": [
        {
          "model": "minecraft:block/soul_fire_side0",
          "y": 270
        },
        {
          "model": "minecraft:block/soul_fire_side1",
          "y": 270
        },
        {
          "model": "minecraft:block/soul_fire_side_alt0",
          "y": 270
        },
        {
          "model": "minecraft:block/soul_fire_side_alt1",
          "y": 270
        }
      ]
    }
  ]
}
```
</details>

<details>
  <summary><b><code>CAMPFIRE_BLOCK</code></b></summary>

### Required textures

**Location**: `assets/mod_id/textures/block/`

**_fire_id_**_campfire_fire.png  
**_fire_id_**_campfire_fire.png.mcmeta  
**_fire_id_**_campfire_log_lit.png  
**_fire_id_**_campfire_log_lit.png.mcmeta  

For their content, check out the Vanilla ones.

### Required models

**Location**: `assets/mod_id/models/block/`

A single model is required: **_fire_id_**_campfire.json
```json
{
  "parent": "minecraft:block/template_campfire",
  "textures": {
    "fire": "mod_id:block/fire_id_campfire_fire",
    "lit_log": "mod_id:block/fire_id_campfire_log_lit"
  }
}
```

### Required blockstates

**Location**: `assets/mod_id/blockstates/`

```json
{
  "variants": {
    "facing=east,lit=false": {
      "model": "minecraft:block/campfire_off",
      "y": 270
    },
    "facing=east,lit=true": {
      "model": "mod_id:block/fire_id_campfire",
      "y": 270
    },
    "facing=north,lit=false": {
      "model": "minecraft:block/campfire_off",
      "y": 180
    },
    "facing=north,lit=true": {
      "model": "mod_id:block/fire_id_campfire",
      "y": 180
    },
    "facing=south,lit=false": {
      "model": "minecraft:block/campfire_off"
    },
    "facing=south,lit=true": {
      "model": "mod_id:block/fire_id_campfire"
    },
    "facing=west,lit=false": {
      "model": "minecraft:block/campfire_off",
      "y": 90
    },
    "facing=west,lit=true": {
      "model": "mod_id:block/fire_id_campfire",
      "y": 90
    }
  }
}
```
</details>

<details>
  <summary><b><code>CAMPFIRE_ITEM</code></b></summary>

### Required textures

**Location**: `assets/mod_id/textures/item/`

A single texture is required: **_fire_id_**_campfire.json  
For its content check out the Vanilla one.

### Required models

**Location**: `assets/mod_id/models/item/`

A single model is required: **_fire_id_**_campfire.json
```json
{
  "parent": "minecraft:item/generated",
  "textures": {
    "layer0": "mod_id:item/fire_id_campfire"
  }
}
```
</details>

<details>
  <summary><b><code>LANTERN_BLOCK</code></b></summary>

### Required textures

**Location**: `assets/mod_id/textures/block/`

A single texture is required, but it's a sprite, thus two files are needed:  

**_fire_id_**_lantern.png  
**_fire_id_**_lantern.png.mcmeta

For their content, check out the Vanilla ones.

### Required models

**Location**: `assets/mod_id/models/block/`

Two models are required:

**_fire_id_**_lantern.json
```json
{
  "parent": "minecraft:block/template_lantern",
  "textures": {
    "lantern": "mod_id:block/fire_id_lantern"
  }
}
```

**_fire_id_**_lantern_hanging.json
```json
{
  "parent": "minecraft:block/template_hanging_lantern",
  "textures": {
    "lantern": "mod_id:block/fire_id_lantern"
  }
}
```

### Required blockstates

**Location**: `assets/mod_id/blockstates/`

```json
{
  "variants": {
    "hanging=false": {
      "model": "mod_id:block/fire_id_lantern"
    },
    "hanging=true": {
      "model": "mod_id:block/fire_id_lantern_hanging"
    }
  }
}
```
</details>

<details>
  <summary><b><code>LANTERN_ITEM</code></b></summary>

### Required textures

**Location**: `assets/mod_id/textures/item/`

A single texture is required: **_fire_id_**_lantern.json  
For its content check out the Vanilla one.

### Required models

**Location**: `assets/mod_id/models/item/`

A single model is required: **_fire_id_**_lantern.json
```json
{
  "parent": "minecraft:item/generated",
  "textures": {
    "layer0": "mod_id:item/fire_id_lantern"
  }
}
```
</details>

<details>
  <summary><b><code>TORCH_BLOCK</code></b></summary>

### Required textures

**Location**: `assets/mod_id/textures/block/`

A single texture is required: **_fire_id_**_torch.json  
For its content check out the Vanilla one.

### Required models

**Location**: `assets/mod_id/models/block/`

A single model is required: **_fire_id_**_torch.json
```json
{
  "parent": "minecraft:block/template_torch",
  "textures": {
    "torch": "mod_id:block/fire_id_torch"
  }
}
```

### Required blockstates

**Location**: `assets/mod_id/blockstates/`

```json
{
  "variants": {
    "": {
      "model": "mod_id:block/fire_id_torch"
    }
  }
}
```
</details>

<details>
  <summary><b><code>WALL_TORCH_BLOCK</code></b></summary>

### Required textures

**Location**: `assets/mod_id/textures/block/`

There are no required textures since the wall torch block uses the other block texture.

### Required models

**Location**: `assets/mod_id/models/block/`

A single model is required: **_fire_id_**_wall_torch.json
```json
{
  "parent": "minecraft:block/template_torch_wall",
  "textures": {
    "torch": "mod_id:block/fire_id_torch"
  }
}
```

### Required blockstates

**Location**: `assets/mod_id/blockstates/`

```json
{
  "variants": {
    "facing=east": {
      "model": "mod_id:block/fire_id_wall_torch"
    },
    "facing=north": {
      "model": "mod_id:block/fire_id_wall_torch",
      "y": 270
    },
    "facing=south": {
      "model": "mod_id:block/fire_id_wall_torch",
      "y": 90
    },
    "facing=west": {
      "model": "mod_id:block/fire_id_wall_torch",
      "y": 180
    }
  }
}
```
</details>

<details>
  <summary><b><code>TORCH_ITEM</code></b></summary>

### Required textures

**Location**: `assets/mod_id/textures/item/`

There are no required textures since the torch item uses the block texture.

### Required models

**Location**: `assets/mod_id/models/item/`

A single model is required: **_fire_id_**_torch.json
```json
{
  "parent": "minecraft:item/generated",
  "textures": {
    "layer0": "mod_id:block/fire_id_torch"
  }
}
```
</details>

<details>
  <summary><b><code>FLAME_PARTICLE</code></b></summary>

### Required textures

**Location**: `assets/mod_id/textures/particle/`

A single texture is required: **_fire_id_**_flame.png  
For its content check out the Vanilla one.

### Required models

**Location**: `assets/mod_id/particles/`

A single model is required: **_fire_id_**_flame.json
```json
{
  "textures": [
    "mod_id:fire_id_flame"
  ]
}
```
</details>
