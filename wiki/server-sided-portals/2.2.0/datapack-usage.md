# Datapack usage

## Creating a Datapack

To create a datapack, you can follow [this guide](https://minecraft.wiki/w/Tutorials/Creating_a_data_pack).  
Ensure all required files are placed under the same namespace for correct recognition.

### Using Datapacks with Mods

When developing a mod instead, simply place your datapack files in `resources/data/mod_id/`.  
If you'd rather have the SSP-related datapack toggleable by the user, you can leverage [Cobweb static datapack API](https://github.com/Crystal-Nest/cobweb/wiki/Common-API#static--dynamic-resource-packs).

## Custom Dimension

Custom dimensions are defined with a single JSON file, and define world generation.  
You can use [this generator](https://misode.github.io/dimension/) to create your own.

If you're adding portals to an existing dimension, skip this step.

## Custom Dimension Type

Custom dimension types are defined with a single JSON file specifying dimension properties (e.g., bed explosion).  
You can use [this generator](https://misode.github.io/dimension-type/) to create your own.

If your dimension uses an existing dimension type or you're adding portals to an existing dimension, skip this step.

To adjust dimension travel ratios (such as creating fast-travel or pocket dimensions), follow this simple [guide](https://github.com/Crystal-Nest/server-sided-portals/issues/5#issuecomment-2741757999).  
Modifying the travel ratio is straightforward and involves editing a specific field in your dimension type JSON file.

## Custom Portal Frame

Portal frames are blocks surrounding and enabling portal formation.  
Define these by creating a [block tag](https://minecraft.wiki/w/Tag#Block_tags).

- Each block listed in the tag can interchangeably form the portal frame.
- Automatically generated portals will select blocks randomly from this tag.

Your tag must be placed under the same namespace as the dimension and named `dimension_portal_frame.json`, where `dimension` is the dimension name.

## Custom Portal Igniter

Nether portals typically ignite using fire methods (e.g., flint and steel, fire charges, lava-wood tricks).  
Custom portals default to the same fire mechanism, unless otherwise specified.

To restrict portal ignition to specific items:

- Define an item tag specifying allowed igniter items.
- If this item tag exists and is non-empty, standard fire ignition methods won't work anymore.

Your tag must be placed under the same namespace as the dimension and named  `dimension_portal_igniter.json`, where `dimension` is the dimension name.

## Dimension Tweak

Dimension tweaks allow additional customization for any dimension.

Create tweaks by adding JSON files to your datapack under `data/server_sided_portals/tweaks/`.  
Choose unique filenames to prevent unintended overrides. Each tweak JSON file contains an array of tweak objects specifying dimension modifications:
```jsonc
[
  {
    "dimension": "namespace:dimension_name", // Dimension to which the tweak is applied.
    "connection": "namespace:connection_dimension", // Optional connection tweak.
    "permission": { /* See the structure of permission tweaks below */ }, // Optional permission tweak
    "gamemode": [
      // Optional list of gamemode tweaks.
    ]
  }
  // Optionally, more dimension tweaks for other dimensions.
]
```

### Connection Tweak

Define a connection tweak to specify from which dimension your custom dimension is accessible.  
A dimension can have only **one** connection dimension, but a single dimension can act as the connection dimension for **multiple** other dimensions.

For example, imagine you have a custom dimension called _X_.  
By default, you can only create portals to X from the Overworld. Similarly, portals made of X's frame blocks within X will take you back to the Overworld. However, portals made of X's frame blocks won't even light up in other dimensions. In this case, the Overworld is considered the **connection dimension** for X.  
In our example, the Overworld serves as the connection dimension for both X and the Nether.  
However, you can change this behavior by adding a dimension tweak `data/server_sided_portals/tweaks/example.json` as follows:
```jsonc
[
  {
    "dimension": "example:x",
    "connection": "minecraft:the_nether" // Defaults to the Overworld.
  }
]
```
With this tweak, you’ll no longer be able to create portals to X from the Overworld. Instead, portals to X must be created in the Nether, and any portals within X will now lead back to the Nether.

### Permission Tweak

Permission tweaks determine whether a player can travel to the dimension. There are 4 optional fields for a permission tweak:

- `permission`: an integer specifying the permission level. Defaults to `5`.
- `players`: a list of player UUIDs. Defaults to an empty list.
- `teams`: a list of team names. Defaults to an empty list.
- `whitelist`: whether the permission tweak should act as a whitelist. Defaults to `false`.

As mentioned above, a permission tweak can act in 2 different modes: **blacklist** (default) or **whitelist**.

In blacklist mode, allowed players are only the ones that **have a permission level strictly lower** than `permission`, their UUID is **not** in the `players` list, and they **do not belong** to any team in the `teams` list.

In whitelist mode, allowed players are only the ones that either **have a permission level greater than or equal to** `permission`, or their UUID **is** in the `players` list, or they **do belong** to any team in the `teams` list.

For example, with the following dimension tweak, only server operator players, or the player whose UUID is `"069a79f4-44e9-4726-a5be-fca90e38aaf5"`, or players that belong to the `coolkids` team are allowed to travel to the Nether.
```jsonc
[
  {
    "dimension": "minecraft:the_nether",
    "permission": {
      "permission": 4,
      "players": [
        "069a79f4-44e9-4726-a5be-fca90e38aaf5"
      ],
      "teams": [
        "coolkids"
      ],
      "whitelist": true
    }
  }
]

```

### Gamemode Tweak

Gamemode tweaks change player gamemodes upon entering dimensions.  
For a given dimension, there can be multiple gamemode tweaks. Just make sure they don't overlap!

This example sets the player's gamemode to adventure mode upon entering the specified dimension:
```jsonc
{
  "type": "adventure"
}
```

Advanced configurations can target specific player groups using blacklist (default) or whitelist modes. The fields and their semantic is the same as permission tweaks:

- Blacklist mode excludes listed players or permission levels from gamemode changes:
```jsonc
{
  "type": "adventure",
  "permission": 3,
  "players": [
    "6be8d691-9635-4468-ace3-69a05a4440b6"
  ]
}
```
This tweak applies the adventure gamemode to all players except those with permission level greater than 3 or whose UUIDs are listed.
- Whitelist mode applies changes only to specified players or permissions:
```jsonc
{
  "type": "creative",
  "permission": 4,
  "players": [
    "069a79f4-44e9-4726-a5be-fca90e38aaf5"
  ],
  "whitelist": true
}
```
This tweak applies the creative gamemode only to players with permission level greater than or equal to 4, or those whose UUIDs are listed.  
Note the additional `"whitelist"` field: it must be set to `true` for the tweak to operate in whitelist mode. If unspecified or set to `false`, the tweak will operate in blacklist mode.
