# Getting started

## Add as a dependency

Since Cobweb is built on a MultiLoader environment, you can depend on it regardless of whether you use a MultiLoader environment too or not.  
If you create your mod with our [Mod Generator](https://crystalnest.it/#/generator), Cobweb dependency will already be included, with no further action required!\
If that's not your case, fret not, below you can find the steps to follow to use Cobweb in your project!

###### Note: if you're not using a MultiLoader environment, the root `build.gradle` and the loader-specific `build.gradle` are the same, and you don't need Cobweb common module.

### Crystal Nest Maven repository

In your root `build.gradle` add the following repository:
```groovy
repositories {
  exclusiveContent {
    forRepository {
      maven {
        name = "Crystal Nest"
        url = "https://maven.crystalnest.it"
      }
    }
    filter {
      includeGroup "it.crystalnest"
    }
  }
}
```

### Specify Cobweb version

In your `gradle.properties` add this line:
```groovy
cobweb_version = 2.1.0
```
Make sure to point to the latest version.

### Import Cobweb common module

In your common `build.gradle` add the following dependency:
```groovy
dependencies {
  implementation "it.crystalnest:cobweb-common:$minecraft_version-$cobweb_version"
}
```

### Import Cobweb loader-specific modules

<details> 
  <summary>Fabric</summary>

  In your fabric `build.gradle` add the following dependency:
  ```groovy
  dependencies {
    implementation "it.crystalnest:cobweb-fabric:$minecraft_version-$cobweb_version"
  }
  ```
</details>

<details> 
  <summary>NeoForge</summary>

  In your neoforge `build.gradle` add the following dependency:
  ```groovy
  dependencies {
    implementation "it.crystalnest:cobweb-neoforge:$minecraft_version-$cobweb_version"
  }
  ```

</details>

### Declare Cobweb dependency

Depending on the mod loader, you need to declare Cobweb dependency in different ways.

<details> 
  <summary>Fabric</summary>

  In your `fabric.mod.json` add the following dependency:
  ```json
  "depends": {
    "cobweb": "^${cobweb_version}"
  }
  ```
</details>

<details> 
  <summary>NeoForge</summary>

  In your `neoforge.mods.toml` add the following dependency:
  ```toml
  [[dependencies.${mod_id}]]
    modId = "cobweb"
    type = "required"
    versionRange = "[${cobweb_version},)"
    ordering = "AFTER"
    side = "BOTH"
  ```
</details>
